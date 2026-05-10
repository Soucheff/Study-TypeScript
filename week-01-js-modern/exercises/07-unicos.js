// =============================================================================
// Exercício 07 — Valores únicos
// -----------------------------------------------------------------------------
// Implemente `unicos(arr)` que retorna um novo array sem elementos duplicados,
// PRESERVANDO a ordem da primeira aparição.
// Exemplo: unicos([1,2,2,3,1,4]) -> [1,2,3,4]
// Dica: explore `new Set(arr)` ou `filter` com `indexOf`.
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function unicos(arr) {
  return arr.filter((value, idx, self) => self.indexOf(value) === idx)  
}

test('números repetidos', () =>
  assert.deepEqual(unicos([1, 2, 2, 3, 1, 4]), [1, 2, 3, 4]));
test('strings', () =>
  assert.deepEqual(unicos(['a', 'b', 'a', 'c']), ['a', 'b', 'c']));
test('sem duplicatas', () =>
  assert.deepEqual(unicos([1, 2, 3]), [1, 2, 3]));
test('array vazio', () => assert.deepEqual(unicos([]), []));
