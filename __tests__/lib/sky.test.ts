import { getDayPhase, mapWeatherCode, SKY_PALETTES } from '@/lib/game/sky';

describe('getDayPhase', () => {
  it('manhã: 6h-10h', () => {
    expect(getDayPhase(6)).toBe('morning');
    expect(getDayPhase(10)).toBe('morning');
  });
  it('dia: 11h-16h', () => {
    expect(getDayPhase(11)).toBe('day');
    expect(getDayPhase(16)).toBe('day');
  });
  it('entardecer: 17h-19h', () => {
    expect(getDayPhase(17)).toBe('sunset');
    expect(getDayPhase(19)).toBe('sunset');
  });
  it('noite: 20h-5h', () => {
    expect(getDayPhase(20)).toBe('night');
    expect(getDayPhase(0)).toBe('night');
    expect(getDayPhase(5)).toBe('night');
  });
});

describe('SKY_PALETTES', () => {
  it('tem paleta completa para as 4 fases', () => {
    for (const phase of ['morning', 'day', 'sunset', 'night'] as const) {
      expect(SKY_PALETTES[phase].top).toMatch(/^#/);
      expect(SKY_PALETTES[phase].bottom).toMatch(/^#/);
    }
  });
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
