// =============================================================================
// Exercício 03 — Tupla de coordenada
// -----------------------------------------------------------------------------
// Implemente `distancia(a, b)` que recebe duas tuplas `[x, y]` (ambas com
// dois `number`) e retorna a distância euclidiana entre os dois pontos.
// Use o tipo `Coordenada = [number, number]`.
// Arredonde o resultado para 4 casas decimais (Number(...toFixed(4))).
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export type Coordenada = [number, number];

export function distancia(a: Coordenada, b: Coordenada): number {
  // TODO: implementar
  return 0;
}

test('mesmo ponto', () => assert.equal(distancia([0, 0], [0, 0]), 0));
test('eixo x', () => assert.equal(distancia([0, 0], [3, 0]), 3));
test('triângulo 3-4-5', () => assert.equal(distancia([0, 0], [3, 4]), 5));
test('com decimais', () =>
  assert.equal(distancia([1, 1], [4, 5]), 5));
