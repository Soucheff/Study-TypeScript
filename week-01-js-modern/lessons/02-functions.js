// =============================================================================
// Semana 1 · Aula 02 — Funções
// -----------------------------------------------------------------------------
// Como rodar:    node week-01-js-modern/lessons/02-functions.js
// Objetivo:      function, arrow, params default, rest, retorno
// =============================================================================

// -- 1) Function declaration ---------------------------------------------------
function somar(a, b) {
  return a + b;
}
console.log(somar(2, 3)); // 5

// -- 2) Function expression ----------------------------------------------------
const subtrair = function (a, b) {
  return a - b;
};
console.log(subtrair(5, 2)); // 3

// -- 3) Arrow function ---------------------------------------------------------
// Sintaxe enxuta. Sem `this` próprio (herda do escopo externo).
const multiplicar = (a, b) => a * b;
const dobrar = (n) => n * 2;
const oi = () => 'olá';
console.log(multiplicar(4, 5), dobrar(7), oi());

// Arrow com corpo (precisa de `return` explícito):
const dividir = (a, b) => {
  if (b === 0) throw new Error('divisão por zero');
  return a / b;
};
console.log(dividir(10, 2));

// -- 4) Parâmetros default -----------------------------------------------------
function saudar(nome, prefixo = 'Olá') {
  return `${prefixo}, ${nome}!`;
}
console.log(saudar('Pedro'));            // 'Olá, Pedro!'
console.log(saudar('Pedro', 'E aí'));    // 'E aí, Pedro!'

// -- 5) Rest parameters --------------------------------------------------------
// Junta argumentos extras em um array. Tem que ser o último parâmetro.
function somarTodos(...numeros) {
  return numeros.reduce((acc, n) => acc + n, 0);
}
console.log(somarTodos(1, 2, 3, 4, 5)); // 15

// -- 6) Spread em chamadas -----------------------------------------------------
const args = [10, 20];
console.log(somar(...args)); // espalha [10, 20] em (10, 20)

// -- 7) Funções como cidadãs de primeira classe --------------------------------
// Podem ser passadas como argumento e retornadas.
function aplicar(fn, x) {
  return fn(x);
}
console.log(aplicar(dobrar, 5)); // 10

function criadorDeMultiplicador(fator) {
  return (n) => n * fator;
}
const triplicar = criadorDeMultiplicador(3);
console.log(triplicar(7)); // 21  <-- isto se chama "closure"

// -- Mini-desafio --------------------------------------------------------------
// Crie uma função `pipe` que recebe N funções e retorna uma nova função
// que aplica todas em sequência. Exemplo:
//   const f = pipe(dobrar, (n) => n + 1);  // dobra e soma 1
//   f(3) === 7
// (Resposta abaixo, mas tente antes.)

const pipe = (...fns) => (entrada) => fns.reduce((acc, fn) => fn(acc), entrada);
const f = pipe(dobrar, (n) => n + 1);
console.log('pipe:', f(3)); // 7
