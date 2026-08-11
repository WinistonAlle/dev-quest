import { Text, TextProps } from 'react-native';
import { theme } from '@/lib/ui/theme';

interface PixelTextProps extends TextProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

const sizes = { xs: 8, sm: 10, md: 12, lg: 16 };

export function PixelText({ size = 'sm', style, ...props }: PixelTextProps) {
  return (
    <Text
      style={[
        {
          fontFamily: 'PressStart2P_400Regular',
          fontSize: sizes[size],
          color: theme.text,
          lineHeight: sizes[size] * 1.8,
        },
        style,
      ]}
      {...props}
    />
  );
}
