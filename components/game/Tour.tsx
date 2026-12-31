// Tour com máscara: escurece a tela e recorta o alvo de cada passo.
import { useEffect, useState } from 'react';
import { Platform, View } from 'react-native';
import { patch } from '@/lib/core/store';
import { theme, transition } from '@/lib/ui/theme';
import { useLayout } from '@/lib/ui/layout';
import { Box, Btn, T } from '@/components/ui/kit';
const STEPS = [
  { id: 'tour-habits', title: 'Comece por aqui', body: 'Toque no quadrado quando cumprir um hábito. Você ganha moedas e XP na hora.' },
  { id: 'tour-add', title: 'Crie os seus', body: 'Escreva um hábito, escolha a dificuldade e confirme. Difícil paga mais.' },
  { id: 'tour-boss', title: 'Todo hábito é um golpe', body: 'Cada semana um chefe invade seu quarto. Seus hábitos tiram a vida dele. Se vencer até domingo, o item raro é seu.' },
  { id: 'tour-hud', title: 'Seu progresso', body: 'Nível, moedas e dias seguidos. Perder a sequência nunca tira o que você já ganhou.' },
  { id: 'tour-rooms', title: 'Sua casa cresce com você', body: 'Aqui você troca de cômodo. A sala abre no nível 3, a cozinha no 5 e o terraço no 8. O relógio é o de verdade: se é manhã aí, é manhã aqui. Toque nas coisas, elas respondem.' },
  { id: 'tour-shop', title: 'Melhore a casa', body: 'Na loja você vê cada item no lugar antes de comprar. Todo dia três deles entram em oferta. Arraste a cena para girar.' },
  { id: 'tour-hero', title: 'O herói é você', body: 'No perfil você muda raça, corpo, rosto, cabelo e classe quando quiser. Nos níveis 5 e 12 sua classe evolui.' },
];
export function Tour() {
  const [i, setI] = useState(0), [r, setR] = useState<{ x: number; y: number; w: number; h: number } | null>(null); const { width, height } = useLayout();
  useEffect(() => { if (Platform.OS !== 'web') return; const read = () => { const b = document.getElementById(STEPS[i].id)?.getBoundingClientRect(); if (b?.width) { const y = Math.max(4, b.top - 6), h = Math.min(b.height + 12, window.innerHeight * 0.5); setR({ x: Math.max(4, b.left - 6), y, w: Math.min(b.width + 12, window.innerWidth - 8), h }); } }; if (i < 2) document.getElementById(STEPS[i].id)?.scrollIntoView({ block: 'nearest' }); const t = setTimeout(read, 60); const t2 = setTimeout(read, 450); return () => { clearTimeout(t); clearTimeout(t2); }; }, [i, width, height]);
  if (Platform.OS !== 'web' || !r) return null; const s = STEPS[i], done = () => patch(x => ({ ...x, tour: true })), cw = Math.min(340, width - 24); const below = r.y + r.h + 200 < height; const left = Math.max(12, Math.min(width - cw - 12, r.x + r.w / 2 - cw / 2));
  return <View role="dialog" aria-label={`Tour, passo ${i + 1} de ${STEPS.length}`} style={{ position: 'absolute', inset: 0, zIndex: 50, overflow: 'hidden' }}>
    <View pointerEvents="none" style={[{ position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, borderWidth: 2, borderColor: theme.green, boxShadow: '0 0 0 9999px rgba(6,7,15,.78)' }, transition('left, top, width, height', 360)] as never} />
    <View style={[{ position: 'absolute', left, width: cw }, below ? { top: r.y + r.h + 14 } : { bottom: Math.max(12, height - r.y + 14) }, transition('left', 360)]}><Box line={theme.green} n={4} inner={{ padding: 18 }}>
      <T size={16} bold tone="ink">{s.title}</T><T size={14} style={{ marginTop: 6 }}>{s.body}</T>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}><T size={12} tone="muted">{i + 1} de {STEPS.length}</T><View style={{ flexDirection: 'row', gap: 8 }}>{i < STEPS.length - 1 && <Btn small kind="ghost" label="pular" onPress={done} />}<Btn small label={i < STEPS.length - 1 ? 'próximo' : 'começar'} onPress={() => (i < STEPS.length - 1 ? setI(i + 1) : done())} /></View></View>
    </Box></View>
  </View>;
}
