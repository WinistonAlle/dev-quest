// Ordem de empilhamento da cena, em DOIS grupos.
//
// Ordenar tudo por profundidade quebraria a mesa: ela está em by 0.625 e o
// monitor em 0.437 — o monitor está mais ao fundo e mesmo assim precisa ser
// desenhado DEPOIS, porque a borda frontal da mesa o encobre.
//
// Manter tudo com z fixo também quebra: arrastar a planta para trás da cadeira
// a deixaria desenhada na frente.
//
// Então: a pilha da mesa tem relação rígida e mantém o z declarado; os atores
// soltos no chão são ordenados por profundidade.

export interface DepthItem {
  key: string;
  /** y de contato, em fração — maior significa mais à frente */
  by: number;
  /** z declarado, usado apenas pela pilha fixa */
  baseZ: number;
  group: 'fixed' | 'floor';
}

/** Piso de z dos atores de chão: acima de qualquer item da pilha fixa. */
export const FLOOR_BASE_Z = 50;
const FLOOR_STEP = 5;

export function depthSort(items: DepthItem[]): { key: string; z: number }[] {
  const fixed = items
    .filter(i => i.group === 'fixed')
    .map(i => ({ key: i.key, z: i.baseZ }));

  const floor = [...items.filter(i => i.group === 'floor')]
    .sort((a, b) => a.by - b.by || a.key.localeCompare(b.key))
    .map((i, index) => ({ key: i.key, z: FLOOR_BASE_Z + index * FLOOR_STEP }));

  return [...fixed, ...floor];
}
