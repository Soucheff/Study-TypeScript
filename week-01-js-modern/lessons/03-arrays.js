// =============================================================================
// Semana 1 · Aula 03 — Arrays e seus métodos
// -----------------------------------------------------------------------------
// Como rodar:    node week-01-js-modern/lessons/03-arrays.js
// Objetivo:      map, filter, reduce, find, some, every, sort, etc.
// =============================================================================

const numeros = [1, 2, 3, 4, 5];

// -- 1) for clássico vs for...of vs forEach -----------------------------------
for (let i = 0; i < numeros.length; i++) console.log('i:', numeros[i]);
for (const n of numeros) console.log('of:', n);
numeros.forEach((n, i) => console.log('forEach:', i, n));

// -- 2) map: transforma cada item, retorna ARRAY NOVO -------------------------
const dobrados = numeros.map((n) => n * 2);
console.log(dobrados); // [2, 4, 6, 8, 10]

// -- 3) filter: mantém só os que passam no teste ------------------------------
const pares = numeros.filter((n) => n % 2 === 0);
console.log(pares); // [2, 4]

// -- 4) reduce: reduz a um único valor ----------------------------------------
// reduce(callback, valorInicial)
//   callback(acumulador, itemAtual) -> novo acumulador
const soma = numeros.reduce((acc, n) => acc + n, 0);
console.log(soma); // 15

// reduce também serve para construir objetos / agrupar
const porParidade = numeros.reduce((acc, n) => {
  const chave = n % 2 === 0 ? 'pares' : 'impares';
  acc[chave] ??= [];
  acc[chave].push(n);
  return acc;
}, {});
console.log(porParidade); // { impares: [1,3,5], pares: [2,4] }

// -- 5) find / findIndex ------------------------------------------------------
const primeiroMaior3 = numeros.find((n) => n > 3);     // 4
const idxMaior3 = numeros.findIndex((n) => n > 3);     // 3
console.log(primeiroMaior3, idxMaior3);

// -- 6) some / every ----------------------------------------------------------
console.log(numeros.some((n) => n > 4));   // true (existe pelo menos 1)
console.log(numeros.every((n) => n > 0));  // true (todos atendem)

// -- 7) includes / indexOf ----------------------------------------------------
console.log(numeros.includes(3));  // true
console.log(numeros.indexOf(3));   // 2

// -- 8) sort (CUIDADO: muta o array original!) --------------------------------
// Sem callback ele compara como STRING. Sempre passe um comparador.
const desordenados = [10, 1, 20, 2];
const ordenadosCrescente = [...desordenados].sort((a, b) => a - b);
const ordenadosDecrescente = [...desordenados].sort((a, b) => b - a);
console.log(ordenadosCrescente, ordenadosDecrescente);

// -- 9) flat / flatMap --------------------------------------------------------
console.log([1, [2, [3, [4]]]].flat(2));        // [1,2,3,[4]]
console.log([1, 2, 3].flatMap((n) => [n, n * 10])); // [1,10,2,20,3,30]

// -- 10) Encadeamento (chaining) — pão e manteiga do JS moderno ---------------
const totalQuadradosPares = numeros
  .filter((n) => n % 2 === 0)
  .map((n) => n * n)
  .reduce((acc, n) => acc + n, 0);
console.log('total:', totalQuadradosPares); // 4 + 16 = 20

// -- Mini-desafio --------------------------------------------------------------
// Dado o array abaixo, gere um objeto com a média de notas por aluno.
const notas = [
  { aluno: 'Ana',   nota: 8 },
  { aluno: 'Bruno', nota: 6 },
  { aluno: 'Ana',   nota: 9 },
  { aluno: 'Bruno', nota: 7 },
  { aluno: 'Ana',   nota: 10 },
];
// Esperado: { Ana: 9, Bruno: 6.5 }

// Tente antes de ler:
const medias = Object.entries(
  notas.reduce((acc, { aluno, nota }) => {
    acc[aluno] ??= [];
    acc[aluno].push(nota);
    return acc;
  }, {}),
).reduce((acc, [aluno, lista]) => {
  acc[aluno] = lista.reduce((s, n) => s + n, 0) / lista.length;
  return acc;
}, {});
console.log(medias);
