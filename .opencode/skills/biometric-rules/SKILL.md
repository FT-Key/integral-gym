---
name: biometric-rules
description: Reglas para integración biométrica segura del sistema Integral Gym
---

# Biometric Rules — Integral Gym

## Principios de Seguridad
- NUNCA almacenar imágenes de huellas dactilares
- Solo templates matemáticos (256-1024 bytes)
- Templates encriptados con AES-256-GCM en reposo
- Consentimiento explícito del cliente (checkbox separado, no en TOS)
- Eliminar template al dar de baja al cliente

## Almacenamiento
- `clients.fingerprintTemplate`: Buffer encriptado AES-256-GCM
- `clients.fingerprintHash`: SHA-256 del template (para búsqueda rápida)
- IV (vector de inicialización) guardado junto al template
- Key de encriptación en configuración del sistema

## Flujo Enrollment
1. Verificar consentimiento del cliente
2. Escanear huella 2-3 veces (SDK valida consistencia)
3. Generar template matemático
4. Encriptar con AES-256-GCM
5. Guardar en DB
6. Registrar en audit_logs

## Flujo Verification
1. Escanear huella (1 vez)
2. Extraer template
3. Buscar por hash (rápido)
4. Si hash match: desencriptar stored template
5. Comparar templates (1:1 matching)
6. Score > 75% = MATCH
7. Verificar membresía activa

## Límites de Seguridad
- Máximo 5 intentos fallidos por minuto
- Bloquear temporalmente después de 10 intentos
- Log de todos los intentos (exitosos y fallidos)
- Notificar al admin en caso de intentos sospechosos

## Compliance
- GDPR: Datos biométricos son categoría especial (Artículo 9)
- Requerido: consentimiento explícito, derecho al olvido
- DPIA (Data Protection Impact Assessment) recomendado
- Política de retención: eliminar al cancelar membresía