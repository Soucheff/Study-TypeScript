// =============================================================================
// Aula 04 — Uniões, literais e narrowing
// -----------------------------------------------------------------------------
// Union types (`A | B`), literal types (`'admin' | 'user'`) e como o TS estreita
// (narrow) o tipo dentro de blocos condicionais.
// =============================================================================
export {};

// -----------------------------------------------------------------------------
// 1) Union type — "isto OU aquilo"
// -----------------------------------------------------------------------------
type ID = string | number;

function imprimirId(id: ID) {
  // Você só pode usar operações COMUNS aos dois tipos sem narrowing.
  // .toString() existe em string e number, então funciona:
  console.log(id.toString());

  // .toUpperCase() só existe em string — TS bloqueia até narrowing:
  // console.log(id.toUpperCase()); // ❌

  if (typeof id === 'string') {
    console.log(id.toUpperCase()); // ✅ aqui id é string
  } else {
    console.log(id.toFixed(2));    // ✅ aqui id é number
  }
}
imprimirId('abc');
imprimirId(42);

// -----------------------------------------------------------------------------
// 2) Literal types — strings/números específicos como tipo
// -----------------------------------------------------------------------------
type Direcao = 'norte' | 'sul' | 'leste' | 'oeste';

function mover(d: Direcao) {
  console.log(`movendo para ${d}`);
}
mover('norte');
// mover('cima'); // ❌ não é uma das literais permitidas

// Literais são úteis em vez de strings mágicas espalhadas pelo código.
// `as const` (ver Aula 02) também produz literais.

// -----------------------------------------------------------------------------
// 3) Narrowing — formas de estreitar tipos
// -----------------------------------------------------------------------------

// (a) typeof — para primitivos
function tamanho(x: string | number): number {
  return typeof x === 'string' ? x.length : x;
}

// (b) instanceof — para classes
function imprimirData(x: Date | string) {
  if (x instanceof Date) return x.toISOString();
  return x;
}

// (c) `in` — checa propriedade
type Peixe = { nadar: () => void };
type Passaro = { voar: () => void };
function moverAnimal(a: Peixe | Passaro) {
  if ('nadar' in a) a.nadar();
  else a.voar();
}

// (d) Igualdade restringe literais e null/undefined
function lidar(s: string | null) {
  if (s === null) return 'sem valor';
  return s.toUpperCase(); // s é string aqui
}

// (e) Truthiness — cuidado com 0, '' e false
function processar(s?: string) {
  if (s) {
    // s é string aqui (não undefined, não '')
    return s.toUpperCase();
  }
  return '';
}

console.log(tamanho('abc'), tamanho(42));
console.log(imprimirData(new Date()));
console.log(lidar(null), lidar('oi'));
console.log(processar(), processar('hi'));

// -----------------------------------------------------------------------------
// 4) Discriminated unions — o padrão MAIS importante
// -----------------------------------------------------------------------------
// Adicione uma propriedade literal "discriminadora" em cada variante.
// O TS usa essa propriedade para estreitar automaticamente.

type Resposta =
  | { status: 'ok'; dados: string }
  | { status: 'erro'; mensagem: string };

function lidarResposta(r: Resposta) {
  if (r.status === 'ok') {
    console.log('Dados:', r.dados);    // r.dados existe aqui
  } else {
    console.log('Erro:', r.mensagem);  // r.mensagem existe aqui
  }
}
lidarResposta({ status: 'ok', dados: 'tudo certo' });
lidarResposta({ status: 'erro', mensagem: 'falhou' });

// -----------------------------------------------------------------------------
// 5) Exhaustiveness check com `never`
// -----------------------------------------------------------------------------
// Garante em tempo de compilação que você cobriu TODOS os casos da union.
// Se alguém adicionar uma variante nova, o `never` vai reclamar.

function area(forma: { tipo: 'quadrado'; lado: number } | { tipo: 'circulo'; raio: number }) {
  switch (forma.tipo) {
    case 'quadrado': return forma.lado ** 2;
    case 'circulo':  return Math.PI * forma.raio ** 2;
    default: {
      const _exhaustive: never = forma; // erro se faltar uma variante
      return _exhaustive;
    }
  }
}
console.log(area({ tipo: 'quadrado', lado: 4 }));
console.log(area({ tipo: 'circulo', raio: 3 }));
