import { View } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';

interface AvatarPlaceholderProps {
  size?: 'sm' | 'md' | 'lg';
}

const sizes = { sm: 80, md: 160, lg: 240 };

export function AvatarPlaceholder({ size = 'md' }: AvatarPlaceholderProps) {
  const dim = sizes[size];
  return (
    <View
      style={{
        width: dim,
        height: dim,
        backgroundColor: '#16213e',
        borderWidth: 2,
        borderColor: '#0f3460',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      <PixelText size="xs" style={{ color: '#0f3460', textAlign: 'center', lineHeight: 16 }}>
        [DEV]{'\n'}[SETUP]
      </PixelText>
      <PixelText size="xs" style={{ color: '#333', textAlign: 'center' }}>
        PLAN 3
      </PixelText>
    </View>
  );
}
