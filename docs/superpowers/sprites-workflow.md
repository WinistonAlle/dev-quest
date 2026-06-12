# Workflow — processar sprites do inbox

Para cada PNG que o usuário coloca em `assets/sprites/_inbox/{asset_key}.png`:

1. Processar: `python3 tools/process_sprite.py assets/sprites/_inbox/KEY.png assets/sprites/{slot}/KEY.png`
   - Janelas: adicionar `--glass "ellipse:cx,cy,rx,ry"` (medir o vidro na imagem original; rect para panorâmica).
2. Registrar em `lib/game/spriteAssets.ts` (SPRITES ou BASE_SPRITES para base_room/base_character).
3. QA visual: `npx expo start --web` → conferir posição/escala na home; ajustar a entrada do slot em `lib/game/sceneLayout.ts` (e GLASS_RECTS para janelas).
4. Atualizar o checklist em `docs/superpowers/sprite-prompts.md` (colunas Processado/QA).
5. Apagar o arquivo do `_inbox` e commitar: `git add -A assets/sprites lib/game && git commit -m "feat: add SLOT sprite KEY"`.
