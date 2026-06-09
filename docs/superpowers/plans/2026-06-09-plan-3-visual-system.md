# Dev Quest — Plan 3: Visual System

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Adicionar o sistema visual completo do Dev Quest — seed de itens no banco, AvatarRenderer em camadas, loja de itens com compra/equip e atualização da home para exibir o avatar equipado.

**Architecture:** Dois novos hooks isolados: `useEquipped` (leve, só lê `equipped_items`, usado pela home) e `useShop` (completo, carrega catálogo + inventário + ações de compra/equip, usado pela loja). `AvatarRenderer` aceita apenas `equippedMap: Map<Slot, string>` e renderiza camadas coloridas ordenadas — nenhum sprite real ainda, projetado para substituição no Plano 4. A tela `shop.tsx` é uma nova aba no Tabs layout existente.

**Tech Stack:** Expo Router v4 Tabs, React Native inline styles (sem NativeWind className), Supabase JS v2, @expo/vector-icons Ionicons, TypeScript, Jest + jest-expo

---

## Mapa de Arquivos

```
supabase/migrations/
  002_seed_items.sql           # CREATE: seed de ~28 itens cobrindo todos os 10 slots

lib/game/
  types.ts                     # VERIFY: Item já tem asset_key e sort_order — sem alterações

lib/hooks/
  useEquipped.ts               # CREATE: fetch leve de equipped_items → Map<Slot, string>
  useShop.ts                   # CREATE: fetch items + user_items + equipped_items + buy + equip

components/avatar/
  AvatarRenderer.tsx           # CREATE: canvas 160×160, camadas coloridas por slot

app/(app)/
  shop.tsx                     # CREATE: tela de loja com filtros, grid 2 colunas, buy/equip
  _layout.tsx                  # MODIFY: adicionar 4ª aba "LOJA" (shop)
  index.tsx                    # MODIFY: trocar AvatarPlaceholder por AvatarRenderer

__tests__/lib/hooks/
  useEquipped.test.ts          # CREATE: testes do hook useEquipped (lógica de mapeamento)
  useShop.test.ts              # CREATE: testes da lógica de buy (coins insuficientes, etc.)
```

---

### Task 1: Seed de Itens (Migration SQL)

**Files:**
- Create: `supabase/migrations/002_seed_items.sql`

- [ ] **Step 1: Criar o arquivo de migration**

Crie `supabase/migrations/002_seed_items.sql` com o conteúdo abaixo. O arquivo usa `INSERT INTO items` com todos os campos obrigatórios: `name`, `slot`, `item_type`, `price_coins`, `required_level`, `is_plus`, `asset_key`, `sort_order`.

```sql
-- 002_seed_items.sql
-- Seed do catálogo inicial de itens (setup + avatar)

INSERT INTO items (name, slot, item_type, price_coins, required_level, is_plus, asset_key, sort_order) VALUES

-- SETUP: monitor
('Monitor CRT',        'monitor', 'setup',  50,  1, false, 'monitor_crt',      10),
('Monitor 24"',        'monitor', 'setup', 150,  3, false, 'monitor_24',       20),
('Monitor Ultrawide',  'monitor', 'setup', 300,  5, true,  'monitor_ultrawide', 30),

-- SETUP: keyboard
('Teclado Membrana',   'keyboard', 'setup',  30,  1, false, 'keyboard_membrane',  10),
('Teclado Mecânico',   'keyboard', 'setup', 100,  2, false, 'keyboard_mechanical', 20),
('Teclado Custom RGB', 'keyboard', 'setup', 250,  4, true,  'keyboard_custom_rgb', 30),

-- SETUP: chair
('Cadeira Simples',    'chair', 'setup',  40,  1, false, 'chair_simple',        10),
('Cadeira Gamer',      'chair', 'setup', 120,  3, false, 'chair_gamer',         20),
('Herman Miller',      'chair', 'setup', 400,  6, true,  'chair_herman_miller', 30),

-- SETUP: desk
('Mesa Básica',        'desk', 'setup',  60,  1, false, 'desk_basic',    10),
('Mesa Normal',        'desk', 'setup',  80,  2, false, 'desk_normal',   20),
('Mesa em Pé',         'desk', 'setup', 350,  5, true,  'desk_standing', 30),

-- SETUP: environment
('Quarto Bagunçado',   'environment', 'setup',   0,  1, false, 'env_messy',        10),
('Planta no Canto',    'environment', 'setup',  70,  2, false, 'env_plant',        20),
('Pro Lighting',       'environment', 'setup', 200,  4, true,  'env_pro_lighting', 30),

-- SETUP: peripherals
('Mouse Simples',      'peripherals', 'setup',  20,  1, false, 'periph_simple_mouse', 10),
('Mouse Gamer',        'peripherals', 'setup',  90,  3, false, 'periph_gaming_mouse', 20),
('Stream Deck',        'peripherals', 'setup', 280,  5, true,  'periph_stream_deck',  30),

-- AVATAR: skin_tone
('Tom de Pele 1',      'skin_tone', 'avatar',  0,  1, false, 'tone_1', 10),
('Tom de Pele 2',      'skin_tone', 'avatar',  0,  1, false, 'tone_2', 20),
('Tom de Pele 3',      'skin_tone', 'avatar',  0,  1, false, 'tone_3', 30),

-- AVATAR: hair
('Cabelo Básico',      'hair', 'avatar',  0,  1, false, 'hair_basic', 10),
('Cabelo Espetado',    'hair', 'avatar', 50,  2, false, 'hair_spiky', 20),

-- AVATAR: outfit
('Camiseta',           'outfit', 'avatar',   0,  1, false, 'outfit_tshirt',       10),
('Moletom',            'outfit', 'avatar',  30,  1, false, 'outfit_hoodie',       20),
('Moletom Python',     'outfit', 'avatar', 150,  3, true,  'outfit_hoodie_python', 30),

-- AVATAR: accessory
('Óculos',             'accessory', 'avatar',  20,  1, false, 'acc_glasses',    10),
('Headphones',         'accessory', 'avatar',  60,  2, false, 'acc_headphones', 20);
```

