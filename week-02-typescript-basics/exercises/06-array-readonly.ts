// =============================================================================
// Exercício 06 — readonly array
// -----------------------------------------------------------------------------
// Implemente `dobrar(numeros)` que recebe `readonly number[]` e retorna um
// `number[]` novo com cada elemento dobrado. A função NÃO PODE mutar a entrada
// (o tipo readonly já impede, mas certifique-se de retornar um array novo).
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function dobrar(numeros: readonly number[]): number[] {
  // TODO: implementar
  return [];
}

test('dobra simples', () => assert.deepEqual(dobrar([1, 2, 3]), [2, 4, 6]));
test('vazio', () => assert.deepEqual(dobrar([]), []));
test('não muta input', () => {
  const entrada: readonly number[] = [1, 2, 3];
  dobrar(entrada);
  assert.deepEqual(entrada, [1, 2, 3]);
});
test('retorna array novo', () => {
  const entrada: readonly number[] = [1, 2];
  const saida = dobrar(entrada);
  assert.notStrictEqual(saida as unknown, entrada as unknown);
});
