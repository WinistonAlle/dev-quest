# Funil de onboarding (questionário + diagnóstico) — Plano de Implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Substituir o onboarding de 4 telas por um questionário de 8 perguntas dirigido por configuração, que grava a cada passo, gera um diagnóstico específico e cria os hábitos iniciais calibrados pelas respostas.

**Architecture:** As perguntas viram dados (`lib/onboarding/questions.ts`) consumidos por uma única tela dinâmica (`app/(auth)/onboarding/[step].tsx`), em vez de um arquivo `.tsx` por pergunta. Toda a lógica de decisão mora em funções puras sem React nem Supabase (`answers`, `diagnosis`, `suggest`), testadas no `jest.game.config.js`. A escrita no banco é uma chamada fina no fim de cada passo.

**Tech Stack:** Expo SDK 56 + Expo Router v4, TypeScript strict, Supabase, Jest (`jest.game.config.js` para funções puras, `jest.config.js` para o resto).

**Escopo:** passos 2 e 3 do spec `2026-08-12-onboarding-questionario-oferta-design.md`. A tela de oferta, a tabela `founder_offers` e o Stripe são um plano separado — este entrega valor sozinho e não depende de conta externa nenhuma.

---

## Estrutura de arquivos

| Arquivo | Responsabilidade |
|---|---|
| `supabase/migrations/005_onboarding_funnel.sql` | Colunas novas em `profiles` |
| `lib/onboarding/questions.ts` | `QUESTIONS[]` — enunciados, opções, tipo. Nenhuma lógica |
| `lib/onboarding/answers.ts` | Forma das respostas, seleção, mapeamento pro banco |
| `lib/onboarding/store.ts` | Singleton em memória (reescrito) |
| `lib/onboarding/diagnosis.ts` | Respostas → texto de diagnóstico |
| `lib/onboarding/suggest.ts` | Respostas → hábitos iniciais |
| `components/onboarding/ChoiceList.tsx` | Lista de opções, única ou múltipla |
| `components/onboarding/StepHeader.tsx` | `$ habit.exe init --step n/8` |
| `app/(auth)/onboarding/[step].tsx` | A tela das 8 perguntas |
| `app/(auth)/onboarding/diagnosis.tsx` | Tela de diagnóstico |
| `app/(auth)/onboarding/preview.tsx` | Passa a mostrar a cena real (modificado) |
| `app/(auth)/onboarding/plus.tsx` | Usa `suggest.ts` e cria os hábitos (modificado) |
| `app/(auth)/register.tsx:123` | Rota de entrada (modificado) |
| `app/(auth)/onboarding/goals.tsx`, `level.tsx` | Apagados |

Separação: `questions.ts` é conteúdo, `answers.ts` é estrutura, `diagnosis.ts` e `suggest.ts` são decisão. Trocar o texto de uma pergunta não toca em lógica; mudar a regra de sugestão não toca em conteúdo.

---

## Task 1: Migration das colunas de onboarding

**Files:**
- Create: `supabase/migrations/005_onboarding_funnel.sql`

- [ ] **Step 1: Escrever a migration**

Regras aplicadas (skill `supabase-postgres-best-practices`): `text` em vez de `varchar`; enum como `text` + `check`; `add column if not exists` torna o statement idempotente sem precisar de bloco `do $$` (a armadilha do `add constraint if not exists`, que não existe em Postgres, não se aplica aqui porque a checagem vai inline na definição da coluna).

```sql
-- 005_onboarding_funnel.sql
-- Respostas do questionário de onboarding (8 perguntas).
-- onboarding_goals e onboarding_dev_level já existem desde 001.

alter table public.profiles
  add column if not exists onboarding_blocker text
    constraint profiles_onboarding_blocker_check
    check (onboarding_blocker in ('quit_week1', 'forget', 'weekend', 'no_progress')),

  add column if not exists onboarding_duration text
    constraint profiles_onboarding_duration_check
    check (onboarding_duration in ('weeks', 'months', 'over_year', 'always')),

  add column if not exists onboarding_abandoned text
    constraint profiles_onboarding_abandoned_check
    check (onboarding_abandoned in ('none', 'one_two', 'three_plus', 'lost_count')),

  add column if not exists onboarding_costs text[] default '{}',

  add column if not exists onboarding_daily_minutes integer
    constraint profiles_onboarding_daily_minutes_check
    check (onboarding_daily_minutes in (5, 15, 30, 60)),

  add column if not exists onboarding_goal_90d text
    constraint profiles_onboarding_goal_90d_check
    check (onboarding_goal_90d in ('consistent', 'finished_project', 'ready_for_role', 'self_care')),

  -- passo alcançado no funil (0 = não começou, 8 = respondeu tudo).
  -- É o que responde "em qual pergunta as pessoas desistem".
  add column if not exists onboarding_step integer not null default 0
    constraint profiles_onboarding_step_check
    check (onboarding_step between 0 and 8);
```

Sem índice em `onboarding_step`: a leitura é agregação ocasional para análise de funil, não consulta de caminho quente. Índice aqui seria custo de escrita sem retorno.

- [ ] **Step 2: Aplicar no Supabase**

Colar o conteúdo no SQL Editor do projeto e executar. Aplicar também, na mesma passada, as migrations pendentes `003_window_slot.sql` e `004_username_signup.sql`, nessa ordem, se ainda não tiverem sido aplicadas.

Verificar:

```sql
select column_name, data_type
from information_schema.columns
where table_name = 'profiles' and column_name like 'onboarding%'
order by column_name;
```

Esperado: 10 linhas — as 3 que já existiam desde a 001 (`onboarding_completed`, `onboarding_dev_level`, `onboarding_goals`) mais as 7 criadas aqui (`onboarding_abandoned`, `onboarding_blocker`, `onboarding_costs`, `onboarding_daily_minutes`, `onboarding_duration`, `onboarding_goal_90d`, `onboarding_step`).

- [ ] **Step 3: Commit**

```bash
git add supabase/migrations/005_onboarding_funnel.sql
git commit -m "feat(db): colunas do questionário de onboarding"
```

---

## Task 2: Configuração das perguntas

**Files:**
- Create: `lib/onboarding/questions.ts`
- Test: `__tests__/lib/onboarding/questions.test.ts`

- [ ] **Step 1: Escrever o teste que falha**

