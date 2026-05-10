// =============================================================================
// Aula 05 — Funções tipadas
// -----------------------------------------------------------------------------
// Anotação de parâmetros e retorno, parâmetros opcionais e defaults, rest,
// overloads, e as diferenças entre void/undefined/never.
// =============================================================================
export {};

// -----------------------------------------------------------------------------
// 1) Anotação básica
// -----------------------------------------------------------------------------
function somar(a: number, b: number): number {
  return a + b;
}
console.log(somar(2, 3));

// O retorno geralmente pode ser inferido. Anote SEMPRE em APIs públicas para
// "travar" o contrato — assim, mudar o corpo não muda silenciosamente o tipo
// de retorno e quebra quem chama.

// -----------------------------------------------------------------------------
// 2) Parâmetros opcionais e defaults
// -----------------------------------------------------------------------------
function saudar(nome: string, prefixo?: string): string {
  return `${prefixo ?? 'Olá'}, ${nome}`;
}
saudar('Ana');
saudar('Ana', 'Bom dia');

// Default value também torna o parâmetro opcional do ponto de vista do chamador:
function potencia(base: number, expoente = 2): number {
  return base ** expoente;
}
console.log(potencia(3));     // 9
console.log(potencia(3, 3));  // 27

// Parâmetros opcionais devem vir DEPOIS dos obrigatórios.

// -----------------------------------------------------------------------------
// 3) Rest parameters
// -----------------------------------------------------------------------------
function somarTodos(...numeros: number[]): number {
  return numeros.reduce((acc, n) => acc + n, 0);
}
console.log(somarTodos(1, 2, 3, 4));

// -----------------------------------------------------------------------------
// 4) Function types e arrow functions
// -----------------------------------------------------------------------------
type Comparador<T> = (a: T, b: T) => number;

const compararNumeros: Comparador<number> = (a, b) => a - b;
console.log([3, 1, 2].sort(compararNumeros));

// Sintaxe inline para callbacks:
function aplicar(n: number, f: (x: number) => number): number {
  return f(n);
}
console.log(aplicar(5, x => x * 10));

// -----------------------------------------------------------------------------
// 5) void vs undefined vs never
// -----------------------------------------------------------------------------
// void   — "esta função não retorna nada útil". O chamador não deve usar o retorno.
// undefined — pode ser literalmente o valor undefined.
// never  — a função NUNCA retorna (lança erro ou loop infinito).

function logar(msg: string): void {
  console.log(msg);
  // pode ter `return;` mas não `return valor;`
}

function falha(msg: string): never {
  throw new Error(msg);
}

// Detalhe importante: `void` em um TIPO de callback é mais permissivo do que
// parece. Significa "ignoro qualquer retorno", não "deve retornar undefined".
// Por isso `[1,2,3].forEach(x => arr.push(x))` compila — o `push` retorna
// number, mas o callback do forEach declara retorno `void`.

// -----------------------------------------------------------------------------
// 6) Overloads — múltiplas assinaturas
// -----------------------------------------------------------------------------
// Você declara várias assinaturas e UMA implementação que cobre todas.
function len(x: string): number;
function len(x: unknown[]): number;
function len(x: string | unknown[]): number {
  return x.length;
}
console.log(len('abcde'));
console.log(len([1, 2, 3]));

// Use overload com moderação. Muitas vezes uma união simples resolve melhor.

// -----------------------------------------------------------------------------
// 7) Type guards (user-defined)
// -----------------------------------------------------------------------------
// Função cujo retorno tipo `parametro is Tipo` ensina o TS a estreitar.
function ehString(v: unknown): v is string {
  return typeof v === 'string';
}

function processar(x: unknown) {
  if (ehString(x)) {
    console.log(x.toUpperCase()); // x é string aqui
  }
}
processar('teste');
