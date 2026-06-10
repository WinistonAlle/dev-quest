# Spec — Passada de Qualidade (Sub-projeto 1)

**Data:** 2026-06-10
**Status:** Aprovada
**Contexto:** Planos 1–3 completos. Antes de iniciar o Plano 4 (sprites LPC), estabilizar a base: suite Jest quebrada, mudanças sem commit e revisão de código pendente.

## Problema

1. A suite principal do Jest está quebrada: as 6 suites falham com `[BABEL] .plugins is not a valid Plugin property` vindo de `@react-native/jest-preset`.
   - **Causa raiz diagnosticada:** `nativewind/babel` exporta um *preset* (objeto com `.plugins`), mas `babel.config.js` o declara dentro de `plugins:`. Config correta do NativeWind v4 o coloca em `presets:`.
   - Os testes de lógica pura (`jest.game.config.js`, 44 testes) passam — o problema é só na config com `jest-expo`.
2. Mudanças sem commit: `@expo/vector-icons` adicionado ao `package.json`/lock, `CLAUDE.md` atualizado, `docs/superpowers/plans/2026-06-09-plan-2-core-loop.md` untracked.
3. O código dos planos 1–3 nunca passou por uma revisão dedicada.

## Escopo (profundidade média — decisão do usuário)

### 1. Consertar a suite Jest (causa raiz, não workaround)

- Mover `nativewind/babel` de `plugins:` para `presets:` em `babel.config.js`.
- Adicionar `jsxImportSource: 'nativewind'` ao `babel-preset-expo`, conforme docs oficiais do NativeWind v4.
- Resolver erros em cascata se surgirem (ex.: o preset referencia `react-native-worklets/plugin` — instalar ou mockar conforme necessário).
- **Critério de sucesso:** `npx jest` verde (6 suites, 44 testes) **e** `npx expo start --web` sobe sem erro (a config de babel afeta o app, não só os testes).

### 2. Commitar pendências (commits separados)

- `package.json` + `package-lock.json` (`@expo/vector-icons`).
- `CLAUDE.md` atualizado.
- Doc do plano 2 (untracked).

### 3. Revisão de código dos planos 1–3 com correções

Leitura focada nos pontos de maior risco:

- `lib/game/completion.ts` — as 3 queries sequenciais (idempotência, tratamento de erro parcial).
- Hooks (`useHabits`, `useTodos`, `useShop`, `useProfile`, `useEquipped`, `useAchievements`) — race conditions, cleanup de subscriptions, estados de erro.
- Fluxo de auth/onboarding.
- Telas do `app/`.

**Regras:**
- Corrigir apenas bugs reais e problemas concretos.
- Correção de lógica → teste antes do fix (TDD).
- Commits pequenos, um por correção.

### 4. Verificação final

- Suite completa verde.
- App abre no browser sem erro de console no boot.

## Fora de escopo

- Migração/unificação de estilo (NativeWind vs inline é decisão documentada e intencional).
- Refatorações estruturais sem bug associado.
- Qualquer item do Plano 4 em diante (sprites, UX, mecânicas).