```ts
// __tests__/lib/onboarding/questions.test.ts
import { QUESTIONS, TOTAL_STEPS, questionAt } from '@/lib/onboarding/questions';

describe('QUESTIONS', () => {
  it('tem 8 perguntas', () => {
    expect(QUESTIONS).toHaveLength(8);
    expect(TOTAL_STEPS).toBe(8);
  });

  it('não repete id de pergunta', () => {
    const ids = QUESTIONS.map(q => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('não repete key de opção dentro da mesma pergunta', () => {
    for (const q of QUESTIONS) {
      const keys = q.options.map(o => o.key);
      expect(new Set(keys).size).toBe(keys.length);
    }
  });

  it('toda pergunta tem enunciado e ao menos duas opções', () => {
    for (const q of QUESTIONS) {
      expect(q.prompt.length).toBeGreaterThan(0);
      expect(q.options.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('toda opção tem key e label não vazios', () => {
    for (const q of QUESTIONS) {
      for (const o of q.options) {
        expect(o.key.length).toBeGreaterThan(0);
        expect(o.label.length).toBeGreaterThan(0);
      }
    }
  });

  it('questionAt é 1-based e cobre todos os passos sem buraco', () => {
    for (let step = 1; step <= TOTAL_STEPS; step++) {
      expect(questionAt(step)).toBe(QUESTIONS[step - 1]);
    }
  });

  it('questionAt retorna undefined fora do intervalo', () => {
    expect(questionAt(0)).toBeUndefined();
    expect(questionAt(TOTAL_STEPS + 1)).toBeUndefined();
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx jest --config jest.game.config.js __tests__/lib/onboarding/questions.test.ts`
Expected: FAIL — `Cannot find module '@/lib/onboarding/questions'`

- [ ] **Step 3: Escrever a configuração**

```ts
// lib/onboarding/questions.ts

// As 8 perguntas do funil, em quatro atos: momentum (1-2), problema (3-5),
// custo (6), compromisso (7-8). A ordem faz parte do design — ver
// docs/superpowers/specs/2026-08-12-onboarding-questionario-oferta-design.md
//
// Isto é CONTEÚDO. Nenhuma lógica mora aqui: reordenar ou reescrever pergunta
// não deve exigir tocar em código de decisão.

export type AnswerId =
  | 'goals'
  | 'dev_level'
  | 'blocker'
  | 'duration'
  | 'abandoned'
  | 'costs'
  | 'daily_minutes'
  | 'goal_90d';

export interface QuestionOption {
  key: string;
  label: string;
  /** linha secundária, opcional */
  hint?: string;
}

export interface Question {
  id: AnswerId;
  type: 'single' | 'multi';
  prompt: string;
  options: QuestionOption[];
}

export const QUESTIONS: Question[] = [
  {
    id: 'goals',
    type: 'multi',
    prompt: 'O QUE VOCE QUER MELHORAR?',
    options: [
      { key: 'learn_coding', label: 'Aprender programacao' },
      { key: 'be_productive', label: 'Ser mais produtivo' },
      { key: 'healthy_habits', label: 'Habitos saudaveis' },
      { key: 'work_life_balance', label: 'Equilibrio trabalho/vida' },
    ],
  },
  {
    id: 'dev_level',
    type: 'single',
    prompt: 'COMO VOCE SE DESCREVE?',
    options: [
      { key: 'junior', label: 'JUNIOR', hint: 'Comecando a carreira' },
      { key: 'mid_senior', label: 'MID / SENIOR', hint: 'Querendo evoluir' },
      { key: 'freelancer', label: 'FREELANCER', hint: 'Por conta propria' },
      { key: 'student', label: 'ESTUDANTE', hint: 'Aprendendo ainda' },
    ],
  },
  {
    id: 'blocker',
    type: 'single',
    prompt: 'ONDE VOCE TRAVA?',
    options: [
      { key: 'quit_week1', label: 'Comeco animado e largo em uma semana' },
      { key: 'forget', label: 'Esqueco no meio da correria' },
      { key: 'weekend', label: 'Fim de semana quebra tudo' },
      { key: 'no_progress', label: 'Faco mas nao vejo progresso' },
    ],
  },
  {
    id: 'duration',
    type: 'single',
    prompt: 'HA QUANTO TEMPO VOCE TENTA RESOLVER ISSO?',
    options: [
      { key: 'weeks', label: 'Algumas semanas' },
      { key: 'months', label: 'Alguns meses' },
      { key: 'over_year', label: 'Mais de um ano' },
      { key: 'always', label: 'Desde sempre' },
    ],
  },
  {
    id: 'abandoned',
    type: 'single',
    prompt: 'QUANTOS APPS OU METODOS VOCE JA LARGOU?',
    options: [
      { key: 'none', label: 'Nenhum, esse e o primeiro' },
      { key: 'one_two', label: '1 ou 2' },
      { key: 'three_plus', label: '3 ou mais' },
      { key: 'lost_count', label: 'Perdi a conta' },
    ],
  },
  {
    id: 'costs',
    type: 'multi',
    prompt: 'O QUE ISSO JA TE CUSTOU?',
    options: [
      { key: 'career', label: 'Vaga ou promocao que nao persegui' },
      { key: 'project', label: 'Projeto pessoal parado ha meses' },
      { key: 'health', label: 'Minha saude' },
      { key: 'time', label: 'Horas que viraram scroll' },
      { key: 'confidence', label: 'Confianca em mim mesmo' },
    ],
  },
  {
    id: 'daily_minutes',
    type: 'single',
    prompt: 'QUANTO TEMPO POR DIA, DE VERDADE?',
    options: [
      { key: '5', label: '5 minutos' },
      { key: '15', label: '15 minutos' },
      { key: '30', label: '30 minutos' },
      { key: '60', label: '1 hora ou mais' },
    ],
  },
  {
    id: 'goal_90d',
    type: 'single',
    prompt: 'DAQUI A 90 DIAS, O QUE VOCE QUER PODER DIZER?',
    options: [
      { key: 'consistent', label: 'Que virei uma pessoa consistente' },
      { key: 'finished_project', label: 'Que terminei aquele projeto' },
      { key: 'ready_for_role', label: 'Que estou pronto pra vaga que eu quero' },
      { key: 'self_care', label: 'Que cuidei de mim sem culpa' },
    ],
  },
];

export const TOTAL_STEPS = QUESTIONS.length;

/** Passo é 1-based (a URL é /onboarding/1). Fora do intervalo retorna undefined. */
export function questionAt(step: number): Question | undefined {
  if (!Number.isInteger(step) || step < 1 || step > TOTAL_STEPS) return undefined;
  return QUESTIONS[step - 1];
}
```

- [ ] **Step 4: Rodar e ver passar**

Run: `npx jest --config jest.game.config.js __tests__/lib/onboarding/questions.test.ts`
Expected: PASS — 7 testes

- [ ] **Step 5: Commit**

```bash
git add lib/onboarding/questions.ts __tests__/lib/onboarding/questions.test.ts
git commit -m "feat(onboarding): as 8 perguntas como configuração"
```

---

## Task 3: Estrutura das respostas

**Files:**
- Create: `lib/onboarding/answers.ts`
- Test: `__tests__/lib/onboarding/answers.test.ts`

- [ ] **Step 1: Escrever o teste que falha**

