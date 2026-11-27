# Delta: juego

## MODIFIED Requirements

### Requirement: Victoria
La aplicación SHALL declarar la partida ganada únicamente cuando el tablero esté completo (sin huecos) y sin celdas marcadas como error, marcando el tablero como ganado y deshabilitando los botones de solver; el usuario SHALL poder seguir jugando con Deshacer. La alerta de felicitación SHALL mostrarse únicamente cuando la partida se completa manualmente por el usuario; el completado por solver (Paso a Paso o Resolver Auto) SHALL declarar la victoria en silencio (sin alerta).
**Fuente**: observado — `checkWinCondition` (`main.js:226-240`); diagnóstico H12. (Requisito de referencia: no está explícito en README; capturado como línea base.) Matizado por O-1 de `baseline-caracterizacion` (T18/T19 Playwright, 2026-11-27).
**Test**: T19 (verificación en navegador, Playwright).

#### Scenario: Completado correcto
- **WHEN** el usuario completa la última celda sin errores
- **THEN** la aplicación muestra la alerta de felicitación, marca el tablero como ganado y deshabilita "Recalcular Notas", "Paso a Paso" y "Resolver Auto"

#### Scenario: Completado con errores
- **WHEN** el tablero queda completo pero contiene duplicados
- **THEN** la aplicación no declara la victoria

#### Scenario: Completado por solver
- **WHEN** el tablero se completa mediante el solver (Paso a Paso o Resolver Auto) sin errores
- **THEN** la aplicación marca el tablero como ganado y deshabilita los botones de solver sin mostrar la alerta de felicitación
