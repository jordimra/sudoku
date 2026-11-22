# Fase 2 — Preparación de OpenSpec (registro)

## 1. Versión de OpenSpec y evidencia de verificación

- **Versión:** OpenSpec CLI **2.1.0** (global, `C:\Users\jordimra\AppData\Roaming\npm\openspec.cmd` + `Local\Programs\openspec\openspec.exe`).
- **Evidencia (ejecutadas 22/11/2026):**
  - `openspec --version` → `2.1.0`.
  - `openspec doctor` → raíz OK en `B:\proyectos\programar\Asistido\openspec\sudoku`; sin referencias declaradas.
  - `openspec context` → raíz resuelta, "working set es esta raíz".
  - `openspec list` / `openspec list --specs` → "No active changes found" / "No specs found".
  - `openspec validate --all` → "No items found to validate." (sin errores de parsing; `config.yaml` se interpreta).
- **Capacidades usadas:** `schema spec-driven` (declarado en `config.yaml`); artefactos por cambio: proposal/specs/tasks (convención OpenSpec); comandos de validación `validate`, `status`, `list`.

## 2. Configuración e instrucciones creadas o modificadas

| Archivo | Cambio | Justificación |
|---|---|---|
| `openspec/config.yaml` | Rellenado `context`, `rules` (proposal/specs/tasks) y `operations` (apply/archive) | Fija: idioma español para artefactos; prohibición de dependencias; obligación de `php -S localhost:8000`; contrato de estrategia y orden de la cadena (noteCleaner primero, forcingChains último); ubicación y forma de los tests de caracterización (`tests/`, Node sin dependencias, fixtures JSON en `tests/fixtures/`); regla de oro de la línea base (comportamiento actual, no deseado); obligación de ejecutar tests antes/después de cada cambio. |
| `docs/openspec/diagnostico-inicial.md` | Actualizado: P1–P3 marcadas como resueltas (22/11/2026) y clasificación de hallazgos ajustada | Registro de decisiones aprobadas (Fase 1). |
| `AGENTS.md` | **Sin cambios** | Ya documenta ejecución (PHP), arquitectura, contrato de estrategia y convenciones; no requiere modificación. |
| `docs/openspec/preparacion.md` | Creado (este documento) | Entregable de la Fase 2. |

**No se ha tocado ningún fichero de producto** (`index.php`, `js/*`, `style.css`): la funcionalidad permanece intacta.

## 3. Decisiones aprobadas y pendientes

**Aprobadas en Fase 1 (22/11/2026):**
- **P1:** tests de caracterización en `tests/` del repo, Node sin dependencias, fixtures JSON estáticos en `tests/fixtures/`. T18–T19 (roundtrip export/import, undo/victoria) como **verificación manual documentada en navegador** en la línea base; la extracción de lógica pura de `main.js` queda fuera de esta adaptación.
- **P2:** corregir los defectos documentales D1/D4/D5 (README) **dentro de la adaptación** (cambio de documentación).
- **P3:** **no cambiar el comportamiento actual**: las mitigaciones de R1 (sanitización del historial) y R2 (validación de import) quedan fuera de alcance; se documentan como riesgos conocidos y candidatos a cambios futuros. La línea base captura el comportamiento actual, incluida la validación mínima de import.

**Pendientes:** ninguna.

## 4. Archivos afectados (diferencial de la Fase 2)

- `openspec/config.yaml` (modificado — commit `bb88551 "Fase 1"` junto con el diagnóstico actualizado).
- `docs/openspec/preparacion.md` (nuevo).

## 5. Comandos de validación ejecutados y resultados

| Comando | Resultado |
|---|---|
| `git status` / `git log` | Árbol limpio; `main` = 2 commits por publicar (`e8679ce`, `bb88551`); sin cambios locales pendientes. |
| `openspec --version` | `2.1.0`. |
| `openspec doctor` | Raíz OK. |
| `openspec context` | Raíz resuelta. |
| `openspec list` / `list --specs` | Sin cambios activos ni specs. |
| `openspec validate --all` | Sin errores (nada que validar). |
| `node --version` | `v26.5.0` (disponible para la línea base de tests). |
| `php -l index.php` | Sin errores de sintaxis (verificado en Fase 1). |

## 6. Ejecución de pruebas existentes y línea base de caracterización

- **Suite existente:** **ninguna** (sin `package.json`, sin CI, sin linter). No existe comando de test del producto; la verificación actual es manual en navegador.
- **Línea base de caracterización: AÚNO EJECUTABLE.** No se ha implementado ningún test de caracterización; solo existe el inventario aprobado T1–T20 (`diagnostico-inicial.md` §6). Queda creada en la Fase 3/apply correspondiente. **No se declara una línea base ejecutable hasta que se ejecute y se registre.**
- **Convención acordada (P1):**
  - Tests: `tests/*.test.mjs` (módulos ES, importan `js/utils.js` y `js/strategies/*.js` directamente).
  - Ejecución: `node --test tests/` (runner nativo de Node, sin dependencias).
  - Fixtures: JSON estáticos en `tests/fixtures/`. Excepción: los fixtures `roundtrip-*.json` (T18) se generan localmente y están excluidos del repo por el `.gitignore` existente (`tests/fixtures/roundtrip-*.json`); el resto de fixtures (T1–T17) pueden cometerse.
  - Resultados: salida del runner (console); para el registro antes/después de cada cambio, resumen breve (regla `operations.apply` en `config.yaml`).
- **Verificación manual en navegador (T18–T19 y flujos de UI):** `php -S localhost:8000` + navegador; checklist del diagnóstico §7 (generación por dificultad, entrada/notas, undo, reinicio, Paso a Paso, Resolver Auto, export/import con combinaciones de checkboxes, victoria, errores).

## 7. Ubicación y estado de tests, fixtures y resultados

| Ubicación | Estado |
|---|---|
| `tests/` | **No existe todavía** (se creará al implementar la línea base). |
| `tests/fixtures/` | **No existe todavía**. `.gitignore` ya excluye `tests/fixtures/roundtrip-*.json` (P1: roundtrip local). |
| Resultados | Ninguno registrado; el primer registro será la línea base (Fase 3/apply). |

## 8. Limitaciones, riesgos y condiciones para la Fase 3

- **Línea base no ejecutable aún:** la Fase 3 (specs) podrá documentar el comportamiento observado del diagnóstico (H1–H17), pero las specs de comportamiento quedarán ligadas a tests aún no creados; el primer cambio OpenSpec debe incluir la creación y ejecución de la línea base (T1–T17) para fijar la referencia.
- **UI no verificada en navegador (U1):** las specs de UI se redactan a partir del código; su verificación es el checklist manual.
- **Estrategias avanzadas no validadas con patrones reales (U2/U3):** la línea base (T8–T15) debe capturar salidas observadas, no esperadas; cualquier fallo detectado se registra como defecto, no se "corrige" en la línea base.
- **Riesgo de deriva:** si se modifica `main.js` (orden de `strategies`, `applyStep`) antes de fijar la línea base, la referencia se invalida → condición: no tocar el producto hasta ejecutar y registrar la línea base.
- **R1/R2 sin mitigar (P3):** quedan documentados; cualquier cambio que los toque debe reevaluarse con aprobación humana.
- **Condición de salida de la Fase 2:** este documento existe, la configuración está verificada y no se ha modificado la funcionalidad. **Esperando aprobación humana antes de la Fase 3 (specs).**
