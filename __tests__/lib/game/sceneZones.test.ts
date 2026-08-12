import { ZONES, clampDelta, zoneFor } from '@/lib/game/sceneZones';

describe('ZONES', () => {
  it('toda zona tem limites coerentes', () => {
    for (const zone of Object.values(ZONES)) {
      expect(zone.x1).toBeGreaterThan(zone.x0);
      expect(zone.y1).toBeGreaterThan(zone.y0);
    }
  });

  it('zonas ficam dentro do container', () => {
    for (const zone of Object.values(ZONES)) {
      expect(zone.x0).toBeGreaterThanOrEqual(0);
      expect(zone.y0).toBeGreaterThanOrEqual(0);
      expect(zone.x1).toBeLessThanOrEqual(1);
      expect(zone.y1).toBeLessThanOrEqual(1);
    }
  });
});

describe('zoneFor', () => {
  it('itens de mesa compartilham a zona da superfície', () => {
    expect(zoneFor('monitor')).toBe(zoneFor('keyboard'));
    expect(zoneFor('keyboard')).toBe(zoneFor('peripherals'));
  });

  it('cadeira e ambiente ficam no chão', () => {
    expect(zoneFor('chair')).toBe(zoneFor('environment'));
  });

  it('slot sem zona devolve undefined', () => {
    expect(zoneFor('hair')).toBeUndefined();
  });
});

describe('clampDelta', () => {
  const base = { x: 0.30, y: 0.47 };   // dentro da zona de mesa

  it('deslocamento pequeno passa intacto', () => {
    const d = clampDelta('monitor', base, { dx: 0.01, dy: 0.005 });
    expect(d.dx).toBeCloseTo(0.01, 6);
    expect(d.dy).toBeCloseTo(0.005, 6);
  });

  it('deslocamento que sairia da zona é reduzido até o limite', () => {
    const zone = zoneFor('monitor')!;
    const d = clampDelta('monitor', base, { dx: 5, dy: 5 });
    expect(base.x + d.dx).toBeCloseTo(zone.x1, 6);
    expect(base.y + d.dy).toBeCloseTo(zone.y1, 6);
  });

  it('limita também no sentido negativo', () => {
    const zone = zoneFor('monitor')!;
    const d = clampDelta('monitor', base, { dx: -5, dy: -5 });
    expect(base.x + d.dx).toBeCloseTo(zone.x0, 6);
    expect(base.y + d.dy).toBeCloseTo(zone.y0, 6);
  });

  it('é idempotente: aplicar de novo não muda nada', () => {
    const once = clampDelta('monitor', base, { dx: 5, dy: -5 });
    const moved = { x: base.x + once.dx, y: base.y + once.dy };
    const twice = clampDelta('monitor', moved, { dx: 0, dy: 0 });
    expect(twice.dx).toBeCloseTo(0, 6);
    expect(twice.dy).toBeCloseTo(0, 6);
  });

  it('slot sem zona não sofre limite', () => {
    const d = clampDelta('hair', base, { dx: 9, dy: 9 });
    expect(d).toEqual({ dx: 9, dy: 9 });
  });
});
