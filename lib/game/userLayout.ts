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
