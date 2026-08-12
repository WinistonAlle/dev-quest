# Rearranjo do setup pelo usuário — Plano de Implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deixar o usuário arrastar os itens do setup dentro de zonas válidas, com o arranjo salvo por perfil — sem gerar nenhum asset novo.

**Architecture:** O ajuste é gravado como **deslocamento** (`dx`, `dy`) por slot em `profiles.scene_layout jsonb`, somado sobre a posição base (quadro co-registrado ou âncora). Zonas por slot limitam o arrasto na escrita e na leitura. A ordem de empilhamento passa a separar pilha fixa (mesa e itens de mesa) de atores de chão, ordenados por profundidade.

**Tech Stack:** `PanResponder` do core do React Native (o projeto não tem `gesture-handler` nem `reanimated`), TypeScript strict, Jest via `jest.game.config.js`.

**Degradação:** `useProfile` faz `select('*')`, então sem a migration 007 o campo volta indefinido e a cena renderiza como hoje. Só o salvar falha, e falha com aviso.

---

## Estrutura de arquivos

| Arquivo | Responsabilidade |
|---|---|
| `supabase/migrations/007_scene_layout.sql` | Coluna `scene_layout` |
| `lib/game/sceneZones.ts` | `ZONES` por slot e `clampDelta` |
| `lib/game/userLayout.ts` | Tipo do layout, `parseUserLayout`, `applyDelta` |
| `lib/game/depthSort.ts` | Ordem de empilhamento em dois grupos |
| `components/scene/ArrangeMode.tsx` | Alças de arraste e zona visível |
| `components/scene/SceneRenderer.tsx` | Aceita `layout` e aplica os deslocamentos |
| `components/scene/SceneStage.tsx` | Botão `reorganizar` |
| `app/(app)/home.tsx` | Liga o modo, salva no Supabase |

---

## Task 1: Migration

**Files:**
- Create: `supabase/migrations/007_scene_layout.sql`

- [ ] **Step 1: Escrever a migration**

```sql
-- 007_scene_layout.sql
-- Arranjo do setup escolhido pelo usuário.
--
-- Guarda DESLOCAMENTO por slot, não posição absoluta: todo sprite atual é
-- co-registrado e se posiciona pelo próprio frame, então gravar cx/by trocaria
-- o modo de renderização e o item pularia de lugar no primeiro toque.
--
-- Formato: { "chair": { "dx": 0.02, "dy": -0.01 }, ... }
-- jsonb (não json) para comparação e indexação futuras sem reparse.

alter table public.profiles
  add column if not exists scene_layout jsonb;
```

Sem constraint de formato: o conteúdo é validado no cliente por `parseUserLayout`,
que descarta entrada malformada. Uma checagem em SQL sobre estrutura de jsonb
seria custosa de escrever e de manter, e não substituiria a validação na leitura —
que precisa existir de qualquer jeito, porque zonas mudam entre versões.

- [ ] **Step 2: Aplicar no Supabase**

Colar no SQL Editor e executar. Verificar:

```sql
select column_name, data_type from information_schema.columns
where table_name = 'profiles' and column_name = 'scene_layout';
```

Esperado: uma linha, `jsonb`.

- [ ] **Step 3: Commit**

```bash
git add supabase/migrations/007_scene_layout.sql
git commit -m "feat(db): coluna scene_layout para o arranjo do usuário"
```

---

## Task 2: Zonas e clamp

**Files:**
- Create: `lib/game/sceneZones.ts`
- Test: `__tests__/lib/game/sceneZones.test.ts`

- [ ] **Step 1: Escrever o teste que falha**

