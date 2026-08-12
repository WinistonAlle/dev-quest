import { View } from 'react-native';
import { MonoText } from '@/components/ui/MonoText';
import { PixelText } from '@/components/ui/PixelText';
import { theme } from '@/lib/ui/theme';

interface StepHeaderProps {
  step: number;
  total: number;
  prompt: string;
}

export function StepHeader({ step, total, prompt }: StepHeaderProps) {
  return (
    <View style={{ marginBottom: 32 }}>
      <MonoText size="xs" tone="green" style={{ marginBottom: 10 }}>
        $ habit.exe init --step {step}/{total}
      </MonoText>

      <View style={{ flexDirection: 'row', gap: 3, marginBottom: 18 }}>
        {Array.from({ length: total }, (_, i) => (
          <View
            key={i}
            style={{
              flex: 1,
              height: 3,
              backgroundColor: i < step ? theme.green : theme.line,
            }}
          />
        ))}
      </View>

      <PixelText size="md" style={{ color: theme.ink }}>{prompt}</PixelText>
    </View>
  );
}
