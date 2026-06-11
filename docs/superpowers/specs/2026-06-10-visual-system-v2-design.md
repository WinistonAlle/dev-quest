# Spec — Sistema Visual v2: Sprites de IA (Sub-projeto 2)

**Data:** 2026-06-10
**Status:** Aguardando aprovação do usuário
**Substitui:** o antigo "Plano 4" (LPC pixel art) — decisão do usuário de abandonar pixel art.

## Identidade visual (aprovada pelo usuário)

Diorama isométrico 3D estilizado (estilo "render Blender"), sala de dev à noite, paleta navy/roxo profundo com acentos vibrantes de ciano, magenta e dourado, iluminação RGB como protagonista (LED sob a mesa, neon `</>` na parede, fans do gabinete, teclado retroiluminado).

**Referência-mestre:** `assets/sprites/_reference/master-scene.png` (gerada via MCP Higgsfield, job `3146b906-326f-4c06-b26a-38ddb1376361`, modelo nano_banana_pro). Toda geração de sprite usa essa imagem como referência de estilo.

## Prova de conceito (validada em 2026-06-10)

Pipeline testado de ponta a ponta com a cadeira gamer:
1. `generate_image` (nano_banana_pro) com a cena master como media de referência + prompt pedindo o item isolado → estilo e ângulo consistentes. **Atenção:** o modelo desenha um xadrez de "transparência falsa" — o PNG sai RGB sem alpha.
2. `remove_background` sobre o job → PNG RGBA real (88% transparente, recorte limpo). `assets/sprites/_reference/poc-chair-cutout.png`.

**Custo medido:** ~3 créditos por sprite finalizado (2 geração + 1 recorte), fora retentativas.

## Decisões de arquitetura

### 1. Tudo sprite de IA (decisão do usuário)
Cada item do catálogo vira um PNG com alpha gerado por IA. Sem pixel art, sem LPC, sem desenho vetorial manual para itens.

### 2. Fase 1 = setup; avatar customizável fica para a Fase 2 (decisão do usuário)
- **Fase 1 (esta spec):** os 6 slots de setup (`monitor`, `keyboard`, `chair`, `desk`, `environment`, `peripherals`) ganham sprites por item, pois são objetos espacialmente disjuntos. O personagem é **um sprite base fixo** (dev sentado, gerado no mesmo estilo), não customizável.
- **Fase 2 (fora desta spec):** customização do avatar (`skin_tone`, `hair`, `outfit`, `accessory`) — exige resolver alinhamento de overlays sobre o personagem.
- **Loja na Fase 1:** a categoria AVATAR fica oculta (filtro no `shop.tsx`); os itens de avatar permanecem no banco, intactos.

### 3. Geração em dev-time, assets bundled
O MCP só existe nas sessões de chat — o app **nunca** chama IA em runtime. Sprites são gerados comigo em sessão, passam por QA manual, são normalizados e commitados no repo em `assets/sprites/{slot}/{asset_key}.png`. Mapeamento estático `asset_key → require(...)` em `lib/game/spriteAssets.ts` (require estático é obrigatório no Metro bundler).

### 4. Geração manual pelo usuário no Gemini (decisão de 2026-06-10)
O usuário tem assinatura do Gemini (nano banana) e gera as imagens manualmente a partir do pacote de prompts em `docs/superpowers/sprite-prompts.md`, anexando `assets/sprites/_reference/master-scene.png` como referência de estilo em cada geração. Os PNGs gerados são salvos em `assets/sprites/_inbox/{asset_key}.png`; o processamento (remoção de fundo LOCAL via chroma-key/rembg — sem custo de créditos —, trim, resize, registro) é feito por mim em sessão. O MCP Higgsfield fica como alternativa (custa ~3 créditos/sprite). O renderer tem fallback (ver §Fallback), então o app funciona com o catálogo parcialmente gerado em qualquer momento.

### 5. Slot `environment` = overlays de decoração sobre sala-base fixa
A sala (paredes + piso) é um asset base fixo (`base_room`), não um item — **sem janela** (ver §6). Os itens de environment do catálogo ("Quarto Bagunçado", "Planta no Canto", "Pro Lighting") são sprites de decoração sobrepostos à sala-base — consistente com os nomes já seedados no banco.

### 6. Slot novo: `window` — janela comprável (decisão de 2026-06-11)
A sala-base tem parede lisa; janelas são itens compráveis num slot novo `window`. Exige: migração SQL (seed de itens window; conferir se `items.slot`/`equipped_items.slot` têm constraint a atualizar), `Slot` em `lib/game/types.ts`, label na loja e entrada no layout map. Sem janela equipada = parede lisa (estado zero válido). Variantes iniciais: Janela Redonda (barata), Janela Panorâmica, Janela Neon (Plus).

