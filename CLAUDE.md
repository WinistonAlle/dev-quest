# Dev Quest — Contexto do Projeto

> **IMPORTANTE:** Antes de escrever qualquer código Expo, leia os docs versionados em https://docs.expo.dev/versions/v56.0.0/

---

## O que é o Dev Quest

Habit tracker + to-do list com tema dev, estética pixel art 8-bit. O usuário controla um avatar de desenvolvedor sentado no seu setup. Completar hábitos e tarefas gera moedas e XP que evoluem o personagem e o ambiente ao redor.

**Público-alvo:** Desenvolvedores e pessoas da área tech.
**Plataforma:** Web first (Expo Router + React Native Web), mobile depois sem reescrever código.
**Modelo de negócio:** Freemium — plano gratuito funcional + plano Plus com itens premium.

---

## Status Atual

**Plano 1 (Foundation) — COMPLETO**
**Plano 2 (Core Loop) — COMPLETO**
**Plano 3 (Visual System) — COMPLETO**
**Passada de Qualidade (2026-06-10) — COMPLETA**
- Suite jest-expo consertada (nativewind/babel era plugin, virou preset; ajustes em jest.config.js)
- TypeScript 6.0.3 (versão do SDK 56); `npx tsc --noEmit` limpo; tsconfig com "types": ["jest"]
- completion.ts: idempotência real (checa unique violation 23505), longest_streak preservado via Math.max, profiles.level atualizado via calculateLevel, streak global do perfil calculado de profiles.last_completion_date
- `completeHabit` agora recebe `longestStreak` (7 params); lança Error em falha de DB (telas têm try/catch)
- Alert.alert substituído por `lib/ui/dialogs.ts` (showAlert/showConfirm) — Alert.alert é no-op no RN Web
- useShop.buy: insere item antes de debitar e relê saldo fresco do banco; useProfile.addReward (morto) removido
- Testes: 7 suites / 53 testes (novo __tests__/lib/game/completion.test.ts)

Tudo implementado e funcionando:
- Auth (login/register com Supabase)
- Onboarding em 4 telas salvando dados no Supabase
- Hábitos recorrentes (criar, completar, deletar, streaks)
- To-dos avulsos (criar, completar, deletar)
- Sistema de coins/XP/level-up
- Streak bonus (+50% moedas a cada 7 dias seguidos)
- AvatarRenderer com camadas por slot
- Loja de itens (comprar e equipar)
- Conquistas/Achievements
- Tela de perfil
- Suite de testes (rewards, streak, levelup, achievements, hooks)

**Sistema Visual v2 (sprites de IA) — EM ANDAMENTO**
- Identidade: diorama isométrico noturno RGB (referência: assets/sprites/_reference/master-scene.png)
- SceneRenderer substitui AvatarRenderer (mesma interface equippedMap); céu dinâmico por horário + clima real (Open-Meteo via useWeather)
- Slot novo `window` (003_window_slot.sql — PENDENTE de aplicar no Supabase)
- Sprites: usuário gera no Gemini (docs/superpowers/sprite-prompts.md) → assets/sprites/_inbox/ → tools/process_sprite.py → registrar em spriteAssets.ts (workflow: docs/superpowers/sprites-workflow.md)
- Fase 2 pendente: customização de avatar (categoria AVATAR oculta na loja)

---

## Tech Stack

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Expo SDK 56 + Expo Router v4 |
| Estilização | NativeWind v4 (Tailwind para RN) |
| Backend / Auth / DB | Supabase (PostgreSQL) |
| Deploy web | Vercel |
| Assets pixel art | LPC (Liberated Pixel Cup) — Plano 4 |
| Fonte | Press Start 2P (pixel art) |
| Testes | Jest + jest-expo + Testing Library RN |
| Linguagem | TypeScript strict |

---

## Estrutura de Pastas

