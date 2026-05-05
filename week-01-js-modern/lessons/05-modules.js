// =============================================================================
// Semana 1 · Aula 05 — Módulos ES (import/export)
// -----------------------------------------------------------------------------
// Como rodar:    node week-01-js-modern/lessons/05-modules.js
// Pré-requisito: package.json com "type": "module"  ✓ (já configurado na raiz)
// =============================================================================

// 1) Named imports — entre chaves, MESMO nome do export.
import { somar, media, PI } from './_modules/math.js';

// 2) Default import — qualquer nome, sem chaves.
import multiplicar from './_modules/math.js';

// 3) Combinando default + named no mesmo import:
import multiplicarTbm, { somar as somarTbm } from './_modules/math.js';

// 4) Namespace import — pega tudo num objeto.
import * as strings from './_modules/strings.js';

console.log(somar(2, 3));                  // 5
console.log(multiplicar(4, 5));            // 20
console.log(media([10, 20, 30]));          // 20
console.log('PI:', PI);
console.log(strings.capitalize('pedro'));  // 'Pedro'
console.log(strings.reverter('TypeScript'));

// Notas importantes:
// - Em Node com "type": "module", a EXTENSÃO `.js` no import é OBRIGATÓRIA.
// - `import` é estático: deve estar no topo do arquivo. Para imports dinâmicos
//   condicionais, use `await import('./modulo.js')` (top-level await funciona
//   em arquivos .mjs / type:module).
// - CommonJS (require/module.exports) é o sistema antigo. TypeScript moderno
//   usa ES Modules (este aqui) e foi nesse modelo que React/Nest evoluíram.
