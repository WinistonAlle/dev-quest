import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import * as Location from 'expo-location';
import { hourOf, mapWeatherCode, type WeatherKind } from '@/lib/game/sky';
interface Live { w: WeatherKind; rise?: number; set?: number }
const TTL = 30 * 60 * 1000; let cache: (Live & { at: number }) | null = null; const subs = new Set<(w: Live) => void>();
const local = (iso: unknown) => { const m = /T(\d\d):(\d\d)/.exec(String(iso)); return m ? +m[1] + +m[2] / 60 : undefined; };
async function load() {
  if (cache && Date.now() - cache.at < TTL) return cache.w; const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Low });
  // uma casa decimal (~11 km): basta para o clima e não entrega onde a pessoa mora
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${pos.coords.latitude.toFixed(1)}&longitude=${pos.coords.longitude.toFixed(1)}&current_weather=true&daily=sunrise,sunset&timezone=auto&forecast_days=1`); const j = res.ok ? await res.json() : null, code = j?.current_weather?.weathercode; if (typeof code !== 'number') throw new Error('clima indisponível');
  cache = { w: mapWeatherCode(code), rise: local(j.daily?.sunrise?.[0]), set: local(j.daily?.sunset?.[0]), at: Date.now() }; subs.forEach(f => f(cache!)); return cache.w;
}
/** Só pede a localização quando a pessoa aperta o botão, nunca ao abrir o app. */
export async function enableWeather(): Promise<WeatherKind | null> { try { const { status } = await Location.requestForegroundPermissionsAsync(); return status === 'granted' ? await load() : null; } catch { return null; } }
/** `?hora=21:30` na URL finge outro horário. Serve para conferir a luz do quarto. */
function nowHour() { if (Platform.OS === 'web') { const m = /[?&]hora=(\d{1,2})(?::|%3A)?(\d\d)?/.exec(location.search); if (m && +m[1] < 24) return +m[1] + (+(m[2] ?? 0) % 60) / 60; } return hourOf(new Date()); }
/** Hora do aparelho, minuto a minuto, e o tempo lá fora. */
export function useSky() {
  const [live, setLive] = useState<Live>(cache ?? { w: 'clear' }); const [hour, setHour] = useState(nowHour);
  useEffect(() => { subs.add(setLive); const tick = () => setHour(nowHour()); const go = () => { Location.getForegroundPermissionsAsync().then(p => { if (p.status === 'granted') return load(); }).catch(() => {}); }; go(); const a = setInterval(tick, 10 * 1000), b = setInterval(go, 5 * 60 * 1000); const back = () => { if (Platform.OS === 'web' && !document.hidden) tick(); }; if (Platform.OS === 'web') document.addEventListener('visibilitychange', back); return () => { subs.delete(setLive); clearInterval(a); clearInterval(b); if (Platform.OS === 'web') document.removeEventListener('visibilitychange', back); }; }, []);
  return { weather: live.w, hour, rise: live.rise, set: live.set };
}
