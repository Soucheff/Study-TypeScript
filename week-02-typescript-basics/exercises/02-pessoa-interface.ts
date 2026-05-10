// =============================================================================
// Exercício 02 — Interface Pessoa
// -----------------------------------------------------------------------------
// Defina uma `interface Pessoa` com:
//   - nome: string
//   - idade: number
//   - email opcional: string
// Implemente `apresentar(p)` que retorna:
//   "Olá, sou {nome}, tenho {idade} anos."   se sem email
//   "Olá, sou {nome}, tenho {idade} anos. Email: {email}"   com email
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export interface Pessoa {
  // TODO: definir campos
  nome: string;
  idade: number;
}

export function apresentar(p: Pessoa): string {
  // TODO: implementar
  return '';
}

test('sem email', () =>
  assert.equal(
    apresentar({ nome: 'Ana', idade: 30 }),
    'Olá, sou Ana, tenho 30 anos.',
  ));
test('com email', () =>
  assert.equal(
    apresentar({ nome: 'Bruno', idade: 25, email: 'bruno@x.com' } as Pessoa),
    'Olá, sou Bruno, tenho 25 anos. Email: bruno@x.com',
  ));
