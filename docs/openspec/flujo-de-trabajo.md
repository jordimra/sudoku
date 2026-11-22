# Fase 4 — Flujo de trabajo (ciclo de cambios)

Aplicable a: repo `sudoku` (PHP + JS sin dependencias), OpenSpec CLI 2.1.0 (schema `spec-driven`), sin CI, sin linter, suite de tests = `node --test` (Node v26.5.0).

## 1. Ciclo de cambio y responsabilidades

Responsables: **humano** = aprobador (alcance, specs, diffs, commits, archivo); **agente** = propone, documenta, implementa y verifica dentro del alcance aprobado. El agente NO commita, NO archiva y NO despliega sin autorización expresa (restricción de fase); el patrón observado del repo es que el humano commitea tras cada fase/cambio aprobado (p. ej. `(adapt) fase 3`).

### Ciclo (12 pasos, adaptados a la realidad del proyecto)

1. **Explorar:** `git status` (árbol limpio o registrar cambios locales), `openspec list` / `openspec list --specs`, specs y cambios activos, código y `docs/openspec/*`.
2. **Proponer:** `openspec new change <nombre-kebab>` → `proposal.md` con objetivo, alcance, exclusiones explícitas y criterios de aceptación. Cambios de documentación pura (p. ej. README) llevan `skip_specs: true` en `.openspec.yaml` (verificado: el validador lo soporta).
3. **Deltas de specs:** `specs/<capacidad>/spec.md` con encabezados `## ADDED/MODIFIED/REMOVED/RENAMED Requirements` (solo válidos en cambios; el parser los rechaza en las specs principales).
4. **Diseño y riesgos:** `design.md` con decisiones técnicas y riesgos (IDs del diagnóstico), o sección en la propuesta si el cambio es trivial.
5. **Tareas:** `tasks.md` verificables con checkboxes `[ ]`/`[x]`/`[!]` (convención de OpenSpec).
6. **Aprobación humana:** propuesta + deltas + tareas aprobadas ANTES de implementar. `openspec validate <cambio>` y `openspec status --change <cambio>` deben ser coherentes.
7. **Línea base ANTES:** ejecutar la suite de caracterización (`node --test` desde la raíz) y el checklist manual T19 si el cambio toca UI; registrar resultados con el **número de tests ejecutados** (resumen compacto en `tasks.md`; 0 tests = `[!]`).
8. **Implementar:** solo el alcance aprobado; no tocar `js/` si el cambio es de documentación; no modificar la suite de caracterización salvo aprobación explícita (§6).
9. **Pruebas DESPUÉS:** repetir `node --test` y, si aplica, el checklist T19; registrar resultados con nº de tests y comparar contra el paso 7.
10. **Diferencias:** comparar antes/después; cualquier diferencia se investiga antes de continuar (§5).
11. **Verificación final:** `openspec validate --all`, requisitos/deltas cubiertos, riesgos del cambio cerrados o asumidos, revisión del `git diff`.
12. **Archivo:** SOLO con tareas completas, verificaciones satisfactorias y autorización expresa del humano (`openspec archive <cambio>`); el humano commitea el resultado (patrón del repo).

**Excepciones documentadas (adecuación a la realidad):**
- No hay CI ni linter: las puertas de calidad son comandos manuales locales (§9). No se afirma ningún control automatizado que no se ejecute.
- Los tests de UI (T19) son manuales en navegador (decisión P1); no hay automatización de navegador en la línea base.
- La línea base de caracterización NO EXISTE todavía: el **primer cambio** del proyecto es `baseline-caracterizacion` (creación de `tests/` + fixtures + checklist T19 registrado). Hasta que se archive, el paso 7 de este flujo queda sustituido por "registrar la línea base inicial".

## 2. Aprobaciones necesarias

| Punto | Quién | Qué se aprueba |
|---|---|---|
| Propuesta (paso 6) | Humano | Objetivo, alcance, exclusiones, criterios de aceptación |
| Deltas de specs | Humano | Requisitos modificados/añadidos (contra `openspec/specs/`) |
| Cambio de comportamiento intencional | Humano | Requisito/delta aprobado + actualización explícita del test (§6) |
| Defecto detectado por la línea base (P4) | Humano | Nueva decisión: corregir en cambio separado o aceptar como línea base |
| Commit | Humano | El agente nunca commitea sin autorización expresa |
| Archivo (paso 12) | Humano | Autorización expresa + verificaciones en verde |

