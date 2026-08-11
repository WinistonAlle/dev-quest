import { useWindowDimensions } from 'react-native';

// Sistema de layout responsivo. O projeto é web first (Expo Router + RN Web),
// mas as telas eram construídas como tela de celular: sem maxWidth, com
// paddingHorizontal fixo de 16 e a cena travada em 220px. Num monitor isso
// esticava de ponta a ponta.
//
// Um lugar só decide larguras, respiros e o tamanho da cena. As telas perguntam.

export const BREAKPOINTS = {
  /** acima disso deixa de ser layout de coluna única */
  tablet: 720,
  /** acima disso a home abre em duas colunas */
  desktop: 1024,
} as const;

export interface LayoutInfo {
  width: number;
  height: number;
  isTablet: boolean;
  isDesktop: boolean;
  /** respiro lateral do conteúdo */
  gutter: number;
  /** largura máxima da coluna de conteúdo */
  maxWidth: number;
  /** lado da cena isométrica, em px */
  sceneSize: number;
  /** colunas da grade da loja */
  shopColumns: number;
  /** espaço acima do primeiro conteúdo (dá ar no topo) */
  topInset: number;
  /** altura da barra de abas — o conteúdo rolável precisa reservar isso no fim,
   *  senão o último card fica embaixo dela */
  tabBarHeight: number;
}

export function useLayout(): LayoutInfo {
  const { width, height } = useWindowDimensions();
  const isTablet = width >= BREAKPOINTS.tablet;
  const isDesktop = width >= BREAKPOINTS.desktop;

  return {
    width,
    height,
    isTablet,
    isDesktop,
    gutter: isDesktop ? 32 : isTablet ? 24 : 16,
    // 1120 acomoda as duas colunas da home sem virar uma linha de texto larga
    // demais para ler; 640 mantém a coluna única confortável no tablet.
    maxWidth: isDesktop ? 1120 : isTablet ? 640 : 560,
    // a cena cresce com a tela, mas nunca passa dos 512px do sprite de origem —
    // acima disso o pixel art começa a borrar. No desktop ela é a protagonista
    // da home, então usa quase todo esse teto.
    sceneSize: isDesktop ? 470 : isTablet ? 340 : Math.min(260, width - 64),
    shopColumns: width >= 1280 ? 4 : isDesktop ? 3 : isTablet ? 3 : 2,
    topInset: isDesktop ? 40 : 44,
    tabBarHeight: isDesktop ? 68 : 64,
  };
}
