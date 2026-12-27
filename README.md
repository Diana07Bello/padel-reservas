# Sistema de Reservas de Pádel

Aplicación web full-stack para la gestión de reservas de canchas de pádel.

## Stack Tecnológico
- **Frontend**: React, TypeScript, Tailwind CSS, Vite.
- **Backend**: Node.js, Express, TypeScript.
- **Base de Datos**: SQLite local (`padel.db`) mediante `better-sqlite3`.

## Reglas Principales y Dominio
1. **Catálogo Cerrado**: 5 canchas fijas (Laureles, El Poblado, Belén, Robledo, Envigado).
2. **Bloques de Tiempo**: Formato de 24 horas (06:00 a 23:00).
3. **Prevención de Colisiones**: Validación estricta y transaccional antes de persistir cualquier reserva.
4. **Límite Activo**: Máximo 1 reserva activa por usuario.
5. **Cancelación**: Permitida únicamente con al menos 24 horas de anticipación.

## Instrucciones de Ejecución (Quickstart)

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```
