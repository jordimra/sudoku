# Diagnóstico inicial — Sudoku Master (adaptación a OpenSpec)

## 1. Fecha, alcance y limitaciones

- **Fecha:** 22/11/2026.
- **Ámbito:** repositorio `sudoku` (rama `main`, commit `e8679ce`, árbol limpio, 1 commit por publicar sobre `origin/main` → `https://github.com/jordimra/sudoku`).
- **Alcance de la inspección:** revisión estática de todo el código fuente (1 PHP, 1 CSS, 2 JS núcleo, 24 JS de estrategia, docs), inspección de git, OpenSpec y `.gitignore`, y ejecución de pruebas humo en Node sobre los módulos puros.
- **Limitaciones:**
  - No se ha ejecutado la aplicación en navegador: el comportamiento de UI (renderizado, eventos, undo visual, alertas) queda **sin verificar directamente**; se documenta a partir del código.
  - No se han validado individualmente las 24 estrategias con patrones reales de sudoku; solo se verificó carga del módulo, contrato de retorno y 4 casos funcionales (ver §3).
  - La medición de rendimiento de generación (1 ejecución) no es estadísticamente robusta.
  - Este documento es un diagnóstico, **no una auditoría exhaustiva** ni una certificación de corrección: el código actual evidencia comportamiento, no que este sea el deseado.

## 2. Arquitectura y componentes

**Stack:** HTML + CSS + PHP (solo para renderizar el tablero) + JavaScript ES6 con módulos nativos. Sin `package.json`, sin dependencias, sin build, sin tests, sin CI, sin linter.

| Componente | Fichero(s) | Rol |
|---|---|---|
| Plantilla + render PHP | `index.php` | Genera las 81 celdas (índices 0–80, `data-index/row/col`), etiquetas A–I / 1–9 y teclado numérico. Carga `js/main.js` como `<script type="module">` (línea 110). |
| Controlador / UI | `js/main.js` (588 l.) | Estado global (`board`, `initialBoard`, `globalCandidates`, `historyStack`, `selectedCellIndex`, `noteMode`, `isGameWon`); eventos; entrada; undo; resaltado; validación de errores; victoria; generación; export/import JSON; render del historial. Contiene el array `strategies` (24 entradas) que fija el **orden de prioridad** del solver "Paso a Paso" (`main.js:39-64`). |
| Utilidades puras | `js/utils.js` | `isValid(board, index, num)`, `getAllCandidates(board)`, `cellsSeeEachOther(idx1, idx2)`, `getAllUnitsFlat()` (27 unidades: 9 filas, 9 columnas, 9 cajas). |
| Estrategias puras | `js/strategies/*.js` (24 ficheros) | Una función `solve*(board, candidates)` por técnica. Dependencias: solo `utils.js` (verificado: ningún import de DOM ni de otras estrategias). |
| Backtracking | `js/strategies/backtracking.js` | `solveBacktracking(board)` (muta su argumento, devuelve bool) y `hasUniqueSolution(board)` (trabaja sobre copia). Usados en generación y "Resolver Auto". |
| Estilos | `style.css` | CSS Grid + media queries; sin lógica relevante para el solver. |

**Contrato de estrategia (evidencia + AGENTS.md, verificado en 4 módulos):**
- Firma `solveX(board, candidates)`; `board`: array de 81 (0 = hueco, fila a fila); `candidates`: array de 81 con arrays de 1–9.
- Retorno: `null` | `{ index, value, reason }` | `{ type: 'NOTES_UPDATE', candidates: <81>, reason }`.
- Regla de no mutación in situ: `main.js` (`applyStep`) compara y sustituye.
- Orden de prioridad actual (`main.js:39-64`): Limpieza de Notas → Naked/Hidden Single → Intersección → Naked/Hidden Pairs-Triples-Quads → Rascacielos → XY/XYZ-Wing → W-Wing → X-Wing → Swordfish → Jellyfish → Finned Fish → Empty Rectangle → Sue de Coq → Simple Colors → Unique Rectangle → BUG+1 → **Forcing Chains (último)**.
- Coordenadas: índice 0 = A1; `getCoordinate` = `"ABCDEFGHI"[fila]` + (col+1).
- Dificultad = número de huecos a excavar (`holesToDig`, 25–64; 8 niveles; por defecto "Moderado" = 40).

