// =============================================================================
// Exercício 03 — Soma de um array
// -----------------------------------------------------------------------------
// Implemente `somaArray(numeros)` que retorna a soma de todos os números.
// Exemplo: somaArray([1,2,3,4]) -> 10
// Dica: use `reduce(acc, n) => acc + n, 0)`
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function somaArray(numeros) {
  return numeros.reduce(
    (accumulator, currentValue) => accumulator+currentValue,0
  )
}

test('soma normal', () => assert.equal(somaArray([1, 2, 3, 4]), 10));
test('array vazio = 0', () => assert.equal(somaArray([]), 0));
test('um único número', () => assert.equal(somaArray([42]), 42));
test('inclui negativos', () => assert.equal(somaArray([-1, -2, 5]), 2));
