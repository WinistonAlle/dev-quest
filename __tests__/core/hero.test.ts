import { RACES, randomBody, reviveBody } from '@/lib/core/hero';
describe('raças', () => {
  it('quem tinha a raça retirada vira anjo e mantém o resto', () => { const b = reviveBody({ race: 'infernal', hair: 'afro', skin: 'f4', height: 0.9 }); expect(b).toMatchObject({ race: 'angel', hair: 'afro', skin: 'f4', height: 0.9 }); });
  it('a lista e o dado não trazem mais a raça antiga', () => { expect(RACES.map(r => r.key)).not.toContain('infernal'); for (let i = 0; i < 200; i++) expect(RACES.map(r => r.key)).toContain(randomBody().race); });
});
