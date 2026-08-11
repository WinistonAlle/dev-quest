import { useEffect, useRef } from 'react';
import { View, Animated } from 'react-native';
import { MonoText } from '@/components/ui/MonoText';
import { theme } from '@/lib/ui/theme';
import type { RewardResult } from '@/lib/game/types';

interface RewardToastProps {
  reward: RewardResult | null;
  onDismiss: () => void;
}

export function RewardToast({ reward, onDismiss }: RewardToastProps) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!reward || reward.coins === 0) return;
    opacity.setValue(0);
    Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.delay(1500),
      Animated.timing(opacity, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]).start(() => onDismiss());
  }, [reward, opacity, onDismiss]);

  if (!reward || reward.coins === 0) return null;

  return (
    <Animated.View
      style={{
        position: 'absolute',
        top: 100,
        left: 0,
        right: 0,
        zIndex: 999,
        alignItems: 'center',
        opacity,
      }}
      pointerEvents="none"
    >
      <View
        style={{
          backgroundColor: theme.chip,
          borderWidth: 1,
          borderColor: theme.gold,
          borderRadius: 10,
          paddingHorizontal: 20,
          paddingVertical: 12,
          gap: 4,
        }}
      >
        <MonoText size="md" tone="gold" style={{ textAlign: 'center' }}>
          +{reward.coins} moedas · +{reward.xp} XP
        </MonoText>
        {reward.streakBonus && (
          <MonoText size="xs" tone="red" style={{ textAlign: 'center' }}>
            bônus de streak!
          </MonoText>
        )}
      </View>
    </Animated.View>
  );
}