```ts
// __tests__/lib/game/sceneZones.test.ts
import { ZONES, clampDelta, zoneFor } from '@/lib/game/sceneZones';

describe('ZONES', () => {
  it('toda zona tem limites coerentes', () => {
    for (const zone of Object.values(ZONES)) {
      expect(zone.x1).toBeGreaterThan(zone.x0);
      expect(zone.y1).toBeGreaterThan(zone.y0);
    }
  });

  it('zonas ficam dentro do container', () => {
    for (const zone of Object.values(ZONES)) {
      expect(zone.x0).toBeGreaterThanOrEqual(0);
      expect(zone.y0).toBeGreaterThanOrEqual(0);
      expect(zone.x1).toBeLessThanOrEqual(1);
      expect(zone.y1).toBeLessThanOrEqual(1);
    }
  });
});

describe('zoneFor', () => {
  it('itens de mesa compartilham a zona da superfície', () => {
    expect(zoneFor('monitor')).toBe(zoneFor('keyboard'));
    expect(zoneFor('keyboard')).toBe(zoneFor('peripherals'));
  });

  it('cadeira e ambiente ficam no chão', () => {
    expect(zoneFor('chair')).toBe(zoneFor('environment'));
  });

  it('slot sem zona devolve undefined', () => {
    expect(zoneFor('hair')).toBeUndefined();
  });
});

describe('clampDelta', () => {
  const base = { x: 0.30, y: 0.47 };   // dentro da zona de mesa

  it('deslocamento pequeno passa intacto', () => {
    const d = clampDelta('monitor', base, { dx: 0.01, dy: 0.005 });
    expect(d.dx).toBeCloseTo(0.01, 6);
    expect(d.dy).toBeCloseTo(0.005, 6);
  });

  it('deslocamento que sairia da zona é reduzido até o limite', () => {
    const zone = zoneFor('monitor')!;
    const d = clampDelta('monitor', base, { dx: 5, dy: 5 });
    expect(base.x + d.dx).toBeCloseTo(zone.x1, 6);
    expect(base.y + d.dy).toBeCloseTo(zone.y1, 6);
  });

  it('limita também no sentido negativo', () => {
    const zone = zoneFor('monitor')!;
    const d = clampDelta('monitor', base, { dx: -5, dy: -5 });
    expect(base.x + d.dx).toBeCloseTo(zone.x0, 6);
    expect(base.y + d.dy).toBeCloseTo(zone.y0, 6);
  });

  it('é idempotente: aplicar de novo não muda nada', () => {
    const once = clampDelta('monitor', base, { dx: 5, dy: -5 });
    const moved = { x: base.x + once.dx, y: base.y + once.dy };
    const twice = clampDelta('monitor', moved, { dx: 0, dy: 0 });
    expect(twice.dx).toBeCloseTo(0, 6);
    expect(twice.dy).toBeCloseTo(0, 6);
  });

  it('slot sem zona não sofre limite', () => {
    const d = clampDelta('hair', base, { dx: 9, dy: 9 });
    expect(d).toEqual({ dx: 9, dy: 9 });
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx jest --config jest.game.config.js __tests__/lib/game/sceneZones.test.ts`
Expected: FAIL — `Cannot find module '@/lib/game/sceneZones'`

- [ ] **Step 3: Implementar**

```ts
// lib/game/sceneZones.ts
import type { Slot } from './types';

// Regiões válidas para cada família de item, em fração do container quadrado.
//
// Sem isto, arrastar livre produz monitor flutuando no ar. A zona é o que
// garante que QUALQUER arranjo possível continue parecendo um quarto — é a
// diferença entre dar liberdade e dar corda.
//
// Os números acompanham a geometria isométrica do base_room: a superfície da
// mesa é uma faixa estreita, o chão é a área ampla à frente, e a parede é o
// trecho onde a janela cabe.

export interface Zone {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

export const ZONES: Record<string, Zone> = {
  deskTop: { x0: 0.19, y0: 0.40, x1: 0.45, y1: 0.53 },
  floor:   { x0: 0.20, y0: 0.58, x1: 0.80, y1: 0.80 },
  wall:    { x0: 0.55, y0: 0.24, x1: 0.86, y1: 0.44 },
};

const SLOT_ZONE: Partial<Record<Slot, keyof typeof ZONES>> = {
  monitor: 'deskTop',
  keyboard: 'deskTop',
  peripherals: 'deskTop',
  chair: 'floor',
  environment: 'floor',
  window: 'wall',
  // desk não entra: mover a mesa exigiria que os itens dela a acompanhassem
  // (parentesco). É a simplificação declarada da v1.
};

export function zoneFor(slot: Slot | string): Zone | undefined {
  const key = SLOT_ZONE[slot as Slot];
  return key ? ZONES[key] : undefined;
}

export interface Delta {
  dx: number;
  dy: number;
}

/**
 * Limita o deslocamento para que a posição resultante fique dentro da zona.
 *
 * Usado na ESCRITA (enquanto arrasta) e na LEITURA (ao montar a cena): zonas
 * podem mudar entre versões, e layout gravado antes disso não pode renderizar
 * item fora do lugar.
 */
export function clampDelta(slot: Slot | string, base: { x: number; y: number }, delta: Delta): Delta {
  const zone = zoneFor(slot);
  if (!zone) return delta;
  const x = Math.min(zone.x1, Math.max(zone.x0, base.x + delta.dx));
  const y = Math.min(zone.y1, Math.max(zone.y0, base.y + delta.dy));
  return { dx: x - base.x, dy: y - base.y };
}
```

