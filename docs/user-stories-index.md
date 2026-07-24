# Integral Gym — User Stories Index

## Leyenda
- ⏳ Pendiente — 🚧 En progreso — ✅ Completada — ❌ Cancelada

---

## Sprint 1 — Config + Auth _(6 US)_

| US | Nombre | Módulo | Estado | Prioridad |
|---|---|---|---|---|
| US-001 | Configurar monorepo con npm workspaces | Infra / Monorepo | ⏳ Pendiente | Alta |
| US-002 | Configurar Express + Drizzle + SQLite | Infra / Monorepo | ⏳ Pendiente | Alta |
| US-003 | Configurar Electron main process básico | Electron / Desktop | ⏳ Pendiente | Alta |
| US-004 | Sistema de autenticación con JWT + Argon2id | Auth / Usuarios | ⏳ Pendiente | Alta |
| US-005 | Sistema de roles y permisos (RBAC) | Empleados / Roles | ⏳ Pendiente | Alta |
| US-006 | Layout principal con sidebar y header | Infra / Monorepo | ⏳ Pendiente | Alta |

## Sprint 2 — Clientes + Membresías _(4 US)_

| US | Nombre | Módulo | Estado | Prioridad |
|---|---|---|---|---|
| US-007 | CRUD de Clientes (soft→hard delete, fusión, import/export, blacklist) | Clientes | ⏳ Pendiente | Alta |
| US-008 | Perfil de cliente con historial completo | Clientes | ⏳ Pendiente | Media |
| US-009 | CRUD de Planes flexibles (upgrade, downgrade, corporativos) | Membresías / Planes | ⏳ Pendiente | Alta |
| US-010 | Gestión de Membresías (pago anticipado, transferencia, auto-renew) | Membresías / Planes | ⏳ Pendiente | Alta |

## Sprint 3 — Pagos _(2 US)_

| US | Nombre | Módulo | Estado | Prioridad |
|---|---|---|---|---|
| US-011 | Registro de Pagos + Split + Reembolso + Anulación | Pagos | ⏳ Pendiente | Alta |
| US-012 | Generación de Recibo PDF + Recibo Anulado | Pagos | ⏳ Pendiente | Media |

## Sprint 4 — Asistencias + Biometría + Invitados _(4 US)_

| US | Nombre | Módulo | Estado | Prioridad |
|---|---|---|---|---|
| US-013 | Registro de Asistencia Manual + QR + Aforo + Check-out | Asistencias / Biometría | ⏳ Pendiente | Alta |
| US-014 | Registro de Huella Digital (Enrollment, consentimiento, multi-huella) | Asistencias / Biometría | ⏳ Pendiente | Alta |
| US-015 | Check-in Biométrico Completo + Quién está ahora | Asistencias / Biometría | ⏳ Pendiente | Alta |
| US-016 | Pases de Prueba / Invitados (Guest Pass + conversión) | Asistencias / Biometría | ⏳ Pendiente | Media |

## Sprint 5 — Productos + Proveedores _(6 US)_

| US | Nombre | Módulo | Estado | Prioridad |
|---|---|---|---|---|
| US-017 | CRUD de Productos y Categorías (variantes, lotes, bundles, precio miembro) | Productos / Ventas | ⏳ Pendiente | Alta |
| US-018 | CRUD de Proveedores (datos contacto, condiciones pago, historial compras) | Productos / Ventas | ⏳ Pendiente | Alta |
| US-019 | Órdenes de Compra (ciclo borrador→pendiente→aprobada→recibida→completada) | Productos / Ventas | ⏳ Pendiente | Alta |
| US-020 | Recepción de Compra + Ajuste de Stock + Costo Promedio | Productos / Ventas | ⏳ Pendiente | Alta |
| US-021 | Devolución a Proveedor / Nota de Crédito | Productos / Ventas | ⏳ Pendiente | Media |
| US-022 | Pagos a Proveedores / Cuentas por Pagar | Productos / Ventas | ⏳ Pendiente | Alta |

## Sprint 6 — Ventas + Caja + Devoluciones + Promos + Auditoría _(5 US)_

| US | Nombre | Módulo | Estado | Prioridad |
|---|---|---|---|---|
| US-023 | Ventas + POS (precio miembro, bundles, split, barcode) | Productos / Ventas | ⏳ Pendiente | Alta |
| US-024 | Módulo de Caja (corte parcial, gastos, múltiples cajas, transferencias) | Caja | ⏳ Pendiente | Alta |
| US-025 | Devoluciones de Clientes / Notas de Crédito | Productos / Ventas | ⏳ Pendiente | Media |
| US-026 | Promociones y Cupones de Descuento | Productos / Ventas | ⏳ Pendiente | Media |
| US-027 | Sistema de Auditoría y Logs (inmutable, purga automática) | Infra / Monorepo | ⏳ Pendiente | Alta |

## Sprint 7 — Rutinas + Medidas + Empleados _(3 US)_

| US | Nombre | Módulo | Estado | Prioridad |
|---|---|---|---|---|
| US-028 | Rutinas y Ejercicios (biblioteca, plantillas, supersets, progresión, logging) | Rutinas / Medidas | ⏳ Pendiente | Media |
| US-029 | Medidas Corporales y Progreso (fotos, composición, metas) | Rutinas / Medidas | ⏳ Pendiente | Media |
| US-030 | Gestión de Empleados (asistencia, comisiones, turnos, documentos) | Empleados / Roles | ⏳ Pendiente | Media |

## Sprint 8 — Reportes + Dashboard _(5 US)_

| US | Nombre | Módulo | Estado | Prioridad |
|---|---|---|---|---|
| US-031 | Dashboard Principal con Widgets personalizables | Dashboard / Reportes | ⏳ Pendiente | Alta |
| US-032 | Reporte de Ingresos + Rentabilidad (margen por producto) | Dashboard / Reportes | ⏳ Pendiente | Media |
| US-033 | Reporte de Asistencias (horarios pico, top clientes) | Dashboard / Reportes | ⏳ Pendiente | Media |
| US-034 | Reporte de Inventario / Valor de Stock | Dashboard / Reportes | ⏳ Pendiente | Media |
| US-035 | Menú del Día (comedor, integración POS) | Productos / Ventas | ⏳ Pendiente | Baja |

## Sprint 9 — Config + Backup + Electron _(7 US)_

| US | Nombre | Módulo | Estado | Prioridad |
|---|---|---|---|---|
| US-036 | Configuración General (políticas seguridad, datos fiscales) | Infra / Monorepo | ⏳ Pendiente | Media |
| US-037 | Backups (manual + automático + cifrado + cloud opcional) | Infra / Monorepo | ⏳ Pendiente | Alta |
| US-038 | Restauración de Backup (validación, descifrado, versionado) | Infra / Monorepo | ⏳ Pendiente | Alta |
| US-039 | Notificaciones y Alertas (in-app, push, email, SMS) | Infra / Monorepo | ⏳ Pendiente | Media |
| US-040 | Integración Electron (Tray, menú sistema, splash, auto-arranque) | Electron / Desktop | ⏳ Pendiente | Alta |
| US-041 | Instalador y Auto-actualización (electron-builder + migraciones) | Electron / Desktop | ⏳ Pendiente | Alta |
| US-042 | Tests Unitarios y de Integración (Vitest + Supertest, coverage 70%) | Infra / Monorepo | ⏳ Pendiente | Alta |

---

**Total: 42 User Stories** — 22 existentes refinadas + 20 nuevas
