// =============================================================================
// Exercício 11 — Chunk array
// -----------------------------------------------------------------------------
// Implemente `chunk(arr, tamanho)` que divide um array em sub-arrays de
// tamanho fixo. O último pode ser menor.
// Exemplo:
//   chunk([1,2,3,4,5], 2) -> [[1,2],[3,4],[5]]
// Para tamanho <= 0, retorne [].
// Dica: use loop com `slice(i, i+tamanho)`.
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function chunk(arr, tamanho) {
  // TODO
  throw new Error('Not implemented');
}

test('divisão exata', () =>
  assert.deepEqual(chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]]));
test('divisão com sobra', () =>
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]));
test('tamanho maior que o array', () =>
  assert.deepEqual(chunk([1, 2], 5), [[1, 2]]));
test('tamanho zero retorna []', () =>
  assert.deepEqual(chunk([1, 2, 3], 0), []));
test('array vazio', () => assert.deepEqual(chunk([], 2), []));
