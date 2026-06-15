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

export const SCENE_LAYERS: SceneLayer[] = [
  { slot: 'window',      x: 0.58, y: 0.08, w: 0.28, h: 0.30, z: 10, fallbackColor: '#1e3a5f' },
  { slot: 'desk',        x: 0.06, y: 0.38, w: 0.56, h: 0.38, z: 30, fallbackColor: '#5c3317' },
  { slot: 'monitor',     x: 0.18, y: 0.18, w: 0.33, h: 0.33, z: 40, fallbackColor: '#0d7a5f' },
  { slot: 'keyboard',    x: 0.30, y: 0.50, w: 0.22, h: 0.12, z: 45, fallbackColor: '#3a3a4a' },
  { slot: 'peripherals', x: 0.44, y: 0.55, w: 0.14, h: 0.14, z: 46, fallbackColor: '#4a2060' },
  { slot: 'chair',       x: 0.26, y: 0.40, w: 0.32, h: 0.48, z: 55, fallbackColor: '#2c2c2c' },
  { slot: 'environment', x: 0.66, y: 0.52, w: 0.30, h: 0.42, z: 60, fallbackColor: '#1e3a5f' },
];

// Camadas fixas (não são slots)
export const BASE_ROOM_LAYER = { x: 0, y: 0, w: 1, h: 1, z: 0 };
export const CHARACTER_LAYER = { x: 0.30, y: 0.28, w: 0.26, h: 0.44, z: 50 };

// Área de vidro por janela (fração do container) — o céu é renderizado aqui (z = 5).
export interface GlassRect { x: number; y: number; w: number; h: number; borderRadiusRatio: number }

export const GLASS_RECTS: Record<string, GlassRect> = {
  window_round:     { x: 0.62, y: 0.11, w: 0.20, h: 0.22, borderRadiusRatio: 0.5 },
  window_panoramic: { x: 0.60, y: 0.11, w: 0.24, h: 0.22, borderRadiusRatio: 0.1 },
  window_neon:      { x: 0.61, y: 0.11, w: 0.22, h: 0.22, borderRadiusRatio: 0.25 },
};

export function getLayerForSlot(slot: Slot): SceneLayer | undefined {
  return SCENE_LAYERS.find(l => l.slot === slot);
}
