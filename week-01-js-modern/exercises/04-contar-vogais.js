// =============================================================================
// Exercício 04 — Contar vogais
// -----------------------------------------------------------------------------
// Implemente `contarVogais(s)` que retorna o número de vogais (a,e,i,o,u),
// SEM diferenciar maiúsculas/minúsculas e ignorando acentos não é necessário.
// Exemplo: contarVogais('JavaScript') -> 3
// Dica: itere pela string e cheque com `'aeiou'.includes(char.toLowerCase())`
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function contarVogais(s) {
  // TODO
  throw new Error('Not implemented');
}

test('palavra simples', () => assert.equal(contarVogais('JavaScript'), 3));
test('só consoantes', () => assert.equal(contarVogais('rhythm'), 0));
test('string vazia', () => assert.equal(contarVogais(''), 0));
test('case-insensitive', () => assert.equal(contarVogais('AEIOUaeiou'), 10));
