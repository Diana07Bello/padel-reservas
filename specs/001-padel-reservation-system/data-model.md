# Data Model: Padel Reservation System

## Entities

### User
- `id`: INTEGER PRIMARY KEY AUTOINCREMENT
- `email`: TEXT UNIQUE NOT NULL
- `password_hash`: TEXT NOT NULL
- `created_at`: DATETIME DEFAULT CURRENT_TIMESTAMP

### Court (Static List)
- `id`: INTEGER PRIMARY KEY AUTOINCREMENT
- `name`: TEXT UNIQUE NOT NULL
- *Note: Seeded with 5 courts: Laureles, El Poblado, Belén, Robledo, Envigado.*

### Reservation
- `id`: INTEGER PRIMARY KEY AUTOINCREMENT
- `user_id`: INTEGER NOT NULL (References User.id)
- `court_id`: INTEGER NOT NULL (References Court.id)
- `reservation_date`: DATE NOT NULL (YYYY-MM-DD)
- `start_time`: INTEGER NOT NULL (6-23, representing the hour)
- `end_time`: INTEGER NOT NULL (StartTime + 1)
- `created_at`: DATETIME DEFAULT CURRENT_TIMESTAMP

## Constraints & Validations
- **FR-004 (Collision Prevention)**: UNIQUE constraint on `(court_id, reservation_date, start_time)`.
- **FR-005 (One Active Reservation)**: Check constraint or application logic to ensure a `user_id` only has one reservation where `reservation_date >= current_date`.
- **FR-006 (Past Bookings)**: Application logic to reject reservations if `(reservation_date < today)` or `(reservation_date == today AND start_time <= current_hour)`.

## State Transitions
- **Available**: No record exists for the `(court_id, reservation_date, start_time)` tuple.
- **Reserved**: A record exists.
- **Cancelled**: The record is deleted (hard delete) or marked as cancelled (soft delete - [RESEARCH DECISION: Hard delete preferred for simplicity]).