## 3. Artefactos requeridos por cambio

- `openspec/changes/<cambio>/README.md` (descripción), `.openspec.yaml` (schema, `skip_specs` si aplica).
- `proposal.md` (Why / What Changes), `design.md` (opcional si trivial), `tasks.md`.
- `specs/<capacidad>/spec.md` con deltas (obligatorio salvo `skip_specs: true`).
- Registro de resultados antes/después: resumen en `tasks.md` (convención `operations.apply` de `openspec/config.yaml`).

## 4. Cuándo ejecutar tests

- **Suite de caracterización (`node --test` desde la raíz):**
  - ANTES y DESPUÉS de cualquier cambio que toque `js/` (estrategias, utils, controlador, backtracking).
  - ANTES y DESPUÉS de cualquier cambio que toque `index.php` o `style.css` si afecta a estructura de celdas/clases usadas por el JS.
  - En la verificación final de cualquier cambio (puerta del paso 11).
- **Checklist manual T19 (navegador):** cuando el cambio toque `js/main.js`, `index.php` o `style.css`: `php -S localhost:8000` y checklist del diagnóstico §7 (generación por dificultad, entrada/notas, undo, reinicio, Paso a Paso, Resolver Auto, export/import con combinaciones de checkboxes, victoria, errores).
- **Suite ordinaria:** no existe (sin tests de producto, sin CI). La suite de caracterización ES la suite.

## 5. Comparación de resultados y gestión de diferencias

- Formato del registro: por tarea relevante, `[x] <prueba>: antes <resumen> → después <resumen>`; diferencias como `[!] diferencia: <test> — <causa> — <acción>`.
- **Diferencia = sospecha de regresión hasta investigar la causa** (diff del cambio vs. test afectado). Prohibido "ajustar" el resultado esperado para que pase (§6).
- Si la diferencia es **intencional** (cambio de comportamiento aprobado): debe existir requisito/delta aprobado y actualización explícita del test (con la misma revisión humana del delta).
- Si la diferencia **no** se explica por el alcance aprobado: detener, registrar `[!]` y solicitar decisión (regresión → corregir antes de seguir).

## 6. Criterios para actualizar tests de caracterización

- **Nunca** se modifica un test para hacer pasar código nuevo.
- Se actualiza un test SOLO si: (a) el cambio de comportamiento está aprobado (delta de spec + decisión humana), o (b) se demuestra que el test capturaba un defecto documentado con decisión P4 (defecto → se actualiza el test con evidencia del comportamiento correcto y referencia al cambio corrector).
- Si el comportamiento observado parece defectuoso: **no** se convierte en requisito; se documenta el conflicto (defecto + riesgo) y se solicita decisión (política P4 aprobada: línea base captura lo que pasa; la corrección es un cambio posterior).
- Los fixtures `roundtrip-*.json` (T18) son locales (gitignoreados): si un cambio de `persistencia` los hace obsoletos, se regeneran; el resto de fixtures son del repo y siguen la regla de no-modificación sin aprobación.

## 7. Puertas de decisión (fallos, riesgos, bloqueos)

| Situación | Acción |
|---|---|
| Requisito ambiguo o contradictorio entre specs/README/código | Detener el sub-afecto, documentar la contradicción (p. ej. C3) y solicitar decisión; no adivinar. |
| Fallo de test no explicado por el alcance | Detener, investigar, registrar `[!]`; si es regresión, corregir; si es nueva información, decisión P4. |
| Riesgo nuevo o escalado (seguridad, integridad de datos) | Detener, añadir al registro de riesgos del cambio, decisión humana antes de continuar. |
| Verificación no disponible (p. ej. navegador ausente para T19) | Registrar limitación + método alternativo o diferir la verificación; no declarar verificada lo que no se verificó. |
| Cambios locales sin commit en el árbol | Registrar en la propuesta; nunca sobrescribir; commit solo con autorización. |
| Contradicción entre `openspec/` y `docs/openspec/*` | Documentar la discrepancia; ganar el documento de la fase vigente; actualizar el obsoleto en el siguiente cambio. |
| Incumplimiento de P3 (un cambio tocaría comportamiento no aprobado) | Detener y pedir decisión; no se "corre al pasar". |

