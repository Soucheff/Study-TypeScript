// =============================================================================
// Exercício 13 — Média de notas por aluno
// -----------------------------------------------------------------------------
// Recebe um array de objetos { aluno, nota } e retorna um objeto com a média
// de cada aluno. Arredonde para no máximo 2 casas decimais.
// Exemplo:
//   mediaPorAluno([
//     { aluno: 'Ana', nota: 8 },
//     { aluno: 'Bruno', nota: 6 },
//     { aluno: 'Ana', nota: 10 },
//   ]) -> { Ana: 9, Bruno: 6 }
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';

export function mediaPorAluno(notas) {

  /*
  if(!notas) return {};
  const arrEstudantes = notas.reduce((acc, item) => {
    acc[item.aluno] ??= 0;
    acc[item.aluno]++;
    return acc;
  }, {});
  const mediaNotas = notas.reduce((acc, item) => {
    acc[item.aluno] ??= 0;
    acc[item.aluno] += item.nota;
    return acc;
  }, {});
  
  for (const aluno in mediaNotas){
    mediaNotas[aluno] = Number((mediaNotas[aluno] / arrEstudantes[aluno]).toFixed(2));
  }

  return mediaNotas;
  */

  const totais = notas.reduce((acc, { aluno, nota }) => {
    acc[aluno] ??= { soma: 0, count: 0 };
    acc[aluno].soma += nota;
    acc[aluno].count++;
    return acc;
  }, {});

  return Object.fromEntries(
    Object.entries(totais).map(([aluno, { soma, count }]) =>
      [aluno, Number((soma / count).toFixed(2))]
    )
  );

}

test('média simples', () => {
  assert.deepEqual(
    mediaPorAluno([
      { aluno: 'Ana', nota: 8 },
      { aluno: 'Bruno', nota: 6 },
      { aluno: 'Ana', nota: 10 },
    ]),
    { Ana: 9, Bruno: 6 },
  );
});
test('arredondamento 2 casas', () => {
  assert.deepEqual(
    mediaPorAluno([
      { aluno: 'X', nota: 7 },
      { aluno: 'X', nota: 8 },
      { aluno: 'X', nota: 9 },
    ]),
    { X: 8 },
  );
});
test('um único registro', () => {
  assert.deepEqual(
    mediaPorAluno([{ aluno: 'Y', nota: 5 }]),
    { Y: 5 },
  );
});
test('vazio', () => assert.deepEqual(mediaPorAluno([]), {}));
