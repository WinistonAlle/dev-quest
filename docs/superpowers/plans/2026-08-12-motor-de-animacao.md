# Motor de animação da cena — Plano de Implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fazer a cena se mover — balanço na cadeira e respiração do LED — com um relógio único, sem gerar nenhum asset novo.

**Architecture:** Clipes declarados como trilhas de keyframes por grupo (§6 da spec de 2026-08-09). Funções puras convertem keyframes em configuração de `interpolate` do `Animated`, com `smoothstep` aplicado por subdivisão; um único `Animated.loop` alimenta todos os grupos, fora do ciclo de render do React. Cadeira e personagem passam a girar juntos como `seatGroup`, o que produz o balanço sem custo de geração (§6.3).

**Tech Stack:** React Native `Animated` (core, sem dependência nova), TypeScript strict, Jest via `jest.game.config.js`.

**Escopo:** o motor e o clipe `idle`. Pets, RGB e personagem em peças usam este motor mas são planos próprios.

---

## Estrutura de arquivos

| Arquivo | Responsabilidade |
|---|---|
| `lib/game/animation/keyframes.ts` | `smoothstep`, amostragem de trilha, conversão para `interpolate` |
| `lib/game/animation/clips.ts` | `RIG` (pivôs e grupos) e `CLIPS` — dados, sem lógica |
| `lib/game/animation/useSceneClock.ts` | O único `Animated.loop` do app |
| `components/scene/AnimatedGroup.tsx` | `Animated.View` com `transformOrigin` no pivô |
| `components/scene/SceneRenderer.tsx` | Agrupa cadeira + personagem; absorve o `PulsingGlow` |

Separação: `clips.ts` é dado, `keyframes.ts` é matemática pura, `useSceneClock` é o único lugar com efeito colateral de tempo.

---

## Task 1: Interpolação suave

**Files:**
- Create: `lib/game/animation/keyframes.ts`
- Test: `__tests__/lib/animation/keyframes.test.ts`

- [ ] **Step 1: Escrever o teste que falha**

```ts
// __tests__/lib/animation/keyframes.test.ts
import { smoothstep, sampleTrack } from '@/lib/game/animation/keyframes';
import type { Keyframe } from '@/lib/game/animation/keyframes';

describe('smoothstep', () => {
  it('é 0 no início e 1 no fim', () => {
    expect(smoothstep(0)).toBe(0);
    expect(smoothstep(1)).toBe(1);
  });

  it('passa por 0.5 no meio', () => {
    expect(smoothstep(0.5)).toBeCloseTo(0.5, 5);
  });

  it('é mais lento que linear perto das bordas', () => {
    expect(smoothstep(0.1)).toBeLessThan(0.1);
    expect(smoothstep(0.9)).toBeGreaterThan(0.9);
  });

  it('satura fora do intervalo', () => {
    expect(smoothstep(-1)).toBe(0);
    expect(smoothstep(2)).toBe(1);
  });
});

describe('sampleTrack', () => {
  const track: Keyframe[] = [
    { t: 0, rot: 0 },
    { t: 1000, rot: 10 },
    { t: 2000, rot: 0 },
  ];

  it('devolve o valor exato nos keyframes', () => {
    expect(sampleTrack(track, 0).rot).toBeCloseTo(0, 5);
    expect(sampleTrack(track, 1000).rot).toBeCloseTo(10, 5);
    expect(sampleTrack(track, 2000).rot).toBeCloseTo(0, 5);
  });

  it('interpola entre keyframes', () => {
    const meio = sampleTrack(track, 500).rot;
    expect(meio).toBeGreaterThan(0);
    expect(meio).toBeLessThan(10);
  });

  it('antes do primeiro keyframe usa o primeiro', () => {
    expect(sampleTrack(track, -500).rot).toBeCloseTo(0, 5);
  });

  it('depois do último keyframe usa o último', () => {
    expect(sampleTrack(track, 9999).rot).toBeCloseTo(0, 5);
  });

  it('propriedades ausentes recebem o neutro', () => {
    const s = sampleTrack(track, 500);
    expect(s.tx).toBe(0);
    expect(s.ty).toBe(0);
    expect(s.scale).toBe(1);
    expect(s.opacity).toBe(1);
  });

  it('trilha vazia devolve tudo neutro', () => {
    const s = sampleTrack([], 100);
    expect(s).toEqual({ rot: 0, tx: 0, ty: 0, scale: 1, opacity: 1 });
  });

  it('trilha com um keyframe devolve sempre ele', () => {
    expect(sampleTrack([{ t: 0, rot: 7 }], 5000).rot).toBe(7);
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx jest --config jest.game.config.js __tests__/lib/animation/keyframes.test.ts`
Expected: FAIL — `Cannot find module '@/lib/game/animation/keyframes'`

