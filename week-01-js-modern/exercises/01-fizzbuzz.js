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

  return Array.from({ length: n }, (_, idx) => {
    const i = idx + 1;
    const s = (i % 3 === 0 ? 'Fizz' : '') + (i % 5 === 0 ? 'Buzz' : '');
    return s || String(i);
  });

  /*const arrResult = []
  for (let i = 1; i <= n ; i++){
    let result = '';
    if (i % 3 === 0){
      result = "Fizz";

    }
    if (i % 5 === 0){
      result += "Buzz";

    }
    if (result === ''){
      result = `${i}`;
    }

    arrResult.push(result);
  }
  return arrResult;
  */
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
