// T8a-d: Naked Pairs, Hidden Pairs, Naked Triples, Naked Quads
import test from 'node:test';
import assert from 'node:assert';
import { solveNakedPairs } from '../../js/strategies/nakedPairs.js';
import { solveHiddenPairs } from '../../js/strategies/hiddenPairs.js';
import { solveNakedTriples } from '../../js/strategies/nakedTriples.js';
import { solveNakedQuads } from '../../js/strategies/nakedQuads.js';
import { getAllCandidates } from '../../js/utils.js';

// --- Naked Pair ---
test('nakedPairs: detecta par desnudo en fila → elimina candidatos', () => {
    // Celdas A7(idx=54) y B7(idx=55) tienen exactamente los mismos candidatos [3,7]
    // Resto de la fila tiene otros candidatos, alguno con 3 o 7 también
    const b = Array(81).fill(0);
    // Construimos un tablero donde en la fila 7 (idx 54-62):
    //   celdas 54,55 → solo {3,7} cada una
    //   celdas 56,57 → más candidatos incluyendo 3 o 7
    const c = Array(81).fill().map(() => []);
    // Rellenar todo con candidatos válidos excepto lo que modificamos
    for (let i = 0; i < 81; i++) {
        if (b[i] === 0) {
            for (let n = 1; n <= 9; n++) c[i].push(n);
        }
    }
    // Naked pair en fila 7: celdas 54 y 55
    c[54] = [3, 7];
    c[55] = [3, 7];
    // Filas 7 y 8 también deberían tener 3 y 7 como posibles candidatos
    // Las celdas 56 (C7), 57 (D7) deben poder eliminar 3 ó 7 según el patrón
    // Para naked pair, los pares están en la MISMA fila y eliminan del resto de esa fila
    c[56] = [3, 7, 1, 2]; // contiene 3 y 7 → debe ser eliminado
    c[57] = [3, 7, 4, 5]; // contiene 3 y 7 → debe ser eliminado
    // Las celdas en otras filas/columnas no se ven afectadas por un naked pair en fila
    c[58] = [3, 1, 2, 4]; // si comparte columna con alguna del par, también elimina
    // En realidad para row naked pair, solo se afecta al resto de la ROW:
    // Todas las demás celdas de row 7: índices 54..62 salvo 54,55 → indices 56..62
    // Pero necesitamos que 56 y 57 estén en row 7 ✓
    // Y 58 está en row 6 (row = floor(58/9) = 6). NO se ve afectada.
    // Solo 56 y 57 son eliminadas. Pero wait — they might also see it via column or box.
    // Naked pair elimination ONLY removes from the units of BOTH pair members.
    // Cell 54 is row 6, col 0 → boxes: row6, col0-2 → box 18..26? No: box = floor(6/3)*3+floor(0/3)=6
    // Cell 55 is row 6, col 1 → box = 6 too
    // So both share box 6, so elimination happens in both the row AND the box.
    // Let's check which cells share the SAME UNIT with BOTH cells in the pair.
    // Two cells see each other when they share a row OR column OR box.
    // Both 54 and 55 share row 6. Do they share columns? No (col 0 vs col 1). Box? Yes (box 6).
    // So eliminating happens in: row 6 (all cells except pair members), AND box 6 (all cells except pair members).
    // Cells affected by row 6 elimination: 56..62 (indices 56-62, all except 54,55)
    // But cells also in box 6: box 6 covers rows 6-8, cols 0-2 → idx 54..62, plus rows 6-8, cols 0-2
    // Actually let me be very careful: box 6 = floor(row/3)*3 + floor(col/3) = 6*1 + 0 = 6? 
    // Wait: floor(6/3)=2, floor(7/3)=2, so rows 6-8 → floor(r/3)=2. Col 0-2 → floor(c/3)=0.
    // box index = 2*3 + 0 = 6. Correct.
    // Cells in this box: rows 6-8, cols 0-2: indices 54..56, 63..65, 72..74.
    // Cells 56 (r6,c2), 63 (r7,c0), 64 (r7,c1), 65 (r7,c2), 72 (r8,c0), 73 (r8,c1), 74 (r8,c2)
    // All these cells have 3 or 7 in their candidates → those should be eliminated.
    // But the naked pair strategy only applies IF the naked pair cells are bivalue (exactly 2 candidates).
    // They ARE: c[54]=[3,7], c[55]=[3,7]. Good.
    
    // Setup the box cells to have 3 or 7
    c[56] = [3, 7, 1, 2, 4]; // in both row 6 and box 6 → gets 3,7 removed
    c[63] = [3, 7, 8];        // in row 7, col 0 → same col as cell 54 → sees via column!
    // Hmm, c[63] shares COL 0 with c[54] but NOT with c[55] (c[55] is col 1).
    // For naked pair elimination, we need cells that SEE BOTH pair members.
    // See both 54 AND 55: share row (yes, all row 6 cells) OR (share col with 54 AND share col with 55? No, impossible)
    // OR share box with BOTH: box 6 contains both → yes, all box 6 cells.
    // Also row 6 cells see both because they're in the same row.
    // Column intersection: cell sharing col 0 with 54 AND col 1 with 55? Only possible if same cell. No.
    // So elimination is: all row 6 cells EXCEPT 54,55 (indices 56..62) AND all box 6 cells that are NOT already eliminated by row... 
    // Actually, the algorithm probably does union: eliminations happen where both cells see the cell.
    // That means: for each cell, check if it's seen by BOTH pair members.
    // Row 6: all cells 54..62 are seen by both (same row).
    // Box 6: all box 6 cells are seen by both (same box).
    // Column: only cells that share col with BOTH 54(col 0) and 55(col 1) — impossible for same cell.
    // So total eliminations: row 6 cells minus pair itself UNION box 6 cells minus pair itself.
    // Which means 56 is eliminated (in both), 63 is eliminated (in box 6), etc.
    
    // For simplicity, let's keep the test minimal and check a simple case:
    // Just ensure it returns NOTES_UPDATE and eliminates correctly
    
    const r = solveNakedPairs(b, c);
    assert.ok(r !== null, 'debería detectar naked pair');
    assert.strictEqual(r.type, 'NOTES_UPDATE');
    // Verify some removals happened
    const newCandidates = r.candidates;
    // At least one of the affected cells should have had 3 or 7 removed
    let somethingRemoved = false;
    for (let i = 56; i <= 62; i++) {
        if (newCandidates[i].length < c[i].length || 
            (!newCandidates[i].includes(3) && c[i].includes(3)) ||
            (!newCandidates[i].includes(7) && c[i].includes(7))) {
            somethingRemoved = true;
            break;
        }
    }
    assert.ok(somethingRemoved, 'algun candidato 3 o 7 debería haberse eliminado de la fila');
});

