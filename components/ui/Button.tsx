import { useState } from 'react';
import { Pressable, PressableProps, Platform, ViewStyle } from 'react-native';
import { PixelText } from './PixelText';
import { theme } from '@/lib/ui/theme';

interface ButtonProps extends PressableProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'gold';
  style?: ViewStyle;
}

const variants = {
  primary:   { bg: theme.green, text: theme.greenInk, border: theme.green, glow: '0,255,136' },
  gold:      { bg: theme.gold, text: theme.bg, border: theme.gold, glow: '255,215,0' },
  secondary: { bg: 'transparent', text: theme.muted, border: theme.line, glow: '0,255,136' },
} as const;

const web = Platform.OS === 'web';

export function Button({ label, variant = 'primary', style, disabled, ...props }: ButtonProps) {
  const v = variants[variant];
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const ghost = variant === 'secondary';

  // primary/gold: shadow sólido deslocado + glow no hover, translate como na landing.
  // secondary: sem translate; ganha borda/texto verde + glow no hover.
  const tx = ghost ? 0 : pressed ? 1 : hovered ? -2 : 0;
  const offset = pressed ? 2 : hovered ? 7 : 4;

  const boxShadow = ghost
    ? hovered ? `0 0 22px rgba(${v.glow},0.14)` : 'none'
    : `${offset}px ${offset}px 0 rgba(${v.glow},${hovered ? 0.22 : 0.18})${hovered ? `, 0 0 34px rgba(${v.glow},0.28)` : ''}`;

  const borderColor = ghost && hovered ? theme.green : v.border;
  const textColor = ghost && hovered ? theme.green : v.text;

  return (
    <Pressable
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      disabled={disabled}
      style={[
        {
          backgroundColor: ghost && hovered ? 'rgba(0,255,136,0.05)' : v.bg,
          paddingHorizontal: 24,
          paddingVertical: 16,
          borderWidth: 1,
          borderColor,
          borderRadius: 0,
          opacity: disabled ? 0.5 : 1,
          alignItems: 'center',
          transform: [{ translateX: tx }, { translateY: tx }],
          ...(web ? ({ boxShadow, transitionProperty: 'transform, box-shadow, background-color, border-color', transitionDuration: '180ms' } as object) : {}),
        },
        style as ViewStyle,
      ]}
      {...props}
    >
      <PixelText size="xs" style={{ color: textColor, textAlign: 'center' }}>
        {label}
      </PixelText>
    </Pressable>
  );
}
