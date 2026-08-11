import { useState } from 'react';
import { TextInput } from 'react-native';
import { MonoText } from '@/components/ui/MonoText';
import { Button } from '@/components/ui/Button';
import { Sheet, OptionRow, sheetInput } from '@/components/ui/Sheet';
import { theme } from '@/lib/ui/theme';
import type { Difficulty } from '@/lib/game/types';

interface CreateTodoModalProps {
  visible: boolean;
  onClose: () => void;
  onCreate: (name: string, difficulty: Difficulty) => Promise<void>;
}

const DIFFICULTIES: { key: Difficulty; label: string; color: string; coins: number }[] = [
  { key: 'easy', label: 'fácil', color: theme.green, coins: 15 },
  { key: 'medium', label: 'médio', color: theme.gold, coins: 35 },
  { key: 'hard', label: 'difícil', color: theme.red, coins: 70 },
];

export function CreateTodoModal({ visible, onClose, onCreate }: CreateTodoModalProps) {
  const [name, setName] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [loading, setLoading] = useState(false);

  const selected = DIFFICULTIES.find(d => d.key === difficulty)!;

  async function handleCreate() {
    if (!name.trim()) return;
    setLoading(true);
    await onCreate(name.trim(), difficulty);
    setLoading(false);
    setName('');
    setDifficulty('medium');
    onClose();
  }

  return (
    <Sheet visible={visible} title="NOVA TAREFA" onClose={onClose}>
      <TextInput
        placeholder="ex.: revisar PR do time"
        placeholderTextColor={theme.faint}
        value={name}
        onChangeText={setName}
        selectionColor={theme.green}
        style={sheetInput}
      />

      <OptionRow label="DIFICULDADE" options={DIFFICULTIES} value={difficulty} onChange={setDifficulty} />

      <MonoText size="xs" tone="gold" style={{ textAlign: 'center' }}>
        vale {selected.coins} moedas ao concluir
      </MonoText>

      <Button
        label={loading ? 'CRIANDO...' : 'CRIAR TAREFA'}
        onPress={handleCreate}
        disabled={loading || !name.trim()}
        variant="gold"
      />
    </Sheet>
  );
}
