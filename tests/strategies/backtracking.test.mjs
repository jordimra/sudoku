// T16–T17: backtracking + hasUniqueSolution
// Fuentes: diagnóstico H5 (observación directa de Fase 1).
import test from 'node:test';
import assert from 'node:assert';
import { solveBacktracking, hasUniqueSolution } from '../../js/strategies/backtracking.js';

// Tablero válido completo (caso base): todas las celdas ya llenas
const FULL_BOARD = [
    5,3,4,6,7,8,9,1,2,
    6,7,2,1,9,5,3,4,8,
    1,9,8,3,4,2,5,6,7,
    8,5,9,7,6,1,4,2,3,
    4,2,6,8,5,3,7,9,1,
    7,1,3,9,2,4,8,5,6,
    9,6,1,5,3,7,2,8,4,
    2,8,7,4,1,9,6,3,5,
    3,4,5,2,8,6,1,7,9
];

test('backtracking: tablero ya completo retorna true sin buscar', () => {
    const b = [...FULL_BOARD];
    // No hay huecos → la función debería devolver true inmediatamente
    assert.strictEqual(solveBacktracking(b), true);
});

test('backtracking: soluciona 2 huecos (invariante verificada)', () => {
    const b = [...FULL_BOARD];
    // Eliminar dos valores conocidos: A1 (=5) y B2 (=7)
    b[0] = 0;   // A1 era 5
    b[9] = 0;   // B2 era 7
    assert.strictEqual(solveBacktracking(b), true);
    // Verificar que las celdas previamente vacías ahora tienen valores válidos 1-9
    assert.ok(b[0] >= 1 && b[0] <= 9, 'A1 debe tener un valor válido');
    assert.ok(b[9] >= 1 && b[9] <= 9, 'B2 debe tener un valor válido');
    // Invariante global: cada fila válida
    for (let r = 0; r < 9; r++) {
        const rowVals = [];
        for (let c = 0; c < 9; c++) {
            const v = b[r*9+c];
            assert.ok(v >= 1 && v <= 9, `Fila ${r}, col ${c}: valor inválido ${v}`);
            rowVals.push(v);
        }
        rowVals.sort((a,b)=>a-b);
        for (let n = 1; n <= 9; n++) {
            assert.strictEqual(rowVals[n-1], n, `Fila ${r} necesita el número ${n}`);
        }
    }
});

test('hasUniqueSolution: tablero vacío tiene múltiples soluciones', () => {
    assert.strictEqual(hasUniqueSolution(Array(81).fill(0)), false);
});
