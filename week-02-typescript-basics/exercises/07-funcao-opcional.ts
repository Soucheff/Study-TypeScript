// =============================================================================
// Exercício 07 — Função com parâmetro opcional e default
// -----------------------------------------------------------------------------
// Implemente `repetir(texto, vezes)` que retorna o texto concatenado `vezes`
// vezes, separado por espaço. O parâmetro `vezes` é opcional e tem default 2.
// Se `vezes` for menor ou igual a 0, retorne string vazia.
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function repetir(texto: string, vezes: number = 2): string {
  // TODO: implementar
  return '';
}

test('default 2 vezes', () => assert.equal(repetir('oi'), 'oi oi'));
test('3 vezes', () => assert.equal(repetir('ha', 3), 'ha ha ha'));
test('1 vez', () => assert.equal(repetir('só', 1), 'só'));
test('zero retorna vazio', () => assert.equal(repetir('x', 0), ''));
test('negativo retorna vazio', () => assert.equal(repetir('x', -3), ''));
