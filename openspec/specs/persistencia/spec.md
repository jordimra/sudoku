# Persistencia

## Purpose

Capacidad de guardar y cargar partidas de Sudoku en formato JSON: exporta tablero, notas e historial con selección de contenido por el usuario, e importa partidas externas restaurando el estado de juego.

## Requirements

### Requirement: Exportación de partida
El botón "Guardar" SHALL descargar un fichero JSON con los campos `date` (fecha ISO), `board`, `initialBoard`, `candidates` e `history`, con nombre `sudoku_YYYY-MM-DD.json`.
**Fuente**: observado — `exportGame` (`main.js:463-491`); diagnóstico H9. README ("Guardar/Cargar ... en formato .json").
**Test**: T18.

#### Scenario: Guardar partida
- **WHEN** el usuario pulsa "Guardar"
- **THEN** se descarga un fichero `sudoku_<fecha>.json` con el estado actual de la partida

### Requirement: Opciones de contenido en la exportación
La aplicación SHALL permitir elegir mediante casillas (activadas por defecto) si la exportación incluye los valores del jugador (en su defecto, el tablero inicial), las notas y el historial; sin valores, el nombre del fichero SHALL llevar el sufijo `_clean`.
**Fuente**: observado — `index.php` (checkboxes `checked`) y `exportGame` (`main.js:464-486`); diagnóstico H9.
**Test**: T18.

#### Scenario: Exportación sin valores
- **WHEN** el usuario desmarca "Valores" y pulsa "Guardar"
- **THEN** el campo `board` del JSON contiene el tablero inicial y el fichero se llama `sudoku_<fecha>_clean.json`

#### Scenario: Exportación sin notas ni historial
- **WHEN** el usuario desmarca "Notas" e "Historial"
- **THEN** el JSON contiene `candidates` vacío (81 arrays vacíos) e `history` vacío

### Requirement: Importación de partida
El botón "Cargar" SHALL leer un fichero `.json` y restaurar `initialBoard`, `board`, `candidates` e `history` según las casillas de contenido, redibujar el tablero, revalidar errores y evaluar el estado de victoria.
**Fuente**: observado — `handleFileUpload` (`main.js:493-535`); diagnóstico H10. README ("Cargar").
**Test**: T18.

#### Scenario: Carga de partida válida
- **WHEN** el usuario carga un fichero exportado previamente
- **THEN** el tablero, las notas, el historial y el estado se restauran y se muestra la alerta "Partida cargada correctamente."

### Requirement: Validación mínima de importación
La importación SHALL rechazar ficheros que no contengan los campos `board`, `initialBoard` o `candidates` (o JSON inválido), mostrando una alerta de error sin modificar el estado actual.
**Fuente**: observado — `main.js:505`; diagnóstico H10. Contraste con README ("Chequeo de integridad al cargar partidas externas"): la implementación actual valida solo la presencia de los tres campos, no longitudes ni rangos (contradicción C3 del informe; decisión P3: mantener el comportamiento actual).
**Test**: T18.

#### Scenario: Fichero sin campo obligatorio
- **WHEN** el usuario carga un JSON sin el campo `board`
- **THEN** la aplicación muestra la alerta "Error: Formato incorrecto" y el estado de juego no cambia

#### Scenario: JSON malformado
- **WHEN** el usuario carga un fichero que no es JSON válido
- **THEN** la aplicación muestra una alerta de error con el mensaje del fallo de parseo

> **Línea base observada (P3):** un fichero con longitudes ≠ 81, valores fuera de 1–9 o candidatos inválidos se acepta en la implementación actual y puede romper el estado posterior (riesgo R2). El test T18 documenta este comportamiento como está; no es comportamiento deseado.

### Requirement: Historial en la importación
La importación SHALL restaurar el historial incluido en el fichero cuando la casilla "Historial" esté activada; en caso contrario SHALL dejar el historial vacío.
**Fuente**: observado — `main.js:514-515`; diagnóstico H10.
**Test**: T18.

#### Scenario: Carga con historial
- **WHEN** el usuario carga un fichero con `history` no vacío y "Historial" activada
- **THEN** el panel de historial muestra las acciones del fichero

### Requirement: Estado de victoria tras la importación
La importación SHALL borrar el estado de victoria previo y reactivar los botones de solver antes de reevaluar la victoria sobre el tablero cargado.
**Fuente**: observado — `main.js:520-525`; diagnóstico H10.
**Test**: T18.

#### Scenario: Carga de tablero completo y válido
- **WHEN** el usuario carga un tablero completo sin errores con la casilla "Valores" activada
- **THEN** se reevalúa la victoria y, al cumplirse, el tablero se marca como ganado y los botones de solver se deshabilitan
