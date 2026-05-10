// =============================================================================
// Exercício 05 — Narrowing com typeof
// -----------------------------------------------------------------------------
// Implemente `formatar(valor)` que recebe `string | number | boolean` e retorna:
//   - se string:  o valor em UPPERCASE
//   - se number:  o valor com 2 casas decimais como string (toFixed(2))
//   - se boolean: 'sim' para true, 'não' para false
// Use narrowing com typeof. Não use `any`.
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function formatar(valor: string | number | boolean): string {
  // TODO: implementar
  return '';
}

test('string', () => assert.equal(formatar('oi'), 'OI'));
test('number inteiro', () => assert.equal(formatar(3), '3.00'));
test('number decimal', () => assert.equal(formatar(2.5), '2.50'));
test('true', () => assert.equal(formatar(true), 'sim'));
test('false', () => assert.equal(formatar(false), 'não'));
