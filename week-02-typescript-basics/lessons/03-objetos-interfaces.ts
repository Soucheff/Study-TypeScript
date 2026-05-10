// =============================================================================
// Aula 03 — Objetos, interfaces e type aliases
// -----------------------------------------------------------------------------
// Como modelar objetos em TypeScript: object types, `interface`, `type alias`,
// propriedades opcionais, readonly, index signatures.
// =============================================================================
export {};

// -----------------------------------------------------------------------------
// 1) Object type inline
// -----------------------------------------------------------------------------
function saudar(pessoa: { nome: string; idade: number }) {
  return `Olá, ${pessoa.nome} (${pessoa.idade})`;
}
console.log(saudar({ nome: 'Ana', idade: 30 }));

// Inline funciona, mas se você usar a mesma forma em vários lugares,
// extraia para um nome.

// -----------------------------------------------------------------------------
// 2) `interface` vs `type`
// -----------------------------------------------------------------------------
// Ambos descrevem a forma de um objeto. Diferenças práticas:
// - `interface` pode ser estendida com novas propriedades em outra declaração
//   (declaration merging). Útil para extender libs externas.
// - `type` aceita unions, intersections, tuplas, mapped types, conditional types.
// - Recomendação geral: use `interface` para formas de objetos públicas;
//   use `type` para unions/utilitários/forms compostas.

interface Pessoa {
  nome: string;
  idade: number;
}

type Produto = {
  nome: string;
  preco: number;
};

const ana: Pessoa = { nome: 'Ana', idade: 30 };
const cafe: Produto = { nome: 'Café', preco: 12 };
console.log(ana, cafe);

// -----------------------------------------------------------------------------
// 3) Propriedades opcionais e readonly
// -----------------------------------------------------------------------------
interface Usuario {
  readonly id: number;     // não pode ser reatribuída após criação
  nome: string;
  email?: string;          // opcional — pode ser omitida ou ser undefined
}

const u: Usuario = { id: 1, nome: 'Pedro' };
// u.id = 2; // ❌ readonly
u.nome = 'Pedro Silva'; // ✅

// Cuidado: `readonly` é apenas em nível de tipo. Em runtime você pode mutar.

// -----------------------------------------------------------------------------
// 4) Estender interfaces / interseções
// -----------------------------------------------------------------------------
interface Animal {
  nome: string;
}
interface Cachorro extends Animal {
  raca: string;
}
const rex: Cachorro = { nome: 'Rex', raca: 'Labrador' };

// Equivalente com `type` usa interseção (`&`):
type AnimalT = { nome: string };
type CachorroT = AnimalT & { raca: string };
const bob: CachorroT = { nome: 'Bob', raca: 'Poodle' };

console.log(rex, bob);

// -----------------------------------------------------------------------------
// 5) Index signatures — chaves dinâmicas
// -----------------------------------------------------------------------------
// Quando você não sabe os nomes das chaves de antemão (ex: dicionário).
interface DicionarioDeNumeros {
  [palavra: string]: number;
}
const contagem: DicionarioDeNumeros = { gato: 3, cachorro: 1 };
contagem.peixe = 2;

// Com `noUncheckedIndexedAccess`, o acesso retorna T | undefined:
const c = contagem.coelho; // tipo: number | undefined

// Use `Record<K, V>` quando as chaves forem conhecidas:
type StatusContagem = Record<'ativo' | 'inativo' | 'banido', number>;
const stats: StatusContagem = { ativo: 10, inativo: 2, banido: 0 };
console.log(stats);

// -----------------------------------------------------------------------------
// 6) Excess property check
// -----------------------------------------------------------------------------
// Em literais de objeto, o TS reclama de propriedades extras:
// const errado: Pessoa = { nome: 'X', idade: 1, sobrenome: 'Y' }; // ❌
// (Mas se você passar via variável, ele relaxa — é "duck typing".)