```
dev-quest/
├── app/
│   ├── _layout.tsx              # Root layout — AuthProvider + fonte
│   ├── (auth)/
│   │   ├── _layout.tsx          # Redireciona logado → /(app)
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── onboarding/
│   │       ├── _layout.tsx
│   │       ├── goals.tsx        # Passo 1: objetivos
│   │       ├── level.tsx        # Passo 2: nível dev
│   │       ├── preview.tsx      # Passo 3: preview do personagem
│   │       └── plus.tsx         # Passo 4: funil Plus + salvar no Supabase
│   ├── index.tsx                # Raiz: logado → /home; deslogado web → public/landing.html; nativo → /login
│   └── (app)/
│       ├── _layout.tsx          # Tabs: HOME | HABITS | TASKS | LOJA | FEITOS
│       ├── home.tsx             # Home (rota /(app)/home) — SceneRenderer + StatsBar + hábitos do dia
│       ├── habits.tsx           # Lista de hábitos
│       ├── todos.tsx            # Lista de to-dos
│       ├── shop.tsx             # Loja de itens
│       ├── achievements.tsx     # Conquistas
│       └── profile.tsx          # Perfil (oculto no tab, acessado via botão na home)
├── components/
│   ├── avatar/
│   │   └── AvatarRenderer.tsx   # Renderiza avatar em camadas (setup + avatar slots)
│   ├── game/
│   │   ├── StatsBar.tsx         # Nível + barra XP + coins + streak
│   │   ├── AvatarPlaceholder.tsx # (legado — substituído por AvatarRenderer)
│   │   └── RewardToast.tsx      # Toast "+20 coins +30 XP" ao completar
│   ├── habits/
│   │   ├── HabitCard.tsx
│   │   └── CreateHabitModal.tsx
│   ├── todos/
│   │   ├── TodoCard.tsx
│   │   └── CreateTodoModal.tsx
│   └── ui/
│       ├── Button.tsx           # Variantes: primary | secondary | gold
│       ├── PixelText.tsx        # Text com PressStart2P
│       └── ProgressBar.tsx
├── lib/
│   ├── supabase.ts              # Cliente Supabase (SecureStore no mobile, localStorage no web)
│   ├── auth/
│   │   └── AuthContext.tsx      # AuthProvider + useAuth hook
│   ├── onboarding/
│   │   └── store.ts             # Store em memória para dados do onboarding
│   ├── game/
│   │   ├── types.ts             # Todos os tipos TypeScript do domínio
│   │   ├── rewards.ts           # calculateReward, xpToNextLevel, LEVEL_THRESHOLDS
│   │   ├── streak.ts            # calculateNewStreak (pura, testável)
│   │   ├── levelup.ts           # calculateLevel (pura, testável)
│   │   ├── completion.ts        # completeHabit / completeTodo (Supabase calls)
│   │   └── achievements.ts      # checkAchievements (pura, testável)
│   └── hooks/
│       ├── useProfile.ts        # Fetch + subscribe do perfil do usuário
│       ├── useHabits.ts         # CRUD de hábitos + completar
│       ├── useTodos.ts          # CRUD de to-dos + completar
│       ├── useEquipped.ts       # Fetch leve de equipped_items → Map<Slot, string>
│       ├── useShop.ts           # Catálogo + inventário + buy + equip
│       └── useAchievements.ts   # Fetch + unlock de conquistas
├── supabase/
│   └── migrations/
│       ├── 001_initial_schema.sql
│       └── 002_seed_items.sql
├── __tests__/
│   └── lib/
│       ├── game/
│       │   ├── rewards.test.ts
│       │   ├── streak.test.ts
│       │   ├── levelup.test.ts
│       │   └── achievements.test.ts
│       └── hooks/
│           ├── useEquipped.test.ts
│           └── useShop.test.ts
├── __mocks__/                   # Mocks de expo-secure-store, react-native, etc.
├── docs/superpowers/
│   ├── specs/2026-06-09-dev-quest-design.md   # Design spec completa (aprovada)
│   └── plans/
│       ├── 2026-06-09-plan-1-foundation.md
│       ├── 2026-06-09-plan-2-core-loop.md
│       └── 2026-06-09-plan-3-visual-system.md
├── app.json
├── babel.config.js
├── tailwind.config.js
├── tsconfig.json
├── jest.config.js
└── .env.local                   # EXPO_PUBLIC_SUPABASE_URL + EXPO_PUBLIC_SUPABASE_ANON_KEY
```

---

## Comandos

```bash
# Rodar no browser (dev)
npx expo start --web

# Rodar no iOS/Android
npx expo start --ios
npx expo start --android

# Testes
npx jest --verbose
npx jest --watch

# Testes apenas da lógica de game (sem RN)
npx jest --config jest.game.config.js --verbose
```

---

## Paleta de Cores — tema "./devquest" (2026-06-12)

Fonte de verdade: `lib/ui/theme.ts` (mesma estética da landing `public/landing.html` — terminal/hacker).

```js
bg: '#0d0e16'      // fundo principal (navy profundo)
panel: '#10162e'   // cards, surfaces
raise: '#151728'   // barras/headers de painel
field: '#0a0c20'   // inputs
line: '#232742'    // bordas
green: '#00ff88'   // cor de AÇÃO (botões primários, seleção, tab ativa)
gold: '#ffd700'    // recompensa (moedas, XP, Plus)
red: '#e94560'     // streak/erros
ink: '#eceadf'     // texto de destaque
muted: '#8b93ad'   // texto secundário
```

