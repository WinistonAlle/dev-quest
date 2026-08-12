import { depthSort, FLOOR_BASE_Z } from '@/lib/game/depthSort';
import type { DepthItem } from '@/lib/game/depthSort';

const fixed = (key: string, baseZ: number): DepthItem => ({ key, by: 0.5, baseZ, group: 'fixed' });
const floor = (key: string, by: number): DepthItem => ({ key, by, baseZ: 0, group: 'floor' });

describe('depthSort', () => {
  it('itens da pilha fixa mantêm o z declarado', () => {
    const out = depthSort([fixed('desk', 30), fixed('monitor', 40)]);
    expect(out.find(i => i.key === 'desk')!.z).toBe(30);
    expect(out.find(i => i.key === 'monitor')!.z).toBe(40);
  });

  it('a mesa continua atrás dos itens de mesa mesmo com by maior', () => {
    const out = depthSort([
      { key: 'desk', by: 0.63, baseZ: 30, group: 'fixed' },
      { key: 'monitor', by: 0.44, baseZ: 40, group: 'fixed' },
    ]);
    const desk = out.find(i => i.key === 'desk')!.z;
    const monitor = out.find(i => i.key === 'monitor')!.z;
    expect(monitor).toBeGreaterThan(desk);
  });

  it('ator de chão mais embaixo na tela fica na frente', () => {
    const out = depthSort([floor('plant', 0.68), floor('seat', 0.72)]);
    const plant = out.find(i => i.key === 'plant')!.z;
    const seat = out.find(i => i.key === 'seat')!.z;
    expect(seat).toBeGreaterThan(plant);
  });

  it('inverter a profundidade inverte a ordem', () => {
    const out = depthSort([floor('plant', 0.75), floor('seat', 0.62)]);
    const plant = out.find(i => i.key === 'plant')!.z;
    const seat = out.find(i => i.key === 'seat')!.z;
    expect(plant).toBeGreaterThan(seat);
  });

  it('atores de chão ficam acima da pilha fixa', () => {
    const out = depthSort([fixed('desk', 30), fixed('keyboard', 45), floor('seat', 0.70)]);
    const seat = out.find(i => i.key === 'seat')!.z;
    expect(seat).toBeGreaterThanOrEqual(FLOOR_BASE_Z);
    expect(seat).toBeGreaterThan(45);
  });

  it('não perde nem duplica itens', () => {
    const input = [fixed('desk', 30), floor('seat', 0.7), floor('plant', 0.6)];
    const out = depthSort(input);
    expect(out).toHaveLength(3);
    expect(new Set(out.map(i => i.key)).size).toBe(3);
  });

  it('lista vazia devolve lista vazia', () => {
    expect(depthSort([])).toEqual([]);
  });

  it('empate de profundidade não produz z igual', () => {
    const out = depthSort([floor('a', 0.7), floor('b', 0.7)]);
    expect(out[0].z).not.toBe(out[1].z);
  });
});