- [ ] **Step 3: Implementar**

```ts
// lib/game/animation/keyframes.ts

// Amostragem de trilhas de keyframes (§6.1 da spec 2026-08-09).
//
// Um clipe é um conjunto de trilhas por grupo, cada trilha com keyframes de
// TRANSFORMAÇÃO. Não há quadros nem imagens — é o que torna o custo de animar
// aditivo em vez de combinatório.

export interface Keyframe {
  /** milissegundos desde o início do clipe */
  t: number;
  /** graus */
  rot?: number;
  /** fração do lado do container */
  tx?: number;
  ty?: number;
  scale?: number;
  opacity?: number;
}

export interface Transform {
  rot: number;
  tx: number;
  ty: number;
  scale: number;
  opacity: number;
}

const NEUTRAL: Transform = { rot: 0, tx: 0, ty: 0, scale: 1, opacity: 1 };

/** Curva em S: derivada zero nas pontas, então o movimento entra e sai macio. */
export function smoothstep(x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  return x * x * (3 - 2 * x);
}

function valueAt(kf: Keyframe, prop: keyof Transform): number {
  const v = kf[prop as keyof Keyframe];
  return typeof v === 'number' ? v : NEUTRAL[prop];
}

/** Valor da trilha no instante t, com suavização entre keyframes. */
export function sampleTrack(track: Keyframe[], t: number): Transform {
  if (track.length === 0) return { ...NEUTRAL };
  if (track.length === 1 || t <= track[0].t) {
    return propsOf(track[0]);
  }
  const last = track[track.length - 1];
  if (t >= last.t) return propsOf(last);

  let i = 0;
  while (i < track.length - 1 && track[i + 1].t <= t) i++;
  const a = track[i];
  const b = track[i + 1];
  const span = b.t - a.t;
  const k = span === 0 ? 0 : smoothstep((t - a.t) / span);

  const out = {} as Transform;
  for (const prop of ['rot', 'tx', 'ty', 'scale', 'opacity'] as (keyof Transform)[]) {
    const av = valueAt(a, prop);
    const bv = valueAt(b, prop);
    out[prop] = av + (bv - av) * k;
  }
  return out;
}

function propsOf(kf: Keyframe): Transform {
  return {
    rot: valueAt(kf, 'rot'),
    tx: valueAt(kf, 'tx'),
    ty: valueAt(kf, 'ty'),
    scale: valueAt(kf, 'scale'),
    opacity: valueAt(kf, 'opacity'),
  };
}
```

- [ ] **Step 4: Rodar e ver passar**

Run: `npx jest --config jest.game.config.js __tests__/lib/animation/keyframes.test.ts`
Expected: PASS — 12 testes

- [ ] **Step 5: Commit**

```bash
git add lib/game/animation/keyframes.ts __tests__/lib/animation/keyframes.test.ts
git commit -m "feat(anim): amostragem de trilhas de keyframes com smoothstep"
```

---

## Task 2: Conversão para `interpolate` do Animated

**Files:**
- Modify: `lib/game/animation/keyframes.ts`
- Test: `__tests__/lib/animation/interpolation.test.ts`

Por que existe: o `interpolate` do `Animated` é **linear** entre os pontos que recebe. Para preservar o `smoothstep` sem re-renderizar a cada quadro, cada trecho entre keyframes é subdividido em amostras já suavizadas — a curva vira uma poligonal densa o bastante para o olho não distinguir.

- [ ] **Step 1: Escrever o teste que falha**

