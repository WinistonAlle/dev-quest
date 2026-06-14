import { useEffect, useRef } from 'react';
import { View, Animated } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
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
      <View style={{ backgroundColor: '#232742', borderWidth: 2, borderColor: '#ffd700', paddingHorizontal: 16, paddingVertical: 10, gap: 4 }}>
        <PixelText size="xs" style={{ color: '#ffd700', textAlign: 'center' }}>
          +{reward.coins} COINS  +{reward.xp} XP
        </PixelText>
        {reward.streakBonus && (
          <PixelText size="xs" style={{ color: '#e94560', textAlign: 'center' }}>
            STREAK BONUS!
          </PixelText>
        )}
      </View>
    </Animated.View>
  );
}
