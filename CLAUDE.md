# habit.exe — Contexto do Projeto

> **IMPORTANTE:** Antes de escrever qualquer código Expo, leia os docs versionados em https://docs.expo.dev/versions/v56.0.0/

> **Nome:** o projeto se chama **habit.exe** (nome oficial desde o commit `128aad1`). "Dev Quest" é o nome antigo — sobrevive apenas no caminho da pasta (`~/Desktop/projetos/pessoal/dev-quest`) e nos nomes dos docs de spec/plan já escritos. Código, app.json, `package.json` e assets usam habit.exe.

---

## O que é o habit.exe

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
- TypeScript 6.0.3 (versão do SDK 56); `npx tsc --noEmit` limpo; tsconfig com `"types": ["jest"]`
- `completion.ts`: idempotência real (checa unique violation 23505), `longest_streak` preservado via `Math.max`, `profiles.level` atualizado via `calculateLevel`, streak global do perfil calculado de `profiles.last_completion_date`
- `completeHabit` recebe `longestStreak` (7 params); lança `Error` em falha de DB (telas têm try/catch)
- `Alert.alert` substituído por `lib/ui/dialogs.ts` (`showAlert`/`showConfirm`) — `Alert.alert` é no-op no RN Web
- `useShop.buy`: insere item antes de debitar e relê saldo fresco do banco; `useProfile.addReward` (morto) removido

**Rebrand Dev Quest → habit.exe (2026-06-15) — COMPLETO**
- Nome oficial + logo, ícone adaptativo Android, splash screen
- `app.json`: name `habit.exe`, slug `habit-exe`, scheme `habitexe`

**Sistema Visual v2 (sprites de IA) — EM ANDAMENTO**
- Identidade: diorama isométrico noturno RGB (referência: `assets/sprites/_reference/master-scene.png`)
- `SceneRenderer` substituiu o `AvatarRenderer` (mesma interface `equippedMap`); `AvatarRenderer.tsx` foi deletado
- Céu dinâmico por horário + clima real (Open-Meteo via `useWeather`), renderizado dentro do vidro da janela
- Composição por **âncora** respeitando a geometria isométrica do quarto; itens suportam `rot` (rotação) e `flip` (espelho horizontal)
- **Lote 1 de sprites processado e registrado (9 assets)** — a cena está viva
- Editor visual de cena em `public/_editor.html` para calibrar posições arrastando

**Saúde do repo (verificado em 2026-08-09):** `npx tsc --noEmit` limpo; `npx jest` verde — 11 suites / 78 testes.

**Pendências abertas (o que fazer a seguir):**
1. `supabase/migrations/003_window_slot.sql` — **ainda não aplicada no Supabase**. Sem ela o slot `window` não existe no banco e as 3 janelas não aparecem na loja.
2. **Sprites faltando para itens já compráveis.** 8 de 18 assets de setup semeados têm PNG; o resto cai no fallback de caixa colorida:

   | Slot | Com sprite | Sem sprite (fallback) |
   |------|-----------|----------------------|
   | chair | `chair_simple`, `chair_gamer` | `chair_herman_miller` |
   | desk | `desk_basic` | `desk_normal`, `desk_standing` |
   | monitor | `monitor_crt` | `monitor_ultrawide` |
   | keyboard | `keyboard_membrane` | `keyboard_mechanical`, `keyboard_custom_rgb` |
   | peripherals | `periph_simple_mouse` | `periph_gaming_mouse`, `periph_stream_deck` |
   | environment | `env_messy` | `env_plant`, `env_pro_lighting` |
   | window | `window_round` | `window_panoramic`, `window_neon` (têm `GLASS_RECTS`, falta o PNG) |

3. **Fase 2 do Visual v2:** customização de avatar (categoria AVATAR ainda oculta na loja; slots `skin_tone`/`hair`/`outfit`/`accessory` semeados em 002 mas sem sprite e sem render na cena).

---

## Tech Stack

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Expo SDK 56 + Expo Router v4 |
| Estilização | NativeWind v4 (legado) + inline styles com `lib/ui/theme.ts` (atual) |
| Backend / Auth / DB | Supabase (PostgreSQL) |
| Deploy web | Vercel |
| Assets pixel art | Sprites gerados por IA (Gemini) + `tools/process_sprite.py` |
| Clima | Open-Meteo (sem API key) + `expo-location` |
| Fontes | Press Start 2P (títulos) + JetBrains Mono (labels/terminal) |
| Testes | Jest + jest-expo + Testing Library RN |
| Linguagem | TypeScript strict |

