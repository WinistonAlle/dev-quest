# Visual System v2 (AI Sprites) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Substituir as caixas coloridas do AvatarRenderer por uma cena composta de sprites de IA, com slot novo `window` comprável e vista dinâmica (céu por fase do dia + clima real via Open-Meteo).

**Architecture:** Sprites PNG (gerados pelo usuário no Gemini, processados localmente por script Python) bundled no repo e mapeados por `asset_key`. `SceneRenderer` empilha camadas `<Image>` posicionadas por um layout map estático, com fallback para as caixas legadas. A vista da janela é uma camada de código (céu por horário + efeitos de clima animados) atrás do sprite da moldura, cujo vidro é recortado no processamento.

**Tech Stack:** Expo SDK 56, RN `Animated` (built-in), `expo-linear-gradient`, `expo-location`, Open-Meteo (REST, sem chave), Python 3 + Pillow + NumPy (tooling local), Jest.

**Spec:** `docs/superpowers/specs/2026-06-10-visual-system-v2-design.md`

## Estrutura de arquivos

| Arquivo | Responsabilidade |
|---|---|
| `supabase/migrations/003_window_slot.sql` | Constraint + seed do slot `window` |
| `tools/process_sprite.py` | Chroma-key, recorte de vidro, trim, resize |
| `lib/game/types.ts` | +`'window'` no tipo `Slot` |
| `lib/game/sky.ts` | Puro: fase do dia, paletas, mapeamento WMO→clima |
| `lib/game/sceneLayout.ts` | Posições/z-index das camadas, glass rects |
| `lib/game/spriteAssets.ts` | `asset_key` → `require(...)`, `getSprite()` |
| `lib/hooks/useWeather.ts` | Localização + Open-Meteo + cache 30min + fallback |
| `components/scene/SkyLayer.tsx` | Céu (gradiente/astros) + chuva/neve/nuvens/tempestade |
| `components/scene/SceneRenderer.tsx` | Composição das camadas + fallback + glows |
| `app/(app)/index.tsx` | Troca AvatarRenderer → SceneRenderer |
| `app/(app)/shop.tsx` | Thumbnails, label JANELA, esconder AVATAR |

Convenções herdadas: componentes novos usam `style={{}}` inline; testes puros rodam nas duas configs de jest (testMatch `__tests__/lib/**`); commits pequenos com mensagem convencional.

---

### Task 1: Migração — slot `window`

**Files:**
- Create: `supabase/migrations/003_window_slot.sql`

- [ ] **Step 1: Escrever a migração**

```sql
-- 003_window_slot.sql
-- Slot novo 'window': janela vira item comprável (sala-base não tem janela)

alter table items drop constraint items_slot_check;
alter table items add constraint items_slot_check check (slot in (
  'monitor', 'keyboard', 'chair', 'desk', 'environment', 'peripherals', 'window',
  'skin_tone', 'hair', 'outfit', 'accessory'
));

insert into items (name, slot, item_type, price_coins, required_level, is_plus, asset_key, sort_order) values
  ('Janela Redonda',     'window', 'setup',  50, 1, false, 'window_round',      10),
  ('Janela Panoramica',  'window', 'setup', 180, 3, false, 'window_panoramic',  20),
  ('Janela Neon',        'window', 'setup', 320, 5, true,  'window_neon',       30);
```

(Nota: a conquista `setup_master` continua exigindo apenas os 6 slots originais de setup — `SETUP_SLOTS_REQUIRED` em `lib/game/achievements.ts` NÃO muda. Janela é bônus, não requisito.)

- [ ] **Step 2: Aplicar no Supabase**

Rodar o SQL no painel do Supabase (SQL Editor) ou via CLI se configurada. Verificar com: `select name, slot, asset_key from items where slot = 'window';` → 3 linhas. **Se não houver acesso ao banco nesta sessão, marcar como pendência para o usuário aplicar e seguir o plano** (o app tolera o slot ausente — itens window só não aparecem na loja até a migração rodar).

- [ ] **Step 3: Commit**

```bash
git add supabase/migrations/003_window_slot.sql
git commit -m "feat: add window slot migration with 3 window items"
```

---

### Task 2: Tipo `Slot` + loja (label JANELA, esconder AVATAR)

**Files:**
- Modify: `lib/game/types.ts:6-8`
- Modify: `app/(app)/shop.tsx:9-34`

- [ ] **Step 1: Adicionar 'window' ao tipo Slot**

Em `lib/game/types.ts`, trocar o tipo `Slot` por:

```ts
export type Slot =
  | 'monitor' | 'keyboard' | 'chair' | 'desk' | 'environment' | 'peripherals' | 'window'
  | 'skin_tone' | 'hair' | 'outfit' | 'accessory';
```

- [ ] **Step 2: Atualizar shop.tsx**

No topo do arquivo (linhas 9-18), trocar as constantes por:

```ts
type Category = 'ALL' | 'SETUP';

const SETUP_SLOTS: Slot[] = ['monitor', 'keyboard', 'chair', 'desk', 'window', 'environment', 'peripherals'];

const SLOT_LABEL: Record<Slot, string> = {
  monitor: 'MONITOR', keyboard: 'TECLADO', chair: 'CADEIRA',
  desk: 'MESA', window: 'JANELA', environment: 'AMBIENTE', peripherals: 'PERIFERICOS',
  skin_tone: 'PELE', hair: 'CABELO', outfit: 'ROUPA', accessory: 'ACESSORIO',
};
```

