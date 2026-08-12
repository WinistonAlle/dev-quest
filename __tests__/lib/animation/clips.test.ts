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