### 7. Vista dinâmica: horário + clima real (decisão de 2026-06-11)
A vista da janela reage ao mundo real. Arquitetura que evita explosão combinatória (janelas × horários × climas):
- **Moldura** = sprite de IA por tipo de janela; a área do vidro é recortada localmente (máscara de alpha por asset, definida no processamento com PIL e registrada no layout map).
- **Céu/vista** = camada renderizada por código atrás da moldura: gradiente por fase do dia (manhã/dia/entardecer/noite, via relógio do dispositivo), sol/lua/estrelas, silhueta de cidade compartilhada.
- **Clima** = efeitos animados em código clipados ao vidro: chuva, neve, nuvens, relâmpago ocasional. Fonte: Open-Meteo (gratuita, sem chave) + geolocalização com permissão; fallback se negada/offline = céu limpo (ou seleção manual futura). Cache do clima por ~30 min.
- A identidade noturna RGB da SALA não muda com o horário — só a vista e um leve tint ambiente; relighting completo exigiria regerar todos os sprites e fica fora de escopo.

## Componentes

### `SceneRenderer` (evolução do AvatarRenderer)
- Mantém a interface atual: `equippedMap: Map<Slot, string>` (string = `asset_key`).
- Container com aspecto fixo (1:1, dimensionado pelo prop `size` atual).
- Renderiza camadas `<Image>` empilhadas por `zIndex`, posicionadas por um **layout map** estático.
- Ordem de pintura (fundo → frente): `environment` (sala: piso+paredes+janela+neon) → `desk` → `monitor` → `keyboard` → `peripherals` → personagem base → `chair`.

### `lib/game/sceneLayout.ts`
Layout map: `Record<Slot, { x: number; y: number; width: number; zIndex: number }>` em coordenadas relativas (% do container), + overrides opcionais por `asset_key` (ex.: um monitor ultrawide mais largo que o padrão). Valores calibrados manualmente contra a cena master.

### `lib/game/spriteAssets.ts`
`const SPRITES: Record<string, ImageSourcePropType>` mapeando `asset_key` → `require('@/assets/sprites/...')`. Função `getSprite(assetKey): ImageSourcePropType | null` — `null` aciona o fallback.

### Fallback (migração incremental)
Item sem sprite gerado ainda → renderiza a caixa colorida atual (comportamento legado por slot). O app nunca quebra por asset faltando.

### Loja
- Card de item usa o mesmo sprite (`getSprite`) em miniatura; sem sprite → placeholder atual (asset_key em texto).
- Categoria AVATAR oculta na Fase 1.

### Efeitos de luz (toque de vida, escopo mínimo)
Uma camada de overlay no `SceneRenderer` com 2 glows animados (opacidade pulsando via `Animated`): LED da mesa (ciano) e neon da parede (magenta). Implementação com `View`s semi-transparentes posicionadas pelo layout map — sem dependência nova. Animações ricas ficam pro sub-projeto 3 (UX).

## Pipeline de geração (documentado para reprodução em qualquer sessão)

1. **Prompt padrão por item:** referência = master scene (job `3146b906-...` ou re-upload de `assets/sprites/_reference/master-scene.png` via `media_import_url`); template: *"Using the reference image's exact art style, isometric camera angle, color palette and lighting: [DESCRIÇÃO DO ITEM] only, isolated on a plain solid dark background. Same stylized 3D Blender-look render. No floor, no walls, no other objects. Clean cutout sprite for a video game."* (fundo sólido, não pedir transparência — ela vem da etapa 2).
2. **`remove_background`** no job gerado.
3. **Normalização local** (script `tools/normalize_sprite.py`, Python/PIL): trim do bbox de alpha, redimensionar para altura máx. 512px, salvar PNG otimizado em `assets/sprites/{slot}/{asset_key}.png`.
4. **QA manual:** ângulo compatível com a cena? paleta consistente? escala plausível? → senão, regenerar (1 retry orçado por item).
5. **Calibração:** ajustar entrada do item no layout map / override de `asset_key`.
6. **Registro:** atualizar `spriteAssets.ts` + checklist de lote em `docs/superpowers/sprites-checklist.md` (status por item: pendente/gerado/QA-ok).

## Critérios de sucesso

- Cena da home composta por sprites reais para os itens default de todos os slots de setup + personagem base, com glows pulsando.
- Trocar item equipado na loja troca o sprite na cena imediatamente.
- Thumbnails da loja exibindo os sprites gerados.
- Itens sem sprite caem no fallback sem erro.
- `npx jest` e `npx tsc --noEmit` verdes; app web bootando.

## Fora de escopo

- Customização do avatar (Fase 2).
- Animações além dos 2 glows (sub-projeto 3).
- Supabase Storage para sprites (bundled basta no MVP; revisitar se o bundle passar de ~8 MB).
- Badges de conquista gerados por IA (podem entrar como lote extra quando houver créditos).
