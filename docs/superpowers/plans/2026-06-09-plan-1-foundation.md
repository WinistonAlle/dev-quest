# Dev Quest — Plan 1: Foundation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Criar o projeto Expo Router do zero com autenticação Supabase funcional e o fluxo de onboarding completo, pronto para receber o core loop no Plano 2.

**Architecture:** Expo Router com React Native Web para suportar web agora e mobile depois sem reescrever código. Supabase para auth + banco de dados. NativeWind para estilização com classes Tailwind. O onboarding coleta objetivos e nível do usuário, exibe preview do personagem e oferece o plano Plus (soft sell).

**Tech Stack:** Expo SDK 52+, Expo Router v4, React Native Web, NativeWind v4, Supabase JS v2, TypeScript, Jest, React Native Testing Library

---

## Mapa de Arquivos

```
dev-quest/
├── app.json
├── app.config.ts
├── babel.config.js
├── tailwind.config.js
├── tsconfig.json
├── jest.config.js
├── jest.setup.ts
├── app/
│   ├── _layout.tsx                    # Root layout — AuthProvider
│   ├── (auth)/
│   │   ├── _layout.tsx                # Auth group layout
│   │   ├── login.tsx                  # Login screen
│   │   ├── register.tsx               # Register screen
│   │   └── onboarding/
│   │       ├── _layout.tsx
│   │       ├── goals.tsx              # Tela 1: objetivos
│   │       ├── level.tsx              # Tela 2: nível atual
│   │       ├── preview.tsx            # Tela 3: preview personagem
│   │       └── plus.tsx               # Tela 4: funil Plus
│   └── (app)/
│       ├── _layout.tsx                # App group layout (requer auth)
│       └── index.tsx                  # Placeholder tela principal
├── components/
│   └── ui/
│       ├── Button.tsx                 # Botão reutilizável
│       ├── PixelText.tsx              # Texto com fonte pixel
│       └── ProgressBar.tsx            # Barra de progresso XP
├── lib/
│   ├── supabase.ts                    # Cliente Supabase
│   ├── auth/
│   │   └── AuthContext.tsx            # AuthProvider + useAuth hook
│   ├── onboarding/
│   │   └── store.ts                   # Store em memória para dados do onboarding
│   └── game/
│       ├── types.ts                   # Tipos TypeScript do domínio
│       └── rewards.ts                 # Cálculo de moedas/XP por dificuldade
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql     # Schema completo
└── __tests__/
    └── lib/
        └── game/
            └── rewards.test.ts
```

---

## Task 1: Inicializar o projeto Expo

**Files:**
- Create: `app.json`, `app.config.ts`, `babel.config.js`, `tailwind.config.js`, `tsconfig.json`, `jest.config.js`, `jest.setup.ts`

- [ ] **Step 1: Criar o projeto Expo**

```bash
cd ~/Desktop/projetos/pessoal
npx create-expo-app@latest dev-quest --template blank-typescript
cd dev-quest
```

- [ ] **Step 2: Instalar dependências**

```bash
npx expo install expo-router react-native-web react-dom @expo/metro-runtime
npx expo install @supabase/supabase-js
npx expo install react-native-url-polyfill
npm install nativewind
npm install --save-dev tailwindcss@3.3.2 jest jest-expo @testing-library/react-native @testing-library/jest-native @types/jest ts-jest
npx expo install expo-secure-store expo-linking expo-constants expo-status-bar
```

- [ ] **Step 3: Configurar app.json**

Substitua o conteúdo de `app.json`:

```json
{
  "expo": {
    "name": "Dev Quest",
    "slug": "dev-quest",
    "version": "1.0.0",
    "scheme": "devquest",
    "web": {
      "bundler": "metro",
      "output": "static",
      "favicon": "./assets/favicon.png"
    },
    "plugins": [
      "expo-router"
    ],
    "experiments": {
      "typedRoutes": true
    }
  }
}
```

- [ ] **Step 4: Configurar babel.config.js**

```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ['nativewind/babel'],
  };
};
```

- [ ] **Step 5: Configurar tailwind.config.js**

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'pixel-bg': '#1a1a2e',
        'pixel-surface': '#16213e',
        'pixel-primary': '#0f3460',
        'pixel-accent': '#e94560',
        'pixel-gold': '#ffd700',
        'pixel-green': '#00ff88',
        'pixel-text': '#e0e0e0',
      },
      fontFamily: {
        pixel: ['PressStart2P_400Regular'],
      },
    },
  },
  plugins: [],
};
```

- [ ] **Step 6: Configurar tsconfig.json**

```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

- [ ] **Step 7: Configurar jest.config.js**

```js
module.exports = {
  preset: 'jest-expo',
  setupFiles: ['./jest.setup.ts'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)',
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
};
```

- [ ] **Step 8: Criar jest.setup.ts**

```ts
import '@testing-library/jest-native/extend-expect';
```

- [ ] **Step 9: Verificar que o projeto inicia**

```bash
npx expo start --web
```

Esperado: app abrindo no browser em localhost:8081

- [ ] **Step 10: Commit**

```bash
git init
git add .
git commit -m "feat: initialize expo router project with nativewind and jest"
```

---

## Task 2: Schema do Supabase

