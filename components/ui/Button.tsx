import { TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { PixelText } from './PixelText';
import { theme } from '@/lib/ui/theme';

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'gold';
}

const variants = {
  primary:   { backgroundColor: theme.green, textColor: theme.greenInk, borderColor: theme.green, shadow: 'rgba(0,255,136,0.18)' },
  secondary: { backgroundColor: 'transparent', textColor: theme.muted, borderColor: theme.line, shadow: null },
  gold:      { backgroundColor: theme.gold, textColor: theme.bg, borderColor: theme.gold, shadow: 'rgba(255,215,0,0.18)' },
} as const;

export function Button({ label, variant = 'primary', style, disabled, ...props }: ButtonProps) {
  const v = variants[variant];
  return (
    <TouchableOpacity
      style={[
        {
          backgroundColor: v.backgroundColor,
          paddingHorizontal: 24,
          paddingVertical: 16,
          borderWidth: 1,
          borderColor: v.borderColor,
          borderRadius: 0,
          opacity: disabled ? 0.5 : 1,
          ...(v.shadow ? { boxShadow: `4px 4px 0px ${v.shadow}` } : {}),
        },
        style as any,
      ]}
      disabled={disabled}
      activeOpacity={0.7}
      {...props}
    >
      <PixelText size="xs" style={{ color: v.textColor, textAlign: 'center' }}>
        {label}
      </PixelText>
    </TouchableOpacity>
  );
}
