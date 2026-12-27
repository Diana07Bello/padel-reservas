import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../src/index';
import { initDb } from '../src/db/init';
import path from 'path';

describe('Active Reservation Limit Tests (FR-005)', () => {
  beforeEach(() => {
    initDb(path.join(process.cwd(), '../db/test_padel.db'));
  });

  it('should prevent a user from having more than one active reservation at a time', async () => {
    const resAuth = await request(app)
      .post('/api/auth/register')
      .send({ email: 'limituser@example.com', password: 'password123' });
    const token = resAuth.body.token;

    const courtsRes = await request(app).get('/api/courts');
    const courtId1 = courtsRes.body[0].id;
    const courtId2 = courtsRes.body[1].id;

    // First booking should succeed
    const booking1 = await request(app)
      .post('/api/reservations')
      .set('Authorization', `Bearer ${token}`)
      .send({ courtId: courtId1, date: '2026-12-30', startTime: 10 });

    expect(booking1.status).toBe(201);

    // Second booking (even for a different court) should fail with 409
    const booking2 = await request(app)
      .post('/api/reservations')
      .set('Authorization', `Bearer ${token}`)
      .send({ courtId: courtId2, date: '2026-12-30', startTime: 11 });

    expect(booking2.status).toBe(409);
    expect(booking2.body).toHaveProperty('error');
  });
});
