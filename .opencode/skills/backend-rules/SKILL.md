---
name: backend-rules
description: Reglas específicas para desarrollo backend del sistema Integral Gym (Express + Drizzle + SQLite)
---

# Backend Rules — Integral Gym

## Arquitectura de Capas
```
Route → Controller → Service → Repository → DB
```

- Routes: definen endpoints + middleware. NO lógica.
- Controllers: validan input (Zod) + llaman servicios. NO queries.
- Services: lógica de negocio. NO dependen de Express.
- Repositories: queries con Drizzle. SOLO acceso a datos.

## Errores
- Usar `AppError` custom (statusCode, message, code)
- Error middleware global en `src/middleware/error.ts`
- Nunca exponer stack traces en producción

## Validación
- Zod schemas para todos los inputs
- Schemas en `src/validators/`
- Validar en controller, no en service

## Seguridad
- Passwords: Argon2id (cost factor recomendado: 3)
- JWT: HS256, 15min access, 7d refresh
- Templates biométricos: AES-256-GCM
- Todos los inputs sanitizados contra XSS
- Rate limiting: 100 req/min general, 5 req/min login

## Base de Datos
- Drizzle queries parametrizadas (protección SQL injection)
- Transacciones en operaciones multi-tabla
- Soft delete con `deletedAt` en tablas principales
- Timestamps `createdAt`/`updatedAt` automáticos

## Logging
- Usar logger (pino o similar), NO console.log
- Logs estructurados (JSON)
- Niveles: debug, info, warn, error
- Logs de auditoría en DB para acciones críticas