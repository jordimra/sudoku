# AGENTS.md

## Qué es
Juego de Sudoku web sin build y sin dependencias: PHP + CSS + JS ES6 (módulos nativos). Entrada: `index.php`. No existe `package.json`, tests, CI ni linter en el repo.

## Cómo ejecutar
- `index.php` contiene PHP ejecutable (genera las 81 celdas, las etiquetas de filas/columnas y el teclado numérico). Servir SIEMPRE con PHP:
  `php -S localhost:8000`
- NO abrir por `file://` ni con servidor estático (el README sugiere `python -m http.server` pero no funciona): los módulos JS nativos no cargan y el PHP se mostraría como texto.

## Arquitectura
- `index.php` — HTML + generación PHP del tablero.
- `js/main.js` — Controlador: estado global (`board`, `initialBoard`, `globalCandidates`, `historyStack`), eventos, undo, historial y export/import de partidas (JSON). Aquí vive el array `strategies`, que fija el ORDEN de prioridad del solver "Paso a Paso".
- `js/utils.js` — `isValid`, `getAllCandidates`, `cellsSeeEachOther`, `getAllUnitsFlat`.
- `js/strategies/*.js` — Un fichero por técnica de resolución (naked/hidden singles… forcing chains, backtracking).

## Contrato de estrategia
- Firma: `solveX(board, candidates)`. `board` = array de 81 (0 = vacía, fila a fila); `candidates` = array de 81 con arrays de 1–9.
- Devolver exactamente uno de:
  - `null` — sin movimiento.
  - `{ index, value, reason }` — colocar número en una celda.
  - `{ type: 'NOTES_UPDATE', candidates: <nuevo array COMPLETO de 81>, reason }` — solo eliminaciones de notas.
- No mutar `board` ni `candidates` in situ: `main.js` compara y sustituye (`applyStep`).
- Para añadir una estrategia: crear `js/strategies/<nombre>.js` exportando `solve<Nombre>`, importar en `js/main.js` y registrarla en el array `strategies` (orden = prioridad: limpieza de notas → singles → intermedias → avanzadas → `forcingChains` al final).

## Convenciones
- Coordenadas: filas A–I, columnas 1–9 (índice 0 = A1); `getCoordinate` usa `"ABCDEFGHI"` + (col+1).
- Código, comentarios y UI en español (es).
- Selector de dificultad = número de huecos a excavar (`holesToDig`, 25–64).
- Mantener sin dependencias externas.
- `.gitignore` referencia herramientas de test solo-dev (`node_modules/`, `tests/fixtures/roundtrip-*.json`) que NO están en el repo; no hay suite de tests que ejecutar — la verificación es manual en el navegador.

## OpenSpec
- El proyecto gestiona cambios con OpenSpec en `openspec/` (schema `spec-driven`). Skills en `.agents/skills/` (gitignoreado).
- Comandos verificados (OpenSpec CLI 2.1.0): `openspec new change <nombre>`, `openspec status --change <id>`, `openspec validate --all`, `openspec list [--specs]`, `openspec archive <cambio>` (solo con autorización expresa).
- Tests de caracterización: `tests/*.test.mjs` ejecutados con `node --test` desde la raíz (Node ≥ 20; NO usar `node --test <directorio>`). Fixtures JSON en `tests/fixtures/` (los `roundtrip-*.json` son locales, gitignoreados).
- Reglas de flujo: línea base ANTES/DESPUÉS de cualquier cambio en `js/` o `index.php`; no modificar tests de caracterización sin aprobación; cambios de documentación pura llevan `skip_specs: true`. Ver `docs/openspec/flujo-de-trabajo.md`.
