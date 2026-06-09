import { TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { PixelText } from './PixelText';

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'gold';
}

const variants = {
  primary:   { backgroundColor: '#e94560', textColor: '#ffffff' },
  secondary: { backgroundColor: '#16213e', textColor: '#e0e0e0' },
  gold:      { backgroundColor: '#ffd700', textColor: '#1a1a2e' },
};

export function Button({ label, variant = 'primary', style, disabled, ...props }: ButtonProps) {
  const v = variants[variant];
  return (
    <TouchableOpacity
      style={[
        {
          backgroundColor: v.backgroundColor,
          paddingHorizontal: 24,
          paddingVertical: 16,
          borderWidth: 2,
          borderColor: '#e0e0e0',
          borderRadius: 0,
          opacity: disabled ? 0.5 : 1,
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
