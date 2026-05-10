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
  if ( tamanho <= 0 ) return [];

  const arrChuncks = [];
  
  for (let i = 0; i < arr.length; i+=tamanho){
    const startSlice = i;
    const endSlice = i+tamanho;
    arrChuncks.push(arr.slice(startSlice,endSlice));
  }

  return arrChuncks;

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
