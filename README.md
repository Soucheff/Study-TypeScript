# Study-TypeScript

Plano de estudo **TypeScript fullstack** em 12 semanas. Cada semana tem `lessons/` (conteúdo comentado) e `exercises/` (prática com testes).

## Pré-requisitos

- Node.js **>= 20** (`node -v`)
- npm (já vem com o Node)
- Editor: VS Code

## Como rodar

Clonar e instalar:

```powershell
git clone <url-do-repo> Study-TypeScript
cd Study-TypeScript
npm install
```

Executar uma aula:

```powershell
node week-01-js-modern/lessons/01-basics.js
# Para arquivos .ts (semana 2 em diante):
npx tsx week-02-typescript-basics/lessons/01-tipos-primitivos.ts
```

Rodar os testes:

```powershell
npm test                # roda todas as semanas
npm run test:week1      # apenas semana 1 (.js)
npm run test:week2      # apenas semana 2 (.ts)
npm run typecheck       # checagem estática de tipos (sem rodar)
```

> Os exercícios usam o test runner nativo do Node (`node --test`).
> A semana 2+ usa `tsx` para rodar `.ts` direto, sem build step.

## Estrutura

```
week-01-js-modern/
  lessons/        # 01-basics, 02-functions, 03-arrays, 04-objects, 05-modules
  exercises/      # 15 exercícios (fizzbuzz, palíndromo, carrinho, etc.)
week-02-typescript-basics/
  lessons/        # 01-tipos-primitivos, 02-arrays-tuplas, 03-objetos-interfaces, 04-unioes-literais, 05-funcoes
  exercises/      # 10 exercícios tipados
tsconfig.json     # strict + noUncheckedIndexedAccess
```

## Roadmap (12 semanas)

| Semana | Tema |
| ------ | ---- |
| 01 | JavaScript moderno (ES2015+) |
| 02 | TypeScript — tipos básicos |
| 03 | TypeScript — tipos avançados (generics, utility types) |
| 04 | Node.js + módulos + ferramentas |
| 05 | APIs HTTP com Express/Fastify |
| 06 | Banco de dados (SQL + ORM) |
| 07 | Testes (unit + integração) |
| 08 | Frontend — React + TS |
| 09 | Estado, formulários, data fetching |
| 10 | Autenticação e segurança |
| 11 | Deploy + CI/CD |
| 12 | Projeto final fullstack |

## Convenções

- `lessons/` é leitura comentada — rode com `node` e leia o arquivo.
- `exercises/` é prática — implemente a função e os testes inline validam.
- Sempre prefira `const`, `===`, e funções puras.

## Scripts

| Script | O que faz |
| ------ | --------- |
| `npm test` | Roda todos os testes (semanas 1 e 2) |
| `npm run test:week1` | Apenas testes da semana 1 (.js) |
| `npm run test:week2` | Apenas testes da semana 2 (.ts via tsx) |
| `npm run typecheck` | Checa todos os arquivos `.ts` com `tsc --noEmit` |