**Inventario de estrategias (24):** noteCleaner, nakedSingle, hiddenSingle, intersectionRemoval, nakedPairs, hiddenPairs, nakedTriples, hiddenTriples, nakedQuads, hiddenQuads, skyscraper, xyWing, xyzWing, wWing, xWing, swordfish, jellyfish, finnedFish, emptyRectangle, sueDeCoq, simpleColors, uniqueRectangle, bugPlusOne, forcingChains. (Más `backtracking.js`, fuera de la cadena: generación y resolución instantánea.)

## 3. Comportamientos observados y fuentes

**Hechos (evidencia ejecutable o directa, 22/11/2026):**
- H1. Los módulos de estrategia y `utils.js` se cargan en Node (ES modules) sin DOM. Script humo: `D:\TEMP\Windows\opencode\sudoku-smoke.mjs` → "6 módulos cargados".
- H2. `solveNakedSingle` sobre una fila con un único hueco (A9) devuelve `{"index":8,"value":9,"reason":"Naked Single: Único candidato posible es 9"}`.
- H3. `solveNoteCleaner` sobre tablero con notas vacías devuelve `type: NOTES_UPDATE`, razón "Calculados candidatos iniciales" y llena candidatos (con `board[0]=5`: celda 0 tiene 8 notas, A9 no contiene 5).
- H4. `solveHiddenSingle` detecta "Hidden Single en Columna 9" con 8 pistas en la columna.
- H5. `solveBacktracking` completa un tablero vacío hasta 0 huecos (primera solución válida); `hasUniqueSolution` sobre tablero vacío = `false` (correcto: el vacío no tiene solución única).
- H6. `solveForcingChains` devuelve `null` sin celdas bivalores; solo inicia cadenas desde celdas bivalores (`forcingChains.js:5-10`).
- H7. `cellsSeeEachOther(0,8)=true` (misma fila); `getAllUnitsFlat()` = 27 unidades.
- H8. Generación (`generateSudoku`, `main.js:329-380`): fila 1 aleatoria (shuffle `Math.random()-0.5`) → backtracking → excava huecos en orden aleatorio manteniendo unicidad (`hasUniqueSolution`). Medición Node: 64 solicitados → **59 huecos reales en ~190 ms** (1 muestra; `D:\TEMP\Windows\opencode\sudoku-gen-perf.mjs`).
- H9. Export (`main.js:463-491`): JSON `{date, board, initialBoard, candidates, history}` con opciones por checkbox (valores/notas/historial); descarga vía `data:` URL; nombre `sudoku_YYYY-MM-DD.json` (sufijo `_clean` sin valores).
- H10. Import (`main.js:493-535`): valida **solo la presencia** de `board`, `initialBoard`, `candidates` (`main.js:505`); restaura estado según checkboxes; `restoreVisuals` + `updateBoardValidation` + `checkWinCondition(true)`; alertas de éxito/error.
- H11. Undo (`main.js:283-304`): pila `historyStack` de `{type, description, changes[]}` con `oldVal/oldNotes` por celda; restaura tablero, notas y UI; reactiva botones del solver.
- H12. Victoria (`main.js:226-240`): tablero completo **y** sin elementos `.cell.error` (estado DOM de `updateBoardValidation`, que marca duplicados en fila/columna/caja); alerta; deshabilita botones de solver.
- H13. Entrada: clic en celda (`window.selectCell`), numpad (`window.inputNumber`), teclado 1–9 / Backspace / Delete / Ctrl-Cmd+Z; las celdas iniciales (pistas) no son editables (`main.js:130-133`).
- H14. "Paso a Paso" (`main.js:392-401`): recorre `strategies` en orden y aplica **una** estrategia por clic; si ninguna aplica, log en consola.
- H15. "Resolver Auto" (`main.js:440-461`): backtracking sobre copia; aplica todos los cambios en una sola entrada de historial; alerta "Sin solución." si falla.
- H16. `applyStep` para `NOTES_UPDATE` compara los 81 arrays con `JSON.stringify` y registra el diff (`main.js:404-423`).
- H17. El historial se renderiza con `innerHTML` construido desde `action.description` (`main.js:584`), también para entradas importadas desde JSON externo.

