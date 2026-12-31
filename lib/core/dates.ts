// Datas no fuso do APARELHO. A versão antiga usava toISOString() (UTC): em
// Brasília, depois das 21h o app já achava que era amanhã e quebrava o streak.
const pad = (n: number) => String(n).padStart(2, '0');
export const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (k: string) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
export const addDays = (k: string, n: number) => { const d = parse(k); d.setDate(d.getDate() + n); return dayKey(d); };
/** Segunda-feira da semana: identifica a semana inteira. */
export const weekKey = (k: string) => addDays(k, -((parse(k).getDay() + 6) % 7));
/** Dias que ainda restam na semana, contando hoje (domingo = 1). */
export const daysLeft = (k: string) => 7 - ((parse(k).getDay() + 6) % 7);
