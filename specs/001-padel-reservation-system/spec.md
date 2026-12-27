# Feature Specification: Padel Reservation System

**Feature Branch**: `001-padel-reservation-system`

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "## Features principales ### 1. AutenticaciÃ³n de Usuarios - Los usuarios deben poder registrarse e iniciar sesiÃ³n usando un correo electrÃ³nico y contraseÃ±a. - Solo los usuarios con una sesiÃ³n activa pueden visualizar la disponibilidad completa y realizar reservas. - Los usuarios solo pueden gestionar sus propias reservas, no las de terceros. ### 2. ExploraciÃ³n y SelecciÃ³n de Canchas - El sistema debe listar estÃ¡ticamente las 5 canchas disponibles: Cancha Laureles, Cancha El Poblado, Cancha BelÃ©n, Cancha Robledo, y Cancha Envigado. - El usuario debe poder seleccionar una fecha especÃ­fica en un calendario para ver la disponibilidad. - Para la fecha seleccionada, el sistema debe mostrar la grilla de horarios de 24 horas (en bloques de 1 hora) para la cancha elegida. - El sistema debe indicar claramente quÃ© bloques horarios estÃ¡n \"Disponibles\" y cuÃ¡les estÃ¡n \"Reservados\". - Un usuario solo puede tener una reserva activa a la vez ### 3. CreaciÃ³n de Reservas - El usuario puede seleccionar un bloque horario disponible y confirmar su reserva. - **Regla CrÃ­tica (PrevenciÃ³n de colisiÃ³n):** Antes de confirmar, el sistema debe re-validar que el bloque siga disponible. Si otro usuario tomÃ³ el turno en ese lapso de tiempo, la reserva debe ser rechazada con un mensaje de error claro. - Las reservas solo pueden hacerse en bloques enteros (ej. 14:00 a 15:00). - No se pueden realizar reservas en fechas u horarios que ya hayan transcurrido (pasado). ### 4. GestiÃ³n Mis Reservas - El usuario debe tener un panel donde pueda ver la lista de sus reservas futuras y su historial de reservas pasadas. - Cada Ã­tem de la lista debe mostrar: Nombre de la cancha, Fecha y Hora. - El usuario puede cancelar una reserva futura seleccionÃ¡ndola en su panel y confirmando la acciÃ³n. ## Lo que NO se va a construir en esta iteraciÃ³n (Non-Goals) - NO habrÃ¡ pasarela de pagos integrados (el pago se manejarÃ¡ presencialmente en el club). - NO habrÃ¡ panel de administrador web para agregar, editar o eliminar canchas (el listado de 5 canchas es inmutable en el cÃ³digo). - NO habrÃ¡ notificaciones externas (ni correos transaccionales de confirmaciÃ³n, ni mensajes SMS/WhatsApp). - NO habrÃ¡ reservas de mÃ¡s de 1 hora continua en un solo clic (si alguien quiere 2 horas, debe hacer 2 reservas independientes). - NO habrÃ¡ sistema de \"matchmaking\" para buscar compaÃ±eros de juego o torneos.\"

## Clarifications

### Session 2026-12-26
- Q: What is the minimum lead time required for a user to cancel a future reservation? → A: 24 hours: Cancellation must occur at least a day in advance.
- Q: How should the system handle reservations for the 24th hour (23:00 to 00:00)? → A: Hidden: The grid only shows a subset of hours (e.g., 06:00 to 23:00).
- Q: What user information should be displayed in the "Reserved" slots to other users? → A: Anonymous: Only show that the slot is "Reserved".

## User Scenarios & Testing *(mandatory)*

### User Story 1 - User Authentication (Priority: P1)

As a new player, I want to create an account and log in so that I can access the court reservation system.

**Why this priority**: Essential for identifying users and enforcing the "one active reservation" rule.

**Independent Test**: Can be tested by creating a user and verifying that only logged-in users can see the availability grid.

**Acceptance Scenarios**:

1. **Given** no active session, **When** I register with email and password, **Then** an account is created and I am logged in.
2. **Given** an existing account, **When** I enter correct credentials, **Then** I am granted access to the reservation features.
3. **Given** no active session, **When** I try to view the availability grid, **Then** I am redirected to the login page.

---

### User Story 2 - Court Exploration (Priority: P1)

As a logged-in user, I want to select a court and a date to see which time slots are available.

