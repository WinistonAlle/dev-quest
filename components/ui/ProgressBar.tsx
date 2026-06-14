import { View } from 'react-native';
import { PixelText } from './PixelText';

interface ProgressBarProps {
  current: number;
  max: number;
  label?: string;
  color?: string;
}

export function ProgressBar({ current, max, label, color = '#ffd700' }: ProgressBarProps) {
  const pct = Math.min((current / max) * 100, 100);
  return (
    <View style={{ width: '100%' }}>
      {label && (
        <PixelText size="xs" style={{ marginBottom: 4 }}>
          {label}
        </PixelText>
      )}
      <View
        style={{
          height: 16,
          backgroundColor: '#10162e',
          borderWidth: 1,
          borderColor: '#e0e0e0',
          width: '100%',
        }}
      >
        <View style={{ width: `${pct}%`, backgroundColor: color, height: '100%' }} />
      </View>
    </View>
  );
}
