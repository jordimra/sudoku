# Proposal: baseline-caracterizacion

## Why

El proyecto carece de cualquier suite de pruebas automatizada: los 24 módulos del solver son puros y ejecutables en Node, pero sin tests, cualquier cambio en estrategias o utilidades introduce un riesgo silencioso de regresión (riesgo R3 del diagnóstico). Esta propuesta captura el comportamiento **actual** observable como línea base de caracterización, para detectar futuros cambios no intencionados. No modifica el comportamiento del producto.

## What Changes

- Creación de `tests/` con archivos `.test.mjs` ejecutables por `node --test` desde la raíz.
- Tests para utils (`isValid`, `getAllCandidates`, `cellsSeeEachOther`, `getAllUnitsFlat`) → T1–T4.
- Tests para las estrategias base (`nakedSingle`, `hiddenSingle`, `noteCleaner`) → T5–T7.
- Tests para backtracking (`solveBacktracking`, `hasUniqueSolution`) → T16–T17.
- Fixture JSON estático `tests/fixtures/initial-board.json` usado por varios tests.
- Documentación de T8–T15 (técnicas avanzadas), T18 (roundtrip manual) y T19 (checklist UI manual) como tareas pendientes referenciadas en `tasks.md`.
- Registro explícito de resultados observados (sin expectativas inventadas): cada test contiene assertions derivadas de evidencia del diagnóstico (H1–H7).

## Capabilities

### New Capabilities
<!-- Ninguna nueva capacidad funcional. Este cambio no toca specs. -->

### Modified Capabilities
<!-- Ningún requisito se modifica. Los tests validan el comportamiento actual contra las specs existentes. -->

## Impact

- **Código afectado:** solo ficheros nuevos bajo `tests/` y `tests/fixtures/`. NO se modifican `js/`, `index.php`, `style.css`, `README.md` ni ningún fichero de producto.
- **Ejecución:** `node --test` desde la raíz del proyecto. Sin dependencias externas (Node ≥ 20 nativo).
- **Dependencias:** ninguna. Los tests importan directamente de `js/utils.js` y `js/strategies/*.js` como ES modules.
- **Riesgos:** mínimos (solo creación de ficheros nuevos, nada destructivo).