---

## Estrutura de Pastas

```
dev-quest/                          # pasta legada; o projeto é o habit.exe
├── app/
│   ├── _layout.tsx                 # Root layout — AuthProvider + fontes
│   ├── index.tsx                   # Raiz: logado → /home; deslogado web → public/landing.html; nativo → /login
│   ├── (auth)/
│   │   ├── _layout.tsx             # Redireciona logado → /(app)
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── onboarding/             # goals → level → preview → plus (salva no Supabase)
│   └── (app)/
│       ├── _layout.tsx             # Tabs: HOME | HABITS | TASKS | LOJA | FEITOS
│       ├── home.tsx                # SceneRenderer + StatsBar + hábitos do dia
│       ├── habits.tsx
│       ├── todos.tsx
│       ├── shop.tsx
│       ├── achievements.tsx
│       └── profile.tsx             # oculto no tab, acessado via botão na home
├── components/
│   ├── scene/
│   │   ├── SceneRenderer.tsx       # Diorama: sala-base + sprites por slot + personagem + céu
│   │   └── SkyLayer.tsx            # Gradiente por fase do dia + sol/lua/estrelas + clima
│   ├── game/
│   │   ├── StatsBar.tsx            # Nível + barra XP + coins + streak
│   │   ├── RewardToast.tsx         # Toast "+20 coins +30 XP"
│   │   └── AvatarPlaceholder.tsx   # (legado)
│   ├── habits/                     # HabitCard, CreateHabitModal
│   ├── todos/                      # TodoCard, CreateTodoModal
│   └── ui/
│       ├── Button.tsx              # primary | secondary | gold
│       ├── PixelText.tsx           # Text com PressStart2P
│       ├── ProgressBar.tsx
│       ├── TerminalCard.tsx        # Moldura de painel (estética terminal)
│       ├── TerminalBackground.tsx  # + variante .web.tsx
│       ├── TypeLine.tsx            # Efeito de digitação
│       └── FadeIn.tsx
├── lib/
│   ├── supabase.ts                 # Cliente (SecureStore no mobile, localStorage no web)
│   ├── auth/AuthContext.tsx        # AuthProvider + useAuth
│   ├── onboarding/store.ts         # Store em memória do fluxo de onboarding
│   ├── ui/
│   │   ├── theme.ts                # FONTE DE VERDADE das cores + fonte mono
│   │   └── dialogs.ts              # showAlert / showConfirm (Alert.alert não funciona no web)
│   ├── game/
│   │   ├── types.ts                # Tipos do domínio (Slot, etc.)
│   │   ├── rewards.ts              # calculateReward, xpToNextLevel, LEVEL_THRESHOLDS
│   │   ├── streak.ts               # calculateNewStreak (pura)
│   │   ├── levelup.ts              # calculateLevel (pura)
│   │   ├── completion.ts           # completeHabit / completeTodo (Supabase)
│   │   ├── achievements.ts         # checkAchievements (pura)
│   │   ├── sceneLayout.ts          # SCENE_LAYERS, CHARACTER_LAYER, GLASS_RECTS (âncoras)
│   │   ├── sky.ts                  # getDayPhase, SKY_PALETTES, mapWeatherCode (WMO)
│   │   └── spriteAssets.ts         # Registro estático de require() dos PNGs
│   └── hooks/
│       ├── useProfile.ts           # Perfil do usuário
│       ├── useHabits.ts            # CRUD + completar
│       ├── useTodos.ts             # CRUD + completar
│       ├── useEquipped.ts          # equipped_items → Map<Slot, string>
│       ├── useShop.ts              # Catálogo + inventário + buy + equip
│       ├── useAchievements.ts      # Fetch + unlock
│       └── useWeather.ts           # Open-Meteo + cache em memória (TTL 30 min)
├── assets/sprites/
│   ├── _reference/                 # master-scene.png (identidade visual) + PoCs
│   ├── _inbox/                     # dropbox de PNGs crus vindos do Gemini (vazio = nada pendente)
│   ├── base/                       # base_room.png + base_character.png
│   └── {chair,desk,monitor,keyboard,peripherals,environment,window}/
├── supabase/migrations/
│   ├── 001_initial_schema.sql
│   ├── 002_seed_items.sql
│   └── 003_window_slot.sql         # ⚠️ PENDENTE de aplicar em produção
├── tools/process_sprite.py         # Recorta/normaliza sprite do _inbox → assets/sprites/{slot}/
├── public/
│   ├── landing.html                # Landing page (web deslogado)
│   ├── holo-laptop.js              # Notebook holográfico em three.js (companheiro de rolagem da landing)
│   ├── _editor.html                # Editor visual de cena (arrastar/redimensionar/girar)
│   └── _preview/                   # Cópias dos PNGs para o editor consumir
├── __tests__/
│   ├── components/SceneRenderer.test.tsx
│   ├── lib/game/                   # rewards, streak, levelup, achievements, completion, sceneLayout, sky, weatherCache
│   └── lib/hooks/                  # useEquipped, useShop
├── __mocks__/                      # expo-secure-store, react-native, etc.
├── docs/
│   ├── brand/habit-exe-design-system.pdf
│   └── superpowers/
│       ├── sprite-prompts.md       # Prompts prontos pra colar no Gemini
│       ├── sprites-workflow.md     # Pipeline inbox → process → registrar
│       ├── specs/                  # design specs aprovadas
│       └── plans/                  # planos de implementação
└── .claude/launch.json             # Configs de execução: landing (8090), expo-web (8081)
```

