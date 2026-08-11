import { Text, type TextProps } from 'react-native';
import { theme } from '@/lib/ui/theme';

// Texto de leitura, em JetBrains Mono.
//
// PressStart2P (o PixelText) é uma fonte de 8px por célula: ótima para títulos,
// números e rótulos curtos, ilegível em nome de hábito, descrição e texto
// corrido — que era como estava sendo usada em todo o app. A cara de terminal
// se mantém porque JetBrains Mono também é monoespaçada, e ela já estava no
// projeto (é a fonte da landing e dos rótulos das telas de auth).

type Size = 'xs' | 'sm' | 'md' | 'lg';

const SIZES: Record<Size, { fontSize: number; lineHeight: number }> = {
  xs: { fontSize: 11, lineHeight: 16 },
  sm: { fontSize: 13, lineHeight: 20 },
  md: { fontSize: 15, lineHeight: 23 },
  lg: { fontSize: 18, lineHeight: 27 },
};

export interface MonoTextProps extends TextProps {
  size?: Size;
  tone?: 'ink' | 'muted' | 'faint' | 'green' | 'gold' | 'red';
}

const TONES = {
  ink: theme.ink,
  muted: theme.muted,
  faint: theme.faint,
  green: theme.green,
  gold: theme.gold,
  red: theme.red,
} as const;

export function MonoText({ size = 'sm', tone = 'ink', style, ...props }: MonoTextProps) {
  return (
    <Text
      style={[
        { fontFamily: theme.mono, color: TONES[tone], ...SIZES[size] },
        style,
      ]}
      {...props}
    />
  );
}
