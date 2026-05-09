// =============================================================================
// Exercício 02 — Reverter string
// -----------------------------------------------------------------------------
// Implemente `reverter(s)` que recebe uma string e devolve invertida.
// Exemplo: reverter('hello') -> 'olleh'
// Dica: split('') -> reverse() -> join('')   (depois tente também com loop)
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function reverter(s) {
  //solucao 1
  //return s.split('').reverse().join('');

  //solucao 2
  const strReverse = [];
  for(let i = 0; i < s.length; i++){
    strReverse[(s.length-1-i)]=s[i];
  }
  return strReverse.join('');
}

test('reverter palavra simples', () => {
  assert.equal(reverter('hello'), 'olleh');
});
test('reverter string vazia', () => {
  assert.equal(reverter(''), '');
});
test('reverter um caractere', () => {
  assert.equal(reverter('a'), 'a');
});
test('reverter com espaços', () => {
  assert.equal(reverter('ola mundo'), 'odnum alo');
});