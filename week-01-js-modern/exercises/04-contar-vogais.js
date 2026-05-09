// =============================================================================
// Exercício 04 — Contar vogais
// -----------------------------------------------------------------------------
// Implemente `contarVogais(s)` que retorna o número de vogais (a,e,i,o,u),
// SEM diferenciar maiúsculas/minúsculas e ignorando acentos não é necessário.
// Exemplo: contarVogais('JavaScript') -> 3
// Dica: itere pela string e cheque com `'aeiou'.includes(char.toLowerCase())`
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function contarVogais(s) {
  /*const vogais = ['a','e','i','o','u'];
  let countVogais = 0;
  for (const element of s){
    if(vogais.includes(element.toLowerCase())){
      countVogais++;
    }
  };
  return countVogais;*/
  //return (s.match(/[aeiou]/gi) ?? []).length;
  //return [...s].filter(ch => 'aeiou'.includes(ch.toLowerCase())).length;

}

test('palavra simples', () => assert.equal(contarVogais('JavaScript'), 3));
test('só consoantes', () => assert.equal(contarVogais('rhythm'), 0));
test('string vazia', () => assert.equal(contarVogais(''), 0));
test('case-insensitive', () => assert.equal(contarVogais('AEIOUaeiou'), 10));
