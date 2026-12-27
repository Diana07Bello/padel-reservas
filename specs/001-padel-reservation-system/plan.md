# Implementation Plan: Padel Reservation System

**Branch**: `001-padel-reservation-system` | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

**Note**: This template is filled in by the `/speckit.plan` command; its definition describes the execution workflow.

## Summary
Implement a padel court reservation system allowing users to book 1-hour slots for 5 specific courts (Laureles, El Poblado, Belén, Robledo, Envigado) between 06:00 and 23:00. The solution uses a React frontend with Tailwind CSS, a Node.js/Express backend, and a local SQLite database with strict collision prevention logic.

## Technical Context

**Language/Version**: TypeScript (Node.js 20+ recommended)

**Primary Dependencies**: React (Hooks), Express, Tailwind CSS, `better-sqlite3`

**Storage**: SQLite (`padel.db`)

**Testing**: Vitest (Unit/Integration), Supertest (API), Playwright (E2E) - [NEEDS CLARIFICATION: Confirm test runner preference]

**Target Platform**: Modern Web Browsers

**Project Type**: Full-stack Web Application

**Performance Goals**: 
- Grid updates < 500ms
- Immediate collision detection feedback

**Constraints**: 
- No heavy ORMs (SQL/better-sqlite3 only)
- Flat structure: `/frontend`, `/backend`, `/db`
- Strictly 1-hour blocks
- 24-hour cancellation lead time

**Scale/Scope**: 
- 5 Courts (static)
- Max 1 active reservation per user

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Principle I (Catálogo Cerrado)**: PASS - FR-002 enforces the static list of 5 courts.
- **Principle II (Bloques/Auth)**: PASS - FR-001 enforces session; logic uses 24h format.
- **Principle III (Colisiones)**: PASS - FR-004 enforces re-validation before DB write.
- **Principle IV (Estructura)**: PASS - Plan adopts the requested flat structure.
- **Principle VI (Stack)**: PASS - React/Node/SQLite/TS strictly followed.
- **Principle VII (Errores)**: PASS - FR requirements include user-friendly error handling.

## Project Structure

### Documentation (this feature)

```text
specs/001-padel-reservation-system/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── controllers/    # API Request handling
│   ├── services/       # Business logic (Collision prevention)
│   ├── models/         # SQL queries (better-sqlite3)
│   ├── middleware/     # Auth checks
│   └── index.ts        # Entry point
└── tests/

frontend/
├── src/
│   ├── components/     # UI Grid, Court Selector
│   ├── hooks/          # Booking logic, Auth state
│   ├── services/       # API Clients
│   └── pages/          # Dashboard, Login, Register
└── tests/

db/
└── schema.sql          # Initial database setup
```

**Structure Decision**: A dual-directory structure (`/backend`, `/frontend`) with a shared `/db` folder for the SQLite schema and database file, adhering to the "Flat Structure" requirement while maintaining clear separation of concerns.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