- [ ] **Step 4: Rodar e ver passar**

Run: `npx jest --config jest.game.config.js __tests__/lib/game/sceneZones.test.ts`
Expected: PASS — 10 testes

- [ ] **Step 5: Commit**

```bash
git add lib/game/sceneZones.ts __tests__/lib/game/sceneZones.test.ts
git commit -m "feat(cena): zonas por slot e clamp de deslocamento"
```

---

## Task 3: Layout do usuário

**Files:**
- Create: `lib/game/userLayout.ts`
- Test: `__tests__/lib/game/userLayout.test.ts`

- [ ] **Step 1: Escrever o teste que falha**

```ts
// __tests__/lib/game/userLayout.test.ts
import { parseUserLayout, deltaFor, withDelta } from '@/lib/game/userLayout';

describe('parseUserLayout', () => {
  it('nulo vira layout vazio', () => {
    expect(parseUserLayout(null)).toEqual({});
    expect(parseUserLayout(undefined)).toEqual({});
  });

  it('aceita entradas bem formadas', () => {
    const parsed = parseUserLayout({ chair: { dx: 0.02, dy: -0.01 } });
    expect(parsed.chair).toEqual({ dx: 0.02, dy: -0.01 });
  });

  it('descarta slot desconhecido', () => {
    const parsed = parseUserLayout({ naoexiste: { dx: 0.1, dy: 0.1 } });
    expect(parsed.naoexiste).toBeUndefined();
  });

  it('descarta entrada sem números', () => {
    const parsed = parseUserLayout({ chair: { dx: 'muito', dy: null } });
    expect(parsed.chair).toBeUndefined();
  });

  it('descarta valores não finitos', () => {
    const parsed = parseUserLayout({ chair: { dx: Infinity, dy: 0 } });
    expect(parsed.chair).toBeUndefined();
  });

  it('entrada que não é objeto vira vazio', () => {
    expect(parseUserLayout('texto')).toEqual({});
    expect(parseUserLayout(42)).toEqual({});
  });
});

describe('deltaFor', () => {
  it('slot sem ajuste devolve deslocamento zero', () => {
    expect(deltaFor({}, 'chair')).toEqual({ dx: 0, dy: 0 });
  });

  it('devolve o ajuste do slot quando existe', () => {
    expect(deltaFor({ chair: { dx: 0.03, dy: 0.02 } }, 'chair')).toEqual({ dx: 0.03, dy: 0.02 });
  });
});

describe('withDelta', () => {
  it('soma o deslocamento a left e top, em pixels', () => {
    const style = { left: 100, top: 50, width: 20, height: 20 };
    const out = withDelta(style, { dx: 0.1, dy: -0.05 }, 200);
    expect(out.left).toBeCloseTo(120, 6);
    expect(out.top).toBeCloseTo(40, 6);
  });

  it('deslocamento zero não altera nada', () => {
    const style = { left: 100, top: 50, width: 20, height: 20 };
    expect(withDelta(style, { dx: 0, dy: 0 }, 200)).toEqual(style);
  });

  it('preserva as demais propriedades', () => {
    const style = { left: 0, top: 0, width: 10, height: 10, zIndex: 7 };
    expect(withDelta(style, { dx: 0.1, dy: 0 }, 100).zIndex).toBe(7);
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx jest --config jest.game.config.js __tests__/lib/game/userLayout.test.ts`
Expected: FAIL — `Cannot find module '@/lib/game/userLayout'`

- [ ] **Step 3: Implementar**

