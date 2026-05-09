// =============================================================================
// Exercício 05 — Palíndromo
// -----------------------------------------------------------------------------
// Implemente `ehPalindromo(s)` que retorna true se a string for igual de trás
// para frente, ignorando MAIÚSCULAS/minúsculas e ESPAÇOS.
// Exemplo: ehPalindromo('Anna') -> true
//          ehPalindromo('a man a plan a canal panama') -> true
// Dica: normalize (lowercase + remover espaços) e compare com o reverso.
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function ehPalindromo(s) {
  const normalizada = s.toLowerCase().replaceAll(' ', '');
  const reversa = normalizada.split('').reverse().join('');
  return normalizada === reversa;
}

test('palíndromo simples', () => assert.equal(ehPalindromo('arara'), true));
test('case-insensitive', () => assert.equal(ehPalindromo('Anna'), true));
test('com espaços', () =>
  assert.equal(ehPalindromo('a man a plan a canal panama'), true));
test('não palíndromo', () => assert.equal(ehPalindromo('javascript'), false));
test('string vazia é palíndromo', () => assert.equal(ehPalindromo(''), true));
