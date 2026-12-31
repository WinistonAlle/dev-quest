import { parseDraft } from '@/lib/core/draft';
describe('rascunho vindo da landing', () => {
  it('ignora lixo e JSON quebrado', () => { expect(parseDraft(null)).toEqual([]); expect(parseDraft('{oi')).toEqual([]); expect(parseDraft('{"a":1}')).toEqual([]); expect(parseDraft('[null,{"name":"  "},{"name":3}]')).toEqual([]); });
  it('corrige campos inválidos, corta nomes longos e tira repetidos', () => {
    const d = parseDraft(JSON.stringify([{ name: ' Ler ', diff: 'x', freq: 'y' }, { name: 'Ler' }, { name: 'a'.repeat(90), diff: 'hard', freq: 'once' }]));
    expect(d).toHaveLength(2); expect(d[0]).toEqual({ name: 'Ler', diff: 'medium', freq: 'daily' }); expect(d[1].name).toHaveLength(60); expect(d[1].freq).toBe('once');
  });
});
