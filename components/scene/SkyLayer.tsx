import { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DayPhase, WeatherKind, SKY_PALETTES } from '@/lib/game/sky';

interface SkyLayerProps {
  phase: DayPhase;
  weather: WeatherKind;
  width: number;
  height: number;
  borderRadius: number;
}

function RainDrops({ width, height, count }: { width: number; height: number; count: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(anim, { toValue: 1, duration: 700, easing: Easing.linear, useNativeDriver: true })
    );
    loop.start();
    return () => loop.stop();
  }, [anim]);
  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [-height, height] });
  return (
    <Animated.View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, transform: [{ translateY }] }}>
      {Array.from({ length: count }).map((_, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: ((i * 37) % Math.max(1, width - 2)),
            top: ((i * 53) % Math.max(1, height)) - height,
            width: 1.5,
            height: 10,
            backgroundColor: '#9be8ff',
            opacity: 0.7,
          }}
        />
      ))}
    </Animated.View>
  );
}

function SnowFlakes({ width, height, count }: { width: number; height: number; count: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(anim, { toValue: 1, duration: 3500, easing: Easing.linear, useNativeDriver: true })
    );
    loop.start();
    return () => loop.stop();
  }, [anim]);
  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [-height, height] });
  return (
    <Animated.View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, transform: [{ translateY }] }}>
      {Array.from({ length: count }).map((_, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: ((i * 41) % Math.max(1, width - 4)),
            top: ((i * 67) % Math.max(1, height)) - height,
            width: 3,
            height: 3,
            borderRadius: 1.5,
            backgroundColor: '#ffffff',
            opacity: 0.85,
          }}
        />
      ))}
    </Animated.View>
  );
}

function StormFlash() {
  const flash = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const seq = Animated.loop(
      Animated.sequence([
        Animated.delay(4000),
        Animated.timing(flash, { toValue: 0.7, duration: 80, useNativeDriver: true }),
        Animated.timing(flash, { toValue: 0, duration: 200, useNativeDriver: true }),
        Animated.delay(150),
        Animated.timing(flash, { toValue: 0.4, duration: 60, useNativeDriver: true }),
        Animated.timing(flash, { toValue: 0, duration: 300, useNativeDriver: true }),
      ])
    );
    seq.start();
    return () => seq.stop();
  }, [flash]);
  return (
    <Animated.View
      pointerEvents="none"
      style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#ffffff', opacity: flash }}
    />
  );
}

export function SkyLayer({ phase, weather, width, height, borderRadius }: SkyLayerProps) {
  const palette = SKY_PALETTES[phase];
  const dim = weather === 'clouds' || weather === 'rain' || weather === 'storm';
  return (
    <View style={{ position: 'absolute', width, height, borderRadius, overflow: 'hidden' }}>
      <LinearGradient colors={[palette.top, palette.bottom]} style={{ flex: 1 }} />
      {palette.showStars && weather === 'clear' && (
        <>
          <View style={{ position: 'absolute', top: height * 0.2, left: width * 0.25, width: 2, height: 2, borderRadius: 1, backgroundColor: '#e0e0e0' }} />
          <View style={{ position: 'absolute', top: height * 0.35, left: width * 0.6, width: 2, height: 2, borderRadius: 1, backgroundColor: '#e0e0e0' }} />
          <View style={{ position: 'absolute', top: height * 0.15, left: width * 0.75, width: 2, height: 2, borderRadius: 1, backgroundColor: '#e0e0e0' }} />
        </>
      )}
      <View
        style={{
          position: 'absolute',
          top: height * 0.18,
          left: width * 0.55,
          width: width * 0.2,
          height: width * 0.2,
          borderRadius: width * 0.1,
          backgroundColor: palette.celestial,
          opacity: dim ? 0.3 : 0.95,
        }}
      />
      {dim && <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#11182f', opacity: 0.45 }} />}
      {weather === 'clouds' && (
        <>
          <View style={{ position: 'absolute', top: height * 0.2, left: width * 0.1, width: width * 0.45, height: height * 0.18, borderRadius: height * 0.09, backgroundColor: '#aab4cf', opacity: 0.6 }} />
          <View style={{ position: 'absolute', top: height * 0.45, left: width * 0.45, width: width * 0.5, height: height * 0.16, borderRadius: height * 0.08, backgroundColor: '#8d97b5', opacity: 0.55 }} />
        </>
      )}
      {(weather === 'rain' || weather === 'storm') && <RainDrops width={width} height={height} count={14} />}
      {weather === 'snow' && <SnowFlakes width={width} height={height} count={12} />}
      {weather === 'storm' && <StormFlash />}
    </View>
  );
}