```ts
// __tests__/lib/animation/interpolation.test.ts
import { toInterpolation } from '@/lib/game/animation/keyframes';
import type { Keyframe } from '@/lib/game/animation/keyframes';

const track: Keyframe[] = [
  { t: 0, rot: 0 },
  { t: 1000, rot: 10 },
  { t: 2000, rot: 0 },
];

describe('toInterpolation', () => {
  it('inputRange vai de 0 a 1 (progresso do clipe)', () => {
    const { inputRange } = toInterpolation(track, 'rot', 2000);
    expect(inputRange[0]).toBe(0);
    expect(inputRange[inputRange.length - 1]).toBe(1);
  });

  it('inputRange é estritamente crescente', () => {
    const { inputRange } = toInterpolation(track, 'rot', 2000);
    for (let i = 1; i < inputRange.length; i++) {
      expect(inputRange[i]).toBeGreaterThan(inputRange[i - 1]);
    }
  });

  it('inputRange e outputRange têm o mesmo tamanho', () => {
    const r = toInterpolation(track, 'rot', 2000);
    expect(r.inputRange).toHaveLength(r.outputRange.length);
  });

  it('reproduz os valores dos keyframes nos instantes certos', () => {
    const { inputRange, outputRange } = toInterpolation(track, 'rot', 2000);
    const meio = inputRange.findIndex(v => Math.abs(v - 0.5) < 1e-9);
    expect(meio).toBeGreaterThan(-1);
    expect(outputRange[meio]).toBeCloseTo(10, 5);
  });

  it('subdivide: tem mais pontos que keyframes', () => {
    const { inputRange } = toInterpolation(track, 'rot', 2000);
    expect(inputRange.length).toBeGreaterThan(track.length);
  });

  it('trilha vazia devolve dois pontos no valor neutro', () => {
    const r = toInterpolation([], 'scale', 1000);
    expect(r.inputRange).toEqual([0, 1]);
    expect(r.outputRange).toEqual([1, 1]);
  });

  it('duração zero não produz NaN', () => {
    const r = toInterpolation(track, 'rot', 0);
    expect(r.outputRange.every(v => Number.isFinite(v))).toBe(true);
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx jest --config jest.game.config.js __tests__/lib/animation/interpolation.test.ts`
Expected: FAIL — `toInterpolation is not a function`

- [ ] **Step 3: Acrescentar ao fim de `lib/game/animation/keyframes.ts`**

```ts
export interface InterpolationConfig {
  inputRange: number[];
  outputRange: number[];
}

const SAMPLES_PER_SEGMENT = 6;

/**
 * Converte uma trilha em configuração de `interpolate` do Animated, com o
 * progresso do clipe (0..1) como entrada.
 *
 * O Animated interpola LINEARMENTE entre os pontos recebidos, então a curva
 * suave é entregue pronta: cada trecho entre keyframes vira SAMPLES_PER_SEGMENT
 * pontos já passados pelo smoothstep. Assim o movimento fica macio sem que o
 * React precise recalcular nada por quadro.
 */
export function toInterpolation(
  track: Keyframe[],
  prop: keyof Transform,
  duration: number,
): InterpolationConfig {
  if (track.length === 0) {
    return { inputRange: [0, 1], outputRange: [NEUTRAL[prop], NEUTRAL[prop]] };
  }
  if (duration <= 0) {
    const v = sampleTrack(track, 0)[prop];
    return { inputRange: [0, 1], outputRange: [v, v] };
  }

  const times: number[] = [];
  for (let i = 0; i < track.length - 1; i++) {
    const a = track[i].t;
    const b = track[i + 1].t;
    for (let s = 0; s < SAMPLES_PER_SEGMENT; s++) {
      times.push(a + ((b - a) * s) / SAMPLES_PER_SEGMENT);
    }
  }
  times.push(track[track.length - 1].t);

  // O Animated exige inputRange estritamente crescente; duração menor que o
  // último keyframe truncaria e produziria valores repetidos.
  const inputRange: number[] = [];
  const outputRange: number[] = [];
  let previous = -Infinity;
  for (const t of times) {
    const x = t / duration;
    if (x <= previous || x > 1) continue;
    previous = x;
    inputRange.push(x);
    outputRange.push(sampleTrack(track, t)[prop]);
  }

  if (inputRange[0] !== 0) {
    inputRange.unshift(0);
    outputRange.unshift(sampleTrack(track, 0)[prop]);
  }
  if (inputRange[inputRange.length - 1] !== 1) {
    inputRange.push(1);
    outputRange.push(sampleTrack(track, duration)[prop]);
  }

  return { inputRange, outputRange };
}
```

