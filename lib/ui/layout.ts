import { useWindowDimensions } from 'react-native';
/** Largo: quarto em tela cheia com painel à direita. Estreito: quarto em cima, painel embaixo. */
export function useLayout() {
  const { width, height } = useWindowDimensions(); const wide = width >= 960 && height >= 520;
  const panel = wide ? Math.min(460, Math.round(width * 0.36)) : width; const stageH = wide ? height : Math.round(Math.max(250, Math.min(height * 0.43, 430)));
  return { width, height, wide, panel, stageH, tabs: wide ? 0 : 62 };
}