```ts
// __tests__/lib/onboarding/answers.test.ts
import {
  emptyAnswers,
  selectOption,
  isAnswered,
  answersToProfilePatch,
} from '@/lib/onboarding/answers';
import { QUESTIONS } from '@/lib/onboarding/questions';

const q = (id: string) => QUESTIONS.find(x => x.id === id)!;

describe('emptyAnswers', () => {
  it('começa com listas vazias e escalares nulos', () => {
    const a = emptyAnswers();
    expect(a.goals).toEqual([]);
    expect(a.costs).toEqual([]);
    expect(a.dev_level).toBeNull();
    expect(a.daily_minutes).toBeNull();
  });
});

describe('selectOption', () => {
  it('single substitui a escolha anterior', () => {
    let a = emptyAnswers();
    a = selectOption(a, q('dev_level'), 'junior');
    a = selectOption(a, q('dev_level'), 'student');
    expect(a.dev_level).toBe('student');
  });

  it('multi acumula escolhas', () => {
    let a = emptyAnswers();
    a = selectOption(a, q('goals'), 'learn_coding');
    a = selectOption(a, q('goals'), 'be_productive');
    expect(a.goals).toEqual(['learn_coding', 'be_productive']);
  });

  it('multi alterna: escolher de novo remove', () => {
    let a = emptyAnswers();
    a = selectOption(a, q('goals'), 'learn_coding');
    a = selectOption(a, q('goals'), 'learn_coding');
    expect(a.goals).toEqual([]);
  });

  it('não muta o objeto recebido', () => {
    const a = emptyAnswers();
    const b = selectOption(a, q('goals'), 'learn_coding');
    expect(a.goals).toEqual([]);
    expect(b).not.toBe(a);
  });
});

describe('isAnswered', () => {
  it('multi exige ao menos uma escolha', () => {
    let a = emptyAnswers();
    expect(isAnswered(a, q('goals'))).toBe(false);
    a = selectOption(a, q('goals'), 'learn_coding');
    expect(isAnswered(a, q('goals'))).toBe(true);
  });

  it('single exige valor não nulo', () => {
    let a = emptyAnswers();
    expect(isAnswered(a, q('dev_level'))).toBe(false);
    a = selectOption(a, q('dev_level'), 'junior');
    expect(isAnswered(a, q('dev_level'))).toBe(true);
  });
});

describe('answersToProfilePatch', () => {
  it('converte daily_minutes de string para número', () => {
    let a = emptyAnswers();
    a = selectOption(a, q('daily_minutes'), '30');
    expect(answersToProfilePatch(a, 7).onboarding_daily_minutes).toBe(30);
  });

  it('mantém daily_minutes nulo quando não respondido', () => {
    expect(answersToProfilePatch(emptyAnswers(), 1).onboarding_daily_minutes).toBeNull();
  });

  it('carrega o passo informado', () => {
    expect(answersToProfilePatch(emptyAnswers(), 5).onboarding_step).toBe(5);
  });

  it('mapeia todas as respostas para as colunas do banco', () => {
    let a = emptyAnswers();
    a = selectOption(a, q('goals'), 'learn_coding');
    a = selectOption(a, q('dev_level'), 'junior');
    a = selectOption(a, q('blocker'), 'weekend');
    a = selectOption(a, q('duration'), 'over_year');
    a = selectOption(a, q('abandoned'), 'three_plus');
    a = selectOption(a, q('costs'), 'career');
    a = selectOption(a, q('goal_90d'), 'consistent');

    expect(answersToProfilePatch(a, 8)).toEqual({
      onboarding_goals: ['learn_coding'],
      onboarding_dev_level: 'junior',
      onboarding_blocker: 'weekend',
      onboarding_duration: 'over_year',
      onboarding_abandoned: 'three_plus',
      onboarding_costs: ['career'],
      onboarding_daily_minutes: null,
      onboarding_goal_90d: 'consistent',
      onboarding_step: 8,
    });
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx jest --config jest.game.config.js __tests__/lib/onboarding/answers.test.ts`
Expected: FAIL — `Cannot find module '@/lib/onboarding/answers'`

- [ ] **Step 3: Implementar**

```ts
// lib/onboarding/answers.ts
import type { Question } from './questions';

// Estrutura das respostas e a tradução delas para as colunas de `profiles`.
// O mapeamento pro banco vive aqui, num lugar só: a tela não conhece nome de
// coluna, e o teste cobre a conversão sem precisar de Supabase.

export interface Answers {
  goals: string[];
  dev_level: string | null;
  blocker: string | null;
  duration: string | null;
  abandoned: string | null;
  costs: string[];
  daily_minutes: string | null;
  goal_90d: string | null;
}

const MULTI_IDS = ['goals', 'costs'] as const;
type MultiId = (typeof MULTI_IDS)[number];

function isMulti(id: string): id is MultiId {
  return (MULTI_IDS as readonly string[]).includes(id);
}

export function emptyAnswers(): Answers {
  return {
    goals: [],
    dev_level: null,
    blocker: null,
    abandoned: null,
    duration: null,
    costs: [],
    daily_minutes: null,
    goal_90d: null,
  };
}

/** Retorna uma cópia — nunca muta. Em multi, escolher de novo desmarca. */
export function selectOption(answers: Answers, question: Question, key: string): Answers {
  if (isMulti(question.id)) {
    const current = answers[question.id];
    const next = current.includes(key)
      ? current.filter(k => k !== key)
      : [...current, key];
    return { ...answers, [question.id]: next };
  }
  return { ...answers, [question.id]: key };
}

export function isAnswered(answers: Answers, question: Question): boolean {
  if (isMulti(question.id)) return answers[question.id].length > 0;
  return answers[question.id] !== null;
}

export interface ProfilePatch {
  onboarding_goals: string[];
  onboarding_dev_level: string | null;
  onboarding_blocker: string | null;
  onboarding_duration: string | null;
  onboarding_abandoned: string | null;
  onboarding_costs: string[];
  onboarding_daily_minutes: number | null;
  onboarding_goal_90d: string | null;
  onboarding_step: number;
}

export function answersToProfilePatch(answers: Answers, step: number): ProfilePatch {
  return {
    onboarding_goals: answers.goals,
    onboarding_dev_level: answers.dev_level,
    onboarding_blocker: answers.blocker,
    onboarding_duration: answers.duration,
    onboarding_abandoned: answers.abandoned,
    onboarding_costs: answers.costs,
    onboarding_daily_minutes: answers.daily_minutes === null ? null : Number(answers.daily_minutes),
    onboarding_goal_90d: answers.goal_90d,
    onboarding_step: step,
  };
}
```

- [ ] **Step 4: Rodar e ver passar**

Run: `npx jest --config jest.game.config.js __tests__/lib/onboarding/answers.test.ts`
Expected: PASS — 11 testes

- [ ] **Step 5: Commit**

```bash
git add lib/onboarding/answers.ts __tests__/lib/onboarding/answers.test.ts
git commit -m "feat(onboarding): estrutura de respostas e mapeamento pro banco"
```

---

## Task 4: Hábitos sugeridos

