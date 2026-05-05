// =============================================================================
// Semana 1 · Aula 04 — Objetos, destructuring, spread/rest
// -----------------------------------------------------------------------------
// Como rodar:    node week-01-js-modern/lessons/04-objects.js
// Objetivo:      criar objetos, acessar/copiar, destructuring, spread
// =============================================================================

// -- 1) Objeto literal --------------------------------------------------------
const usuario = {
  id: 1,
  nome: 'Pedro',
  email: 'pedro@example.com',
  endereco: {
    cidade: 'São Paulo',
    uf: 'SP',
  },
  saudacao() {              // shorthand de método
    return `oi, ${this.nome}`;
  },
};

console.log(usuario.nome);          // dot notation
console.log(usuario['email']);      // bracket notation (útil com chave dinâmica)
console.log(usuario.saudacao());

// -- 2) Property shorthand ----------------------------------------------------
const id = 2;
const nome = 'Ana';
const novoUsuario = { id, nome }; // mesma coisa que { id: id, nome: nome }
console.log(novoUsuario);

// -- 3) Computed property names -----------------------------------------------
const chave = 'status';
const obj = { [chave]: 'ativo' };
console.log(obj); // { status: 'ativo' }

// -- 4) Object.keys / .values / .entries --------------------------------------
console.log(Object.keys(usuario));    // ['id','nome','email','endereco','saudacao']
console.log(Object.values(novoUsuario));
console.log(Object.entries(novoUsuario)); // [['id',2],['nome','Ana']]

// -- 5) Destructuring ---------------------------------------------------------
// Extraia campos do objeto em variáveis com o mesmo nome.
const { nome: nomeUsuario, email } = usuario;
console.log(nomeUsuario, email);

// Renomeando + default:
const { telefone = 'sem telefone', email: contato } = usuario;
console.log(telefone, contato);

// Destructuring aninhado:
const { endereco: { cidade } } = usuario;
console.log(cidade);

// Destructuring de array:
const cores = ['vermelho', 'verde', 'azul'];
const [primeira, , terceira] = cores;
console.log(primeira, terceira);

// Em parâmetros de função:
function exibir({ nome, email }) {
  console.log(`${nome} <${email}>`);
}
exibir(usuario);

// -- 6) Spread em objetos -----------------------------------------------------
// Útil para CLONAR (cópia rasa) e MESCLAR.
const usuarioAtualizado = { ...usuario, nome: 'Pedro H.' };
console.log(usuarioAtualizado.nome);          // 'Pedro H.'
console.log(usuario.nome);                    // 'Pedro' (original intacto!)

const padrao = { tema: 'claro', idioma: 'pt' };
const config = { ...padrao, idioma: 'en' };   // override
console.log(config); // { tema: 'claro', idioma: 'en' }

// ATENÇÃO: spread é cópia RASA. Objetos aninhados ainda são compartilhados.
const clone = { ...usuario };
clone.endereco.cidade = 'Rio'; // muta o original!
console.log(usuario.endereco.cidade); // 'Rio'  <-- pegadinha clássica

// Para clone profundo simples (sem funções/Date/etc.):
const cloneProfundo = structuredClone(usuario);
cloneProfundo.endereco.cidade = 'Curitiba';
console.log(usuario.endereco.cidade);       // 'Rio' (não mudou)
console.log(cloneProfundo.endereco.cidade); // 'Curitiba'

// -- 7) Rest em destructuring -------------------------------------------------
const { id: _id, ...semId } = novoUsuario; // pega tudo MENOS `id`
console.log(semId);

// -- Mini-desafio --------------------------------------------------------------
// Implemente `pick(obj, chaves)` que retorna um novo objeto contendo apenas as
// chaves listadas. Exemplo:
//   pick({a:1,b:2,c:3}, ['a','c']) -> {a:1, c:3}

const pick = (obj, chaves) =>
  chaves.reduce((acc, k) => {
    if (k in obj) acc[k] = obj[k];
    return acc;
  }, {});

console.log(pick({ a: 1, b: 2, c: 3 }, ['a', 'c'])); // { a: 1, c: 3 }