- [ ] **Step 2: Aplicar a migration via Supabase CLI**

```bash
npx supabase db push
```

Se o projeto ainda não tem link:

```bash
npx supabase link --project-ref <SEU_PROJECT_REF>
npx supabase db push
```

Verifique no Supabase SQL Editor:

```sql
SELECT slot, count(*) FROM items GROUP BY slot ORDER BY slot;
```

Resultado esperado: 10 linhas, cada slot com 2 ou 3 itens.

- [ ] **Step 3: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add supabase/migrations/002_seed_items.sql
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: seed item catalog for all 10 slots"
```

---

### Task 2: Hook `useEquipped` (leve, usado pela home)

**Files:**
- Create: `lib/hooks/useEquipped.ts`
- Create: `__tests__/lib/hooks/useEquipped.test.ts`

- [ ] **Step 1: Escrever o teste que falha**

Crie `__tests__/lib/hooks/useEquipped.test.ts`:

```typescript
// __tests__/lib/hooks/useEquipped.test.ts
import { buildEquippedMap } from '@/lib/hooks/useEquipped';
import type { Slot } from '@/lib/game/types';

describe('buildEquippedMap', () => {
  it('returns empty map for empty rows', () => {
    const result = buildEquippedMap([]);
    expect(result.size).toBe(0);
  });

  it('maps slot to item_id correctly', () => {
    const rows = [
      { slot: 'monitor' as Slot, item_id: 'uuid-monitor' },
      { slot: 'chair' as Slot,   item_id: 'uuid-chair'   },
    ];
    const result = buildEquippedMap(rows);
    expect(result.get('monitor')).toBe('uuid-monitor');
    expect(result.get('chair')).toBe('uuid-chair');
    expect(result.size).toBe(2);
  });

  it('last row wins if duplicate slots exist', () => {
    const rows = [
      { slot: 'monitor' as Slot, item_id: 'uuid-old' },
      { slot: 'monitor' as Slot, item_id: 'uuid-new' },
    ];
    const result = buildEquippedMap(rows);
    expect(result.get('monitor')).toBe('uuid-new');
    expect(result.size).toBe(1);
  });
});
```

- [ ] **Step 2: Executar o teste para confirmar que falha**

```bash
cd /Users/winistonalle/Desktop/projetos/pessoal/dev-quest && npx jest __tests__/lib/hooks/useEquipped.test.ts --no-coverage
```

Resultado esperado: `FAIL` com `Cannot find module '@/lib/hooks/useEquipped'`.

- [ ] **Step 3: Implementar `useEquipped.ts`**

Crie `lib/hooks/useEquipped.ts`:

```typescript
// lib/hooks/useEquipped.ts
import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { Slot } from '@/lib/game/types';

type EquippedRow = { slot: Slot; item_id: string };

export function buildEquippedMap(rows: EquippedRow[]): Map<Slot, string> {
  const map = new Map<Slot, string>();
  for (const row of rows) {
    map.set(row.slot, row.item_id);
  }
  return map;
}

