import type { ImageSourcePropType } from 'react-native';

// GERADO POR tools/sync_sprites.py — NÃO EDITE À MÃO.
// Para adicionar um sprite: coloque o PNG em assets/sprites/{slot}/ e rode
//   python3 tools/sync_sprites.py
//
// As dimensões vêm junto de propósito: Image.resolveAssetSource não existe no
// react-native-web, e sem width/height o aspecto sairia errado (a cena chegou a
// quebrar por isso). Guardando aqui, web e nativo calculam igual.

export interface SpriteAsset {
  src: ImageSourcePropType;
  w: number;
  h: number;
  /**
   * Sprite CO-REGISTRADO: retângulo que ele ocupava no canvas de origem, em
   * frações. Com isto o item se posiciona sozinho (left = x*lado, top = y*lado,
   * width = w*lado) — sem cx/by/w calibrados na mão e sem cálculo de aspecto.
   * Sprite sem `frame` é legado e ainda depende de âncora em placements.json.
   */
  frame?: { x: number; y: number; w: number; h: number };
}

const SPRITES: Record<string, SpriteAsset> = {
  chair_gamer: { src: require('@/assets/sprites/chair/chair_gamer.png'), w: 279, h: 512, frame: { x: 0.37000, y: 0.28627, w: 0.22000, h: 0.40373 } },
  chair_simple: { src: require('@/assets/sprites/chair/chair_simple.png'), w: 315, h: 512, frame: { x: 0.37000, y: 0.33241, w: 0.22000, h: 0.35759 } },
  desk_basic: { src: require('@/assets/sprites/desk/desk_basic.png'), w: 495, h: 512, frame: { x: 0.14000, y: 0.26298, w: 0.35000, h: 0.36202 } },
  env_messy: { src: require('@/assets/sprites/environment/env_messy.png'), w: 615, h: 512, frame: { x: 0.49500, y: 0.53517, w: 0.21000, h: 0.17483 } },
  keyboard_membrane: { src: require('@/assets/sprites/keyboard/keyboard_membrane.png'), w: 723, h: 512, frame: { x: 0.25750, y: 0.39140, w: 0.13500, h: 0.09560 } },
  monitor_crt: { src: require('@/assets/sprites/monitor/monitor_crt.png'), w: 528, h: 512, frame: { x: 0.20250, y: 0.31579, w: 0.12500, h: 0.12121 } },
  periph_simple_mouse: { src: require('@/assets/sprites/peripherals/periph_simple_mouse.png'), w: 793, h: 512, frame: { x: 0.22700, y: 0.43280, w: 0.07000, h: 0.04520 } },
  window_round: { src: require('@/assets/sprites/window/window_round.png'), w: 398, h: 512, frame: { x: 0.63000, y: 0.23709, w: 0.16000, h: 0.20583 } },
};

// Assets base fixos (não são itens).
export const BASE_SPRITES: { room: SpriteAsset | null; character: SpriteAsset | null } = {
  room: { src: require('@/assets/sprites/base/base_room.png'), w: 479, h: 512 },
  character: { src: require('@/assets/sprites/base/base_character.png'), w: 332, h: 512, frame: { x: 0.38250, y: 0.34970, w: 0.18500, h: 0.28530 } },
};

export function getSprite(assetKey: string): SpriteAsset | null {
  return SPRITES[assetKey] ?? null;
}

/** Todas as chaves registradas — usado por testes e pelo editor de cena. */
export const SPRITE_KEYS: string[] = Object.keys(SPRITES);
