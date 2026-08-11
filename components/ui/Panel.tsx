import type { ReactNode } from 'react';
import { View, type ViewStyle } from 'react-native';
import { theme } from '@/lib/ui/theme';

// Superfície padrão do app: vidro sobre o campo de pontos animado.
//
// Antes cada tela montava `backgroundColor: theme.card` + `borderWidth: 1` +
// `borderColor: theme.line` na mão. Dois problemas: o fundo era opaco (o campo
// animado sumia sob o conteúdo e o app parecia recortado em cima dele) e a
// borda #232742 tinha contraste baixo demais para desenhar a silhueta do
// painel. Aqui isso vira um lugar só, translúcido, com um fio de luz no topo.
//
// O fio de luz é o detalhe que faz o painel ler como superfície com espessura
// em vez de retângulo pintado — é uma View de 1px no topo, dentro do raio.

export interface PanelProps {
  children: ReactNode;
  /** painel dentro de outro painel: um degrau mais claro */
  raised?: boolean;
  /** cor da borda, para estados (verde quando concluído, etc.) */
  accent?: string;
  /** desliga o fio de luz superior — usar em painéis muito pequenos (chips) */
  flat?: boolean;
  radius?: number;
  style?: ViewStyle;
}

export function Panel({ children, raised, accent, flat, radius = 12, style }: PanelProps) {
  return (
    <View
      style={[
        {
          backgroundColor: raised ? theme.glassRaise : theme.glass,
          borderWidth: 1,
          borderColor: accent ?? theme.glassLine,
          borderRadius: radius,
          overflow: 'hidden',
        },
        style,
      ]}
    >
      {!flat && (
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            top: 0,
            left: radius * 0.6,
            right: radius * 0.6,
            height: 1,
            backgroundColor: theme.glassHi,
          }}
        />
      )}
      {children}
    </View>
  );
}
