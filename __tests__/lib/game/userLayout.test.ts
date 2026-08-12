import { parseUserLayout, deltaFor, withDelta } from '@/lib/game/userLayout';

describe('parseUserLayout', () => {
  it('nulo vira layout vazio', () => {
    expect(parseUserLayout(null)).toEqual({});
    expect(parseUserLayout(undefined)).toEqual({});
  });

  it('aceita entradas bem formadas', () => {
    const parsed = parseUserLayout({ chair: { dx: 0.02, dy: -0.01 } });
    expect(parsed.chair).toEqual({ dx: 0.02, dy: -0.01 });
  });

  it('descarta slot desconhecido', () => {
    const parsed = parseUserLayout({ naoexiste: { dx: 0.1, dy: 0.1 } });
    expect(parsed.naoexiste).toBeUndefined();
  });

  it('descarta entrada sem números', () => {
    const parsed = parseUserLayout({ chair: { dx: 'muito', dy: null } });
    expect(parsed.chair).toBeUndefined();
  });

  it('descarta valores não finitos', () => {
    const parsed = parseUserLayout({ chair: { dx: Infinity, dy: 0 } });
    expect(parsed.chair).toBeUndefined();
  });

  it('entrada que não é objeto vira vazio', () => {
    expect(parseUserLayout('texto')).toEqual({});
    expect(parseUserLayout(42)).toEqual({});
  });
});

describe('deltaFor', () => {
  it('slot sem ajuste devolve deslocamento zero', () => {
    expect(deltaFor({}, 'chair')).toEqual({ dx: 0, dy: 0 });
  });

  it('devolve o ajuste do slot quando existe', () => {
    expect(deltaFor({ chair: { dx: 0.03, dy: 0.02 } }, 'chair')).toEqual({ dx: 0.03, dy: 0.02 });
  });
});

describe('withDelta', () => {
  it('soma o deslocamento a left e top, em pixels', () => {
    const style = { left: 100, top: 50, width: 20, height: 20 };
    const out = withDelta(style, { dx: 0.1, dy: -0.05 }, 200);
    expect(out.left).toBeCloseTo(120, 6);
    expect(out.top).toBeCloseTo(40, 6);
  });

  it('deslocamento zero não altera nada', () => {
    const style = { left: 100, top: 50, width: 20, height: 20 };
    expect(withDelta(style, { dx: 0, dy: 0 }, 200)).toEqual(style);
  });

  it('preserva as demais propriedades', () => {
    const style = { left: 0, top: 0, width: 10, height: 10, zIndex: 7 };
    expect(withDelta(style, { dx: 0.1, dy: 0 }, 100).zIndex).toBe(7);
  });
});
