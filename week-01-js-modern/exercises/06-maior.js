// =============================================================================
// Exercício 06 — Encontrar o maior
// -----------------------------------------------------------------------------
// Implemente `maior(numeros)` que retorna o maior número.
// Para array vazio, retorne `undefined`.
// Tente fazer SEM usar Math.max diretamente; depois faça com Math.max(...arr).
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function maior(numeros) {
  // TODO
  throw new Error('Not implemented');
}

test('maior em array positivo', () => assert.equal(maior([1, 5, 3, 2]), 5));
test('maior com negativos', () => assert.equal(maior([-10, -3, -7]), -3));
test('um único elemento', () => assert.equal(maior([42]), 42));
test('array vazio retorna undefined', () =>
  assert.equal(maior([]), undefined));
