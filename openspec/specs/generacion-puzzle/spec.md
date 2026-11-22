# Generación de puzzles

## Purpose

Capacidad de crear partidas nuevas de Sudoku 9×9: genera un tablero completo determinista por azar, lo reduce excavando pistas según la dificultad elegida y garantiza que el puzzle resultante conserve una única solución.

## Requirements

### Requirement: Generación de partida nueva
La aplicación SHALL generar un tablero 9×9 nuevo al iniciar y al pulsar "Nuevo Juego", completando un tablero con la primera fila aleatoria mediante backtracking antes de excavar pistas.
**Fuente**: observado — `generateSudoku` (`main.js:329-380`), diagnóstico H8.
**Test**: T20.

#### Scenario: Inicio de la aplicación
- **WHEN** la aplicación se carga (DOMContentLoaded)
- **THEN** se genera un tablero con pistas marcadas como iniciales
- **AND** el historial registra una entrada tipo "Nuevo Juego" con el nombre de la dificultad y el número de huecos

### Requirement: Dificultad por número de huecos a excavar
El selector de dificultad SHALL representar el número de huecos a excavar (25 a 64) en 8 niveles, con "Moderado" (40) por defecto.
**Fuente**: AGENTS.md (convención `holesToDig` 25–64) + `index.php` (opciones 25–64, `selected` en 40); diagnóstico H8.
**Test**: T20.

#### Scenario: Elección de nivel
- **WHEN** el usuario selecciona "Ultra extremo" y pulsa "Nuevo Juego"
- **THEN** el generador intenta excavar hasta 64 huecos respetando la unicidad

### Requirement: Preservación de la unicidad al excavar
La excavación de pistas SHALL conservar únicamente las celdas cuyo vaciado mantiene una única solución del tablero (verificación por backtracking contador).
**Fuente**: observado — `hasUniqueSolution` (`backtracking.js:21`), `main.js:361`; diagnóstico H5, H8.
**Test**: T17, T20.

#### Scenario: Excavación que rompe la unicidad
- **WHEN** vaciar una celda produce más de una solución
- **THEN** la celda recupera su valor y no cuenta como hueco excavado

### Requirement: Número de huecos final limitado por la unicidad
El número de huecos del tablero final SHALL ser menor o igual al solicitado; puede ser inferior cuando la unicidad impide excavar más.
**Fuente**: observado — diagnóstico H8 (medición: 59 huecos reales al solicitar 64).
**Test**: T20.

#### Scenario: Dificultad máxima no siempre cumplida
- **WHEN** se solicita excavar 64 huecos y la unicidad solo permite 59
- **THEN** el tablero queda con 59 huecos y el historial reporta el número real de huecos

### Requirement: Pistas inmutables
Las celdas generadas como pistas (tablero inicial) SHALL ser no editables: la entrada manual sobre ellas se descarta sin modificar el tablero.
**Fuente**: observado — `main.js:130-133`; diagnóstico H13.

#### Scenario: Intento de editar una pista
- **WHEN** el usuario selecciona una celda inicial y pulsa un número
- **THEN** el tablero no cambia y la aplicación resalta los números iguales en su lugar

### Requirement: Estado limpio entre partidas
Al generar una partida nueva, la aplicación SHALL reiniciar tablero, notas, historial y estado de victoria.
**Fuente**: observado — `main.js:330-345`; diagnóstico H8.
**Test**: T19 (verificación manual en navegador).

#### Scenario: Nueva partida tras una victoria
- **WHEN** el usuario pulsa "Nuevo Juego" con una partida anterior ganada
- **THEN** el tablero se limpia, los botones de solver se reactivan y la alerta/estado de victoria desaparece