**Files:**
- Create: `lib/onboarding/suggest.ts`
- Test: `__tests__/lib/onboarding/suggest.test.ts`

- [ ] **Step 1: Escrever o teste que falha**

```ts
// __tests__/lib/onboarding/suggest.test.ts
import { suggestHabits } from '@/lib/onboarding/suggest';
import { emptyAnswers, selectOption } from '@/lib/onboarding/answers';
import { QUESTIONS } from '@/lib/onboarding/questions';
import type { Answers } from '@/lib/onboarding/answers';

const q = (id: string) => QUESTIONS.find(x => x.id === id)!;

function build(patch: Partial<Answers> = {}): Answers {
  return { ...emptyAnswers(), ...patch };
}

describe('suggestHabits — quantidade pelo tempo disponível', () => {
  it('5 minutos gera exatamente 1 hábito, e fácil', () => {
    const result = suggestHabits(build({ daily_minutes: '5', goals: ['learn_coding'] }));
    expect(result).toHaveLength(1);
    expect(result[0].difficulty).toBe('easy');
  });

  it('15 minutos gera 2 hábitos fáceis', () => {
    const result = suggestHabits(build({ daily_minutes: '15', goals: ['learn_coding'] }));
    expect(result).toHaveLength(2);
    expect(result.every(h => h.difficulty === 'easy')).toBe(true);
  });

  it('30 minutos gera 3 hábitos médios', () => {
    const result = suggestHabits(build({ daily_minutes: '30', goals: ['learn_coding'] }));
    expect(result).toHaveLength(3);
    expect(result.every(h => h.difficulty === 'medium')).toBe(true);
  });

  it('60 minutos gera 4 hábitos difíceis', () => {
    const result = suggestHabits(build({ daily_minutes: '60', goals: ['learn_coding'] }));
    expect(result).toHaveLength(4);
    expect(result.every(h => h.difficulty === 'hard')).toBe(true);
  });

  it('sem resposta de tempo, assume 2 hábitos fáceis', () => {
    const result = suggestHabits(build({ goals: ['learn_coding'] }));
    expect(result).toHaveLength(2);
    expect(result.every(h => h.difficulty === 'easy')).toBe(true);
  });
});

describe('suggestHabits — frequência pela trava declarada', () => {
  it('quem quebra no fim de semana recebe hábitos semanais', () => {
    const result = suggestHabits(build({ blocker: 'weekend', daily_minutes: '30', goals: ['learn_coding'] }));
    expect(result.every(h => h.frequency === 'weekly')).toBe(true);
  });

  it('as outras travas mantêm hábitos diários', () => {
    for (const blocker of ['quit_week1', 'forget', 'no_progress']) {
      const result = suggestHabits(build({ blocker, daily_minutes: '30', goals: ['learn_coding'] }));
      expect(result.every(h => h.frequency === 'daily')).toBe(true);
    }
  });
});

describe('suggestHabits — nomes vindos das metas', () => {
  it('usa os hábitos da meta escolhida', () => {
    const result = suggestHabits(build({ goals: ['healthy_habits'], daily_minutes: '15' }));
    expect(result.every(h => h.name.length > 0)).toBe(true);
    expect(new Set(result.map(h => h.name)).size).toBe(result.length);
  });

  it('mistura metas quando há mais de uma, sem repetir nome', () => {
    const result = suggestHabits(build({
      goals: ['learn_coding', 'healthy_habits'],
      daily_minutes: '60',
    }));
    expect(new Set(result.map(h => h.name)).size).toBe(result.length);
  });

  it('sem meta escolhida ainda devolve hábitos', () => {
    const result = suggestHabits(build({ daily_minutes: '15' }));
    expect(result).toHaveLength(2);
    expect(result.every(h => h.name.length > 0)).toBe(true);
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx jest --config jest.game.config.js __tests__/lib/onboarding/suggest.test.ts`
Expected: FAIL — `Cannot find module '@/lib/onboarding/suggest'`

- [ ] **Step 3: Implementar**

```ts
// lib/onboarding/suggest.ts
import type { Difficulty, Frequency } from '@/lib/game/types';
import type { Answers } from './answers';

// Hábitos iniciais calibrados pelas respostas.
//
// A pergunta de tempo disponível é o freio de churn do produto: quem entra com
// cinco hábitos difíceis some em quatro dias. Por isso a QUANTIDADE e a
// DIFICULDADE saem dela, e não de quantas metas a pessoa marcou.
//
// A trava declarada decide a FREQUÊNCIA: quem diz que fim de semana quebra
// tudo não deve receber hábito diário, porque o streak dele vai quebrar por
// desenho e o app vai confirmar o fracasso que ele veio resolver.

export interface SuggestedHabit {
  name: string;
  frequency: Frequency;
  difficulty: Difficulty;
}

const HABITS_BY_GOAL: Record<string, string[]> = {
  learn_coding: ['Estudar 30 min', 'Fazer 1 exercicio de algoritmo', 'Ler documentacao', 'Revisar codigo antigo'],
  be_productive: ['Planejar o dia', 'Deep work sem distracoes', 'Revisar tarefas do dia', 'Limpar a caixa de entrada'],
  healthy_habits: ['Exercitar 30 min', 'Beber 2L de agua', 'Dormir 8h', 'Alongar 5 min'],
  work_life_balance: ['Parar no horario', 'Fazer uma pausa longa', 'Tempo offline', 'Sair pra caminhar'],
};

const DEFAULT_GOALS = ['be_productive'];

const BY_MINUTES: Record<string, { count: number; difficulty: Difficulty }> = {
  '5': { count: 1, difficulty: 'easy' },
  '15': { count: 2, difficulty: 'easy' },
  '30': { count: 3, difficulty: 'medium' },
  '60': { count: 4, difficulty: 'hard' },
};

const FALLBACK = { count: 2, difficulty: 'easy' as Difficulty };

export function suggestHabits(answers: Answers): SuggestedHabit[] {
  const { count, difficulty } =
    (answers.daily_minutes && BY_MINUTES[answers.daily_minutes]) || FALLBACK;

  const frequency: Frequency = answers.blocker === 'weekend' ? 'weekly' : 'daily';

  const goals = answers.goals.length > 0 ? answers.goals : DEFAULT_GOALS;

  // Intercala as metas (uma de cada, depois a segunda de cada) para que quem
  // escolheu duas coisas não receba quatro hábitos só da primeira.
  const names: string[] = [];
  const pools = goals.map(g => HABITS_BY_GOAL[g] ?? []);
  for (let round = 0; names.length < count; round++) {
    let addedThisRound = false;
    for (const pool of pools) {
      if (names.length >= count) break;
      const name = pool[round];
      if (name && !names.includes(name)) {
        names.push(name);
        addedThisRound = true;
      }
    }
    if (!addedThisRound) break;
  }

  return names.map(name => ({ name, frequency, difficulty }));
}
```

- [ ] **Step 4: Rodar e ver passar**

