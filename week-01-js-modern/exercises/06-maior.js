// =============================================================================
// Exercício 06 — Encontrar o maior
// -----------------------------------------------------------------------------
// Implemente `maior(numeros)` que retorna o maior número.
// Para array vazio, retorne `undefined`.
// Tente fazer SEM usar Math.max diretamente; depois faça com Math.max(...arr).
// =============================================================================

import { test } from "node:test";
import assert from "node:assert/strict";

export function maior(numeros) {
  if (numeros.length === 0) return undefined;
  return numeros.reduce((max, n) => (n > max ? n : max));
}

// Outras formas válidas:
// 1) Loop clássico:
//    let max = numeros[0];
//    for (const n of numeros) if (n > max) max = n;
//    return max;
//
// 2) Math.max + spread (cuidado com arrays MUITO grandes):
//    return Math.max(...numeros);

test("maior em array positivo", () => assert.equal(maior([1, 5, 3, 2]), 5));
test("maior com negativos", () => assert.equal(maior([-10, -3, -7]), -3));
test("um único elemento", () => assert.equal(maior([42]), 42));
test("array vazio retorna undefined", () => assert.equal(maior([]), undefined));
