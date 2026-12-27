import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../src/index';
import { initDb } from '../src/db/init';
import path from 'path';

describe('Reservations Exploration Tests', () => {
  beforeEach(() => {
    initDb(path.join(process.cwd(), '../db/test_padel.db'));
  });

  it('should list all available courts', async () => {
    const res = await request(app).get('/api/courts');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(5);
    expect(res.body.map((c: any) => c.name)).toContain('Cancha Laureles');
  });

  it('should return availability grid for a court and date', async () => {
    const courtsRes = await request(app).get('/api/courts');
    const courtId = courtsRes.body[0].id;

    const res = await request(app)
      .get(`/api/reservations?courtId=${courtId}&date=2026-12-30`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    // Should show blocks from 06:00 to 23:00 (18 slots)
    expect(res.body.length).toBe(18);
    expect(res.body[0]).toHaveProperty('startTime', 6);
    expect(res.body[17]).toHaveProperty('startTime', 23);
  });
});
