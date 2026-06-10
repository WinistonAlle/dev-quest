# Quality Pass Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Estabilizar a base do Dev Quest antes do Plano 4: suite Jest verde, TypeScript limpo, bugs reais de lógica/web corrigidos, pendências commitadas.

**Architecture:** Correções pontuais sem mudança estrutural. A única mudança de interface é `completeHabit` ganhar o parâmetro `longestStreak`. Novo módulo `lib/ui/dialogs.ts` (shim cross-platform para alerts/confirms, porque `Alert.alert` é no-op no React Native Web).

**Tech Stack:** Expo SDK 56, NativeWind v4, Supabase, Jest (jest-expo + jest.game.config.js/ts-jest), TypeScript strict.

**Spec:** `docs/superpowers/specs/2026-06-10-quality-pass-design.md`

## Bugs encontrados na revisão (contexto para os tasks)

1. **babel.config.js** — `nativewind/babel` exporta um *preset* (objeto `{ plugins: [...] }`) mas está declarado em `plugins:` → todas as 6 suites do jest-expo falham com `.plugins is not a valid Plugin property`. O Metro usa o mesmo babel.config, então o app web também é afetado.
2. **typescript@5.3.3** é velho demais para o `tsconfig.base.json` do Expo SDK 56 (`module: "preserve"` exige TS ≥ 5.4) → `npx tsc --noEmit` falha na config antes de checar código.
3. **3 erros de tipo reais** (visíveis com tsc): `useHabits.ts:71` (early-return sem `newAchievements`), `useShop.ts:62/82` (tipo de retorno do `buy` sem `newAchievements`), `useAchievements.ts:63-67` (cast inválido do join `items(slot)`).
4. **`completion.ts:42-46`** — `longest_streak` é sobrescrito com o streak atual: usuário com recorde 30 que quebra o streak e completa de novo fica com recorde 1.
5. **`completion.ts:33-40`** — erro do INSERT em `habit_completions` é ignorado. Se a unique constraint disparar (estado local desatualizado), o código segue e premia coins/XP de novo — a idempotência documentada não existe de fato.
6. **`completion.ts`** — `profiles.level` nunca é atualizado (só `useProfile.addReward` atualiza, e `addReward` é código morto sem nenhum caller). Consequências: conquista `senior_dev` nunca desbloqueia (checker lê `profiles.level`) e a loja trava itens com `required_level` pra sempre (`shop.tsx:136` lê `profile.level`).
7. **`completion.ts:60`** — `profiles.streak_days` (streak global, usado pelas conquistas `code_streak`/`no_days_off` e pela StatsBar) recebe o streak **individual do hábito**. Completar um hábito novo zera o streak global exibido.
8. **`Alert.alert` é no-op no React Native Web** — 20+ usos em 8 arquivos. No browser: logout não confirma, deletar hábito/tarefa não funciona, comprar item não funciona, erros de login/registro são silenciosos, conquistas desbloqueadas não aparecem.
9. **`useHabits.complete`** — não atualiza `current_streak` do hábito no estado local; o card mostra streak velho até refetch.
10. **`useShop.buy:66-75`** — debita as moedas ANTES de inserir o item; se o insert falhar, o usuário perde moedas sem receber o item. Ordem invertida.
11. **`useProfile.addReward`** — código morto (risco de premiação dupla se alguém usar). Remover.

---

### Task 1: Consertar babel.config.js e deixar a suite jest-expo verde

**Files:**
- Modify: `babel.config.js`

- [ ] **Step 1: Corrigir o babel.config.js**

Substituir o conteúdo inteiro de `babel.config.js` por:

```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
  };
};
```

(`nativewind/babel` sai de `plugins:` e vira preset, conforme docs do NativeWind v4.)

- [ ] **Step 2: Rodar a suite completa**

Run: `npx jest 2>&1 | tail -10`
Expected: `Test Suites: 6 passed, 6 total` / `Tests: 44 passed`

**Se falhar com `Cannot find module 'react-native-worklets/plugin'`** (o preset do nativewind referencia esse plugin): rodar `npx expo install react-native-worklets` e repetir o Step 2.

**Se falhar com outro erro de transform:** investigar antes de prosseguir — não fazer workaround na config do jest; a causa raiz deve ficar no babel.config.js.

- [ ] **Step 3: Rodar também a config de game (regressão)**

Run: `npx jest --config jest.game.config.js 2>&1 | tail -5`
Expected: `Test Suites: 6 passed` / `Tests: 44 passed`