**Files:**
- Create: `supabase/migrations/001_initial_schema.sql`

- [ ] **Step 1: Criar o projeto no Supabase**

Acesse https://supabase.com e crie um projeto chamado `dev-quest`. Guarde:
- Project URL
- Anon key (public)

- [ ] **Step 2: Criar o arquivo de migration**

Crie `supabase/migrations/001_initial_schema.sql`:

```sql
-- Habilitar extensão para UUIDs
create extension if not exists "pgcrypto";

-- Perfis de usuário
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique,
  level integer default 1 not null,
  xp integer default 0 not null,
  coins integer default 0 not null,
  streak_days integer default 0 not null,
  last_completion_date date,
  onboarding_goals text[] default '{}',
  onboarding_dev_level text check (onboarding_dev_level in ('junior', 'mid_senior', 'freelancer', 'student')),
  onboarding_completed boolean default false,
  is_plus boolean default false not null,
  created_at timestamptz default now() not null
);

-- Hábitos recorrentes
create table habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade not null,
  name text not null,
  frequency text check (frequency in ('daily', 'weekly')) not null,
  difficulty text check (difficulty in ('easy', 'medium', 'hard')) not null,
  current_streak integer default 0 not null,
  longest_streak integer default 0 not null,
  is_active boolean default true not null,
  created_at timestamptz default now() not null
);

-- To-dos avulsos
create table todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade not null,
  name text not null,
  difficulty text check (difficulty in ('easy', 'medium', 'hard')) not null,
  is_completed boolean default false not null,
  completed_at timestamptz,
  created_at timestamptz default now() not null
);

-- Registro de conclusões de hábitos (um por dia)
create table habit_completions (
  id uuid primary key default gen_random_uuid(),
  habit_id uuid references habits(id) on delete cascade not null,
  user_id uuid references profiles(id) on delete cascade not null,
  completed_date date default current_date not null,
  coins_earned integer not null,
  xp_earned integer not null,
  streak_bonus boolean default false not null,
  created_at timestamptz default now() not null,
  unique(habit_id, completed_date)
);

-- Catálogo de itens (avatar + setup)
create table items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slot text not null check (slot in (
    'monitor', 'keyboard', 'chair', 'desk', 'environment', 'peripherals',
    'skin_tone', 'hair', 'outfit', 'accessory'
  )),
  item_type text not null check (item_type in ('avatar', 'setup')),
  price_coins integer not null,
  required_level integer default 1 not null,
  is_plus boolean default false not null,
  asset_key text not null,
  sort_order integer default 0 not null,
  created_at timestamptz default now() not null
);

-- Inventário do usuário
create table user_items (
  user_id uuid references profiles(id) on delete cascade not null,
  item_id uuid references items(id) not null,
  acquired_at timestamptz default now() not null,
  primary key(user_id, item_id)
);

-- Itens equipados por slot
create table equipped_items (
  user_id uuid references profiles(id) on delete cascade not null,
  slot text not null,
  item_id uuid references items(id) not null,
  primary key(user_id, slot)
);

-- Definição das conquistas
create table achievements (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  name text not null,
  description text not null,
  badge_asset_key text not null
);

-- Conquistas desbloqueadas pelo usuário
create table user_achievements (
  user_id uuid references profiles(id) on delete cascade not null,
  achievement_id uuid references achievements(id) not null,
  unlocked_at timestamptz default now() not null,
  primary key(user_id, achievement_id)
);

-- RLS: habilitar em todas as tabelas
alter table profiles enable row level security;
alter table habits enable row level security;
alter table todos enable row level security;
alter table habit_completions enable row level security;
alter table items enable row level security;
alter table user_items enable row level security;
alter table equipped_items enable row level security;
alter table achievements enable row level security;
alter table user_achievements enable row level security;

-- Policies: profiles
create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

-- Policies: habits
create policy "Users manage own habits" on habits for all using (auth.uid() = user_id);

-- Policies: todos
create policy "Users manage own todos" on todos for all using (auth.uid() = user_id);

-- Policies: habit_completions
create policy "Users manage own completions" on habit_completions for all using (auth.uid() = user_id);

-- Policies: items (catálogo público)
create policy "Anyone can view items" on items for select using (true);

-- Policies: user_items
create policy "Users manage own inventory" on user_items for all using (auth.uid() = user_id);

-- Policies: equipped_items
create policy "Users manage own equipment" on equipped_items for all using (auth.uid() = user_id);

-- Policies: achievements (catálogo público)
create policy "Anyone can view achievements" on achievements for select using (true);

-- Policies: user_achievements
create policy "Users manage own achievements" on user_achievements for all using (auth.uid() = user_id);

-- Trigger: criar profile automaticamente após signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id)
  values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- Seed: conquistas
insert into achievements (key, name, description, badge_asset_key) values
  ('first_commit', 'Primeiro Commit', 'Complete seu primeiro hábito', 'badge_first_commit'),
  ('code_streak', 'Code Streak', 'Mantenha um streak de 7 dias', 'badge_code_streak'),
  ('senior_dev', 'Senior Dev', 'Alcance o nível 10', 'badge_senior_dev'),
  ('no_days_off', 'No Days Off', 'Mantenha um streak de 30 dias', 'badge_no_days_off'),
  ('big_brain', 'Big Brain', 'Complete 100 to-dos', 'badge_big_brain'),
  ('setup_master', 'Setup Master', 'Compre um item de cada categoria', 'badge_setup_master'),
  ('early_adopter', 'Early Adopter', 'Um dos primeiros 500 usuários', 'badge_early_adopter'),
  ('dark_mode_gang', 'Dark Mode Gang', 'Ative um tema exclusivo', 'badge_dark_mode_gang'),
  ('full_stack', 'Full Stack', 'Hábitos ativos em 3 categorias diferentes', 'badge_full_stack');
```

