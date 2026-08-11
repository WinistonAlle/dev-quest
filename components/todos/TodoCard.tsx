import { View, Pressable } from 'react-native';
import { MonoText } from '@/components/ui/MonoText';
import { theme } from '@/lib/ui/theme';
import type { Todo } from '@/lib/game/types';

const DIFFICULTY_COINS = { easy: 15, medium: 35, hard: 70 };
const DIFFICULTY_COLORS = { easy: theme.green, medium: theme.gold, hard: theme.red };
const DIFFICULTY_LABELS = { easy: 'fácil', medium: 'médio', hard: 'difícil' };

interface TodoCardProps {
  todo: Todo;
  onComplete: () => void;
  onDelete: () => void;
}

export function TodoCard({ todo, onComplete, onDelete }: TodoCardProps) {
  return (
    <View
      style={{
        backgroundColor: theme.card,
        borderWidth: 1,
        borderColor: theme.line,
        borderRadius: 8,
        paddingVertical: 14,
        paddingHorizontal: 16,
        marginBottom: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
      }}
    >
      <Pressable
        onPress={onComplete}
        hitSlop={6}
        style={{
          width: 24,
          height: 24,
          borderRadius: 4,
          borderWidth: 2,
          borderColor: theme.faint,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      />

      <View style={{ flex: 1, gap: 4 }}>
        <MonoText size="sm">{todo.name}</MonoText>
        <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
          <MonoText size="xs" style={{ color: DIFFICULTY_COLORS[todo.difficulty] }}>
            {DIFFICULTY_LABELS[todo.difficulty]}
          </MonoText>
          <MonoText size="xs" tone="faint">·</MonoText>
          <MonoText size="xs" tone="gold">+{DIFFICULTY_COINS[todo.difficulty]} moedas</MonoText>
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
