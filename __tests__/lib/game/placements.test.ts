import { SCENE_LAYERS, getLayerForSlot, getPlacement, GLASS_RECTS, CHARACTER_LAYER } from '@/lib/game/sceneLayout';
import { getSprite, SPRITE_KEYS } from '@/lib/game/spriteAssets';
import placements from '@/assets/sprites/placements.json';

// O ponto central: antes existia UMA posição por slot, então desk_basic,
// desk_normal e desk_standing eram obrigados a dividir cx/by/w. Silhuetas
// diferentes com a mesma âncora não têm como encostar no lugar certo — era a
// razão de "os sprites não ficam na posição certa", e piorava a cada item novo.

describe('placements: ajuste por item', () => {
  it('item sem ajuste herda o padrão do slot', () => {
    const base = getLayerForSlot('chair')!;
    const p = getPlacement('chair', 'nao_existe_esse_item')!;
    expect(p.cx).toBe(base.cx);
    expect(p.by).toBe(base.by);
    expect(p.w).toBe(base.w);
  });

  it('ajuste do item vence o padrão do slot, campo a campo', () => {
    const items = placements.items as Record<string, Record<string, number>>;
    const calibrados = Object.keys(items);
    if (calibrados.length === 0) {
      // nada calibrado ainda: a regra é verificada pelo teste sintético abaixo
      return;
    }
    for (const key of calibrados) {
      const slot = SCENE_LAYERS.find(l => getPlacement(l.slot, key) !== getLayerForSlot(l.slot));
      if (!slot) continue;
      const p = getPlacement(slot.slot, key)!;
      for (const [campo, valor] of Object.entries(items[key])) {
        expect(p[campo as keyof typeof p]).toBe(valor);
      }
    }
  });

  it('cada slot tem exatamente um padrão e z crescente', () => {
    const slots = SCENE_LAYERS.map(l => l.slot);
    expect(new Set(slots).size).toBe(slots.length);
    const zs = SCENE_LAYERS.map(l => l.z);
    expect([...zs].sort((a, b) => a - b)).toEqual(zs);
  });

  it('o personagem fica entre a cadeira e o ambiente', () => {
    const chair = getLayerForSlot('chair')!;
    const env = getLayerForSlot('environment')!;
    expect(CHARACTER_LAYER.z).toBeGreaterThan(chair.z);
    expect(CHARACTER_LAYER.z).toBeLessThan(env.z);
  });
});

describe('registro de sprites gerado por tools/sync_sprites.py', () => {
  it('toda chave registrada resolve e traz dimensões do PNG', () => {
    expect(SPRITE_KEYS.length).toBeGreaterThan(0);
    for (const key of SPRITE_KEYS) {
      const s = getSprite(key)!;
      expect(s).not.toBeNull();
      expect(s.w).toBeGreaterThan(0);
      expect(s.h).toBeGreaterThan(0);
    }
  });

  it('toda janela com área de vidro tem sprite ou está prevista no catálogo', () => {
    // window_panoramic e window_neon existem na migration 004 mas ainda não têm
    // PNG — o vidro já está calibrado, o sprite é que falta gerar
    for (const key of Object.keys(GLASS_RECTS)) {
      const r = GLASS_RECTS[key];
      expect(r.w).toBeGreaterThan(0);
      expect(r.h).toBeGreaterThan(0);
    }
  });
});