- [ ] **Step 3: Executar migration no Supabase**

No dashboard do Supabase → SQL Editor → cole o conteúdo do arquivo e execute.

- [ ] **Step 4: Verificar tabelas criadas**

No Supabase → Table Editor, confirme que todas as tabelas existem: `profiles`, `habits`, `todos`, `habit_completions`, `items`, `user_items`, `equipped_items`, `achievements`, `user_achievements`.

- [ ] **Step 5: Commit**

```bash
git add supabase/
git commit -m "feat: add supabase schema with rls and achievement seed"
```

---

## Task 3: Cliente Supabase + tipos TypeScript

**Files:**
- Create: `lib/supabase.ts`, `lib/game/types.ts`

- [ ] **Step 1: Criar arquivo `.env.local`**

```bash
touch .env.local
```

Adicionar ao `.env.local` (substitua com os valores do seu projeto Supabase):

```
EXPO_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key-aqui
```

Adicionar `.env.local` ao `.gitignore`.

- [ ] **Step 2: Criar `lib/supabase.ts`**

```ts
import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const ExpoSecureStoreAdapter = {
  getItem: (key: string) => SecureStore.getItemAsync(key),
  setItem: (key: string, value: string) => SecureStore.setItemAsync(key, value),
  removeItem: (key: string) => SecureStore.deleteItemAsync(key),
};

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: Platform.OS === 'web' ? undefined : ExpoSecureStoreAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: Platform.OS === 'web',
  },
});
```

- [ ] **Step 3: Criar `lib/game/types.ts`**

```ts
export type Difficulty = 'easy' | 'medium' | 'hard';
export type Frequency = 'daily' | 'weekly';
export type ItemType = 'avatar' | 'setup';
export type DevLevel = 'junior' | 'mid_senior' | 'freelancer' | 'student';

export type Slot =
  | 'monitor' | 'keyboard' | 'chair' | 'desk' | 'environment' | 'peripherals'
  | 'skin_tone' | 'hair' | 'outfit' | 'accessory';

export interface Profile {
  id: string;
  username: string | null;
  level: number;
  xp: number;
  coins: number;
  streak_days: number;
  last_completion_date: string | null;
  onboarding_goals: string[];
  onboarding_dev_level: DevLevel | null;
  onboarding_completed: boolean;
  is_plus: boolean;
  created_at: string;
}

export interface Habit {
  id: string;
  user_id: string;
  name: string;
  frequency: Frequency;
  difficulty: Difficulty;
  current_streak: number;
  longest_streak: number;
  is_active: boolean;
  created_at: string;
}

export interface Todo {
  id: string;
  user_id: string;
  name: string;
  difficulty: Difficulty;
  is_completed: boolean;
  completed_at: string | null;
  created_at: string;
}

export interface Item {
  id: string;
  name: string;
  slot: Slot;
  item_type: ItemType;
  price_coins: number;
  required_level: number;
  is_plus: boolean;
  asset_key: string;
  sort_order: number;
}

export interface Achievement {
  id: string;
  key: string;
  name: string;
  description: string;
  badge_asset_key: string;
}

export interface RewardResult {
  coins: number;
  xp: number;
  streakBonus: boolean;
}
```

- [ ] **Step 4: Commit**

```bash
git add lib/ .env.local .gitignore
git commit -m "feat: add supabase client and game domain types"
```

---

## Task 4: Lógica de recompensas (TDD)

**Files:**
- Create: `lib/game/rewards.ts`, `__tests__/lib/game/rewards.test.ts`

- [ ] **Step 1: Escrever os testes**

Crie `__tests__/lib/game/rewards.test.ts`:

