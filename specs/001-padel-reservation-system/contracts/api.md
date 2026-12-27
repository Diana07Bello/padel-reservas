# API Contract: Padel Reservation System

## Authentication

### POST `/api/auth/register`
- **Body**: `{ email, password }`
- **Success**: `201 Created` + `{ token, user: { id, email } }`
- **Errors**: `400 Bad Request` (Invalid format), `409 Conflict` (Email taken)

### POST `/api/auth/login`
- **Body**: `{ email, password }`
- **Success**: `200 OK` + `{ token, user: { id, email } }`
- **Errors**: `401 Unauthorized` (Invalid credentials)

## Courts

### GET `/api/courts`
- **Success**: `200 OK` + `[{ id, name }]`

## Reservations

### GET `/api/reservations?courtId=X&date=YYYY-MM-DD`
- **Success**: `200 OK` + `[{ id, startTime, endTime, status: "Reserved" | "Available" }]`
- **Note**: Other users' reservations must hide `userId`.

### POST `/api/reservations`
- **Header**: `Authorization: Bearer <token>`
- **Body**: `{ courtId, date, startTime }`
- **Success**: `201 Created` + `{ id, ... }`
- **Errors**: 
  - `401 Unauthorized` (Missing/Invalid token)
  - `400 Bad Request` (Past date, invalid court)
  - `409 Conflict` (Collision: already reserved or user has active booking)

### DELETE `/api/reservations/:id`
- **Header**: `Authorization: Bearer <token>`
- **Success**: `204 No Content`
- **Errors**: 
  - `401 Unauthorized` (Not the owner)
  - `400 Bad Request` (<24h lead time violation)

### GET `/api/reservations/me`
- **Header**: `Authorization: Bearer <token>`
- **Success**: `200 OK` + `[{ id, courtName, date, startTime, status }]`
