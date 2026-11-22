// T13: Unique Rectangle (types 1/2/4) + BUG+1
import test from 'node:test';
import assert from 'node:assert';
import { solveUniqueRectangle } from '../../js/strategies/uniqueRectangle.js';
import { solveBugPlusOne } from '../../js/strategies/bugPlusOne.js';

test('uniqueRectangle: sin patrón válido → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(solveUniqueRectangle(b, c), null);
});

test('bugPlusOne: sin patrón válido → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(solveBugPlusOne(b, c), null);
});
