# Tasks: baseline-caracterizacion

## Tarea 1 — Tests de utils (T1–T4)

- [x] **1.1** `tests/utils.test.mjs`: validar `isValid` con colocaciones válidas e inválidas (fila, columna, caja). 5 tests. ✔
- [x] **1.2** `tests/utils.test.mjs`: validar `getAllCandidates` sobre tablero parcial: celdas ocupadas→[], vacías→candidatos válidos excluyendo valores colocados. 2 tests. ✔
- [x] **1.3** `tests/utils.test.mjs`: validar `cellsSeeEachOther` — misma fila/col/caja=true; no relacionados=false; mismo índice=false. 4 tests. ✔
- [x] **1.4** `tests/utils.test.mjs`: validar `getAllUnitsFlat()` → 27 unidades × 9 índices, cada celda aparece exactamente 3 veces. 2 tests. ✔

## Tarea 2 — Tests de estrategias base (T5–T7)

- [x] **2.1–2.3** `tests/strategies/singles.test.mjs`: nakedSingle fila única={index:8,value:9} (H2); hiddenSingle col única={index:80,value:9} (H4); nakedSingle sin singles=null. 3 tests. ✔
- [x] **2.4–2.6** `tests/strategies/noteCleaner.test.mjs`: init→NOTES_UPDATE con notas calculadas (H3); limpieza sustractiva elimina nota 5 conserva nota 7 (H3); sin cambios→null. 3 tests. ✔

## Tarea 3 — Tests de backtracking (T16–T17)

- [x] **3.1** `tests/strategies/backtracking.test.mjs`: tablero ya completo→true inmediato; 2 huecos→solución valida verificada por filas+cols+cajas. 2 tests. ✔
- [x] **3.2** `tests/strategies/backtracking.test.mjs`: hasUniqueSolution(vacío)=false (H5). 1 test. ✔

## Tarea 5 — Pares y cuádruples (T8a-d)

- [x] **5.1** `tests/strategies/pairs-quadruples.test.mjs`: nakedPairs detecta par desnudo y elimina candidatos (+ null). 2 tests. ✔
- [x] **5.2** `tests/strategies/pairs-quadruples.test.mjs`: hiddenPairs detecta par escondido en fila y elimina extras (+ null). 2 tests. ✔
- [x] **5.3** `tests/strategies/pairs-quadruples.test.mjs`: nakedTriples detecta triple y elimina candidatos restantes (+ null). 2 tests. ✔
- [x] **5.4** `tests/strategies/pairs-quadruples.test.mjs`: nakedQuads detecta cuádruple y elimina candidatos restantes (+ null). 2 tests. ✔

## Tarea 6 — Fish patterns (T10)

- [x] **6.1** `tests/strategies/fish.test.mjs`: X-Wing detecta patrón Fila-Fila con eliminación en columnas. Verificado que celdas afectadas pierden el candidato. 2 tests. ✔
- [x] **6.2** `tests/strategies/fish.test.mjs`: Swordfish/Jellyfish/FinnedFish sin patrón válido→null. 3 tests. ✔

## Tarea 7 — Wings (T11)

- [x] **7.1** `tests/strategies/wings.test.mjs`: XY-Wing detecta configuración sintética Y={X,Z} y elimina Z de celda visible a ambas alas. 2 tests. ✔
- [x] **7.2** `tests/strategies/wings.test.mjs`: XYZ-Wing/W-Wing sin patrón válido→null. 2 tests. ✔

## Tarea 8 — Patrones avanzados (T12)

- [x] **8.1** `tests/strategies/advanced-patterns.test.mjs`: Skyscraper/EmptyRectangle/SueDeCoq sin patrón válido→null. 3 tests. ✔

## Tarea 9 — UR + BUG (T13)

- [x] **9.1** `tests/strategies/ur-bug.test.mjs`: UniqueRectangle/BUG+1 sin patrón válido→null. 2 tests. ✔

## Tarea 10 — Simple Colors (T14)

- [x] **10.1** `tests/strategies/simple-colors.test.mjs`: simpleColors sin patrón válido→null. 1 test. ✔

## Tarea 11 — Forcing Chains (T15)

- [x] **11.1** `tests/strategies/forcing-chains.test.mjs`: forcingChains sin bivalores→null (coincide con diagnóstico H6); con bivalores pero sin cadena contradictoria→null. 2 tests. ✔

## Tarea 4 — Registro de pruebas manuales pendientes (T8–T19)

