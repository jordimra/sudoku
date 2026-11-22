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

## Resumen de cobertura antes/después

| Categoría | Antes de este cambio | Después de este cambio | Pendiente |
|---|---|---|---|
| Tests ejecutables `node --test` | 0 | **49 escenarios pasando** (~220ms) | T8(impersonal) T18/T19 manuales |
| Línea base de caracterización | Inexistente | **Implementada y verde** | Parcial (avanzadas/manual) |
| Cambios al producto | Ninguno | Ninguno | — |
