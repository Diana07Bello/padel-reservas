# Quickstart Validation Guide: Padel Reservation System

This guide outlines the steps to validate the Padel Reservation System implementation end-to-end.

## Prerequisites
- Node.js 20+
- SQLite3 CLI (optional, for DB inspection)

## Setup
1. Initialize the database: `npm run db:init` (Seeding 5 courts).
2. Install dependencies: `npm install`.
3. Start the backend: `npm run dev:backend`.
4. Start the frontend: `npm run dev:frontend`.

## Validation Scenarios

### 1. User Registration & Auth
- **Action**: Register a new account via the UI.
- **Expected**: Redirect to dashboard; JWT token stored in `localStorage`.
- **Verify**: Try accessing `/api/reservations/me` without a token; should return `401`.

### 2. Grid & Operating Hours
- **Action**: View the grid for any court.
- **Expected**: Slots visible only from 06:00 to 23:00.
- **Verify**: Ensure 05:00 and 00:00 slots are not rendered.

### 3. Collision Prevention (The "Critical" Rule)
- **Action**: Open two browser tabs. Attempt to book the same slot (e.g., Laureles, 14:00) at the same time.
- **Expected**: One succeeds; the other returns a `409 Conflict` with a "Court already reserved" message.

### 4. Cancellation Policy (24h Rule)
- **Action**: Create a reservation for 3 days from now. Attempt to cancel it.
- **Expected**: Success.
- **Action**: Create a reservation for 10 hours from now (via DB tweak or manual clock). Attempt to cancel.
- **Expected**: Error `400` with "Cancellation must be made 24h in advance".

### 5. Single Active Reservation
- **Action**: Book a slot for tomorrow at 10:00. Attempt to book another slot for the same or different day.
- **Expected**: Error `409` with "You already have an active reservation".