- [ ] **Step 4: Commit**

```bash
git add babel.config.js package.json package-lock.json
git commit -m "fix: move nativewind/babel from plugins to presets (broken jest-expo suite)"
```

(Incluir package.json/lock no add só se o Step 2 tiver instalado `react-native-worklets`; caso contrário `git add babel.config.js` apenas. **Atenção:** package.json também tem o diff pendente de `@expo/vector-icons` — se for o caso, commitar o vector-icons primeiro via Task 2 ou usar `git add -p`. Ordem recomendada: rodar Task 2/Step 1 antes deste commit se houver conflito de staging.)

---

### Task 2: Commitar pendências

**Files:**
- Commit: `package.json`, `package-lock.json`, `CLAUDE.md`, `docs/superpowers/plans/2026-06-09-plan-2-core-loop.md`

- [ ] **Step 1: Commitar dependência @expo/vector-icons**

```bash
git add package.json package-lock.json
git commit -m "chore: add @expo/vector-icons dependency"
```

- [ ] **Step 2: Commitar CLAUDE.md atualizado**

```bash
git add CLAUDE.md
git commit -m "docs: update CLAUDE.md with plans 1-3 status and architecture notes"
```

- [ ] **Step 3: Commitar o doc do plano 2 (untracked)**

```bash
git add docs/superpowers/plans/2026-06-09-plan-2-core-loop.md
git commit -m "docs: add plan 2 core loop document"
```

- [ ] **Step 4: Conferir working tree limpo (exceto arquivos deste plano)**

Run: `git status --short`
Expected: nenhum arquivo modificado pendente (o doc deste plano já estará commitado).

---

### Task 3: Atualizar TypeScript para a versão do Expo SDK 56

**Files:**
- Modify: `package.json` (devDependency `typescript`)

- [ ] **Step 1: Instalar a versão recomendada pelo Expo**

Run: `npx expo install typescript -- --save-dev`
Expected: typescript atualizado para ~5.9.x no package.json.

- [ ] **Step 2: Verificar que o tsc agora processa a config**

Run: `npx tsc --noEmit 2>&1 | head -20`
Expected: o erro `TS6046 Argument for '--module' option` em `node_modules/expo/tsconfig.base.json` **sumiu**. Restam apenas os erros de código em `lib/hooks/useAchievements.ts`, `lib/hooks/useHabits.ts` e `lib/hooks/useShop.ts` (serão corrigidos no Task 4).

- [ ] **Step 3: Regressão dos testes**

Run: `npx jest 2>&1 | tail -5`
Expected: 6 suites verdes (ts-jest do jest.game.config usa tsconfig inline, não é afetado).

- [ ] **Step 4: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: upgrade typescript to expo sdk 56 recommended version"
```

---

### Task 4: Zerar os erros de tipo

**Files:**
- Modify: `lib/hooks/useAchievements.ts:63-67`
- Modify: `lib/hooks/useHabits.ts:71`
- Modify: `lib/hooks/useShop.ts:62`

- [ ] **Step 1: Corrigir o typing do join em useAchievements.ts**

Substituir as linhas 63–67 (o bloco `const ownedSetupSlots = new Set<string>(...)`) por:

```ts
  const SETUP_SLOTS = ['monitor', 'keyboard', 'chair', 'desk', 'environment', 'peripherals'];
  const ownedSetupSlots = new Set<string>();
  type UserItemRow = { items: { slot: string } | { slot: string }[] | null };
  for (const row of (userItemsRes.data ?? []) as unknown as UserItemRow[]) {
    const joined = row.items;
    const slots = Array.isArray(joined) ? joined.map(i => i.slot) : joined ? [joined.slot] : [];
    for (const slot of slots) {
      if (SETUP_SLOTS.includes(slot)) ownedSetupSlots.add(slot);
    }
  }
```

(O supabase-js sem tipos gerados infere o join `items(slot)` como array; em runtime um FK many-to-one retorna objeto. O código acima aceita os dois formatos — o import de `Slot` na linha 5 fica sem uso, remover `import type { Slot } from '@/lib/game/types';`.)

- [ ] **Step 2: Corrigir o early-return de useHabits.complete (linha 71)**

```ts
    if (!userId) return { reward: { coins: 0, xp: 0, streakBonus: false }, alreadyDoneToday: true, newStreak: 0, newAchievements: [] as Achievement[] };
