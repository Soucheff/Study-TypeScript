// =============================================================================
// Exercício 01 — FizzBuzz
// -----------------------------------------------------------------------------
// Implemente `fizzBuzz(n)` que retorna um array de strings de 1 a n com:
//   - 'FizzBuzz' se múltiplo de 3 E 5
//   - 'Fizz'     se múltiplo de 3
//   - 'Buzz'     se múltiplo de 5
//   - o número como string nos demais casos
//
// Exemplo: fizzBuzz(5) -> ['1','2','Fizz','4','Buzz']
//
// Como rodar:  node --test week-01-js-modern/exercises/01-fizzbuzz.js
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function fizzBuzz(n) {
  // TODO: implemente
  throw new Error('Not implemented');
}

test('fizzBuzz(5) retorna os 5 primeiros', () => {
  assert.deepEqual(fizzBuzz(5), ['1', '2', 'Fizz', '4', 'Buzz']);
});

test('fizzBuzz(15) inclui FizzBuzz no fim', () => {
  const r = fizzBuzz(15);
  assert.equal(r.length, 15);
  assert.equal(r[14], 'FizzBuzz');
  assert.equal(r[5], 'Fizz');
  assert.equal(r[9], 'Buzz');
});

test('fizzBuzz(0) retorna array vazio', () => {
  assert.deepEqual(fizzBuzz(0), []);
});
