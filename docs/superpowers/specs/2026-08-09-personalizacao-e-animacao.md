# Sistema de personalização + animação — habit.exe

> Status: **proposta**, não implementada. Escrita antes de gerar qualquer asset novo,
> porque as decisões aqui determinam o formato de TODA imagem futura — errar isso
> significa jogar fora o que for gerado.

---

## 1. O problema

Duas exigências que, juntas, quebram a solução óbvia:

1. **Tudo é personalizável** — cabelo, roupa, headset, cor de parede, janela, móveis.
2. **A cena é animada** — o boneco digita, balança na cadeira, joga; um mascote se
   move pelo quarto.

A solução óbvia (gravar animações como folhas de sprite prontas) multiplica:

> 5 cabelos × 4 roupas × 3 headsets × 4 animações = **240 folhas**

E cada item novo multiplica de novo. Não é problema de orçamento — é de arquitetura.

### O princípio que resolve

**Separar o que varia do que se move, e nunca gravar os dois juntos.**

- Cada peça personalizável é **uma imagem estática**.
- A animação é **transformação em código** (rotação, translação, opacidade).

A conta vira aditiva:

> cabelo novo = **1 imagem**, e funciona em todas as animações — inclusive nas que
> ainda não existem.

É o modelo de recorte com esqueleto (Spine, Live2D, DragonBones), adaptado a uma cena
isométrica fixa.

---

## 2. Ator × cenário

| Categoria | O que é | Anima? | Personalizável? |
|---|---|---|---|
| **Palco** | piso, paredes, geometria do quarto | não | cor (tintura) |
| **Cenário** | mesa, monitor, teclado, mouse, ambiente, janela | não | sim (troca de sprite) |
| **Ator: personagem** | corpo, cabeça, cabelo, roupa, acessório | sim | sim |
| **Ator: mascote** | item comprável que se move | sim | sim (troca de ator) |

Regra: **cenário nunca anima**. Mesa não balança. Isso não é limitação — é o que
mantém o custo linear.

A cadeira é o caso de fronteira: ela não anima sozinha, mas participa do balanço.
Resolvido agrupando cadeira + personagem e rotacionando o grupo (§6.3).

---

## 3. A vantagem da direção de arte atual

O personagem é visto **de costas, sentado**. Isso não é detalhe estético — é o que
torna o recorte viável:

- Rosto, mãos e dedos ficam ocultos pelo corpo e pela mesa. São exatamente as partes
  impossíveis de manter consistentes entre variantes geradas por IA.
- De costas você vê: **nuca, cabelo, headset, ombros, parte de cima dos braços**.
- Digitar, de costas, é um leve balanço de cabeça e ombro — não precisa de dedos.

Manter essa câmera é requisito do sistema, não preferência.

---

## 4. Contrato de geração (a parte crítica)

Tudo depende disto. Uma peça fora do contrato quebra todas as animações de uma vez,
e o erro só aparece depois de várias gerações.

### 4.1 Canvas co-registrado

**Toda peça do personagem é gerada no MESMO canvas, com a MESMA pose e o MESMO
enquadramento.** Não em canvas próprio para depois alinhar.

```
Canvas:      1024 × 1024 (processado para 512 de altura)
Pose:        sentado, visto de costas, mesma inclinação da referência
Fundo:       transparente (ou chroma #00FF00 se o modelo não suportar alpha)
Conteúdo:    APENAS a peça pedida; todo o resto vazio
Referência:  assets/sprites/_reference/master-character.png sempre anexada
```

Consequência: **peças empilham por sobreposição simples**. Mesmo tamanho, mesma
posição, sem cálculo de alinhamento. É a decisão que mais reduz risco — alinhamento
por pivô exigiria precisão que geração por IA não entrega de forma confiável.

> Escape: o `placements.json` aceita `dx`/`dy` por peça, para corrigir à mão no editor
> quando uma geração sair levemente deslocada. Correção de milímetros, não de sistema.

### 4.2 Pivôs

Pivôs existem só para **rotação**, e são definidos **uma vez** no rig, em coordenadas
do canvas — não por peça:

```
pescoço  (0.500, 0.415)   → gira cabeça, cabelo e acessório juntos
ombros   (0.500, 0.540)   → gira o torso
assento  (0.500, 0.760)   → gira o grupo cadeira+personagem (balanço)
```

Números provisórios: precisam ser medidos sobre o `base_character` real antes da
primeira geração em lote.