```ts
// lib/game/userLayout.ts
import type { Delta } from './sceneZones';

// O arranjo escolhido pelo usuário: deslocamento por slot sobre a posição base.
//
// Nada do que vem do banco é confiado. jsonb aceita qualquer forma, e um layout
// gravado por uma versão anterior pode não corresponder mais ao que o código
// espera — então a leitura descarta o que não reconhece em vez de propagar
// NaN para dentro do cálculo de posição.

const KNOWN_SLOTS = ['monitor', 'keyboard', 'peripherals', 'chair', 'environment', 'window'] as const;

export type UserLayout = Record<string, Delta>;

const ZERO: Delta = { dx: 0, dy: 0 };

function isValidDelta(v: unknown): v is Delta {
  if (typeof v !== 'object' || v === null) return false;
  const d = v as Record<string, unknown>;
  return (
    typeof d.dx === 'number' && Number.isFinite(d.dx) &&
    typeof d.dy === 'number' && Number.isFinite(d.dy)
  );
}

export function parseUserLayout(raw: unknown): UserLayout {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return {};
  const out: UserLayout = {};
  for (const slot of KNOWN_SLOTS) {
    const entry = (raw as Record<string, unknown>)[slot];
    if (isValidDelta(entry)) out[slot] = { dx: entry.dx, dy: entry.dy };
  }
  return out;
}

export function deltaFor(layout: UserLayout, slot: string): Delta {
  return layout[slot] ?? ZERO;
}

interface Positioned {
  left: number;
  top: number;
  [key: string]: unknown;
}

/** Soma o deslocamento (em fração) a um estilo já calculado em pixels. */
export function withDelta<T extends Positioned>(style: T, delta: Delta, dim: number): T {
  if (delta.dx === 0 && delta.dy === 0) return style;
  return { ...style, left: style.left + delta.dx * dim, top: style.top + delta.dy * dim };
}
```

- [ ] **Step 4: Rodar e ver passar**

Run: `npx jest --config jest.game.config.js __tests__/lib/game/userLayout.test.ts`
Expected: PASS — 11 testes

- [ ] **Step 5: Commit**

```bash
git add lib/game/userLayout.ts __tests__/lib/game/userLayout.test.ts
git commit -m "feat(cena): layout do usuário validado na leitura"
```

---

## Task 4: Ordem de empilhamento

**Files:**
- Create: `lib/game/depthSort.ts`
- Test: `__tests__/lib/game/depthSort.test.ts`

- [ ] **Step 1: Escrever o teste que falha**

```ts
// __tests__/lib/game/depthSort.test.ts
import { depthSort, FLOOR_BASE_Z } from '@/lib/game/depthSort';
import type { DepthItem } from '@/lib/game/depthSort';

const fixed = (key: string, baseZ: number): DepthItem => ({ key, by: 0.5, baseZ, group: 'fixed' });
const floor = (key: string, by: number): DepthItem => ({ key, by, baseZ: 0, group: 'floor' });

describe('depthSort', () => {
  it('itens da pilha fixa mantêm o z declarado', () => {
    const out = depthSort([fixed('desk', 30), fixed('monitor', 40)]);
    expect(out.find(i => i.key === 'desk')!.z).toBe(30);
    expect(out.find(i => i.key === 'monitor')!.z).toBe(40);
  });

  it('a mesa continua atrás dos itens de mesa mesmo com by maior', () => {
    const out = depthSort([
      { key: 'desk', by: 0.63, baseZ: 30, group: 'fixed' },
      { key: 'monitor', by: 0.44, baseZ: 40, group: 'fixed' },
    ]);
    const desk = out.find(i => i.key === 'desk')!.z;
    const monitor = out.find(i => i.key === 'monitor')!.z;
    expect(monitor).toBeGreaterThan(desk);
  });

  it('ator de chão mais embaixo na tela fica na frente', () => {
    const out = depthSort([floor('plant', 0.68), floor('seat', 0.72)]);
    const plant = out.find(i => i.key === 'plant')!.z;
    const seat = out.find(i => i.key === 'seat')!.z;
    expect(seat).toBeGreaterThan(plant);
  });

  it('inverter a profundidade inverte a ordem', () => {
    const out = depthSort([floor('plant', 0.75), floor('seat', 0.62)]);
    const plant = out.find(i => i.key === 'plant')!.z;
    const seat = out.find(i => i.key === 'seat')!.z;
    expect(plant).toBeGreaterThan(seat);
  });

  it('atores de chão ficam acima da pilha fixa', () => {
    const out = depthSort([fixed('desk', 30), fixed('keyboard', 45), floor('seat', 0.70)]);
    const seat = out.find(i => i.key === 'seat')!.z;
    expect(seat).toBeGreaterThanOrEqual(FLOOR_BASE_Z);
    expect(seat).toBeGreaterThan(45);
  });

  it('não perde nem duplica itens', () => {
    const input = [fixed('desk', 30), floor('seat', 0.7), floor('plant', 0.6)];
    const out = depthSort(input);
    expect(out).toHaveLength(3);
    expect(new Set(out.map(i => i.key)).size).toBe(3);
  });

  it('lista vazia devolve lista vazia', () => {
    expect(depthSort([])).toEqual([]);
  });

  it('empate de profundidade não produz z igual', () => {
    const out = depthSort([floor('a', 0.7), floor('b', 0.7)]);
    expect(out[0].z).not.toBe(out[1].z);
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx jest --config jest.game.config.js __tests__/lib/game/depthSort.test.ts`
Expected: FAIL — `Cannot find module '@/lib/game/depthSort'`

