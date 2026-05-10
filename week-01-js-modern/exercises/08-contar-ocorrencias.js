// =============================================================================
// Exercício 08 — Contar ocorrências
// -----------------------------------------------------------------------------
// Implemente `contarOcorrencias(arr)` que retorna um OBJETO em que cada chave
// é um item do array e o valor é quantas vezes ele aparece.
// Exemplo:
//   contarOcorrencias(['a','b','a','c','a','b'])
//   -> { a: 3, b: 2, c: 1 }
// Dica: use reduce com objeto inicial {} e o operador ??=.
// =============================================================================

import { test } from "node:test";
import assert from "node:assert/strict";

export function contarOcorrencias(arr) {
  const dictContarOcorrencias = {};
  arr.forEach((x) => {
    dictContarOcorrencias[x] = (dictContarOcorrencias[x] || 0) + 1;
  });
  return dictContarOcorrencias;
  /* reduce
  return arr.reduce((acc, item) => {
    acc[item] ??= 0;
    acc[item]++;
    return acc;
  }, {});
  */
}

test("strings repetidas", () =>
  assert.deepEqual(contarOcorrencias(["a", "b", "a", "c", "a", "b"]), {
    a: 3,
    b: 2,
    c: 1,
  }));
test("números", () =>
  assert.deepEqual(contarOcorrencias([1, 1, 2, 3, 3, 3]), {
    1: 2,
    2: 1,
    3: 3,
  }));
test("array vazio", () => assert.deepEqual(contarOcorrencias([]), {}));
