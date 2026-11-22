// T1–T4: utils — isValid, getAllCandidates, cellsSeeEachOther, getAllUnitsFlat
// Fuentes: diagnóstico H7 + observación directa del código.
import test from 'node:test';
import assert from 'node:assert';
import { isValid, getAllCandidates, cellsSeeEachOther, getAllUnitsFlat } from '../js/utils.js';

// Helpers
const unit = (arr) => { // normalize for comparison
    return arr.map(x => Number(x)).sort((a,b)=>a-b);
};

test('isValid: colocación válida en celda vacía', () => {
    const b = Array(81).fill(0);
    assert.strictEqual(isValid(b, 0, 5), true);
});

test('isValid: duplicado en fila', () => {
    const b = Array(81).fill(0);
    b[3] = 5;
    assert.strictEqual(isValid(b, 0, 5), false);
});

test('isValid: duplicado en columna', () => {
    const b = Array(81).fill(0);
    b[9] = 5;
    assert.strictEqual(isValid(b, 0, 5), false);
});

test('isValid: duplicado en caja', () => {
    const b = Array(81).fill(0);
    b[1] = 5;
    assert.strictEqual(isValid(b, 0, 5), false);
});

test('isValid: válido en tablero vacío', () => {
    const b = Array(81).fill(0);
    assert.strictEqual(isValid(b, 10, 5), true);   // F2 con 5, sin conflictos
    assert.strictEqual(isValid(b, 40, 5), true);   // E1 con 5, sin conflictos
});

test('isValid: inválido en posición con conflicto', () => {
    const b = Array(81).fill(0);
    b[0] = 5;                                       // A1 = 5
    assert.strictEqual(isValid(b, 5, 5), false);    // F1 (misma fila)
    assert.strictEqual(isValid(b, 9, 5), false);    // B1 (misma columna)
    assert.strictEqual(isValid(b, 1, 5), false);    // A2 (misma caja)
    assert.strictEqual(isValid(b, 30, 5), true);    // D4 (sin conflicto: otra fila, col y caja)
});

test('getAllCandidates: celdas ocupadas tienen arrays vacíos', () => {
    const b = Array(81).fill(0);
    b[0] = 1; b[1] = 2; b[2] = 3;
    const c = getAllCandidates(b);
    assert.deepStrictEqual(c[0], []);
    assert.deepStrictEqual(c[1], []);
    assert.deepStrictEqual(c[2], []);
    // celdas vacías deben tener candidatos válidos (long > 0)
    assert.ok(c[3].length > 0);
});

test('getAllCandidates: candidato excluido por fila', () => {
    const b = Array(81).fill(0);
    b[0] = 5;
    const c = getAllCandidates(b);
    // A2 (idx 1) ve el 5 en la fila → no puede tener 5
    assert.ok(!c[1].includes(5));
    assert.ok(c[1].includes(1));
});

test('cellsSeeEachOther: misma fila', () => {
    assert.strictEqual(cellsSeeEachOther(0, 8), true);   // A1 ↔ A9
    assert.strictEqual(cellsSeeEachOther(0, 3), true);   // A1 ↔ A4
});

test('cellsSeeEachOther: misma columna', () => {
    assert.strictEqual(cellsSeeEachOther(0, 9), true);   // A1 ↔ B1
    assert.strictEqual(cellsSeeEachOther(0, 63), true);  // A1 ↔ H1
});

test('cellsSeeEachOther: misma caja', () => {
    assert.strictEqual(cellsSeeEachOther(0, 1), true);   // A1 ↔ A2 (caja TL)
    assert.strictEqual(cellsSeeEachOther(0, 10), true);  // A1 ↔ B2 (caja TL)
    assert.strictEqual(cellsSeeEachOther(0, 11), true);  // A1 ↔ B3 (caja TL)
});

test('cellsSeeEachOther: NO relacionados', () => {
    // A1 (idx 0) con celdas en fila/col/caja distintas → false
    assert.strictEqual(cellsSeeEachOther(0, 26), false);   // A1 ↔ C9 (row 2, col 8, caja 2)
    assert.strictEqual(cellsSeeEachOther(0, 71), false);   // A1 ↔ G9 (row 6, col 8, caja 8)
});

test('cellsSeeEachOther: mismo índice', () => {
    assert.strictEqual(cellsSeeEachOther(5, 5), false);
});

test('getAllUnitsFlat: estructura', () => {
    const units = getAllUnitsFlat();
    assert.strictEqual(units.length, 27);       // 9 filas + 9 cols + 9 cajas
    for (const u of units) {
        assert.strictEqual(u.length, 9);
    }
});

test('getAllUnitsFlat: cada celda está exactamente en 3 unidades', () => {
    const units = getAllUnitsFlat();
    for (let i = 0; i < 81; i++) {
        let count = 0;
        for (const u of units) {
            if (u.includes(i)) count++;
        }
        assert.strictEqual(count, 3, `Celda ${i} debería estar en exactamente 3 unidades`);
    }
});
