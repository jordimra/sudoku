// T12: Skyscraper, Empty Rectangle, Sue de Coq — Advanced patterns
import test from 'node:test';
import assert from 'node:assert';
import { solveSkyscraper } from '../../js/strategies/skyscraper.js';
import { solveEmptyRectangle } from '../../js/strategies/emptyRectangle.js';
import { solveSueDeCoq } from '../../js/strategies/sueDeCoq.js';

test('skyscraper: sin patrón válido → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(solveSkyscraper(b, c), null);
});

test('emptyRectangle: sin patrón válido → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(solveEmptyRectangle(b, c), null);
});

test('sueDeCoq: sin patrón válido → null', () => {
    const b = Array(81).fill(0);
    const c = Array(81).fill().map(() => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(solveSueDeCoq(b, c), null);
});