interface UseEquippedReturn {
  equippedMap: Map<Slot, string>;
  loading: boolean;
  refresh: () => Promise<void>;
}

export function useEquipped(userId: string | undefined): UseEquippedReturn {
  const [equippedMap, setEquippedMap] = useState<Map<Slot, string>>(new Map());
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    if (!userId) {
      setLoading(false);
      return;
    }
    const { data, error } = await supabase
      .from('equipped_items')
      .select('slot, item_id')
      .eq('user_id', userId);

    if (error) {
      setLoading(false);
      return;
    }

    setEquippedMap(buildEquippedMap((data ?? []) as EquippedRow[]));
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { equippedMap, loading, refresh: fetch };
}
```

- [ ] **Step 4: Executar o teste para confirmar que passa**

```bash
cd /Users/winistonalle/Desktop/projetos/pessoal/dev-quest && npx jest __tests__/lib/hooks/useEquipped.test.ts --no-coverage
```

Resultado esperado:

```
PASS __tests__/lib/hooks/useEquipped.test.ts
  buildEquippedMap
    ✓ returns empty map for empty rows
    ✓ maps slot to item_id correctly
    ✓ last row wins if duplicate slots exist
```

- [ ] **Step 5: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add lib/hooks/useEquipped.ts __tests__/lib/hooks/useEquipped.test.ts
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: add useEquipped hook (lightweight equipped_items fetch)"
```

---

### Task 3: Hook `useShop` (catálogo + inventário + buy + equip)

**Files:**
- Create: `lib/hooks/useShop.ts`
- Create: `__tests__/lib/hooks/useShop.test.ts`

- [ ] **Step 1: Escrever os testes que falham**

Crie `__tests__/lib/hooks/useShop.test.ts`:

```typescript
// __tests__/lib/hooks/useShop.test.ts
import { canAfford, buildUserItemIds } from '@/lib/hooks/useShop';
import type { Item } from '@/lib/game/types';

const makeItem = (overrides: Partial<Item> = {}): Item => ({
  id: 'item-1',
  name: 'Test Item',
  slot: 'monitor',
  item_type: 'setup',
  price_coins: 100,
  required_level: 1,
  is_plus: false,
  asset_key: 'monitor_test',
  sort_order: 10,
  ...overrides,
});

describe('canAfford', () => {
  it('returns true when coins >= price', () => {
    expect(canAfford(100, makeItem({ price_coins: 100 }))).toBe(true);
  });

  it('returns true when coins > price', () => {
    expect(canAfford(200, makeItem({ price_coins: 100 }))).toBe(true);
  });

  it('returns false when coins < price', () => {
    expect(canAfford(50, makeItem({ price_coins: 100 }))).toBe(false);
  });

  it('returns true when price is 0', () => {
    expect(canAfford(0, makeItem({ price_coins: 0 }))).toBe(true);
  });
});

describe('buildUserItemIds', () => {
  it('returns empty set for empty array', () => {
    expect(buildUserItemIds([]).size).toBe(0);
  });

  it('collects all item_ids into a Set', () => {
    const rows = [{ item_id: 'uuid-a' }, { item_id: 'uuid-b' }];
    const result = buildUserItemIds(rows);
    expect(result.has('uuid-a')).toBe(true);
    expect(result.has('uuid-b')).toBe(true);
    expect(result.size).toBe(2);
  });

  it('deduplicates item_ids', () => {
    const rows = [{ item_id: 'uuid-a' }, { item_id: 'uuid-a' }];
    expect(buildUserItemIds(rows).size).toBe(1);
  });
});
```

- [ ] **Step 2: Executar o teste para confirmar que falha**

```bash
cd /Users/winistonalle/Desktop/projetos/pessoal/dev-quest && npx jest __tests__/lib/hooks/useShop.test.ts --no-coverage
```

Resultado esperado: `FAIL` com `Cannot find module '@/lib/hooks/useShop'`.

- [ ] **Step 3: Implementar `useShop.ts`**

Crie `lib/hooks/useShop.ts`:

```typescript
// lib/hooks/useShop.ts
import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { buildEquippedMap } from '@/lib/hooks/useEquipped';
import type { Item, Slot } from '@/lib/game/types';

// --- Pure helpers (exported for testing) ---

export function canAfford(coins: number, item: Item): boolean {
  return coins >= item.price_coins;
}

export function buildUserItemIds(rows: { item_id: string }[]): Set<string> {
  return new Set(rows.map(r => r.item_id));
}

// --- Hook ---

interface UseShopReturn {
  items: Item[];
  userItemIds: Set<string>;
  equippedMap: Map<Slot, string>;
  loading: boolean;
  error: string | null;
  buy: (item: Item, currentCoins: number) => Promise<{ success: boolean; error?: string }>;
  equip: (item: Item) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useShop(userId: string | undefined): UseShopReturn {
  const [items, setItems] = useState<Item[]>([]);
  const [userItemIds, setUserItemIds] = useState<Set<string>>(new Set());
  const [equippedMap, setEquippedMap] = useState<Map<Slot, string>>(new Map());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    if (!userId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const [itemsRes, userItemsRes, equippedRes] = await Promise.all([
      supabase
        .from('items')
        .select('*')
        .order('slot')
        .order('sort_order'),
      supabase
        .from('user_items')
        .select('item_id')
        .eq('user_id', userId),
      supabase
        .from('equipped_items')
        .select('slot, item_id')
        .eq('user_id', userId),
    ]);

    if (itemsRes.error) {
      setError(itemsRes.error.message);
      setLoading(false);
      return;
    }

    setItems((itemsRes.data ?? []) as Item[]);
    setUserItemIds(buildUserItemIds((userItemsRes.data ?? []) as { item_id: string }[]));
    setEquippedMap(buildEquippedMap((equippedRes.data ?? []) as { slot: Slot; item_id: string }[]));
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const buy = useCallback(
    async (item: Item, currentCoins: number): Promise<{ success: boolean; error?: string }> => {
      if (!userId) return { success: false, error: 'Usuário não autenticado' };

      if (!canAfford(currentCoins, item)) {
        return { success: false, error: 'Moedas insuficientes' };
      }

      const { error: profileError } = await supabase
        .from('profiles')
        .update({ coins: currentCoins - item.price_coins })
        .eq('id', userId);

      if (profileError) return { success: false, error: profileError.message };

      const { error: inventoryError } = await supabase
        .from('user_items')
        .insert({ user_id: userId, item_id: item.id });

      if (inventoryError) return { success: false, error: inventoryError.message };

      const { data: userItemsData } = await supabase
        .from('user_items')
        .select('item_id')
        .eq('user_id', userId);

      setUserItemIds(buildUserItemIds((userItemsData ?? []) as { item_id: string }[]));

      return { success: true };
    },
    [userId],
  );

  const equip = useCallback(
    async (item: Item): Promise<void> => {
      if (!userId) return;

      await supabase
        .from('equipped_items')
        .upsert({ user_id: userId, slot: item.slot, item_id: item.id });

      const { data } = await supabase
        .from('equipped_items')
        .select('slot, item_id')
        .eq('user_id', userId);

      setEquippedMap(buildEquippedMap((data ?? []) as { slot: Slot; item_id: string }[]));
    },
    [userId],
  );

  return { items, userItemIds, equippedMap, loading, error, buy, equip, refresh: fetchAll };
}
```

- [ ] **Step 4: Executar os testes para confirmar que passam**

```bash
cd /Users/winistonalle/Desktop/projetos/pessoal/dev-quest && npx jest __tests__/lib/hooks/useShop.test.ts --no-coverage
```

Resultado esperado:

```
PASS __tests__/lib/hooks/useShop.test.ts
  canAfford
    ✓ returns true when coins >= price
    ✓ returns true when coins > price
    ✓ returns false when coins < price
    ✓ returns true when price is 0
  buildUserItemIds
    ✓ returns empty set for empty array
    ✓ collects all item_ids into a Set
    ✓ deduplicates item_ids
```

- [ ] **Step 5: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add lib/hooks/useShop.ts __tests__/lib/hooks/useShop.test.ts
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: add useShop hook with buy/equip logic (TDD)"
```

---

### Task 4: Componente `AvatarRenderer`

**Files:**
- Create: `components/avatar/AvatarRenderer.tsx`

- [ ] **Step 1: Criar o componente**

Crie `components/avatar/AvatarRenderer.tsx`:

```typescript
// components/avatar/AvatarRenderer.tsx
// Replace colored squares with real sprite images in Plan 4+

import { View } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import type { Slot } from '@/lib/game/types';

export interface AvatarRendererProps {
  equippedMap: Map<Slot, string>;
  size?: 'sm' | 'md' | 'lg';
}

const CANVAS_SIZES = { sm: 80, md: 160, lg: 240 } as const;