```

- [ ] **Step 3: Corrigir o tipo de retorno do callback buy em useShop.ts (linha 62)**

```ts
    async (item: Item, currentCoins: number): Promise<{ success: boolean; error?: string; newAchievements?: Achievement[] }> => {
```

- [ ] **Step 4: Verificar tsc limpo**

Run: `npx tsc --noEmit`
Expected: exit 0, nenhuma saída.

- [ ] **Step 5: Regressão dos testes**

Run: `npx jest 2>&1 | tail -5`
Expected: 6 suites verdes.

- [ ] **Step 6: Commit**

```bash
git add lib/hooks/useAchievements.ts lib/hooks/useHabits.ts lib/hooks/useShop.ts
git commit -m "fix: resolve typescript errors in achievement join typing and hook return types"
```

---

### Task 5: Corrigir bugs de lógica em completion.ts (TDD)

**Files:**
- Create: `__tests__/lib/game/completion.test.ts`
- Modify: `lib/game/completion.ts`
- Modify: `lib/hooks/useHabits.ts:73` (call site ganha `habit.longest_streak`)

Bugs cobertos: longest_streak sobrescrito (#4), INSERT sem checagem de erro (#5), `profiles.level` nunca atualizado (#6), streak global recebendo streak do hábito (#7).

- [ ] **Step 1: Escrever os testes que falham**

Criar `__tests__/lib/game/completion.test.ts`:

```ts
import { SupabaseClient } from '@supabase/supabase-js';
import { completeHabit, completeTodo } from '@/lib/game/completion';

const today = new Date().toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

interface MockCall { table: string; method: string; payload?: unknown }

interface MockOptions {
  insertError?: { code: string; message: string } | null;
  updateError?: { code: string; message: string } | null;
  profileData?: Record<string, unknown> | null;
}

function createMockSupabase(opts: MockOptions = {}) {
  const calls: MockCall[] = [];
  const from = (table: string) => ({
    insert: (payload: unknown) => {
      calls.push({ table, method: 'insert', payload });
      return Promise.resolve({ error: opts.insertError ?? null });
    },
    update: (payload: unknown) => ({
      eq: () => {
        calls.push({ table, method: 'update', payload });
        return Promise.resolve({ error: opts.updateError ?? null });
      },
    }),
    select: () => ({
      eq: () => ({
        single: () => {
          calls.push({ table, method: 'select' });
          return Promise.resolve({ data: opts.profileData ?? null, error: null });
        },
      }),
    }),
  });
  return { supabase: { from } as unknown as SupabaseClient, calls };
}

const baseProfile = { xp: 0, coins: 0, streak_days: 0, last_completion_date: null };

function updatePayload(calls: MockCall[], table: string): Record<string, unknown> {
  const call = calls.find(c => c.table === table && c.method === 'update');
  expect(call).toBeDefined();
  return call!.payload as Record<string, unknown>;
}

describe('completeHabit', () => {
  it('preserva longest_streak quando o recorde é maior que o streak novo', async () => {
    const { supabase, calls } = createMockSupabase({ profileData: { ...baseProfile } });
    await completeHabit(supabase, 'u1', 'h1', 'medium', 2, 30, yesterday);
    const habits = updatePayload(calls, 'habits');
    expect(habits.current_streak).toBe(3);
    expect(habits.longest_streak).toBe(30);
  });

  it('atualiza longest_streak quando o streak novo passa o recorde', async () => {
    const { supabase, calls } = createMockSupabase({ profileData: { ...baseProfile } });
    await completeHabit(supabase, 'u1', 'h1', 'medium', 2, 2, yesterday);
    expect(updatePayload(calls, 'habits').longest_streak).toBe(3);
  });

  it('retorna alreadyDoneToday sem premiar quando o INSERT viola a unique constraint', async () => {
    const { supabase, calls } = createMockSupabase({
      insertError: { code: '23505', message: 'duplicate key' },
    });
    const result = await completeHabit(supabase, 'u1', 'h1', 'medium', 5, 5, yesterday);
    expect(result.alreadyDoneToday).toBe(true);
    expect(result.reward.coins).toBe(0);
    expect(calls.filter(c => c.method === 'update')).toHaveLength(0);
  });

  it('lança erro quando o INSERT falha por outro motivo', async () => {
    const { supabase } = createMockSupabase({
      insertError: { code: '42501', message: 'permission denied' },
    });
    await expect(completeHabit(supabase, 'u1', 'h1', 'medium', 0, 0, null))
      .rejects.toThrow('permission denied');
  });

  it('atualiza profiles.level a partir do novo XP', async () => {
    // hábito medium = 30 XP; 95 + 30 = 125 XP => nível 2 (limiar: 100)
    const { supabase, calls } = createMockSupabase({
      profileData: { ...baseProfile, xp: 95 },
    });
    await completeHabit(supabase, 'u1', 'h1', 'medium', 0, 0, null);
    const profiles = updatePayload(calls, 'profiles');
    expect(profiles.xp).toBe(125);
    expect(profiles.level).toBe(2);
  });

  it('calcula o streak global do perfil, não copia o streak do hábito', async () => {
    // hábito novo (streak vira 1), mas o perfil tem streak global 10 com atividade ontem => 11
    const { supabase, calls } = createMockSupabase({
      profileData: { ...baseProfile, streak_days: 10, last_completion_date: yesterday },
    });
    await completeHabit(supabase, 'u1', 'h1', 'easy', 0, 0, null);
    expect(updatePayload(calls, 'profiles').streak_days).toBe(11);
  });

  it('mantém o streak global quando já houve atividade hoje', async () => {
    const { supabase, calls } = createMockSupabase({
      profileData: { ...baseProfile, streak_days: 10, last_completion_date: today },
    });
    await completeHabit(supabase, 'u1', 'h1', 'easy', 0, 0, null);
    expect(updatePayload(calls, 'profiles').streak_days).toBe(10);
  });
});

describe('completeTodo', () => {
  it('lança erro quando o UPDATE do todo falha', async () => {
    const { supabase } = createMockSupabase({
      updateError: { code: '42501', message: 'permission denied' },
    });
    await expect(completeTodo(supabase, 'u1', 't1', 'easy')).rejects.toThrow('permission denied');
  });

  it('atualiza profiles.level a partir do novo XP', async () => {
    // todo medium = 50 XP; 95 + 50 = 145 => nível 2
    const { supabase, calls } = createMockSupabase({
      profileData: { ...baseProfile, xp: 95 },
    });
    await completeTodo(supabase, 'u1', 't1', 'medium');
    const profiles = updatePayload(calls, 'profiles');
    expect(profiles.xp).toBe(145);
    expect(profiles.level).toBe(2);
  });
});
```

- [ ] **Step 2: Rodar e confirmar que falham**

Run: `npx jest --config jest.game.config.js __tests__/lib/game/completion.test.ts --verbose 2>&1 | tail -25`
Expected: FAIL — erros de compilação (assinatura de `completeHabit` tem 6 args, teste passa 7) e/ou asserts falhando (`longest_streak` = 3 em vez de 30, sem `level` no payload, etc.).

- [ ] **Step 3: Reescrever completion.ts**

Substituir o conteúdo inteiro de `lib/game/completion.ts` por:

```ts
import { SupabaseClient } from '@supabase/supabase-js';
import { calculateReward } from './rewards';
import { calculateNewStreak } from './streak';
import { calculateLevel } from './levelup';
import type { Difficulty, RewardResult } from './types';

const UNIQUE_VIOLATION = '23505';
const NO_REWARD: RewardResult = { coins: 0, xp: 0, streakBonus: false };

function todayISO(): string {
  return new Date().toISOString().split('T')[0];
}

export interface CompleteHabitResult {
  reward: RewardResult;
  alreadyDoneToday: boolean;
  newStreak: number;
}

export async function completeHabit(
  supabase: SupabaseClient,
  userId: string,
  habitId: string,
  difficulty: Difficulty,
  currentStreak: number,
  longestStreak: number,
  lastCompletionDate: string | null
): Promise<CompleteHabitResult> {
  const today = todayISO();
  const streakResult = calculateNewStreak(lastCompletionDate, today, currentStreak);

  if (streakResult.alreadyDoneToday) {
    return { reward: NO_REWARD, alreadyDoneToday: true, newStreak: currentStreak };
  }

  const reward = calculateReward('habit', difficulty, streakResult.newStreak);

  const { error: insertError } = await supabase.from('habit_completions').insert({
    habit_id: habitId,
    user_id: userId,
    completed_date: today,
    coins_earned: reward.coins,
    xp_earned: reward.xp,
    streak_bonus: reward.streakBonus,
  });

  if (insertError) {
    // unique constraint: o estado local estava desatualizado e o hábito já foi completado hoje
    if (insertError.code === UNIQUE_VIOLATION) {
      return { reward: NO_REWARD, alreadyDoneToday: true, newStreak: currentStreak };
    }
    throw new Error(insertError.message);
  }

  await supabase
    .from('habits')
    .update({
      current_streak: streakResult.newStreak,
      longest_streak: Math.max(longestStreak, streakResult.newStreak),
    })
    .eq('id', habitId);

  const { data: profile } = await supabase
    .from('profiles')
    .select('xp, coins, streak_days, last_completion_date')
    .eq('id', userId)
    .single();

  if (profile) {
    // streak global do perfil é calculado a partir do histórico do próprio perfil,
    // independente do streak individual do hábito
    const globalStreak = calculateNewStreak(profile.last_completion_date, today, profile.streak_days);
    const newXp = profile.xp + reward.xp;
    await supabase
      .from('profiles')
      .update({
        xp: newXp,
        coins: profile.coins + reward.coins,
        level: calculateLevel(newXp),
        streak_days: globalStreak.alreadyDoneToday ? profile.streak_days : globalStreak.newStreak,
        last_completion_date: today,
      })
      .eq('id', userId);
  }

  return { reward, alreadyDoneToday: false, newStreak: streakResult.newStreak };
}

export interface CompleteTodoResult {
  reward: RewardResult;
}

export async function completeTodo(
  supabase: SupabaseClient,
  userId: string,
  todoId: string,
  difficulty: Difficulty
): Promise<CompleteTodoResult> {
  const reward = calculateReward('todo', difficulty, 0);

  const { error: updateError } = await supabase
    .from('todos')
    .update({ is_completed: true, completed_at: new Date().toISOString() })
    .eq('id', todoId);

  if (updateError) {
    throw new Error(updateError.message);
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('xp, coins')
    .eq('id', userId)
    .single();

  if (profile) {
    const newXp = profile.xp + reward.xp;
    await supabase
      .from('profiles')
      .update({
        xp: newXp,
        coins: profile.coins + reward.coins,
        level: calculateLevel(newXp),
      })
      .eq('id', userId);
  }

  return { reward };
}
```

(Confirmar que `calculateLevel` é exportado de `lib/game/levelup.ts` — `useProfile.ts:3` já importa de lá.)

- [ ] **Step 4: Atualizar o call site em useHabits.ts (linha 73)**

```ts
    const result = await completeHabit(supabase, userId, habit.id, habit.difficulty, habit.current_streak, habit.longest_streak, lastCompletionDate);
```

- [ ] **Step 5: Rodar os testes novos**

Run: `npx jest --config jest.game.config.js __tests__/lib/game/completion.test.ts --verbose 2>&1 | tail -20`
Expected: PASS — 9 testes verdes.

- [ ] **Step 6: Regressão completa + tsc**

Run: `npx jest 2>&1 | tail -5 && npx tsc --noEmit && echo TSC-OK`
Expected: 7 suites verdes (6 antigas + completion), 53 testes, `TSC-OK`.

- [ ] **Step 7: Commit**

```bash
git add __tests__/lib/game/completion.test.ts lib/game/completion.ts lib/hooks/useHabits.ts
git commit -m "fix: preserve longest_streak, enforce completion idempotency, update profile level and global streak"
```

---

### Task 6: Corrigir bugs dos hooks e da loja

**Files:**
- Modify: `lib/hooks/useHabits.ts:70-83` (streak local desatualizado, bug #9)
- Modify: `lib/hooks/useProfile.ts` (remover `addReward` morto, bug #11)
- Modify: `lib/hooks/useShop.ts:61-85` (ordem débito/insert, bug #10)
- Modify: `app/(app)/shop.tsx:22,42,136` (usar nível calculado, não a coluna)

- [ ] **Step 1: useHabits — refletir o streak novo no estado local**

Substituir o callback `complete` inteiro (linhas 70–83, já com a mudança do Task 5) por:

```ts
  const complete = useCallback(async (habit: Habit) => {
    if (!userId) return { reward: { coins: 0, xp: 0, streakBonus: false }, alreadyDoneToday: true, newStreak: 0, newAchievements: [] as Achievement[] };
    const lastCompletionDate = state.lastCompletionDateMap.get(habit.id) ?? null;
    const result = await completeHabit(supabase, userId, habit.id, habit.difficulty, habit.current_streak, habit.longest_streak, lastCompletionDate);
    if (!result.alreadyDoneToday) {
      setState(s => ({
        ...s,
        habits: s.habits.map(h => h.id === habit.id
          ? { ...h, current_streak: result.newStreak, longest_streak: Math.max(h.longest_streak, result.newStreak) }
          : h),
        completedTodayIds: new Set([...s.completedTodayIds, habit.id]),
        lastCompletionDateMap: new Map([...s.lastCompletionDateMap, [habit.id, todayISO()]]),
      }));
    }
    const newAchievements = result.alreadyDoneToday ? [] : await checkAndUnlockAchievements(userId);
    return { ...result, newAchievements };
  }, [userId, state.lastCompletionDateMap]);
```

- [ ] **Step 2: useProfile — remover addReward**

Em `lib/hooks/useProfile.ts`:
- Remover a linha 15 da interface (`addReward: (coins: number, xp: number) => Promise<void>;`)
- Remover o callback `addReward` inteiro (linhas 65–75)
- Trocar o return para `return { ...state, refresh: fetchProfile };`
- Remover o import agora sem uso: a linha 3 vira `import { calculateLevel, xpForCurrentLevel } from '@/lib/game/levelup';` — ambos ainda são usados por `fetchProfile`; manter como está.

(Verificado por grep: nenhum componente chama `addReward`. Era um caminho alternativo de premiação que duplicaria coins/XP se usado junto com `completion.ts`.)

- [ ] **Step 3: useShop — inserir o item antes de debitar as moedas**

Substituir o corpo do callback `buy` (entre a checagem `canAfford` e o refetch do inventário) por:

```ts
      if (!userId) return { success: false, error: 'Usuário não autenticado' };
      if (!canAfford(currentCoins, item)) return { success: false, error: 'Moedas insuficientes' };

      // insere o item primeiro: se falhar (ex.: compra duplicada), nenhuma moeda é debitada
      const { error: invErr } = await supabase
        .from('user_items')
        .insert({ user_id: userId, item_id: item.id });
      if (invErr) return { success: false, error: invErr.message };

      const { error: profileErr } = await supabase
        .from('profiles')
        .update({ coins: currentCoins - item.price_coins })
        .eq('id', userId);
      if (profileErr) return { success: false, error: profileErr.message };
```

- [ ] **Step 4: shop.tsx — usar o nível calculado do XP**

Linha 22, adicionar `level` ao destructuring:

```ts
  const { profile, level, loading: profileLoading, refresh: refreshProfile } = useProfile(user?.id);
```

Linha 42 (dentro de `handleBuy`): trocar `profile.level < item.required_level` por `level < item.required_level`.

Linha 136 (dentro de `renderItem`): trocar `const levelLocked = profile ? profile.level < item.required_level : true;` por `const levelLocked = profile ? level < item.required_level : true;`

(Defesa em profundidade: o Task 5 corrige a coluna `profiles.level` daqui pra frente, mas perfis existentes podem ter a coluna defasada até a próxima conclusão; o nível derivado do XP é sempre correto.)

- [ ] **Step 5: Regressão completa + tsc**

Run: `npx jest 2>&1 | tail -5 && npx tsc --noEmit && echo TSC-OK`
Expected: 7 suites verdes, `TSC-OK`.

- [ ] **Step 6: Commit**

```bash
git add lib/hooks/useHabits.ts lib/hooks/useProfile.ts lib/hooks/useShop.ts "app/(app)/shop.tsx"
git commit -m "fix: update streak in local state, buy order, computed level in shop; remove dead addReward"
```

---

### Task 7: Dialogs cross-platform (Alert.alert é no-op no web)

**Files:**
- Create: `lib/ui/dialogs.ts`
- Modify: `app/(app)/index.tsx`, `app/(app)/habits.tsx`, `app/(app)/todos.tsx`, `app/(app)/shop.tsx`, `app/(app)/profile.tsx`, `app/(auth)/login.tsx`, `app/(auth)/register.tsx`, `app/(auth)/onboarding/plus.tsx`

- [ ] **Step 1: Criar o helper**

Criar `lib/ui/dialogs.ts`:

```ts
import { Alert, Platform } from 'react-native';

// Alert.alert é no-op no React Native Web; no browser usamos window.alert/confirm.

export function showAlert(title: string, message?: string): void {
  if (Platform.OS === 'web') {
    window.alert(message ? `${title}\n\n${message}` : title);
    return;
  }
  Alert.alert(title, message);
}

interface ConfirmOptions {
  title: string;
  message?: string;
  confirmLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
}

export function showConfirm({ title, message, confirmLabel, destructive, onConfirm }: ConfirmOptions): void {
  if (Platform.OS === 'web') {
    if (window.confirm(message ? `${title}\n\n${message}` : title)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancelar', style: 'cancel' },
    { text: confirmLabel ?? 'OK', style: destructive ? 'destructive' : 'default', onPress: onConfirm },
  ]);
}
```

(Sem teste unitário: é um shim fino sobre APIs de plataforma — `window.alert` não existe no testEnvironment node do jest-expo. Verificação manual no browser no Task 8.)

- [ ] **Step 2: app/(app)/index.tsx**

Trocar o import da linha 2 (remover `Alert`):

```ts
import { View, ScrollView, TouchableOpacity } from 'react-native';
```

Adicionar import: `import { showAlert, showConfirm } from '@/lib/ui/dialogs';`

Substituir `handleComplete` e `handleSignOut` por:

```ts
  async function handleComplete(habit: typeof habits[0]) {
    try {
      const result = await complete(habit);
      if (result.alreadyDoneToday) return;
      setLastReward(result.reward);
    } catch {
      showAlert('Erro', 'Nao foi possivel completar o habito. Tente novamente.');
    }
  }

  function handleSignOut() {
    showConfirm({ title: 'Sair?', confirmLabel: 'Sair', destructive: true, onConfirm: signOut });
  }
```

(O `try/catch` é necessário porque o Task 5 fez `completeHabit` lançar erro em falha de DB.)

- [ ] **Step 3: app/(app)/habits.tsx**

Mesma troca de imports (remover `Alert` da linha 2, importar `showAlert`/`showConfirm`). Substituir os handlers:

```ts
  async function handleComplete(habit: typeof habits[0]) {
    try {
      const result = await complete(habit);
      if (result.alreadyDoneToday) {
        showAlert('Ja feito!', 'Voce ja completou esse habito hoje.');
        return;
      }
      setLastReward(result.reward);
      if (result.newAchievements.length > 0) {
        const names = result.newAchievements.map(a => a.name).join(', ');
        showAlert('Conquista desbloqueada!', names);
      }
    } catch {
      showAlert('Erro', 'Nao foi possivel completar o habito. Tente novamente.');
    }
  }

  function handleDelete(habitId: string) {
    showConfirm({
      title: 'Remover habito?',
      message: 'Isso vai arquivar o habito.',
      confirmLabel: 'Remover',
      destructive: true,
      onConfirm: () => remove(habitId),
    });
  }
```

- [ ] **Step 4: app/(app)/todos.tsx**

Mesma troca de imports. Substituir os handlers:

```ts
  async function handleComplete(todo: typeof todos[0]) {
    try {
      const result = await complete(todo);
      setLastReward(result.reward);
      if (result.newAchievements.length > 0) {
        const names = result.newAchievements.map(a => a.name).join(', ');
        showAlert('Conquista desbloqueada!', names);
      }
    } catch {
      showAlert('Erro', 'Nao foi possivel completar a tarefa. Tente novamente.');
    }
  }

  function handleDelete(todoId: string) {
    showConfirm({
      title: 'Remover tarefa?',
      confirmLabel: 'Remover',
      destructive: true,
      onConfirm: () => remove(todoId),
    });
  }
```

- [ ] **Step 5: app/(app)/shop.tsx**

Remover `Alert` do import da linha 2. Importar `showAlert`/`showConfirm`. Substituir `handleBuy`:

```ts
  async function handleBuy(item: Item) {
    if (!profile) return;
    if (item.is_plus && !profile.is_plus) {
      showAlert('Item Plus', 'Este item requer o plano Plus.');
      return;
    }
    if (level < item.required_level) {
      showAlert('Nivel insuficiente', `Voce precisa ser nivel ${item.required_level}.`);
      return;
    }
    showConfirm({
      title: 'Comprar item?',
      message: `${item.name}\nPreco: ${item.price_coins} coins`,
      confirmLabel: 'Comprar',
      onConfirm: async () => {
        const result = await buy(item, profile.coins);
        if (result.success) {
          await refreshProfile();
          showAlert('Comprado!', `${item.name} adicionado ao inventario.`);
        } else {
          showAlert('Erro', result.error ?? 'Nao foi possivel comprar.');
        }
      },
    });
  }
```

- [ ] **Step 6: app/(app)/profile.tsx**

Remover `Alert` do import da linha 1. Importar `showConfirm`. Substituir `handleActivatePlus`:

```ts
  function handleActivatePlus() {
    // Demo-only: in production replace with RevenueCat/Stripe
    showConfirm({
      title: 'Ativar Plus (Demo)',
      message: 'Isso ativa o plano Plus para fins de demonstração.',
      confirmLabel: 'Ativar',
      onConfirm: async () => {
        await supabase.from('profiles').update({ is_plus: true }).eq('id', user!.id);
        await refresh();
      },
    });
  }
```

(Se houver um call site `onPress={handleActivatePlus}` esperando função async, a mudança para função sync não quebra nada.)

- [ ] **Step 7: app/(auth)/login.tsx, register.tsx e onboarding/plus.tsx**

Em cada arquivo: remover `Alert` do import do react-native, adicionar `import { showAlert } from '@/lib/ui/dialogs';` e trocar mecanicamente (são todos alerts informativos, sem botões):

- `login.tsx:15` → `showAlert('Erro', 'Preencha email e senha.');`
- `login.tsx:21` → `if (error) showAlert('Erro ao entrar', error.message);`
- `register.tsx:15` → `showAlert('Erro', 'Preencha email e senha.');`
- `register.tsx:19` → `showAlert('Erro', 'Senha deve ter pelo menos 6 caracteres.');`
- `register.tsx:26` → `showAlert('Erro ao criar conta', error.message);`
- `plus.tsx:43` → `showAlert('Erro', 'Nao foi possivel salvar. Tente novamente.');`
- `plus.tsx:87` → `onPress={() => showAlert('Em breve!', 'O plano Plus estara disponivel em breve.')}`

- [ ] **Step 8: Conferir que nenhum uso de Alert sobrou**

Run: `grep -rn "Alert" app/ components/ --include="*.tsx" | grep -v node_modules`
Expected: nenhuma linha (ou apenas ocorrências em comentários/strings não relacionadas).

- [ ] **Step 9: Regressão completa + tsc**

Run: `npx jest 2>&1 | tail -5 && npx tsc --noEmit && echo TSC-OK`
Expected: 7 suites verdes, `TSC-OK`.

- [ ] **Step 10: Commit**

```bash
git add lib/ui/dialogs.ts app/
git commit -m "fix: replace Alert.alert (no-op on web) with cross-platform dialog helpers"
```

---

### Task 8: Verificação final e atualização do CLAUDE.md

**Files:**
- Modify: `CLAUDE.md` (status + nota sobre dialogs e assinatura de completeHabit)

- [ ] **Step 1: Suite completa + tsc**

Run: `npx jest --verbose 2>&1 | tail -10 && npx tsc --noEmit && echo TSC-OK`
Expected: 7 suites, 53 testes verdes, `TSC-OK`.

- [ ] **Step 2: Boot do app web**

Run (background): `npx expo start --web --port 8085`
Aguardar o bundle e fazer: `curl -s http://localhost:8085 | head -5`
Expected: HTML da página servido sem erro. Se possível, abrir com a ferramenta de preview/browser e confirmar: tela de login renderiza e um erro de login inválido **mostra alert no browser** (valida o Task 7). Encerrar o servidor depois.

- [ ] **Step 3: Atualizar CLAUDE.md**

Na seção "Status Atual", adicionar após a linha do Plano 3:

```markdown
**Passada de Qualidade (2026-06-10) — COMPLETA**
- Suite jest-expo consertada (nativewind/babel era plugin, virou preset)
- TypeScript atualizado para a versão do SDK 56; `npx tsc --noEmit` limpo
- completion.ts: idempotência real (checa unique violation), longest_streak preservado, profiles.level e streak global corrigidos
- `completeHabit` agora recebe `longestStreak` (7 params)
- Alert.alert substituído por `lib/ui/dialogs.ts` (showAlert/showConfirm) — Alert.alert é no-op no RN Web
- useShop.buy insere o item antes de debitar moedas
```

Na seção "Arquitetura — Decisões Importantes", atualizar o bloco "Conclusão de hábito" mencionando que o INSERT é checado (unique violation ⇒ alreadyDoneToday) e que o streak global do perfil é calculado de `profiles.last_completion_date`.

- [ ] **Step 4: Commit final**

```bash
git add CLAUDE.md
git commit -m "docs: record quality pass results in CLAUDE.md"
```

---

## Fora de escopo (registrado para os próximos sub-projetos)

- Conquista `full_stack` (hábitos em 3 categorias) não tem checker nem coluna `category` em habits — feature incompleta, vai para o sub-projeto 4 (mecânicas).
- `early_adopter` e `dark_mode_gang` sem gatilho implementado — idem.
- Toast de level-up (a UI não celebra subir de nível) — sub-projeto 3 (UX).
- Migração NativeWind vs inline — decisão documentada, não mexer.