Run: `npx jest --config jest.game.config.js __tests__/lib/onboarding/suggest.test.ts`
Expected: PASS — 10 testes

- [ ] **Step 5: Commit**

```bash
git add lib/onboarding/suggest.ts __tests__/lib/onboarding/suggest.test.ts
git commit -m "feat(onboarding): hábitos sugeridos calibrados pelo tempo real disponível"
```

---

## Task 5: Diagnóstico

**Files:**
- Create: `lib/onboarding/diagnosis.ts`
- Test: `__tests__/lib/onboarding/diagnosis.test.ts`

- [ ] **Step 1: Escrever o teste que falha**

```ts
// __tests__/lib/onboarding/diagnosis.test.ts
import { buildDiagnosis } from '@/lib/onboarding/diagnosis';
import { emptyAnswers } from '@/lib/onboarding/answers';
import type { Answers } from '@/lib/onboarding/answers';

const BLOCKERS = ['quit_week1', 'forget', 'weekend', 'no_progress'];

function build(patch: Partial<Answers> = {}): Answers {
  return { ...emptyAnswers(), ...patch };
}

describe('buildDiagnosis', () => {
  it('cada trava produz um padrão diferente', () => {
    const patterns = BLOCKERS.map(b => buildDiagnosis(build({ blocker: b })).pattern);
    expect(new Set(patterns).size).toBe(BLOCKERS.length);
  });

  it('cada trava produz um veredito diferente', () => {
    const verdicts = BLOCKERS.map(b => buildDiagnosis(build({ blocker: b })).verdict.join(' '));
    expect(new Set(verdicts).size).toBe(BLOCKERS.length);
  });

  it('nenhum veredito é vazio', () => {
    for (const b of BLOCKERS) {
      const d = buildDiagnosis(build({ blocker: b }));
      expect(d.verdict.length).toBeGreaterThan(0);
      expect(d.verdict.every(line => line.trim().length > 0)).toBe(true);
    }
  });

  it('reflete a duração declarada nas linhas', () => {
    const d = buildDiagnosis(build({ blocker: 'forget', duration: 'over_year' }));
    const line = d.lines.find(l => l.label.includes('tentando'));
    expect(line?.value).toBe('MAIS DE UM ANO');
  });

  it('reflete os métodos abandonados', () => {
    const d = buildDiagnosis(build({ blocker: 'forget', abandoned: 'three_plus' }));
    const line = d.lines.find(l => l.label.includes('abandonados'));
    expect(line?.value).toBe('3 OU MAIS');
  });

  it('reflete o tempo disponível', () => {
    const d = buildDiagnosis(build({ blocker: 'forget', daily_minutes: '15' }));
    const line = d.lines.find(l => l.label.includes('disponivel'));
    expect(line?.value).toBe('15 MIN/DIA');
  });

  it('omite a linha quando a resposta não existe', () => {
    const d = buildDiagnosis(build({ blocker: 'forget' }));
    expect(d.lines.find(l => l.label.includes('tentando'))).toBeUndefined();
  });

  it('o resumo do plano cita a quantidade de hábitos gerada', () => {
    const d = buildDiagnosis(build({ blocker: 'forget', daily_minutes: '30', goals: ['learn_coding'] }));
    expect(d.planSummary).toContain('3 habitos');
    expect(d.planSummary).toContain('30 min');
  });

  it('sem trava respondida ainda devolve um diagnóstico utilizável', () => {
    const d = buildDiagnosis(build());
    expect(d.pattern.length).toBeGreaterThan(0);
    expect(d.verdict.length).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx jest --config jest.game.config.js __tests__/lib/onboarding/diagnosis.test.ts`
Expected: FAIL — `Cannot find module '@/lib/onboarding/diagnosis'`

- [ ] **Step 3: Implementar**

```ts
// lib/onboarding/diagnosis.ts
import type { Answers } from './answers';
import { suggestHabits } from './suggest';

// Devolve pra pessoa o que ela acabou de dizer, com um veredito específico
// para a trava dela. O teste garante que as quatro travas produzem textos
// distintos: diagnóstico genérico é horóscopo, e horóscopo não converte.

export interface DiagnosisLine {
  label: string;
  value: string;
}

export interface Diagnosis {
  pattern: string;
  lines: DiagnosisLine[];
  verdict: string[];
  planSummary: string;
}

const BY_BLOCKER: Record<string, { pattern: string; verdict: string[] }> = {
  quit_week1: {
    pattern: 'ABANDONO NA SEGUNDA SEMANA',
    verdict: [
      'voce nao tem problema de disciplina.',
      'voce tem problema de retorno visivel.',
      'listas de tarefas nao devolvem nada — por isso',
      'as anteriores nao sobreviveram a novidade.',
    ],
  },
  forget: {
    pattern: 'PERDA POR CONTEXTO',
    verdict: [
      'voce nao esquece por falta de vontade.',
      'voce esquece porque o habito nao tem ancora.',
      'um habito que depende de lembrar compete com',
      'o dia inteiro — e perde todos os dias.',
    ],
  },
  weekend: {
    pattern: 'QUEBRA DE CICLO NO FIM DE SEMANA',
    verdict: [
      'seu problema nao e constancia, e rigidez.',
      'meta diaria transforma sabado em fracasso',
      'programado. seu plano comeca semanal:',
      'o fim de semana deixa de ser uma ameaca.',
    ],
  },
  no_progress: {
    pattern: 'ESFORCO SEM SINAL DE AVANCO',
    verdict: [
      'voce faz o trabalho e nao ve o resultado.',
      'checkbox marcado some no dia seguinte.',
      'aqui cada conclusao muda alguma coisa que',
      'fica na tela — e que voce perde se parar.',
    ],
  },
};

const UNKNOWN = {
  pattern: 'PERFIL INCOMPLETO',
  verdict: [
    'voce pulou a pergunta mais importante,',
    'entao o plano abaixo e o ponto de partida',
    'padrao. da pra ajustar tudo depois.',
  ],
};

const DURATION_LABEL: Record<string, string> = {
  weeks: 'ALGUMAS SEMANAS',
  months: 'ALGUNS MESES',
  over_year: 'MAIS DE UM ANO',
  always: 'DESDE SEMPRE',
};

const ABANDONED_LABEL: Record<string, string> = {
  none: 'NENHUM',
  one_two: '1 OU 2',
  three_plus: '3 OU MAIS',
  lost_count: 'PERDI A CONTA',
};

export function buildDiagnosis(answers: Answers): Diagnosis {
  const base = (answers.blocker && BY_BLOCKER[answers.blocker]) || UNKNOWN;

  const lines: DiagnosisLine[] = [
    { label: 'padrao identificado', value: base.pattern },
  ];

  if (answers.duration && DURATION_LABEL[answers.duration]) {
    lines.push({ label: 'tentando resolver isso ha', value: DURATION_LABEL[answers.duration] });
  }
  if (answers.abandoned && ABANDONED_LABEL[answers.abandoned]) {
    lines.push({ label: 'metodos abandonados', value: ABANDONED_LABEL[answers.abandoned] });
  }
  if (answers.daily_minutes) {
    lines.push({ label: 'tempo real disponivel', value: `${answers.daily_minutes} MIN/DIA` });
  }

  const habits = suggestHabits(answers);
  const minutes = answers.daily_minutes ?? '15';
  const cadence = habits[0]?.frequency === 'weekly' ? 'semanal' : 'diario';
  const planSummary = `${habits.length} habitos · ${minutes} min · ${cadence}`;

  return { pattern: base.pattern, lines, verdict: base.verdict, planSummary };
}
```

