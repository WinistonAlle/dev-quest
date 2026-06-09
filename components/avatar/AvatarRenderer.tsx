// Replace colored squares with real sprite images in Plan 4+
import { View } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import type { Slot } from '@/lib/game/types';

export interface AvatarRendererProps {
  equippedMap: Map<Slot, string>;
  size?: 'sm' | 'md' | 'lg';
}

const CANVAS_SIZES = { sm: 80, md: 160, lg: 240 } as const;

const SLOT_LAYERS: {
  slot: Slot;
  color: string;
  top: number;
  left: number;
  width: number;
  height: number;
}[] = [
  { slot: 'environment', color: '#1e3a5f', top: 0,    left: 0,    width: 1,    height: 1    },
  { slot: 'desk',        color: '#5c3317', top: 0.72, left: 0,    width: 1,    height: 0.28 },
  { slot: 'chair',       color: '#2c2c2c', top: 0.55, left: 0,    width: 0.3,  height: 0.45 },
  { slot: 'monitor',     color: '#0d7a5f', top: 0.05, left: 0.25, width: 0.5,  height: 0.35 },
  { slot: 'keyboard',    color: '#3a3a4a', top: 0.67, left: 0.2,  width: 0.45, height: 0.1  },
  { slot: 'peripherals', color: '#4a2060', top: 0.55, left: 0.75, width: 0.22, height: 0.2  },
  { slot: 'outfit',      color: '#1a6b9a', top: 0.42, left: 0.35, width: 0.3,  height: 0.3  },
  { slot: 'skin_tone',   color: '#e8b49a', top: 0.2,  left: 0.38, width: 0.24, height: 0.22 },
  { slot: 'hair',        color: '#3d1f0a', top: 0.15, left: 0.36, width: 0.28, height: 0.12 },
  { slot: 'accessory',   color: '#c0c020', top: 0.22, left: 0.37, width: 0.26, height: 0.08 },
];

export function AvatarRenderer({ equippedMap, size = 'md' }: AvatarRendererProps) {
  const dim = CANVAS_SIZES[size];
  const scale = dim / 160;

  return (
    <View
      style={{
        width: dim,
        height: dim,
        backgroundColor: '#16213e',
        borderWidth: 2,
        borderColor: '#0f3460',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {SLOT_LAYERS.map(({ slot, color, top, left, width, height }) => {
        const assetKey = equippedMap.get(slot);
        if (!assetKey) return null;
        return (
          <View
            key={slot}
            style={{
              position: 'absolute',
              top: top * dim,
              left: left * dim,
              width: width * dim,
              height: height * dim,
              backgroundColor: color,
              borderWidth: 1,
              borderColor: '#ffffff22',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <PixelText
              size="xs"
              style={{
                color: '#ffffff99',
                fontSize: Math.max(4, 6 * scale),
                textAlign: 'center',
                lineHeight: Math.max(6, 8 * scale),
              }}
            >
              {assetKey}
            </PixelText>
          </View>
        );
      })}
      {equippedMap.size === 0 && (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <PixelText size="xs" style={{ color: '#0f3460', textAlign: 'center', lineHeight: 16 }}>
            [DEV]{'\n'}[SETUP]
          </PixelText>
          <PixelText size="xs" style={{ color: '#333333', marginTop: 4 }}>IR A LOJA</PixelText>
        </View>
      )}
    </View>
  );
}
