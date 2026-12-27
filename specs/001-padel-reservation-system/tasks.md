---

description: "Task list for Padel Reservation System implementation"
---

# Tasks: Padel Reservation System

**Input**: Design documents from `/specs/001-padel-reservation-system/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Tests are requested as per Spec Kit standards to ensure the "Critical" collision prevention rule and other constraints are verified.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `backend/src/`, `frontend/src/`, `db/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create project structure with `backend/`, `frontend/`, and `db/` directories
- [X] T002 Initialize backend project with Express, TypeScript, and `better-sqlite3` in `backend/package.json`
- [x] T003 Initialize frontend project with Vite, React, TypeScript, and Tailwind CSS in `frontend/package.json`
- [x] T004 [P] Configure Vitest for both `backend/` and `frontend/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Create SQLite schema in `db/schema.sql` citing `User.email`, `User.password_hash`, `Court.name`, `Reservation.court_id`, `Reservation.reservation_date`, `Reservation.start_time` (data-model.md)
- [x] T006 Implement database initialization script in `backend/src/db/init.ts` with court seeding (Laureles, El Poblado, Belén, Robledo, Envigado)
- [x] T007 [P] Implement base JWT authentication middleware in `backend/src/middleware/auth.ts`
- [x] T008 [P] Setup Express API routing structure in `backend/src/index.ts`
- [x] T009 [P] Create API client utility in `frontend/src/services/api.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - User Authentication (Priority: P1) 🎯 MVP

**Goal**: Allow users to register and log in to access the system

**Independent Test**: Verify that a user can register, log in, and receive a JWT token; verify unauthorized access is blocked.

### Tests for User Story 1
- [x] T010 [P] [US1] Integration tests for register/login endpoints in `backend/tests/auth.test.ts`
- [x] T011 [US1] UI tests for Login and Register pages in `frontend/tests/auth.e2e.test.tsx`

### Implementation for User Story 1
- [x] T012 [P] [US1] Implement User model queries in `backend/src/models/user.ts` citing `User.email` and `User.password_hash` (data-model.md)
- [x] T013 [US1] Implement Auth controller in `backend/src/controllers/auth.ts` citing `User.email` (data-model.md)
- [x] T014 [P] [US1] Create Login and Register pages in `frontend/src/pages/Auth.tsx`
- [x] T015 [US1] Implement auth state provider/hook in `frontend/src/hooks/useAuth.ts`

**Checkpoint**: User Story 1 complete - Authentication is functional.

---

## Phase 4: User Story 2 - Court Exploration (Priority: P1)

**Goal**: Select a court and date to view availability grid (06:00-23:00)

**Independent Test**: Verify the grid displays correct "Available" and "Reserved" slots for the selected court/date.

### Tests for User Story 2
- [x] T016 [P] [US2] Integration test for GET `/api/reservations` in `backend/tests/reservations.test.ts`
- [x] T017 [US2] UI test for the availability grid in `frontend/tests/grid.test.tsx`

### Implementation for User Story 2
- [x] T018 [P] [US2] Implement Court model queries in `backend/src/models/court.ts` citing `Court.name` (data-model.md)
- [x] T019 [P] [US2] Implement Reservation lookup queries in `backend/src/models/reservation.ts` citing `Reservation.reservation_date` and `Reservation.start_time` (data-model.md)
- [x] T020 [US2] Implement court and reservation list endpoints in `backend/src/controllers/courts.ts` and `backend/src/controllers/reservations.ts`
- [x] T021 [P] [US2] Create Court Selector component in `frontend/src/components/CourtSelector.tsx`
- [x] T022 [US2] Create Availability Grid component (06:00-23:00) in `frontend/src/components/Grid.tsx`

**Checkpoint**: User Story 2 complete - Users can browse court availability.

---

## Phase 5: User Story 3 - Booking a Court (Priority: P1)

**Goal**: Book a 1-hour slot with collision prevention

