import type { Slot } from './types';

// Posicionamento por ÂNCORA, não por caixa: cada item tem um centro-x (cx) e um
// y de ancoragem (by). Itens de chão/mesa ancoram pela BASE (ponto de contato);
// a janela ancora pelo CENTRO (fica na parede). A altura é derivada do aspecto
// real do sprite — assim nada estica nem flutua. Frações do container quadrado.
// Calibrado contra a geometria real do quarto isométrico (2026-06-15).
export interface SceneLayer {
  slot: Slot;
  cx: number;
  by: number;
  w: number;
  anchor: 'bottom' | 'center';
  z: number;
  fallbackColor: string;
  rot?: number;    // graus
  flip?: boolean;  // espelho horizontal
}

export const SCENE_LAYERS: SceneLayer[] = [
  { slot: 'window',      cx: 0.71,  by: 0.34,  w: 0.16,  anchor: 'center', z: 10, fallbackColor: '#1e3a5f' },
  { slot: 'desk',        cx: 0.33,  by: 0.60,  w: 0.27,  anchor: 'bottom', z: 30, fallbackColor: '#5c3317' },
  { slot: 'monitor',     cx: 0.31,  by: 0.455, w: 0.135, anchor: 'bottom', z: 40, fallbackColor: '#0d7a5f' },
  { slot: 'keyboard',    cx: 0.34,  by: 0.515, w: 0.155, anchor: 'bottom', z: 45, fallbackColor: '#3a3a4a' },
  { slot: 'peripherals', cx: 0.44,  by: 0.52,  w: 0.095, anchor: 'bottom', z: 46, fallbackColor: '#4a2060' },
  { slot: 'chair',       cx: 0.48,  by: 0.69,  w: 0.22,  anchor: 'bottom', z: 50, fallbackColor: '#2c2c2c' },
  { slot: 'environment', cx: 0.60,  by: 0.71,  w: 0.21,  anchor: 'bottom', z: 60, fallbackColor: '#1e3a5f' },
];

// Camadas fixas (não são slots). Sala = imagem cheia (contain). Personagem ancora
// pela base, z entre a cadeira (50, atrás) e o ambiente (60).
export const BASE_ROOM_LAYER = { z: 0 };
export const CHARACTER_LAYER = { cx: 0.475, by: 0.635, w: 0.185, anchor: 'bottom' as const, z: 55, rot: 0, flip: false };

// Área de vidro por janela (fração do container) — o céu/clima é renderizado aqui (z = 5).
export interface GlassRect { x: number; y: number; w: number; h: number; borderRadiusRatio: number }

export const GLASS_RECTS: Record<string, GlassRect> = {
  window_round:     { x: 0.655, y: 0.30, w: 0.11, h: 0.10, borderRadiusRatio: 0.5 },
  window_panoramic: { x: 0.64,  y: 0.30, w: 0.14, h: 0.10, borderRadiusRatio: 0.1 },
  window_neon:      { x: 0.65,  y: 0.30, w: 0.12, h: 0.10, borderRadiusRatio: 0.25 },
};

export function getLayerForSlot(slot: Slot): SceneLayer | undefined {
  return SCENE_LAYERS.find(l => l.slot === slot);
}