- [ ] **Step 4: Rodar e ver passar**

Run: `npx jest --config jest.game.config.js __tests__/lib/onboarding/diagnosis.test.ts`
Expected: PASS — 9 testes

- [ ] **Step 5: Commit**

```bash
git add lib/onboarding/diagnosis.ts __tests__/lib/onboarding/diagnosis.test.ts
git commit -m "feat(onboarding): diagnóstico específico por trava declarada"
```

---

## Task 6: Store em memória

**Files:**
- Modify: `lib/onboarding/store.ts` (substituir o conteúdo inteiro)

- [ ] **Step 1: Reescrever a store**

O arquivo atual guarda só `goals` e `devLevel`. Passa a guardar o objeto `Answers` inteiro e o passo alcançado.

```ts
// lib/onboarding/store.ts
import { emptyAnswers, type Answers } from './answers';

// Store em memória do fluxo de onboarding (módulo singleton, sem Context nem
// Zustand — os dados só precisam sobreviver entre as telas do fluxo).
//
// A gravação no Supabase acontece a cada passo, na própria tela: esta store é
// só o espelho local do que já foi respondido.

let answers: Answers = emptyAnswers();
let step = 0;

export const onboardingStore = {
  get: (): Answers => ({ ...answers }),
  set: (next: Answers) => { answers = next; },
  getStep: () => step,
  setStep: (n: number) => { step = n; },
  reset: () => { answers = emptyAnswers(); step = 0; },
};
```

- [ ] **Step 2: Verificar que nada mais usa a API antiga**

Run: `grep -rn "onboardingStore" app lib components`
Expected: aparecem `app/(auth)/onboarding/goals.tsx`, `level.tsx` e `plus.tsx` — os três são substituídos nas tarefas 8 e 10. Nenhum outro consumidor.

- [ ] **Step 3: Commit**

```bash
git add lib/onboarding/store.ts
git commit -m "refactor(onboarding): store guarda o conjunto completo de respostas"
```

---

## Task 7: Componentes de UI do questionário

**Files:**
- Create: `components/onboarding/ChoiceList.tsx`
- Create: `components/onboarding/StepHeader.tsx`

Sem teste unitário: são componentes de apresentação sem lógica de decisão (a seleção mora em `answers.ts`, já testada). O projeto testa componente só quando ele decide algo — ver `SceneRenderer.test.tsx`.

- [ ] **Step 1: Criar o ChoiceList**

```tsx
// components/onboarding/ChoiceList.tsx
import { View, Pressable } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import { MonoText } from '@/components/ui/MonoText';
import { theme } from '@/lib/ui/theme';
import type { QuestionOption } from '@/lib/onboarding/questions';

interface ChoiceListProps {
  options: QuestionOption[];
  selected: string[];
  onSelect: (key: string) => void;
}

export function ChoiceList({ options, selected, onSelect }: ChoiceListProps) {
  return (
    <View style={{ gap: 12 }}>
      {options.map(option => {
        const on = selected.includes(option.key);
        return (
          <Pressable
            key={option.key}
            onPress={() => onSelect(option.key)}
            style={{
              paddingHorizontal: 16,
              paddingVertical: 16,
              borderWidth: 1,
              borderColor: on ? theme.green : theme.line,
              backgroundColor: on ? theme.greenSoft : theme.glass,
            }}
          >
            <PixelText size="xs" style={{ color: on ? theme.green : theme.text }}>
              {on ? '> ' : '  '}{option.label}
            </PixelText>
            {option.hint ? (
              <MonoText size="xs" tone="muted" style={{ marginTop: 6 }}>
                {option.hint}
              </MonoText>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}
```

- [ ] **Step 2: Criar o StepHeader**

```tsx
// components/onboarding/StepHeader.tsx
import { View } from 'react-native';
import { MonoText } from '@/components/ui/MonoText';
import { PixelText } from '@/components/ui/PixelText';
import { theme } from '@/lib/ui/theme';

interface StepHeaderProps {
  step: number;
  total: number;
  prompt: string;
}

export function StepHeader({ step, total, prompt }: StepHeaderProps) {
  return (
    <View style={{ marginBottom: 32 }}>
      <MonoText size="xs" tone="green" style={{ marginBottom: 10 }}>
        $ habit.exe init --step {step}/{total}
      </MonoText>

      <View style={{ flexDirection: 'row', gap: 3, marginBottom: 18 }}>
        {Array.from({ length: total }, (_, i) => (
          <View
            key={i}
            style={{
              flex: 1,
              height: 3,
              backgroundColor: i < step ? theme.green : theme.line,
            }}
          />
        ))}
      </View>

      <PixelText size="md" style={{ color: theme.ink }}>{prompt}</PixelText>
    </View>
  );
}
```

- [ ] **Step 3: Type check**

Run: `npx tsc --noEmit`
Expected: sem saída (limpo)

- [ ] **Step 4: Commit**

```bash
git add components/onboarding/
git commit -m "feat(onboarding): lista de escolhas e cabeçalho de passo"
```

---

## Task 8: A tela das 8 perguntas

**Files:**
- Create: `app/(auth)/onboarding/[step].tsx`

- [ ] **Step 1: Criar a tela**