```ts
import { calculateReward, LEVEL_THRESHOLDS, xpToNextLevel } from '@/lib/game/rewards';

describe('calculateReward', () => {
  it('returns correct coins and xp for easy habit', () => {
    const result = calculateReward('habit', 'easy', 1);
    expect(result.coins).toBe(10);
    expect(result.xp).toBe(15);
    expect(result.streakBonus).toBe(false);
  });

  it('returns correct coins and xp for medium habit', () => {
    const result = calculateReward('habit', 'medium', 1);
    expect(result.coins).toBe(20);
    expect(result.xp).toBe(30);
  });

  it('returns correct coins and xp for hard habit', () => {
    const result = calculateReward('habit', 'hard', 1);
    expect(result.coins).toBe(40);
    expect(result.xp).toBe(60);
  });

  it('applies 50% streak bonus at 7-day streak', () => {
    const result = calculateReward('habit', 'easy', 7);
    expect(result.coins).toBe(15); // 10 * 1.5
    expect(result.streakBonus).toBe(true);
  });

  it('applies streak bonus at multiples of 7', () => {
    const result = calculateReward('habit', 'medium', 14);
    expect(result.coins).toBe(30); // 20 * 1.5
    expect(result.streakBonus).toBe(true);
  });

  it('returns correct coins for easy todo (no streak)', () => {
    const result = calculateReward('todo', 'easy', 0);
    expect(result.coins).toBe(15);
    expect(result.xp).toBe(20);
    expect(result.streakBonus).toBe(false);
  });

  it('returns correct coins for medium todo', () => {
    const result = calculateReward('todo', 'medium', 0);
    expect(result.coins).toBe(35);
    expect(result.xp).toBe(50);
  });

  it('returns correct coins for hard todo', () => {
    const result = calculateReward('todo', 'hard', 0);
    expect(result.coins).toBe(70);
    expect(result.xp).toBe(100);
  });
});

describe('xpToNextLevel', () => {
  it('returns xp needed for level 2', () => {
    expect(xpToNextLevel(1)).toBe(100);
  });

  it('returns higher xp for higher levels', () => {
    expect(xpToNextLevel(5)).toBeGreaterThan(xpToNextLevel(1));
  });
});

describe('LEVEL_THRESHOLDS', () => {
  it('has threshold for level 1', () => {
    expect(LEVEL_THRESHOLDS[1]).toBeDefined();
  });
});
```

- [ ] **Step 2: Rodar os testes e confirmar que falham**

```bash
npx jest __tests__/lib/game/rewards.test.ts --verbose
```

Esperado: FAIL — "Cannot find module '@/lib/game/rewards'"

- [ ] **Step 3: Implementar `lib/game/rewards.ts`**

```ts
import type { Difficulty, RewardResult } from './types';

const HABIT_REWARDS: Record<Difficulty, { coins: number; xp: number }> = {
  easy:   { coins: 10, xp: 15 },
  medium: { coins: 20, xp: 30 },
  hard:   { coins: 40, xp: 60 },
};

const TODO_REWARDS: Record<Difficulty, { coins: number; xp: number }> = {
  easy:   { coins: 15, xp: 20 },
  medium: { coins: 35, xp: 50 },
  hard:   { coins: 70, xp: 100 },
};

const STREAK_BONUS_INTERVAL = 7;
const STREAK_BONUS_MULTIPLIER = 1.5;

export function calculateReward(
  type: 'habit' | 'todo',
  difficulty: Difficulty,
  currentStreak: number
): RewardResult {
  const base = type === 'habit' ? HABIT_REWARDS[difficulty] : TODO_REWARDS[difficulty];
  const streakBonus = type === 'habit' && currentStreak > 0 && currentStreak % STREAK_BONUS_INTERVAL === 0;

  return {
    coins: streakBonus ? Math.floor(base.coins * STREAK_BONUS_MULTIPLIER) : base.coins,
    xp: base.xp,
    streakBonus,
  };
}

// XP necessário para passar do nível `level` para `level + 1`
export function xpToNextLevel(level: number): number {
  return level * 100;
}

// XP acumulado necessário para alcançar o nível `level`
export const LEVEL_THRESHOLDS: Record<number, number> = Object.fromEntries(
  Array.from({ length: 50 }, (_, i) => {
    const level = i + 1;
    const totalXp = Array.from({ length: level - 1 }, (__, j) => xpToNextLevel(j + 1))
      .reduce((acc, val) => acc + val, 0);
    return [level, totalXp];
  })
);
```

- [ ] **Step 4: Rodar os testes e confirmar que passam**

```bash
npx jest __tests__/lib/game/rewards.test.ts --verbose
```

Esperado: PASS (todos os 9 testes)

- [ ] **Step 5: Commit**

```bash
git add lib/game/rewards.ts __tests__/
git commit -m "feat: add rewards calculation with streak bonus (TDD)"
```

---

## Task 5: AuthContext + root layout

**Files:**
- Create: `app/_layout.tsx`, `app/(auth)/_layout.tsx`, `app/(app)/_layout.tsx`
- Create: `lib/auth/AuthContext.tsx`

- [ ] **Step 1: Criar `lib/auth/AuthContext.tsx`**

```tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  session: null,
  user: null,
  loading: true,
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ session, user: session?.user ?? null, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
```

- [ ] **Step 2: Criar `app/_layout.tsx`**

```tsx
import { Slot } from 'expo-router';
import { AuthProvider } from '@/lib/auth/AuthContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <Slot />
    </AuthProvider>
  );
}
```

- [ ] **Step 3: Criar `app/(auth)/_layout.tsx`**

```tsx
import { Redirect, Slot } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';
import { View, ActivityIndicator } from 'react-native';

export default function AuthLayout() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-pixel-bg">
        <ActivityIndicator color="#ffd700" />
      </View>
    );
  }

  if (session) {
    return <Redirect href="/(app)" />;
  }

  return <Slot />;
}
```

- [ ] **Step 4: Criar `app/(app)/_layout.tsx`**

```tsx
import { Redirect, Slot } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';
import { View, ActivityIndicator } from 'react-native';

export default function AppLayout() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-pixel-bg">
        <ActivityIndicator color="#ffd700" />
      </View>
    );
  }

  if (!session) {
    return <Redirect href="/(auth)/login" />;
  }

  return <Slot />;
}
```

