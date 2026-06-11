export type DayPhase = 'morning' | 'day' | 'sunset' | 'night';
export type WeatherKind = 'clear' | 'clouds' | 'rain' | 'snow' | 'storm';

export function getDayPhase(hour: number): DayPhase {
  if (hour >= 6 && hour <= 10) return 'morning';
  if (hour >= 11 && hour <= 16) return 'day';
  if (hour >= 17 && hour <= 19) return 'sunset';
  return 'night';
}

interface SkyPalette {
  top: string;
  bottom: string;
  celestial: string;   // cor do sol/lua
  showStars: boolean;
}

export const SKY_PALETTES: Record<DayPhase, SkyPalette> = {
  morning: { top: '#7fb2e5', bottom: '#fde8b0', celestial: '#ffd966', showStars: false },
  day:     { top: '#4a90d9', bottom: '#a8d4f0', celestial: '#ffe680', showStars: false },
  sunset:  { top: '#5a4a8a', bottom: '#f0876a', celestial: '#ff9d4d', showStars: false },
  night:   { top: '#0a1024', bottom: '#1b2447', celestial: '#ffd966', showStars: true },
};

// Códigos WMO usados pela Open-Meteo (current_weather.weathercode)
export function mapWeatherCode(code: number): WeatherKind {
  if (code >= 95) return 'storm';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
  if (code === 2 || code === 3 || code === 45 || code === 48) return 'clouds';
  return 'clear';
}