Remover `AVATAR_SLOTS`. Na lista de tabs (linha ~94), trocar `(['ALL', 'SETUP', 'AVATAR'] as Category[])` por `(['ALL', 'SETUP'] as Category[])`. Em `chipSlots` (linha ~27), remover o ramo AVATAR: `const chipSlots: Slot[] = category === 'SETUP' ? SETUP_SLOTS : [];`. No `filteredItems` (linha ~29), adicionar como primeira condição: `if (item.item_type === 'avatar') return false;` (Fase 1: avatar oculto; itens continuam no banco).

- [ ] **Step 3: Verificar**

Run: `npx tsc --noEmit && echo TSC-OK && npx jest 2>&1 | tail -4`
Expected: TSC-OK; 7 suites / 53 testes verdes.

- [ ] **Step 4: Commit**

```bash
git add lib/game/types.ts "app/(app)/shop.tsx"
git commit -m "feat: add window slot type; hide avatar category in shop (phase 1)"
```

---

### Task 3: Tooling — `tools/process_sprite.py`

**Files:**
- Create: `tools/process_sprite.py`
- Output de teste: `assets/sprites/chair/chair_gamer.png` (a partir do PoC já commitado)

- [ ] **Step 1: Escrever o script**

```python
#!/usr/bin/env python3
"""Processa sprites gerados por IA para uso no app.

Pipeline: chroma-key (fundo verde #00FF00) -> recorte de vidro opcional ->
trim do bbox de alpha -> resize (altura max 512) -> PNG otimizado.

Uso:
  python3 tools/process_sprite.py IN.png OUT.png
  python3 tools/process_sprite.py IN.png OUT.png --glass "ellipse:512,400,180,200"
  python3 tools/process_sprite.py IN.png OUT.png --glass "rect:300,200,400,300,40"

Coordenadas do --glass são em pixels da imagem ORIGINAL (antes do trim).
"""
import argparse
import numpy as np
from PIL import Image, ImageDraw

MAX_HEIGHT = 512

def chroma_key(img: Image.Image) -> Image.Image:
    rgba = np.array(img.convert('RGBA'), dtype=np.int16)
    r, g, b = rgba[..., 0], rgba[..., 1], rgba[..., 2]
    green_mask = (g > 100) & (g > r * 1.4) & (g > b * 1.4)
    rgba[..., 3] = np.where(green_mask, 0, rgba[..., 3])
    # despill: tira o vazamento verde das bordas
    spill = (~green_mask) & (g > r) & (g > b)
    rgba[..., 1] = np.where(spill, np.maximum(r, b), g)
    return Image.fromarray(rgba.astype(np.uint8), 'RGBA')

def cut_glass(img: Image.Image, spec: str) -> Image.Image:
    kind, _, rest = spec.partition(':')
    nums = [int(n) for n in rest.split(',')]
    mask = Image.new('L', img.size, 255)
    draw = ImageDraw.Draw(mask)
    if kind == 'ellipse':
        cx, cy, rx, ry = nums
        draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=0)
    elif kind == 'rect':
        x, y, w, h, radius = nums
        draw.rounded_rectangle([x, y, x + w, y + h], radius=radius, fill=0)
    else:
        raise SystemExit(f'glass spec desconhecida: {kind}')
    rgba = np.array(img.convert('RGBA'))
    rgba[..., 3] = np.minimum(rgba[..., 3], np.array(mask))
    return Image.fromarray(rgba, 'RGBA')

def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument('input')
    p.add_argument('output')
    p.add_argument('--glass', default=None)
    args = p.parse_args()

    img = Image.open(args.input)
    img = chroma_key(img)
    if args.glass:
        img = cut_glass(img, args.glass)
    bbox = img.getbbox()
    if bbox is None:
        raise SystemExit('imagem ficou 100% transparente — chroma key comeu tudo?')
    img = img.crop(bbox)
    if img.height > MAX_HEIGHT:
        w = round(img.width * MAX_HEIGHT / img.height)
        img = img.resize((w, MAX_HEIGHT), Image.LANCZOS)
    img.save(args.output, 'PNG', optimize=True)
    print(f'ok: {args.output} {img.size[0]}x{img.size[1]}')

if __name__ == '__main__':
    main()
```

- [ ] **Step 2: Garantir dependências**

Run: `python3 -c "import PIL, numpy" 2>/dev/null || pip3 install pillow numpy`

- [ ] **Step 3: Testar com o PoC da cadeira (vira o primeiro asset real)**

```bash
mkdir -p assets/sprites/chair
python3 tools/process_sprite.py assets/sprites/_reference/poc-chair-cutout.png assets/sprites/chair/chair_gamer.png
python3 -c "
from PIL import Image
img = Image.open('assets/sprites/chair/chair_gamer.png')
assert img.mode == 'RGBA', img.mode
assert img.height <= 512
a = img.getchannel('A')
assert min(a.getdata()) == 0, 'sem transparencia?'
print('asset ok:', img.size)
"
```

Expected: `asset ok: (..., ...)` com altura ≤ 512. (O PoC já tem alpha; o chroma-key é no-op nele — o que valida que o script não destrói imagens já recortadas.)

- [ ] **Step 4: Testar o recorte de vidro (sintético)**

```bash
python3 -c "
from PIL import Image
img = Image.new('RGBA', (200, 200), (40, 40, 80, 255))
img.save('/tmp/fake-window.png')
"
python3 tools/process_sprite.py /tmp/fake-window.png /tmp/fake-window-out.png --glass "ellipse:100,100,50,50"
python3 -c "
from PIL import Image
img = Image.open('/tmp/fake-window-out.png')
assert img.getpixel((img.width//2, img.height//2))[3] == 0, 'centro deveria ser transparente'
assert img.getpixel((2, 2))[3] == 255, 'borda deveria ser opaca'
print('glass cut ok')
"
```

