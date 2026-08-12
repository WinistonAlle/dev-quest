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
