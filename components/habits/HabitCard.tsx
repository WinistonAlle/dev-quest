import { View, Pressable } from 'react-native';
import { MonoText } from '@/components/ui/MonoText';
import { theme } from '@/lib/ui/theme';
import type { Habit } from '@/lib/game/types';

const DIFFICULTY_COLORS = { easy: theme.green, medium: theme.gold, hard: theme.red };
const DIFFICULTY_LABELS = { easy: 'fácil', medium: 'médio', hard: 'difícil' };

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
        backgroundColor: theme.card,
        borderWidth: 1,
        borderColor: isCompletedToday ? theme.green : theme.line,
        borderRadius: 8,
        paddingVertical: 14,
        paddingHorizontal: 16,
        marginBottom: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        opacity: isCompletedToday ? 0.72 : 1,
      }}
    >
      <Pressable
        onPress={onComplete}
        disabled={isCompletedToday}
        hitSlop={6}
        style={{
          width: 24,
          height: 24,
          borderRadius: 4,
          borderWidth: 2,
          borderColor: isCompletedToday ? theme.green : theme.faint,
          backgroundColor: isCompletedToday ? theme.green : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {isCompletedToday && (
          <MonoText size="xs" style={{ color: theme.onAccent, lineHeight: 14 }}>✓</MonoText>
        )}
      </Pressable>

      <View style={{ flex: 1, gap: 4 }}>
        <MonoText
          size="sm"
          tone={isCompletedToday ? 'faint' : 'ink'}
          style={isCompletedToday ? { textDecorationLine: 'line-through' } : undefined}
        >
          {habit.name}
        </MonoText>
        <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
          <MonoText size="xs" style={{ color: DIFFICULTY_COLORS[habit.difficulty] }}>
            {DIFFICULTY_LABELS[habit.difficulty]}
          </MonoText>
          <MonoText size="xs" tone="faint">·</MonoText>
          <MonoText size="xs" tone="faint">
            {habit.frequency === 'daily' ? 'diário' : 'semanal'}
          </MonoText>
          {habit.current_streak > 0 && (
            <>
              <MonoText size="xs" tone="faint">·</MonoText>
              <MonoText size="xs" tone="red">{habit.current_streak}d streak</MonoText>
            </>
          )}
        </View>
      </View>

      <Pressable onPress={onDelete} hitSlop={10} style={{ padding: 4 }}>
        {({ pressed }) => (
          <MonoText size="sm" tone={pressed ? 'red' : 'faint'}>✕</MonoText>
        )}
      </Pressable>
    </View>
  );
}
