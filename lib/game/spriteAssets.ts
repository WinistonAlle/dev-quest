import type { ImageSourcePropType } from 'react-native';

// Metro exige require() estático: registrar cada asset manualmente quando
// o PNG processado entrar em assets/sprites/{slot}/. Item sem entrada aqui
// cai no fallback (caixa colorida legada) no SceneRenderer.
const SPRITES: Record<string, ImageSourcePropType> = {
  chair_gamer: require('@/assets/sprites/chair/chair_gamer.png'),
};

// Assets base fixos (não são itens). null enquanto não gerados.
export const BASE_SPRITES: { room: ImageSourcePropType | null; character: ImageSourcePropType | null } = {
  room: null,
  character: null,
};

export function getSprite(assetKey: string): ImageSourcePropType | null {
  return SPRITES[assetKey] ?? null;
}
