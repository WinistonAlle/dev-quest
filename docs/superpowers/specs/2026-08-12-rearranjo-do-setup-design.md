# Rearranjo do setup pelo usuário — Design

**Data:** 2026-08-12
**Status:** aprovado, não implementado

## Problema

`assets/sprites/placements.json` é decisão de design: uma posição por slot, com
ajuste opcional por item, igual para todos os usuários. A cena é bonita e
estática — o usuário observa, não interfere.

Deixar a pessoa arrumar o próprio quarto é o maior salto de sensação de jogo
disponível **sem gerar um único asset novo**. É código e dados.

## O que o usuário controla

Somente **posição** (`cx`, `by`). Não largura, não rotação.

A cena é isométrica com ponto de fuga fixo. Escalar quebra a coerência de
tamanho entre móveis; girar destrói a perspectiva e o item passa a parecer
colado por cima da imagem em vez de estar dentro do quarto. Rotação e largura
continuam existindo no `placements.json` como ferramentas de design (usadas no
editor de dev), apenas não são expostas ao usuário.

## Zonas

Arrasto livre produz monitor flutuando no ar. Cada slot ganha uma **zona
válida** em coordenadas de fração, e o arrasto é limitado a ela. Soltar fora
cola no limite mais próximo.

| Slot | Zona |
|---|---|
| `monitor`, `keyboard`, `peripherals` | superfície da mesa |
| `chair`, `environment` | chão |
| `window` | parede |

É o que garante que qualquer arranjo possível continue parecendo um quarto.

### Simplificação deliberada da v1: a mesa não se move

Mover a mesa exigiria parentesco — monitor, teclado e periféricos precisariam
acompanhá-la rigidamente, e as zonas deles se moveriam junto. A mesa é o que
ancora a composição do quarto.

Fica para a v2, quando o resto estiver de pé.

## Ordem de empilhamento

Este é o ponto que mais facilmente passa despercebido e quebra a cena.

O `z` hoje é fixo por slot (mesa 30, monitor 40, cadeira 50, ambiente 60). Se o
usuário arrasta a planta para trás da cadeira, ela continuaria desenhada na
frente.

Ordenar tudo por profundidade também não funciona: a mesa está em `by 0.625` e o
monitor em `by 0.437` — o monitor está mais ao fundo e ainda assim precisa ser
desenhado **depois** da mesa, porque a borda frontal da mesa o encobre. Ordenação
por profundidade pura inverteria isso.

**Dois grupos:**

- **Pilha fixa** — mesa, itens de mesa e janela. Ordem pelo `z` explícito, como
  hoje. A relação entre eles é rígida.
- **Atores de chão** — cadeira, personagem, ambiente e (futuramente) o mascote.
  Ordenados por `by`: quem está mais embaixo na tela fica na frente.

Assim mover a planta para trás da cadeira funciona como a intuição espera, sem
que a mesa passe a cobrir o monitor.

## Dados

Coluna nova `profiles.scene_layout jsonb`, default `null`, guardando **apenas o
que difere do padrão**:

```json
{ "chair": { "cx": 0.52, "by": 0.71 }, "environment": { "cx": 0.34, "by": 0.68 } }
```

Vem junto com o perfil, sem consulta adicional. Slot sem entrada herda o
`placements.json`, que segue sendo a fonte da verdade do padrão.

**O valor gravado nunca é confiado.** A leitura passa pelo mesmo `clampToZone`
da escrita: se as zonas mudarem numa versão futura, layouts antigos são
corrigidos na leitura em vez de renderizarem item fora do lugar.

## Interação

Botão `REORGANIZAR` na barra de contexto do `SceneStage`. No modo de arranjo:

- a zona do item aparece com preenchimento leve, apenas enquanto aquele item
  está sendo arrastado
- cada item ganha alça de toque; `PanResponder` (core do React Native, sem
  dependência nova — o projeto não tem `gesture-handler` nem `reanimated`)
  converte delta em pixels para delta em fração dividindo pelo lado da cena
- `SALVAR`, `CANCELAR` e `RESTAURAR PADRÃO`
- sair sem salvar descarta as mudanças

## Arquitetura

```
lib/game/sceneZones.ts     ZONES por slot + clampToZone()          (pura)
lib/game/sceneLayout.ts    + mergeUserLayout(defaults, user)       (pura)
lib/game/depthSort.ts      separa pilha fixa de atores de chão     (pura)
components/scene/ArrangeMode.tsx    PanResponder, alças, zona visível
supabase/migrations/007_scene_layout.sql
```

Três funções puras concentram a lógica e são testáveis sem React:

- `clampToZone(slot, cx, by)` — nunca devolve ponto fora da zona
- `mergeUserLayout(defaults, user)` — override vence, ausente herda, entrada
  desconhecida é ignorada
- `depthSort(items)` — mesa nunca cobre item de mesa; ator mais embaixo na tela
  fica na frente

## Numeração de migration

**007.** O 005 é o funil de onboarding, implementado em 12/08/2026; o 006 fica
reservado para o `mascot_and_room` proposto na spec de personalização e animação
(2026-08-09), que também reivindicava o número 005 antes do funil existir.

## Testes

Funções puras, em `jest.game.config.js`:

- `clampToZone` — ponto dentro é devolvido intacto; ponto fora cola no limite;
  o resultado sempre satisfaz a própria zona (propriedade de idempotência)
- `mergeUserLayout` — layout nulo devolve os padrões; override parcial só afeta
  os slots citados; slot inexistente no padrão é descartado
- `depthSort` — a mesa precede seus itens independentemente do `by`; entre dois
  atores de chão, o de maior `by` vem por último

## Fora de escopo

- Mover a mesa (exige parentesco — v2)
- Escala e rotação pelo usuário
- Arranjos salvos múltiplos ("presets" de quarto)
- Colisão entre itens: dois objetos podem se sobrepor. É um quarto, não um jogo
  de encaixe.