**Why this priority**: Core functionality needed before a reservation can be made.

**Independent Test**: Can be tested by navigating to the dashboard, selecting a court from the list of 5, and picking a date to see the 24-hour grid.

**Acceptance Scenarios**:

1. **Given** a logged-in session, **When** I select one of the 5 courts (Laureles, El Poblado, Belén, Robledo, Envigado), **Then** I see the availability grid for the current date showing slots from 06:00 to 23:00.
2. **Given** the court view, **When** I select a future date on the calendar, **Then** the grid updates to show "Available" and "Reserved" slots from 06:00 to 23:00 for that specific day.

---

### User Story 3 - Booking a Court (Priority: P1)

As a logged-in user, I want to book an available 1-hour slot so that I can play padel.

**Why this priority**: The primary goal of the application. Includes critical collision prevention logic.

**Independent Test**: Can be tested by selecting an available slot and confirming. Verified by checking the database for the record and ensuring no other user can book it simultaneously.

**Acceptance Scenarios**:

1. **Given** an available slot in the future, **When** I confirm the booking, **Then** the slot status changes to "Reserved" and is linked to my account.
2. **Given** I already have one future reservation, **When** I try to book another slot, **Then** the system rejects the request.
3. **Given** two users trying to book the same slot, **When** User A confirms first, **Then** User B receives a "Court already reserved" error message upon their confirmation attempt.

---

### User Story 4 - Managing My Bookings (Priority: P2)

As a user, I want to see my upcoming reservations and have the option to cancel them.

**Why this priority**: Provides transparency and allows freeing up slots for others.

**Independent Test**: Can be tested by viewing the "My Bookings" panel and successfully cancelling a future reservation.

**Acceptance Scenarios**:

1. **Given** the "My Bookings" panel, **When** I view the list, **Then** I see my future reservations and my history (past reservations) with court name, date, and time.
2. **Given** a future reservation more than 24 hours away, **When** I select cancel and confirm, **Then** the reservation is removed and the slot becomes "Available" for others.
3. **Given** a future reservation less than 24 hours away, **When** I try to cancel, **Then** the system rejects the cancellation and explains the 24-hour policy.

---

### Edge Cases

- **Concurrent Booking**: Two users click "Book" at the same time for the same slot. The system MUST only allow the first one to succeed.
- **Past Bookings**: A user attempts to book a slot for "yesterday" or a time that has already passed today. The system MUST reject this.
- **Clock Drift**: The server time vs user time. The system MUST use the server time for all validations.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow users to register and log in via email and password.
- **FR-002**: System MUST display a static list of exactly 5 courts: Laureles, El Poblado, Belén, Robledo, and Envigado.
- **FR-003**: System MUST provide an availability grid showing 1-hour blocks from 06:00 to 23:00 for a selected court and date. Reserved slots MUST be shown as anonymous "Reserved" status to other users.
- **FR-004**: System MUST re-validate slot availability immediately before persisting a reservation (Collision Prevention).
- **FR-005**: System MUST limit users to exactly ONE active (future) reservation at any given time.
- **FR-006**: System MUST prevent reservations for dates or times in the past.
- **FR-007**: System MUST allow users to view their own reservation history and future bookings.
- **FR-008**: System MUST allow users to cancel their own future reservations if the cancellation is made at least 24 hours before the reservation start time.

### Key Entities

- **User**: Represents a registered player. Attributes: ID, email, hashed password.
- **Court**: Represents one of the 5 physical spaces. Attributes: ID, Name (static).
- **Reservation**: Represents a booked slot. Attributes: ID, UserID, CourtID, Date, StartTime (0-23), EndTime (StartTime + 1).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Zero double-bookings allowed by the system validation logic.
- **SC-002**: Users can complete a booking in under 4 clicks from the court selection screen.
- **SC-003**: Availability grid updates in under 500ms when switching dates.
- **SC-004**: Unauthorized users are 100% blocked from viewing or creating reservations.

## Assumptions

- **Local Use**: Users are in the same timezone as the club.
- **Court Stability**: The list of 5 courts will not change during this iteration.
- **No Payments**: Payment handling is outside the system's scope; "Reserved" means the slot is held regardless of payment status.
- **Single Slot**: Each reservation is exactly 1 hour. Multi-hour blocks require multiple independent reservations.
