# Research: Padel Reservation System

## Decision: JWT-based Authentication
- **Rationale**: Provides a stateless way to handle sessions that integrates well with the React/Node stack. SQLite will store the hashed passwords.
- **Alternatives considered**: `express-session` with SQLite storage (rejected for increased complexity in the flat structure).

## Decision: Transactional Collision Prevention
- **Rationale**: Use SQLite `BEGIN TRANSACTION` and a `UNIQUE` constraint on `(court_id, reservation_date, start_time)`. Before inserting, the service will run a `SELECT` count within the transaction.
- **Alternatives considered**: Optimistic locking (rejected as transactions provide stronger guarantees for the "CRITICAL" rule).

## Decision: Testing with Vitest and Supertest
- **Rationale**: Vitest offers superior performance and compatibility with React/Vite. Supertest is the industry standard for Express API testing.
- **Alternatives considered**: Jest (rejected for slower performance with ESM/TypeScript).

## Decision: Flat Project Initialization
- **Rationale**: Create `backend` and `frontend` using standard generators (`npm init`, `vite create`) and then strip down any complex patterns to maintain the "Simple Structure" requested.
- **Alternatives considered**: Monorepo tools like Nx or Turbo (rejected as they violate the "no overengineering" rule).
