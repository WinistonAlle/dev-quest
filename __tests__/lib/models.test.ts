import { ITEMS, ROOM_SLOTS } from '@/lib/core/catalog';
declare const require: (m: string) => { readFileSync: (f: string, e: string) => string }; const { readFileSync } = require('fs');
/** O three não roda no jest: confere pelo texto que toda chave do catálogo tem modelo. */
it('todo item da casa tem modelo 3D', () => {
  const src = ['items', 'items-quarto', 'items-casa'].map(f => readFileSync(`lib/room/${f}.ts`, 'utf8')).join('\n');
  expect(ITEMS.filter(i => ROOM_SLOTS.includes(i.slot) && !new RegExp(`\\b${i.key}\\b`).test(src)).map(i => i.key)).toEqual([]);
});