**Inferencias (interpretaciones no confirmadas):**
- I1. La forma correcta de ejecutar es `php -S localhost:8000`; el README sugiere `python -m http.server 8000` y abrir `index.php` directamente, lo cual falla (el PHP no se ejecuta y no existe `index.html`). Evidencia: `AGENTS.md` ("NO abrir por file:// ni con servidor estático"), ausencia de `index.html`, PHP en `index.php`.
- I2. Tras una entrada manual, los candidatos de las demás celdas quedan obsoletos (no se recalculan salvo "Recalcular Notas" o la siguiente pasada de `noteCleaner`); la cadena depende del orden: `noteCleaner` primero.
- I3. `renderHistory` + historial importado desde externo = vector de inyección HTML (ver R1).
- I4. El `.gitignore` referencia `node_modules/` y `tests/fixtures/roundtrip-*.json`: existió infraestructura de test en desarrollo que **no está en el repositorio**.
- I5. Una celda colocada por estrategia no limpia ese valor de las notas de las demás celdas hasta la siguiente pasada de `noteCleaner` (por diseño de la cadena).

**Desconocidos:**
- U1. Comportamiento de UI real en navegador (sin sesión de navegador ejecutada).
- U2. Correctitud individual de cada estrategia avanzada sobre patrones reales (UR tipos 1/2/4, Finned Fish, Sue de Coq, etc.): solo verificada carga y contrato.
- U3. El README afirma que Forcing Chains "cubre universalmente X-Cycles, AIC y 3D Medusa", pero la implementación solo arranca desde celdas bivalores (`forcingChains.js:5-10`). Posible sobrecumplimiento documentario; no verificado como defecto de ejecución.

## 4. Estado de documentación, pruebas y OpenSpec

- **README.md:** describe funcionalidades, lista de estrategias (todas ✓) e instalación. **Inexacto en:** instrucciones de ejecución (I1), estructura (carpeta "sudoku-master/", mención a `index.html`, lista parcial de estrategias) y afirmaciones de capacidades no contrastadas (U3).
- **AGENTS.md:** preciso; documenta cómo ejecutar (PHP), arquitectura, contrato de estrategia y convenciones. Buena base de contexto para OpenSpec.
- **Pruebas:** **no existe suite de tests** (ni `package.json`, ni CI, ni linter). La verificación es manual en navegador. `.gitignore` anticipa fixtures de roundtrip que no existen (I4).
- **OpenSpec:** inicializado (`openspec/config.yaml` → `schema: spec-driven`, sin `context` ni `rules`); `openspec/specs/` vacío (`.gitkeep`); `openspec/changes/` sin cambios activos ni archivados. Skills en `.agents/skills/` (gitignoreado).
- **Git:** `main` limpio; 1 commit local sin publicar (`e8679ce`).

## 5. Riesgos

No existe matriz de severidad aprobada → se documentan **probabilidad e impacto por separado** (baja/media/alta); la severidad combinada queda como incertidumbre explícita.

| ID | Escenario | Componente | Evidencia | Prob. | Impacto | Mitigación propuesta | Verificación |
|---|---|---|---|---|---|---|---|
| R1 | Inyección HTML: un `.json` externo malicioso/manipulado inyecta HTML/JS vía `innerHTML` en el historial | `main.js:584` + import (`main.js:514`) | H17, I3 | Baja | Medio (XSS local; auto-explotable salvo fichero compartido) | Escapar/sanitizar `description` al renderizar (o `textContent`) | Test con `description` maliciosa en fixture de import; prueba manual con `.json` alterado |
| R2 | Corrupción de estado: fichero importado con longitudes ≠ 81, valores fuera de 1–9 o candidatos inválidos se acepta y rompe el solver (TypeErrors en estrategias) | `main.js:505` (validación solo de presencia) | H10, I4 | Media | Medio (estado inconsistente; solver inoperativo) | Validar longitudes (81), rangos (0–9 / 1–9 por nota) y tipo en import | Fixtures inválidos + test roundtrip (T18) |
| R3 | Regresión del solver: cambio en una estrategia o en `utils.js` rompe la cadena sin detección (no hay tests) | `js/strategies/*`, `utils.js` | §4, H1-H7 | Alta (sin red de seguridad) | Medio (la correcta resolución es el valor central) | Tests de caracterización sobre módulos puros en Node (§6) | Ejecutar suite antes/después de cambios (línea base) |
| R4 | Despliegue/usabilidad: el único modo de ejecutar que funciona (`php -S`) no aparece en el README; quien siga el README obtiene una app rota | README + `index.php` | I1 | Alta | Bajo-Medio (app inutilizable para quien sigue la doc) | Corregir README (cambio de documentación) | Carga manual con `php -S localhost:8000` |
| R5 | Dificultad real < solicitada: la excavación respeta unicidad y puede dejar menos huecos que el nivel (59/64 observados) | `main.js:357-366` | H8 | Alta (inherente al diseño) | Bajo (etiqueta aproximada) | Documentar como aproximación o mejorar el algoritmo | T20 (aserción huecos ≤ solicitados y ≥ mínimo razonable) |
| R6 | Rendimiento de generación: `hasUniqueSolution` por hueco excavado; podría degradarse en tableros densos | `main.js:361`, `backtracking.js:21` | H8 (~190 ms/64 en 1 muestra) | Baja | Bajo | Ninguna por ahora; reevaluar si se cambia el generador | Medición repetida en T20 |
| R7 | Regresión de UI: el controlador (588 l.) está acoplado al DOM; cambios en `main.js` solo verificables a mano en navegador | `main.js` | H13-H17, U1 | Media | Medio (UX y flujos de juego) | Extraer lógica pura (estado/undo/export) cuando sea viable; tests manuales documentados | Checklist manual en navegador (lista en §7) |
| R8 | Candidatos obsoletos: si el orden de `strategies` cambia y `noteCleaner` deja de ir primero, las estrategias trabajan sobre candidatos obsoletos y pueden colocar valores incorrectos | `main.js:39-64`, I2/I5 | I2, I5 | Baja (requiere un cambio de orden) | Medio (movimientos del solver incorrectos) | Fijar en la spec el contrato de orden (noteCleaner primero) | Test que invierta el orden y detecte el fallo (T9) |