Expected: `glass cut ok`.

- [ ] **Step 5: Commit**

```bash
git add tools/process_sprite.py assets/sprites/chair/chair_gamer.png
git commit -m "feat: add sprite processing tool; first real sprite (chair_gamer) from PoC"
```

---

### Task 4: `lib/game/sky.ts` (puro, TDD)

**Files:**
- Create: `lib/game/sky.ts`
- Test: `__tests__/lib/game/sky.test.ts`

- [ ] **Step 1: Escrever o teste que falha**

```ts
import { getDayPhase, mapWeatherCode, SKY_PALETTES } from '@/lib/game/sky';

describe('getDayPhase', () => {
  it('manhã: 6h-10h', () => {
    expect(getDayPhase(6)).toBe('morning');
    expect(getDayPhase(10)).toBe('morning');
  });
  it('dia: 11h-16h', () => {
    expect(getDayPhase(11)).toBe('day');
    expect(getDayPhase(16)).toBe('day');
  });
  it('entardecer: 17h-19h', () => {
    expect(getDayPhase(17)).toBe('sunset');
    expect(getDayPhase(19)).toBe('sunset');
  });
  it('noite: 20h-5h', () => {
    expect(getDayPhase(20)).toBe('night');
    expect(getDayPhase(0)).toBe('night');
    expect(getDayPhase(5)).toBe('night');
  });
});

describe('SKY_PALETTES', () => {
  it('tem paleta completa para as 4 fases', () => {
    for (const phase of ['morning', 'day', 'sunset', 'night'] as const) {
      expect(SKY_PALETTES[phase].top).toMatch(/^#/);
      expect(SKY_PALETTES[phase].bottom).toMatch(/^#/);
    }
  });
});

describe('mapWeatherCode (WMO / Open-Meteo)', () => {
  it('0-1 = clear', () => {
    expect(mapWeatherCode(0)).toBe('clear');
    expect(mapWeatherCode(1)).toBe('clear');
  });
  it('nublado e nevoeiro = clouds', () => {
    expect(mapWeatherCode(2)).toBe('clouds');
    expect(mapWeatherCode(3)).toBe('clouds');
    expect(mapWeatherCode(45)).toBe('clouds');
    expect(mapWeatherCode(48)).toBe('clouds');
  });
  it('chuvas e garoas = rain', () => {
    expect(mapWeatherCode(51)).toBe('rain');
    expect(mapWeatherCode(63)).toBe('rain');
    expect(mapWeatherCode(82)).toBe('rain');
  });
  it('neve = snow', () => {
    expect(mapWeatherCode(71)).toBe('snow');
    expect(mapWeatherCode(77)).toBe('snow');
    expect(mapWeatherCode(86)).toBe('snow');
  });
  it('tempestade = storm', () => {
    expect(mapWeatherCode(95)).toBe('storm');
    expect(mapWeatherCode(99)).toBe('storm');
  });
  it('código desconhecido cai em clear', () => {
    expect(mapWeatherCode(42)).toBe('clear');
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx jest --config jest.game.config.js __tests__/lib/game/sky.test.ts 2>&1 | tail -6`
Expected: FAIL — módulo `@/lib/game/sky` não existe.

- [ ] **Step 3: Implementar**

```ts
export type DayPhase = 'morning' | 'day' | 'sunset' | 'night';
export type WeatherKind = 'clear' | 'clouds' | 'rain' | 'snow' | 'storm';

export function getDayPhase(hour: number): DayPhase {
  if (hour >= 6 && hour <= 10) return 'morning';
  if (hour >= 11 && hour <= 16) return 'day';
  if (hour >= 17 && hour <= 19) return 'sunset';
  return 'night';
}

interface SkyPalette {
  top: string;
  bottom: string;
  celestial: string;   // cor do sol/lua
  showStars: boolean;
}

export const SKY_PALETTES: Record<DayPhase, SkyPalette> = {
  morning: { top: '#7fb2e5', bottom: '#fde8b0', celestial: '#ffd966', showStars: false },
  day:     { top: '#4a90d9', bottom: '#a8d4f0', celestial: '#ffe680', showStars: false },
  sunset:  { top: '#5a4a8a', bottom: '#f0876a', celestial: '#ff9d4d', showStars: false },
  night:   { top: '#0a1024', bottom: '#1b2447', celestial: '#ffd966', showStars: true },
};

// Códigos WMO usados pela Open-Meteo (current_weather.weathercode)
export function mapWeatherCode(code: number): WeatherKind {
  if (code >= 95) return 'storm';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
  if (code === 2 || code === 3 || code === 45 || code === 48) return 'clouds';
  return 'clear';
}
```

- [ ] **Step 4: Rodar e ver passar (nas duas configs)**

Run: `npx jest --config jest.game.config.js __tests__/lib/game/sky.test.ts 2>&1 | tail -4 && npx jest 2>&1 | tail -4`
Expected: PASS; suite completa agora com 8 suites.

- [ ] **Step 5: Commit**

```bash
git add lib/game/sky.ts __tests__/lib/game/sky.test.ts
git commit -m "feat: add day phase, sky palettes and WMO weather code mapping (TDD)"
```

---

### Task 5: `sceneLayout.ts` + `spriteAssets.ts`

