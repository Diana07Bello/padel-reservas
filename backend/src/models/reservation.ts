import Database from 'better-sqlite3';
import path from 'path';

const getDb = () => {
  const dbPath = process.env.NODE_ENV === 'test' 
    ? path.join(process.cwd(), '../db/test_padel.db')
    : path.join(process.cwd(), '../db/padel.db');
  return new Database(dbPath);
};

export interface ReservationEntity {
  id: number;
  user_id: number;
  court_id: number;
  reservation_date: string; // citing Reservation.reservation_date (data-model.md)
  start_time: number; // citing Reservation.start_time (data-model.md)
  end_time: number;
  created_at: string;
}

export const ReservationModel = {
  findByCourtAndDate: (courtId: number, date: string): ReservationEntity[] => {
    const db = getDb();
    const stmt = db.prepare(`
      SELECT id, user_id, court_id, reservation_date, start_time, end_time, created_at 
      FROM reservations 
      WHERE court_id = ? AND reservation_date = ?
    `);
    const reservations = stmt.all(courtId, date) as ReservationEntity[];
    db.close();
    return reservations;
  },

  findByUserId: (userId: number): ReservationEntity[] => {
    const db = getDb();
    // Citing Reservation.user_id (data-model.md)
    const stmt = db.prepare(`
      SELECT r.id, r.user_id, r.court_id, r.reservation_date, r.start_time, r.end_time, r.created_at, c.name as court_name
      FROM reservations r
      JOIN courts c ON r.court_id = c.id
      WHERE r.user_id = ?
      ORDER BY r.reservation_date DESC, r.start_time DESC
    `);
    const reservations = stmt.all(userId) as any[];
    db.close();
    return reservations;
  },

  findById: (id: number): ReservationEntity | undefined => {
    const db = getDb();
    const stmt = db.prepare('SELECT * FROM reservations WHERE id = ?');
    const reservation = stmt.get(id) as ReservationEntity | undefined;
    db.close();
    return reservation;
  },

  countActiveByUser: (userId: number, currentDate: string, currentHour: number): number => {
    const db = getDb();
    // Active means future reservation (reservation_date > today OR (reservation_date == today AND start_time > currentHour))
    const stmt = db.prepare(`
      SELECT COUNT(*) as count 
      FROM reservations 
      WHERE user_id = ? AND (
        reservation_date > ? OR (reservation_date = ? AND start_time > ?)
      )
    `);
    const result = stmt.get(userId, currentDate, currentDate, currentHour) as { count: number };
    db.close();
    return result.count;
  }
};
