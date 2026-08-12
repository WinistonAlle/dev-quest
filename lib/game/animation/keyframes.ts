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

function propsOf(kf: Keyframe): Transform {
  return {
    rot: valueAt(kf, 'rot'),
    tx: valueAt(kf, 'tx'),
    ty: valueAt(kf, 'ty'),
    scale: valueAt(kf, 'scale'),
    opacity: valueAt(kf, 'opacity'),
  };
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
