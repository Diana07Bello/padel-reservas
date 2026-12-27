import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../src/index';
import { initDb } from '../src/db/init';
import path from 'path';

describe('My Bookings & Cancellation Tests (US4 / FR-008)', () => {
  beforeEach(() => {
    initDb(path.join(process.cwd(), '../db/test_padel.db'));
  });

  it('should allow viewing and cancelling a future reservation with >24h lead time', async () => {
    // Register user
    const resAuth = await request(app)
      .post('/api/auth/register')
      .send({ email: 'bookuser@example.com', password: 'password123' });
    const token = resAuth.body.token;

    const courtsRes = await request(app).get('/api/courts');
    const courtId = courtsRes.body[0].id;

    // Create reservation far in the future
    const booking = await request(app)
      .post('/api/reservations')
      .set('Authorization', `Bearer ${token}`)
      .send({ courtId, date: '2028-01-01', startTime: 10 });

    expect(booking.status).toBe(201);
    const reservationId = booking.body.id;

    // View my bookings
    const myBookings = await request(app)
      .get('/api/reservations/me')
      .set('Authorization', `Bearer ${token}`);

    expect(myBookings.status).toBe(200);
    expect(myBookings.body.length).toBe(1);
    expect(myBookings.body[0].id).toBe(reservationId);

    // Cancel booking (>24h ahead)
    const cancelRes = await request(app)
      .delete(`/api/reservations/${reservationId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(cancelRes.status).toBe(204);
  });
});
