import { Platform, type ViewStyle } from 'react-native';
// Terminal que virou jogo: navy profundo, verde é ação, dourado é recompensa.
export const theme = {
  bg: '#0d0f1c', panel: '#12152a', raise: '#1a1e39', field: '#0b0d1b', line: '#2c3259', lineSoft: '#20254a',
  ink: '#f3f1e7', text: '#d5d8ea', muted: '#9aa2c4', faint: '#7f88b3',
  green: '#00ff88', greenInk: '#04160d', gold: '#ffc93c', red: '#ff5470', cyan: '#4fdcff', pink: '#ff4fd8',
  mono: Platform.select({ web: 'JetBrainsMono_400Regular, "JetBrains Mono", monospace', default: 'JetBrainsMono_400Regular' }) as string,
  monoBold: Platform.select({ web: 'JetBrainsMono_700Bold, "JetBrains Mono", monospace', default: 'JetBrainsMono_700Bold' }) as string,
  pixel: Platform.select({ web: 'PressStart2P_400Regular, "Press Start 2P", monospace', default: 'PressStart2P_400Regular' }) as string,
};
export const DIFF_COLOR = { easy: theme.green, medium: theme.gold, hard: theme.red } as const;
/** Movimento "Energetic": curto e decidido. Uma curva, três durações. */
export const motion = { ease: 'cubic-bezier(0.05,0.7,0.1,1)', quick: 120, std: 240, slow: 520 };
export const transition = (props: string, ms = motion.std, delay = 0) => ({ transitionProperty: props, transitionDuration: `${ms}ms`, transitionTimingFunction: motion.ease, transitionDelay: `${delay}ms` }) as ViewStyle;
/** Canto em degraus, como sprite de 8 bits: a assinatura visual de tudo que é painel ou botão. */
export const notch = (s: number) => (Platform.OS === 'web'
  ? { clipPath: `polygon(${2 * s}px 0,calc(100% - ${2 * s}px) 0,calc(100% - ${2 * s}px) ${s}px,calc(100% - ${s}px) ${s}px,calc(100% - ${s}px) ${2 * s}px,100% ${2 * s}px,100% calc(100% - ${2 * s}px),calc(100% - ${s}px) calc(100% - ${2 * s}px),calc(100% - ${s}px) calc(100% - ${s}px),calc(100% - ${2 * s}px) calc(100% - ${s}px),calc(100% - ${2 * s}px) 100%,${2 * s}px 100%,${2 * s}px calc(100% - ${s}px),${s}px calc(100% - ${s}px),${s}px calc(100% - ${2 * s}px),0 calc(100% - ${2 * s}px),0 ${2 * s}px,${s}px ${2 * s}px,${s}px ${s}px,${2 * s}px ${s}px)` }
  : { borderRadius: s * 2 }) as ViewStyle;