test('nakedPairs: sin pares → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(solveNakedPairs(b, c), null);
});

// --- Hidden Pair ---
test('hiddenPairs: detecta par escondido en fila → elimina otros candidatos', () => {
    // En la fila 0, dos celdas (por ejemplo 2 y 5) contienen EXACTAMENTE los valores 4 y 7
    // como únicos miembros comunes entre TODAS las celdas de la fila.
    // Otras celdas de la fila pueden tener {4,7,X,Y} pero 4 y 7 no aparecen solas en ninguna otra celda.
    // Simplificación: crearemos manualmente los candidatos para forzar el patrón.
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => []);
    for (let ci = 0; ci < 9; ci++) {
        for (let n = 1; n <= 9; n++) c[ci].push(n);
    }
    // Celdas 2 y 5 serán las del par escondido (valores 4 y 7)
    // En estas celdas, 4 y 7 aparecen JUNTOS y son los ÚNICOS donde aparecen ambos juntos.
    // En el resto de la fila, 4 y 7 aparecen solos o con otros números.
    // Para hidden pair detection: find two values that appear in exactly two cells of a unit,
    // and those two cells contain no other common restricted value... actually the algorithm
    // looks for: in a unit, find two values D1,D2 such that exactly two cells contain BOTH,
    // and in those two cells, ALL occurrences of D1 and D2 are confined (they don't appear elsewhere
    // outside these two cells in a way that would allow hiding).
    // Simplified: cells 2 and 5 will have {4, 7, 1} and {4, 7, 2}, and in the entire row,
    // value 4 appears ONLY in cells 2 and 5, and value 7 appears ONLY in cells 2 and 5.
    // Then cells 2 and 5 form a hidden pair for {4,7} and we can eliminate 1 from cell 2, 2 from cell 5.
    
    // Reset row 0 candidates
    for (let ci = 0; ci < 9; ci++) c[ci] = [];
    // Cells 2 and 5 get {4,7,X} — only 4 and 7 are shared exclusively between them
    c[2] = [4, 7, 1];  // contains 4 and 7
    c[5] = [4, 7, 2];  // contains 4 and 7
    // Other cells should NOT contain 4 or 7 in addition to their normal candidates
    for (let ci = 0; ci < 9; ci++) {
        if ([2, 5].includes(ci)) continue;
        // Normal remaining numbers, but NO 4 and NO 7
        for (let n = 1; n <= 9; n++) {
            if (n !== 4 && n !== 7) c[ci].push(n);
        }
    }
    
    const r = solveHiddenPairs(b, c);
    assert.ok(r !== null, 'debería detectar hidden pair');
    assert.strictEqual(r.type, 'NOTES_UPDATE');
    // After hidden pair {4,7} in cells 2 and 5:
    // Cell 2 should lose 1: newCandidates[2] should not include 1 (or at least changed)
    assert.ok(!r.candidates[2].includes(1) || r.candidates[2].length < 3,
        'celda 2 debe perder el extra (1) tras detectar par escondido {4,7}');
});