- [ ] **Step 4: Rodar e ver passar**

Run: `npx jest --config jest.game.config.js __tests__/lib/animation/interpolation.test.ts`
Expected: PASS — 7 testes

- [ ] **Step 5: Commit**

```bash
git add lib/game/animation/keyframes.ts __tests__/lib/animation/interpolation.test.ts
git commit -m "feat(anim): keyframes viram configuração de interpolate do Animated"
```

---

## Task 3: Rig e clipes

**Files:**
- Create: `lib/game/animation/clips.ts`
- Test: `__tests__/lib/animation/clips.test.ts`

- [ ] **Step 1: Escrever o teste que falha**

```ts
// __tests__/lib/animation/clips.test.ts
import { RIG, CLIPS, clipProgress } from '@/lib/game/animation/clips';

describe('RIG', () => {
  it('todo grupo aponta para um pivô existente', () => {
    for (const group of Object.values(RIG.groups)) {
      expect(RIG.pivots[group.pivot]).toBeDefined();
    }
  });

  it('pivôs estão em frações do container', () => {
    for (const [x, y] of Object.values(RIG.pivots)) {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(1);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(1);
    }
  });
});

describe('CLIPS', () => {
  it('toda trilha aponta para um grupo do rig', () => {
    for (const clip of Object.values(CLIPS)) {
      for (const groupName of Object.keys(clip.tracks)) {
        expect(RIG.groups[groupName]).toBeDefined();
      }
    }
  });

  it('todo clipe tem duração positiva', () => {
    for (const clip of Object.values(CLIPS)) {
      expect(clip.duration).toBeGreaterThan(0);
    }
  });

  it('keyframes de cada trilha estão em ordem crescente de t', () => {
    for (const clip of Object.values(CLIPS)) {
      for (const track of Object.values(clip.tracks)) {
        for (let i = 1; i < track.length; i++) {
          expect(track[i].t).toBeGreaterThan(track[i - 1].t);
        }
      }
    }
  });

  it('nenhum keyframe passa da duração do clipe', () => {
    for (const clip of Object.values(CLIPS)) {
      for (const track of Object.values(clip.tracks)) {
        for (const kf of track) {
          expect(kf.t).toBeLessThanOrEqual(clip.duration);
        }
      }
    }
  });

  it('clipe em loop fecha o ciclo: primeiro e último keyframe iguais', () => {
    for (const clip of Object.values(CLIPS)) {
      if (!clip.loop) continue;
      for (const track of Object.values(clip.tracks)) {
        expect(track[0].rot ?? 0).toBeCloseTo(track[track.length - 1].rot ?? 0, 5);
      }
    }
  });

  it('existe o clipe idle', () => {
    expect(CLIPS.idle).toBeDefined();
  });
});

describe('clipProgress', () => {
  it('converte tempo decorrido em progresso de 0 a 1', () => {
    expect(clipProgress(CLIPS.idle, 0)).toBe(0);
    expect(clipProgress(CLIPS.idle, CLIPS.idle.duration / 2)).toBeCloseTo(0.5, 5);
  });

  it('em loop, o tempo dá a volta', () => {
    const d = CLIPS.idle.duration;
    expect(clipProgress(CLIPS.idle, d * 1.25)).toBeCloseTo(0.25, 5);
  });

  it('sem loop, satura em 1', () => {
    const once = { loop: false, duration: 1000, tracks: {} };
    expect(clipProgress(once, 5000)).toBe(1);
  });
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx jest --config jest.game.config.js __tests__/lib/animation/clips.test.ts`
Expected: FAIL — `Cannot find module '@/lib/game/animation/clips'`

- [ ] **Step 3: Implementar**

