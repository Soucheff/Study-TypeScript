// =============================================================================
// Exercício 12 — Achatar 1 nível
// -----------------------------------------------------------------------------
// Implemente `achatarUmNivel(arr)` que recebe um array possivelmente com
// arrays aninhados e retorna um novo array achatado em UM nível.
// Exemplo:
//   achatarUmNivel([1,[2,3],[4],[5,[6,7]]]) -> [1,2,3,4,5,[6,7]]
// Não use o método `.flat()` da linguagem — implemente com reduce/concat ou loop.
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function achatarUmNivel(arr) {
  //reduce + concat

  return arr.reduce(
    (acc, el) => acc.concat(el),
    []
  );

  //loop
  /*
  const arrAchatado = []
  
  for (const elemento of arr){

    if (Array.isArray(elemento)){
      arrAchatado.push(...elemento);
    }else{
      arrAchatado.push(elemento);
    }

  }
  return arrAchatado;
  */
}

test('achata um nível', () =>
  assert.deepEqual(
    achatarUmNivel([1, [2, 3], [4], [5, [6, 7]]]),
    [1, 2, 3, 4, 5, [6, 7]],
  ));
test('sem aninhamento', () =>
  assert.deepEqual(achatarUmNivel([1, 2, 3]), [1, 2, 3]));
test('todos arrays', () =>
  assert.deepEqual(achatarUmNivel([[1], [2], [3]]), [1, 2, 3]));
test('vazio', () => assert.deepEqual(achatarUmNivel([]), []));
