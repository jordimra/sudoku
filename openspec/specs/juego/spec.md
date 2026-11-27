# Juego

## Purpose

Capacidad de juego de Sudoku: selección de celdas, entrada manual de valores y notas (teclado físico, numpad y modo notas), deshacer, reinicio, detección de errores en tiempo real, resaltado de números relacionados y detección de victoria.

## Requirements

### Requirement: Selección de celdas
La aplicación SHALL permitir seleccionar una celda del tablero mediante clic, mostrando un efecto visual de selección; al seleccionar una celda con valor se resaltan los números iguales.
**Fuente**: README ("Entrada Flexible", "Ayudas Visuales") + observado — `selectCell` (`main.js:263-274`); diagnóstico H13.
**Test**: T19 (verificación manual en navegador).

#### Scenario: Selección de celda con valor
- **WHEN** el usuario hace clic en una celda que contiene un número
- **THEN** la celda queda resaltada como seleccionada y todas las celdas con el mismo número (y notas que lo contengan) se resaltan

### Requirement: Entrada de valores
Con una celda seleccionada y el modo notas desactivado, la aplicación SHALL sustituir el valor de la celda al pulsar un dígito 1–9 (teclado físico o numpad) y borrarla al pulsar Backspace, Delete o el botón 🗑️.
**Fuente**: README ("Entrada Flexible") + observado — `inputNumber` (`main.js:126-176`); diagnóstico H13.
**Test**: T19 (verificación manual en navegador).

#### Scenario: Colocación de un número
- **WHEN** el usuario selecciona una celda vacía y pulsa 7
- **THEN** la celda muestra 7, sus notas se vacían, la acción queda registrada en el historial y se recalculan los errores del tablero

#### Scenario: Borrado de un número
- **WHEN** el usuario selecciona una celda con valor y pulsa Backspace
- **THEN** la celda queda vacía y la acción queda registrada en el historial

### Requirement: Modo de notas
Con el modo notas activado, la aplicación SHALL alternar (añadir/eliminar) la nota del dígito pulsado en la celda seleccionada, manteniendo las notas ordenadas ascendente; el botón de borrar SHALL vaciar todas las notas de la celda.
**Fuente**: README ("Modo Notas") + observado — `main.js:144-154`; diagnóstico H13.
**Test**: T19 (verificación manual en navegador).

#### Scenario: Alterna de notas
- **WHEN** el usuario pulsa 3 y luego 1 en modo notas
- **THEN** la celda muestra las notas 1 y 3 en orden ascendente
- **WHEN** el usuario vuelve a pulsar 3
- **THEN** la nota 3 se elimina y queda solo la 1

### Requirement: Deshacer
La aplicación SHALL permitir deshacer la última acción (manual, notas, paso de solver, recálculo) mediante el botón "Deshacer Último Paso" o Ctrl/Cmd+Z, restaurando tablero, notas, historial y estado de victoria.
**Fuente**: README ("Sistema robusto de Deshacer") + observado — `undoLastStep` (`main.js:283-304`); diagnóstico H11.
**Test**: T19 (verificación manual en navegador).

#### Scenario: Deshacer una colocación manual
- **WHEN** el usuario coloca 5 en una celda y pulsa Deshacer
- **THEN** la celda recupera su valor y notas anteriores y la entrada del historial se elimina

#### Scenario: Deshacer tras victoria
- **WHEN** el usuario deshace un paso tras haber ganado
- **THEN** el estado de victoria se revierte y los botones de solver se reactivan

### Requirement: Reinicio de la partida
La aplicación SHALL, al pulsar "Reiniciar" y confirmar, restaurar el tablero al estado inicial (solo pistas), vaciar notas e historial y reactivar los botones de solver.
**Fuente**: observado — `resetGame` (`main.js:98-122`); diagnóstico H11 (estado) + README ("Reiniciar tablero").
**Test**: T19 (verificación manual en navegador).

#### Scenario: Reinicio con progreso
- **WHEN** el usuario reinicia un tablero con colocaciones y notas
- **THEN** el tablero queda igual al inicial, las notas desaparecen y el historial contiene solo la entrada "Tablero Reiniciado"

### Requirement: Detección de errores en tiempo real
La aplicación SHALL marcar como error (rojo) las celdas cuyo valor se duplica en su fila, columna o caja, actualizando la marca tras cada colocación manual o carga de partida.
**Fuente**: README ("Detección de errores en tiempo real (Rojo intenso)") + observado — `updateBoardValidation` (`main.js:178-216`); diagnóstico H12.
**Test**: T19 (verificación manual en navegador).

#### Scenario: Duplicado en fila
- **WHEN** el usuario coloca un 5 en una fila que ya contiene un 5
- **THEN** ambas celdas se marcan como error

### Requirement: Resaltado de números iguales
La aplicación SHALL resaltar todas las celdas con el mismo valor que el pulsado o seleccionado, incluidas las notas que contengan ese valor.
**Fuente**: README ("Resaltado de números iguales y celdas relacionadas") + observado — `highlightSameNumbers` (`main.js:242-255`); diagnóstico H13.
**Test**: T19 (verificación manual en navegador).

#### Scenario: Resaltado tras pulsar un dígito
- **WHEN** el usuario pulsa 4 con una celda seleccionada
- **THEN** todas las celdas que contienen 4 y las notas que incluyen 4 se resaltan

### Requirement: Victoria
La aplicación SHALL declarar la partida ganada únicamente cuando el tablero esté completo (sin huecos) y sin celdas marcadas como error, marcando el tablero como ganado y deshabilitando los botones de solver; el usuario SHALL poder seguir jugando con Deshacer. La alerta de felicitación SHALL mostrarse únicamente cuando la partida se completa manualmente por el usuario; el completado por solver (Paso a Paso o Resolver Auto) SHALL declarar la victoria en silencio (sin alerta).
**Fuente**: observado — `checkWinCondition` (`main.js:226-240`); diagnóstico H12. (Requisito de referencia: no está explícito en README; capturado como línea base.) Matizado por O-1 de `baseline-caracterizacion` (T18/T19 Playwright, 2026-11-27).
**Test**: T19 (verificación en navegador, Playwright).

#### Scenario: Completado correcto
- **WHEN** el usuario completa la última celda sin errores
- **THEN** la aplicación muestra la alerta de felicitación, marca el tablero como ganado y deshabilita "Recalcular Notas", "Paso a Paso" y "Resolver Auto"

#### Scenario: Completado con errores
- **WHEN** el tablero queda completo pero contiene duplicados
- **THEN** la aplicación no declara la victoria

#### Scenario: Completado por solver
- **WHEN** el tablero se completa mediante el solver (Paso a Paso o Resolver Auto) sin errores
- **THEN** la aplicación marca el tablero como ganado y deshabilita los botones de solver sin mostrar la alerta de felicitación

### Requirement: Historial de acciones visible
La aplicación SHALL mostrar en un panel de historial todas las acciones (manual, notas, solver, algorítmicas) con su tipo y descripción, añadiendo las nuevas al final y mostrando "Historial vacío" cuando no hay acciones.
**Fuente**: observado — `recordAction`/`renderHistory` (`main.js:561-588`); diagnóstico H11, H17.
**Test**: T19 (verificación manual en navegador).

#### Scenario: Vaciado de historial
- **WHEN** se genera una partida nueva
- **THEN** el panel muestra "Historial vacío" hasta que ocurre la primera acción
