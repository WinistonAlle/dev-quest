import type { ReactNode } from 'react';
import { Animated } from 'react-native';
import { toInterpolation } from '@/lib/game/animation/keyframes';
import { RIG, type Clip } from '@/lib/game/animation/clips';

interface AnimatedGroupProps {
  /** nome do grupo no RIG */
  group: string;
  clip: Clip;
  /** valor 0..1 vindo do useSceneClock */
  progress: Animated.Value;
  /** lado do container quadrado, em px */
  dim: number;
  zIndex: number;
  children: ReactNode;
}

// Envolve as peças de um grupo numa Animated.View do tamanho da cena, girando
// em torno do pivô do rig. Os filhos mantêm suas coordenadas absolutas — não há
// recálculo de posição, o que faz este componente ser puro empacotamento.

export function AnimatedGroup({ group, clip, progress, dim, zIndex, children }: AnimatedGroupProps) {
  const track = clip.tracks[group] ?? [];
  const [px, py] = RIG.pivots[RIG.groups[group].pivot];

  const rot = toInterpolation(track, 'rot', clip.duration);
  const tx = toInterpolation(track, 'tx', clip.duration);
  const ty = toInterpolation(track, 'ty', clip.duration);
  const scale = toInterpolation(track, 'scale', clip.duration);
  const opacity = toInterpolation(track, 'opacity', clip.duration);

  return (
    <Animated.View
      pointerEvents="box-none"
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: dim,
        height: dim,
        zIndex,
        transformOrigin: `${px * dim}px ${py * dim}px`,
        opacity: progress.interpolate({ inputRange: opacity.inputRange, outputRange: opacity.outputRange }),
        transform: [
          { rotate: progress.interpolate({ inputRange: rot.inputRange, outputRange: rot.outputRange.map(v => `${v}deg`) }) },
          { translateX: progress.interpolate({ inputRange: tx.inputRange, outputRange: tx.outputRange.map(v => v * dim) }) },
          { translateY: progress.interpolate({ inputRange: ty.inputRange, outputRange: ty.outputRange.map(v => v * dim) }) },
          { scale: progress.interpolate({ inputRange: scale.inputRange, outputRange: scale.outputRange }) },
        ],
      }}
    >
      {children}
    </Animated.View>
  );
}