## 6. Tests de caracterización propuestos (inventario priorizado)

**Definición:** estos tests capturan el comportamiento del programa **tal como se observa ahora** (línea base). No certifican que sea correcto ni que satisfaga requisitos de negocio; pueden reflejar defectos o peculiaridades, que se señalarán cuando se conozcan. **Ninguno está creado ni ejecutado: solo propuestos.**

**Entorno de ejecución:** Node v26.5.0 (disponible). Las estrategias y `utils.js` son módulos ES puros (H1) → importables directamente sin DOM ni navegador. Los tests de controlador/UI (T18-T20) requieren navegador o extracción de lógica pura (decisión pendiente P1).

**Factores de repetibilidad:** tableros fijos (fixtures), sin reloj ni servicios externos. `Math.random` solo afecta a `generateSudoku` (T20 admite no-determinismo; no hay seed disponible → limitación registrada). Fecha en export (H9) no se testea en la línea base.

| # | Objeto | Entradas/condiciones | Salida/efecto observable | Prioridad | Nota |
|---|---|---|---|---|---|
| T1 | `utils.isValid` | Tablero fijo con conflictos de fila/columna/caja + casos válidos | `true`/`false` por caso | Alta | Base de todo lo demás |
| T2 | `utils.getAllCandidates` | Tablero fijo con ~30 pistas | Grid completo de 81 arrays (fixture grabado como evidencia) | Alta | Se registra la salida real actual |
| T3 | `utils.cellsSeeEachOther` | Pares: misma fila, columna, caja; no relacionados; mismo índice | `true/false` (mismo índice = `false`) | Alta | H7 parcialmente observado |
| T4 | `utils.getAllUnitsFlat` | Sin entrada | 27 unidades × 9 índices; membresía correcta de índices representativos | Alta | H7 |
| T5 | `nakedSingle` | Tablero con 1 naked single; tablero sin singles | `{index,value,reason}` / `null` | Alta | H2 ya observado (fixture A9→9) |
| T6 | `hiddenSingle` | 8 pistas en fila/columna/caja con hueco; caso negativo | `{index,value,reason}` / `null` | Alta | H4 observado |
| T7 | `noteCleaner` | (a) notas vacías → inicialización; (b) notas con candidatos inválidos → limpieza sustractiva sin añadir; (c) sin cambios → `null` | `NOTES_UPDATE` con reasons observados / `null` | Alta | H3 observado; verifica I2 (solo resta, nunca añade) |
| T8 | Pairs/Triples/Quads (naked + hidden, 6 módulos) | Puzzles sintéticos con patrón clásico conocido + caso negativo sin patrón | `NOTES_UPDATE` con eliminaciones exactas / `null` | Alta | Resuelve U2 para el nivel intermedio; fixtures de patrones estándar verificables a mano |
| T9 | Orden de la cadena (R8) | Mismo tablero, `strategies` con `noteCleaner` fuera del primer sitio | Comportamiento divergente vs línea base (documenta la dependencia de orden) | Alta | Caracteriza I2/I5 como contrato |
| T10 | Fish (xWing, swordfish, jellyfish, finnedFish) | Patrones clásicos 2×2 / 3×3 / 4×4 + finned; negativos | `NOTES_UPDATE` con eliminaciones en la cola / `null` | Media | Resuelve U2 (nivel avanzado) |
| T11 | Wings (xyWing, xyzWing, wWing) + `intersectionRemoval` | Patrones clásicos (pivote + alas; pointing/claiming de caja-fila) | `NOTES_UPDATE` / `null` | Media | — |
| T12 | `skyscraper`, `emptyRectangle`, `sueDeCoq` | Patrones clásicos; negativos | `NOTES_UPDATE` / `null` | Media | — |
| T13 | `uniqueRectangle` (tipos 1/2/4) + `bugPlusOne` | Rectángulos con 3 bivalores (T1), 2 bivalores + extra común (T2), T4; BUG con celda única de 2 candidatos | `NOTES_UPDATE` / `null`; verificación parcial de U3 (qué tipos existen realmente) | Media | — |
| T14 | `simpleColors` | Caso clásico de coloración (2 colores) | `NOTES_UPDATE` / `null` | Media | — |
| T15 | `forcingChains` | Cadena bivalor con contradicción en una rama; tablero sin bivalores | `{index,value,reason}` / `null` | Media | H6 observado (null); limita U3 (solo arranque bivalor) |
| T16 | `backtracking` | Tablero vacío → solución completa; tablero casi completo; tablero sin solución (contradicción) | Solución completa / `false`; invariante: solución sin duplicados por unidad | Alta | H5 observado |
| T17 | `hasUniqueSolution` | Puzzle de solución única; puzzle de doble solución (rectángulo conmutado); vacío | `true`/`false`/`false` | Alta | H5 parcial |
| T18 | Roundtrip export/import | Estado fijo (tablero + notas + historial) serializado con el formato H9 → deserializado con la lógica H10 (incl. variantes por checkbox y fichero inválido de R2) | Equivalencia de estado; errores esperados para fixtures inválidos | Media | **Requiere DOM o extracción de la lógica** (P1); el `.gitignore` anticipa fixtures `roundtrip-*.json` (I4) |
| T19 | Undo / victoria / validación de errores | Secuencia: paso manual + paso de solver + undo; tablero completo con duplicado (import) | Estado restaurado tras undo (T18-adjunto); `.error` sobre celdas duplicadas; victoria solo si completa y sin errores | Media | Requiere navegador (manual) o extracción (P1) |
| T20 | Generación | 10–20 ejecuciones por dificultad (25…64) | Tablero con solución única (T17 sobre el resultado), huecos ≤ solicitados (H8: 59/64), tiempo acotado (línea base ~190 ms) | Media | No-determinista (Math.random); aserciones de propiedad, no de valor exacto |

