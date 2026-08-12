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
