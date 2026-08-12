import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { MonoText } from '@/components/ui/MonoText';
import type { UserLayout } from '@/lib/game/userLayout';
import { SceneRenderer } from '@/components/scene/SceneRenderer';
import { getDayPhase, SKY_PALETTES, type DayPhase, type WeatherKind } from '@/lib/game/sky';
import { theme } from '@/lib/ui/theme';
import type { Slot } from '@/lib/game/types';

// Palco do diorama — a peça central da home.
//
// A cena é a alma do produto (é o que separa isto de mais um checklist), mas
// vinha renderizada como um quadrado de 420px com borda de 2px e uma legenda
// solta embaixo: mesmo peso visual de uma lista de texto. Aqui ela ganha
// encenação — luz ambiente, moldura e uma barra de contexto ancorada.
//
// A luz acompanha a FASE DO DIA da própria cena: de manhã dourada, à noite
// azul. É o detalhe que costura o palco ao que está dentro dele, em vez de ser
// um brilho decorativo escolhido a esmo.

const PHASE_LABEL: Record<DayPhase, string> = {
  morning: 'manhã',
  day: 'dia',
  sunset: 'entardecer',
  night: 'noite',
};

const WEATHER_LABEL: Record<WeatherKind, string> = {
  clear: 'céu limpo',
  clouds: 'nublado',
  rain: 'chuva',
  snow: 'neve',
  storm: 'tempestade',
};

/** Cantoneiras de HUD: a cena passa a ser algo OBSERVADO por um equipamento. */
function Corner({ x, y, color }: { x: 'left' | 'right'; y: 'top' | 'bottom'; color: string }) {
  const L = 14;
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        // por dentro da moldura: coladas na borda elas eram comidas pelo
        // overflow/raio do frame e só as de baixo apareciam
        [x]: 9,
        [y]: 9,
        width: L,
        height: L,
        [`border${y === 'top' ? 'Top' : 'Bottom'}Width`]: 2,
        [`border${x === 'left' ? 'Left' : 'Right'}Width`]: 2,
        borderColor: color,
        zIndex: 40,
      } as object}
    />
  );
}

export interface SceneStageProps {
  equippedMap: Map<Slot, string>;
  size: number;
  weather: WeatherKind;
  onPressShop: () => void;
  /** arranjo do usuário, repassado ao renderer */
  layout?: UserLayout;
  /** conteúdo sobreposto à cena (modo de arranjo) */
  overlay?: ReactNode;
  /** rótulo e ação do botão à direita da barra de contexto */
  actionLabel?: string;
  onPressAction?: () => void;
}

export function SceneStage({ equippedMap, size, weather, onPressShop, layout, overlay, actionLabel, onPressAction }: SceneStageProps) {
  const phase = getDayPhase(new Date().getHours());
  const light = SKY_PALETTES[phase].celestial;

  return (
    <View style={{ width: size, alignSelf: 'center' }}>
      {/* Luz ambiente. shadowRadius vira box-shadow no RN Web, então isto é um
          borrão de verdade — não um retângulo colorido fingindo brilho. */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: size * 0.1,
          right: size * 0.1,
          top: size * 0.16,
          bottom: size * 0.1,
          borderRadius: size * 0.5,
          backgroundColor: light,
          opacity: phase === 'night' ? 0.1 : 0.14,
          shadowColor: light,
          shadowOpacity: 0.55,
          shadowRadius: 60,
          shadowOffset: { width: 0, height: 12 },
        }}
      />

      <View
        style={{
          borderWidth: 1,
          borderColor: theme.glassLine,
          borderRadius: 14,
          overflow: 'hidden',
          backgroundColor: theme.panel,
        }}
      >
        <View style={{ position: 'relative' }}>
          <SceneRenderer equippedMap={equippedMap} size={size} layout={layout} />
          {overlay}

          <Corner x="left" y="top" color={theme.greenLine} />
          <Corner x="right" y="top" color={theme.greenLine} />
          <Corner x="left" y="bottom" color={theme.greenLine} />
          <Corner x="right" y="bottom" color={theme.greenLine} />
        </View>

        {/* Barra de contexto ancorada na moldura — antes era texto solto
            flutuando abaixo da cena, sem relação visual com ela. */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            paddingHorizontal: 14,
            paddingVertical: 11,
            borderTopWidth: 1,
            borderTopColor: theme.glassLine,
            backgroundColor: theme.glassRaise,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1 }}>
            <View
              style={{
                width: 7,
                height: 7,
                borderRadius: 4,
                backgroundColor: light,
              }}
            />
            <MonoText size="xs" tone="muted" numberOfLines={1}>
              {PHASE_LABEL[phase]} · {WEATHER_LABEL[weather]}
            </MonoText>
          </View>

          <Pressable onPress={onPressAction ?? onPressShop} hitSlop={8}>
            {({ pressed }) => (
              <MonoText size="xs" tone={pressed ? 'ink' : 'green'}>
                {actionLabel ?? 'evoluir setup →'}
              </MonoText>
            )}
          </Pressable>
        </View>
      </View>
    </View>
  );
}
