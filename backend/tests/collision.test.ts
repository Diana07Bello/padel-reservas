import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../src/index';
import { initDb } from '../src/db/init';
import path from 'path';

describe('Collision Prevention Tests (CRITICAL)', () => {
  beforeEach(() => {
    initDb(path.join(process.cwd(), '../db/test_padel.db'));
  });

  it('should prevent double booking of the same slot by concurrent users (FR-004)', async () => {
    // Register User A
    const resA = await request(app)
      .post('/api/auth/register')
      .send({ email: 'usera@example.com', password: 'password123' });
    const tokenA = resA.body.token;

    // Register User B
    const resB = await request(app)
      .post('/api/auth/register')
      .send({ email: 'userb@example.com', password: 'password123' });
    const tokenB = resB.body.token;

    // Get courts
    const courtsRes = await request(app).get('/api/courts');
    const courtId = courtsRes.body[0].id;

    const bookingPayload = {
      courtId,
      date: '2026-12-30',
      startTime: 10
    };

    // Simulate concurrent bookings
    const [bookingA, bookingB] = await Promise.all([
      request(app)
        .post('/api/reservations')
        .set('Authorization', `Bearer ${tokenA}`)
        .send(bookingPayload),
      request(app)
        .post('/api/reservations')
        .set('Authorization', `Bearer ${tokenB}`)
        .send(bookingPayload)
    ]);

    // Exactly one should succeed (201) and the other fail with conflict (409)
    const statuses = [bookingA.status, bookingB.status].sort();
    expect(statuses).toEqual([201, 409]);
  });
});
