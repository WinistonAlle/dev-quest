import { useEffect, useRef } from 'react';
import { Animated, Image, View, type ImageSourcePropType } from 'react-native';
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

interface Anchored { cx: number; by: number; w: number; anchor: 'bottom' | 'center'; z: number; rot?: number; flip?: boolean }

// Calcula left/top/width/height de um sprite ancorado: largura pela fração,
// altura pelo aspecto REAL do PNG (sem esticar), posição pelo ponto de âncora.
// Rotação e espelho horizontal opcionais (giram em torno da âncora).
function placeSprite(a: Anchored, dim: number, sprite: ImageSourcePropType) {
  const src = Image.resolveAssetSource(sprite) as { width?: number; height?: number } | undefined;
  const aspect = src && src.width && src.height ? src.width / src.height : 1;
  const width = a.w * dim;
  const height = width / aspect;
  const left = a.cx * dim - width / 2;
  const top = a.anchor === 'bottom' ? a.by * dim - height : a.by * dim - height / 2;
  const transform = [{ rotate: `${a.rot ?? 0}deg` }, { scaleX: a.flip ? -1 : 1 }];
  return {
    position: 'absolute' as const, left, top, width, height, zIndex: a.z,
    transform, transformOrigin: a.anchor === 'bottom' ? 'center bottom' : 'center',
  };
}

function PulsingGlow({ style, color }: { style: object; color: string }) {
  const pulse = useRef(new Animated.Value(0.18)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 0.4, duration: 1800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.18, duration: 1800, useNativeDriver: true }),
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
        <View style={{ position: 'absolute', left: glass.x * dim, top: glass.y * dim, zIndex: 5 }}>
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
        if (sprite) {
          return <Image key={layer.slot} source={sprite} style={placeSprite(layer, dim, sprite)} resizeMode="contain" />;
        }
        // fallback (item sem sprite): caixa quadrada ancorada, com o asset_key
        const w = layer.w * dim;
        const left = layer.cx * dim - w / 2;
        const top = layer.anchor === 'bottom' ? layer.by * dim - w : layer.by * dim - w / 2;
        return (
          <View
            key={layer.slot}
            style={{ position: 'absolute', left, top, width: w, height: w, zIndex: layer.z, backgroundColor: layer.fallbackColor, borderWidth: 1, borderColor: '#ffffff22', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
          >
            <PixelText size="xs" style={{ color: '#ffffff99', fontSize: 6, textAlign: 'center', lineHeight: 8 }}>
              {assetKey}
            </PixelText>
          </View>
        );
      })}

      {BASE_SPRITES.character && (
        <Image source={BASE_SPRITES.character} style={placeSprite(CHARACTER_LAYER, dim, BASE_SPRITES.character)} resizeMode="contain" />
      )}

      {/* brilho ambiente sutil sob a mesa (LED) */}
      <PulsingGlow color="#00e5ff" style={{ left: dim * 0.16, top: dim * 0.60, width: dim * 0.22, height: dim * 0.025, borderRadius: dim * 0.0125, zIndex: 31 }} />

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
