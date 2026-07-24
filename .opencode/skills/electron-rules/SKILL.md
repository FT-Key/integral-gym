---
name: electron-rules
description: Reglas específicas para Electron + empaquetado del sistema Integral Gym
---

# Electron Rules — Integral Gym

## Main Process
- Express inicia en `app.whenReady()` antes de crear ventana
- Puerto aleatorio (`port: 0`) para evitar conflictos
- Cerrar Express en `app.on('before-quit')`
- NO exponer Node.js APIs al renderer (seguridad)
- Solo `contextBridge` con datos mínimos necesarios

## Preload
- Exponer SOLO: `{ apiPort, appVersion, appName }`
- Usar `contextBridge.exposeInMainWorld`
- NO usar `nodeIntegration: true`
- NO usar `contextIsolation: false`

## Native Modules
- `koffi` para FFI con DLLs nativas (biometría)
- `better-sqlite3` para SQLite
- Modules nativos deben ser rebuild para Electron: `electron-rebuild`
- DLLs en `resources/` → `extraResources` en builder

## Empaquetado (electron-builder)
- Target: `nsis` (Windows)
- appId: `com.integralgym.app`
- `extraResources`: backend build, DLLs, frontend build
- Icono: `resources/icon.ico`
- NSIS config: one-click installer, no admin required

## Seguridad
- `webPreferences.preload` apunta a preload compilado
- `webPreferences.sandbox: true`
- `webPreferences.contextIsolation: true`
- `webPreferences.nodeIntegration: false`
- CSP header en todas las páginas