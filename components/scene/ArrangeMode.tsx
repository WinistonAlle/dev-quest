import { useRef } from 'react';
import { PanResponder, Pressable, View } from 'react-native';
import { MonoText } from '@/components/ui/MonoText';
import { clampDelta, zoneFor } from '@/lib/game/sceneZones';
import { deltaFor, type UserLayout } from '@/lib/game/userLayout';
import { getLayerForSlot } from '@/lib/game/sceneLayout';
import { theme } from '@/lib/ui/theme';
import type { Slot } from '@/lib/game/types';

// Camada de arraste sobreposta à cena. Cada slot ajustável ganha uma alça no
// ponto onde o item está; arrastar a alça atualiza o deslocamento daquele slot.
//
// PanResponder é do core do React Native: o projeto não tem gesture-handler nem
// reanimated, e trazer dependência para arrastar seis alças não se paga.

const ARRANGEABLE: Slot[] = ['monitor', 'keyboard', 'peripherals', 'chair', 'environment', 'window'];

interface ArrangeModeProps {
  dim: number;
  layout: UserLayout;
  equippedMap: Map<Slot, string>;
  onChange: (slot: Slot, dx: number, dy: number) => void;
  onCancel: () => void;
  onReset: () => void;
}

function Handle({ slot, dim, layout, onChange }: { slot: Slot; dim: number; layout: UserLayout; onChange: ArrangeModeProps['onChange'] }) {
  const base = getLayerForSlot(slot);
  const start = useRef({ dx: 0, dy: 0 });
  // o PanResponder é criado uma vez; ler o layout atual por ref evita recriá-lo
  const layoutRef = useRef(layout);
  layoutRef.current = layout;

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        start.current = deltaFor(layoutRef.current, slot);
      },
      onPanResponderMove: (_e, g) => {
        if (!base) return;
        // pixels → fração: é o que torna o arrasto independente do tamanho da cena
        const raw = {
          dx: start.current.dx + g.dx / dim,
          dy: start.current.dy + g.dy / dim,
        };
        const clamped = clampDelta(slot, { x: base.cx, y: base.by }, raw);
        onChange(slot, clamped.dx, clamped.dy);
      },
    }),
  ).current;

  if (!base) return null;
  const d = deltaFor(layout, slot);
  const size = dim * 0.09;

  return (
    <View
      {...pan.panHandlers}
      style={{
        position: 'absolute',
        left: (base.cx + d.dx) * dim - size / 2,
        top: (base.by + d.dy) * dim - size / 2,
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: 1,
        borderColor: theme.green,
        backgroundColor: theme.greenSoft,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 900,
      }}
    >
      <MonoText size="xs" tone="green" style={{ fontSize: 9 }}>✥</MonoText>
    </View>
  );
}

export function ArrangeMode({ dim, layout, equippedMap, onChange, onCancel, onReset }: ArrangeModeProps) {
  const slots = ARRANGEABLE.filter(s => equippedMap.has(s));

  return (
    <View style={{ position: 'absolute', left: 0, top: 0, width: dim, height: dim, zIndex: 800 }}>
      {slots.map(slot => {
        const zone = zoneFor(slot);
        return zone ? (
          <View
            key={`zone-${slot}`}
            pointerEvents="none"
            style={{
              position: 'absolute',
              left: zone.x0 * dim,
              top: zone.y0 * dim,
              width: (zone.x1 - zone.x0) * dim,
              height: (zone.y1 - zone.y0) * dim,
              borderWidth: 1,
              borderColor: theme.greenLine,
              backgroundColor: 'rgba(0,255,136,0.04)',
              zIndex: 850,
            }}
          />
        ) : null;
      })}

      {slots.map(slot => (
        <Handle key={slot} slot={slot} dim={dim} layout={layout} onChange={onChange} />
      ))}

      {/* Sair sem salvar e voltar ao padrão do projeto. O botão de SALVAR mora
          na barra do palco, junto do rótulo do modo. */}
      <View style={{ position: 'absolute', left: 8, bottom: 8, flexDirection: 'row', gap: 14, zIndex: 950 }}>
        <Pressable onPress={onCancel} hitSlop={8}>
          {({ pressed }) => <MonoText size="xs" tone={pressed ? 'ink' : 'muted'}>cancelar</MonoText>}
        </Pressable>
        <Pressable onPress={onReset} hitSlop={8}>
          {({ pressed }) => <MonoText size="xs" tone={pressed ? 'ink' : 'muted'}>restaurar padrão</MonoText>}
        </Pressable>
      </View>
    </View>
  );
}
