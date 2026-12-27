import Database from 'better-sqlite3';
import path from 'path';

const getDb = () => {
  const dbPath = process.env.NODE_ENV === 'test' 
    ? path.join(process.cwd(), '../db/test_padel.db')
    : path.join(process.cwd(), '../db/padel.db');
  return new Database(dbPath);
};

export interface CourtEntity {
  id: number;
  name: string; // citing Court.name (data-model.md)
}

export const CourtModel = {
  findAll: (): CourtEntity[] => {
    const db = getDb();
    const stmt = db.prepare('SELECT id, name FROM courts');
    const courts = stmt.all() as CourtEntity[];
    db.close();
    return courts;
  },

  findById: (id: number): CourtEntity | undefined => {
    const db = getDb();
    const stmt = db.prepare('SELECT id, name FROM courts WHERE id = ?');
    const court = stmt.get(id) as CourtEntity | undefined;
    db.close();
    return court;
  }
};
