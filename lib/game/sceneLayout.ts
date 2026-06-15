import type { Slot } from './types';

// Frações do container quadrado da cena. Calibradas contra a cena master
// (assets/sprites/_reference/master-scene.png); ajustar conforme assets chegam.
export interface SceneLayer {
  slot: Slot;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  fallbackColor: string;
}

// Calibrado iterando contra os sprites reais (2026-06-15). z: chair (50) atrás
// do personagem (55) — a cadeira é vista de costas e "abraça" o dev sentado.
export const SCENE_LAYERS: SceneLayer[] = [
  { slot: 'window',      x: 0.60, y: 0.11, w: 0.25, h: 0.27, z: 10, fallbackColor: '#1e3a5f' },
  { slot: 'desk',        x: 0.07, y: 0.39, w: 0.58, h: 0.37, z: 30, fallbackColor: '#5c3317' },
  { slot: 'monitor',     x: 0.17, y: 0.31, w: 0.27, h: 0.27, z: 40, fallbackColor: '#0d7a5f' },
  { slot: 'keyboard',    x: 0.27, y: 0.53, w: 0.23, h: 0.12, z: 45, fallbackColor: '#3a3a4a' },
  { slot: 'peripherals', x: 0.46, y: 0.54, w: 0.14, h: 0.12, z: 46, fallbackColor: '#4a2060' },
  { slot: 'chair',       x: 0.33, y: 0.43, w: 0.28, h: 0.43, z: 50, fallbackColor: '#2c2c2c' },
  { slot: 'environment', x: 0.67, y: 0.58, w: 0.28, h: 0.38, z: 60, fallbackColor: '#1e3a5f' },
];

// Camadas fixas (não são slots)
export const BASE_ROOM_LAYER = { x: 0, y: 0, w: 1, h: 1, z: 0 };
export const CHARACTER_LAYER = { x: 0.36, y: 0.35, w: 0.23, h: 0.39, z: 55 };

// Área de vidro por janela (fração do container) — o céu é renderizado aqui (z = 5).
export interface GlassRect { x: number; y: number; w: number; h: number; borderRadiusRatio: number }

export const GLASS_RECTS: Record<string, GlassRect> = {
  window_round:     { x: 0.63, y: 0.15, w: 0.18, h: 0.18, borderRadiusRatio: 0.5 },
  window_panoramic: { x: 0.60, y: 0.11, w: 0.24, h: 0.22, borderRadiusRatio: 0.1 },
  window_neon:      { x: 0.61, y: 0.11, w: 0.22, h: 0.22, borderRadiusRatio: 0.25 },
};

export function getLayerForSlot(slot: Slot): SceneLayer | undefined {
  return SCENE_LAYERS.find(l => l.slot === slot);
}