```ts
// lib/game/animation/clips.ts
import type { Keyframe } from './keyframes';

// Rig e clipes da cena (§6.1 da spec 2026-08-09). Isto é DADO — nenhuma lógica
// além de clipProgress, que é aritmética de tempo.
//
// Pivôs em fração do container quadrado. Números medidos sobre a composição
// atual: o assento fica onde a cadeira encosta no chão, e é em torno dele que
// cadeira e personagem giram juntos.

export interface RigGroup {
  parts: string[];
  pivot: string;
}

export interface Rig {
  pivots: Record<string, [number, number]>;
  groups: Record<string, RigGroup>;
}

export interface Clip {
  loop: boolean;
  /** milissegundos */
  duration: number;
  tracks: Record<string, Keyframe[]>;
}

export const RIG: Rig = {
  pivots: {
    seat: [0.48, 0.69],
  },
  groups: {
    // Cadeira e personagem giram JUNTOS. §6.3: o balanço sai de graça porque
    // rotacionar o grupo em poucos graus lê como "rodando na cadeira" — e não
    // exige nenhum quadro novo. Giro de 360° mostraria a cadeira de lado e
    // voltaria a exigir geração; está fora de escopo por decisão.
    seatGroup: { parts: ['chair', 'character'], pivot: 'seat' },
  },
};

export const CLIPS: Record<string, Clip> = {
  idle: {
    loop: true,
    duration: 5200,
    tracks: {
      seatGroup: [
        { t: 0, rot: 0 },
        { t: 1700, rot: -1.6 },
        { t: 3500, rot: 1.6 },
        { t: 5200, rot: 0 },
      ],
    },
  },
};

/** Progresso 0..1 do clipe no instante `elapsed` (ms desde o início). */
export function clipProgress(clip: Clip, elapsed: number): number {
  if (clip.duration <= 0) return 1;
  if (!clip.loop) return Math.min(1, Math.max(0, elapsed / clip.duration));
  const wrapped = ((elapsed % clip.duration) + clip.duration) % clip.duration;
  return wrapped / clip.duration;
}
```

- [ ] **Step 4: Rodar e ver passar**

Run: `npx jest --config jest.game.config.js __tests__/lib/animation/clips.test.ts`
Expected: PASS — 10 testes

- [ ] **Step 5: Commit**

```bash
git add lib/game/animation/clips.ts __tests__/lib/animation/clips.test.ts
git commit -m "feat(anim): rig com pivô de assento e clipe idle"
```

---

## Task 4: O relógio único

**Files:**
- Create: `lib/game/animation/useSceneClock.ts`

Sem teste unitário: é um hook de efeito colateral temporal, sem decisão própria. O que ele decide (quando parar) é verificado na Task 7.

- [ ] **Step 1: Implementar**

```ts
// lib/game/animation/useSceneClock.ts
import { useEffect, useRef } from 'react';
import { Animated, Easing, Platform } from 'react-native';

// O ÚNICO relógio de animação do app.
//
// Devolve um Animated.Value que vai de 0 a 1 no período informado, em loop.
// Cada grupo animado deriva sua transformação disto com interpolate — assim o
// React não re-renderiza por quadro e o driver nativo pode assumir.
//
// Um segundo relógio em outra tela é como se cria travamento em máquina fraca:
// quem precisar de movimento novo usa ESTE valor, com outro interpolate.

function prefersReducedMotion(): boolean {
  if (Platform.OS !== 'web') return false;
  const mq = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  return !!mq?.matches;
}

export function useSceneClock(durationMs: number, enabled: boolean = true) {
  const progress = useRef(new Animated.Value(0)).current;
  const reduced = prefersReducedMotion();

  useEffect(() => {
    // Sem movimento: o valor fica parado em 0, que é o repouso de todo clipe.
    if (!enabled || reduced || durationMs <= 0) {
      progress.stopAnimation();
      progress.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: durationMs,
        easing: Easing.linear,   // a curva já vem nos keyframes
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [progress, durationMs, enabled, reduced]);

  return { progress, reduced };
}
```

- [ ] **Step 2: Type check**

Run: `npx tsc --noEmit`
Expected: sem saída

- [ ] **Step 3: Commit**

```bash
git add lib/game/animation/useSceneClock.ts
git commit -m "feat(anim): relógio único com respeito a prefers-reduced-motion"
```

---

## Task 5: Grupo animado

**Files:**
- Create: `components/scene/AnimatedGroup.tsx`

- [ ] **Step 1: Implementar**