- [ ] **Step 3: Implementar**

```ts
// lib/game/depthSort.ts

// Ordem de empilhamento da cena, em DOIS grupos.
//
// Ordenar tudo por profundidade quebraria a mesa: ela está em by 0.625 e o
// monitor em 0.437 — o monitor está mais ao fundo e mesmo assim precisa ser
// desenhado DEPOIS, porque a borda frontal da mesa o encobre.
//
// Manter tudo com z fixo também quebra: arrastar a planta para trás da cadeira
// a deixaria desenhada na frente.
//
// Então: a pilha da mesa tem relação rígida e mantém o z declarado; os atores
// soltos no chão são ordenados por profundidade.

export interface DepthItem {
  key: string;
  /** y de contato, em fração — maior significa mais à frente */
  by: number;
  /** z declarado, usado apenas pela pilha fixa */
  baseZ: number;
  group: 'fixed' | 'floor';
}

/** Piso de z dos atores de chão: acima de qualquer item da pilha fixa. */
export const FLOOR_BASE_Z = 50;
const FLOOR_STEP = 5;

export function depthSort(items: DepthItem[]): { key: string; z: number }[] {
  const fixed = items
    .filter(i => i.group === 'fixed')
    .map(i => ({ key: i.key, z: i.baseZ }));

  const floor = [...items.filter(i => i.group === 'floor')]
    .sort((a, b) => a.by - b.by || a.key.localeCompare(b.key))
    .map((i, index) => ({ key: i.key, z: FLOOR_BASE_Z + index * FLOOR_STEP }));

  return [...fixed, ...floor];
}
```

- [ ] **Step 4: Rodar e ver passar**

Run: `npx jest --config jest.game.config.js __tests__/lib/game/depthSort.test.ts`
Expected: PASS — 8 testes

- [ ] **Step 5: Commit**

```bash
git add lib/game/depthSort.ts __tests__/lib/game/depthSort.test.ts
git commit -m "feat(cena): empilhamento em dois grupos — pilha fixa e atores de chão"
```

---

## Task 5: SceneRenderer aplica o layout

**Files:**
- Modify: `components/scene/SceneRenderer.tsx`

- [ ] **Step 1: Aceitar o layout como prop**

Nos imports, acrescentar:

```tsx
import { parseUserLayout, deltaFor, withDelta, type UserLayout } from '@/lib/game/userLayout';
import { depthSort, type DepthItem } from '@/lib/game/depthSort';
```

Na interface `SceneRendererProps`, acrescentar:

```tsx
  /** arranjo do usuário: deslocamento por slot. Ausente = padrão do projeto. */
  layout?: UserLayout;
```

Na assinatura do componente, acrescentar o parâmetro com padrão vazio:

```tsx
export function SceneRenderer({ equippedMap, size = 'md', layout = {} }: SceneRendererProps) {
```

- [ ] **Step 2: Calcular o z dos atores de chão**

Logo após `const { progress } = useSceneClock(clip.duration);`, acrescentar:

```tsx
  // Cadeira/personagem e ambiente são atores de chão: quem está mais embaixo na
  // tela fica na frente. O resto mantém o z declarado (ver lib/game/depthSort).
  const seatBy = 0.69 + deltaFor(layout, 'chair').dy;
  const envLayer = getLayerForSlot('environment');
  const envBy = (envLayer?.by ?? 0.71) + deltaFor(layout, 'environment').dy;
  const depths = depthSort([
    { key: 'seatGroup', by: seatBy, baseZ: 0, group: 'floor' },
    { key: 'environment', by: envBy, baseZ: 0, group: 'floor' },
  ] as DepthItem[]);
  const zOf = (key: string) => depths.find(d => d.key === key)?.z ?? 50;
```

- [ ] **Step 3: Aplicar o deslocamento aos itens do laço**

Dentro do `SCENE_LAYERS.map`, no ramo que tem sprite, trocar o cálculo de estilo por:

