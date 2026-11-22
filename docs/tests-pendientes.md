# Tests pendientes para baseline-caracterizacion

Estos tests no se incluyen en esta primera fase porque requieren datos o entornos especiales. Se documentan aquí para su incorporación en fases posteriores.

## Técnicas avanzadas (T8–T15)

Requieren fixtures de patrones clásicos de Sudoku (ejemplos verificados por resolución humana). Cada patrón tiene una entrada que desencadena exactamente una estrategia intermedia/avanzada.

| Test | Técnica | Fuente spec | Pendiente por |
|---|---|---|---|
| T8a | Naked Pairs | `resolutor` → nakedPairs | Fixture sintético: 4 celdas con 2 candidatos comunes = eliminar otros de unidades relacionadas |
| T8b | Hidden Pairs | `resolutor` → hiddenPairs | Idem, pero detectando pares donde solo esos 2 valores aparecen en 2 celdas |
| T8c–d | Triples / Quads | `resolutor` → triples/quads | Análogo a pairs/triples/quads |
| T10 | X-Wing / Swordfish / Jellyfish | `resolutor` → fish strategies | Patrones geométricos fila↔col con coincidencia en múltiples filas/columnas |
| T11a–c | XY-Wing / XYZ-Wing / W-Wing | `resolutor` → wings | Patrón pivote+alas con intersección |
| T12 | Skyscraper / Empty Rectangle / Sue de Coq | `resolutor` → advanced patterns | Patrones de visibilidad entre cajas/cadenas |
| T13 | Unique Rectangle T1/T2/T4 + BUG+1 | `resolutor` → UR / BUG | Configuraciones multi-valor que explotan unicidad |
| T14 | Simple Colors | `resolutor` → simpleColors | Cadenas binarias (2 colores) |
| T15 | Forcing Chains | `resolutor` → forcingChains | Cadena bivalor con contradicción en una rama |

Cada test T8–T15 debe incluir: un board de entrada fijo (array de 81), candidatos iniciales (array de 81 arrays), y assert sobre el retorno esperado (null | {index,value,reason} | NOTES_UPDATE). Las estrategias aún no verificadas individualmente (U2/U3) requieren confirmación manual; cualquier fallo se registra como defecto, no como expectativa corregida.

## Roundtrip export/import (T18)

Requiere navegador y `php -S localhost:8000`. No automatizable en Node. El proceso es:

1. Abrir `http://localhost:8000/` en navegador
2. Generar partida (dificultad configurable)
3. Colocar algunos valores manualmente
4. Añadir algunas notas
5. Pulsar Paso a Paso una o dos veces
6. Guardar (Export JSON) con todas las opciones activadas
7. Reiniciar o recargar la página
8. Cargar el archivo JSON guardado
9. Verificar visualmente que el tablero, notas e historial se restauraron idénticamente
10. Repetir con combinaciones de checkboxes desactivados (valores OFF, notas OFF, historial OFF)
11. Probar importación de fichero corrupto/inexistente → alerta de error

Se registran resultados manuales en `tasks.md` con checkbox `[x] T18: ...`.

## Checklist UI manual (T19)

Mismo entorno (navegador + php -S). Pasos:

1. Nueva partida por cada dificultad (8 niveles): verificar generación correcta + pistas marcadas
2. Entrada manual (teclado físico): pulsar 1-9 → valor aparece; pulsar Backspace/Delete → se borra
3. Modo Notas ON/OFF: toggles correctamente; notas alternadas ascendentes
4. Deshacer: botón + Ctrl+Cmz → estado restaurado
5. Reinicio: pide confirmación → limpia todo (tablero = inicial, sin notas/historial)
6. Error en tiempo real: colocar duplicado en fila/col/caja → celda roja
7. Resaltado: al entrar/desde número existente → celdas iguales resaltadas
8. Victoria: completar sin errores → alert + botones solver disabled
9. Historial visible: nuevas entradas aparecen al final
10. Export/Import con variantes de checkboxes (ya cubierto parcialmente en T18)
11. Resolución paso a paso: cada clic aplica una estrategia + registra en historial
12. Resolver Auto: tabla completa en un paso; si imposible → "Sin solución."

Cada punto se marca `[x] OK` o `[!] falla: ...` tras la ejecución.
