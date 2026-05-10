// =============================================================================
// Exercício 15 — Total do carrinho de compras
// -----------------------------------------------------------------------------
// Dado um array de itens { nome, preco, quantidade }, retorne o total a pagar.
// Aplique um desconto OPCIONAL (em %) no total final. O desconto pode vir como
// segundo parâmetro e o default é 0.
// Exemplo:
//   const cart = [
//     { nome: 'cafe',  preco: 10, quantidade: 2 },
//     { nome: 'pao',   preco: 5,  quantidade: 4 },
//   ]; // subtotal = 40
//   total(cart)        -> 40
//   total(cart, 10)    -> 36   (10% off)
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function total(itens, descontoPercentual = 0) {
  const subTotal = itens.reduce((acc, {preco,quantidade}) => 
    acc += preco * quantidade,
    0
  );
  return Number((subTotal * (1 - descontoPercentual / 100)).toFixed(2));
}

const cart = [
  { nome: 'cafe', preco: 10, quantidade: 2 },
  { nome: 'pao', preco: 5, quantidade: 4 },
];

test('total sem desconto', () => assert.equal(total(cart), 40));
test('total com 10% off', () => assert.equal(total(cart, 10), 36));
test('total com 100% off = 0', () => assert.equal(total(cart, 100), 0));
test('carrinho vazio', () => assert.equal(total([]), 0));
test('carrinho vazio com desconto', () => assert.equal(total([], 25), 0));