- [ ] **Step 5: Commit**

```bash
git add app/ lib/auth/
git commit -m "feat: add auth context and root layout with route protection"
```

---

## Task 6: Componentes UI base

**Files:**
- Create: `components/ui/Button.tsx`, `components/ui/PixelText.tsx`, `components/ui/ProgressBar.tsx`

- [ ] **Step 1: Instalar fonte pixel**

```bash
npx expo install @expo-google-fonts/press-start-2p expo-font
```

- [ ] **Step 2: Adicionar fonte no root layout**

Edite `app/_layout.tsx`:

```tsx
import { Slot } from 'expo-router';
import { useFonts, PressStart2P_400Regular } from '@expo-google-fonts/press-start-2p';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { AuthProvider } from '@/lib/auth/AuthContext';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ PressStart2P_400Regular });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <AuthProvider>
      <Slot />
    </AuthProvider>
  );
}
```

- [ ] **Step 3: Criar `components/ui/PixelText.tsx`**

```tsx
import { Text, TextProps } from 'react-native';

interface PixelTextProps extends TextProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

const sizes = { xs: 8, sm: 10, md: 12, lg: 16 };

export function PixelText({ size = 'sm', style, ...props }: PixelTextProps) {
  return (
    <Text
      style={[{ fontFamily: 'PressStart2P_400Regular', fontSize: sizes[size], color: '#e0e0e0', lineHeight: sizes[size] * 1.8 }, style]}
      {...props}
    />
  );
}
```

- [ ] **Step 4: Criar `components/ui/Button.tsx`**

```tsx
import { TouchableOpacity, TouchableOpacityProps, View } from 'react-native';
import { PixelText } from './PixelText';

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'gold';
}

const variants = {
  primary:   { bg: 'bg-pixel-accent',   text: '#fff' },
  secondary: { bg: 'bg-pixel-surface',  text: '#e0e0e0' },
  gold:      { bg: 'bg-pixel-gold',     text: '#1a1a2e' },
};

export function Button({ label, variant = 'primary', style, ...props }: ButtonProps) {
  const v = variants[variant];
  return (
    <TouchableOpacity
      className={`${v.bg} px-6 py-4 border-2 border-pixel-text active:opacity-70`}
      style={[{ borderRadius: 0 }, style as any]}
      {...props}
    >
      <PixelText size="xs" style={{ color: v.text, textAlign: 'center' }}>
        {label}
      </PixelText>
    </TouchableOpacity>
  );
}
```

- [ ] **Step 5: Criar `components/ui/ProgressBar.tsx`**

```tsx
import { View } from 'react-native';
import { PixelText } from './PixelText';

interface ProgressBarProps {
  current: number;
  max: number;
  label?: string;
  color?: string;
}

export function ProgressBar({ current, max, label, color = '#ffd700' }: ProgressBarProps) {
  const pct = Math.min((current / max) * 100, 100);
  return (
    <View className="w-full">
      {label && <PixelText size="xs" className="mb-1">{label}</PixelText>}
      <View className="h-4 bg-pixel-surface border border-pixel-text w-full">
        <View style={{ width: `${pct}%`, backgroundColor: color, height: '100%' }} />
      </View>
    </View>
  );
}
```

- [ ] **Step 6: Commit**

```bash
git add components/ app/_layout.tsx
git commit -m "feat: add pixel font and base ui components (Button, PixelText, ProgressBar)"
```

---

## Task 7: Tela de Login e Register

**Files:**
- Create: `app/(auth)/login.tsx`, `app/(auth)/register.tsx`

- [ ] **Step 1: Criar `app/(auth)/login.tsx`**

```tsx
import { useState } from 'react';
import { View, TextInput, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Link, router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email || !password) {
      Alert.alert('Erro', 'Preencha email e senha.');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) Alert.alert('Erro ao entrar', error.message);
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-pixel-bg"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6">
        <View className="flex-1 justify-center py-12 gap-6">
          <PixelText size="lg" style={{ color: '#ffd700', textAlign: 'center', marginBottom: 32 }}>
            DEV QUEST
          </PixelText>

          <TextInput
            placeholder="Email"
            placeholderTextColor="#666"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            className="bg-pixel-surface border border-pixel-text px-4 py-3 text-pixel-text"
            style={{ fontFamily: 'PressStart2P_400Regular', fontSize: 10 }}
          />

          <TextInput
            placeholder="Senha"
            placeholderTextColor="#666"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            className="bg-pixel-surface border border-pixel-text px-4 py-3 text-pixel-text"
            style={{ fontFamily: 'PressStart2P_400Regular', fontSize: 10 }}
          />

          <Button label={loading ? 'Entrando...' : 'Entrar'} onPress={handleLogin} disabled={loading} />

          <Link href="/(auth)/register" asChild>
            <Button label="Criar conta" variant="secondary" />
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
```

- [ ] **Step 2: Criar `app/(auth)/register.tsx`**

