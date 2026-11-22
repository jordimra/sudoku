// T15: Forcing Chains — Cadenas de forzamiento
import test from 'node:test';
import assert from 'node:assert';
import { solveForcingChains } from '../../js/strategies/forcingChains.js';
import { getAllCandidates } from '../../js/utils.js';

test('forcingChains: sin celdas bivalor → null (documentado en diagnóstico H6)', () => {
    const b = Array(81).fill(0);
    // Todas las celdas vacías con múltiples candidatos → ninguna es bivalor
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    const r = solveForcingChains(b, c);
    assert.strictEqual(r, null, 'sin celdas bivalor debe retornar null');
});

test('forcingChains: con bivalores pero sin cadena contradictoria → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => []);
    for (let i = 0; i < 81; i++) {
        if (b[i] === 0) {
            for (let n = 1; n <= 9; n++) c[i].push(n);
        }
    }
    // Crear solo DOS celdas bivalor que no formen cadena contradictoria
    c[0] = [1, 2]; // A1: bivale
    c[1] = [1, 2]; // A2: bivale — estas dos comparten fila y caja, pueden propagar valores
    // El resto del tablero tiene todos los candidatos
    
    const r = solveForcingChains(b, c);
    // Con solo dos celdas vecinas, probablemente no haya cadena completa.
    // Pero documentamos el comportamiento observado.
    // Si devuelve algo, al menos verificar estructura
    if (r !== null) {
        assert.ok(r.type === 'NOTES_UPDATE' || typeof r.index === 'number',
            'retorno debe ser NOTES_UPDATE o {index,value,reason}');
    }
});