const SLOT_LAYERS: {
  slot: Slot;
  color: string;
  top: number;
  left: number;
  width: number;
  height: number;
}[] = [
  { slot: 'environment', color: '#1e3a5f', top: 0,    left: 0,    width: 1,    height: 1    },
  { slot: 'desk',        color: '#5c3317', top: 0.72, left: 0,    width: 1,    height: 0.28 },
  { slot: 'chair',       color: '#2c2c2c', top: 0.55, left: 0,    width: 0.3,  height: 0.45 },
  { slot: 'monitor',     color: '#0d7a5f', top: 0.05, left: 0.25, width: 0.5,  height: 0.35 },
  { slot: 'keyboard',    color: '#3a3a4a', top: 0.67, left: 0.2,  width: 0.45, height: 0.1  },
  { slot: 'peripherals', color: '#4a2060', top: 0.55, left: 0.75, width: 0.22, height: 0.2  },
  { slot: 'outfit',      color: '#1a6b9a', top: 0.42, left: 0.35, width: 0.3,  height: 0.3  },
  { slot: 'skin_tone',   color: '#e8b49a', top: 0.2,  left: 0.38, width: 0.24, height: 0.22 },
  { slot: 'hair',        color: '#3d1f0a', top: 0.15, left: 0.36, width: 0.28, height: 0.12 },
  { slot: 'accessory',   color: '#c0c020', top: 0.22, left: 0.37, width: 0.26, height: 0.08 },
];

