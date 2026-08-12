-- 007_scene_layout.sql
-- Arranjo do setup escolhido pelo usuário.
--
-- Guarda DESLOCAMENTO por slot, não posição absoluta: todo sprite atual é
-- co-registrado e se posiciona pelo próprio frame, então gravar cx/by trocaria
-- o modo de renderização e o item pularia de lugar no primeiro toque.
--
-- Formato: { "chair": { "dx": 0.02, "dy": -0.01 }, ... }
-- jsonb (não json) para comparação e indexação futuras sem reparse.

alter table public.profiles
  add column if not exists scene_layout jsonb;
