// =============================================================================
// Exercício 14 — Filtrar adultos
// -----------------------------------------------------------------------------
// Dado um array de pessoas { nome, idade }, retorne um NOVO array contendo
// apenas as pessoas com idade >= 18, mas devolvendo só { nome } (sem idade).
// Pratique: filter + map + destructuring.
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function filtrarAdultos(pessoas) {
  //return pessoas.filter(pessoa => pessoa.idade >= 18 ).map(({ nome }) => ({ nome }));
  return pessoas.reduce((acc, {nome,idade})=>{
    if(idade >= 18) acc.push({ nome });
    return acc;
  },[]);
}

const dataset = [
  { nome: 'Ana', idade: 17 },
  { nome: 'Bruno', idade: 18 },
  { nome: 'Carla', idade: 30 },
  { nome: 'Davi', idade: 12 },
];

test('mantém só adultos e remove idade', () =>
  assert.deepEqual(filtrarAdultos(dataset), [
    { nome: 'Bruno' },
    { nome: 'Carla' },
  ]));

test('todos menores -> []', () =>
  assert.deepEqual(filtrarAdultos([{ nome: 'X', idade: 5 }]), []));

test('todos adultos', () =>
  assert.deepEqual(
    filtrarAdultos([{ nome: 'A', idade: 40 }, { nome: 'B', idade: 25 }]),
    [{ nome: 'A' }, { nome: 'B' }],
  ));
