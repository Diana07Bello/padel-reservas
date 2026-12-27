import { Router, Request, Response } from 'express';
import { ReservationModel } from '../models/reservation';
import { ReservationService } from '../services/reservationService';
import { authenticateToken, AuthRequest } from '../middleware/auth';

const router = Router();

// GET /api/reservations?courtId=X&date=YYYY-MM-DD
router.get('/', (req: Request, res: Response) => {
  try {
    const { courtId, date } = req.query;

    if (!courtId || !date) {
      return res.status(400).json({ error: 'courtId and date are required query parameters.' });
    }

    const cId = parseInt(courtId as string, 10);
    const dateStr = date as string;

    const existingReservations = ReservationModel.findByCourtAndDate(cId, dateStr);
    const reservedHours = new Set(existingReservations.map(r => r.start_time));

    // Generate 06:00 to 23:00 grid (1-hour blocks)
    const slots = [];
    for (let hour = 6; hour <= 23; hour++) {
      const isReserved = reservedHours.has(hour);
      slots.push({
        startTime: hour,
        endTime: hour + 1,
        status: isReserved ? 'Reserved' : 'Available'
      });
    }

    return res.status(200).json(slots);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

// GET /api/reservations/me
router.get('/me', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const reservations = ReservationModel.findByUserId(userId);
    return res.status(200).json(reservations);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

// POST /api/reservations
router.post('/', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const { courtId, date, startTime } = req.body;

    if (!courtId || !date || startTime === undefined) {
      return res.status(400).json({ error: 'courtId, date, and startTime are required.' });
    }

    const reservation = ReservationService.createReservation(
      userId,
      parseInt(courtId, 10),
      date,
      parseInt(startTime, 10)
    );

    return res.status(201).json(reservation);
  } catch (err: any) {
    const message = err.message || 'Internal server error';
    if (message.includes('reservada') || message.includes('activa') || message.includes('transcurrido')) {
      return res.status(409).json({ error: message });
    }
    return res.status(400).json({ error: message });
  }
});

// DELETE /api/reservations/:id (FR-008: 24h cancellation lead time)
router.delete('/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const reservationId = parseInt(req.params.id, 10);

    const reservation = ReservationModel.findById(reservationId);
    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found.' });
    }

    if (reservation.user_id !== userId) {
      return res.status(401).json({ error: 'Unauthorized to cancel this reservation.' });
    }

    // 24-hour cancellation rule check (FR-008)
    const reservationDateTime = new Date(`${reservation.reservation_date}T${String(reservation.start_time).padStart(2, '0')}:00:00`);
    const now = new Date();
    const diffHours = (reservationDateTime.getTime() - now.getTime()) / (1000 * 60 * 60);

    if (diffHours < 24) {
      return res.status(400).json({ error: 'Las cancelaciones deben realizarse con al menos 24 horas de anticipación.' });
    }

    // Delete reservation
    const db = ReservationModel['findByCourtAndDate'] ? require('better-sqlite3')(path.join(process.cwd(), process.env.NODE_ENV === 'test' ? '../db/test_padel.db' : '../db/padel.db')) : null;
    // Simple direct delete
    const pathModule = require('path');
    const Database = require('better-sqlite3');
    const dbPath = process.env.NODE_ENV === 'test' ? pathModule.join(process.cwd(), '../db/test_padel.db') : pathModule.join(process.cwd(), '../db/padel.db');
    const database = new Database(dbPath);
    database.prepare('DELETE FROM reservations WHERE id = ?').run(reservationId);
    database.close();

    return res.status(204).send();
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

export default router;
