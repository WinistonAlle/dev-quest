import type { ReactNode } from 'react';
import { View, ScrollView, type ViewStyle } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import { MonoText } from '@/components/ui/MonoText';
import { useLayout } from '@/lib/ui/layout';
import { theme } from '@/lib/ui/theme';

// Casca comum de todas as telas do app.
//
// Antes cada tela montava o próprio cabeçalho — seis variações, umas com fundo
// e borda, outras sem — e nenhuma limitava a largura, então no desktop tudo
// esticava de ponta a ponta com 16px de margem. Aqui isso vira um lugar só.
//
// O cabeçalho ocupa a largura toda (a borda inferior corta a tela inteira, que
// é o que dá o ar de aplicação), mas o CONTEÚDO dele e o do corpo ficam presos
// à mesma coluna centralizada.

interface ScreenProps {
  title: string;
  /** linha de contexto à direita do título (moedas, contagem, etc.) */
  meta?: ReactNode;
  /** ações abaixo do cabeçalho, ainda dentro da coluna (filtros, abas) */
  toolbar?: ReactNode;
  children: ReactNode;
  /** desliga o ScrollView quando a tela já rola por dentro (ex.: FlatList) */
  scroll?: boolean;
  contentStyle?: ViewStyle;
}

/** Prende o conteúdo à coluna centralizada. */
export function Column({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  const { maxWidth, gutter } = useLayout();
  return (
    <View style={[{ width: '100%', maxWidth, alignSelf: 'center', paddingHorizontal: gutter }, style]}>
      {children}
    </View>
  );
}

export function Screen({ title, meta, toolbar, children, scroll = true, contentStyle }: ScreenProps) {
  const { topInset, tabBarHeight } = useLayout();

  const body = <Column style={contentStyle}>{children}</Column>;

  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      <View
        style={{
          paddingTop: topInset,
          paddingBottom: 14,
          backgroundColor: theme.headerBg,
          borderBottomWidth: 1,
          borderBottomColor: theme.line,
        }}
      >
        <Column>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <PixelText size="sm" style={{ color: theme.ink }}>{title}</PixelText>
            {typeof meta === 'string' ? <MonoText size="sm" tone="gold">{meta}</MonoText> : meta}
          </View>
          {toolbar ? <View style={{ marginTop: 12 }}>{toolbar}</View> : null}
        </Column>
      </View>

      {scroll ? (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingTop: 20, paddingBottom: tabBarHeight + 32 }}>
          {body}
        </ScrollView>
      ) : (
        <View style={{ flex: 1, paddingTop: 20 }}>{body}</View>
      )}
    </View>
  );
}

/** Título de bloco dentro de uma tela. */
export function SectionTitle({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  return (
    <View style={[{ marginBottom: 12 }, style]}>
      <MonoText size="xs" tone="muted" style={{ letterSpacing: 1.5, textTransform: 'uppercase' }}>
        {children}
      </MonoText>
    </View>
  );
}

/** Estado vazio padrão — antes cada tela inventava o seu. */
export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <View style={{ alignItems: 'center', paddingVertical: 48, gap: 8 }}>
      <MonoText size="sm" tone="faint">{title}</MonoText>
      {hint ? <MonoText size="xs" tone="faint" style={{ textAlign: 'center' }}>{hint}</MonoText> : null}
    </View>
  );
}
