import type { ReactNode } from 'react';
import { View, Modal, Pressable } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import { MonoText } from '@/components/ui/MonoText';
import { useLayout } from '@/lib/ui/layout';
import { theme } from '@/lib/ui/theme';

// Casca dos modais de criação.
//
// Antes eram folhas coladas na base ocupando a largura toda — num monitor isso
// vira uma faixa de 1440px no rodapé. Aqui a folha continua subindo de baixo no
// celular, mas no desktop vira um diálogo centralizado com largura de leitura.

interface SheetProps {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Sheet({ visible, title, onClose, children }: SheetProps) {
  const { isTablet } = useLayout();

  return (
    <Modal visible={visible} transparent animationType={isTablet ? 'fade' : 'slide'} onRequestClose={onClose}>
      <View
        style={{
          flex: 1,
          justifyContent: isTablet ? 'center' : 'flex-end',
          alignItems: 'center',
          backgroundColor: 'rgba(3,5,12,0.78)',
          padding: isTablet ? 24 : 0,
        }}
      >
        {/* clicar fora fecha */}
        <Pressable
          onPress={onClose}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        />

        <View
          style={{
            width: '100%',
            maxWidth: isTablet ? 480 : undefined,
            backgroundColor: theme.bg,
            borderWidth: 1,
            borderColor: theme.line,
            borderRadius: isTablet ? 12 : 0,
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
            padding: 24,
            gap: 18,
          }}
        >
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <PixelText size="sm" style={{ color: theme.ink }}>{title}</PixelText>
            <Pressable onPress={onClose} hitSlop={10}>
              {({ pressed }) => <MonoText size="md" tone={pressed ? 'red' : 'faint'}>✕</MonoText>}
            </Pressable>
          </View>

          {children}
        </View>
      </View>
    </Modal>
  );
}

/** Grupo de opções mutuamente exclusivas (frequência, dificuldade). */
export function OptionRow<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { key: T; label: string; color?: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <View style={{ gap: 10 }}>
      <MonoText size="xs" tone="muted" style={{ letterSpacing: 1.2 }}>{label}</MonoText>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {options.map(o => {
          const active = value === o.key;
          const accent = o.color ?? theme.gold;
          return (
            <Pressable
              key={o.key}
              onPress={() => onChange(o.key)}
              style={{
                flex: 1,
                paddingVertical: 12,
                borderWidth: 1,
                borderRadius: 8,
                borderColor: active ? accent : theme.line,
                backgroundColor: active ? theme.chip : 'transparent',
                alignItems: 'center',
              }}
            >
              <MonoText size="xs" style={{ color: active ? accent : theme.muted }}>{o.label}</MonoText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export const sheetInput = {
  backgroundColor: theme.field,
  borderWidth: 1,
  borderColor: theme.line,
  borderRadius: 8,
  paddingHorizontal: 16,
  paddingVertical: 14,
  color: theme.ink,
  fontFamily: theme.mono,
  fontSize: 14,
} as const;