### 4.3 Peças do personagem (v1)

| Peça | Slot no banco | Varia | Observação |
|---|---|---|---|
| `body` | `skin_tone` | cor | **tintura**, não imagem — sem custo de geração |
| `head` | — | não | parte do corpo base; existe separada só para girar |
| `hair` | `hair` | sim | desenhado sobre a cabeça, gira com ela |
| `accessory` | `accessory` | sim | headset; gira com a cabeça |
| `outfit` | `outfit` | sim | cobre torso **e** braços |

**Braços fazem parte da roupa, de propósito.** Separar antebraços exigiria que cada
roupa fornecesse a manga em peça própria, dobrando o número de assets. De costas e
atrás da mesa, o ganho visual não paga. Fica para v2 se necessário.

### 4.4 Cenário

Cenário não tem contrato de pose — cada item tem seu enquadramento e é posicionado
pelo editor (`placements.json`). É o que já funciona hoje.

**Exceção: cadeiras.** Como o personagem senta nelas, toda cadeira precisa do
**assento na mesma altura**, alinhado ao pivô de assento. Sem isso o boneco flutua ou
afunda a cada troca de cadeira.

---

## 5. O quarto em camadas

Hoje `base_room.png` é uma imagem só. Para permitir cor de parede, vira:

```
room_floor.png    piso              (não tintável)
room_walls.png    paredes           (TINTÁVEL)
room_shade.png    sombras e cantos  (por cima, opcional)
```

### Como tingir

`Image.tintColor` do RN substitui **todas** as cores e achata o sombreamento — não
serve. Blend modes (`multiply`) funcionam no web mas não no nativo.

**Abordagem escolhida:** camada de cor sólida por cima de `room_walls`, com opacidade
parcial, recortada pela própria silhueta da parede. Desloca o matiz preservando parte
do sombreamento.

**Limitação assumida e documentada:** o resultado é uma tintura, não repintura real.
Cores muito escuras ou muito saturadas vão achatar o volume. Se ficar insuficiente,
a alternativa é gerar 4-6 variantes de parede como assets — o que é aceitável, porque
parede não anima e não combina com nada.

Cor de parede não precisa de slot na loja: cabe como campo no perfil.

---

## 6. Sistema de animação

### 6.1 Formato

Um clipe é um conjunto de **trilhas por peça**, cada trilha com keyframes de
transformação. Sem quadros, sem imagens.

```json
"rig": {
  "pivots": { "neck": [0.500, 0.415], "shoulders": [0.500, 0.540], "seat": [0.500, 0.760] },
  "groups": {
    "headGroup":  { "parts": ["head", "hair", "accessory"], "pivot": "neck" },
    "torsoGroup": { "parts": ["outfit", "body"],            "pivot": "shoulders" },
    "seatGroup":  { "parts": ["chair", "headGroup", "torsoGroup"], "pivot": "seat" }
  }
},

"clips": {
  "typing": {
    "loop": true,
    "duration": 2400,
    "tracks": {
      "headGroup":  [ { "t": 0, "rot": 0 }, { "t": 1200, "rot": 1.2 }, { "t": 2400, "rot": 0 } ],
      "torsoGroup": [ { "t": 0, "ty": 0 }, { "t": 300, "ty": 0.004 }, { "t": 600, "ty": 0 } ]
    }
  },
  "swivel": {
    "loop": false,
    "duration": 1800,
    "tracks": {
      "seatGroup": [ { "t": 0, "rot": 0 }, { "t": 900, "rot": -18 }, { "t": 1800, "rot": 0 } ]
    }
  }
}
```

Propriedades por keyframe: `rot` (graus), `tx`/`ty` (fração do container),
`scale`, `opacity`. Interpolação `smoothstep`, como já se usa no `HoloFrame`.

### 6.2 Renderização

Extensão do `SceneRenderer`, sem dependência nova:

- Cada grupo é uma `Animated.View` com `transformOrigin` no pivô.
- Um relógio único (`rAF` ou `Animated.loop`) avança todos os clipes.
- Peças sem trilha ficam paradas — custo zero.
- Respeita `prefers-reduced-motion`: sem `reduced`, tudo estático.

### 6.3 Por que o balanço na cadeira é de graça

Girar cadeira e personagem **juntos**, como grupo, em ±18°, lê como "rodando na
cadeira" e custa zero geração.

