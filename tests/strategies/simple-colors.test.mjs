// T14: Simple Colors — Coloración binaria
import test from 'node:test';
import assert from 'node:assert';
import { solveSimpleColors } from '../../js/strategies/simpleColors.js';

test('simpleColors: sin patrón válido → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(solveSimpleColors(b, c), null);
});
