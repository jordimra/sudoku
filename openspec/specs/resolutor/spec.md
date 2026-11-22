# Resolutor

## Purpose

Capacidad de resolución asistida de Sudoku: el modo "Paso a Paso" aplica una estrategia lógica a la vez (24 técnicas en orden de prioridad, con limpieza de notas previa), "Resolver Auto" completa el tablero por backtracking, y "Recalcular Notas" reconstruye los candidatos desde el tablero.

## Requirements

### Requirement: Contrato de estrategia
Cada estrategia de resolución SHALL exponer una función `solve*(board, candidates)` que recibe el tablero (array de 81, 0 = hueco, fila a fila) y los candidatos (array de 81 de 1–9) y devuelve exactamente `null`, `{ index, value, reason }` o `{ type: 'NOTES_UPDATE', candidates, reason }`, sin mutar los argumentos.
**Fuente**: AGENTS.md (contrato de estrategia) + verificado en Node — diagnóstico H1, H2.
**Test**: T5, T6, T7.

#### Scenario: Estrategia sin movimiento
- **WHEN** ninguna celda cumple la condición de la estrategia
- **THEN** la función devuelve `null` y el estado no cambia

#### Scenario: Estrategia con movimiento
- **WHEN** la estrategia detecta un movimiento
- **THEN** devuelve `{ index, value, reason }` o un `NOTES_UPDATE` con el array completo de 81 candidatos

### Requirement: Paso a paso por estrategia
La función "Paso a Paso" SHALL recorrer las estrategias en el orden del array `strategies` y aplicar el movimiento de la primera que encuentre, uno por clic; si ninguna encuentra movimiento SHALL informar en consola sin modificar el estado.
**Fuente**: observado — `solveStepByStep` (`main.js:392-401`); diagnóstico H14.
**Test**: T9.

#### Scenario: Aplicación de un paso
- **WHEN** el usuario pulsa "Paso a Paso" en un tablero con un naked single
- **THEN** se coloca el número en la celda, se limpia sus notas, se registra el paso en el historial con el nombre de la estrategia y la razón

#### Scenario: Sin movimientos disponibles
- **WHEN** ninguna estrategia encuentra un movimiento
- **THEN** se registra en consola "Ninguna estrategia encontró movimientos." y el tablero no cambia

### Requirement: Orden de prioridad de estrategias
El array `strategies` SHALL ordenar las 24 técnicas de limpieza y básicas a avanzadas, con `noteCleaner` (Limpieza de Notas) primero y `forcingChains` (Forcing Chains) última.
**Fuente**: AGENTS.md (convención de orden) + observado — `main.js:39-64`; diagnóstico I2, I5.
**Test**: T9.

#### Scenario: Colocación sin limpieza inmediata de notas ajenas
- **WHEN** una estrategia coloca un número en una celda
- **THEN** las notas de las demás celdas conservan ese valor como candidato hasta la siguiente pasada de `noteCleaner` (comportamiento observado, línea base)

### Requirement: Limpieza de notas
La estrategia `noteCleaner` SHALL calcular los candidatos de las celdas vacías sin notas y eliminar de las celdas con notas únicamente las notas ya imposibles por los valores colocados, sin añadir notas nuevas a celdas que ya las tengan.
**Fuente**: observado — `noteCleaner.js`; diagnóstico H3 (inicialización "Calculados candidatos iniciales" y "Limpieza: Se borraron notas que entraban en conflicto").
**Test**: T7.

#### Scenario: Inicialización de candidatos
- **WHEN** un tablero nuevo tiene celdas vacías sin notas
- **THEN** `noteCleaner` devuelve `NOTES_UPDATE` con los candidatos calculados para cada celda vacía

#### Scenario: Limpieza sustractiva
- **WHEN** una celda tiene notas [5, 7] y un 5 se coloca en su fila
- **THEN** `noteCleaner` elimina solo la nota 5 y devuelve `NOTES_UPDATE` con el array completo

### Requirement: Recalcular notas
El botón "Recalcular Notas" SHALL reemplazar los candidatos de todas las celdas vacías por los candidatos matemáticamente válidos según el tablero actual, descartando las notas manuales, y registrar la acción en el historial.
**Fuente**: observado — `forceRecalculateNotes` (`main.js:382-390`); diagnóstico H.
**Test**: T19 (verificación manual en navegador).

#### Scenario: Recálculo con notas manuales
- **WHEN** el usuario pulsa "Recalcular Notas" con notas manuales presentes
- **THEN** todas las notas de las celdas vacías se sustituyen por los candidatos válidos del tablero actual

### Requirement: Aplicación de pasos del solver
Al aplicar un paso del solver, la aplicación SHALL colocar el valor en la celda, vaciar sus notas, marcar visualmente la celda y registrar la acción en el historial con el nombre de la estrategia y la razón.
**Fuente**: observado — `applyStep` (`main.js:403-438`); diagnóstico H15, H16.
**Test**: T5, T6 (contrato) + T19 (visual, manual).

#### Scenario: Paso con eliminación de notas
- **WHEN** una estrategia devuelve `NOTES_UPDATE`
- **THEN** la aplicación compara los 81 arrays, actualiza las celdas afectadas y registra en el historial solo las notas modificadas

### Requirement: Resolución instantánea
El botón "Resolver Auto" SHALL completar el tablero mediante backtracking sobre una copia, aplicando todos los cambios en una única entrada de historial ("Resolución Instantánea"), o mostrar la alerta "Sin solución." si el tablero no tiene solución.
**Fuente**: observado — `solveInstant` (`main.js:440-461`); diagnóstico H15.
**Test**: T16, T19 (manual).

#### Scenario: Tablero con solución
- **WHEN** el usuario pulsa "Resolver Auto" en un tablero solucionable
- **THEN** el tablero queda completo, las notas se vacían y el historial contiene una única entrada con todos los cambios

#### Scenario: Tablero sin solución
- **WHEN** el usuario pulsa "Resolver Auto" en un tablero con contradicción
- **THEN** la aplicación muestra la alerta "Sin solución." y el tablero no cambia

### Requirement: Solución válida del backtracking
El backtracking SHALL producir un tablero completo sin duplicados en ninguna fila, columna o caja (invariante de validez de la solución).
**Fuente**: observado — `solveBacktracking` (`backtracking.js:4-18`); diagnóstico H5.
**Test**: T16.

#### Scenario: Resolución de tablero vacío
- **WHEN** se resuelve un tablero completamente vacío
- **THEN** se obtiene un tablero de 81 celdas llenas en el que cada fila, columna y caja contiene los dígitos 1–9 exactamente una vez
