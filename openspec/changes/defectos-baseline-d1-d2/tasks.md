# Tasks: defectos-baseline-d1-d2

> Cambio en estado de propuesta (esqueleto). La implementación requiere aprobación del usuario y línea base antes/después según `docs/openspec/flujo-de-trabajo.md`.

- [ ] **1.1** D-1: `updateBoardValidation` (`js/main.js`) — `if (seen[val])` → `if (seen[val] !== undefined)`.
- [ ] **1.2** D-1: verificación en navegador (Playwright, T19.6 revisado): A1=V pista + V colocada en la misma fila → ambas celdas con clase `error`; A1=V + V en A4 → ambas marcadas (antes: 0).
- [ ] **2.1** D-2: `solveInstant` — validar coherencia del tablero antes de `solveBacktracking` (duplicados en fila/col/caja → alert "Sin solución." sin tocar el tablero). Reutilizar la lógica de unidades existente (sin duplicar código).
- [ ] **2.2** D-2: rama de éxito — `updateBoardValidation()` antes de `checkWinCondition(true)`.
- [ ] **2.3** D-2: verificación en navegador (Playwright, T19.12 revisado): duplicado manual (fila media y caso A1) → Resolver Auto → alert "Sin solución.", tablero sin cambios, sin `game-won`; partida válida → victoria intacta (81 celdas, botones disabled).
- [ ] **3.1** O-1: decisión con el usuario — (a) alert "¡FELICIDADES!" también en victoria por solver, o (b) delta de spec `juego` "Victoria" (alert solo en completado manual). Implementar la elegida.
- [ ] **4.1** Línea base ANTES: `node --test` (esperado 49/49) + registro del estado actual de T19.6/T19.12 (rojos).
- [ ] **4.2** Línea base DESPUÉS: `node --test` (49/49) + T19.6 y T19.12 verdes + T18 sin regresión (roundtrip full).
- [ ] **5.1** Si O-1 → (b): actualizar `openspec/specs/juego/spec.md` (requisito "Victoria") y `openspec validate --all`.
- [ ] **5.2** Actualizar `docs/tests-pendientes.md` y la trazabilidad del defecto (marcar D-1/D-2 corregidos).