```tsx
// app/(auth)/onboarding/[step].tsx
import { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { router, useLocalSearchParams, Redirect } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { FadeIn } from '@/components/ui/FadeIn';
import { ChoiceList } from '@/components/onboarding/ChoiceList';
import { StepHeader } from '@/components/onboarding/StepHeader';
import { onboardingStore } from '@/lib/onboarding/store';
import { questionAt, TOTAL_STEPS } from '@/lib/onboarding/questions';
import { selectOption, isAnswered, answersToProfilePatch } from '@/lib/onboarding/answers';
import { useAuth } from '@/lib/auth/AuthContext';
import { supabase } from '@/lib/supabase';
import { useLayout } from '@/lib/ui/layout';

// Uma tela para as oito perguntas. O conteúdo vem de QUESTIONS.
//
// Cada resposta é gravada no ato, junto do passo alcançado: sem isso, um
// refresh no meio do funil perde o lead e não deixa rastro de onde ele parou.
// A gravação é deliberadamente "dispare e siga" — o avanço da tela não espera
// a rede, porque travar o funil por causa de latência custa mais do que uma
// resposta perdida em falha de conexão (o passo seguinte regrava tudo).

export default function StepScreen() {
  const params = useLocalSearchParams<{ step: string }>();
  const step = Number(params.step);
  const question = questionAt(step);

  const { user } = useAuth();
  const { gutter, maxWidth } = useLayout();
  const [answers, setAnswers] = useState(onboardingStore.get());

  if (!question) return <Redirect href="/(auth)/onboarding/1" />;

  const selected = (() => {
    const value = answers[question.id];
    if (Array.isArray(value)) return value;
    return value === null ? [] : [value];
  })();

  function persist(nextAnswers: typeof answers) {
    if (!user) return;
    void supabase
      .from('profiles')
      .update(answersToProfilePatch(nextAnswers, step))
      .eq('id', user.id);
  }

  function advance(nextAnswers: typeof answers) {
    onboardingStore.set(nextAnswers);
    onboardingStore.setStep(step);
    persist(nextAnswers);
    if (step >= TOTAL_STEPS) {
      router.push('/(auth)/onboarding/preview');
    } else {
      router.push(`/(auth)/onboarding/${step + 1}`);
    }
  }

  function handleSelect(key: string) {
    const next = selectOption(answers, question!, key);
    setAnswers(next);
    onboardingStore.set(next);

    // Escolha única avança sozinha: são 8 perguntas, e economizar um toque em
    // cada uma é a diferença entre terminar o funil e desistir no meio.
    // O atraso deixa a seleção visível antes da transição.
    if (question!.type === 'single') {
      setTimeout(() => advance(next), 180);
    }
  }

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingVertical: 48, paddingHorizontal: gutter }}
    >
      <View style={{ width: '100%', maxWidth, alignSelf: 'center' }}>
        <FadeIn key={step}>
          <StepHeader step={step} total={TOTAL_STEPS} prompt={question.prompt} />

          <ChoiceList
            options={question.options}
            selected={selected}
            onSelect={handleSelect}
          />

          {question.type === 'multi' ? (
            <Button
              label="PROXIMO >"
              variant="gold"
              disabled={!isAnswered(answers, question)}
              onPress={() => advance(answers)}
              style={{ marginTop: 32 }}
            />
          ) : null}
        </FadeIn>
      </View>
    </ScrollView>
  );
}
```

- [ ] **Step 2: Type check**

Run: `npx tsc --noEmit`
Expected: sem saída (limpo)

- [ ] **Step 3: Commit**

```bash
git add "app/(auth)/onboarding/[step].tsx"
git commit -m "feat(onboarding): tela única dirigida por configuração, gravando a cada passo"
```

---

## Task 9: Tela de diagnóstico

**Files:**
- Create: `app/(auth)/onboarding/diagnosis.tsx`

- [ ] **Step 1: Criar a tela**

```tsx
// app/(auth)/onboarding/diagnosis.tsx
import { View, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { FadeIn } from '@/components/ui/FadeIn';
import { MonoText } from '@/components/ui/MonoText';
import { PixelText } from '@/components/ui/PixelText';
import { onboardingStore } from '@/lib/onboarding/store';
import { buildDiagnosis } from '@/lib/onboarding/diagnosis';
import { theme } from '@/lib/ui/theme';
import { useLayout } from '@/lib/ui/layout';

// O retorno do questionário. Cada linha sai de uma resposta da pessoa — é o
// que separa isto de um texto genérico que serviria para qualquer usuário.

export default function DiagnosisScreen() {
  const { gutter, maxWidth } = useLayout();
  const diagnosis = buildDiagnosis(onboardingStore.get());

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingVertical: 48, paddingHorizontal: gutter }}>
      <View style={{ width: '100%', maxWidth, alignSelf: 'center' }}>
        <FadeIn>
          <MonoText size="xs" tone="green" style={{ marginBottom: 24 }}>
            $ habit.exe analyze --profile
          </MonoText>
        </FadeIn>

        <FadeIn delay={200}>
          <View style={{ gap: 8, marginBottom: 28 }}>
            {diagnosis.lines.map(line => (
              <View key={line.label} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                <MonoText size="sm" tone="muted">{'>'} {line.label}</MonoText>
                <MonoText size="sm" tone="ink">{line.value}</MonoText>
              </View>
            ))}
          </View>
        </FadeIn>

        <FadeIn delay={420}>
          <View
            style={{
              borderLeftWidth: 2,
              borderLeftColor: theme.green,
              paddingLeft: 14,
              marginBottom: 28,
              gap: 4,
            }}
          >
            <MonoText size="xs" tone="green" style={{ marginBottom: 6 }}>{'>'} diagnostico:</MonoText>
            {diagnosis.verdict.map((line, i) => (
              <MonoText key={i} size="sm" tone="ink">{line}</MonoText>
            ))}
          </View>
        </FadeIn>

        <FadeIn delay={640}>
          <View style={{ marginBottom: 32 }}>
            <MonoText size="xs" tone="muted" style={{ marginBottom: 6 }}>{'>'} plano gerado:</MonoText>
            <PixelText size="sm" style={{ color: theme.gold }}>{diagnosis.planSummary}</PixelText>
          </View>

          <Button
            label="VER MEU SETUP >"
            variant="gold"
            onPress={() => router.push('/(auth)/onboarding/preview')}
          />
        </FadeIn>
      </View>
    </ScrollView>
  );
}
```

- [ ] **Step 2: Apontar a última pergunta para o diagnóstico**

Em `app/(auth)/onboarding/[step].tsx`, na função `advance`, trocar o destino do fim do questionário:

```tsx
    if (step >= TOTAL_STEPS) {
      router.push('/(auth)/onboarding/diagnosis');
    } else {
      router.push(`/(auth)/onboarding/${step + 1}`);
    }
```

- [ ] **Step 3: Type check**

Run: `npx tsc --noEmit`
Expected: sem saída (limpo)

- [ ] **Step 4: Commit**

```bash
git add "app/(auth)/onboarding/diagnosis.tsx" "app/(auth)/onboarding/[step].tsx"
git commit -m "feat(onboarding): tela de diagnóstico"
```

---

## Task 10: Ligar o fluxo e remover as telas antigas

**Files:**
- Modify: `app/(auth)/register.tsx:123`
- Modify: `app/(auth)/onboarding/preview.tsx`
- Modify: `app/(auth)/onboarding/plus.tsx`
- Delete: `app/(auth)/onboarding/goals.tsx`, `app/(auth)/onboarding/level.tsx`

- [ ] **Step 1: Redirecionar o cadastro para a primeira pergunta**

Em `app/(auth)/register.tsx`, linha 123:

```tsx
    router.replace('/(auth)/onboarding/1');
```

- [ ] **Step 2: Trocar o placeholder do preview pela cena real**

Substituir o conteúdo inteiro de `app/(auth)/onboarding/preview.tsx`:

