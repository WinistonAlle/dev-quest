import { useState } from 'react';
import { View, Modal, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import { Button } from '@/components/ui/Button';
import type { Difficulty } from '@/lib/game/types';

interface CreateHabitModalProps {
  visible: boolean;
  onClose: () => void;
  onCreate: (name: string, frequency: 'daily' | 'weekly', difficulty: Difficulty) => Promise<void>;
}

const DIFFICULTIES: { key: Difficulty; label: string; color: string }[] = [
  { key: 'easy',   label: 'FACIL',   color: '#00ff88' },
  { key: 'medium', label: 'MEDIO',   color: '#ffd700' },
  { key: 'hard',   label: 'DIFICIL', color: '#e94560' },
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
    <Modal visible={visible} transparent animationType="slide">
      <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.7)' }}>
        <View style={{ backgroundColor: '#0d0e16', borderTopWidth: 2, borderColor: '#232742', padding: 24, gap: 16 }}>
          <PixelText size="sm" style={{ color: '#ffd700', marginBottom: 8 }}>NOVO HABITO</PixelText>

          <TextInput
            placeholder="Nome do habito..."
            placeholderTextColor="#666"
            value={name}
            onChangeText={setName}
            style={{
              backgroundColor: '#10162e',
              borderWidth: 1,
              borderColor: '#e0e0e0',
              paddingHorizontal: 16,
              paddingVertical: 12,
              color: '#e0e0e0',
              fontFamily: 'PressStart2P_400Regular',
              fontSize: 10,
            }}
          />

          <View>
            <PixelText size="xs" style={{ color: '#888888', marginBottom: 8 }}>FREQUENCIA:</PixelText>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {(['daily', 'weekly'] as const).map(f => (
                <TouchableOpacity
                  key={f}
                  onPress={() => setFrequency(f)}
                  style={{
                    flex: 1,
                    padding: 10,
                    borderWidth: 2,
                    borderColor: frequency === f ? '#ffd700' : '#232742',
                    backgroundColor: frequency === f ? '#232742' : '#10162e',
                    alignItems: 'center',
                  }}
                >
                  <PixelText size="xs" style={{ color: frequency === f ? '#ffd700' : '#e0e0e0' }}>
                    {f === 'daily' ? 'DIARIO' : 'SEMANAL'}
                  </PixelText>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View>
            <PixelText size="xs" style={{ color: '#888888', marginBottom: 8 }}>DIFICULDADE:</PixelText>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {DIFFICULTIES.map(d => (
                <TouchableOpacity
                  key={d.key}
                  onPress={() => setDifficulty(d.key)}
                  style={{
                    flex: 1,
                    padding: 10,
                    borderWidth: 2,
                    borderColor: difficulty === d.key ? d.color : '#232742',
                    backgroundColor: difficulty === d.key ? '#232742' : '#10162e',
                    alignItems: 'center',
                  }}
                >
                  <PixelText size="xs" style={{ color: difficulty === d.key ? d.color : '#e0e0e0' }}>
                    {d.label}
                  </PixelText>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <Button label={loading ? 'CRIANDO...' : 'CRIAR'} onPress={handleCreate} disabled={loading || !name.trim()} variant="gold" />
          <Button label="CANCELAR" onPress={onClose} variant="secondary" />
        </View>
      </View>
    </Modal>
  );
}
