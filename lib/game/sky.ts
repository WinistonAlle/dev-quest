export type DayPhase = 'morning' | 'day' | 'sunset' | 'night';
export type WeatherKind = 'clear' | 'clouds' | 'rain' | 'snow' | 'storm';

export function getDayPhase(hour: number): DayPhase {
  if (hour >= 5.75 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 17) return 'day';
  if (hour >= 17 && hour < 19) return 'sunset';
  return 'night';
}

/** Hora do aparelho com minutos: 9h24 vira 9,4. */
export const hourOf = (d: Date) => d.getHours() + d.getMinutes() / 60;
export const clockText = (h: number) => { const m = Math.floor(h * 60 + 0.001) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };

/** Tudo que muda com a hora. Cores em 0xRRGGBB; `night` vai de 0 (sol alto) a 1 (noite fechada). */
export interface SkyState {
  top: number; bottom: number; bg: number; hemi: number; ground: number; key: number; beam: number;
  hi: number; ki: number; win: number; bi: number; lamp: number; rim: number; wall: number; night: number;
}
type Key = [hour: number, s: SkyState];
const k = (hour: number, top: number, bottom: number, bg: number, hemi: number, ground: number, key: number, beam: number, hi: number, ki: number, win: number, bi: number, lamp: number, rim: number, wall: number, night: number): Key => [hour, { top, bottom, bg, hemi, ground, key, beam, hi, ki, win, bi, lamp, rim, wall, night }];
// quadros-chave do dia; entre um e outro, tudo desliza
const DAY: Key[] = [
  k(0, 0x0a1024, 0x1b2447, 0x0b0d18, 0x7f8de8, 0x1a1430, 0xaeb9ff, 0x8fa6ff, 0.62, 0.95, 2.4, 1, 1, 1.3, 1, 1),
  k(4.8, 0x0d1530, 0x2a2f5c, 0x0d101f, 0x8490e8, 0x1c1634, 0xaeb9ff, 0x8fa6ff, 0.62, 0.95, 2.4, 0.9, 1, 1.3, 1, 1),
  k(5.8, 0x4b5fa8, 0xffb58c, 0x3d4376, 0xffc3b0, 0x3c3050, 0xffb98c, 0xffb27a, 1.1, 1.5, 4, 1.1, 0.7, 0.9, 1.25, 0.45),
  k(7, 0x6fa8e2, 0xfde3b4, 0x86a9d6, 0xffe6cd, 0x6a5a62, 0xffdcab, 0xffd9a0, 1.8, 2.5, 5, 1.15, 0.25, 0.4, 1.7, 0.08),
  k(9, 0x5a9fe6, 0xcfe8fa, 0x8dbbe8, 0xf2f3ff, 0x7a6c76, 0xffeccd, 0xffebc4, 2.1, 2.8, 5.5, 1.1, 0.05, 0.3, 1.95, 0),
  k(12.5, 0x3f8ddb, 0xb4dcf5, 0x8cc3f0, 0xeef5ff, 0x80747c, 0xfffaf0, 0xfff6de, 2.25, 3, 6, 0.95, 0, 0.3, 2.05, 0),
  k(16, 0x4c8fd4, 0xd6e3e6, 0x92b8dd, 0xfff0dc, 0x7a6a70, 0xffe6bc, 0xffe2ae, 2, 2.8, 5.5, 1.1, 0.1, 0.4, 1.9, 0),
  k(17.6, 0x5a6fb4, 0xffb070, 0xc58a86, 0xffc4a0, 0x584258, 0xffa468, 0xff9c54, 1.4, 2.3, 5, 1.35, 0.5, 0.8, 1.5, 0.15),
  k(18.6, 0x4a3f86, 0xf0766a, 0x4d3560, 0xff9f96, 0x33244c, 0xff8468, 0xff7f56, 0.9, 1.5, 4.4, 1.2, 0.9, 1.1, 1.2, 0.55),
  k(19.6, 0x151a3c, 0x3f3670, 0x12122a, 0x8f90e8, 0x1e1836, 0xb0b4ff, 0x93a2ff, 0.66, 1, 2.8, 1, 1, 1.3, 1.02, 0.95),
  k(24, 0x0a1024, 0x1b2447, 0x0b0d18, 0x7f8de8, 0x1a1430, 0xaeb9ff, 0x8fa6ff, 0.62, 0.95, 2.4, 1, 1, 1.3, 1, 1),
];
const COLORS = ['top', 'bottom', 'bg', 'hemi', 'ground', 'key', 'beam'] as const;
const blend = (a: number, b: number, t: number) => [16, 8, 0].reduce((o, s) => o | (Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * t) << s), 0);
export function skyAt(hour: number): SkyState {
  const h = ((hour % 24) + 24) % 24; const i = Math.max(1, DAY.findIndex(d => d[0] > h)); const [h0, a] = DAY[i - 1], [h1, b] = DAY[i]; const t = (h - h0) / (h1 - h0);
  const o = {} as SkyState; for (const n of Object.keys(a) as (keyof SkyState)[]) o[n] = (COLORS as readonly string[]).includes(n) ? blend(a[n], b[n], t) : a[n] + (b[n] - a[n]) * t; return o;
}
/** Com nascer e pôr do sol reais, estica o dia para o sol nascer às 6 e se pôr às 18 da tabela. */
export function solarHour(h: number, rise = 6, set = 18): number { if (!(rise > 2 && rise < 11 && set > 14 && set < 23)) return h; if (h < rise) return (h / rise) * 6; if (h <= set) return 6 + ((h - rise) / (set - rise)) * 12; return 18 + ((h - set) / (24 - set)) * 6; }

/** O que o herói faz sozinho no quarto a cada hora. */
export type Routine = 'sleep' | 'coffee' | 'desk' | 'relax';
export function routineAt(hour: number): Routine { if (hour >= 23 || hour < 6) return 'sleep'; if (hour < 9) return 'coffee'; return hour < 19 ? 'desk' : 'relax'; }

// Códigos WMO usados pela Open-Meteo (current_weather.weathercode)
export function mapWeatherCode(code: number): WeatherKind {
  if (code >= 95) return 'storm';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
  if (code === 2 || code === 3 || code === 45 || code === 48) return 'clouds';
  return 'clear';
}
