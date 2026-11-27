# defectos-baseline-d1-d2

## Estado: **Completado y archivado** (2026-11-27)

Corrigió dos defectos que violaban el spec `juego`:
- **D-1**: `updateBoardValidation` fallaba al detectar duplicados donde la primera ocurrencia es A1 (`seen[val]=0` falsy). Fijado con `if (seen[val] !== undefined)`.
- **D-2**: `solveInstant` podía declarar victoria sobre tableros inválidos. Fijado con pre-validación `isBoardConsistent()` + post-validación `updateBoardValidation()`.

Incluye delta spec para O-1: alerta "¡FELICIDADES!" solo en completado manual.
