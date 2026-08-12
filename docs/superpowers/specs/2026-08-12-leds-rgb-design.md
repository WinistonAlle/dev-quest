# LEDs RGB na cena — Design

**Data:** 2026-08-12
**Status:** aprovado, não implementado

## Problema

"LED RGB correndo" não é cor animada, é **variação no espaço**: a cor precisa
percorrer a peça. Cor global piscando lê como respiração, não como fita RGB.

As saídas óbvias — gerar a peça em várias cores, ou fatiar o asset em segmentos —
multiplicam o custo de geração, exatamente o que a spec de personalização e
animação (2026-08-09) se propôs a evitar.

## Solução: fatiar na renderização, não no asset

Cada item que acende ganha **um** PNG extra, co-registrado com o sprite base
(mesmo canvas, mesmo enquadramento, mesmo tamanho): a **máscara emissiva** — só
as partes que emitem luz, desenhadas em branco, fundo transparente.

```
assets/sprites/keyboard/keyboard_custom_rgb.png            sprite normal
assets/sprites/keyboard/keyboard_custom_rgb.emissive.png   só as luzes, em branco
```

Na renderização, o componente empilha **N cópias da mesma máscara**, cada uma
dentro de uma `View` com `overflow: 'hidden'` recortando uma **coluna** (fatia
de largura `1/N`, altura inteira, avançando da esquerda para a direita), e cada
coluna recebe um matiz com defasagem de fase. A direção é horizontal porque é
assim que fita de LED e teclado RGB correm na vida real. A cor corre pela peça com **um
asset só, nenhuma dependência nova e nenhum quadro gerado**.

### Por que `tintColor` serve aqui e não serviu na parede

A §5 da spec de 2026-08-09 descartou `Image.tintColor` para tingir paredes
porque ele substitui todas as cores e achata o sombreamento.

Para máscara emissiva isso é precisamente o comportamento desejado: a máscara é
branca de propósito e achatar é o objetivo. A ferramenta errada para a parede é a
ferramenta certa para a luz.

## Modos

| Modo | Comportamento |
|---|---|
| `cycle` | matiz percorrendo o espectro, fatias defasadas — o "correndo". Padrão |
| `static` | cor fixa |
| `breathe` | brilho em senoide, sem correr |

Três modos cobrem o repertório real de setup gamer.

## Relógio

O RGB **não** abre um `requestAnimationFrame` próprio: entra como mais uma
trilha no relógio único do motor de animação (§6.2 da spec de 2026-08-09). Duas
animações independentes em telas diferentes é como se produz travamento em
máquina fraca.

Freios reaproveitados do que já existe no projeto:

- `prefers-reduced-motion` — a §6.2 já obriga; sem movimento, o RGB fica estático
  na cor média do modo
- `useScreenFocused` — já usado para parar trabalho quando a tela sai de foco.
  Luz piscando em segundo plano é bateria gasta à toa

## Registro dos assets

`tools/sync_sprites.py` passa a detectar: se existir `x.emissive.png` ao lado de
`x.png`, registra a máscara junto no `spriteAssets.ts` gerado. Item sem máscara
não acende — sem configuração manual e sem lista para manter em sincronia.

Candidatos naturais: `keyboard_custom_rgb`, `env_pro_lighting`,
`periph_stream_deck`, `monitor_ultrawide` (brilho de tela) e `window_neon`.

## Dependência de ordem

Quatro dos cinco candidatos são itens Plus que **ainda não têm PNG**. Gerar o
sprite base agora e a máscara emissiva depois significa voltar ao mesmo asset
duas vezes, com risco de a máscara não co-registrar com um sprite gerado semanas
antes.

**Quando os 6 sprites de setup Plus forem gerados, a máscara emissiva sai na
mesma leva.** É uma linha adicional no prompt ("mesma peça, apenas as luzes, em
branco, fundo transparente, mesmo enquadramento"), não um segundo projeto.

## Arquitetura

```
lib/game/emissive.ts                modos e cor por fatia em função de (t, índice)  (pura)
components/scene/EmissiveLayer.tsx  empilha as fatias recortadas sobre o sprite
tools/sync_sprites.py               + detecção de .emissive.png
```

## Testes

`sliceColors(mode, t, sliceCount)` em `jest.game.config.js`:

- `cycle` — duas fatias nunca têm a mesma cor no mesmo instante; o ciclo fecha no
  período declarado (cor em `t=0` igual à cor em `t=período`)
- `static` — todas as fatias sempre iguais, independentemente de `t`
- `breathe` — todas as fatias iguais entre si, mas o brilho varia com `t`
- qualquer modo com `sliceCount = 1` devolve exatamente uma cor

## Fora de escopo (com nota de produto)

Deixar o usuário **escolher modo e cor do RGB** é um perk de Plus de custo quase
zero depois que isto existir: personalização visível, sem geração de asset. Não
entra na v1 por YAGNI, mas o modelo de dados fica preparado — um campo no perfil
resolve, sem migration de estrutura.

Também fora: sincronizar o RGB entre itens diferentes (fita da mesa e teclado
"correndo" juntos), e reagir a evento do app (piscar ao completar hábito).