**Files:**
- Create: `lib/game/sceneLayout.ts`
- Create: `lib/game/spriteAssets.ts`
- Test: `__tests__/lib/game/sceneLayout.test.ts`

- [ ] **Step 1: Teste que falha**

```ts
import { SCENE_LAYERS, GLASS_RECTS, getLayerForSlot } from '@/lib/game/sceneLayout';

describe('SCENE_LAYERS', () => {
  it('cobre todos os slots de setup + window', () => {
    const slots = SCENE_LAYERS.map(l => l.slot);
    for (const s of ['environment', 'desk', 'monitor', 'keyboard', 'chair', 'peripherals', 'window']) {
      expect(slots).toContain(s);
    }
  });
  it('está ordenado por zIndex crescente', () => {
    const zs = SCENE_LAYERS.map(l => l.z);
    expect([...zs].sort((a, b) => a - b)).toEqual(zs);
  });
  it('frações ficam dentro do container', () => {
    for (const l of SCENE_LAYERS) {
      expect(l.x).toBeGreaterThanOrEqual(0);
      expect(l.y).toBeGreaterThanOrEqual(0);
      expect(l.x + l.w).toBeLessThanOrEqual(1);
      expect(l.y + l.h).toBeLessThanOrEqual(1);
    }
  });
});

describe('GLASS_RECTS', () => {
  it('toda janela do catálogo tem glass rect', () => {
    for (const key of ['window_round', 'window_panoramic', 'window_neon']) {
      expect(GLASS_RECTS[key]).toBeDefined();
    }
  });
});

describe('getLayerForSlot', () => {
  it('retorna a camada do slot', () => {
    expect(getLayerForSlot('chair')?.slot).toBe('chair');
  });
  it('retorna undefined para slot de avatar', () => {
    expect(getLayerForSlot('hair')).toBeUndefined();
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx jest --config jest.game.config.js __tests__/lib/game/sceneLayout.test.ts 2>&1 | tail -4`
Expected: FAIL — módulo não existe.

- [ ] **Step 3: Implementar sceneLayout.ts**

```ts
import type { Slot } from './types';

// Frações do container quadrado da cena. Calibradas contra a cena master
// (assets/sprites/_reference/master-scene.png); ajustar conforme assets chegam.
export interface SceneLayer {
  slot: Slot;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  fallbackColor: string;
}

export const SCENE_LAYERS: SceneLayer[] = [
  { slot: 'window',      x: 0.58, y: 0.08, w: 0.28, h: 0.30, z: 10, fallbackColor: '#1e3a5f' },
  { slot: 'desk',        x: 0.06, y: 0.38, w: 0.56, h: 0.38, z: 30, fallbackColor: '#5c3317' },
  { slot: 'monitor',     x: 0.16, y: 0.16, w: 0.34, h: 0.34, z: 40, fallbackColor: '#0d7a5f' },
  { slot: 'keyboard',    x: 0.30, y: 0.50, w: 0.22, h: 0.12, z: 45, fallbackColor: '#3a3a4a' },
  { slot: 'peripherals', x: 0.50, y: 0.44, w: 0.18, h: 0.20, z: 46, fallbackColor: '#4a2060' },
  { slot: 'chair',       x: 0.26, y: 0.40, w: 0.32, h: 0.48, z: 55, fallbackColor: '#2c2c2c' },
  { slot: 'environment', x: 0.66, y: 0.52, w: 0.30, h: 0.42, z: 60, fallbackColor: '#1e3a5f' },
];

// Camadas fixas (não são slots)
export const BASE_ROOM_LAYER = { x: 0, y: 0, w: 1, h: 1, z: 0 };
export const CHARACTER_LAYER = { x: 0.30, y: 0.28, w: 0.26, h: 0.44, z: 50 };

// Área de vidro por janela (fração do container) — o céu é renderizado aqui (z = 5).
export interface GlassRect { x: number; y: number; w: number; h: number; borderRadiusRatio: number }

export const GLASS_RECTS: Record<string, GlassRect> = {
  window_round:     { x: 0.62, y: 0.11, w: 0.20, h: 0.22, borderRadiusRatio: 0.5 },
  window_panoramic: { x: 0.60, y: 0.11, w: 0.24, h: 0.22, borderRadiusRatio: 0.1 },
  window_neon:      { x: 0.61, y: 0.11, w: 0.22, h: 0.22, borderRadiusRatio: 0.25 },
};

export function getLayerForSlot(slot: Slot): SceneLayer | undefined {
  return SCENE_LAYERS.find(l => l.slot === slot);
}
```

- [ ] **Step 4: Implementar spriteAssets.ts**

```ts
import type { ImageSourcePropType } from 'react-native';

// Metro exige require() estático: registrar cada asset manualmente quando
// o PNG processado entrar em assets/sprites/{slot}/. Item sem entrada aqui
// cai no fallback (caixa colorida legada) no SceneRenderer.
const SPRITES: Record<string, ImageSourcePropType> = {
  chair_gamer: require('@/assets/sprites/chair/chair_gamer.png'),
};

// Assets base fixos (não são itens). null enquanto não gerados.
export const BASE_SPRITES: { room: ImageSourcePropType | null; character: ImageSourcePropType | null } = {
  room: null,
  character: null,
};

export function getSprite(assetKey: string): ImageSourcePropType | null {
  return SPRITES[assetKey] ?? null;
}
```

(Quando `base_room.png`/`base_character.png` forem processados, as entradas viram `require('@/assets/sprites/base/base_room.png')` etc. — passo documentado no workflow da Task 10.)