```tsx
        if (sprite) {
          const baseStyle = sprite.frame && !hasItemOverride(assetKey)
            ? frameSprite(sprite.frame, dim, layer.z)
            : placeSprite(layer, dim, sprite);
          const withZ = slotLayer.slot === 'environment'
            ? { ...baseStyle, zIndex: zOf('environment') }
            : baseStyle;
          const style = withDelta(withZ, deltaFor(layout, slotLayer.slot), dim);
          return <Image key={layer.slot} source={sprite.src} style={style} resizeMode="contain" />;
        }
```

E, no ramo do fallback (caixa colorida), trocar o `style` por:

```tsx
        const fallbackStyle = withDelta(
          { position: 'absolute' as const, left, top, width: w, height: w, zIndex: layer.z, backgroundColor: layer.fallbackColor, borderWidth: 1, borderColor: '#ffffff22', alignItems: 'center' as const, justifyContent: 'center' as const, overflow: 'hidden' as const },
          deltaFor(layout, slotLayer.slot),
          dim,
        );
        return (
          <View key={layer.slot} style={fallbackStyle}>
            <PixelText size="xs" style={{ color: '#ffffff99', fontSize: 6, textAlign: 'center', lineHeight: 8 }}>
              {assetKey}
            </PixelText>
          </View>
        );
```

- [ ] **Step 4: Aplicar o deslocamento ao grupo do assento**

Trocar o `zIndex` do `AnimatedGroup` e deslocar a cadeira:

```tsx
      <AnimatedGroup group="seatGroup" clip={clip} progress={progress} dim={dim} zIndex={zOf('seatGroup')}>
```

E, dentro dele, no cálculo do estilo da cadeira, envolver com `withDelta`:

```tsx
          const style = withDelta(
            sprite.frame && !hasItemOverride(chairKey)
              ? frameSprite(sprite.frame, dim, 50)
              : placeSprite(layer, dim, sprite),
            deltaFor(layout, 'chair'),
            dim,
          );
```

E o personagem acompanha a cadeira — ele senta nela:

```tsx
        {BASE_SPRITES.character && (
          <Image
            source={BASE_SPRITES.character.src}
            style={withDelta(
              BASE_SPRITES.character.frame
                ? frameSprite(BASE_SPRITES.character.frame, dim, 55)
                : placeSprite(CHARACTER_LAYER, dim, BASE_SPRITES.character),
              deltaFor(layout, 'chair'),
              dim,
            )}
            resizeMode="contain"
          />
        )}
```

- [ ] **Step 5: Type check**

Run: `npx tsc --noEmit`
Expected: sem saída

- [ ] **Step 6: Commit**

```bash
git add components/scene/SceneRenderer.tsx
git commit -m "feat(cena): SceneRenderer aplica o arranjo do usuário"
```

---

## Task 6: Modo de arranjo

**Files:**
- Create: `components/scene/ArrangeMode.tsx`

- [ ] **Step 1: Implementar**

