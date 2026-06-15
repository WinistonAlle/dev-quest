import type { ImageSourcePropType } from 'react-native';

// Metro exige require() estático: registrar cada asset manualmente quando
// o PNG processado entrar em assets/sprites/{slot}/. Item sem entrada aqui
// cai no fallback (caixa colorida legada) no SceneRenderer.
const SPRITES: Record<string, ImageSourcePropType> = {
  // Lote 1 (default)
  chair_simple: require('@/assets/sprites/chair/chair_simple.png'),
  desk_basic: require('@/assets/sprites/desk/desk_basic.png'),
  monitor_crt: require('@/assets/sprites/monitor/monitor_crt.png'),
  keyboard_membrane: require('@/assets/sprites/keyboard/keyboard_membrane.png'),
  periph_simple_mouse: require('@/assets/sprites/peripherals/periph_simple_mouse.png'),
  env_messy: require('@/assets/sprites/environment/env_messy.png'),
  window_round: require('@/assets/sprites/window/window_round.png'),
  // PoC / Lote 2
  chair_gamer: require('@/assets/sprites/chair/chair_gamer.png'),
};

// Assets base fixos (não são itens).
export const BASE_SPRITES: { room: ImageSourcePropType | null; character: ImageSourcePropType | null } = {
  room: require('@/assets/sprites/base/base_room.png'),
  character: require('@/assets/sprites/base/base_character.png'),
};

export function getSprite(assetKey: string): ImageSourcePropType | null {
  return SPRITES[assetKey] ?? null;
}
