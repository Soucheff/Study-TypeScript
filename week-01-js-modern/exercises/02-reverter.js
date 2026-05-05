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
  // TODO
  throw new Error('Not implemented');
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
