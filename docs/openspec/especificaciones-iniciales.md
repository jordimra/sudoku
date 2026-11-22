# Fase 3 — Especificaciones iniciales (registro)

## 1. Capacidades y rutas de specs creadas

| Capacidad | Ruta | Requisitos | Escenarios |
|---|---|---|---|
| Generación de puzzles | `openspec/specs/generacion-puzzle/spec.md` | 6 | 6 |
| Juego | `openspec/specs/juego/spec.md` | 9 | 12 |
| Resolutor | `openspec/specs/resolutor/spec.md` | 8 | 12 |
| Persistencia | `openspec/specs/persistencia/spec.md` | 6 | 8 |

Total: **4 capacidades, 29 requisitos, 38 escenarios**. Formato según la versión instalada (OpenSpec 2.1.0, schema `spec-driven`): `## Purpose` + `## Requirements` con `### Requirement: <nombre único>` (texto normativo ≤ 500 caracteres con `SHALL`/`MUST`) y `#### Scenario:` con pasos `**WHEN**`/`**THEN**`/`**AND**`. Trazabilidad por requisito mediante líneas `**Fuente**:` y `**Test**:` (formato de metadatos del parser, no contaminan el texto normativo).

## 2. Requisitos y escenarios incluidos

- **generacion-puzzle:** partida nueva (backtracking + fila aleatoria); dificultad = huecos a excavar (25–64, default 40); unicidad preservada al excavar; huecos reales ≤ solicitados; pistas inmutables; estado limpio entre partidas.
- **juego:** selección de celdas; entrada de valores (teclado/numpad/borrar); modo de notas (alterna, orden ascendente); deshacer (botón + Ctrl/Cmd+Z); reinicio con confirmación; detección de errores en tiempo real; resaltado de números iguales; victoria (completo y sin errores); historial visible.
- **resolutor:** contrato de estrategia (`null | {index,value,reason} | NOTES_UPDATE`, sin mutación); Paso a Paso (una estrategia por clic, orden del array, aviso de consola sin movimientos); orden de prioridad (noteCleaner primero, forcingChains último, con nota de línea base sobre notas obsoletas); limpieza de notas (inicializa, solo resta); Recalcular Notas (sustituye notas manuales); aplicación de pasos (limpieza de notas de la celda, diff de NOTES_UPDATE); Resolver Auto (backtracking, una entrada de historial, "Sin solución."); invariante de validez de la solución.
- **persistencia:** exportación JSON (`date/board/initialBoard/candidates/history`, nombre `sudoku_YYYY-MM-DD.json`); opciones por checkbox (default ON, sufijo `_clean`); importación (restaura según checkboxes, revalida, reevalúa victoria); validación mínima (presencia de `board`/`initialBoard`/`candidates` + JSON válido); historial importado; estado de victoria tras importación.

## 3. Fuentes y evidencias

- **README.md** (documentación de producto): "Experiencia de Juego" (entrada flexible, ayudas visuales, undo/reinicio/modo notas), "Persistencia de Datos" (JSON, "Chequeo de integridad"), "Motor de Lógica" (lista de estrategias).
- **AGENTS.md** (convenciones del proyecto): contrato de estrategia, orden de la cadena, coordenadas A1–I9, `holesToDig` 25–64, modo de ejecución.
- **Diagnóstico** (`docs/openspec/diagnostico-inicial.md`): hechos H1–H17 con referencias de código y salidas observadas en Node (22/11/2026).
- **Decisiones aprobadas P1–P3** (Fase 1): ubicación de tests, corrección de README en la adaptación, y no cambiar el comportamiento actual.
- **Verificación de formato:** `openspec validate --all` → 4 passed, 0 failed, 0 warnings (22/11/2026).

## 4. Distinción: comportamiento observado vs requisitos confirmados

Criterio: **requisito confirmado** = respaldado por README, AGENTS.md o decisión aprobada; **línea base observada** = solo evidencia de código (H del diagnóstico), marcado como tal en el `**Fuente**:` del requisito.

- **Confirmados (fuente documentación/decisiones):** dificultad por huecos (AGENTS.md), pistas inmutables y entrada de valores/notas, undo, reinicio, detección de errores y resaltado (README), victoria y orden de prioridad + contrato de estrategia (AGENTS.md), export/import JSON y opciones por checkbox (README + `index.php`).
- **Línea base observada (solo código, requieren confirmación humana como requisito deseado):**
  - "Victoria" (marcado explícitamente en la spec como requisito de referencia, no está en README): condición completa + sin `.error`, alerta, deshabilitar botones.
  - "Número de huecos final limitado por la unicidad" (59/64 observados): el README no documenta que el nivel puede no cumplirse.
  - "Comportamiento de notas obsoletas tras un paso" (escenario de la spec de resolutor): documentado como línea base, no como comportamiento deseado (I2/I5).
  - "Validación mínima de importación" + nota de línea base P3 sobre R2 (ver §7, C3).
  - Alertas y mensajes concretos ("Sin solución.", "Partida cargada correctamente.", "¡FELICIDADES!…"): capturados como observados; si el producto no los requiere, son candidatos a MODIFIED.
  - Historial visible (panel) y aviso de consola "Ninguna estrategia…": observados.
