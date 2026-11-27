# Inventario de tests de la baseline (estado final)

Documento de trazabilidad T1–T19 del cambio `baseline-caracterizacion`. **No queda ningún test pendiente**: T1–T17 están en la suite `node --test` (49 tests) y T18/T19 se ejecutaron en navegador con Playwright (2026-11-27). Resultados completos en `openspec/changes/baseline-caracterizacion/tasks.md` (Tareas 1–12).

## Suite Node (`node --test` desde la raíz)

| Test | Módulo | Estado |
|---|---|---|
| T1–T4 | `tests/utils.test.mjs` (15 tests) | ✔ en suite |
| T5–T7 | `tests/strategies/singles.test.mjs` (6 tests: nakedSingle, hiddenSingle, noteCleaner) | ✔ en suite |
| T8a–d | `tests/strategies/pairs-quadruples.test.mjs` (8 tests: nakedPairs, hiddenPairs, nakedTriples, nakedQuads) | ✔ en suite |
| T10 | `tests/strategies/fish.test.mjs` (5 tests: X-Wing detectado+verificado; Swordfish/Jellyfish/FinnedFish→null) | ✔ en suite |
| T11 | `tests/strategies/wings.test.mjs` (4 tests: XY-Wing detectado; XYZ-Wing/W-Wing→null) | ✔ en suite |
| T12 | `tests/strategies/advanced-patterns.test.mjs` (3 tests: Skyscraper/EmptyRectangle/SueDeCoq→null) | ✔ en suite |
| T13 | `tests/strategies/ur-bug.test.mjs` (2 tests: UniqueRectangle/BUG+1→null) | ✔ en suite |
| T14 | `tests/strategies/simple-colors.test.mjs` (1 test: simpleColors→null) | ✔ en suite |
| T15 | `tests/strategies/forcing-chains.test.mjs` (2 tests: sin bivalores→null; con bivalores sin cadena→null) | ✔ en suite |
| T16–T17 | `tests/strategies/backtracking.test.mjs` (3 tests) | ✔ en suite |

Los tests de técnicas avanzadas usan fixtures sintéticos deterministas construidos en el test (board + candidatos), con asserts sobre el retorno exacto del contrato de estrategia. Los casos "sin patrón → null" fijan el comportamiento actual ante entradas sin solución lógica.

## Navegador (T18/T19) — ejecutados 2026-11-27 con Playwright

- **T18 (roundtrip export/import): 4/4 OK** — export full y variantes de checkboxes (`_clean`), imports con fichero real (`browser_file_upload`) y `DataTransfer`, ficheros corrupto y malformado, sin selección. Fixtures locales en `tests/fixtures/roundtrip-*.json` (gitignoreados).
- **T19 (checklist UI, 12 puntos): 10/12 OK** — generación por dificultad, entrada teclado/numpad, modo notas, deshacer (botón y Ctrl+Z), reinicio (confirm ok/cancel), resaltado, victoria manual, historial, Paso a Paso, Resolver Auto.
  - ⚠️ Punto 6 (error en tiempo real) y 12 (Resolver Auto) → defectos **D-1** y **D-2** corregidos en el cambio `defectos-baseline-d1-d2`.
  - Punto 1 (dificultades 60/64) → **conforme a spec** (`generacion-puzzle`, "Número de huecos final limitado por la unicidad", test T20 ✔).
- Método: `php -S localhost:8000` + Chromium vía MCP Playwright del agente (sin dependencias en el repo). El export se interceptó como data-URI (contenido íntegro del JSON); los diálogos (`alert`/`confirm`) se sobrescribieron en la página para no interrumpir la automatización.

## Correcciones aplicadas (`defectos-baseline-d1-d2`)

| Defecto | Qué pasaba | Fijado con | Verificado |
|---|---|---|---|
| **D-1** (menor) | `seen[val]=0` es falsy → duplicados donde primera ocurrencia=A1 no se marcan rojo | `if (seen[val])` → `if (seen[val] !== undefined)` | A1='2' + '2' en F1 → ambas celdas con clase `error` |
| **D-2** (crítico) | `solveBacktracking` no valida input → resolver auto completa tablero con duplicados + victoria silenciosa | Pre-validación `isBoardConsistent()` + post-validación `updateBoardValidation()` antes de checkWinCondition | Duplicado manual → alert "Sin solución.", tablero intacto; partida válida → 81/81 + win=true |
| O-1 | Alert "¡FELICIDADES!" solo en completado manual, solver en silencio | Delta spec incluido en `specs/juego/spec.md` | Victoria manual = alert; Solver Auto = silent game-won |
