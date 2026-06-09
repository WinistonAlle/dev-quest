import { useState } from 'react';
import { View, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';
import { onboardingStore } from '@/lib/onboarding/store';
import type { DevLevel } from '@/lib/game/types';

const LEVELS: { key: DevLevel; label: string; description: string }[] = [
  { key: 'junior',     label: 'JUNIOR',       description: 'Comecando a carreira' },
  { key: 'mid_senior', label: 'MID / SENIOR',  description: 'Querendo evoluir' },
  { key: 'freelancer', label: 'FREELANCER',    description: 'Por conta propria' },
  { key: 'student',    label: 'ESTUDANTE',     description: 'Aprendendo ainda' },
];

export default function LevelScreen() {
  const [selected, setSelected] = useState<DevLevel | null>(null);

  function handleNext() {
    if (!selected) return;
    onboardingStore.setDevLevel(selected);
    router.push('/(auth)/onboarding/preview');
  }

  return (
    <ScrollView
      style={{ flex: 1, paddingHorizontal: 24 }}
      contentContainerStyle={{ paddingVertical: 48 }}
    >
      <PixelText size="xs" style={{ color: '#888888', marginBottom: 8 }}>PASSO 2 DE 4</PixelText>
      <PixelText size="md" style={{ color: '#ffd700', marginBottom: 32 }}>
        COMO VOCE SE DESCREVE?
      </PixelText>

      <View style={{ gap: 12, marginBottom: 32 }}>
        {LEVELS.map(level => (
          <TouchableOpacity
            key={level.key}
            onPress={() => setSelected(level.key)}
            style={{
              paddingHorizontal: 16,
              paddingVertical: 16,
              borderWidth: 2,
              borderColor: selected === level.key ? '#ffd700' : '#e0e0e0',
              backgroundColor: selected === level.key ? '#0f3460' : '#16213e',
            }}
          >
            <PixelText size="xs" style={{ color: selected === level.key ? '#ffd700' : '#e0e0e0' }}>
              {selected === level.key ? '> ' : '  '}{level.label}
            </PixelText>
            <PixelText size="xs" style={{ color: '#666666', marginTop: 4 }}>
              {level.description}
            </PixelText>
          </TouchableOpacity>
        ))}
      </View>

      <Button
        label="PROXIMO >"
        onPress={handleNext}
        disabled={!selected}
        variant="gold"
      />
    </ScrollView>
  );
}