- [ ] **Step 5: Rodar testes + tsc**

Run: `npx jest 2>&1 | tail -4 && npx tsc --noEmit && echo TSC-OK`
Expected: 9 suites verdes (sky + sceneLayout novas), TSC-OK.

- [ ] **Step 6: Commit**

```bash
git add lib/game/sceneLayout.ts lib/game/spriteAssets.ts __tests__/lib/game/sceneLayout.test.ts
git commit -m "feat: add scene layout map and sprite asset registry (TDD)"
```

---

### Task 6: `useWeather` hook

**Files:**
- Create: `lib/hooks/useWeather.ts`
- Test: `__tests__/lib/game/weatherCache.test.ts` (lógica pura de cache extraída)

- [ ] **Step 1: Instalar dependência**

Run: `npx expo install expo-location`
(Funciona em web — embrulha `navigator.geolocation` — e nativo.)

- [ ] **Step 2: Teste da lógica de cache (falha)**

```ts
import { isCacheFresh, WEATHER_CACHE_TTL_MS } from '@/lib/hooks/useWeather';

describe('isCacheFresh', () => {
  it('fresco dentro do TTL', () => {
    expect(isCacheFresh(Date.now() - 1000, Date.now())).toBe(true);
  });
  it('expira após o TTL', () => {
    expect(isCacheFresh(Date.now() - WEATHER_CACHE_TTL_MS - 1, Date.now())).toBe(false);
  });
});
```

Nota: este teste importa o hook, que importa `expo-location` — no `jest.game.config.js` adicionar mapper: `'^expo-location$': '<rootDir>/__mocks__/expo-location.js'`, e criar `__mocks__/expo-location.js`:

```js
module.exports = {
  requestForegroundPermissionsAsync: async () => ({ status: 'denied' }),
  getCurrentPositionAsync: async () => { throw new Error('not available in tests'); },
  Accuracy: { Low: 1 },
};
```

(O `jest.config.js` (jest-expo) resolve `expo-location` de verdade; conferir se a suite completa passa — se o módulo acessar APIs nativas no import, adicionar o mesmo mapper lá.)

- [ ] **Step 3: Rodar e ver falhar**

Run: `npx jest --config jest.game.config.js __tests__/lib/game/weatherCache.test.ts 2>&1 | tail -4`
Expected: FAIL — módulo não existe.

- [ ] **Step 4: Implementar o hook**

```ts
import { useEffect, useState } from 'react';
import * as Location from 'expo-location';
import { mapWeatherCode, WeatherKind } from '@/lib/game/sky';

export const WEATHER_CACHE_TTL_MS = 30 * 60 * 1000;

export function isCacheFresh(cachedAt: number, now: number): boolean {
  return now - cachedAt <= WEATHER_CACHE_TTL_MS;
}

let cache: { weather: WeatherKind; cachedAt: number } | null = null;

async function fetchWeather(): Promise<WeatherKind> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') return 'clear';
  const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Low });
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${pos.coords.latitude}&longitude=${pos.coords.longitude}&current_weather=true`;
  const res = await fetch(url);
  if (!res.ok) return 'clear';
  const json = (await res.json()) as { current_weather?: { weathercode?: number } };
  const code = json.current_weather?.weathercode;
  return typeof code === 'number' ? mapWeatherCode(code) : 'clear';
}

export function useWeather(): { weather: WeatherKind; loading: boolean } {
  const [weather, setWeather] = useState<WeatherKind>(cache?.weather ?? 'clear');
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    let cancelled = false;
    if (cache && isCacheFresh(cache.cachedAt, Date.now())) {
      setWeather(cache.weather);
      setLoading(false);
      return;
    }
    fetchWeather()
      .catch(() => 'clear' as WeatherKind)
      .then(w => {
        cache = { weather: w, cachedAt: Date.now() };
        if (!cancelled) {
          setWeather(w);
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, []);

  return { weather, loading };
}
```

- [ ] **Step 5: Rodar tudo**

Run: `npx jest --config jest.game.config.js 2>&1 | tail -4 && npx jest 2>&1 | tail -4 && npx tsc --noEmit && echo TSC-OK`
Expected: 10 suites verdes nas duas configs (ajustar mappers se o jest-expo reclamar do expo-location), TSC-OK.

- [ ] **Step 6: Commit**

```bash
git add lib/hooks/useWeather.ts __tests__/lib/game/weatherCache.test.ts __mocks__/expo-location.js jest.game.config.js package.json package-lock.json
git commit -m "feat: add useWeather hook (Open-Meteo + location permission + 30min cache)"
```

---

### Task 7: `SkyLayer` (céu + efeitos de clima)

**Files:**
- Create: `components/scene/SkyLayer.tsx`

- [ ] **Step 1: Instalar gradiente**

Run: `npx expo install expo-linear-gradient`

- [ ] **Step 2: Implementar**

```tsx
import { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DayPhase, WeatherKind, SKY_PALETTES } from '@/lib/game/sky';

interface SkyLayerProps {
  phase: DayPhase;
  weather: WeatherKind;
  width: number;
  height: number;
  borderRadius: number;
}

function RainDrops({ width, height, count }: { width: number; height: number; count: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(anim, { toValue: 1, duration: 700, easing: Easing.linear, useNativeDriver: true })
    );
    loop.start();
    return () => loop.stop();
  }, [anim]);
  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [-height, height] });
  return (
    <Animated.View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, transform: [{ translateY }] }}>
      {Array.from({ length: count }).map((_, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: ((i * 37) % Math.max(1, width - 2)),
            top: ((i * 53) % Math.max(1, height)) - height,
            width: 1.5,
            height: 10,
            backgroundColor: '#9be8ff',
            opacity: 0.7,
          }}
        />
      ))}
    </Animated.View>
  );
}