Um giro de 360° mostraria a cadeira de frente e de lado — voltaria a exigir quadros de
cadeira **e** de personagem, multiplicando por variante. **Fora do escopo, por
decisão**, não por dificuldade.

---

## 7. Mascotes

Mascote é ator próprio, comprável, que se move pelo quarto.

**Recomendação de produto: mascotes que flutuam** — drone, fantasminha, orbe, robô
com propulsor. Justificativa técnica: flutuar dispensa ciclo de caminhada, ou seja,
**zero quadros**. Movimento = translação ao longo de um caminho + flutuação senoidal
+ espelho horizontal ao inverter a direção.

Um mascote com pernas exigiria folha de caminhada — é a única coisa neste documento
que realmente justificaria gerar quadros. Deixar para depois de o sistema estar de pé.

```json
"mascot": {
  "path": [[0.30, 0.72], [0.62, 0.70], [0.55, 0.80], [0.30, 0.72]],
  "speed": 0.045,
  "bob": { "amplitude": 0.012, "period": 1600 },
  "flipOnTurn": true
}
```

Caminho editado no editor visual, como o resto.

---

## 8. Banco de dados

Slots que já existem em `001` e nunca foram usados: `skin_tone`, `hair`, `outfit`,
`accessory`. **A Fase 2 já estava prevista no schema.**

Falta:

```sql
-- 005_mascot_and_room.sql (proposta)
-- slot novo 'mascot' na constraint de items
-- profiles.wall_color text  (hex, default null = padrão do quarto)
```

Pendências anteriores continuam de pé: `003_window_slot` e `004_username_signup`.

---

## 9. O que se aproveita do que existe

| Peça atual | Situação |
|---|---|
| `base_room.png` | Precisa ser **refeito em camadas** (piso/parede/sombra) |
| Mesa, monitor, teclado, mouse, ambiente, janela | **Integrais.** Cenário permanente |
| Cadeiras | Aproveitáveis, mas precisam ser **re-ancoradas** ao pivô de assento |
| `base_character.png` | Vira o **corpo base** e a referência de pose para todas as peças |
| `placements.json` + editor + `sync_sprites.py` | **Integrais.** Ganham campos de rig/clip |
| `SceneRenderer` | Ganha grupos animados; composição por âncora continua |

Ou seja: o que se perde é o `base_room` monolítico e a liberdade de gerar cadeira sem
padrão. O resto segue.

---

## 10. Ordem de implementação

Deliberadamente começa pelo que **não gasta crédito**, para validar a arquitetura
antes de comprar volume.

1. **Medir os pivôs reais** sobre o `base_character` atual e fixá-los no rig.
2. **Renderer de grupos + clipes**, animando as peças que já existem
   (`base_character` inteiro como um grupo só). Já dá para ver balanço e respiração.
3. **Balanço na cadeira e mascote flutuante**, usando sprite estático existente.
   → *Neste ponto o quarto já está vivo, com zero geração.*
4. **Quarto em camadas** + tintura de parede. Requer regerar o quarto.
5. **Primeira peça de personagem** (um cabelo) pelo contrato do §4, para provar que
   o canvas co-registrado funciona na prática.
6. Se o passo 5 fechar: gerar em volume. **Só aqui a assinatura se justifica.**

---

## 11. Riscos

| Risco | Gravidade | Mitigação |
|---|---|---|
| IA não co-registra as peças com precisão | **Alta** | Referência sempre anexada + `dx`/`dy` por peça no editor. Validar no passo 5 com UMA peça antes do lote |
| Tintura de parede achatar o volume | Média | Cair para 4-6 variantes de parede como asset |
| Cadeiras existentes fora do padrão de assento | Média | Re-ancorar no editor; se não bastar, regerar as 2 cadeiras |
| Custo de render com vários grupos animados | Baixa | Um relógio só; peça sem trilha não recalcula |
| Perda de identidade entre variantes geradas | Média | Contrato de prompt + revisar em lote pequeno |

---

## 12. Decisões registradas

- **Sem folhas de sprite para o personagem.** Personalização e quadros não convivem.
- **Braços pertencem à roupa** — separar antebraço dobra os assets sem ganho visível
  nesta câmera.
- **Câmera de costas é requisito**, não estética: é o que esconde rosto e mãos.
- **Giro de 360° na cadeira está fora**; balanço de ±18° entrega a leitura por zero.
- **Mascotes flutuam na v1** para evitar ciclo de caminhada.
- **Cor de pele é tintura**, não imagem.
