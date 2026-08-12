import { View, Pressable } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import { MonoText } from '@/components/ui/MonoText';
import { theme } from '@/lib/ui/theme';
import type { QuestionOption } from '@/lib/onboarding/questions';

interface ChoiceListProps {
  options: QuestionOption[];
  selected: string[];
  onSelect: (key: string) => void;
}

export function ChoiceList({ options, selected, onSelect }: ChoiceListProps) {
  return (
    <View style={{ gap: 12 }}>
      {options.map(option => {
        const on = selected.includes(option.key);
        return (
          <Pressable
            key={option.key}
            onPress={() => onSelect(option.key)}
            style={{
              paddingHorizontal: 16,
              paddingVertical: 16,
              borderWidth: 1,
              borderColor: on ? theme.green : theme.line,
              backgroundColor: on ? theme.greenSoft : theme.glass,
            }}
          >
            <PixelText size="xs" style={{ color: on ? theme.green : theme.text }}>
              {on ? '> ' : '  '}{option.label}
            </PixelText>
            {option.hint ? (
              <MonoText size="xs" tone="muted" style={{ marginTop: 6 }}>
                {option.hint}
              </MonoText>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}