function SnowFlakes({ width, height, count }: { width: number; height: number; count: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(anim, { toValue: 1, duration: 3500, easing: Easing.linear, useNativeDriver: true })
    );
    loop.start();
    return () => loop.stop();
  }, [anim]);
  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [-height, height] });
  return (
    <Animated.View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, transform: [{ translateY }] }}>
      {Array.from({ length: count }).map((_, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: ((i * 41) % Math.max(1, width - 4)),
            top: ((i * 67) % Math.max(1, height)) - height,
            width: 3,
            height: 3,
            borderRadius: 1.5,
            backgroundColor: '#ffffff',
            opacity: 0.85,
          }}
        />
      ))}
    </Animated.View>
  );
}

function StormFlash() {
  const flash = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const seq = Animated.loop(
      Animated.sequence([
        Animated.delay(4000),
        Animated.timing(flash, { toValue: 0.7, duration: 80, useNativeDriver: true }),
        Animated.timing(flash, { toValue: 0, duration: 200, useNativeDriver: true }),
        Animated.delay(150),
        Animated.timing(flash, { toValue: 0.4, duration: 60, useNativeDriver: true }),
        Animated.timing(flash, { toValue: 0, duration: 300, useNativeDriver: true }),
      ])
    );
    seq.start();
    return () => seq.stop();
  }, [flash]);
  return (
    <Animated.View
      pointerEvents="none"
      style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#ffffff', opacity: flash }}
    />
  );
}

