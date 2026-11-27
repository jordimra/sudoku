# Proposal: defectos-baseline-d1-d2

## Why

La línea base de caracterización (`baseline-caracterizacion`, ejecutada 2026-11-27 con Playwright sobre `php -S localhost:8000`) reprodujo dos defectos que **violaciones explícitas del spec `juego`**:

- **D-1 (menor)** — `updateBoardValidation()` (`js/main.js:178-216`): el chequeo `if (seen[val])` usa truthiness. Cuando el índice de la primera ocurrencia del valor duplicado es **0 (celda A1)**, `seen[val] === 0` es falsy y el par de duplicados no se marca. A1 nunca recibe la clase `error`. Viola el requisito "Detección de errores en tiempo real" (escenario "Duplicado en fila": "ambas celdas se marcan"). Reproducido: A1=7 + 7 en A2 → solo A2 marcada (vía columna); A1=8 + 8 en A4 → 0 celdas marcadas.
- **D-2 (crítico)** — `solveInstant()`/`checkWinCondition()`: la rama de éxito declara victoria sobre un tablero **inválido**. Causa compuesta: (a) `solveBacktracking` no valida la coherencia del tablero de entrada (solo `isValid` en celdas vacías), de modo que un duplicado manual puede "completarse" conservando el duplicado; (b) la rama de éxito aplica `updateCellVisual` a las 81 celdas, lo cual elimina la clase `error`; (c) `checkWinCondition` solo cuenta `.cell.error` → `game-won=true` + solver deshabilitado. Viola el requisito "Victoria" (escenario "Completado con errores": "la aplicación no declara la victoria"). Reproducido: fila con 4 en idx 0 y 5 → `game-won=true`, 0 alertas, tablero con duplicados. El alert "Sin solución." solo aparece cuando no existe completado local.

## What Changes

- **D-1**: `updateBoardValidation` — sustituir `if (seen[val])` por `if (seen[val] !== undefined)`. Sin cambio en el texto del spec (la implementación se alinea al SHALL ya existente).
- **D-2**: `solveInstant` — (1) validar la coherencia del tablero actual antes de resolver (ningún duplicado en filas/columnas/cajas; reutilizable en la misma función de unidades de `updateBoardValidation`); si hay duplicados → alert "Sin solución." y no tocar el tablero; (2) en la rama de éxito, re-ejecutar `updateBoardValidation()` antes de `checkWinCondition` (defensa en profundidad: la condición de victoria nunca vuelve a depender de clases recién borradas).
- **Fuera de alcance**: `hasUniqueSolution` hereda la falta de validación de entrada, pero sus únicos llamadores (`generateSudoku`) le pasan tableros que la app generó (siempre coherentes) → no se toca salvo que una prueba lo demuestre. D-3 (dificultades 60/64 → 58 huecos) es **conforme a spec** (`generacion-puzzle`, "Número de huecos final limitado por la unicidad", test T20 ✔) → fuera de este cambio.
- **O-1 (decisión pendiente de usuario)**: el spec "Victoria" dice que al ganar la app muestra "un mensaje", pero `checkWinCondition(silent=true)` suprime el alert en victorias por solver. Opciones: (a) mostrar "¡FELICIDADES!" también en victoria por solver (sin delta de spec); (b) matizar el spec: "la alerta de felicitación se muestra solo en completado manual" (delta en el requisito "Victoria"). Se decide al ejecutar las tareas.

## Capabilities

### New Capabilities
<!-- Ninguna. -->

### Modified Capabilities

- `juego`:
  - "Detección de errores en tiempo real": sin cambio de texto previsto; la corrección de D-1 hace que la implementación cumpla el SHALL (escenario "Duplicado en fila").
  - "Victoria": **delta incluida** (opción O-1 → (b) adoptada como propuesta por defecto: la alerta de felicitación pasa a ser exclusiva del completado manual; nuevo escenario "Completado por solver"). Si el usuario elige (a) al aprobar, se elimina el delta y el cambio pasa a `skip_specs: true`.

## Impact

- **Código afectado**: solo `js/main.js` (`updateBoardValidation`, `solveInstant`). No se tocan `index.php`, `style.css`, estrategias ni specs de `resolutor`/`persistencia`/`generacion-puzzle`.
- **Verificación**: línea base antes/después — `node --test` (49/49) + escenarios Playwright T19.6 y T19.12 (deben pasar: duplicado con A1 → ambas celdas en rojo; Resolver Auto sobre duplicado → "Sin solución." sin victoria). Fixtures de referencia en `tests/fixtures/roundtrip-*.json` y procedimientos en `docs/tests-pendientes.md`.
- **Riesgos**: bajo (dos funciones aisladas, sin firmas públicas; las estrategias no se ven afectadas porque el contrato `solve*(board, candidates)` no cambia).
