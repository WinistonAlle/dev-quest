import { getDayPhase, clockText, hourOf, mapWeatherCode, routineAt, skyAt, solarHour } from '@/lib/game/sky';

describe('a hora do quarto é a hora de verdade', () => {
  it('fases do dia', () => { for (const [h, p] of [[5, 'night'], [6, 'morning'], [9.4, 'morning'], [12, 'day'], [17.5, 'sunset'], [21, 'night'], [0, 'night']] as const) expect(getDayPhase(h)).toBe(p); });
  it('relógio com minutos', () => { expect(hourOf(new Date(2026, 11, 31, 9, 24))).toBeCloseTo(9.4); expect(clockText(9.4)).toBe('09:24'); expect(clockText(23.999)).toBe('23:59'); });
  it('às 9h24 é dia claro e às 22h é noite', () => { const m = skyAt(9.4), n = skyAt(22); expect(m.night).toBe(0); expect(m.wall).toBeGreaterThan(1.8); expect(n.night).toBeGreaterThan(0.9); expect(n.lamp).toBe(1); });
  it('a luz desliza, sem pulo entre um minuto e outro, nem na meia-noite', () => { for (let i = 0; i < 1440; i++) { const a = skyAt(i / 60), b = skyAt(((i + 1) % 1440) / 60); expect(Math.abs(a.night - b.night)).toBeLessThan(0.02); expect(Math.abs(a.hi - b.hi)).toBeLessThan(0.03); } });
  it('nascer e pôr do sol reais esticam o dia', () => { expect(solarHour(5.2, 5.2, 18.8)).toBeCloseTo(6); expect(solarHour(18.8, 5.2, 18.8)).toBeCloseTo(18); expect(solarHour(9.4)).toBe(9.4); });
  it('o herói dorme de madrugada e trabalha de dia', () => { expect(routineAt(2)).toBe('sleep'); expect(routineAt(7)).toBe('coffee'); expect(routineAt(9.4)).toBe('desk'); expect(routineAt(21)).toBe('relax'); });
});

describe('mapWeatherCode (WMO / Open-Meteo)', () => {
  it('0-1 = clear', () => {
    expect(mapWeatherCode(0)).toBe('clear');
    expect(mapWeatherCode(1)).toBe('clear');
  });
  it('nublado e nevoeiro = clouds', () => {
    expect(mapWeatherCode(2)).toBe('clouds');
    expect(mapWeatherCode(3)).toBe('clouds');
    expect(mapWeatherCode(45)).toBe('clouds');
    expect(mapWeatherCode(48)).toBe('clouds');
  });
  it('chuvas e garoas = rain', () => {
    expect(mapWeatherCode(51)).toBe('rain');
    expect(mapWeatherCode(63)).toBe('rain');
    expect(mapWeatherCode(82)).toBe('rain');
  });
  it('neve = snow', () => {
    expect(mapWeatherCode(71)).toBe('snow');
    expect(mapWeatherCode(77)).toBe('snow');
    expect(mapWeatherCode(86)).toBe('snow');
  });
  it('tempestade = storm', () => {
    expect(mapWeatherCode(95)).toBe('storm');
    expect(mapWeatherCode(99)).toBe('storm');
  });
  it('código desconhecido cai em clear', () => {
    expect(mapWeatherCode(42)).toBe('clear');
  });
});
