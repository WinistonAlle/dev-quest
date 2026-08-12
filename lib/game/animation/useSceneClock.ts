import { useEffect, useRef } from 'react';
import { Animated, Easing, Platform } from 'react-native';

// O ÚNICO relógio de animação do app.
//
// Devolve um Animated.Value que vai de 0 a 1 no período informado, em loop.
// Cada grupo animado deriva sua transformação disto com interpolate — assim o
// React não re-renderiza por quadro e o driver nativo pode assumir.
//
// Um segundo relógio em outra tela é como se cria travamento em máquina fraca:
// quem precisar de movimento novo usa ESTE valor, com outro interpolate.

function prefersReducedMotion(): boolean {
  if (Platform.OS !== 'web') return false;
  const mq = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  return !!mq?.matches;
}

export function useSceneClock(durationMs: number, enabled: boolean = true) {
  const progress = useRef(new Animated.Value(0)).current;
  const reduced = prefersReducedMotion();

  useEffect(() => {
    // Sem movimento: o valor fica parado em 0, que é o repouso de todo clipe.
    if (!enabled || reduced || durationMs <= 0) {
      progress.stopAnimation();
      progress.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: durationMs,
        easing: Easing.linear,   // a curva já vem nos keyframes
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [progress, durationMs, enabled, reduced]);

  return { progress, reduced };
}
