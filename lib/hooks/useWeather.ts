import { useEffect, useState } from 'react';
import * as Location from 'expo-location';
import { mapWeatherCode, WeatherKind } from '@/lib/game/sky';

export const WEATHER_CACHE_TTL_MS = 30 * 60 * 1000;

export function isCacheFresh(cachedAt: number, now: number): boolean {
  return now - cachedAt <= WEATHER_CACHE_TTL_MS;
}

let cache: { weather: WeatherKind; cachedAt: number } | null = null;

async function fetchWeather(): Promise<WeatherKind> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') return 'clear';
  const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Low });
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${pos.coords.latitude}&longitude=${pos.coords.longitude}&current_weather=true`;
  const res = await fetch(url);
  if (!res.ok) return 'clear';
  const json = (await res.json()) as { current_weather?: { weathercode?: number } };
  const code = json.current_weather?.weathercode;
  return typeof code === 'number' ? mapWeatherCode(code) : 'clear';
}

export function useWeather(): { weather: WeatherKind; loading: boolean } {
  const [weather, setWeather] = useState<WeatherKind>(cache?.weather ?? 'clear');
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    let cancelled = false;
    if (cache && isCacheFresh(cache.cachedAt, Date.now())) {
      setWeather(cache.weather);
      setLoading(false);
      return;
    }
    fetchWeather()
      .catch(() => 'clear' as WeatherKind)
      .then(w => {
        cache = { weather: w, cachedAt: Date.now() };
        if (!cancelled) {
          setWeather(w);
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, []);

  return { weather, loading };
}