```tsx
import { useState } from 'react';
import { View, TextInput, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!email || !password) {
      Alert.alert('Erro', 'Preencha email e senha.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Erro', 'Senha deve ter pelo menos 6 caracteres.');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signUp({ email, password });
    setLoading(false);
    if (error) {
      Alert.alert('Erro ao criar conta', error.message);
    } else {
      router.replace('/(auth)/onboarding/goals');
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-pixel-bg"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6">
        <View className="flex-1 justify-center py-12 gap-6">
          <PixelText size="md" style={{ color: '#ffd700', textAlign: 'center', marginBottom: 32 }}>
            CRIAR CONTA
          </PixelText>

          <TextInput
            placeholder="Email"
            placeholderTextColor="#666"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            className="bg-pixel-surface border border-pixel-text px-4 py-3 text-pixel-text"
            style={{ fontFamily: 'PressStart2P_400Regular', fontSize: 10 }}
          />

          <TextInput
            placeholder="Senha (mín. 6 caracteres)"
            placeholderTextColor="#666"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            className="bg-pixel-surface border border-pixel-text px-4 py-3 text-pixel-text"
            style={{ fontFamily: 'PressStart2P_400Regular', fontSize: 10 }}
          />

          <Button label={loading ? 'Criando...' : 'Criar conta'} onPress={handleRegister} disabled={loading} variant="gold" />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
```

- [ ] **Step 3: Testar no browser**

```bash
npx expo start --web
```

Navegar para `/login`. Confirmar que os campos e botões aparecem. Tentar login com credenciais inválidas — deve exibir Alert de erro.

- [ ] **Step 4: Commit**

```bash
git add app/(auth)/login.tsx app/(auth)/register.tsx
git commit -m "feat: add login and register screens"
```

---

## Task 8: Onboarding — Telas 1 e 2

**Files:**
- Create: `app/(auth)/onboarding/_layout.tsx`, `app/(auth)/onboarding/goals.tsx`, `app/(auth)/onboarding/level.tsx`
- Create: `lib/onboarding/store.ts`

- [ ] **Step 1: Criar store de onboarding em memória**

Crie `lib/onboarding/store.ts`:

```ts
import { DevLevel } from '@/lib/game/types';

// Store simples em memória para coletar respostas antes de salvar no Supabase
interface OnboardingData {
  goals: string[];
  devLevel: DevLevel | null;
}

let data: OnboardingData = { goals: [], devLevel: null };

export const onboardingStore = {
  setGoals: (goals: string[]) => { data.goals = goals; },
  setDevLevel: (level: DevLevel) => { data.devLevel = level; },
  getData: () => ({ ...data }),
  reset: () => { data = { goals: [], devLevel: null }; },
};
```

- [ ] **Step 2: Criar `app/(auth)/onboarding/_layout.tsx`**

```tsx
import { Slot } from 'expo-router';
import { View } from 'react-native';

export default function OnboardingLayout() {
  return (
    <View className="flex-1 bg-pixel-bg">
      <Slot />
    </View>
  );
}
```

- [ ] **Step 3: Criar `app/(auth)/onboarding/goals.tsx`**

```tsx
import { useState } from 'react';
import { View, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';
import { onboardingStore } from '@/lib/onboarding/store';

const GOALS = [
  { key: 'learn_coding', label: 'Aprender programação' },
  { key: 'be_productive', label: 'Ser mais produtivo' },
  { key: 'healthy_habits', label: 'Hábitos saudáveis' },
  { key: 'work_life_balance', label: 'Equilíbrio trabalho/vida' },
  { key: 'all', label: 'Tudo acima' },
];

export default function GoalsScreen() {
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(key: string) {
    if (key === 'all') {
      setSelected(['all']);
      return;
    }
    setSelected(prev =>
      prev.includes(key)
        ? prev.filter(k => k !== key)
        : [...prev.filter(k => k !== 'all'), key]
    );
  }

  function handleNext() {
    if (selected.length === 0) return;
    onboardingStore.setGoals(selected);
    router.push('/(auth)/onboarding/level');
  }

  return (
    <ScrollView className="flex-1 px-6" contentContainerStyle={{ paddingVertical: 48 }}>
      <PixelText size="xs" style={{ color: '#888', marginBottom: 8 }}>PASSO 1 DE 4</PixelText>
      <PixelText size="md" style={{ color: '#ffd700', marginBottom: 32 }}>
        O QUE VOCÊ QUER MELHORAR?
      </PixelText>

      <View className="gap-3 mb-8">
        {GOALS.map(goal => (
          <TouchableOpacity
            key={goal.key}
            onPress={() => toggle(goal.key)}
            className={`px-4 py-4 border-2 ${selected.includes(goal.key) ? 'border-pixel-gold bg-pixel-primary' : 'border-pixel-text bg-pixel-surface'}`}
          >
            <PixelText size="xs" style={{ color: selected.includes(goal.key) ? '#ffd700' : '#e0e0e0' }}>
              {selected.includes(goal.key) ? '▶ ' : '  '}{goal.label}
            </PixelText>
          </TouchableOpacity>
        ))}
      </View>

      <Button label="PRÓXIMO ▶" onPress={handleNext} disabled={selected.length === 0} variant="gold" />
    </ScrollView>
  );
}
```

- [ ] **Step 4: Criar `app/(auth)/onboarding/level.tsx`**

