// =============================================================================
// Exercício 10 — Frequência de palavras
// -----------------------------------------------------------------------------
// Implemente `frequenciaPalavras(texto)` que retorna a contagem de cada palavra
// no texto, ignorando MAIÚSCULAS/minúsculas. Considere PALAVRAS como sequências
// separadas por um ou mais espaços. Pontuação não precisa ser tratada.
// Exemplo:
//   frequenciaPalavras('o gato e o cachorro') -> { o: 2, gato: 1, e: 1, cachorro: 1 }
// =============================================================================

import { test } from "node:test";
import assert from "node:assert/strict";

export function frequenciaPalavras(texto) {
  if (!texto) return {};

  return texto.toLowerCase()
              .split(/\s+/)
              .filter(Boolean) // remove strings vazias de bordas
              .reduce((acc, palavra) => {
                acc[palavra] = (acc[palavra] ?? 0) + 1;
                return acc;
              }, {});
}

test("frase simples", () => {
  assert.deepEqual(frequenciaPalavras("o gato e o cachorro"), {
    o: 2,
    gato: 1,
    e: 1,
    cachorro: 1,
  });
});
test("case-insensitive", () => {
  assert.deepEqual(frequenciaPalavras("Casa casa CASA"), { casa: 3 });
});
test("string vazia", () => assert.deepEqual(frequenciaPalavras(""), {}));
test("múltiplos espaços", () => {
  assert.deepEqual(frequenciaPalavras("  ola   mundo  "), { ola: 1, mundo: 1 });
});
