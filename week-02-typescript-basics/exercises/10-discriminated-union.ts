// =============================================================================
// Exercício 10 — Discriminated union
// -----------------------------------------------------------------------------
// Defina `Forma` como union de:
//   { tipo: 'quadrado'; lado: number }
//   { tipo: 'retangulo'; largura: number; altura: number }
//   { tipo: 'circulo'; raio: number }
// Implemente `area(f)` que retorna a área da forma, arredondada com toFixed(4)
// e convertida para number.
// Use switch + exhaustiveness check com `never` no default.
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export type Forma =
  | { tipo: 'quadrado'; lado: number }
  | { tipo: 'retangulo'; largura: number; altura: number }
  | { tipo: 'circulo'; raio: number };

export function area(f: Forma): number {
  // TODO: implementar
  return 0;
}

test('quadrado', () => assert.equal(area({ tipo: 'quadrado', lado: 4 }), 16));
test('retangulo', () =>
  assert.equal(area({ tipo: 'retangulo', largura: 5, altura: 3 }), 15));
test('circulo', () =>
  assert.equal(area({ tipo: 'circulo', raio: 1 }), Number(Math.PI.toFixed(4))));