```tsx
import { useState } from 'react';
import { View, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';
import { onboardingStore } from '@/lib/onboarding/store';
import type { DevLevel } from '@/lib/game/types';

const LEVELS: { key: DevLevel; label: string; description: string }[] = [
  { key: 'junior',      label: 'JUNIOR',      description: 'Começando a carreira' },
  { key: 'mid_senior',  label: 'MID / SENIOR', description: 'Querendo evoluir' },
  { key: 'freelancer',  label: 'FREELANCER',   description: 'Por conta própria' },
  { key: 'student',     label: 'ESTUDANTE',    description: 'Aprendendo ainda' },
];

export default function LevelScreen() {
  const [selected, setSelected] = useState<DevLevel | null>(null);

  function handleNext() {
    if (!selected) return;
    onboardingStore.setDevLevel(selected);
    router.push('/(auth)/onboarding/preview');
  }

  return (
    <ScrollView className="flex-1 px-6" contentContainerStyle={{ paddingVertical: 48 }}>
      <PixelText size="xs" style={{ color: '#888', marginBottom: 8 }}>PASSO 2 DE 4</PixelText>
      <PixelText size="md" style={{ color: '#ffd700', marginBottom: 32 }}>
        COMO VOCÊ SE DESCREVE?
      </PixelText>

      <View className="gap-3 mb-8">
        {LEVELS.map(level => (
          <TouchableOpacity
            key={level.key}
            onPress={() => setSelected(level.key)}
            className={`px-4 py-4 border-2 ${selected === level.key ? 'border-pixel-gold bg-pixel-primary' : 'border-pixel-text bg-pixel-surface'}`}
          >
            <PixelText size="xs" style={{ color: selected === level.key ? '#ffd700' : '#e0e0e0' }}>
              {selected === level.key ? '▶ ' : '  '}{level.label}
            </PixelText>
            <PixelText size="xs" style={{ color: '#666', marginTop: 4 }}>
              {level.description}
            </PixelText>
          </TouchableOpacity>
        ))}
      </View>

      <Button label="PRÓXIMO ▶" onPress={handleNext} disabled={!selected} variant="gold" />
    </ScrollView>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add app/(auth)/onboarding/ lib/onboarding/
git commit -m "feat: add onboarding steps 1-2 (goals and dev level)"
```

---

## Task 9: Onboarding — Telas 3 e 4 + salvar no Supabase

**Files:**
- Create: `app/(auth)/onboarding/preview.tsx`, `app/(auth)/onboarding/plus.tsx`

- [ ] **Step 1: Criar `app/(auth)/onboarding/preview.tsx`**

```tsx
import { View } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';

export default function PreviewScreen() {
  return (
    <View className="flex-1 px-6 justify-center items-center gap-8" style={{ paddingVertical: 48 }}>
      <PixelText size="xs" style={{ color: '#888' }}>PASSO 3 DE 4</PixelText>

      <PixelText size="sm" style={{ color: '#ffd700', textAlign: 'center' }}>
        SEU SETUP INICIAL
      </PixelText>

      {/* Placeholder visual — substituir por sprite pixel art no Plano 3 */}
      <View className="w-64 h-48 bg-pixel-surface border-2 border-pixel-text items-center justify-center">
        <PixelText size="xs" style={{ color: '#666', textAlign: 'center' }}>
          [PIXEL ART]{'\n'}SETUP BÁSICO
        </PixelText>
      </View>

      <PixelText size="xs" style={{ color: '#888', textAlign: 'center', lineHeight: 20 }}>
        É aqui que você começa.{'\n'}Vai depender de você{'\n'}até onde chega.
      </PixelText>

      <Button
        label="VER MINHA MISSÃO ▶"
        onPress={() => router.push('/(auth)/onboarding/plus')}
        variant="gold"
      />
    </View>
  );
}
```

- [ ] **Step 2: Criar `app/(auth)/onboarding/plus.tsx`**

