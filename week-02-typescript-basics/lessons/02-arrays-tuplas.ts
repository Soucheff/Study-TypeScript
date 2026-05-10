// =============================================================================
// Aula 02 — Arrays e tuplas
// -----------------------------------------------------------------------------
// Arrays tipados, tuplas (arrays de comprimento e tipo fixos por posição),
// readonly, e o que muda com `noUncheckedIndexedAccess`.
// =============================================================================
export {};

// -----------------------------------------------------------------------------
// 1) Duas sintaxes para arrays
// -----------------------------------------------------------------------------
const numeros: number[] = [1, 2, 3];
const nomes: Array<string> = ['Ana', 'Bruno'];
// As duas formas são equivalentes. `T[]` é a mais comum.

// -----------------------------------------------------------------------------
// 2) Inferência em arrays
// -----------------------------------------------------------------------------
const inferido = [1, 2, 3];        // number[]
const misto = [1, 'dois', true];   // (string | number | boolean)[]
const vazio = [];                  // any[] — inferência fraca
//                ↑ evite: anote `: number[] = []` quando vazio

// -----------------------------------------------------------------------------
// 3) Tuplas — comprimento e tipo fixos por posição
// -----------------------------------------------------------------------------
// Sem tupla, [string, number] seria interpretado como (string|number)[].
const par: [string, number] = ['Ana', 30];
const [n, i] = par; // n: string, i: number
console.log(n, i);

// Tuplas com nome de campo (apenas documentação, não acessível como prop):
const ponto: [x: number, y: number] = [10, 20];

// Tupla com elemento opcional ou rest:
type RGB = [r: number, g: number, b: number, alpha?: number];
const cor: RGB = [255, 0, 128];
const cor2: RGB = [255, 0, 128, 0.5];

// -----------------------------------------------------------------------------
// 4) readonly — array imutável em nível de tipo
// -----------------------------------------------------------------------------
const semCobranca: readonly number[] = [1, 2, 3];
// semCobranca.push(4); // ❌ não existe `.push` em readonly array
// semCobranca[0] = 99; // ❌ index signature é readonly

// `as const` cria uma tupla readonly de literais — útil para constantes:
const cores = ['vermelho', 'verde', 'azul'] as const;
// tipo: readonly ['vermelho', 'verde', 'azul']
// cores[0] é literalmente 'vermelho', não string

// -----------------------------------------------------------------------------
// 5) noUncheckedIndexedAccess (ligado em nosso tsconfig)
// -----------------------------------------------------------------------------
// Sem essa flag: `arr[i]` tem tipo `T`. Mas se i estiver fora dos limites,
// em runtime você recebe `undefined` — e o tipo MENTIU.
// Com a flag: `arr[i]` tem tipo `T | undefined`. Você é forçado a checar.
const lista: number[] = [10, 20, 30];
const primeiro = lista[0]; // tipo: number | undefined
if (primeiro !== undefined) {
  console.log(primeiro + 1); // ✅
}

// Com tupla, o acesso por índice constante é seguro (TS sabe os índices):
const tupla: [string, number] = ['x', 1];
const a: string = tupla[0]; // ✅ não fica `string | undefined`

// -----------------------------------------------------------------------------
// 6) Métodos comuns mantêm os tipos
// -----------------------------------------------------------------------------
const dobrados = numeros.map(x => x * 2);     // number[]
const filtrados = numeros.filter(x => x > 1); // number[]
const total = numeros.reduce((acc, x) => acc + x, 0); // number
console.log(dobrados, filtrados, total);
