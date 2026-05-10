// =============================================================================
// Exercício 01 — Soma tipada
// -----------------------------------------------------------------------------
// Implemente `soma(a, b)` que recebe dois `number` e retorna a soma como
// `number`. Anote os parâmetros e o tipo de retorno explicitamente.
// Objetivo: praticar anotação de parâmetros e retorno.
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function soma(a: number, b: number): number {
  // TODO: implementar
  return 0;
}

test('soma positivos', () => assert.equal(soma(2, 3), 5));
test('soma com zero', () => assert.equal(soma(0, 7), 7));
test('soma negativos', () => assert.equal(soma(-4, -6), -10));
