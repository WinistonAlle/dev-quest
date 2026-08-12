import { Animated, Image, View } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import { SkyLayer } from '@/components/scene/SkyLayer';
import { AnimatedGroup } from '@/components/scene/AnimatedGroup';
import { useWeather } from '@/lib/hooks/useWeather';
import { getDayPhase } from '@/lib/game/sky';
import { useSceneClock } from '@/lib/game/animation/useSceneClock';
import { CLIPS } from '@/lib/game/animation/clips';
import { getSprite, BASE_SPRITES, type SpriteAsset } from '@/lib/game/spriteAssets';
import { theme } from '@/lib/ui/theme';
import { SCENE_LAYERS, CHARACTER_LAYER, GLASS_RECTS, getPlacement, getLayerForSlot, hasItemOverride } from '@/lib/game/sceneLayout';
import { deltaFor, withDelta, type UserLayout } from '@/lib/game/userLayout';
import { depthSort, type DepthItem } from '@/lib/game/depthSort';
import type { Slot } from '@/lib/game/types';

export interface SceneRendererProps {
  equippedMap: Map<Slot, string>;
  /** preset ou lado em px — numérico deixa a cena acompanhar a viewport */
  size?: 'sm' | 'md' | 'lg' | number;
  /** arranjo do usuário: deslocamento por slot. Ausente = padrão do projeto. */
  layout?: UserLayout;
}

const CANVAS_SIZES = { sm: 120, md: 220, lg: 320 } as const;

interface Anchored { cx: number; by: number; w: number; anchor: 'bottom' | 'center'; z: number; rot?: number; flip?: boolean }

// Calcula left/top/width/height de um sprite ancorado: largura pela fração,
// altura pelo aspecto REAL do PNG (sem esticar), posição pelo ponto de âncora.
// Rotação e espelho horizontal opcionais (giram em torno da âncora).
//
// O aspecto vem do registro em spriteAssets.ts, não de Image.resolveAssetSource:
// essa API é só do RN nativo e é undefined no react-native-web, onde quebrava a
// cena inteira ao montar qualquer sprite.
function placeSprite(a: Anchored, dim: number, sprite: SpriteAsset) {
  const aspect = sprite.w && sprite.h ? sprite.w / sprite.h : 1;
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

// Posição de um sprite CO-REGISTRADO: leitura direta do quadro gravado no PNG.
// Compare com placeSprite() acima — some a âncora, some a fração de largura
// calibrada à mão e some o cálculo de aspecto, porque nada disso precisa ser
// reconstruído: o pipeline preservou o retângulo original em vez de descartá-lo.
function frameSprite(frame: NonNullable<SpriteAsset['frame']>, dim: number, z: number) {
  return {
    position: 'absolute' as const,
    left: frame.x * dim,
    top: frame.y * dim,
    width: frame.w * dim,
    height: frame.h * dim,
    zIndex: z,
  };
}

// Brilho do LED derivado do relógio ÚNICO. Antes este componente abria o
// próprio Animated.loop — um segundo relógio rodando em paralelo, exatamente o
// que a §6.2 da spec de animação manda evitar.
function PulsingGlow({ style, color, progress }: { style: object; color: string; progress: Animated.Value }) {
  const opacity = progress.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.18, 0.4, 0.18],
  });
  return <Animated.View pointerEvents="none" style={[{ position: 'absolute', backgroundColor: color, opacity }, style]} />;
}