---

## Comandos

```bash
# Rodar no browser (dev)
npx expo start --web

# Rodar no iOS/Android
npx expo start --ios
npx expo start --android

# Landing + editor de cena (serve a pasta public/)
python3 -m http.server 8090 --directory public
#   → http://localhost:8090/landing.html
#   → http://localhost:8090/_editor.html

# Testes
npx jest --verbose
npx jest --watch

# Testes apenas da lógica de game (sem RN — mais rápido)
npx jest --config jest.game.config.js --verbose

# Type check
npx tsc --noEmit
```

---

## Paleta de Cores — tema "./devquest"

Fonte de verdade: **`lib/ui/theme.ts`** (mesma estética da landing `public/landing.html` — terminal/hacker). Importe de lá; não hardcode hex em componente novo.

```js
bg: '#0d0e16'      // fundo principal (navy profundo)
panel: '#10162e'   // cards, surfaces
raise: '#151728'   // barras/headers de painel
field: '#0a0c20'   // inputs
line: '#232742'    // bordas       lineSoft: '#1b1e33'
green: '#00ff88'   // AÇÃO (botões primários, seleção, tab ativa)   greenInk: '#07130d' (texto sobre verde)
gold: '#ffd700'    // recompensa (moedas, XP, Plus)
red: '#e94560'     // streak/erros
cyan: '#00e5ff'
ink: '#eceadf'     // texto de destaque    text: '#e0e0e0'
muted: '#8b93ad'   // texto secundário     faint: '#4d5470'
```

Fontes: `PressStart2P_400Regular` (títulos pixel) + `JetBrainsMono_400Regular` (labels/terminal, via `@expo-google-fonts/jetbrains-mono` — use `theme.mono`). Os hexes antigos (`#1a1a2e`/`#16213e`/`#0f3460`) foram varridos do código.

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
**Setup:** `monitor` | `keyboard` | `chair` | `desk` | `environment` | `peripherals` | `window`
**Avatar (Fase 2, ainda sem render):** `skin_tone` | `hair` | `outfit` | `accessory`

> `window` só existe no banco depois de aplicar `003_window_slot.sql`.

---

## Arquitetura — Decisões Importantes

### Conclusão de hábito (3 queries sequenciais no cliente)
`completeHabit` em `lib/game/completion.ts` executa:
1. INSERT em `habit_completions` — unique violation (código 23505) retorna `alreadyDoneToday` sem premiar; outros erros lançam `Error`
2. UPDATE em `habits` — `current_streak` e `longest_streak` (preservado via `Math.max(newStreak, longestStreak)`)
3. UPDATE em `profiles` — soma coins + XP, recalcula `level` via `calculateLevel(newXp)`, e atualiza `streak_days` global calculado a partir de `profiles.last_completion_date` (não copia o streak do hábito)

Simples e correto para o MVP. Não usa transactions — aceitar eventual inconsistência rara.

### SceneRenderer — composição por âncora
Recebe `equippedMap: Map<Slot, string>` (mesma interface do antigo `AvatarRenderer`) e monta o diorama sobre `base_room.png`.