**Criterio de salida de la línea base:** las salidas se **registran observando el programa actual** (se ejecutan los módulos en Node y se capturan las salidas reales como fixtures). No se inventan resultados esperados: si un patrón clásico no es detectado por la estrategia actual, el test captura ese fallo como comportamiento observado y se señala como defecto (U2).

## 7. Ejecución de pruebas existentes y entorno

- **Pruebas existentes:** **ninguna** (sin suite, sin `package.json`, sin CI). No hay comando de test que ejecutar; la verificación actual es manual en el navegador.
- **Cómo ejecutar la aplicación:** `php -S localhost:8000` desde la raíz del repo (AGENTS.md; PHP 8.4.27 disponible) y abrir `http://localhost:8000/`. **No** usar `file://` ni servidor estático (I1: el PHP no se ejecuta y los módulos nativos no cargan).
- **Entorno/datos requeridos:** PHP para `index.php`; navegador con soporte de ES modules; sin datos externos, sin API, sin variables de entorno. Node v26.5.0 (disponible) es suficiente para los tests de módulos puros (T1-T17).
- **Checklist manual de navegador (para registrar en Fase 2):** generar partida por dificultad; entrada manual/notas; undo; reinicio; Paso a Paso; Resolver Auto; export/import (3 combinaciones de checkboxes); victoria; detección de errores.