- **No especificado (fuera de alcance de la línea base):** correcta detección de cada técnica avanzada individual (U2/U3): la spec de `resolutor` cubre el contrato, el orden y la mecánica, no la corrección técnica de cada una; eso exige los tests T8–T15 con patrones clásicos. "Diseño 100% Responsivo" y efecto "Marching Ants" (README): claims de UI sin escenario verificable en el diagnóstico (U1) → quedan como claims no verificados, no como requisitos de spec.

## 5. Relación con los tests de caracterización

Cada requisito declara su test de cobertura en la línea `**Test**:` (T1–T20 del diagnóstico §6). Resumen:

- T1–T4 (utils) → sostienen los requisitos de `generacion-puzzle` (unicidad) y `resolutor` (contrato).
- T5/T6 (singles) → "Contrato de estrategia" y "Aplicación de pasos".
- T7 (noteCleaner) → "Limpieza de notas".
- T8–T15 (técnicas) → aún sin requisito específico en la línea base (ver §4: no se especifica corrección técnica individual sin evidencia); al ejecutarse, cualquier fallo detectado se registrará como defecto, no como requisito (decisión pendiente P4).
- T16/T17 (backtracking/unicidad) → "Solución válida del backtracking", "Preservación de la unicidad", "Resolver Auto".
- T18 (roundtrip export/import) → todos los requisitos de `persistencia` (incl. la validación mínima y el defecto R2 documentado).
- T19 (manual navegador) → requisitos de `juego` y flujos visuales de `resolutor`/`persistencia`/`generacion-puzzle`.
- T20 (generación) → todos los requisitos de `generacion-puzzle`.

**Ningún test está creado ni ejecutado:** la línea base se implementará en el primer cambio (Fase 4/apply). Las specs describen el comportamiento observado + los requisitos documentados; no declaran cobertura verificada.

## 6. Riesgos pertinentes y trazabilidad

| Riesgo (diagnóstico) | Cobertura en specs | Estado |
|---|---|---|
| R1 (inyección HTML vía historial importado, `main.js:584`) | "Historial en la importación" captura el comportamiento actual (restaura y renderiza historial externo) | Sin mitigar (P3); requisito documenta el vector; candidato a cambio futuro |
| R2 (corrupción de estado por import inválido) | "Validación mínima de importación" + nota de línea base P3 en la spec | Sin mitigar (P3); T18 lo capturará como está |
| R3 (regresión del solver sin tests) | Todo el contrato y mecánica del resolutor es espec; tests T5–T17 pendientes de creación | Mitigación = línea base (Fase 4) |
| R8 (dependencia del orden noteCleaner-primero) | "Orden de prioridad de estrategias" + escenario de línea base sobre notas obsoletas | Protegido por spec; T9 lo verificará |

## 7. Contradicciones, inferencias y decisiones pendientes

- **C3 (nueva, contradicción README↔código):** el README afirma "Validación de Archivos: Chequeo de integridad al cargar partidas externas"; la implementación actual solo valida la presencia de `board`/`initialBoard`/`candidates` y el parseo JSON (`main.js:505`). Documentada en la spec de `persistencia` (línea `**Fuente**:` y nota de línea base) y en T18. Con P3 (no cambiar comportamiento), **no se corrige en la adaptación**: el requisito de la spec refleja el comportamiento actual y el README queda como claim no cumplido (se corrigirá junto con D1/D4/D5 en el cambio de documentación de P2, que describirá la validación real).
- **U2/U3:** correctitud individual de estrategias avanzadas y alcance real de Forcing Chains (solo arranque bivalor) — pendiente de T8–T15; el README puede necesitar ajuste de claims (D5, P2).
- **U1:** UI sin verificar en navegador — los requisitos de `juego` y partes de `resolutor`/`persistencia`/`generacion-puzzle` dependen del checklist manual T19.
- **P4 (decisión pendiente para Fase 4):** si T8–T15 detectan fallos técnicos en estrategias (comportamiento incorrecto vs patrón clásico), ¿se programa como defecto en un cambio de corrección, o se acepta como línea base? (Regla de la fase: la línea base captura el comportamiento actual; la corrección es un cambio posterior con aprobación.)
- **P2 (pendiente de ejecución):** corrección del README (D1/D4/D5 + C3) como cambio de documentación — todavía no ejecutado.

## 8. Cobertura y limitaciones

- **Cobertura:** los 4 flujos principales (generar, jugar, resolver, guardar/cargar) están especificados con casos normales, alternativos (sin valores/notas/historial, tablero sin solución, duplicados) y de error (import inválido, sin movimientos, victoria con errores).
- **Limitaciones:**
  - Specs redactadas a partir de inspección estática + smoke tests en Node; la UI queda por verificar (T19).
  - No se especifica rendimiento (R6: ~190 ms/64 en 1 muestra) ni estética (media queries, colores) → fuera de la línea base.
  - Los mensajes exactos (alertas) están capturados pero son frágiles a cambios legítimos de UI; se mantendrán en los escenarios solo si la línea base T19 los confirma.
  - 29 requisitos sin aprobación humana todavía: **son borradores de línea base**, no requisitos aprobados.
- **Comprobaciones ejecutadas:** `openspec validate --all` (4 passed, 0 failed, 0 warnings); `openspec list --specs` (4 capacidades con conteo de requisitos correcto).
- **Pendiente de la fase:** aprobación humana de las specs y de P4 antes de la Fase 4 (workflow).
