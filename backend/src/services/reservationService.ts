import Database from 'better-sqlite3';
import path from 'path';

const getDb = () => {
  const dbPath = process.env.NODE_ENV === 'test' 
    ? path.join(process.cwd(), '../db/test_padel.db')
    : path.join(process.cwd(), '../db/padel.db');
  return new Database(dbPath);
};

export const ReservationService = {
  createReservation: (userId: number, courtId: number, date: string, startTime: number) => {
    const db = getDb();

    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const currentHour = now.getHours();

    if (date < todayStr || (date === todayStr && startTime <= currentHour)) {
      db.close();
      throw new Error('No se pueden realizar reservas en fechas u horarios que ya hayan transcurrido.');
    }

    try {
      const transaction = db.transaction(() => {
        const activeCountStmt = db.prepare(`
          SELECT COUNT(*) as count 
          FROM reservations 
          WHERE user_id = ? AND (
            reservation_date > ? OR (reservation_date = ? AND start_time > ?)
          )
        `);
        const { count } = activeCountStmt.get(userId, todayStr, todayStr, currentHour) as { count: number };
        
        if (count > 0) {
          throw new Error('Solo se puede tener una reserva activa a la vez.');
        }

        const insertStmt = db.prepare(`
          INSERT INTO reservations (user_id, court_id, reservation_date, start_time, end_time)
          VALUES (?, ?, ?, ?, ?)
        `);
        const result = insertStmt.run(userId, courtId, date, startTime, startTime + 1);

        return db.prepare('SELECT * FROM reservations WHERE id = ?').get(result.lastInsertRowid);
      });

      const newReservation = transaction();
      db.close();
      return newReservation;
    } catch (err: any) {
      db.close();
      if (err.message.includes('UNIQUE constraint failed') || err.message.includes('unique_slot')) {
        throw new Error('La cancha ya fue reservada en este horario.');
      }
      throw err;
    }
  },

  cancelReservation: (reservationId: number, userId: number) => {
    const db = getDb();
    const reservation = db.prepare('SELECT * FROM reservations WHERE id = ?').get(reservationId) as any;

    if (!reservation) {
      db.close();
      throw new Error('Reservation not found.');
    }

    if (reservation.user_id !== userId) {
      db.close();
      throw new Error('Unauthorized to cancel this reservation.');
    }

    // FR-008: 24h cancellation check (data-model.md)
    const reservationDateTime = new Date(`${reservation.reservation_date}T${String(reservation.start_time).padStart(2, '0')}:00:00`);
    const now = new Date();
    const diffHours = (reservationDateTime.getTime() - now.getTime()) / (1000 * 60 * 60);

    if (diffHours < 24) {
      db.close();
      throw new Error('Las cancelaciones deben realizarse con al menos 24 horas de anticipación (FR-008).');
    }

    db.prepare('DELETE FROM reservations WHERE id = ?').run(reservationId);
    db.close();
    return true;
  }
};