## 8. Incertidumbres, contradicciones y decisiones pendientes

**Incertidumbres principales:** U1 (UI sin verificar en navegador), U2 (correctitud de estrategias avanzadas no probada), U3 (capacidad real de forcingChains vs README).

**Contradicciones:**
- C1. README (`python -m http.server`, abrir `index.php`/`index.html` directamente) vs AGENTS.md (`php -S localhost:8000`, prohibido estático/file://) → prevalece AGENTS.md (verificado: PHP presente en `index.php`, no existe `index.html`). Se documenta como defecto D1.
- C2. README (Forcing Chains "cubre universalmente X-Cycles, AIC y 3D Medusa") vs implementación (solo arranque bivalor) → se resuelve con T15; hasta entonces es U3.

**Defectos observados (vs criterio conocido):**
- D1 (Importante): el README documenta modos de ejecución que fallan (C1). Evidencia: I1 + ausencia de `index.html`.
- D2 (Importante): inyección HTML vía `renderHistory` con datos de fichero externo (R1). Evidencia: H17.
- D3 (Menor): comentario residual `// ... (RESTO DEL CÓDIGO IGUAL...)` en `main.js:124` (higiene).
- D4 (Menor): estructura y nombre de carpeta del README desactualizados ("sudoku-master/", `index.html`, lista parcial).
- D5 (Menor): sobrecumplimiento documentario de Forcing Chains (C2/U3).

**Decisiones (resueltas por aprobación humana, 22/11/2026):**
- **P1 — APROBADA:** tests en `tests/` del repo, ejecutados con Node sin dependencias (script por módulo o `node --test`), fixtures JSON estáticos en `tests/fixtures/`. Para T18–T19 (roundtrip, undo/victoria): tests manuales documentados en navegador en la línea base; la extracción de lógica pura de `main.js` queda fuera de esta adaptación (no se toca el comportamiento actual).
- **P2 — APROBADA:** corregir los defectos documentales D1/D4/D5 (README) dentro de la adaptación (cambio de documentación).
- **P3 — APROBADA:** NO cambiar el comportamiento actual. Las mitigaciones de R1 (sanitización del historial) y R2 (validación de import) quedan **fuera de alcance**: se documentan como riesgos conocidos y candidatos a cambios futuros. Los tests de caracterización capturan el comportamiento actual (incluida la validación mínima de import) tal como está.

**Clasificación de hallazgos:**
- **Bloqueante:** ninguno (el código funciona; la línea base de tests es viable sobre módulos puros; OpenSpec está inicializado).
- **Importante:** D1/C1 (README roto → se corrige en la adaptación, P2), D2/R1 (inyección HTML → fuera de alcance, P3), R2 (validación de import → fuera de alcance, P3), R3 (ausencia total de tests → se mitiga con la línea base de caracterización, P1).
- **Menor:** D3 (comentario residual), D4/D5 (README), R5 (huecos < solicitados), R6 (rendimiento, sin impacto actual), R8 (orden de cadena, protegible por spec).

## 9. Plan para las fases siguientes

- **Fase 2 (setup):** rellenar `openspec/config.yaml` (`context` en español: sin dependencias, servidor PHP obligatorio, contrato de estrategia y orden de cadena, coordenadas A1-I9); documentar el procedimiento para ejecutar la línea base (Node, sin dependencias) y el checklist manual de navegador (§7).
- **Fase 3 (specs):** crear specs iniciales a partir del comportamiento observado (§3), separando "comportamiento actual observado" de "requisito aprobado": `juego` (entrada, notas, undo, victoria, errores), `solver` (cadena, contrato, orden), `persistencia` (formato export/import + validación), `generacion` (dificultad, unicidad), `ui` (solo lo verificable). Los defectos D1-D5 y riesgos R1-R3 se listan como candidatos a cambios, no como specs de comportamiento deseado.
- **Fase 4 (workflow):** definir el flujo de cambios con tests de caracterización ejecutados antes y después de cada cambio, y análisis de diferencias contra la línea base.
- **Fase 5 (validación):** comprobar entregables, riesgos abiertos y la estabilidad de la línea base (los tests de caracterización deben dar el mismo resultado antes/después de cada cambio no relacionado).
- **Condición de salida de esta fase:** APROBADA (22/11/2026): diagnóstico aprobado y P1–P3 resueltas (ver §8).


