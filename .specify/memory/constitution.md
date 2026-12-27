<!--
<sync_impact_report>
- Version change: [N/A] → 1.0.0
- List of modified principles:
    - [PRINCIPLE_1_NAME] → I. Catálogo Cerrado
    - [PRINCIPLE_2_NAME] → II. Bloques de Tiempo y Autenticación
    - [PRINCIPLE_3_NAME] → III. Prevención de Colisiones (CRÍTICA)
    - [PRINCIPLE_4_NAME] → IV. Estructura y Estilo Simple
    - [PRINCIPLE_5_NAME] → V. Reglas SDD y Comportamiento del Agente
- Added sections:
    - Stack Tecnológico
    - Manejo de Errores y Validaciones
- Removed sections: None
- Follow-up TODOs: None
</sync_impact_report>
-->

# Sistema de Reservas de Pádel Constitution

## Core Principles

### I. Catálogo Cerrado
El sistema maneja exclusivamente un conjunto fijo de 5 canchas: Cancha Laureles, Cancha El Poblado, Cancha Belén, Cancha Robledo, y Cancha Envigado. No se deben añadir ni permitir la creación de nuevas canchas fuera de este catálogo.

### II. Bloques de Tiempo y Autenticación
Las reservas operan estrictamente en formato de 24 horas para evitar ambigüedades. Todo flujo de reserva o gestión de tiempos exige obligatoriamente que exista un usuario con una sesión activa y verificada.

### III. Prevención de Colisiones (CRÍTICA)
Esta es la regla más importante del sistema: bajo ninguna circunstancia se puede persistir una reserva en la base de datos sin validar previamente que la cancha seleccionada esté disponible en el horario solicitado. El sistema debe fallar de forma segura ante cualquier intento de duplicidad.

### IV. Estructura y Estilo Simple
Se debe evitar la sobreingeniería y patrones complejos como "Clean Architecture". El proyecto mantiene una estructura plana (`/frontend`, `/backend`, `/db`) y prioriza la programación funcional mediante el uso de Hooks en React. La nomenclatura debe ser consistente: `camelCase` para variables/funciones y `PascalCase` para Tipos/Interfaces.

### V. Reglas SDD y Comportamiento del Agente
El agente de IA debe operar bajo el principio de "Cero Código Sombra", implementando exclusivamente lo documentado en el `spec.md`. Si se detectan contradicciones con esta Constitución o fallas lógicas en las instrucciones, el agente debe detenerse inmediatamente y solicitar una actualización de la documentación.

## Stack Tecnológico

El stack tecnológico es inmutable para asegurar la simplicidad y coherencia del sistema:
- **Frontend / UI:** React con Tailwind CSS para el diseño visual.
- **Backend:** Node.js utilizando el framework Express.
- **Base de Datos:** SQLite local (archivo `padel.db`) gestionado mediante `better-sqlite3` o SQL puro. No se permite el uso de ORMs pesados.
- **Lenguaje:** TypeScript obligatorio en todas las capas del stack.

## Manejo de Errores y Validaciones

- **Interfaz de Usuario:** No se deben exponer errores técnicos crudos o *stack traces* al usuario final. Los errores deben ser interceptados y presentados como mensajes amigables (ej: "La cancha ya fue reservada en este horario").
- **Backend:** Las respuestas de error deben utilizar códigos de estado HTTP semánticos: 400 (Petición Inválida), 401 (No Autenticado), 409 (Conflicto de Reserva).

## Governance

Esta constitución actúa como la ley suprema del proyecto "Sistema de Reservas de Pádel". Todas las implementaciones, revisiones de código y tareas automatizadas deben verificar el cumplimiento de estos principios. Las enmiendas a este documento deben ser documentadas y ratificadas antes de impactar el código fuente.

**Version**: 1.0.0 | **Ratified**: 2026-12-26 | **Last Amended**: 2026-12-26
