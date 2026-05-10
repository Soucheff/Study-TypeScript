// =============================================================================
// Exercício 04 — Union de status
// -----------------------------------------------------------------------------
// Defina `Status = 'pendente' | 'pago' | 'cancelado'`.
// Implemente `descreverStatus(s)` que retorna:
//   'Aguardando pagamento' para 'pendente'
//   'Pagamento confirmado' para 'pago'
//   'Pedido cancelado'     para 'cancelado'
// Use `switch` e mantenha o exhaustiveness check com `never` no default.
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export type Status = 'pendente' | 'pago' | 'cancelado';

export function descreverStatus(s: Status): string {
  // TODO: implementar com switch + never no default
  return '';
}

test('pendente', () => assert.equal(descreverStatus('pendente'), 'Aguardando pagamento'));
test('pago', () => assert.equal(descreverStatus('pago'), 'Pagamento confirmado'));
test('cancelado', () => assert.equal(descreverStatus('cancelado'), 'Pedido cancelado'));
