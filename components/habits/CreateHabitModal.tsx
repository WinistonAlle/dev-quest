import { useState } from 'react';
import { TextInput } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Sheet, OptionRow, sheetInput } from '@/components/ui/Sheet';
import { theme } from '@/lib/ui/theme';
import type { Difficulty } from '@/lib/game/types';

interface CreateHabitModalProps {
  visible: boolean;
  onClose: () => void;
  onCreate: (name: string, frequency: 'daily' | 'weekly', difficulty: Difficulty) => Promise<void>;
}

const DIFFICULTIES: { key: Difficulty; label: string; color: string }[] = [
  { key: 'easy', label: 'fácil', color: theme.green },
  { key: 'medium', label: 'médio', color: theme.gold },
  { key: 'hard', label: 'difícil', color: theme.red },
];

const FREQUENCIES = [
  { key: 'daily' as const, label: 'diário' },
  { key: 'weekly' as const, label: 'semanal' },
];

export function CreateHabitModal({ visible, onClose, onCreate }: CreateHabitModalProps) {
  const [name, setName] = useState('');
  const [frequency, setFrequency] = useState<'daily' | 'weekly'>('daily');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [loading, setLoading] = useState(false);

  async function handleCreate() {
    if (!name.trim()) return;
    setLoading(true);
    await onCreate(name.trim(), frequency, difficulty);
    setLoading(false);
    setName('');
    setFrequency('daily');
    setDifficulty('medium');
    onClose();
  }

  return (
    <Sheet visible={visible} title="NOVO HÁBITO" onClose={onClose}>
      <TextInput
        placeholder="ex.: commit diário"
        placeholderTextColor={theme.faint}
        value={name}
        onChangeText={setName}
        selectionColor={theme.green}
        style={sheetInput}
      />

      <OptionRow label="FREQUÊNCIA" options={FREQUENCIES} value={frequency} onChange={setFrequency} />
      <OptionRow label="DIFICULDADE" options={DIFFICULTIES} value={difficulty} onChange={setDifficulty} />

      <Button
        label={loading ? 'CRIANDO...' : 'CRIAR HÁBITO'}
        onPress={handleCreate}
        disabled={loading || !name.trim()}
        variant="gold"
      />
    </Sheet>
  );
}
