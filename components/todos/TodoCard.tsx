import { View, TouchableOpacity } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import type { Todo } from '@/lib/game/types';

const DIFFICULTY_COINS = { easy: 15, medium: 35, hard: 70 };
const DIFFICULTY_COLORS = { easy: '#00ff88', medium: '#ffd700', hard: '#e94560' };
const DIFFICULTY_LABELS = { easy: 'FACIL', medium: 'MEDIO', hard: 'DIFICIL' };

interface TodoCardProps {
  todo: Todo;
  onComplete: () => void;
  onDelete: () => void;
}

export function TodoCard({ todo, onComplete, onDelete }: TodoCardProps) {
  return (
    <View
      style={{
        backgroundColor: '#16213e',
        borderWidth: 2,
        borderColor: '#0f3460',
        padding: 12,
        marginBottom: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <TouchableOpacity
        onPress={onComplete}
        style={{
          width: 28,
          height: 28,
          borderWidth: 2,
          borderColor: '#e0e0e0',
          backgroundColor: 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <PixelText size="xs" style={{ color: '#0f3460' }}>v</PixelText>
      </TouchableOpacity>

      <View style={{ flex: 1 }}>
        <PixelText size="xs" style={{ color: '#e0e0e0', marginBottom: 4 }}>{todo.name}</PixelText>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <PixelText size="xs" style={{ color: DIFFICULTY_COLORS[todo.difficulty] }}>
            {DIFFICULTY_LABELS[todo.difficulty]}
          </PixelText>
          <PixelText size="xs" style={{ color: '#ffd700' }}>
            +{DIFFICULTY_COINS[todo.difficulty]}
          </PixelText>
        </View>
      </View>

      <TouchableOpacity onPress={onDelete} style={{ padding: 4 }}>
        <PixelText size="xs" style={{ color: '#e94560' }}>X</PixelText>
      </TouchableOpacity>
    </View>
  );
}
