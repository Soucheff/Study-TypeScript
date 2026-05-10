// =============================================================================
// Exercício 09 — Agrupar por primeira letra
// -----------------------------------------------------------------------------
// Implemente `agruparPorLetra(palavras)` que agrupa uma lista de palavras pela
// primeira letra (lowercase). Mantém a ordem original dentro de cada grupo.
// Exemplo:
//   agruparPorLetra(['ana','bia','ari','bruno','carlos'])
//   -> { a: ['ana','ari'], b: ['bia','bruno'], c: ['carlos'] }
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function agruparPorLetra(palavras) {
  
  /*
  const dictAgrupamento = {};
  for (const palavra of palavras) {
    if (!palavra) continue;

    const inicial = palavra.at(0).toLowerCase();
    if(dictAgrupamento[inicial]){
      dictAgrupamento[inicial].push(palavra);
    }else{
      dictAgrupamento[inicial] = [palavra];
    }

  }
  return dictAgrupamento;
  */
  
  return palavras.reduce((acc,palavra) => {
    const inicial = palavra.at(0)?.toLowerCase();
    if(inicial)  (acc[inicial] ??= []).push(palavra);
    return acc;
  },{});

  
}

test('agrupamento simples', () => {
  assert.deepEqual(
    agruparPorLetra(['ana', 'bia', 'ari', 'bruno', 'carlos']),
    { a: ['ana', 'ari'], b: ['bia', 'bruno'], c: ['carlos'] },
  );
});
test('case-insensitive na chave', () => {
  assert.deepEqual(
    agruparPorLetra(['Ana', 'ari']),
    { a: ['Ana', 'ari'] },
  );
});
test('vazio', () => assert.deepEqual(agruparPorLetra([]), {}));
