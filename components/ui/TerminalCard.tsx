import type { ReactNode } from 'react';
import { View, Text } from 'react-native';
import { theme } from '@/lib/ui/theme';

interface TerminalCardProps {
  title: string;
  children: ReactNode;
}

// Janela de terminal (barra com 3 luzes + título mono) — moldura padrão do tema.
export function TerminalCard({ title, children }: TerminalCardProps) {
  return (
    <View style={{ borderWidth: 1, borderColor: theme.line, backgroundColor: theme.panel, borderRadius: 10, overflow: 'hidden' }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          paddingHorizontal: 14,
          paddingVertical: 10,
          backgroundColor: theme.raise,
          borderBottomWidth: 1,
          borderBottomColor: theme.lineSoft,
        }}
      >
        <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#ff5f57' }} />
        <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#febc2e' }} />
        <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#28c840' }} />
        <Text style={{ fontFamily: theme.mono, fontSize: 11, color: theme.faint, marginLeft: 8 }}>{title}</Text>
      </View>
      <View style={{ padding: 18 }}>{children}</View>
    </View>
  );
}
