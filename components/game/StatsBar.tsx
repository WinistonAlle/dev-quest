import { View } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import { MonoText } from '@/components/ui/MonoText';
import { Panel } from '@/components/ui/Panel';
import { useLayout } from '@/lib/ui/layout';
import { theme } from '@/lib/ui/theme';

// HUD do jogo: nível, XP, moedas e streak.
//
// Era um card com os números soltos lado a lado e uma barra de XP contínua —
// lia como um widget de dashboard, não como o painel de estado de um jogo.
// Duas mudanças carregam o peso:
//
// 1. A barra de XP é SEGMENTADA. Progresso contínuo é linguagem de web app;
//    blocos discretos são linguagem de pixel art, que é a estética do produto.
//    E blocos dão o que a barra lisa não dá: dá pra bater o olho e contar
//    quanto falta.
// 2. Os números viram pares valor/rótulo alinhados numa fita, separados por
//    divisores — o olho varre a linha uma vez em vez de saltar entre ilhas.

function XpTrack({ current, max, segments }: { current: number; max: number; segments: number }) {
  const ratio = max > 0 ? Math.min(current / max, 1) : 0;
  const filled = Math.floor(ratio * segments);
  // A borda do progresso acende mais fraca: mostra que aquele bloco está em
  // andamento, em vez de fazer o preenchimento saltar de bloco em bloco.
  const partial = ratio * segments - filled;

  return (
    <View style={{ flexDirection: 'row', gap: 2, height: 10 }}>
      {Array.from({ length: segments }, (_, i) => (
        <View
          key={i}
          style={{
            flex: 1,
            borderRadius: 1,
            backgroundColor:
              i < filled ? theme.green : i === filled && partial > 0.15 ? theme.greenSoft : theme.field,
            borderWidth: i < filled ? 0 : 1,
            borderColor: theme.lineSoft,
          }}
        />
      ))}
    </View>
  );
}

function Divider() {
  return <View style={{ width: 1, alignSelf: 'stretch', backgroundColor: theme.glassLine }} />;
}

function Stat({ value, label, tone }: { value: string; label: string; tone: 'gold' | 'red' | 'muted' }) {
  return (
    <View style={{ gap: 3 }}>
      <MonoText size="md" tone={tone}>{value}</MonoText>
      <MonoText size="xs" tone="faint" style={{ letterSpacing: 1.2 }}>{label}</MonoText>
    </View>
  );
}

interface StatsBarProps {
  level: number;
  xpCurrent: number;
  xpRequired: number;
  coins: number;
  streak: number;
}

export function StatsBar({ level, xpCurrent, xpRequired, coins, streak }: StatsBarProps) {
  const { isTablet } = useLayout();

  // Em tela larga o XP fica na MESMA linha, encostado à direita. Empilhado, ele
  // esticava por toda a largura do painel: uma régua de mil pixels para mostrar
  // 10% de progresso, com um vazio enorme ao lado dos três números. Lado a lado,
  // a fita fica cheia de ponta a ponta e a barra volta a ter comprimento legível.
  const xp = (
    <View style={{ gap: 7, flex: isTablet ? 1 : undefined, maxWidth: isTablet ? 380 : undefined }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
        <MonoText size="xs" tone="muted" style={{ letterSpacing: 1.2 }}>XP</MonoText>
        <MonoText size="xs" tone="faint">{xpCurrent}/{xpRequired}</MonoText>
      </View>
      {/* menos blocos no celular: 24 numa tela de 390px viravam serrilha */}
      <XpTrack current={xpCurrent} max={xpRequired} segments={isTablet ? 20 : 12} />
    </View>
  );

  const stats = (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 18 }}>
      <View
        style={{
          backgroundColor: theme.goldSoft,
          borderWidth: 1,
          borderColor: theme.goldLine,
          borderRadius: 6,
          paddingHorizontal: 11,
          paddingVertical: 8,
        }}
      >
        <PixelText size="xs" style={{ color: theme.gold }}>LVL {level}</PixelText>
      </View>

      <Divider />
      <Stat value={`${coins}`} label="MOEDAS" tone="gold" />
      <Divider />
      <Stat value={`${streak}d`} label="STREAK" tone={streak > 0 ? 'red' : 'muted'} />
    </View>
  );

  return (
    <Panel>
      <View
        style={{
          paddingHorizontal: 18,
          paddingVertical: 15,
          gap: isTablet ? 32 : 14,
          flexDirection: isTablet ? 'row' : 'column',
          alignItems: isTablet ? 'center' : 'stretch',
          justifyContent: 'space-between',
        }}
      >
        {stats}
        {xp}
      </View>
    </Panel>
  );
}
