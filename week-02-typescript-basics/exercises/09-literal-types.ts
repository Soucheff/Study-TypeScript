// =============================================================================
// Exercício 09 — Literal types
// -----------------------------------------------------------------------------
// Defina `Tamanho = 'P' | 'M' | 'G'` e implemente `precoCamiseta(t)` que
// retorna o preço de acordo com a tabela:
//   P -> 30
//   M -> 35
//   G -> 40
// O tipo da entrada deve ser `Tamanho` (não `string`).
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export type Tamanho = 'P' | 'M' | 'G';

export function precoCamiseta(t: Tamanho): number {
  // TODO: implementar
  return 0;
}

test('P', () => assert.equal(precoCamiseta('P'), 30));
test('M', () => assert.equal(precoCamiseta('M'), 35));
test('G', () => assert.equal(precoCamiseta('G'), 40));
