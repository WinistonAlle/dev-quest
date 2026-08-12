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
