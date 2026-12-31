// O painel onde as telas vivem: coluna à direita no desktop, metade de baixo no celular.
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { theme } from '@/lib/ui/theme';
import { useLayout } from '@/lib/ui/layout';
import { Box } from '@/components/ui/kit';
export function PanelFrame({ children, top }: { children: ReactNode; top?: ReactNode }) {
  const { wide, panel, stageH, tabs } = useLayout();
  return <View role="main" style={wide ? { position: 'absolute', right: 20, top: 20, bottom: 20, width: panel } : { position: 'absolute', left: 0, right: 0, top: stageH - 12, bottom: tabs }}>
    {wide ? <Box n={5} style={{ flex: 1 }} inner={{ overflow: 'hidden' }}>{top}{children}</Box> : <View style={{ flex: 1, backgroundColor: theme.panel, borderTopWidth: 2, borderTopColor: theme.line }}>{top}{children}</View>}
  </View>;
}
export const Page = ({ children }: { children: ReactNode }) => { const { wide } = useLayout(); return <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: wide ? 24 : 18, paddingTop: 22, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">{children}</ScrollView>; };
