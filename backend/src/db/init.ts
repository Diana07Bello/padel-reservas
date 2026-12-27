import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

export const initDb = (dbPath: string = path.join(process.cwd(), '../db/padel.db')) => {
  const dbDir = path.dirname(dbPath);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  const db = new Database(dbPath);

  const schemaPath = path.join(process.cwd(), '../db/schema.sql');
  if (fs.existsSync(schemaPath)) {
    const schema = fs.readFileSync(schemaPath, 'utf8');
    db.exec(schema);
  }

  // Seed the 5 mandatory courts (Catálogo Cerrado)
  const courts = [
    'Cancha Laureles',
    'Cancha El Poblado',
    'Cancha Belén',
    'Cancha Robledo',
    'Cancha Envigado'
  ];

  const insertCourt = db.prepare('INSERT OR IGNORE INTO courts (name) VALUES (?)');
  const insertMany = db.transaction((courtList: string[]) => {
    for (const court of courtList) {
      insertCourt.run(court);
    }
  });

  insertMany(courts);

  return db;
};

if (require.main === module) {
  initDb();
  console.log('Database initialized and courts seeded successfully.');
}
