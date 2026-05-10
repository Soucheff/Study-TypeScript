// =============================================================================
// Aula 01 — Tipos primitivos
// -----------------------------------------------------------------------------
// TypeScript adiciona um sistema de tipos estático ao JavaScript. Os tipos são
// verificados em tempo de compilação; em tempo de execução o código é JS puro.
// Esta aula cobre os tipos primitivos: string, number, boolean, null, undefined,
// bigint, symbol — além de any/unknown/never e inferência.
// =============================================================================
export {};

// -----------------------------------------------------------------------------
// 1) Anotação explícita de tipo
// -----------------------------------------------------------------------------
// A sintaxe `: tipo` após um identificador anota o tipo da variável.
const nome: string = 'Pedro';
const idade: number = 36;
const ativo: boolean = true;

console.log(nome, idade, ativo);

// -----------------------------------------------------------------------------
// 2) Inferência — deixe o compilador trabalhar
// -----------------------------------------------------------------------------
// Se você inicializa a variável, o TS infere o tipo. Anotar de novo é redundante.
const cidade = 'São Paulo'; // inferido como string
const ano = 2026;           // inferido como number
// cidade = 123; // ❌ erro — não é assignável a string

// Regra prática: NÃO anote tipos quando a inferência for óbvia. Anote em
// parâmetros de função, retornos públicos, e estruturas que precisam de contrato.

// -----------------------------------------------------------------------------
// 3) `let` vs `const` — widening
// -----------------------------------------------------------------------------
const ehConst = 'oi';   // tipo: 'oi' (literal)
let ehLet = 'oi';       // tipo: string (mais amplo, "widened")

// `const` mantém o tipo literal porque o valor não pode mudar.
// `let` faz "widening" para o tipo geral porque você poderia reatribuir.

// -----------------------------------------------------------------------------
// 4) null e undefined
// -----------------------------------------------------------------------------
// Com `strictNullChecks` (ligado por padrão em strict), null e undefined NÃO
// são assignáveis a outros tipos por acidente.
const x: string = 'ok';
// const y: string = null; // ❌ erro

// Para permitir, use union explícito:
const talvezNome: string | null = null;
const opcional: string | undefined = undefined;

// -----------------------------------------------------------------------------
// 5) any vs unknown vs never
// -----------------------------------------------------------------------------
// any   — desativa o sistema de tipos para a variável. EVITE.
// unknown — "qualquer coisa, mas você precisa estreitar antes de usar". É o
//          contrário de any em segurança.
// never — tipo vazio, usado para funções que nunca retornam ou ramos impossíveis.

const dadoQualquer: any = 42;
dadoQualquer.qualquerCoisa(); // ❌ não dá erro de tipo (mas explode em runtime)

const dadoDesconhecido: unknown = 42;
// dadoDesconhecido.qualquerCoisa(); // ❌ erro de compilação (bom!)
if (typeof dadoDesconhecido === 'number') {
  console.log(dadoDesconhecido + 1); // ✅ dentro do narrowing, é number
}

function explode(): never {
  throw new Error('nunca retorna');
}

// -----------------------------------------------------------------------------
// 6) Type assertions (`as`) — use com cautela
// -----------------------------------------------------------------------------
// "Eu, programador, garanto que esse valor é desse tipo." TS confia em você.
const valor: unknown = 'texto';
const tamanho = (valor as string).length;
console.log(tamanho);

// `as` NÃO converte. Se você mente, o erro só aparece em runtime.
// Prefira narrowing (typeof, instanceof, type guards) sempre que possível.

// -----------------------------------------------------------------------------
// 7) bigint e symbol (citados, raramente usados em apps comuns)
// -----------------------------------------------------------------------------
const grande: bigint = 9007199254740993n;
const chaveUnica: symbol = Symbol('id');
console.log(grande, chaveUnica);