**Independent Test**: Verify a booking succeeds, fails if a collision occurs, or if the user already has an active booking.

### Tests for User Story 3
- [x] T023 [P] [US3] Collision prevention integration test with concurrent requests in `backend/tests/collision.test.ts`
- [x] T024 [US3] Active reservation limit test in `backend/tests/limits.test.ts`

### Implementation for User Story 3
- [x] T025 [US3] Implement reservation creation with SQLite transaction in `backend/src/services/reservationService.ts` citing `Reservation.court_id`, `Reservation.reservation_date`, `Reservation.start_time`, `FR-004`, `FR-005`, and `FR-006` (data-model.md)
- [x] T026 [US3] Implement POST `/api/reservations` endpoint in `backend/src/controllers/reservations.ts`
- [x] T027 [US3] Add "Book Now" functionality to the grid in `frontend/src/components/Grid.tsx`

**Checkpoint**: User Story 3 complete - Booking functionality is fully operational with critical guards.

---

## Phase 6: User Story 4 - Managing My Bookings (Priority: P2)

**Goal**: View and cancel own reservations (24h lead time rule)

**Independent Test**: Verify user can see history and cancel future bookings >24h away.

### Tests for User Story 4
- [x] T028 [P] [US4] Integration test for GET `/api/reservations/me` and DELETE `/api/reservations/:id` in `backend/tests/my_bookings.test.ts`
- [ ] T029 [US4] UI test for the "My Bookings" panel and cancellation flow in `frontend/tests/my_bookings.e2e.test.ts`

### Implementation for User Story 4
- [x] T030 [P] [US4] Implement "My Reservations" query in `backend/src/models/reservation.ts` citing `Reservation.user_id` (data-model.md)
- [x] T031 [US4] Implement deletion logic with 24h check in `backend/src/services/reservationService.ts` citing `FR-008` (data-model.md)
- [x] T032 [US4] Create "My Bookings" panel in `frontend/src/pages/MyBookings.tsx`

**Checkpoint**: User Story 4 complete - Users can manage their reservations.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements and validation

- [x] T033 [P] Implement user-friendly error messages in `frontend/src/services/errorOverlay.ts`
- [x] T034 Add loading states and transitions in the frontend
- [x] T035 [P] Final documentation update and `README.md`
- [ ] T036 Run full `quickstart.md` validation scenarios

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Initial project bootstrap.
- **Foundational (Phase 2)**: Database and Auth base. BLOCKS all stories.
- **User Stories (Phase 3-6)**: Prioritized P1 (US1, US2, US3) then P2 (US4).

### Parallel Opportunities

- T003 (Linting) and T004 (Vitest) can run in parallel.
- T007 (Auth), T008 (Routing), and T009 (API client) are independent.
- After Phase 2, US1 and US2 can theoretically start in parallel, though US1 is usually the gate for real testing.
- Within stories, models and initial UI can often run in parallel.

---

## Parallel Example: User Story 2

```bash
# Models can be implemented independently:
Task: "Implement Court model queries in backend/src/models/court.ts"
Task: "Implement Reservation lookup queries in backend/src/models/reservation.ts"

# UI components can be developed in parallel:
Task: "Create Court Selector component in frontend/src/components/CourtSelector.tsx"
Task: "Create Availability Grid component in frontend/src/components/Grid.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 & 2 & 3)

1. Complete Setup and Foundational.
2. Complete US1 (Auth) + US2 (Grid) + US3 (Booking).
3. **STOP and VALIDATE**: This provides the core value (Booking a court).

### Incremental Delivery

1. Foundation ready.
2. Auth + Grid + Booking (MVP).
3. Management (History/Cancellation).
4. Final Polish.

---

## Notes

- [P] tasks indicate files are different and logic is independent.
- Citations to `data-model.md` are included for all data-carrying tasks.
- SQL queries must be pure/better-sqlite3 per constitution.
