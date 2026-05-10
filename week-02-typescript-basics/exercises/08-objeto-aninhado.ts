// =============================================================================
// Exercício 08 — Objeto aninhado
// -----------------------------------------------------------------------------
// Defina os tipos:
//   Endereco { rua: string; cidade: string; cep: string }
//   Cliente  { id: number; nome: string; endereco: Endereco }
// Implemente `formatarEndereco(c)` que retorna:
//   "{nome} mora em {rua}, {cidade} ({cep})"
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export interface Endereco {
  // TODO
  rua: string;
  cidade: string;
  cep: string;
}

export interface Cliente {
  // TODO
  id: number;
  nome: string;
  endereco: Endereco;
}

export function formatarEndereco(c: Cliente): string {
  // TODO: implementar
  return '';
}

test('formata corretamente', () =>
  assert.equal(
    formatarEndereco({
      id: 1,
      nome: 'Ana',
      endereco: { rua: 'Rua A, 10', cidade: 'SP', cep: '01000-000' },
    }),
    'Ana mora em Rua A, 10, SP (01000-000)',
  ));
