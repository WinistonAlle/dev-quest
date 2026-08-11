import placements from '@/assets/sprites/placements.json';
import type { Slot } from './types';

// Posicionamento por ÂNCORA, não por caixa: cada item tem um centro-x (cx) e um
// y de ancoragem (by). Itens de chão/mesa ancoram pela BASE (ponto de contato);
// a janela ancora pelo CENTRO (fica na parede). A altura é derivada do aspecto
// real do sprite — assim nada estica nem flutua. Frações do container quadrado.
//
// Os NÚMEROS não moram mais aqui: vivem em assets/sprites/placements.json, que
// o editor visual escreve (tools/placement_server.py + public/_editor.html).
// Calibrar um item passou a ser arrastar e salvar, sem editar código.
//
// Cada slot tem um padrão, e cada ITEM pode sobrescrevê-lo. Isso existe porque
// itens do mesmo slot têm silhuetas diferentes: uma mesa standing não encosta no
// chão no mesmo ponto que uma mesa comum, e antes elas eram obrigadas a
// compartilhar a mesma posição — daí os sprites caírem no lugar errado.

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

/** Ajuste opcional de um item específico sobre o padrão do seu slot. */
export interface PlacementOverride {
  cx?: number;
  by?: number;
  w?: number;
  anchor?: 'bottom' | 'center';
  z?: number;
  rot?: number;
  flip?: boolean;
}

interface PlacementsFile {
  slots: Record<string, Omit<SceneLayer, 'slot'>>;
  items: Record<string, PlacementOverride>;
  character: { cx: number; by: number; w: number; anchor: 'bottom'; z: number; rot?: number; flip?: boolean };
  glass: Record<string, GlassRect>;
}

const data = placements as unknown as PlacementsFile;

/** Ordem de empilhamento estável: quem tem z menor desenha primeiro. */
export const SCENE_LAYERS: SceneLayer[] = Object.entries(data.slots)
  .map(([slot, v]) => ({ slot: slot as Slot, ...v }))
  .sort((a, b) => a.z - b.z);

export const BASE_ROOM_LAYER = { z: 0 };
export const CHARACTER_LAYER = { ...data.character, rot: data.character.rot ?? 0, flip: data.character.flip ?? false };

// Área de vidro por janela (fração do container) — o céu/clima é renderizado aqui (z = 5).
export interface GlassRect { x: number; y: number; w: number; h: number; borderRadiusRatio: number }

export const GLASS_RECTS: Record<string, GlassRect> = data.glass;

export function getLayerForSlot(slot: Slot): SceneLayer | undefined {
  return SCENE_LAYERS.find(l => l.slot === slot);
}

/**
 * Posição final de um item: o padrão do slot com o ajuste do item por cima.
 * Item sem ajuste registrado usa o padrão — continua funcionando sem calibrar.
 */
export function getPlacement(slot: Slot, assetKey?: string): SceneLayer | undefined {
  const base = getLayerForSlot(slot);
  if (!base) return undefined;
  const override = assetKey ? data.items[assetKey] : undefined;
  return override ? { ...base, ...override } : base;
}

/** Itens que já têm ajuste próprio — usado pelo editor para marcar o que falta. */
export function calibratedItems(): string[] {
  return Object.keys(data.items);
}

/**
 * O item tem ajuste manual em placements.json?
 *
 * Sprite co-registrado traz o próprio quadro e normalmente dispensa calibração.
 * Mas se alguém arrastou aquele item no editor visual, esse ajuste tem de valer
 * — senão o editor viraria enfeite para todo item migrado. Ter uma entrada em
 * `items` é a declaração explícita de "eu assumo a posição deste aqui".
 */
export function hasItemOverride(assetKey?: string): boolean {
  return !!assetKey && assetKey in data.items;
}
