import { useEffect, useState } from 'react';
import * as Location from 'expo-location';
import { getDayPhase, mapWeatherCode, type WeatherKind } from '@/lib/game/sky';
const TTL = 30 * 60 * 1000; let cache: { w: WeatherKind; at: number } | null = null; const subs = new Set<(w: WeatherKind) => void>();
async function load() {
  if (cache && Date.now() - cache.at < TTL) return cache.w; const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Low });
  // uma casa decimal (~11 km): basta para o clima e não entrega onde a pessoa mora
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${pos.coords.latitude.toFixed(1)}&longitude=${pos.coords.longitude.toFixed(1)}&current_weather=true`); const code = res.ok ? (await res.json())?.current_weather?.weathercode : undefined; if (typeof code !== 'number') throw new Error('clima indisponível');
  cache = { w: mapWeatherCode(code), at: Date.now() }; subs.forEach(f => f(cache!.w)); return cache.w;
}
/** Só pede a localização quando a pessoa aperta o botão, nunca ao abrir o app. */
export async function enableWeather(): Promise<WeatherKind | null> { try { const { status } = await Location.requestForegroundPermissionsAsync(); return status === 'granted' ? await load() : null; } catch { return null; } }
export function useSky() {
  const [weather, setW] = useState<WeatherKind>(cache?.w ?? 'clear'); const [phase, setP] = useState(() => getDayPhase(new Date().getHours()));
  useEffect(() => { subs.add(setW); const go = () => { setP(getDayPhase(new Date().getHours())); Location.getForegroundPermissionsAsync().then(p => { if (p.status === 'granted') return load(); }).catch(() => {}); }; go(); const id = setInterval(go, 5 * 60 * 1000); return () => { subs.delete(setW); clearInterval(id); }; }, []); return { weather, phase };
}
