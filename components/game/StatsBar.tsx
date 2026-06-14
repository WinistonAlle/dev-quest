import { View } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import { ProgressBar } from '@/components/ui/ProgressBar';

interface StatsBarProps {
  level: number;
  xpCurrent: number;
  xpRequired: number;
  coins: number;
  streak: number;
}

export function StatsBar({ level, xpCurrent, xpRequired, coins, streak }: StatsBarProps) {
  return (
    <View style={{ backgroundColor: '#10162e', borderBottomWidth: 2, borderColor: '#232742', padding: 12, gap: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={{ backgroundColor: '#232742', borderWidth: 2, borderColor: '#ffd700', paddingHorizontal: 8, paddingVertical: 4 }}>
            <PixelText size="xs" style={{ color: '#ffd700' }}>LVL {level}</PixelText>
          </View>
          <PixelText size="xs" style={{ color: '#ffd700' }}>$ {coins}</PixelText>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <PixelText size="xs" style={{ color: streak > 0 ? '#e94560' : '#666666' }}>* {streak}</PixelText>
          <PixelText size="xs" style={{ color: '#666666' }}>DIAS</PixelText>
        </View>
      </View>
      <ProgressBar
        current={xpCurrent}
        max={xpRequired}
        label={`XP: ${xpCurrent}/${xpRequired}`}
        color="#00ff88"
      />
    </View>
  );
}