Fontes: `PressStart2P_400Regular` (títulos pixel) + `JetBrainsMono_400Regular` (labels/terminal, via `@expo-google-fonts/jetbrains-mono`). Componente de moldura: `components/ui/TerminalCard.tsx`. Os hexes antigos (#1a1a2e/#16213e/#0f3460) foram varridos do código.

---

## Game Mechanics

### Recompensas por tipo e dificuldade

**Hábitos:**
| Dificuldade | Moedas | XP |
|-------------|--------|-----|
| Fácil       | 10     | 15  |
| Médio       | 20     | 30  |
| Difícil     | 40     | 60  |

**To-dos (tarefa única, vale mais):**
| Dificuldade | Moedas | XP  |
|-------------|--------|-----|
| Fácil       | 15     | 20  |
| Médio       | 35     | 50  |
| Difícil     | 70     | 100 |

### Streak Bonus
- A cada 7 dias consecutivos: +50% moedas naquele dia
- Quebrar o streak só perde o multiplicador — nunca perde moedas já ganhas

### Level-Up
- XP para passar do nível N para N+1: `N * 100`
- Nível 2: 100 XP, Nível 3: 200 XP adicionais, etc.
- Desbloqueia slots de customização de itens

### Conquistas (automáticas, sem input do usuário)
| Chave | Gatilho |
|-------|---------|
| `first_commit` | Completa o primeiro hábito |
| `code_streak` | 7 dias seguidos |
| `senior_dev` | Alcança nível 10 |
| `no_days_off` | 30 dias seguidos |
| `big_brain` | Completa 100 to-dos |
| `setup_master` | Compra item de cada categoria |
| `early_adopter` | Primeiros 500 usuários |
| `dark_mode_gang` | Ativa tema exclusivo (Plus) |
| `full_stack` | Hábitos ativos em 3 categorias |

---

## Schema do Banco (Supabase/PostgreSQL)

Tabelas (todas com RLS habilitado):

- **profiles** — espelha `auth.users`, criado via trigger automático no signup
- **habits** — hábitos recorrentes do usuário (daily/weekly)
- **todos** — tarefas avulsas
- **habit_completions** — registro de cada conclusão (unique por habit_id + data)
- **items** — catálogo público de itens (setup + avatar)
- **user_items** — inventário do usuário
- **equipped_items** — item equipado por slot (PK: user_id + slot)
- **achievements** — catálogo público de conquistas
- **user_achievements** — conquistas desbloqueadas

### Slots do Sistema de Itens
**Setup:** `monitor` | `keyboard` | `chair` | `desk` | `environment` | `peripherals`
**Avatar:** `skin_tone` | `hair` | `outfit` | `accessory`

---

## Arquitetura — Decisões Importantes

### Conclusão de hábito (3 queries sequenciais no cliente)
`completeHabit` em `lib/game/completion.ts` executa:
1. INSERT em `habit_completions` — checado explicitamente: unique violation (código 23505) retorna `alreadyDoneToday` sem premiar; outros erros lançam `Error`
2. UPDATE em `habits` — atualiza `current_streak` e `longest_streak` (preservado via `Math.max(newStreak, longestStreak)`)
3. UPDATE em `profiles` — soma coins + XP, recalcula `level` via `calculateLevel(newXp)`, e atualiza `streak_days` global calculado a partir de `profiles.last_completion_date` (não copia o streak do hábito)

Simples e correto para o MVP. Não usa transactions — aceitar eventual inconsistência rara.

### AvatarRenderer
Recebe `equippedMap: Map<Slot, string>` e renderiza caixas coloridas ordenadas por slot.
**Projetado para substituição no Plano 4:** trocar as caixas por sprites LPC reais sem mudar a interface do componente.

### NativeWind vs inline styles
Componentes novos do Plano 3 em diante usam `style={{}}` inline (não `className`) por compatibilidade garantida com RN Web. Componentes antigos (Plano 1-2) ainda usam `className` com NativeWind.

### Onboarding Store
`lib/onboarding/store.ts` é uma store simples em memória (módulo singleton). Não usa Context nem Zustand — os dados só precisam existir durante o fluxo de onboarding antes de serem salvos no Supabase.

---

## Variáveis de Ambiente

```env
EXPO_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key
```

Arquivo: `.env.local` (está no `.gitignore`).

---

## Próximos Passos

Sistema Visual v2 em andamento — ver spec docs/superpowers/specs/2026-06-10-visual-system-v2-design.md e workflow docs/superpowers/sprites-workflow.md. Próximos sub-projetos: polimento UX/UI, novas mecânicas. Fora do escopo MVP: social/leaderboards, notificações push, modo offline, integrações GitHub.
