# Integral Gym — Requisitos del Proyecto

Este archivo es el entry point para el workflow multi-agente de opencode.

## Fuente de requisitos

Los requisitos detallados del proyecto están definidos en:

- **Índice de User Stories:** [`docs/user-stories-index.md`](../../docs/user-stories-index.md)
- **Detalle por US:** `docs/user-stories/US-XXX.md` (de US-001 a US-042)

Cada US contiene descripción, criterios de aceptación y checklist de implementación.

## Sprints

| Sprint | US | Área |
|--------|----|------|
| Sprint 1 | US-001–006 | Config + Auth |
| Sprint 2 | US-007–010 | Clientes + Membresías |
| Sprint 3 | US-011–012 | Pagos |
| Sprint 4 | US-013–016 | Asistencias + Biometría + Invitados |
| Sprint 5 | US-017–022 | Productos + Proveedores |
| Sprint 6 | US-023–027 | Ventas + Caja + Devoluciones + Promos + Auditoría |
| Sprint 7 | US-028–030 | Rutinas + Medidas + Empleados |
| Sprint 8 | US-031–035 | Reportes + Dashboard |
| Sprint 9 | US-036–042 | Config + Backup + Electron |

## Stack tecnológico

- Frontend: React + Vite + Tailwind CSS + Zustand
- Backend: Express + Drizzle ORM + SQLite
- Desktop: Electron
- Biometría: koffi + SDKs nativos
- Testing: Vitest + Supertest