```tsx
import { View } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';
import { MonoText } from '@/components/ui/MonoText';
import { FadeIn } from '@/components/ui/FadeIn';
import { SceneRenderer } from '@/components/scene/SceneRenderer';
import { theme } from '@/lib/ui/theme';
import type { Slot } from '@/lib/game/types';

// Mostra a cena de verdade, não um retângulo escrito [PIXEL ART].
// É a melhor prova visual que o produto tem: o diorama é o que separa isto de
// mais um checklist. Mapa vazio = setup inicial, sem nada equipado.

const NOTHING_EQUIPPED = new Map<Slot, string>();

export default function PreviewScreen() {
  return (
    <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: 'center', alignItems: 'center', gap: 28, paddingVertical: 48 }}>
      <FadeIn style={{ alignItems: 'center', gap: 12 }}>
        <MonoText size="xs" tone="green">$ habit.exe render --scene</MonoText>
        <PixelText size="sm" style={{ color: theme.ink, textAlign: 'center' }}>
          SEU SETUP INICIAL
        </PixelText>
      </FadeIn>

      <FadeIn delay={150}>
        <SceneRenderer equippedMap={NOTHING_EQUIPPED} size="md" />
      </FadeIn>

      <MonoText size="sm" tone="muted" style={{ textAlign: 'center' }}>
        É aqui que você começa.{'\n'}Cada hábito concluído muda alguma coisa nessa tela.
      </MonoText>

      <FadeIn delay={280}>
        <Button
          label="VER MINHA MISSAO >"
          onPress={() => router.push('/(auth)/onboarding/plus')}
          variant="gold"
        />
      </FadeIn>
    </View>
  );
}
```

- [ ] **Step 3: Fazer o plus.tsx usar suggest.ts e criar os hábitos**

Substituir, em `app/(auth)/onboarding/plus.tsx`, o mapa local `SUGGESTED_HABITS` e a função `getSuggestedHabits` (linhas 13-27) pelo uso de `suggestHabits`, e criar os hábitos ao finalizar.

Trocar os imports do topo e a leitura da store:

```tsx
import { onboardingStore } from '@/lib/onboarding/store';
import { suggestHabits } from '@/lib/onboarding/suggest';
import { answersToProfilePatch } from '@/lib/onboarding/answers';
import { TOTAL_STEPS } from '@/lib/onboarding/questions';
```

Remover `SUGGESTED_HABITS` e `getSuggestedHabits` por completo, e substituir o corpo do componente até o `return` por:

```tsx
export default function PlusScreen() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const answers = onboardingStore.get();
  const habits = suggestHabits(answers);

  async function saveAndStart() {
    if (!user) return;
    setLoading(true);

    const { error } = await supabase
      .from('profiles')
      .update({ ...answersToProfilePatch(answers, TOTAL_STEPS), onboarding_completed: true })
      .eq('id', user.id);

    if (error) {
      setLoading(false);
      showAlert('Erro', 'Nao foi possivel salvar. Tente novamente.');
      return;
    }

    // Os hábitos sugeridos passam a existir de verdade: chegar na home com a
    // lista já montada é o que transforma o questionário em personalização.
    // Uma falha aqui não bloqueia a entrada — o usuário cria os dele na mão.
    if (habits.length > 0) {
      await supabase.from('habits').insert(
        habits.map(h => ({
          user_id: user.id,
          name: h.name,
          frequency: h.frequency,
          difficulty: h.difficulty,
        })),
      );
    }

    setLoading(false);
    onboardingStore.reset();
    router.replace('/(app)/home');
  }
```

O restante do arquivo (JSX) fica como está, exceto a linha do passo, que deve virar:

```tsx
      <Text style={{ fontFamily: theme.mono, color: theme.green, fontSize: 12, marginBottom: 10 }}>
        $ habit.exe init --done
      </Text>
```

E a renderização da lista passa a usar o nome do objeto:

```tsx
        {habits.map((habit, i) => (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Text style={{ fontFamily: theme.mono, color: theme.green, fontSize: 13 }}>{'>'}</Text>
            <Text style={{ fontFamily: theme.mono, color: theme.ink, fontSize: 13 }}>{habit.name}</Text>
          </View>
        ))}
```

- [ ] **Step 4: Apagar as telas antigas**

```bash
git rm "app/(auth)/onboarding/goals.tsx" "app/(auth)/onboarding/level.tsx"
```

- [ ] **Step 5: Verificar que nada aponta mais para elas**

Run: `grep -rn "onboarding/goals\|onboarding/level" app lib components`
Expected: nenhuma saída

- [ ] **Step 6: Type check e suite completa**

Run: `npx tsc --noEmit && npx jest`
Expected: tsc sem saída; jest com todas as suites passando (15 anteriores + 4 novas = 19 suites)

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat(onboarding): fluxo de 8 perguntas substitui as telas antigas"
```

---

## Task 11: Verificação manual no app

**Files:** nenhum

- [ ] **Step 1: Subir o app**

Run: `npx expo start --web --port 8081`
Abrir `http://localhost:8081`

- [ ] **Step 2: Percorrer o funil com uma conta nova**

Criar uma conta e conferir, em ordem:

1. O cadastro leva à pergunta 1 de 8
2. Pergunta de escolha única avança sozinha ao tocar numa opção
3. Pergunta múltipla (1 e 6) exige o botão PROXIMO e ele fica desabilitado sem seleção
4. A barra de progresso preenche um traço por pergunta respondida
5. Após a pergunta 8 aparece o diagnóstico, com as linhas refletindo o que foi respondido
6. O preview mostra a cena isométrica de verdade, não um retângulo com texto
7. A tela final lista os hábitos sugeridos e "COMECAR GRATIS" leva à home
8. A home já vem com os hábitos criados

- [ ] **Step 3: Conferir a gravação por passo**

No SQL Editor do Supabase:

```sql
select onboarding_step, onboarding_blocker, onboarding_daily_minutes, onboarding_costs
from public.profiles
order by created_at desc
limit 1;
```

Esperado: `onboarding_step = 8` e as respostas correspondentes ao que foi clicado.

- [ ] **Step 4: Conferir o abandono no meio**

Criar outra conta, responder até a pergunta 4 e fechar a aba. Rodar a consulta acima.
Esperado: `onboarding_step = 4` — é este número que revela onde o funil perde gente.

- [ ] **Step 5: Commit final**

```bash
git commit --allow-empty -m "chore: verificação manual do funil de onboarding"
```

---

## O que fica para o plano seguinte

- Tabela `founder_offers`, RPC `founder_slots_remaining()` e RLS
- `lib/onboarding/offer.ts` com o teste que proíbe copy de promessa de renda
- `app/(auth)/onboarding/offer.tsx` substituindo o `plus.tsx`
- Stripe Payment Link, Edge Function do webhook, tela de processando
- Reexibição da oferta após a primeira conclusão de hábito

Pré-requisito externo do plano seguinte: os 6 sprites de setup Plus e a conta Stripe com preço criado.
