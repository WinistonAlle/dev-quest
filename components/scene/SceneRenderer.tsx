import { useEffect, useRef } from 'react';
import { Animated, Image, View } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import { SkyLayer } from '@/components/scene/SkyLayer';
import { useWeather } from '@/lib/hooks/useWeather';
import { getDayPhase } from '@/lib/game/sky';
import { getSprite, BASE_SPRITES } from '@/lib/game/spriteAssets';
import { SCENE_LAYERS, CHARACTER_LAYER, GLASS_RECTS } from '@/lib/game/sceneLayout';
import type { Slot } from '@/lib/game/types';

export interface SceneRendererProps {
  equippedMap: Map<Slot, string>;
  size?: 'sm' | 'md' | 'lg';
}

const CANVAS_SIZES = { sm: 120, md: 220, lg: 320 } as const;

function PulsingGlow({ style, color }: { style: object; color: string }) {
  const pulse = useRef(new Animated.Value(0.25)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 0.55, duration: 1600, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.25, duration: 1600, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);
  return <Animated.View pointerEvents="none" style={[{ position: 'absolute', backgroundColor: color, opacity: pulse }, style]} />;
}

export function SceneRenderer({ equippedMap, size = 'md' }: SceneRendererProps) {
  const dim = CANVAS_SIZES[size];
  const { weather } = useWeather();
  const phase = getDayPhase(new Date().getHours());

  const windowKey = equippedMap.get('window');
  const glass = windowKey ? GLASS_RECTS[windowKey] : undefined;

  return (
    <View
      style={{
        width: dim,
        height: dim,
        backgroundColor: '#10162e',
        borderWidth: 2,
        borderColor: '#232742',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {BASE_SPRITES.room && (
        <Image source={BASE_SPRITES.room} style={{ position: 'absolute', width: dim, height: dim }} resizeMode="contain" />
      )}

      {glass && (
        <View style={{ position: 'absolute', left: glass.x * dim, top: glass.y * dim }}>
          <SkyLayer
            phase={phase}
            weather={weather}
            width={glass.w * dim}
            height={glass.h * dim}
            borderRadius={glass.w * dim * glass.borderRadiusRatio}
          />
        </View>
      )}

      {SCENE_LAYERS.map(layer => {
        const assetKey = equippedMap.get(layer.slot);
        if (!assetKey) return null;
        const sprite = getSprite(assetKey);
        const box = {
          position: 'absolute' as const,
          left: layer.x * dim,
          top: layer.y * dim,
          width: layer.w * dim,
          height: layer.h * dim,
          zIndex: layer.z,
        };
        if (sprite) {
          return <Image key={layer.slot} source={sprite} style={box} resizeMode="contain" />;
        }
        return (
          <View
            key={layer.slot}
            style={{ ...box, backgroundColor: layer.fallbackColor, borderWidth: 1, borderColor: '#ffffff22', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
          >
            <PixelText size="xs" style={{ color: '#ffffff99', fontSize: 6, textAlign: 'center', lineHeight: 8 }}>
              {assetKey}
            </PixelText>
          </View>
        );
      })}

      {BASE_SPRITES.character && (
        <Image
          source={BASE_SPRITES.character}
          style={{
            position: 'absolute',
            left: CHARACTER_LAYER.x * dim,
            top: CHARACTER_LAYER.y * dim,
            width: CHARACTER_LAYER.w * dim,
            height: CHARACTER_LAYER.h * dim,
            zIndex: CHARACTER_LAYER.z,
          }}
          resizeMode="contain"
        />
      )}

      <PulsingGlow color="#00e5ff" style={{ left: dim * 0.08, top: dim * 0.74, width: dim * 0.5, height: dim * 0.04, borderRadius: dim * 0.02, zIndex: 70 }} />
      <PulsingGlow color="#ff2d78" style={{ left: dim * 0.06, top: dim * 0.1, width: dim * 0.12, height: dim * 0.1, borderRadius: dim * 0.05, zIndex: 70 }} />

      {equippedMap.size === 0 && (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <PixelText size="xs" style={{ color: '#232742', textAlign: 'center', lineHeight: 16 }}>
            [DEV]{'\n'}[SETUP]
          </PixelText>
          <PixelText size="xs" style={{ color: '#333333', marginTop: 4 }}>IR A LOJA</PixelText>
        </View>
      )}
    </View>
  );
}