```tsx
import { useState } from 'react';
import { View, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { onboardingStore } from '@/lib/onboarding/store';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';
import { useAuth } from '@/lib/auth/AuthContext';

const SUGGESTED_HABITS_BY_GOAL: Record<string, string[]> = {
  learn_coding:       ['Estudar 30 min', 'Fazer 1 exercício de algoritmo', 'Ler documentação'],
  be_productive:      ['Planejar o dia', 'Deep work 2h sem distrações', 'Revisar tarefas do dia'],
  healthy_habits:     ['Exercitar 30 min', 'Beber 2L de água', 'Dormir 8h'],
  work_life_balance:  ['Parar no horário', 'Fazer uma pausa longa', 'Tempo offline'],
  all:                ['Estudar 30 min', 'Exercitar 30 min', 'Planejar o dia'],
};

function getSuggestedHabits(goals: string[]): string[] {
  const firstGoal = goals[0] ?? 'all';
  return SUGGESTED_HABITS_BY_GOAL[firstGoal] ?? SUGGESTED_HABITS_BY_GOAL['all'];
}

export default function PlusScreen() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const data = onboardingStore.getData();
  const habits = getSuggestedHabits(data.goals);

  async function saveAndStart() {
    if (!user) return;
    setLoading(true);
    const { error } = await supabase
      .from('profiles')
      .update({
        onboarding_goals: data.goals,
        onboarding_dev_level: data.devLevel,
        onboarding_completed: true,
      })
      .eq('id', user.id);

    setLoading(false);
    if (error) {
      Alert.alert('Erro', 'Não foi possível salvar. Tente novamente.');
      return;
    }
    onboardingStore.reset();
    router.replace('/(app)');
  }

  return (
    <ScrollView className="flex-1 px-6" contentContainerStyle={{ paddingVertical: 48 }}>
      <PixelText size="xs" style={{ color: '#888', marginBottom: 8 }}>PASSO 4 DE 4</PixelText>
      <PixelText size="sm" style={{ color: '#ffd700', marginBottom: 24 }}>
        SUA MISSÃO COMEÇA AQUI
      </PixelText>

      <PixelText size="xs" style={{ color: '#888', marginBottom: 12 }}>HÁBITOS SUGERIDOS:</PixelText>
      <View className="gap-2 mb-8">
        {habits.map((habit, i) => (
          <View key={i} className="flex-row items-center gap-2">
            <PixelText size="xs" style={{ color: '#00ff88' }}>▶</PixelText>
            <PixelText size="xs">{habit}</PixelText>
          </View>
        ))}
      </View>

      <View className="bg-pixel-surface border-2 border-pixel-gold p-4 mb-6 gap-3">
        <PixelText size="xs" style={{ color: '#ffd700' }}>⭐ PLUS — FUNDADOR</PixelText>
        <PixelText size="xs" style={{ color: '#888' }}>
          Setup premium, badge exclusivo, personagem animado e muito mais.
        </PixelText>
        <Button label="DESBLOQUEAR TUDO" variant="gold" onPress={() => Alert.alert('Em breve!', 'O plano Plus estará disponível em breve.')} />
      </View>

      <Button
        label={loading ? 'SALVANDO...' : 'COMEÇAR GRÁTIS ▶'}
        onPress={saveAndStart}
        disabled={loading}
        variant="secondary"
      />
    </ScrollView>
  );
}
```

- [ ] **Step 3: Testar o fluxo completo**

```bash
npx expo start --web
```

1. Acessar `/register` → criar conta
2. Deve redirecionar para `/onboarding/goals`
3. Selecionar objetivos → avançar para `/onboarding/level`
4. Selecionar nível → avançar para `/onboarding/preview`
5. Avançar para `/onboarding/plus`
6. Clicar "Começar Grátis" → deve redirecionar para `/(app)`
7. No Supabase → Table Editor → `profiles` → confirmar que `onboarding_completed = true` e goals/level salvos

- [ ] **Step 4: Commit**

```bash
git add app/(auth)/onboarding/preview.tsx app/(auth)/onboarding/plus.tsx
git commit -m "feat: add onboarding steps 3-4 with supabase profile save"
```

---

## Task 10: Placeholder da tela principal

**Files:**
- Create: `app/(app)/index.tsx`

- [ ] **Step 1: Criar tela principal placeholder**

```tsx
import { View } from 'react-native';
import { useAuth } from '@/lib/auth/AuthContext';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';

export default function HomeScreen() {
  const { signOut } = useAuth();

  return (
    <View className="flex-1 bg-pixel-bg items-center justify-center gap-8 px-6">
      <PixelText size="lg" style={{ color: '#ffd700' }}>DEV QUEST</PixelText>
      <PixelText size="xs" style={{ color: '#00ff88', textAlign: 'center' }}>
        PLANO 2: CORE LOOP{'\n'}EM CONSTRUÇÃO...
      </PixelText>
      <Button label="SAIR" variant="secondary" onPress={signOut} />
    </View>
  );
}
```

- [ ] **Step 2: Verificar fluxo completo**

```bash
npx expo start --web
```

Confirmar:
- Usuário não logado → redireciona para `/login`
- Login com conta existente → vai para `/(app)` (tela placeholder)
- Usuário novo → vai para onboarding → completa → vai para `/(app)`
- Botão "Sair" → redireciona para `/login`

- [ ] **Step 3: Rodar todos os testes**

```bash
npx jest --verbose
```

Esperado: todos os testes passando.

- [ ] **Step 4: Commit final**

```bash
git add app/(app)/index.tsx
git commit -m "feat: add placeholder home screen — plan 1 complete"
```

---

## Verificação Final do Plano 1

Ao final desta etapa, o projeto deve ter:

- [ ] Projeto Expo rodando no browser (`npx expo start --web`)
- [ ] Schema completo no Supabase com RLS ativo
- [ ] Auth funcionando (register → onboarding → app / login → app)
- [ ] Onboarding com 4 telas salvando dados no Supabase
- [ ] Fonte pixel art aplicada globalmente
- [ ] Componentes base: `Button`, `PixelText`, `ProgressBar`
- [ ] Lógica de recompensas testada (`npx jest --verbose` → PASS)
- [ ] Rota protegida: usuário não logado não acessa `/(app)`

---

## Próximo: Plano 2 — Core Loop

O Plano 2 implementa:
- Tela principal com avatar pixel art placeholder + desk
- CRUD de hábitos (criar, listar, completar, deletar)
- CRUD de to-dos
- Atualização de coins/XP/streaks no perfil
- Animação de recompensa ao completar tarefa
