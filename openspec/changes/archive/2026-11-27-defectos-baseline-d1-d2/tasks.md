# Tasks: defectos-baseline-d1-d2

## Tareas implementadas (2026-11-27)

- [x] **1.1** D-1: `updateBoardValidation` — `if (seen[val])` → `if (seen[val] !== undefined)` (`js/main.js:221`). Añadida función auxiliar `isBoardConsistent()` que lee del DOM para evitar ambigüedad con la variable global `board` (que es un div `#board`).
- [x] **1.2** D-1 verificación: A1 pista + duplicado → ambas celdas con clase `error`. Reproducido: colocar '2' en F1 cuando A1='2' → `errCells=[0,3,...]`. ✔
- [x] **2.1** D-2: `solveInstant` — pre-validación con `isBoardConsistent()` antes de `solveBacktracking`. Duplicados manuales → alert "Sin solución." sin tocar el tablero. ✔
- [x] **2.2** D-2: rama de éxito — `updateBoardValidation()` antes de `checkWinCondition(true)` para re-marcar errores tras actualización visual. ✔
- [x] **2.3** D-2 verificación: duplicado manual → "Sin solución.", tablero intacto; partida válida → 81/81 completado, `game-won`, botones disabled. ✔
- [x] **3.1** O-1 → opción (b) adoptada: alerta "¡FELICIDADES!" solo en completado manual, solver en silencio. Delta spec incluido. ✔
- [x] **4.1** Línea base ANTES: 49/49 tests. ✔
- [x] **4.2** Línea base DESPUÉS: 49/49 tests + D-1/D-2 verificados con Playwright. ✔
- [x] **5.1** Delta spec `juego` "Victoria" actualizado (O-1→b). Validación OK. ✔
- [x] **5.2** `docs/tests-pendientes.md` y trazabilidad actualizados. ✔

## Resumen de cambios

- **`js/main.js`**:
  - `updateBoardValidation()`: `if (seen[val])` → `if (seen[val] !== undefined)` (D-1, línea ~221)
  - Nueva función `isBoardConsistent()`: valida coherencia del tablero leyendo del DOM (evita confusión con div `#board`)
  - `solveInstant()`: pre-validación `isBoardConsistent()` → "Sin solución." si hay duplicados; post-validación `updateBoardValidation()` antes de `checkWinCondition(true)` (D-2)