export function AvatarRenderer({ equippedMap, size = 'md' }: AvatarRendererProps) {
  const dim = CANVAS_SIZES[size];
  const scale = dim / 160;

  return (
    <View
      style={{
        width: dim,
        height: dim,
        backgroundColor: '#16213e',
        borderWidth: 2,
        borderColor: '#0f3460',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {SLOT_LAYERS.map(({ slot, color, top, left, width, height }) => {
        const assetKey = equippedMap.get(slot);
        if (!assetKey) return null;

        return (
          <View
            key={slot}
            style={{
              position: 'absolute',
              top: top * dim,
              left: left * dim,
              width: width * dim,
              height: height * dim,
              backgroundColor: color,
              borderWidth: 1,
              borderColor: '#ffffff22',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <PixelText
              size="xs"
              style={{
                color: '#ffffff99',
                fontSize: Math.max(4, 6 * scale),
                textAlign: 'center',
                lineHeight: Math.max(6, 8 * scale),
              }}
            >
              {assetKey}
            </PixelText>
          </View>
        );
      })}

      {equippedMap.size === 0 && (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <PixelText size="xs" style={{ color: '#0f3460', textAlign: 'center', lineHeight: 16 }}>
            [DEV]{'\n'}[SETUP]
          </PixelText>
          <PixelText size="xs" style={{ color: '#333333', marginTop: 4 }}>
            IR A LOJA
          </PixelText>
        </View>
      )}
    </View>
  );
}
```

- [ ] **Step 2: Verificar que não há erros de TypeScript**

```bash
cd /Users/winistonalle/Desktop/projetos/pessoal/dev-quest && npx tsc --noEmit
```

Resultado esperado: sem erros.

- [ ] **Step 3: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add components/avatar/AvatarRenderer.tsx
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: add AvatarRenderer component with layered slot visualization"
```

---

### Task 5: Tela de Loja + Atualização do Tab Layout

**Files:**
- Create: `app/(app)/shop.tsx`
- Modify: `app/(app)/_layout.tsx`

- [ ] **Step 1: Criar `app/(app)/shop.tsx`**

```typescript
// app/(app)/shop.tsx
import { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '@/lib/auth/AuthContext';
import { useProfile } from '@/lib/hooks/useProfile';
import { useShop } from '@/lib/hooks/useShop';
import { PixelText } from '@/components/ui/PixelText';
import type { Item, Slot } from '@/lib/game/types';

type Category = 'ALL' | 'SETUP' | 'AVATAR';

const SETUP_SLOTS: Slot[] = ['monitor', 'keyboard', 'chair', 'desk', 'environment', 'peripherals'];
const AVATAR_SLOTS: Slot[] = ['skin_tone', 'hair', 'outfit', 'accessory'];

const SLOT_LABEL: Record<Slot, string> = {
  monitor:      'MONITOR',
  keyboard:     'TECLADO',
  chair:        'CADEIRA',
  desk:         'MESA',
  environment:  'AMBIENTE',
  peripherals:  'PERIFÉRICOS',
  skin_tone:    'TOM DE PELE',
  hair:         'CABELO',
  outfit:       'ROUPA',
  accessory:    'ACESSÓRIO',
};

export default function ShopScreen() {
  const { user } = useAuth();
  const { profile, loading: profileLoading, refresh: refreshProfile } = useProfile(user?.id);
  const { items, userItemIds, equippedMap, loading, error, buy, equip } = useShop(user?.id);

  const [category, setCategory] = useState<Category>('ALL');
  const [slotFilter, setSlotFilter] = useState<Slot | null>(null);

  const chipSlots: Slot[] = category === 'SETUP' ? SETUP_SLOTS : category === 'AVATAR' ? AVATAR_SLOTS : [];

  const filteredItems = items.filter(item => {
    if (category === 'SETUP' && item.item_type !== 'setup') return false;
    if (category === 'AVATAR' && item.item_type !== 'avatar') return false;
    if (slotFilter && item.slot !== slotFilter) return false;
    return true;
  });

  async function handleBuy(item: Item) {
    if (!profile) return;

    if (item.is_plus && !profile.is_plus) {
      Alert.alert('Item Plus', 'Este item requer o plano Plus.');
      return;
    }
    if (profile.level < item.required_level) {
      Alert.alert('Nível insuficiente', `Você precisa ser nível ${item.required_level}.`);
      return;
    }

    Alert.alert(
      'Comprar item?',
      `${item.name}\nPreço: ${item.price_coins} coins`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Comprar',
          onPress: async () => {
            const result = await buy(item, profile.coins);
            if (result.success) {
              await refreshProfile();
              Alert.alert('Comprado!', `${item.name} adicionado ao inventário.`);
            } else {
              Alert.alert('Erro', result.error ?? 'Não foi possível comprar.');
            }
          },
        },
      ],
    );
  }

  async function handleEquip(item: Item) {
    await equip(item);
  }

  function handleCategoryPress(cat: Category) {
    setCategory(cat);
    setSlotFilter(null);
  }

  if (loading || profileLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: '#1a1a2e', alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color="#ffd700" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, backgroundColor: '#1a1a2e', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <PixelText size="xs" style={{ color: '#e94560', textAlign: 'center' }}>
          ERRO AO CARREGAR LOJA
        </PixelText>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#1a1a2e' }}>
      <View style={{
        paddingTop: 48,
        paddingHorizontal: 16,
        paddingBottom: 12,
        backgroundColor: '#16213e',
        borderBottomWidth: 2,
        borderBottomColor: '#0f3460',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <PixelText size="sm" style={{ color: '#ffd700' }}>LOJA</PixelText>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <PixelText size="xs" style={{ color: '#ffd700' }}>$</PixelText>
          <PixelText size="xs" style={{ color: '#ffd700' }}>{profile?.coins ?? 0}</PixelText>
        </View>
      </View>

      <View style={{
        flexDirection: 'row',
        backgroundColor: '#16213e',
        borderBottomWidth: 2,
        borderBottomColor: '#0f3460',
        paddingHorizontal: 16,
        paddingVertical: 8,
        gap: 8,
      }}>
        {(['ALL', 'SETUP', 'AVATAR'] as Category[]).map(cat => (
          <TouchableOpacity
            key={cat}
            onPress={() => handleCategoryPress(cat)}
            style={{
              paddingHorizontal: 12,
              paddingVertical: 6,
              backgroundColor: category === cat ? '#ffd700' : '#0f3460',
              borderWidth: 2,
              borderColor: category === cat ? '#ffd700' : '#333355',
            }}
          >
            <PixelText size="xs" style={{ color: category === cat ? '#1a1a2e' : '#888888' }}>
              {cat}
            </PixelText>
          </TouchableOpacity>
        ))}
      </View>

      {chipSlots.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ backgroundColor: '#16213e', borderBottomWidth: 1, borderBottomColor: '#0f3460' }}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 6, gap: 6, flexDirection: 'row' }}
        >
          {chipSlots.map(slot => (
            <TouchableOpacity
              key={slot}
              onPress={() => setSlotFilter(slotFilter === slot ? null : slot)}
              style={{
                paddingHorizontal: 10,
                paddingVertical: 4,
                backgroundColor: slotFilter === slot ? '#e94560' : '#0f3460',
                borderWidth: 1,
                borderColor: slotFilter === slot ? '#e94560' : '#333355',
              }}
            >
              <PixelText size="xs" style={{ color: slotFilter === slot ? '#ffffff' : '#888888' }}>
                {SLOT_LABEL[slot]}
              </PixelText>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      <FlatList
        data={filteredItems}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={{ padding: 12, gap: 8 }}
        columnWrapperStyle={{ gap: 8 }}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', paddingTop: 48 }}>
            <PixelText size="xs" style={{ color: '#444444' }}>NENHUM ITEM</PixelText>
          </View>
        }
        renderItem={({ item }) => {
          const owned = userItemIds.has(item.id);
          const equipped = equippedMap.get(item.slot) === item.id;
          const plusLocked = item.is_plus && !(profile?.is_plus);
          const levelLocked = profile ? profile.level < item.required_level : true;

          return (
            <View style={{
              flex: 1,
              backgroundColor: '#16213e',
              borderWidth: 2,
              borderColor: equipped ? '#ffd700' : '#0f3460',
              padding: 10,
              gap: 6,
              opacity: plusLocked ? 0.6 : 1,
            }}>
              <PixelText size="xs" style={{ color: '#e0e0e0' }}>
                {item.asset_key}
              </PixelText>

              <PixelText size="xs" style={{ color: '#ffd700' }}>
                {item.price_coins === 0 ? 'GRATIS' : `${item.price_coins}c`}
              </PixelText>

              {item.required_level > 1 && (
                <PixelText size="xs" style={{ color: levelLocked ? '#e94560' : '#888888' }}>
                  LVL {item.required_level}
                </PixelText>
              )}

              {item.is_plus && (
                <PixelText size="xs" style={{ color: '#c084fc' }}>
                  {profile?.is_plus ? 'PLUS' : '[PLUS]'}
                </PixelText>
              )}

              {equipped ? (
                <View style={{ backgroundColor: '#ffd700', padding: 4, alignItems: 'center' }}>
                  <PixelText size="xs" style={{ color: '#1a1a2e' }}>EQUIPADO</PixelText>
                </View>
              ) : owned ? (
                <TouchableOpacity
                  onPress={() => handleEquip(item)}
                  style={{ backgroundColor: '#00ff88', padding: 4, alignItems: 'center' }}
                >
                  <PixelText size="xs" style={{ color: '#1a1a2e' }}>EQUIPAR</PixelText>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={() => handleBuy(item)}
                  disabled={plusLocked || levelLocked}
                  style={{
                    backgroundColor: plusLocked || levelLocked ? '#333355' : '#0f3460',
                    padding: 4,
                    alignItems: 'center',
                    opacity: plusLocked || levelLocked ? 0.5 : 1,
                  }}
                >
                  <PixelText size="xs" style={{ color: '#e0e0e0' }}>
                    {plusLocked || levelLocked ? 'BLOQUEADO' : 'COMPRAR'}
                  </PixelText>
                </TouchableOpacity>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}
```

- [ ] **Step 2: Atualizar `app/(app)/_layout.tsx`**

Substitua o conteúdo de `app/(app)/_layout.tsx` pelo seguinte (adiciona a 4ª aba LOJA):

```typescript
// app/(app)/_layout.tsx
import { Tabs, Redirect } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';
import { View, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AppLayout() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a1a2e' }}>
        <ActivityIndicator color="#ffd700" />
      </View>
    );
  }

  if (!session) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#16213e',
          borderTopColor: '#0f3460',
          borderTopWidth: 2,
          height: 60,
        },
        tabBarActiveTintColor: '#ffd700',
        tabBarInactiveTintColor: '#888888',
        tabBarLabelStyle: {
          fontFamily: 'PressStart2P_400Regular',
          fontSize: 7,
          marginBottom: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'HOME',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="habits"
        options={{
          title: 'HABITS',
          tabBarIcon: ({ color }) => <Ionicons name="repeat" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="todos"
        options={{
          title: 'TASKS',
          tabBarIcon: ({ color }) => <Ionicons name="checkmark-done" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="shop"
        options={{
          title: 'LOJA',
          tabBarIcon: ({ color }) => <Ionicons name="cart-outline" size={20} color={color} />,
        }}
      />
    </Tabs>
  );
}
```

- [ ] **Step 3: Verificar TypeScript**

```bash
cd /Users/winistonalle/Desktop/projetos/pessoal/dev-quest && npx tsc --noEmit
```

Resultado esperado: sem erros.

- [ ] **Step 4: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add "app/(app)/shop.tsx" "app/(app)/_layout.tsx"
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: add shop screen and LOJA tab to navigation"
```

---

### Task 6: Atualizar Home Screen com AvatarRenderer

**Files:**
- Modify: `app/(app)/index.tsx`

- [ ] **Step 1: Substituir a home screen**

Substitua o conteúdo de `app/(app)/index.tsx` pelo seguinte:

```typescript
// app/(app)/index.tsx
import { useState } from 'react';
import { View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';
import { useProfile } from '@/lib/hooks/useProfile';
import { useHabits } from '@/lib/hooks/useHabits';
import { useEquipped } from '@/lib/hooks/useEquipped';
import { StatsBar } from '@/components/game/StatsBar';
import { AvatarRenderer } from '@/components/avatar/AvatarRenderer';
import { RewardToast } from '@/components/game/RewardToast';
import { PixelText } from '@/components/ui/PixelText';
import type { RewardResult } from '@/lib/game/types';

export default function HomeScreen() {
  const { user, signOut } = useAuth();
  const { profile, level, xpProgress, loading: profileLoading } = useProfile(user?.id);
  const { habits, completedTodayIds, complete } = useHabits(user?.id);
  const { equippedMap } = useEquipped(user?.id);
  const [lastReward, setLastReward] = useState<RewardResult | null>(null);

  const todayHabits = habits.slice(0, 3);

  async function handleComplete(habit: typeof habits[0]) {
    const result = await complete(habit);
    if (result.alreadyDoneToday) return;
    setLastReward(result.reward);
  }

  async function handleSignOut() {
    Alert.alert('Sair?', '', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: signOut },
    ]);
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#1a1a2e' }}>
      <RewardToast reward={lastReward} onDismiss={() => setLastReward(null)} />

      <View style={{ paddingTop: 48, paddingHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <PixelText size="xs" style={{ color: '#ffd700' }}>DEV QUEST</PixelText>
        <TouchableOpacity onPress={handleSignOut} style={{ padding: 8 }}>
          <PixelText size="xs" style={{ color: '#666666' }}>SAIR</PixelText>
        </TouchableOpacity>
      </View>

      {!profileLoading && profile && (
        <StatsBar
          level={level}
          xpCurrent={xpProgress.current}
          xpRequired={xpProgress.required}
          coins={profile.coins}
          streak={profile.streak_days}
        />
      )}

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ alignItems: 'center', paddingVertical: 24 }}>
          <AvatarRenderer equippedMap={equippedMap} size="md" />
          <PixelText size="xs" style={{ color: '#666666', marginTop: 12 }}>SEU DEV SETUP</PixelText>
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          <PixelText size="xs" style={{ color: '#888888', marginBottom: 12 }}>HABITOS DE HOJE</PixelText>

          {todayHabits.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 16 }}>
              <PixelText size="xs" style={{ color: '#444444' }}>NENHUM HABITO HOJE</PixelText>
            </View>
          ) : (
            todayHabits.map(habit => {
              const done = completedTodayIds.has(habit.id);
              return (
                <View
                  key={habit.id}
                  style={{
                    backgroundColor: '#16213e',
                    borderWidth: 2,
                    borderColor: done ? '#00ff88' : '#0f3460',
                    padding: 10,
                    marginBottom: 6,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => handleComplete(habit)}
                    disabled={done}
                    style={{
                      width: 24,
                      height: 24,
                      borderWidth: 2,
                      borderColor: done ? '#00ff88' : '#e0e0e0',
                      backgroundColor: done ? '#00ff88' : 'transparent',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {done && <PixelText size="xs" style={{ color: '#1a1a2e' }}>v</PixelText>}
                  </TouchableOpacity>
                  <PixelText size="xs" style={{ color: done ? '#888888' : '#e0e0e0', flex: 1 }}>
                    {habit.name}
                  </PixelText>
                  <PixelText size="xs" style={{ color: '#ffd700' }}>
                    {habit.current_streak}d
                  </PixelText>
                </View>
              );
            })
          )}

          <TouchableOpacity
            onPress={() => router.push('/(app)/habits')}
            style={{ marginTop: 8, alignItems: 'center', padding: 12 }}
          >
            <PixelText size="xs" style={{ color: '#0f3460' }}>VER TODOS OS HABITOS &gt;</PixelText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
```

- [ ] **Step 2: Executar todos os testes**

```bash
cd /Users/winistonalle/Desktop/projetos/pessoal/dev-quest && npx jest --no-coverage
```

Resultado esperado: todos os testes passando (rewards, streak, levelup, useEquipped, useShop).

- [ ] **Step 3: Verificar TypeScript**

```bash
cd /Users/winistonalle/Desktop/projetos/pessoal/dev-quest && npx tsc --noEmit
```

Resultado esperado: sem erros.

- [ ] **Step 4: Commit final**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add "app/(app)/index.tsx"
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: replace AvatarPlaceholder with AvatarRenderer on home screen"
```