```tsx
// components/scene/ArrangeMode.tsx
import { useRef } from 'react';
import { PanResponder, Pressable, View } from 'react-native';
import { MonoText } from '@/components/ui/MonoText';
import { clampDelta, zoneFor } from '@/lib/game/sceneZones';
import { deltaFor, type UserLayout } from '@/lib/game/userLayout';
import { getLayerForSlot } from '@/lib/game/sceneLayout';
import { theme } from '@/lib/ui/theme';
import type { Slot } from '@/lib/game/types';

// Camada de arraste sobreposta à cena. Cada slot ajustável ganha uma alça no
// ponto onde o item está; arrastar a alça atualiza o deslocamento daquele slot.
//
// PanResponder é do core do React Native: o projeto não tem gesture-handler nem
// reanimated, e trazer dependência para arrastar seis alças não se paga.

const ARRANGEABLE: Slot[] = ['monitor', 'keyboard', 'peripherals', 'chair', 'environment', 'window'];

interface ArrangeModeProps {
  dim: number;
  layout: UserLayout;
  equippedMap: Map<Slot, string>;
  onChange: (slot: Slot, dx: number, dy: number) => void;
  onCancel: () => void;
  onReset: () => void;
}

function Handle({ slot, dim, layout, onChange }: { slot: Slot; dim: number; layout: UserLayout; onChange: ArrangeModeProps['onChange'] }) {
  const base = getLayerForSlot(slot);
  const start = useRef({ dx: 0, dy: 0 });

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        start.current = deltaFor(layout, slot);
      },
      onPanResponderMove: (_e, g) => {
        if (!base) return;
        // pixels → fração: é o que torna o arrasto independente do tamanho da cena
        const raw = {
          dx: start.current.dx + g.dx / dim,
          dy: start.current.dy + g.dy / dim,
        };
        const clamped = clampDelta(slot, { x: base.cx, y: base.by }, raw);
        onChange(slot, clamped.dx, clamped.dy);
      },
    }),
  ).current;

  if (!base) return null;
  const d = deltaFor(layout, slot);
  const size = dim * 0.09;

  return (
    <View
      {...pan.panHandlers}
      style={{
        position: 'absolute',
        left: (base.cx + d.dx) * dim - size / 2,
        top: (base.by + d.dy) * dim - size / 2,
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: 1,
        borderColor: theme.green,
        backgroundColor: theme.greenSoft,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 900,
      }}
    >
      <MonoText size="xs" tone="green" style={{ fontSize: 9 }}>✥</MonoText>
    </View>
  );
}

export function ArrangeMode({ dim, layout, equippedMap, onChange, onCancel, onReset }: ArrangeModeProps) {
  const slots = ARRANGEABLE.filter(s => equippedMap.has(s));

  return (
    <View style={{ position: 'absolute', left: 0, top: 0, width: dim, height: dim, zIndex: 800 }}>
      {slots.map(slot => {
        const zone = zoneFor(slot);
        return zone ? (
          <View
            key={`zone-${slot}`}
            pointerEvents="none"
            style={{
              position: 'absolute',
              left: zone.x0 * dim,
              top: zone.y0 * dim,
              width: (zone.x1 - zone.x0) * dim,
              height: (zone.y1 - zone.y0) * dim,
              borderWidth: 1,
              borderColor: theme.greenLine,
              backgroundColor: 'rgba(0,255,136,0.04)',
              zIndex: 850,
            }}
          />
        ) : null;
      })}

      {slots.map(slot => (
        <Handle key={slot} slot={slot} dim={dim} layout={layout} onChange={onChange} />
      ))}

      {/* Sair sem salvar e voltar ao padrão do projeto. O botão de SALVAR mora
          na barra do palco, junto do rótulo do modo. */}
      <View style={{ position: 'absolute', left: 8, bottom: 8, flexDirection: 'row', gap: 14, zIndex: 950 }}>
        <Pressable onPress={onCancel} hitSlop={8}>
          {({ pressed }) => <MonoText size="xs" tone={pressed ? 'ink' : 'muted'}>cancelar</MonoText>}
        </Pressable>
        <Pressable onPress={onReset} hitSlop={8}>
          {({ pressed }) => <MonoText size="xs" tone={pressed ? 'ink' : 'muted'}>restaurar padrão</MonoText>}
        </Pressable>
      </View>
    </View>
  );
}
```

- [ ] **Step 2: Type check**

Run: `npx tsc --noEmit`
Expected: sem saída

- [ ] **Step 3: Commit**

```bash
git add components/scene/ArrangeMode.tsx
git commit -m "feat(cena): modo de arranjo com alças e zonas visíveis"
```

---

## Task 7: Ligar na home

**Files:**
- Modify: `components/scene/SceneStage.tsx`
- Modify: `app/(app)/home.tsx`

- [ ] **Step 1: Aceitar o modo de arranjo no palco**

Em `components/scene/SceneStage.tsx`, acrescentar às props da interface:

```tsx
  /** conteúdo sobreposto à cena (modo de arranjo) */
  overlay?: React.ReactNode;
  /** rótulo e ação do botão à direita da barra de contexto */
  actionLabel?: string;
  onPressAction?: () => void;
```

Passar `layout` adiante para o `SceneRenderer` também:

```tsx
  layout?: UserLayout;
```

E, no JSX, renderizar `{overlay}` logo depois do `<SceneRenderer ... />`, e trocar o `Pressable` da barra por:

```tsx
          <Pressable onPress={onPressAction ?? onPressShop} hitSlop={8}>
            {({ pressed }) => (
              <MonoText size="xs" tone={pressed ? 'ink' : 'green'}>
                {actionLabel ?? 'evoluir setup →'}
              </MonoText>
            )}
          </Pressable>
```

- [ ] **Step 2: Estado e persistência na home**

Em `app/(app)/home.tsx`, acrescentar aos imports:

```tsx
import { ArrangeMode } from '@/components/scene/ArrangeMode';
import { parseUserLayout, type UserLayout } from '@/lib/game/userLayout';
import { showAlert } from '@/lib/ui/dialogs';
```

