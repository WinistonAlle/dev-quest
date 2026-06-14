import { Platform } from 'react-native';

// Tema "./devquest" — mesma estética da landing (public/landing.html):
// terminal/hacker, navy profundo, verde neon como cor de ação, dourado para recompensa.
export const theme = {
  bg: '#0d0e16',
  panel: '#10162e',
  raise: '#151728',
  field: '#0a0c20',
  line: '#232742',
  lineSoft: '#1b1e33',
  ink: '#eceadf',
  text: '#e0e0e0',
  muted: '#8b93ad',
  faint: '#4d5470',
  green: '#00ff88',
  greenInk: '#07130d',
  gold: '#ffd700',
  red: '#e94560',
  cyan: '#00e5ff',
  mono: Platform.select({
    web: 'JetBrainsMono_400Regular, "JetBrains Mono", monospace',
    default: 'JetBrainsMono_400Regular',
  }) as string,
};
