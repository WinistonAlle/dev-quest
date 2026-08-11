import { View } from 'react-native';
import { MonoText } from './MonoText';
import { theme } from '@/lib/ui/theme';

interface ProgressBarProps {
  current: number;
  max: number;
  label?: string;
  color?: string;
}

export function ProgressBar({ current, max, label, color = theme.gold }: ProgressBarProps) {
  const pct = max > 0 ? Math.min((current / max) * 100, 100) : 0;
  return (
    <View style={{ width: '100%', gap: 6 }}>
      {label && (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <MonoText size="xs" tone="muted">{label}</MonoText>
          <MonoText size="xs" tone="faint">{Math.round(pct)}%</MonoText>
        </View>
      )}
      <View
        style={{
          height: 8,
          backgroundColor: theme.field,
          borderWidth: 1,
          borderColor: theme.line,
          borderRadius: 4,
          width: '100%',
          overflow: 'hidden',
        }}
      >
        <View style={{ width: `${pct}%`, backgroundColor: color, height: '100%' }} />
      </View>
    </View>
  );
}
