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
  it('âncoras e largura ficam dentro do container', () => {
    for (const l of SCENE_LAYERS) {
      expect(l.cx).toBeGreaterThanOrEqual(0);
      expect(l.cx).toBeLessThanOrEqual(1);
      expect(l.by).toBeGreaterThanOrEqual(0);
      expect(l.by).toBeLessThanOrEqual(1);
      expect(l.w).toBeGreaterThan(0);
      expect(l.w).toBeLessThanOrEqual(1);
      expect(['bottom', 'center']).toContain(l.anchor);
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