- [x] **4.1** `docs/tests-pendientes.md` creado con inventario T8–T15 (técnicas avanzadas), T18 (roundtrip manual en navegador), T19 (checklist UI manual). Referencias a specs, requisitos asociados, estados y limitaciones. ✔

## Tarea 12 — T18/T19 en navegador con Playwright (2026-11-27)

Método: `php -S localhost:8000` + Chromium controlado por el MCP Playwright del agente (0 dependencias en el repo). El export se interceptó como data-URI (contenido íntegro del JSON); los imports usaron `browser_file_upload` con ficheros reales en `tests/fixtures/roundtrip-*.json` (gitignoreados) y `DataTransfer` (mismo `handleFileUpload`). Fixtures locales: `roundtrip-t18-clean.json`, `roundtrip-corrupt.json`, `roundtrip-malformed.json`.

### T18 — Roundtrip export/import: **4/4 OK**

- [x] **12.1** Export full (valores+notas+historial): schema `{date, board, initialBoard, candidates, history}`, nombre `sudoku_YYYY-MM-DD.json`; board export == DOM (81/81). ✔
- [x] **12.2** Import del full (DataTransfer + fichero real): diálogo "Partida cargada correctamente."; tablero, 41 pistas, notas (incl. resultado de noteCleaner), historial (10 items) y celdas de error restaurados idénticos. ✔
- [x] **12.3** Variantes checkboxes: todo OFF → `sudoku_YYYY-MM-DD_clean.json` (board=initialBoard, candidatos=[], history=[]) importado con fichero real → solo pistas, sin notas, "Historial vacío"; valores SÍ/notas NO/historial NO → valores restaurados, notas e historial vacíos. ✔
- [x] **12.4** Errores: JSON corrupto → `Error: Unexpected token…`; JSON sin campos → `Error: Formato incorrecto`; sin selección → sin efecto. Tablero intacto en los tres casos. ✔

### T19 — Checklist UI: **10/12 OK, 2 con defectos**

| # | Punto | Resultado |
|---|---|---|
| 1 | Generación por dificultad (9 niveles) | ⚠️ **D-3** (conforme a spec): 25–57 exactos (huecos=valor del selector, 0 duplicados); 60→58 y 64→58 huecos. El spec `generacion-puzzle` ("Número de huecos final limitado por la unicidad", escenario "Dificultad máxima no siempre cumplida", test T20) documenta y acepta este comportamiento; el historial registra el recuento real. Confirmado por esta ejecución (T20 ✔) |
| 2 | Entrada teclado 1–9, Backspace/Delete, numpad, pistas protegidas | ✔ colocar/reemplazar/borrar; Backspace/Delete registran; Delete sobre celda vacía no registra; numpad ✔; celda inicial inmodificable (sin entrada en historial) |
| 3 | Modo Notas ON/OFF | ✔ toggle con texto "Modo Notas: ON/OFF" + clase `active`; notas se añaden ordenadas, se alternan al repetir y se borran con 0/Backspace; cada cambio registra historial |
| 4 | Deshacer (botón, Ctrl+Z, notas, historial vacío) | ✔ restaura valor/notas y reduce historial 1; sin crash con historial vacío |
| 5 | Reiniciar (confirm cancel/ok) | ✔ cancel → sin cambios; ok → tablero=pistas, 0 notas, historial=["Tablero Reiniciado"], solver reactivo |
| 6 | Error en tiempo real (duplicado) | ⚠️ **D-1**: funciona para duplicados normales (clase `error` en ambas celdas al instante); **falla cuando la primera ocurrencia de la unidad es idx 0 (A1)**: `seen[val]===0` es falsy → sin resaltado (ver defectos) |
| 7 | Resaltado de iguales | ✔ clic en celda con valor → `highlight-val` en las 9 celdas con ese valor; clic en vacía lo limpia |
| 8 | Victoria | ✔ (manual) tablero completo → `game-won` + alert "¡FELICIDADES! Has completado el Sudoku correctamente." + botones solver disabled. (O-1: vía solver la victoria es silenciosa, sin alert) |
| 9 | Historial visible | ✔ entradas por tipo (manual/notes/algo), orden cronológico, "Historial vacío"; O-2: el render elimina el primer `:` de cada descripción |
| 10 | Export/Import variantes | ✔ → ver T18 (12.1–12.4) |
| 11 | Paso a Paso | ✔ 1 clic = 1 estrategia = 1 entrada de historial (observado: noteCleaner→nakedSingle→noteCleaner); O-3: 2 primeros clics en partida nueva son NOTES_UPDATE |
| 12 | Resolver Auto | ⚠️ **D-2**: victoria correcta y silenciosa en partida válida; "Sin solución." cuando no existe completado local; **pero declara victoria sobre tablero inválido** si existe completado que conserva un duplicado manual (ver defectos) |