export function SceneRenderer({ equippedMap, size = 'md', layout = {} }: SceneRendererProps) {
  const dim = typeof size === 'number' ? size : CANVAS_SIZES[size];
  const { weather } = useWeather();
  const phase = getDayPhase(new Date().getHours());

  const clip = CLIPS.idle;
  const { progress } = useSceneClock(clip.duration);

  // Cadeira/personagem e ambiente são atores de chão: quem está mais embaixo na
  // tela fica na frente. O resto mantém o z declarado (ver lib/game/depthSort).
  const seatBy = 0.69 + deltaFor(layout, 'chair').dy;
  const envLayer = getLayerForSlot('environment');
  const envBy = (envLayer?.by ?? 0.71) + deltaFor(layout, 'environment').dy;
  const depths = depthSort([
    { key: 'seatGroup', by: seatBy, baseZ: 0, group: 'floor' },
    { key: 'environment', by: envBy, baseZ: 0, group: 'floor' },
  ] as DepthItem[]);
  const zOf = (key: string) => depths.find(d => d.key === key)?.z ?? 50;

  const windowKey = equippedMap.get('window');
  const glass = windowKey ? GLASS_RECTS[windowKey] : undefined;

  // O LED mora debaixo da mesa: sem mesa equipada não há LED.
  const deskKey = equippedMap.get('desk');
  const deskLayer = deskKey ? getPlacement('desk', deskKey) : undefined;
  const deskGlow = deskLayer && {
    width: deskLayer.w * dim * 0.62,
    left: (deskLayer.cx - deskLayer.w * 0.31) * dim,
    top: (deskLayer.by - 0.035) * dim,
  };

  return (
    <View
      // Sem moldura própria: quem enquadra é o SceneStage. Ter borda aqui
      // impedia o palco de encostar luz nas beiradas da cena.
      style={{
        width: dim,
        height: dim,
        backgroundColor: theme.panel,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {BASE_SPRITES.room && (
        <Image source={BASE_SPRITES.room.src} style={{ position: 'absolute', width: dim, height: dim }} resizeMode="contain" />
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

      {SCENE_LAYERS.map(slotLayer => {
        const assetKey = equippedMap.get(slotLayer.slot);
        if (!assetKey) return null;
        // a cadeira é desenhada dentro do seatGroup, junto do personagem
        if (slotLayer.slot === 'chair') return null;
        // o ajuste do item manda sobre o padrão do slot: itens do mesmo slot têm
        // silhuetas diferentes e não podem dividir a mesma âncora
        const layer = getPlacement(slotLayer.slot, assetKey) ?? slotLayer;
        const sprite = getSprite(assetKey);
        if (sprite) {
          // Sprite co-registrado traz o próprio quadro: posição e tamanho saem
          // dele por leitura direta, sem cx/by/w calibrados na mão e sem cálculo
          // de aspecto. Só o z (ordem de empilhamento) continua vindo do slot.
          //
          // Ajuste manual no editor vence o quadro: quem arrastou o item assumiu
          // a posição dele de propósito.
          const baseStyle = sprite.frame && !hasItemOverride(assetKey)
            ? frameSprite(sprite.frame, dim, layer.z)
            : placeSprite(layer, dim, sprite);
          // ambiente é ator de chão: o z sai da profundidade, não da constante
          const withZ = slotLayer.slot === 'environment'
            ? { ...baseStyle, zIndex: zOf('environment') }
            : baseStyle;
          const style = withDelta(withZ, deltaFor(layout, slotLayer.slot), dim);
          return <Image key={layer.slot} source={sprite.src} style={style} resizeMode="contain" />;
        }
        // fallback (item sem sprite): caixa quadrada ancorada, com o asset_key
        const w = layer.w * dim;
        const left = layer.cx * dim - w / 2;
        const top = layer.anchor === 'bottom' ? layer.by * dim - w : layer.by * dim - w / 2;
        const fallbackStyle = withDelta(
          { position: 'absolute' as const, left, top, width: w, height: w, zIndex: layer.z, backgroundColor: layer.fallbackColor, borderWidth: 1, borderColor: '#ffffff22', alignItems: 'center' as const, justifyContent: 'center' as const, overflow: 'hidden' as const },
          deltaFor(layout, slotLayer.slot),
          dim,
        );
        return (
          <View key={layer.slot} style={fallbackStyle}>
            <PixelText size="xs" style={{ color: '#ffffff99', fontSize: 6, textAlign: 'center', lineHeight: 8 }}>
              {assetKey}
            </PixelText>
          </View>
        );
      })}

      {/* Cadeira e personagem giram JUNTOS em torno do assento (§6.3): é o que
          faz o balanço custar zero geração de asset. */}
      <AnimatedGroup group="seatGroup" clip={clip} progress={progress} dim={dim} zIndex={zOf('seatGroup')}>
        {(() => {
          const chairKey = equippedMap.get('chair');
          if (!chairKey) return null;
          const chairLayer = getPlacement('chair', chairKey) ?? getLayerForSlot('chair');
          const sprite = getSprite(chairKey);
          if (!sprite || !chairLayer) return null;
          const style = withDelta(
            sprite.frame && !hasItemOverride(chairKey)
              ? frameSprite(sprite.frame, dim, 50)
              : placeSprite(chairLayer, dim, sprite),
            deltaFor(layout, 'chair'),
            dim,
          );
          return <Image source={sprite.src} style={style} resizeMode="contain" />;
        })()}

        {/* O personagem acompanha o deslocamento da CADEIRA: ele senta nela. */}
        {BASE_SPRITES.character && (
          <Image
            source={BASE_SPRITES.character.src}
            style={withDelta(
              BASE_SPRITES.character.frame
                ? frameSprite(BASE_SPRITES.character.frame, dim, 55)
                : placeSprite(CHARACTER_LAYER, dim, BASE_SPRITES.character),
              deltaFor(layout, 'chair'),
              dim,
            )}
            resizeMode="contain"
          />
        )}
      </AnimatedGroup>

      {/* Brilho ambiente sob a mesa (LED). Segue a MESA EQUIPADA — estava com
          posição fixa no código, então quando a mesa mudava de lugar (ou não
          havia mesa nenhuma) a barra ficava boiando sozinha no meio do quarto. */}
      {deskGlow && (
        <PulsingGlow
          color="#00e5ff"
          progress={progress}
          style={{
            left: deskGlow.left,
            top: deskGlow.top,
            width: deskGlow.width,
            height: dim * 0.02,
            borderRadius: dim * 0.01,
            zIndex: 31,
          }}
        />
      )}

      {equippedMap.size === 0 && (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <PixelText size="xs" style={{ color: theme.line, textAlign: 'center', lineHeight: 16 }}>
            [DEV]{'\n'}[SETUP]
          </PixelText>
          <PixelText size="xs" style={{ color: theme.faint, marginTop: 4 }}>IR A LOJA</PixelText>
        </View>
      )}
    </View>
  );
}
