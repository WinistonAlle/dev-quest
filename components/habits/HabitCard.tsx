import { View, TouchableOpacity } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import type { Habit } from '@/lib/game/types';

const DIFFICULTY_COLORS = { easy: '#00ff88', medium: '#ffd700', hard: '#e94560' };
const DIFFICULTY_LABELS = { easy: 'FACIL', medium: 'MEDIO', hard: 'DIFICIL' };

interface HabitCardProps {
  habit: Habit;
  isCompletedToday: boolean;
  onComplete: () => void;
  onDelete: () => void;
}

export function HabitCard({ habit, isCompletedToday, onComplete, onDelete }: HabitCardProps) {
  return (
    <View
      style={{
        backgroundColor: '#16213e',
        borderWidth: 2,
        borderColor: isCompletedToday ? '#00ff88' : '#0f3460',
        padding: 12,
        marginBottom: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <TouchableOpacity
        onPress={onComplete}
        disabled={isCompletedToday}
        style={{
          width: 28,
          height: 28,
          borderWidth: 2,
          borderColor: isCompletedToday ? '#00ff88' : '#e0e0e0',
          backgroundColor: isCompletedToday ? '#00ff88' : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {isCompletedToday && (
          <PixelText size="xs" style={{ color: '#1a1a2e' }}>v</PixelText>
        )}
      </TouchableOpacity>

      <View style={{ flex: 1 }}>
        <PixelText size="xs" style={{ color: isCompletedToday ? '#888888' : '#e0e0e0', marginBottom: 4 }}>
          {habit.name}
        </PixelText>
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
          <PixelText size="xs" style={{ color: DIFFICULTY_COLORS[habit.difficulty] }}>
            {DIFFICULTY_LABELS[habit.difficulty]}
          </PixelText>
          <PixelText size="xs" style={{ color: '#ffd700' }}>
            {habit.current_streak}d
          </PixelText>
          <PixelText size="xs" style={{ color: '#666666' }}>
            {habit.frequency === 'daily' ? 'DIARIO' : 'SEMANAL'}
          </PixelText>
        </View>
      </View>

      <TouchableOpacity onPress={onDelete} style={{ padding: 4 }}>
        <PixelText size="xs" style={{ color: '#e94560' }}>X</PixelText>
      </TouchableOpacity>
    </View>
  );
}
