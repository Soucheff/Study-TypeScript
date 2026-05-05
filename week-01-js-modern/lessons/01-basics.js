// =============================================================================
// Semana 1 · Aula 01 — Básico de JavaScript moderno
// -----------------------------------------------------------------------------
// Como rodar:    node week-01-js-modern/lessons/01-basics.js
// Objetivo:      tipos primitivos, let/const, template strings, operadores
// =============================================================================

// -- 1) Variáveis --------------------------------------------------------------
// `let`   -> pode ser reatribuída
// `const` -> NÃO pode ser reatribuída (mas se for objeto, suas props mudam)
// `var`   -> NÃO USE (escopo de função, comportamento legado)

let idade = 30;
idade = 31; // ok
const nome = 'Pedro';
// nome = 'Outro'; // erro: Assignment to constant variable

// -- 2) Tipos primitivos -------------------------------------------------------
const texto = 'string';        // string
const inteiro = 42;            // number (não há int/float separado)
const decimal = 3.14;          // number
const verdadeiro = true;       // boolean
const nada = null;             // null  (intencionalmente vazio)
const indef = undefined;       // undefined (não atribuído)
const id = Symbol('id');       // symbol (raro, usado para chaves únicas)
const grande = 9007199254740993n; // bigint (números > Number.MAX_SAFE_INTEGER)

console.log(typeof texto, typeof inteiro, typeof verdadeiro, typeof nada);
// Curiosidade famosa: typeof null === 'object' (bug histórico do JS)

// -- 3) Template strings -------------------------------------------------------
const saudacao = `Olá, ${nome}! Você tem ${idade} anos.`;
console.log(saudacao);

// Multilinha sem `\n`:
const bloco = `linha 1
linha 2
linha 3`;
console.log(bloco);

// -- 4) Operadores úteis -------------------------------------------------------
// Igualdade: SEMPRE prefira === e !== (compara tipo + valor)
console.log(1 === '1');  // false
console.log(1 == '1');   // true  (faz coerção; evite)

// Nullish coalescing (??): usa o segundo se o primeiro for null/undefined
const porta = process.env.PORT ?? 3000;
console.log('porta =', porta);

// Optional chaining (?.): acessa propriedade sem quebrar se for null/undefined
const usuario = { perfil: { nome: 'Ana' } };
console.log(usuario?.perfil?.nome);     // 'Ana'
console.log(usuario?.endereco?.rua);    // undefined (não quebra)

// -- 5) Truthy/Falsy -----------------------------------------------------------
// Falsy: false, 0, -0, 0n, '', null, undefined, NaN
// Tudo o resto é truthy (inclusive '0', [] e {}!).
if ([]) console.log('array vazio é truthy!');
if ({}) console.log('objeto vazio é truthy!');

// -- Mini-desafio (faça mentalmente) -------------------------------------------
// O que cada linha imprime?
//   console.log(0 ?? 'fallback'); // 0
//   console.log('' || 'fallback'); // 'fallback'
//   console.log(null ?? undefined ?? 'ok'); // 'ok'
// Respostas no fim do arquivo.

// =============================================================================
// Respostas: 0  | 'fallback' | 'ok'
// =============================================================================
