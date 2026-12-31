// Efeitos de 8 bits sintetizados na hora: nenhum arquivo de áudio.
type Note = [freq: number, at: number, len: number];
const FX: Record<string, { wave: OscillatorType; gain: number; notes: Note[] }> = {
  tap: { wave: 'square', gain: 0.025, notes: [[520, 0, 0.04]] },
  poke: { wave: 'triangle', gain: 0.08, notes: [[660, 0, 0.05], [990, 0.05, 0.1]] },
  coin: { wave: 'square', gain: 0.04, notes: [[988, 0, 0.07], [1319, 0.07, 0.18]] },
  hit: { wave: 'sawtooth', gain: 0.05, notes: [[190, 0, 0.06], [95, 0.05, 0.12]] },
  crit: { wave: 'sawtooth', gain: 0.06, notes: [[330, 0, 0.05], [165, 0.05, 0.08], [82, 0.12, 0.18]] },
  level: { wave: 'square', gain: 0.045, notes: [[523, 0, 0.1], [659, 0.1, 0.1], [784, 0.2, 0.1], [1047, 0.3, 0.3]] },
  buy: { wave: 'triangle', gain: 0.09, notes: [[440, 0, 0.07], [660, 0.07, 0.07], [880, 0.14, 0.16]] },
  no: { wave: 'square', gain: 0.03, notes: [[180, 0, 0.09], [140, 0.1, 0.14]] },
};
let ctx: AudioContext | null = null;
export function play(name: keyof typeof FX | string, on: boolean, delay = 0) {
  if (!on || typeof AudioContext === 'undefined') return; const fx = FX[name]; if (!fx) return;
  try { ctx ??= new AudioContext(); if (ctx.state === 'suspended') void ctx.resume(); const t0 = ctx.currentTime + delay; for (const [f, at, len] of fx.notes) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = fx.wave; o.frequency.value = f; g.gain.setValueAtTime(fx.gain, t0 + at); g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + len); o.connect(g).connect(ctx.destination); o.start(t0 + at); o.stop(t0 + at + len); } } catch { /* sem áudio, segue o jogo */ }
}