```tsx
// components/scene/AnimatedGroup.tsx
import type { ReactNode } from 'react';
import { Animated } from 'react-native';
import { toInterpolation } from '@/lib/game/animation/keyframes';
import { RIG, type Clip } from '@/lib/game/animation/clips';

interface AnimatedGroupProps {
  /** nome do grupo no RIG */
  group: string;
  clip: Clip;
  /** valor 0..1 vindo do useSceneClock */
  progress: Animated.Value;
  /** lado do container quadrado, em px */
  dim: number;
  zIndex: number;
  children: ReactNode;
}

// Envolve as peças de um grupo numa Animated.View do tamanho da cena, girando
// em torno do pivô do rig. Os filhos mantêm suas coordenadas absolutas — não há
// recálculo de posição, o que faz este componente ser puro empacotamento.

export function AnimatedGroup({ group, clip, progress, dim, zIndex, children }: AnimatedGroupProps) {
  const track = clip.tracks[group] ?? [];
  const [px, py] = RIG.pivots[RIG.groups[group].pivot];

  const rot = toInterpolation(track, 'rot', clip.duration);
  const tx = toInterpolation(track, 'tx', clip.duration);
  const ty = toInterpolation(track, 'ty', clip.duration);
  const scale = toInterpolation(track, 'scale', clip.duration);
  const opacity = toInterpolation(track, 'opacity', clip.duration);

  return (
    <Animated.View
      pointerEvents="box-none"
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: dim,
        height: dim,
        zIndex,
        transformOrigin: `${px * dim}px ${py * dim}px`,
        opacity: progress.interpolate({ inputRange: opacity.inputRange, outputRange: opacity.outputRange }),
        transform: [
          { rotate: progress.interpolate({ inputRange: rot.inputRange, outputRange: rot.outputRange.map(v => `${v}deg`) }) },
          { translateX: progress.interpolate({ inputRange: tx.inputRange, outputRange: tx.outputRange.map(v => v * dim) }) },
          { translateY: progress.interpolate({ inputRange: ty.inputRange, outputRange: ty.outputRange.map(v => v * dim) }) },
          { scale: progress.interpolate({ inputRange: scale.inputRange, outputRange: scale.outputRange }) },
        ],
      }}
    >
      {children}
    </Animated.View>
  );
}
```

- [ ] **Step 2: Type check**

Run: `npx tsc --noEmit`
Expected: sem saída

- [ ] **Step 3: Commit**

```bash
git add components/scene/AnimatedGroup.tsx
git commit -m "feat(anim): AnimatedGroup gira um grupo em torno do pivô do rig"
```

---

## Task 6: Ligar na cena

**Files:**
- Modify: `components/scene/SceneRenderer.tsx`

Duas mudanças: cadeira e personagem passam a ser filhos de um `AnimatedGroup`, e o `PulsingGlow` — que hoje abre o próprio `Animated.loop` — passa a derivar do relógio único.

- [ ] **Step 1: Trocar o `PulsingGlow` por uma versão que recebe o progresso**

Substituir o componente `PulsingGlow` (linhas 57-70) por:

```tsx
// Brilho do LED derivado do relógio ÚNICO. Antes este componente abria o
// próprio Animated.loop — um segundo relógio rodando em paralelo, exatamente o
// que a §6.2 manda evitar.
function PulsingGlow({ style, color, progress }: { style: object; color: string; progress: Animated.Value }) {
  const opacity = progress.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.18, 0.4, 0.18],
  });
  return <Animated.View pointerEvents="none" style={[{ position: 'absolute', backgroundColor: color, opacity }, style]} />;
}
```

- [ ] **Step 2: Instanciar o relógio no componente**

Logo após `const phase = getDayPhase(...)` (linha 75), acrescentar:

```tsx
  const clip = CLIPS.idle;
  const { progress } = useSceneClock(clip.duration);
```

E acrescentar aos imports do topo:

```tsx
import { useSceneClock } from '@/lib/game/animation/useSceneClock';
import { CLIPS } from '@/lib/game/animation/clips';
import { AnimatedGroup } from '@/components/scene/AnimatedGroup';
```

O `useEffect` e o `useRef` do import da linha 1 deixam de ser usados aqui — remover da lista de import se o `tsc` reclamar de variável não usada.

- [ ] **Step 3: Tirar a cadeira do laço e agrupar com o personagem**

No `SCENE_LAYERS.map`, logo após `if (!assetKey) return null;`, acrescentar:

```tsx
        // a cadeira é desenhada dentro do seatGroup, junto do personagem
        if (slotLayer.slot === 'chair') return null;
```

E, no lugar do bloco que renderiza `BASE_SPRITES.character` (linhas 152-162), colocar:

