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

  // superfícies e estados — antes eram hexes soltos espalhados pelas telas
  // (#10162e, #232742, #888888, #444444, #333355…). Um lugar só decide.
  headerBg: 'rgba(16,22,46,0.72)',
  card: '#10162e',
  cardHover: '#151d3a',
  chip: '#232742',
  chipLine: '#2c3255',
  /** texto/ícone sobre superfícies de destaque (verde, dourado) */
  onAccent: '#0d0e16',
  /** conteúdo desabilitado ou já concluído */
  done: '#5c6480',

  // --- Vidro -----------------------------------------------------------------
  // O app roda sobre o campo de pontos animado. Painel opaco em cima dele
  // transforma o fundo em "buraco entre os cards": some sob o conteúdo e só
  // aparece nas frestas, o que lê como sujeira em vez de profundidade.
  // Superfície translúcida resolve — o fundo continua visível ATRAVÉS do painel,
  // então ele vira camada de trás, não vizinho de briga.
  /** superfície padrão de painel */
  glass: 'rgba(16,22,46,0.62)',
  /** superfície de painel elevado (dentro de outro painel) */
  glassRaise: 'rgba(21,29,58,0.72)',
  /** borda de painel de vidro — mais viva que theme.line, que sumia no fundo */
  glassLine: 'rgba(86,101,156,0.34)',
  /** fio de luz no topo do painel: dá a leitura de superfície com espessura */
  glassHi: 'rgba(190,210,255,0.10)',

  // --- Acentos suaves (chips, wash de estado) --------------------------------
  greenSoft: 'rgba(0,255,136,0.11)',
  greenLine: 'rgba(0,255,136,0.38)',
  goldSoft: 'rgba(255,215,0,0.11)',
  goldLine: 'rgba(255,215,0,0.34)',
  redSoft: 'rgba(233,69,96,0.12)',
  redLine: 'rgba(233,69,96,0.36)',
  cyanSoft: 'rgba(0,229,255,0.10)',
  mono: Platform.select({
    web: 'JetBrainsMono_400Regular, "JetBrains Mono", monospace',
    default: 'JetBrainsMono_400Regular',
  }) as string,
};