E, junto dos demais estados do componente:

```tsx
  const [arranging, setArranging] = useState(false);
  const [layout, setLayout] = useState<UserLayout>({});
  const [savedLayout, setSavedLayout] = useState<UserLayout>({});

  // o arranjo vem junto do perfil (select('*')); sem a migration 007 o campo
  // volta indefinido e a cena renderiza no padrão, sem quebrar
  useEffect(() => {
    const parsed = parseUserLayout((profile as { scene_layout?: unknown } | null)?.scene_layout);
    setLayout(parsed);
    setSavedLayout(parsed);
  }, [profile]);

  async function saveLayout() {
    if (!user) return;
    const { error } = await supabase
      .from('profiles')
      .update({ scene_layout: layout })
      .eq('id', user.id);
    if (error) {
      showAlert('Não deu para salvar', 'O arranjo continua na tela, mas não foi gravado.');
      return;
    }
    setSavedLayout(layout);
    setArranging(false);
  }
```

- [ ] **Step 3: Passar tudo ao palco**

Trocar a montagem do `SceneStage`:

```tsx
      <SceneStage
        equippedMap={equippedMap}
        size={sceneSize}
        weather={weather}
        layout={layout}
        onPressShop={() => router.push('/(app)/shop')}
        actionLabel={arranging ? 'salvar arranjo ✓' : 'reorganizar ✥'}
        onPressAction={arranging ? saveLayout : () => setArranging(true)}
        overlay={
          arranging ? (
            <ArrangeMode
              dim={sceneSize}
              layout={layout}
              equippedMap={equippedMap}
              onChange={(slot, dx, dy) => setLayout(prev => ({ ...prev, [slot]: { dx, dy } }))}
              onCancel={() => { setLayout(savedLayout); setArranging(false); }}
              onReset={() => setLayout({})}
            />
          ) : null
        }
      />
```

- [ ] **Step 4: Type check e suite completa**

Run: `npx tsc --noEmit && npx jest`
Expected: tsc sem saída; todas as suites passando

- [ ] **Step 5: Commit**

```bash
git add components/scene/SceneStage.tsx "app/(app)/home.tsx"
git commit -m "feat(cena): botão reorganizar na home, com arranjo salvo no perfil"
```

---

## Task 8: Verificação manual

**Files:** nenhum

- [ ] **Step 1: Subir e entrar**

Run: `npx expo start --web --port 8081`
Entrar numa conta com itens equipados.

- [ ] **Step 2: Arrastar**

Tocar em `reorganizar ✥`. Esperado: alças verdes sobre os itens equipados e o
retângulo da zona aparecendo. Arrastar o monitor: ele acompanha o dedo e **para**
ao encostar no limite da zona da mesa, sem sair voando.

- [ ] **Step 3: Conferir a profundidade**

Arrastar a planta (`environment`) para trás da cadeira, ou seja para cima na
tela. Esperado: a planta passa a ser desenhada **atrás** da cadeira. Arrastar
para baixo devolve ela à frente.

- [ ] **Step 4: Cancelar e restaurar**

Arrastar dois itens e tocar em `cancelar`. Esperado: a cena volta ao que estava
antes de entrar no modo, e o modo fecha.

Entrar de novo, arrastar, tocar em `restaurar padrão`. Esperado: tudo volta às
posições do `placements.json`, com o modo ainda aberto (dá para desistir com
`cancelar` ou confirmar com `salvar`).

- [ ] **Step 5: Salvar e recarregar**

Tocar em `salvar arranjo ✓`, recarregar a página.
Esperado: o arranjo permanece.

Se a migration 007 ainda não tiver sido aplicada, o esperado é o aviso
"Não deu para salvar" — e a cena continuando funcional no padrão.

- [ ] **Step 6: Conferir a degradação**

No SQL Editor, gravar lixo de propósito:

```sql
update public.profiles set scene_layout = '{"chair":{"dx":"muito","dy":null},"lixo":1}'::jsonb
where id = auth.uid();
```

Recarregar. Esperado: cena no padrão, sem erro no console — `parseUserLayout`
descarta o que não reconhece.

- [ ] **Step 7: Commit final**

```bash
git commit --allow-empty -m "chore: verificação manual do rearranjo do setup"
```

---

## Fora deste plano

- Mover a mesa (exige parentesco dos itens de mesa — v2)
- Escala e rotação pelo usuário
- Presets de arranjo
