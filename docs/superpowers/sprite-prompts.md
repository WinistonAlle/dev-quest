# Pacote de Prompts — Sprites do Dev Quest (Fase 1)

## Como usar (leia antes de gerar)

1. **Em TODA geração, anexe a imagem de referência:** `assets/sprites/_reference/master-scene.png`. Ela trava o estilo, o ângulo e a paleta.
2. **Formato:** imagem quadrada (1:1), na maior resolução disponível, PNG.
3. **Fundo:** os prompts pedem fundo verde liso (#00FF00). NÃO peça fundo transparente — o modelo desenha uma transparência falsa. O verde liso eu removo localmente.
4. **Sem sombra no chão:** a sombra é adicionada pelo app, programaticamente, pra ficar consistente entre todos os itens.
5. **Um item por imagem.** Se vier objeto extra, gere de novo.
6. **Salve cada PNG com o nome exato indicado** em `assets/sprites/_inbox/` (crie a pasta se não existir). Depois me avise que eu processo o lote.
7. Se o resultado vier com ângulo muito diferente da referência, gere de novo reforçando: *"exact same isometric camera angle as the reference image"*.

**Prefixo padrão de todo prompt (já incluído abaixo):**
> Using the attached reference image's exact art style, isometric camera angle, color palette and lighting: [ITEM]. Completely isolated on a plain, uniform, flat bright green background (#00FF00) — no gradients, no floor, no walls, no other objects, no ground shadow. Stylized 3D Blender-style render, deep navy/purple night palette with subtle rim lighting. Square image.

---

## LOTE 1 — Cena default (prioridade máxima: 8 imagens)

Com este lote a home inteira já renderiza com sprites reais.

### `base_room.png` — Sala vazia (asset base fixo) — ⚠️ SEM JANELA
> Using the attached reference image's exact art style, isometric camera angle, color palette and lighting: the empty room only — the same two dark navy walls and dark floor in isometric diorama view, and nothing else. CRITICAL: completely bare solid walls — NO window, no furniture, no desk, no chair, no shelf, no neon sign, no plant, no decorations of any kind. Isolated on a plain, uniform, flat bright green background (#00FF00). Stylized 3D Blender-style render. Square image.

### `base_character.png` — Personagem base (dev sentado, sem cadeira)
> Using the attached reference image's exact art style, isometric camera angle, color palette and lighting: only the young developer character from the reference image, in the exact same seated pose viewed from behind — wearing a dark hoodie and black headphones, arms reaching forward as if typing. CRITICAL: no chair, no desk, no keyboard, no other objects — only the seated person floating in the seated pose. Isolated on a plain, uniform, flat bright green background (#00FF00), no ground shadow. Stylized 3D Blender-style render. Square image.

### `chair_simple.png` — Cadeira Simples
> [prefixo] a cheap simple office chair — flat gray fabric seat and backrest, thin black plastic frame, basic five-wheel base, no armrests, slightly worn look. [resto do prefixo]

### `desk_basic.png` — Mesa Básica
> [prefixo] a small plain wooden desk — light pine wood tabletop, four thin straight wooden legs, no drawers, simple and cheap student desk. [resto do prefixo]

### `monitor_crt.png` — Monitor CRT
> [prefixo] a chunky retro CRT computer monitor from the 1990s — beige slightly yellowed plastic, deep cube-shaped back, small curved dark screen showing glowing green terminal text. [resto do prefixo]

### `keyboard_membrane.png` — Teclado Membrana
> [prefixo] a plain cheap office membrane keyboard — dark gray plastic, flat keys, no backlight, slightly tilted as if lying on a desk. [resto do prefixo]

### `periph_simple_mouse.png` — Mouse Simples
> [prefixo] a plain gray office computer mouse on a simple dark rectangular mousepad. [resto do prefixo]

### `env_messy.png` — Quarto Bagunçado (decoração)
> [prefixo] a small set of messy room clutter arranged loosely: an open pizza box, two crushed energy drink cans, scattered papers and a crumpled paper ball. [resto do prefixo]

### `window_round.png` — Janela Redonda (item do slot novo `window`)
> Using the attached reference image's exact art style, isometric camera angle, color palette and lighting: only the round porthole window from the reference image — a circular window with a thick dark frame, glass showing a plain dark night sky, mounted at the exact same wall angle/perspective as the round window in the reference image. No wall around it, just the window itself. Isolated on a plain, uniform, flat bright green background (#00FF00). Stylized 3D Blender-style render. Square image.

*(O conteúdo do vidro não importa muito — eu recorto a área do vidro localmente; o céu/clima é renderizado pelo app por trás da moldura.)*

---

## LOTE 2 — Upgrades comuns (7 imagens + 2 janelas)

### `window_panoramic.png` — Janela Panorâmica
> Using the attached reference image's exact art style, isometric camera angle, color palette and lighting: a wide panoramic rectangular window with a thin dark metal frame divided into two large glass panes, glass showing a plain dark night sky, mounted at the exact same wall angle/perspective as the round window in the reference image. No wall around it, just the window itself. Isolated on a plain, uniform, flat bright green background (#00FF00). Stylized 3D Blender-style render. Square image.

### `window_neon.png` — Janela Neon (Plus, pode ficar pro Lote 3)
> Using the attached reference image's exact art style, isometric camera angle, color palette and lighting: a hexagonal sci-fi window with a glowing cyan and magenta neon trim around its dark frame, glass showing a plain dark night sky, mounted at the exact same wall angle/perspective as the round window in the reference image. No wall around it, just the window itself. Isolated on a plain, uniform, flat bright green background (#00FF00). Stylized 3D Blender-style render. Square image.

### `chair_gamer.png` — Cadeira Gamer
> [prefixo] a red and black racing-style gaming chair with high backrest, side bolsters, armrests and five-wheel base — same chair style as in the reference image. [resto do prefixo]

### `desk_normal.png` — Mesa Normal
> [prefixo] a solid dark wood desk with a drawer unit on one side, sturdy legs, clean modern look — same desk style as in the reference image. [resto do prefixo]

### `monitor_24.png` — Monitor 24"
> [prefixo] a modern slim 24-inch flat computer monitor on a simple metal stand, thin bezels, screen showing a dark code editor with colorful syntax highlighting. [resto do prefixo]

### `keyboard_mechanical.png` — Teclado Mecânico
> [prefixo] a mechanical keyboard with white backlit keycaps and a brushed aluminum frame, slightly tilted as if lying on a desk. [resto do prefixo]

### `periph_gaming_mouse.png` — Mouse Gamer
> [prefixo] an angular RGB gaming mouse with a glowing logo, on a large dark mousepad with a glowing RGB edge. [resto do prefixo]

### `env_plant.png` — Planta no Canto (decoração)
> [prefixo] a leafy monstera plant in a terracotta pot next to a tiny cactus in a small pot — same plant style as in the reference image. [resto do prefixo]

### `acc_headphones.png` — (reserva Fase 2, gere se sobrar paciência)
> [prefixo] a pair of black over-ear headphones with subtle cyan LED accent. [resto do prefixo]

---

## LOTE 3 — Itens premium/Plus (6 imagens)

### `chair_herman_miller.png` — Herman Miller
> [prefixo] a premium ergonomic mesh office chair in the style of a Herman Miller Aeron — black breathable mesh seat and back, polished aluminum frame, sleek silhouette. [resto do prefixo]

### `desk_standing.png` — Mesa em Pé
> [prefixo] a premium height-adjustable standing desk raised high — dark wood tabletop with a glowing cyan LED strip under the edge, sleek black metal motorized legs. [resto do prefixo]

### `monitor_ultrawide.png` — Monitor Ultrawide
> [prefixo] a premium curved ultrawide monitor with ultra-thin bezels on a sleek stand, screen glowing with a colorful code editor with multiple panels, subtle RGB glow strip behind it — same monitor style as in the reference image. [resto do prefixo]

### `keyboard_custom_rgb.png` — Teclado Custom RGB
> [prefixo] a premium custom mechanical keyboard with vibrant rainbow per-key RGB lighting and a coiled aviator cable, slightly tilted as if lying on a desk. [resto do prefixo]

### `periph_stream_deck.png` — Stream Deck
> [prefixo] a small streaming control deck on an angled stand, with a grid of 15 glowing colorful LCD buttons. [resto do prefixo]

### `env_pro_lighting.png` — Pro Lighting (decoração)
> [prefixo] a set of two RGB light bars glowing cyan and magenta on small stands, plus a glowing pink neon sign shaped like code brackets </> — same neon style as in the reference image. [resto do prefixo]

---

## Checklist de status

| Arquivo | Lote | Gerado | Processado | QA |
|---|---|---|---|---|
| base_room.png (SEM janela) | 1 | ☐ | ☐ | ☐ |
| base_character.png | 1 | ☐ | ☐ | ☐ |
| window_round.png | 1 | ☐ | ☐ | ☐ |
| window_panoramic.png | 2 | ☐ | ☐ | ☐ |
| window_neon.png | 3 | ☐ | ☐ | ☐ |
| chair_simple.png | 1 | ☐ | ☐ | ☐ |
| desk_basic.png | 1 | ☐ | ☐ | ☐ |
| monitor_crt.png | 1 | ☐ | ☐ | ☐ |
| keyboard_membrane.png | 1 | ☐ | ☐ | ☐ |
| periph_simple_mouse.png | 1 | ☐ | ☐ | ☐ |
| env_messy.png | 1 | ☐ | ☐ | ☐ |
| chair_gamer.png | 2 | ☐ | ☐ | ☐ |
| desk_normal.png | 2 | ☐ | ☐ | ☐ |
| monitor_24.png | 2 | ☐ | ☐ | ☐ |
| keyboard_mechanical.png | 2 | ☐ | ☐ | ☐ |
| periph_gaming_mouse.png | 2 | ☐ | ☐ | ☐ |
| env_plant.png | 2 | ☐ | ☐ | ☐ |
| chair_herman_miller.png | 3 | ☐ | ☐ | ☐ |
| desk_standing.png | 3 | ☐ | ☐ | ☐ |
| monitor_ultrawide.png | 3 | ☐ | ☐ | ☐ |
| keyboard_custom_rgb.png | 3 | ☐ | ☐ | ☐ |
| periph_stream_deck.png | 3 | ☐ | ☐ | ☐ |
| env_pro_lighting.png | 3 | ☐ | ☐ | ☐ |
