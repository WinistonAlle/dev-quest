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