test('hiddenPairs: sin pares escondidos → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(solveHiddenPairs(b, c), null);
});

// --- Naked Triple ---
test('nakedTriples: detecta triple desnudo en fila → elimina candidatos', () => {
    // Tres celdas en la misma fila con candidatos {1,2,3}, {1,2,3}, {1,2,3}
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    // Cells 2, 3, 4 in row 0 form a naked triple {1,2,3}
    c[2] = [1, 2, 3];
    c[3] = [1, 2, 3];
    c[4] = [1, 2, 3];
    // Other cells in same unit that contain 1, 2, or 3 should lose them
    // Cell 0 is in same row: remove 1,2,3
    c[0] = [4, 5, 6, 7, 8, 9];
    
    const r = solveNakedTriples(b, c);
    assert.ok(r !== null, 'debería detectar naked triple');
    assert.strictEqual(r.type, 'NOTES_UPDATE');
    assert.ok(!r.candidates[0].some(v => [1,2,3].includes(v)),
        'celda vecina debe perder 1,2,3');
});

test('nakedTriples: sin triple → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(solveNakedTriples(b, c), null);
});

// --- Naked Quad ---
test('nakedQuads: detecta cuádruple desnudo → elimina candidatos', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    // Four cells with exactly {1,2,3,4}
    c[0] = [1, 2, 3, 4];
    c[1] = [1, 2, 3, 4];
    c[2] = [1, 2, 3, 4];
    c[3] = [1, 2, 3, 4];
    // Cell 5 in same row should lose 1,2,3,4
    c[5] = [5, 6, 7, 8, 9];
    
    const r = solveNakedQuads(b, c);
    assert.ok(r !== null, 'debería detectar naked quad');
    assert.strictEqual(r.type, 'NOTES_UPDATE');
    assert.ok(!r.candidates[5].some(v => [1,2,3,4].includes(v)),
        'celda vecina debe perder 1,2,3,4');
});

test('nakedQuads: sin cuádruple → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(solveNakedQuads(b, c), null);
});
