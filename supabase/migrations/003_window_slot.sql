-- 003_window_slot.sql
-- Slot novo 'window': janela vira item comprável (sala-base não tem janela)

alter table items drop constraint items_slot_check;
alter table items add constraint items_slot_check check (slot in (
  'monitor', 'keyboard', 'chair', 'desk', 'environment', 'peripherals', 'window',
  'skin_tone', 'hair', 'outfit', 'accessory'
));

insert into items (name, slot, item_type, price_coins, required_level, is_plus, asset_key, sort_order) values
  ('Janela Redonda',     'window', 'setup',  50, 1, false, 'window_round',      10),
  ('Janela Panoramica',  'window', 'setup', 180, 3, false, 'window_panoramic',  20),
  ('Janela Neon',        'window', 'setup', 320, 5, true,  'window_neon',       30);
