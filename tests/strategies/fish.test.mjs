// T10: X-Wing, Swordfish — Fish patterns
import test from 'node:test';
import assert from 'node:assert';
import { solveXWing } from '../../js/strategies/xWing.js';
import { solveSwordfish } from '../../js/strategies/swordfish.js';
import { solveJellyfish } from '../../js/strategies/jellyfish.js';
import { solveFinnedFish } from '../../js/strategies/finnedFish.js';

// --- X-Wing ---
test('xWing: detecta patrón en filas → elimina candidatos de columnas', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => []);
    
    // Para cada celda vacía, rellenar con candidatos válidos
    for (let i = 0; i < 81; i++) {
        if (b[i] === 0) {
            for (let n = 1; n <= 9; n++) c[i].push(n);
        }
    }
    
    // Construir X-Wing para valor 5 en FILAS 0 y 4, COLUMNAS 2 y 5
    // Solo las celdas del par deben contener 5; todas las demás NO deben tener 5
    // Ajustar celdas que no son parte del par para QUITAR el candidato 5
    function removeNum(cellIdx, num) {
        c[cellIdx] = c[cellIdx].filter(v => v !== num);
    }
    
    // X-WING: Fila 0 con 5 en cols 2 y 5 → índices 2 y 5
    c[2] = [5];   // R0,C2
    c[5] = [5];   // R0,C5
    
    // Fila 4 con 5 en cols 2 y 5 → índices 38 y 41
    c[38] = [5];  // R4,C2
    c[41] = [5];  // R4,C5
    
    // Eliminar 5 de TODAS las demás celdas de la fila 0
    for (let ci = 0; ci < 9; ci++) {
        const idx = ci;
        if ([2, 5].includes(idx)) continue;
        removeNum(idx, 5);
    }
    // Eliminar 5 de todas las demás celdas de la fila 4
    for (let ci = 0; ci < 9; ci++) {
        const idx = 36 + ci; // row 4 starts at index 36
        if ([38, 41].includes(idx)) continue;
        removeNum(idx, 5);
    }
    // Eliminar 5 de todas las demás celdas de las columnas 2 y 5
    for (let ri = 0; ri < 9; ri++) {
        const idxR0 = ri * 9 + 2; // col 2
        const idxR1 = ri * 9 + 5; // col 5
        if ([2, 5, 38, 41].includes(idxR0)) continue;
        if ([2, 5, 38, 41].includes(idxR1)) continue;
        removeNum(idxR0, 5);
        removeNum(idxR1, 5);
    }
    
    // Ahora verificar: las celdas afectadas deben perder 5
    // Por ejemplo, la celda en row 1, col 2 (idx 11) comparte columna 2 con el X-Wing
    c[11] = [5, 1, 2, 3]; // antes: tiene 5 → después debería no tenerlo
    
    const r = solveXWing(b, c);
    assert.ok(r !== null, 'debería detectar X-Wing');
    assert.strictEqual(r.type, 'NOTES_UPDATE');
    // Verificar eliminación en columna
    assert.ok(!r.candidates[11].includes(5),
        'celda 11 (row 1, col 2) debe perder 5 por compartir columna con X-Wing');
});

test('xWing: sin patrón válido → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(solveXWing(b, c), null);
});

// --- Swordfish ---
test('swordfish: sin patrón simple → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(solveSwordfish(b, c), null);
});

// --- Jellyfish ---
test('jellyfish: sin patrón → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(solveJellyfish(b, c), null);
});

// --- Finned Fish ---
test('finnedFish: sin patrón válido → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(solveFinnedFish(b, c), null);
});