export function SkyLayer({ phase, weather, width, height, borderRadius }: SkyLayerProps) {
  const palette = SKY_PALETTES[phase];
  const dim = weather === 'clouds' || weather === 'rain' || weather === 'storm';
  return (
    <View style={{ position: 'absolute', width, height, borderRadius, overflow: 'hidden' }}>
      <LinearGradient colors={[palette.top, palette.bottom]} style={{ flex: 1 }} />
      {palette.showStars && weather === 'clear' && (
        <>
          <View style={{ position: 'absolute', top: height * 0.2, left: width * 0.25, width: 2, height: 2, borderRadius: 1, backgroundColor: '#e0e0e0' }} />
          <View style={{ position: 'absolute', top: height * 0.35, left: width * 0.6, width: 2, height: 2, borderRadius: 1, backgroundColor: '#e0e0e0' }} />
          <View style={{ position: 'absolute', top: height * 0.15, left: width * 0.75, width: 2, height: 2, borderRadius: 1, backgroundColor: '#e0e0e0' }} />
        </>
      )}
      <View
        style={{
          position: 'absolute',
          top: height * 0.18,
          left: width * 0.55,
          width: width * 0.2,
          height: width * 0.2,
          borderRadius: width * 0.1,
          backgroundColor: palette.celestial,
          opacity: dim ? 0.3 : 0.95,
        }}
      />
      {dim && <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#11182f', opacity: 0.45 }} />}
      {weather === 'clouds' && (
        <>
          <View style={{ position: 'absolute', top: height * 0.2, left: width * 0.1, width: width * 0.45, height: height * 0.18, borderRadius: height * 0.09, backgroundColor: '#aab4cf', opacity: 0.6 }} />
          <View style={{ position: 'absolute', top: height * 0.45, left: width * 0.45, width: width * 0.5, height: height * 0.16, borderRadius: height * 0.08, backgroundColor: '#8d97b5', opacity: 0.55 }} />
        </>
      )}
      {(weather === 'rain' || weather === 'storm') && <RainDrops width={width} height={height} count={14} />}
      {weather === 'snow' && <SnowFlakes width={width} height={height} count={12} />}
      {weather === 'storm' && <StormFlash />}
    </View>
  );
}
```

- [ ] **Step 3: Verificar compilação**

Run: `npx tsc --noEmit && echo TSC-OK && npx jest 2>&1 | tail -4`
Expected: TSC-OK, suites verdes.

- [ ] **Step 4: Commit**

```bash
git add components/scene/SkyLayer.tsx package.json package-lock.json
git commit -m "feat: add SkyLayer with day-phase gradient and animated weather effects"
```

---

### Task 8: `SceneRenderer` + troca na home

**Files:**
- Create: `components/scene/SceneRenderer.tsx`
- Modify: `app/(app)/index.tsx:9,67-69`
- Delete: `components/avatar/AvatarRenderer.tsx`
- Test: `__tests__/components/SceneRenderer.test.tsx`

- [ ] **Step 1: Implementar o SceneRenderer**

```tsx
import { Image, View } from 'react-native';
import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import { SkyLayer } from '@/components/scene/SkyLayer';
import { useWeather } from '@/lib/hooks/useWeather';
import { getDayPhase } from '@/lib/game/sky';
import { getSprite, BASE_SPRITES } from '@/lib/game/spriteAssets';
import { SCENE_LAYERS, CHARACTER_LAYER, GLASS_RECTS } from '@/lib/game/sceneLayout';
import type { Slot } from '@/lib/game/types';

export interface SceneRendererProps {
  equippedMap: Map<Slot, string>;
  size?: 'sm' | 'md' | 'lg';
}

const CANVAS_SIZES = { sm: 120, md: 220, lg: 320 } as const;

function PulsingGlow({ style, color }: { style: object; color: string }) {
  const pulse = useRef(new Animated.Value(0.25)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 0.55, duration: 1600, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.25, duration: 1600, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);
  return <Animated.View pointerEvents="none" style={[{ position: 'absolute', backgroundColor: color, opacity: pulse }, style]} />;
}

export function SceneRenderer({ equippedMap, size = 'md' }: SceneRendererProps) {
  const dim = CANVAS_SIZES[size];
  const { weather } = useWeather();
  const phase = getDayPhase(new Date().getHours());

  const windowKey = equippedMap.get('window');
  const glass = windowKey ? GLASS_RECTS[windowKey] : undefined;

  return (
    <View
      style={{
        width: dim,
        height: dim,
        backgroundColor: '#10162e',
        borderWidth: 2,
        borderColor: '#0f3460',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {BASE_SPRITES.room && (
        <Image source={BASE_SPRITES.room} style={{ position: 'absolute', width: dim, height: dim }} resizeMode="contain" />
      )}

      {glass && (
        <View style={{ position: 'absolute', left: glass.x * dim, top: glass.y * dim }}>
          <SkyLayer
            phase={phase}
            weather={weather}
            width={glass.w * dim}
            height={glass.h * dim}
            borderRadius={glass.w * dim * glass.borderRadiusRatio}
          />
        </View>
      )}

      {SCENE_LAYERS.map(layer => {
        const assetKey = equippedMap.get(layer.slot);
        if (!assetKey) return null;
        const sprite = getSprite(assetKey);
        const box = {
          position: 'absolute' as const,
          left: layer.x * dim,
          top: layer.y * dim,
          width: layer.w * dim,
          height: layer.h * dim,
          zIndex: layer.z,
        };
        if (sprite) {
          return <Image key={layer.slot} source={sprite} style={box} resizeMode="contain" />;
        }
        return (
          <View
            key={layer.slot}
            style={{ ...box, backgroundColor: layer.fallbackColor, borderWidth: 1, borderColor: '#ffffff22', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
          >
            <PixelText size="xs" style={{ color: '#ffffff99', fontSize: 6, textAlign: 'center', lineHeight: 8 }}>
              {assetKey}
            </PixelText>
          </View>
        );
      })}

      {BASE_SPRITES.character && (
        <Image
          source={BASE_SPRITES.character}
          style={{
            position: 'absolute',
            left: CHARACTER_LAYER.x * dim,
            top: CHARACTER_LAYER.y * dim,
            width: CHARACTER_LAYER.w * dim,
            height: CHARACTER_LAYER.h * dim,
            zIndex: CHARACTER_LAYER.z,
          }}
          resizeMode="contain"
        />
      )}

      <PulsingGlow color="#00e5ff" style={{ left: dim * 0.08, top: dim * 0.74, width: dim * 0.5, height: dim * 0.04, borderRadius: dim * 0.02, zIndex: 70 }} />
      <PulsingGlow color="#ff2d78" style={{ left: dim * 0.06, top: dim * 0.1, width: dim * 0.12, height: dim * 0.1, borderRadius: dim * 0.05, zIndex: 70 }} />

      {equippedMap.size === 0 && (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <PixelText size="xs" style={{ color: '#0f3460', textAlign: 'center', lineHeight: 16 }}>
            [DEV]{'\n'}[SETUP]
          </PixelText>
          <PixelText size="xs" style={{ color: '#333333', marginTop: 4 }}>IR A LOJA</PixelText>
        </View>
      )}
    </View>
  );
}
```

- [ ] **Step 2: Teste de componente (fallback + sprite)**

`__tests__/components/SceneRenderer.test.tsx` (roda só na config jest-expo — fora do testMatch do jest.game.config):

```tsx
import { render } from '@testing-library/react-native';
import { SceneRenderer } from '@/components/scene/SceneRenderer';
import type { Slot } from '@/lib/game/types';

jest.mock('@/lib/hooks/useWeather', () => ({
  useWeather: () => ({ weather: 'clear', loading: false }),
}));

describe('SceneRenderer', () => {
  it('renderiza fallback (asset_key em texto) para item sem sprite', () => {
    const equipped = new Map<Slot, string>([['desk', 'desk_basic']]);
    const { getByText } = render(<SceneRenderer equippedMap={equipped} />);
    expect(getByText('desk_basic')).toBeTruthy();
  });

  it('NÃO renderiza texto de fallback para item com sprite registrado', () => {
    const equipped = new Map<Slot, string>([['chair', 'chair_gamer']]);
    const { queryByText } = render(<SceneRenderer equippedMap={equipped} />);
    expect(queryByText('chair_gamer')).toBeNull();
  });

  it('mostra placeholder com mapa vazio', () => {
    const { getByText } = render(<SceneRenderer equippedMap={new Map()} />);
    expect(getByText('IR A LOJA')).toBeTruthy();
  });
});
```

Rodar antes da implementação estar ligada à home: `npx jest __tests__/components/SceneRenderer.test.tsx 2>&1 | tail -6`
Expected: PASS (3 testes). Se `expo-linear-gradient`/`expo-location` quebrarem no transform, adicionar ao `transformIgnorePatterns`/mappers do `jest.config.js` (mesmo padrão dos mocks existentes).

- [ ] **Step 3: Trocar na home e deletar o renderer antigo**

Em `app/(app)/index.tsx` linha 9: `import { SceneRenderer } from '@/components/scene/SceneRenderer';` e linha ~67: `<SceneRenderer equippedMap={equippedMap} size="md" />`. Depois: `git rm components/avatar/AvatarRenderer.tsx`.

- [ ] **Step 4: Verificação completa**

Run: `npx jest 2>&1 | tail -4 && npx tsc --noEmit && echo TSC-OK`
Expected: tudo verde, TSC-OK.

- [ ] **Step 5: Commit**

```bash
git add components/scene/SceneRenderer.tsx __tests__/components/SceneRenderer.test.tsx "app/(app)/index.tsx"
git rm -q components/avatar/AvatarRenderer.tsx 2>/dev/null || true
git commit -m "feat: add SceneRenderer with sprite layers, dynamic sky window and glows; replace AvatarRenderer"
```

---

### Task 9: Loja — thumbnails de sprite

**Files:**
- Modify: `app/(app)/shop.tsx:132-160` (renderItem)

- [ ] **Step 1: Usar o sprite no card**

No `renderItem`, importar `getSprite` (`import { getSprite } from '@/lib/game/spriteAssets';` e `import { Image } from 'react-native';` no import existente) e trocar a primeira linha do card — `<PixelText size="xs" style={{ color: '#e0e0e0' }}>{item.asset_key}</PixelText>` — por:

```tsx
{getSprite(item.asset_key) ? (
  <Image source={getSprite(item.asset_key)!} style={{ width: 56, height: 56, alignSelf: 'center' }} resizeMode="contain" />
) : (
  <PixelText size="xs" style={{ color: '#e0e0e0' }}>{item.asset_key}</PixelText>
)}
```

- [ ] **Step 2: Verificar**

Run: `npx tsc --noEmit && echo TSC-OK && npx jest 2>&1 | tail -4`
Expected: TSC-OK, verde.

- [ ] **Step 3: Commit**

```bash
git add "app/(app)/shop.tsx"
git commit -m "feat: show sprite thumbnails in shop cards with text fallback"
```

---

### Task 10: Workflow de inbox + verificação final

**Files:**
- Create: `docs/superpowers/sprites-workflow.md`
- Modify: `CLAUDE.md` (status + arquitetura)

- [ ] **Step 1: Documentar o workflow de processamento**

Criar `docs/superpowers/sprites-workflow.md`:

```markdown
# Workflow — processar sprites do inbox

Para cada PNG que o usuário coloca em `assets/sprites/_inbox/{asset_key}.png`:

1. Processar: `python3 tools/process_sprite.py assets/sprites/_inbox/KEY.png assets/sprites/{slot}/KEY.png`
   - Janelas: adicionar `--glass "ellipse:cx,cy,rx,ry"` (medir o vidro na imagem original; rect para panorâmica).
2. Registrar em `lib/game/spriteAssets.ts` (SPRITES ou BASE_SPRITES para base_room/base_character).
3. QA visual: `npx expo start --web` → conferir posição/escala na home; ajustar a entrada do slot em `lib/game/sceneLayout.ts` (e GLASS_RECTS para janelas).
4. Atualizar o checklist em `docs/superpowers/sprite-prompts.md` (colunas Processado/QA).
5. Apagar o arquivo do `_inbox` e commitar: `git add -A assets/sprites lib/game && git commit -m "feat: add SLOT sprite KEY"`.
```

- [ ] **Step 2: Atualizar CLAUDE.md**

Na seção "Status Atual", adicionar após a passada de qualidade:

```markdown
**Sistema Visual v2 (sprites de IA) — EM ANDAMENTO**
- Identidade: diorama isométrico noturno RGB (referência: assets/sprites/_reference/master-scene.png)
- SceneRenderer substitui AvatarRenderer (mesma interface equippedMap)
- Slot novo `window` (003_window_slot.sql); céu dinâmico por horário + clima real (Open-Meteo)
- Sprites chegam via assets/sprites/_inbox/ (gerados no Gemini) → tools/process_sprite.py → spriteAssets.ts
- Fase 2 pendente: customização de avatar (categoria AVATAR oculta na loja)
```

E em "Próximos Passos", substituir o bloco do antigo Plano 4 por referência à spec v2 e ao workflow.

- [ ] **Step 3: Verificação final**

Run: `npx jest --verbose 2>&1 | tail -8 && npx jest --config jest.game.config.js 2>&1 | tail -4 && npx tsc --noEmit && echo TSC-OK`
Expected: todas as suites verdes nas duas configs, TSC-OK.

Run (background): `npx expo start --web --port 8085`, aguardar bundle, `curl -s -o /dev/null -w "%{http_code}" http://localhost:8085` → `200`; conferir no log do Metro que não há erro de bundle; matar o servidor. Se possível, abrir preview e conferir: home renderiza a cena com a cadeira `chair_gamer` em sprite real (equipando-a) e fallbacks coloridos no resto.

- [ ] **Step 4: Commit final**

```bash
git add docs/superpowers/sprites-workflow.md CLAUDE.md
git commit -m "docs: sprite inbox workflow; record visual system v2 status"
```

---

## Dependências entre tasks

1 → 2 (tipo Slot precisa do conceito window, mas compila independente; ordem recomendada).
3 → 5 (spriteAssets requer `chair_gamer.png` existir para o require estático).
4 → 6, 7 (sky.ts é dependência de useWeather e SkyLayer).
5, 6, 7 → 8 (SceneRenderer consome tudo).
8 → 9, 10.

## Fora de escopo (espelha a spec)

- Customização de avatar (Fase 2); animações além de glow/clima (sub-projeto 3); Supabase Storage; relighting da sala por horário; badges de conquista.