Cada item tem uma âncora em `lib/game/sceneLayout.ts`, **não uma caixa**:
- `cx` = centro horizontal, `by` = y de ancoragem, `w` = largura — todos em fração do container quadrado
- `anchor: 'bottom'` para itens de chão/mesa (ancoram pelo ponto de contato); `anchor: 'center'` para a janela (fica na parede)
- **A altura é derivada do aspecto real do PNG** (`Image.resolveAssetSource`) — nada estica nem flutua
- `z` define a ordem de empilhamento; `rot` (graus) e `flip` (espelho X) giram em torno da âncora

Item sem sprite registrado cai no fallback de caixa colorida (`fallbackColor`).
Calibre posições novas no editor visual `public/_editor.html` e transcreva os números pro `sceneLayout.ts`.

### Céu e clima
`SkyLayer` desenha o gradiente da fase do dia (`getDayPhase(hora)` → morning/day/sunset/night), sol ou lua, estrelas à noite e efeito de clima. O clima real vem do Open-Meteo via `useWeather` (código WMO → `mapWeatherCode`), com cache em memória de 30 min (`WEATHER_CACHE_TTL_MS`) e fallback `'clear'`. O céu é recortado dentro do `GLASS_RECT` da janela equipada — cada modelo de janela tem seu retângulo de vidro próprio.

### Pipeline de sprites (escalável)
O gargalo nunca foi gerar a imagem — era **posicionar**. O `sceneLayout` tinha
UMA posição por slot, então `desk_basic`, `desk_normal` e `desk_standing` eram
obrigados a dividir o mesmo `cx`/`by`/`w`. Silhuetas diferentes com a mesma
âncora não encostam no lugar certo: eram 7 posições para 20 itens de setup.

Hoje o fluxo para adicionar um item é:

```bash
# 1. gerar no Gemini (prompts em docs/superpowers/sprite-prompts.md), salvar em
#    assets/sprites/_inbox/
# 2. recortar (chroma-key + trim + resize para 512 de altura)
python3 tools/process_sprite.py assets/sprites/_inbox/X.png assets/sprites/{slot}/x.png

# 3. registrar (gera lib/game/spriteAssets.ts: require() + dimensões do PNG)
python3 tools/sync_sprites.py

# 4. posicionar — arrastar e salvar, sem tocar em código
python3 tools/placement_server.py     # http://localhost:8095/_editor.html
```

**Onde cada coisa mora:**
- `assets/sprites/placements.json` — **fonte de verdade das posições**. Tem um
  padrão por slot (`slots`) e um ajuste opcional por item (`items`). Item sem
  ajuste herda o padrão e já funciona; item ajustado manda no seu.
- `lib/game/sceneLayout.ts` — lê o JSON e expõe `getPlacement(slot, assetKey)`.
- `lib/game/spriteAssets.ts` — **GERADO**, não editar à mão. Metro exige
  `require()` estático, por isso é código e não runtime. Traz `w`/`h` de cada
  PNG porque `Image.resolveAssetSource` não existe no react-native-web (já
  quebrou a cena inteira uma vez).
- `tools/placement_server.py` — serve o editor, lista os sprites reais de
  `assets/` e **grava** o JSON (com `.bak`). Sem ele, calibrar item viraria
  copiar número à mão para dentro do TypeScript.

`python3 tools/sync_sprites.py --check` falha se o registro estiver desatualizado.

> Cadeiras devem ser desenhadas **vistas por trás** para casar com a orientação
> do `base_character`.

### NativeWind vs inline styles
Componentes novos (Plano 3 em diante) usam `style={{}}` inline com `lib/ui/theme.ts`, não `className`, por compatibilidade garantida com RN Web. Componentes antigos (Plano 1-2) ainda usam `className` com NativeWind.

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

**Personalização + animação (proposta, não implementada):** ver
`docs/superpowers/specs/2026-08-09-personalizacao-e-animacao.md`. Decisão central:
personalizar tudo e animar por folhas de sprite é combinatório (5 cabelos × 4 roupas ×
3 headsets × 4 animações = 240 folhas). A arquitetura proposta é recorte com esqueleto —
peças estáticas + animação por transformação no código —, o que torna a conta aditiva.
Ler ANTES de gerar qualquer asset novo: o contrato de canvas co-registrado (§4)
determina o formato de toda imagem futura.

Sistema Visual v2 em andamento — ver `docs/superpowers/specs/2026-06-10-visual-system-v2-design.md` e `docs/superpowers/sprites-workflow.md`. Ordem sugerida: aplicar a migration 003 → completar os sprites de janela → Fase 2 (avatar) → polimento UX/UI e novas mecânicas.

Fora do escopo MVP: social/leaderboards, notificações push, modo offline, integrações GitHub.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
