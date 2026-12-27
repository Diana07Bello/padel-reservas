import Database from 'better-sqlite3';
import path from 'path';

// Helper to get db instance (using active DB or test DB)
const getDb = () => {
  const dbPath = process.env.NODE_ENV === 'test' 
    ? path.join(process.cwd(), '../db/test_padel.db')
    : path.join(process.cwd(), '../db/padel.db');
  return new Database(dbPath);
};

export interface UserEntity {
  id: number;
  email: string; // citing User.email (data-model.md)
  password_hash: string; // citing User.password_hash (data-model.md)
  created_at: string;
}

export const UserModel = {
  create: (email: string, password_hash: string): UserEntity => {
    const db = getDb();
    const stmt = db.prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)');
    const result = stmt.run(email, password_hash);
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid) as UserEntity;
    db.close();
    return user;
  },

  findByEmail: (email: string): UserEntity | undefined => {
    const db = getDb();
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    const user = stmt.get(email) as UserEntity | undefined;
    db.close();
    return user;
  },

  findById: (id: number): UserEntity | undefined => {
    const db = getDb();
    const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
    const user = stmt.get(id) as UserEntity | undefined;
    db.close();
    return user;
  }
};
