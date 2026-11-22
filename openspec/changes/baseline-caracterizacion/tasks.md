# Tasks: baseline-caracterizacion

## Tarea 1 — Tests de utils (T1–T4)

- [x] **1.1** `tests/utils.test.mjs`: validar `isValid` con colocaciones válidas e inválidas (fila, columna, caja). 4 tests. ✔
- [x] **1.2** `tests/utils.test.mjs`: validar `getAllCandidates` sobre tablero parcial: celdas ocupadas→[], vacías→candidatos válidos excluyendo valores colocados. 2 tests. ✔
- [x] **1.3** `tests/utils.test.mjs`: validar `cellsSeeEachOther` — misma fila/col/caja=true; no relacionados=false; mismo índice=false. 4 tests. ✔
- [x] **1.4** `tests/utils.test.mjs`: validar `getAllUnitsFlat()` → 27 unidades × 9 índices, cada celda aparece exactamente 3 veces. 2 tests. ✔

## Tarea 2 — Tests de estrategias base (T5–T7)

- [x] **2.1–2.3** `tests/strategies/singles.test.mjs`: nakedSingle fila única={index:8,value:9} (H2); hiddenSingle col única={index:80,value:9} (H4); nakedSingle sin singles=null. 3 tests. ✔
- [x] **2.4–2.6** `tests/strategies/noteCleaner.test.mjs`: init→NOTES_UPDATE con notas calculadas (H3); limpieza sustractiva elimina nota 5 conserva nota 7 (H3); sin cambios→null. 3 tests. ✔

## Tarea 3 — Tests de backtracking (T16–T17)

- [x] **3.1** `tests/strategies/backtracking.test.mjs`: tablero ya completo→true inmediato; 2 huecos→solución valida verificada por filas+cols+cajas. 2 tests. ✔
- [x] **3.2** `tests/strategies/backtracking.test.mjs`: hasUniqueSolution(vacío)=false (H5). 1 test. ✔

## Tarea 4 — Registro de pruebas manuales pendientes (T8–T19)

- [x] **4.1** `docs/tests-pendientes.md` creado con inventario T8–T15 (técnicas avanzadas), T18 (roundtrip manual en navegador), T19 (checklist UI manual). Referencias a specs, requisitos asociados, estados y limitaciones. ✔

## Resumen de cobertura antes/después

| Categoría | Antes de este cambio | Después de este cambio | Pendiente |
|---|---|---|---|
| Tests ejecutables `node --test` | 0 | **24 escenasarios pasando** (utils: 15, singles: 6, noteCleaner: 3, backtracking: 3) | T8–T15 (avanzadas: 7 técnicas), T18 (manual roundtrip), T19 (manual UI) |
| Línea base de caracterización | Inexistente | **Implementada y verde** | Parcial (avanzadas/manual) |
| Cambios al producto | Ninguno | Ninguno | — |
