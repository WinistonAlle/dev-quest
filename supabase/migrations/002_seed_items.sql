-- 002_seed_items.sql
-- Seed do catálogo inicial de itens (setup + avatar)

INSERT INTO items (name, slot, item_type, price_coins, required_level, is_plus, asset_key, sort_order) VALUES

-- SETUP: monitor
('Monitor CRT',        'monitor', 'setup',  50,  1, false, 'monitor_crt',       10),
('Monitor 24"',        'monitor', 'setup', 150,  3, false, 'monitor_24',        20),
('Monitor Ultrawide',  'monitor', 'setup', 300,  5, true,  'monitor_ultrawide', 30),

-- SETUP: keyboard
('Teclado Membrana',   'keyboard', 'setup',  30,  1, false, 'keyboard_membrane',   10),
('Teclado Mecanico',   'keyboard', 'setup', 100,  2, false, 'keyboard_mechanical', 20),
('Teclado Custom RGB', 'keyboard', 'setup', 250,  4, true,  'keyboard_custom_rgb', 30),

-- SETUP: chair
('Cadeira Simples',    'chair', 'setup',  40,  1, false, 'chair_simple',        10),
('Cadeira Gamer',      'chair', 'setup', 120,  3, false, 'chair_gamer',         20),
('Herman Miller',      'chair', 'setup', 400,  6, true,  'chair_herman_miller', 30),

-- SETUP: desk
('Mesa Basica',        'desk', 'setup',  60,  1, false, 'desk_basic',    10),
('Mesa Normal',        'desk', 'setup',  80,  2, false, 'desk_normal',   20),
('Mesa em Pe',         'desk', 'setup', 350,  5, true,  'desk_standing', 30),

-- SETUP: environment
('Quarto Baguncado',   'environment', 'setup',   0,  1, false, 'env_messy',        10),
('Planta no Canto',    'environment', 'setup',  70,  2, false, 'env_plant',        20),
('Pro Lighting',       'environment', 'setup', 200,  4, true,  'env_pro_lighting', 30),

-- SETUP: peripherals
('Mouse Simples',      'peripherals', 'setup',  20,  1, false, 'periph_simple_mouse', 10),
('Mouse Gamer',        'peripherals', 'setup',  90,  3, false, 'periph_gaming_mouse', 20),
('Stream Deck',        'peripherals', 'setup', 280,  5, true,  'periph_stream_deck',  30),

-- AVATAR: skin_tone
('Tom de Pele 1',      'skin_tone', 'avatar',  0,  1, false, 'tone_1', 10),
('Tom de Pele 2',      'skin_tone', 'avatar',  0,  1, false, 'tone_2', 20),
('Tom de Pele 3',      'skin_tone', 'avatar',  0,  1, false, 'tone_3', 30),

-- AVATAR: hair
('Cabelo Basico',      'hair', 'avatar',  0,  1, false, 'hair_basic', 10),
('Cabelo Espetado',    'hair', 'avatar', 50,  2, false, 'hair_spiky', 20),

-- AVATAR: outfit
('Camiseta',           'outfit', 'avatar',   0,  1, false, 'outfit_tshirt',        10),
('Moletom',            'outfit', 'avatar',  30,  1, false, 'outfit_hoodie',        20),
('Moletom Python',     'outfit', 'avatar', 150,  3, true,  'outfit_hoodie_python', 30),

-- AVATAR: accessory
('Oculos',             'accessory', 'avatar',  20,  1, false, 'acc_glasses',    10),
('Headphones',         'accessory', 'avatar',  60,  2, false, 'acc_headphones', 20);