```tsx
      <AnimatedGroup group="seatGroup" clip={clip} progress={progress} dim={dim} zIndex={50}>
        {(() => {
          const chairKey = equippedMap.get('chair');
          if (!chairKey) return null;
          const layer = getPlacement('chair', chairKey) ?? getLayerForSlot('chair');
          const sprite = getSprite(chairKey);
          if (!sprite || !layer) return null;
          const style = sprite.frame && !hasItemOverride(chairKey)
            ? frameSprite(sprite.frame, dim, 50)
            : placeSprite(layer, dim, sprite);
          return <Image source={sprite.src} style={style} resizeMode="contain" />;
        })()}

        {BASE_SPRITES.character && (
          <Image
            source={BASE_SPRITES.character.src}
            style={
              BASE_SPRITES.character.frame
                ? frameSprite(BASE_SPRITES.character.frame, dim, 55)
                : placeSprite(CHARACTER_LAYER, dim, BASE_SPRITES.character)
            }
            resizeMode="contain"
          />
        )}
      </AnimatedGroup>
```

Acrescentar `getLayerForSlot` ao import de `@/lib/game/sceneLayout`.

- [ ] **Step 4: Passar o progresso ao brilho**

Na chamada do `PulsingGlow` (linha 168), acrescentar a prop:

```tsx
        <PulsingGlow
          color="#00e5ff"
          progress={progress}
          style={{
```

- [ ] **Step 5: Type check e suite completa**

Run: `npx tsc --noEmit && npx jest`
Expected: tsc sem saída; todas as suites passando (as 3 novas de animação somam às existentes)

- [ ] **Step 6: Commit**

```bash
git add components/scene/SceneRenderer.tsx
git commit -m "feat(anim): cadeira e personagem balançam juntos; LED usa o relógio único"
```

---

## Task 7: Verificação manual

**Files:** nenhum

- [ ] **Step 1: Subir o app**

Run: `npx expo start --web --port 8081`
Abrir `http://localhost:8081` e entrar numa conta com cadeira equipada.

- [ ] **Step 2: Conferir o balanço**

Esperado: cadeira e personagem inclinam **juntos**, de leve, num vaivém de pouco mais de 5 segundos. O personagem não desliza em relação à cadeira — se deslizar, o pivô `seat` no `RIG` está errado e precisa ser medido de novo sobre a cena.

- [ ] **Step 3: Conferir que o resto não se move**

Esperado: mesa, monitor, teclado, janela e ambiente ficam parados. Cenário não anima (§2 da spec de 2026-08-09) — se a mesa balançar junto, algum item entrou no `seatGroup` por engano.

- [ ] **Step 4: Conferir o freio de acessibilidade**

No macOS: Ajustes do Sistema → Acessibilidade → Tela → **Reduzir movimento**, ligado. Recarregar a página.
Esperado: a cena fica completamente estática, sem balanço e sem pulso no LED.

- [ ] **Step 5: Conferir que existe um relógio só**

Run: `grep -rn "Animated.loop" components lib`

Esperado: **uma** ocorrência em `lib/game/animation/useSceneClock.ts` — este é o
relógio da cena e tem de ser único — mais as **três** do `components/scene/SkyLayer.tsx`
(chuva, neve, relâmpago).

As três do céu são exceção deliberada, não dívida: têm períodos incomensuráveis
entre si (700ms, 3500ms) e o relâmpago é uma sequência com `delay`, que não vira
interpolação normalizada de 0 a 1 sem distorcer. Além disso só montam com janela
equipada e são quase todas mutuamente exclusivas — o pior caso simultâneo é
tempestade (chuva + relâmpago + relógio da cena).

O que este passo pega de verdade: qualquer `Animated.loop` **novo** fora desses
quatro lugares. Foi assim que o `PulsingGlow` nasceu, e é o que a §6.2 manda
evitar.

- [ ] **Step 6: Commit final**

```bash
git commit --allow-empty -m "chore: verificação manual do motor de animação"
```

---

## O que este plano não faz

- Peças do personagem (cabeça, cabelo, roupa) — precisa dos assets do §4 da spec de 2026-08-09
- Clipes `typing` e `swivel` disparados por evento — o `idle` é o único que roda com os assets atuais
- Mascotes, RGB e quarto em camadas — planos próprios, todos consumindo `useSceneClock`