## 8. Verificación, revisión del diff y archivo

- **Verificación final (paso 11):** `openspec validate --all` sin errores; tareas `[x]` con evidencia; resultados antes/después registrados; riesgos del cambio resueltos; `git diff` revisado (solo alcance aprobado; sin `js/` en cambios de docs; sin cambios ocultos en la suite).
- **Archivado (paso 12):** solo con autorización expresa; `openspec archive <cambio>` fusiona los deltas en `openspec/specs/` (verificado: es el único camino de deltas → specs principales). Tras archivar: `openspec validate --all` de nuevo y `git status` limpio o commit autorizado.
- **Post-archivo:** si el cambio introdujo deltas, la línea base de tests debe seguir verde; si no, se abre un cambio de corrección antes de continuar.

## 9. Comandos comprobados (evidencia 22/11/2026) y limitaciones

| Comando | Uso | Evidencia |
|---|---|---|
| `openspec new change <nombre>` | Crea `openspec/changes/<nombre>/` (`.openspec.yaml` + `README.md`) | Ejecutado con sonda `probe-estructura` (creado e inspeccionado y eliminado) |
| `openspec status --change <id>` | Progreso de artefactos: proposal → (specs, design) → tasks | `0/4 artifacts` en la sonda |
| `openspec validate --all` / `validate <item>` | Valida specs y cambios | 4 specs passed, 0 failed, 0 warnings |
| `openspec list [--specs]` | Cambios activos / specs | En uso en las fases 2-4 |
| `openspec doctor` / `context` | Salud de la raíz | Raíz OK (Fase 2) |
| `node --test` (desde la raíz) | Ejecuta `tests/*.test.mjs` (detección automática) | Verificado con test de sonda: exit 0 |
| `node --test "tests/*.test.mjs"` | Alternativa con glob | Verificado: exit 0 |
| `php -S localhost:8000` | Sirve la app (PHP renderizado) | HTTP 200, 81 celdas, sin PHP en bruto |

**Limitaciones conocidas (verificadas):**
- `node --test <directorio>` **no funciona** en Node 26 (interpreta el argumento como módulo: "Cannot find module") → usar `node --test` desde la raíz o glob.
- `node --test` con 0 tests detectados termina en **exit 0 silencioso** (verificado 22/11/2026 con `tests/` vacío y sin `tests/`): una ejecución "0 tests" **NO constituye verificación**; cada cambio debe registrar el número de tests ejecutados en `tasks.md` y tratar como `[!]` cualquier ejecución con 0 tests.
- `openspec validate` exige en specs principales: `## Purpose` (≥ 50 caracteres), `### Requirement:` dentro de `## Requirements`, texto con `SHALL`/`MUST` (inglés, palabra completa; en español el resto), ≤ 500 caracteres, ≥ 1 `#### Scenario:` con `**WHEN**`/`**THEN**`; los encabezados de delta (`## ADDED...`) son inválidos en specs principales.
- Los metadatos de traza usan `**Fuente**:` / `**Test**:` (dos fuera de la negrita) para que el parser los excluya del texto normativo.
- T18 (roundtrip) no se automatiza: requiere navegador (export/import); sus fixtures `roundtrip-*.json` son locales (`.gitignore`). El registro T19/T18 se hace en `tasks.md` del cambio.
- `core.autocrlf=true` en git: los ficheros se guardan CRLF (convención AGENTS.md); el diff puede mostrar "M" sin cambio de contenido (normalización).

## 10. Primeros cambios previstos (orden sugerido, pendiente de aprobación)

1. `baseline-caracterizacion` — crear `tests/` (T1–T17) + fixtures + registro T19; sin tocar producto. Es la línea base de todo el flujo.
2. `docs-readme-alineacion` — corregir D1/D4/D5/C3 (P2); `skip_specs: true` (no cambia comportamiento; describe la validación real de import según P3).
3. (Solo si P4 así lo decide tras la línea base) `defecto-<estrategia>` — corrección de fallos técnicos detectados, con delta de spec y actualización explícita del test.
