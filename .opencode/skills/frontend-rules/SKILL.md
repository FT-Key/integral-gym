---
name: frontend-rules
description: Reglas específicas para desarrollo frontend del sistema Integral Gym (React + Vite + Tailwind + Zustand)
---

# Frontend Rules — Integral Gym

## Componentes
- 1 archivo = 1 componente
- Componentes en `src/components/ui/` para primitivas reutilizables
- Componentes en `src/components/modules/` para feature-specific
- Props siempre tipadas con TypeScript
- Usar `type` no `interface` para props

## Estado (Zustand)
- Store por módulo (authStore, clientStore, uiStore, etc.)
- Acciones síncronas en stores
- Llamadas API desde stores o hooks, no en componentes
- Store de UI para sidebar, modals, theme

## Routing (React Router)
- Layout principal en `App.tsx` con `<Outlet>`
- Proteger rutas con `<PrivateRoute>` (verifica auth + permisos)
- Lazy loading de páginas con `React.lazy()`

## API Calls
- Fetch wrapper en `src/lib/api.ts`
- Base URL desde `window.__INTEGRAL_GYM__?.apiPort`
- JWT en header automático
- Refresh en 401 (interceptor)
- Tipos de respuesta desde shared

## Estilos
- Tailwind utility classes. NO inline styles.
- Dark mode con `dark:` prefix
- Clases responsive: `sm:`, `md:`, `lg:`
- Colores: usar colores de Tailwind, no valores hardcodeados

## Rendimiento
- `React.memo` en componentes pesados
- `useMemo`/`useCallback` solo cuando hay medición de beneficio
- Lazy loading de rutas
- Virtual scrolling para tablas largas