### Defectos detectados (NO corregidos en este cambio — decisión P4: cambio correctivo aparte `defectos-baseline-d1-d2`)

- **D-1 (menor)** `js/main.js` `updateBoardValidation()`: `if (seen[val])` usa truthiness; si el índice de la primera ocurrencia es **0 (A1)**, el duplicado no se marca. A1 nunca recibe `error`; duplicados en fila/col/caja con A1 quedan sin resaltar (reproducido: A1=7+A2=7 → solo A2 marcado vía columna; A1=8+A4=8 → 0 celdas). Viola el spec `juego` "Detección de errores en tiempo real" (escenario "Duplicado en fila": "ambas celdas se marcan").
- **D-2 (crítico)** `solveInstant`/`checkWinCondition`: `solveBacktracking` no valida la coherencia del tablero de entrada (solo `isValid` en celdas vacías) → un duplicado manual puede "completarse" conservando el duplicado; la rama de éxito de `solveInstant` aplica `updateCellVisual` a todas las celdas (elimina la clase `error`) y `checkWinCondition` solo cuenta `.cell.error` → **victoria + solver disabled sobre tablero inválido** (reproducido: row con 4 en idx 0 y 5, `game-won=true`, 0 alertas). "Sin solución." solo aparece cuando no existe completado local. Viola el spec `juego` "Victoria" (escenario "Completado con errores": "la aplicación no declara la victoria").
- **D-3 (NO defecto — conforme a spec)** `generateSudoku`: en dificultades 60 y 64 solo se excavarón 58 huecos. El spec `generacion-puzzle` lo documenta explícitamente como comportamiento aceptado (SHALL "menor o igual al solicitado"; escenario "Dificultad máxima no siempre cumplida", test T20 → ejecutado y confirmado hoy). Fuera del alcance del cambio correctivo; una mejora de UX (avisar la profundidad real alcanzada) sería un cambio de spec propio, opcional.

### Cuestiones abiertas para el cambio correctivo (decisión de usuario)

- **O-1 (interpretación del spec "Victoria")**: la spec dice que al ganar la app muestra "un mensaje", pero `checkWinCondition(silent=true)` suprime el alert en victorias por solver (solo la victoria manual muestra "¡FELICIDADES!"). Decidir: (a) corregir para que el alert salga siempre, o (b) matizar el spec ("la alerta se muestra solo en completado manual").

### Observaciones de caracterización (comportamiento actual, no necesariamente defectos)

- **O-1**: La victoria por solver (Paso a Paso/Resolver Auto) es silenciosa: `checkWinCondition(true)` suprime el alert; solo la finalización manual muestra "¡FELICIDADES!".
- **O-2**: `renderHistory` parte la descripción por `:`; el texto DOM pierde el primer dos puntos ("Manual 7 en celda A3"). El JSON exportado conserva el texto completo.
- **O-3**: En partida nueva, los 2 primeros clics de "Paso a Paso" son `noteCleaner` (NOTES_UPDATE): el 2º re-inicializa solo las celdas que quedaron con notas vacías tras el 1º.
- **O-4**: El import re-ejecuta `updateBoardValidation` (los errores reaparecen tras cargar) y resetea `isGameWon`/botones solver.

## Resumen de cobertura antes/después

| Categoría | Antes de este cambio | Después de este cambio | Pendiente |
|---|---|---|---|
| Tests ejecutables `node --test` | 0 | **49 escenarios pasando** (~220ms) | Ninguno (T8–T15 cubiertos en Tareas 5–11) |
| Pruebas en navegador (T18/T19) | Inexistentes | **Ejecutadas con Playwright: T18 4/4 OK; T19 10/12 OK + 2 defectos (D-1, D-2); D-3 conforme a spec (T20 ✔)** | Corregir D-1/D-2 (cambio `defectos-baseline-d1-d2`) |
| Línea base de caracterización | Inexistente | **Completa: suite Node + navegador** | — |
| Cambios al producto | Ninguno | Ninguno | — |
