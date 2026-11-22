// T5–T7: nakedSingle, hiddenSingle, noteCleaner
// Fuentes: diagnóstico H2, H3, H4 (observación directa de Fase 1).
import test from 'node:test';
import assert from 'node:assert';
import { solveNakedSingle } from '../../js/strategies/nakedSingle.js';
import { solveHiddenSingle } from '../../js/strategies/hiddenSingle.js';
import { solveNoteCleaner } from '../../js/strategies/noteCleaner.js';
import { getAllCandidates } from '../../js/utils.js';

test('nakedSingle: hueco único en fila (A9)', () => {
    // Fila A: [1,2,3,4,5,6,7,8,0] → el 9 es el único candidato válido
    const b = Array(81).fill(0);
    [1,2,3,4,5,6,7,8,0].forEach((v,i) => b[i]=v);
    const c = getAllCandidates(b);
    const r = solveNakedSingle(b, c);
    assert.ok(r !== null, 'debería encontrar un naked single');
    assert.strictEqual(r.index, 8);
    assert.strictEqual(r.value, 9);
    assert.ok(r.reason.includes('Naked Single'), 'razón debe nombrar la estrategia');
});

test('nakedSingle: sin candidatos únicos', () => {
    const b = Array(81).fill(0);
    const c = getAllCandidates(b);
    assert.strictEqual(solveNakedSingle(b, c), null);
});

test('hiddenSingle: columna con 8 pistas y hueco en fila inferior', () => {
    // Columna 9 (col idx 8): celdas (0,8)=1, (1,8)=2, ..., (7,8)=8, (8,8)=hueco
    // Solo el 9 puede ir en la celda vacía
    const b = Array(81).fill(0);
    for (let r = 0; r < 8; r++) b[r*9 + 8] = r+1;
    const c = getAllCandidates(b);
    const r = solveHiddenSingle(b, c);
    assert.ok(r !== null, 'debería encontrar un hidden single');
    assert.strictEqual(r.index, 80);
    assert.strictEqual(r.value, 9);
    assert.ok(r.reason.includes('Hidden Single'), 'razón debe nombrar la estrategia');
});

test('noteCleaner: inicialización de candidatos en celdas vacías sin notas', () => {
    // Tablero vacío excepto board[0]=5
    const b = Array(81).fill(0);
    b[0] = 5;
    const emptyCands = Array(81).fill().map(() => []);
    const r = solveNoteCleaner(b, emptyCands);
    assert.ok(r !== null, 'noteCleaner debería devolver resultados');
    assert.strictEqual(r.type, 'NOTES_UPDATE');
    // Celda 1 (A2) no contiene 5 (conflicto de fila) → longitud debe ser 8
    assert.strictEqual(r.candidates[1].length, 8);
    assert.ok(!r.candidates[1].includes(5), 'la nota 5 se excluye por conflicto en fila');
    // A9 (idx 8) también excluye 5
    assert.ok(!r.candidates[8].includes(5));
});

test('noteCleaner: limpieza sustractiva elimina notas inválidas pero conserva válidas', () => {
    const b = Array(81).fill(0);
    b[0] = 5; // Fila A tiene 5
    const userNotes = Array(81).fill().map(() => []);
    userNotes[1] = [5, 7]; // A2: notas manuales del usuario
    const r = solveNoteCleaner(b, userNotes);
    assert.ok(r !== null);
    assert.strictEqual(r.type, 'NOTES_UPDATE');
    assert.ok(!r.candidates[1].includes(5), 'nota 5 eliminada (conflicto fila)');
    assert.ok(r.candidates[1].includes(7), 'nota 7 conservada (sin conflicto)');
});

test('noteCleaner: sin cambios detectados devuelve null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => []);
    // Sin notas y sin colocaciones → ¿inicializa? Sí, porque todas están vacías.
    // Para forzar null, necesitamos que ya existan notas correctas que no cambien.
    const realCands = getAllCandidates(b);
    const r = solveNoteCleaner(b, realCands);
    // Al estar todo limpio y correctamente inicializado, debería retornar null.
    // Pero noteCleaner INICIALIZA celdas sin notas, así que si ya fueron inicializadas antes...
    // En este caso todas las celdas vacías tienen candidatos correctos, así que ninguna es "vacía" → null.
    assert.strictEqual(r, null);
});
