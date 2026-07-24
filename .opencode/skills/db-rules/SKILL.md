---
name: db-rules
description: Reglas para diseño de base de datos con Drizzle ORM + SQLite del sistema Integral Gym
---

# Database Rules — Integral Gym

## Schema Design
- 1 archivo por módulo en `src/db/schema/`
- Relaciones en `src/db/relations.ts`
- Usar `sqliteTable` de drizzle-orm/sqlite-core
- IDs: `text('id').primaryKey().$defaultFn(() => crypto.randomUUID())`
- Timestamps: `text('created_at').notNull().defaultNow()`

## Tipos SQLite
| Concepto | SQLite |
|----------|--------|
| IDs | `text` (UUID) |
| Strings | `text` |
| Números enteros | `integer` |
| Decimales | `real` |
| Booleanos | `integer` (0/1) |
| Fechas | `text` (ISO 8601) |
| JSON | `text` (JSON.stringify/parse) |
| Enums | `text` con validación en app |

## Convenciones
- snake_case en columnas SQL
- camelCase en TypeScript/Drizzle (con `$default` para mapping)
- FK: `references(() => table.id)`
- Índices en FK y campos de búsqueda frecuente
- Soft delete: `deleted_at: text` nullable

## Indexación
- Índices en: FK, email, documento, código de barras, fechas de búsqueda
- Índices compuestos para queries frecuentes
- No sobre-indexar (SQLite tiene límites prácticos)

## Migraciones
- `drizzle-kit generate` genera archivos SQL
- Ejecutar migraciones al iniciar la app
- Migraciones en `src/db/migrations/`
- Nunca editar migraciones generadas manualmente