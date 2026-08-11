#!/usr/bin/env python3
"""Servidor do editor de cena.

O editor precisa de três coisas que um http.server estático não dá:
  1. listar os sprites que existem de verdade (com suas dimensões);
  2. servir os PNGs direto de assets/ (antes havia cópias em public/_preview/,
     que saíam de sincronia com os arquivos reais);
  3. GRAVAR o placements.json — sem isso, calibrar item vira copiar número à
     mão para dentro do código, que é o que não escala com inúmeros itens.

Uso:
  python3 tools/placement_server.py          # http://localhost:8095/_editor.html
  python3 tools/placement_server.py --port 9000

Rotas:
  GET  /api/sprites      lista slots, sprites e dimensões + o que já foi calibrado
  GET  /api/placements   conteúdo atual do placements.json
  PUT  /api/placements   grava (faz backup .bak antes)
  /assets/...            PNGs reais
  /...                   arquivos de public/
"""
import argparse
import json
import shutil
import struct
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
SPRITES = ROOT / 'assets' / 'sprites'
PLACEMENTS = SPRITES / 'placements.json'
SKIP = {'_inbox', '_reference', 'base'}


def png_size(path: Path) -> tuple[int, int]:
    w, h = struct.unpack('>II', path.read_bytes()[16:24])
    return w, h


def build_index() -> dict:
    placements = json.loads(PLACEMENTS.read_text(encoding='utf-8'))
    calibrated = set(placements.get('items', {}).keys())

    slots = []
    for slot_dir in sorted(SPRITES.iterdir()):
        if not slot_dir.is_dir() or slot_dir.name in SKIP:
            continue
        sprites = []
        for png in sorted(slot_dir.glob('*.png')):
            w, h = png_size(png)
            sprites.append({
                'key': png.stem,
                'url': f'/assets/sprites/{slot_dir.name}/{png.name}',
                'w': w, 'h': h,
                'calibrated': png.stem in calibrated,
            })
        if sprites:
            slots.append({'slot': slot_dir.name, 'sprites': sprites})

    base = {}
    for key, filename in (('room', 'base_room.png'), ('character', 'base_character.png')):
        p = SPRITES / 'base' / filename
        if p.exists():
            w, h = png_size(p)
            base[key] = {'url': f'/assets/sprites/base/{filename}', 'w': w, 'h': h}

    return {'slots': slots, 'base': base}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=str(PUBLIC), **kw)

    def log_message(self, fmt, *args):
        if '/api/' in (self.path or ''):
            super().log_message(fmt, *args)

    def _json(self, payload, code=200):
        body = json.dumps(payload, ensure_ascii=False, indent=2).encode('utf-8')
        self.send_response(code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(body)

    def translate_path(self, path):
        # PNGs saem de assets/ — nada de cópias em public/_preview/
        clean = path.split('?', 1)[0].split('#', 1)[0]
        if clean.startswith('/assets/'):
            return str(ROOT / clean.lstrip('/'))
        return super().translate_path(path)

    def do_GET(self):
        if self.path.startswith('/api/sprites'):
            return self._json(build_index())
        if self.path.startswith('/api/placements'):
            return self._json(json.loads(PLACEMENTS.read_text(encoding='utf-8')))
        return super().do_GET()

    def do_PUT(self):
        if not self.path.startswith('/api/placements'):
            return self._json({'error': 'rota desconhecida'}, 404)
        length = int(self.headers.get('Content-Length', 0))
        try:
            payload = json.loads(self.rfile.read(length).decode('utf-8'))
        except json.JSONDecodeError as e:
            return self._json({'error': f'json inválido: {e}'}, 400)

        if 'slots' not in payload or 'items' not in payload:
            return self._json({'error': 'faltam as chaves slots/items'}, 400)

        shutil.copyfile(PLACEMENTS, PLACEMENTS.with_suffix('.json.bak'))
        PLACEMENTS.write_text(
            json.dumps(payload, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(f'  gravado: {len(payload["items"])} itens calibrados')
        return self._json({'ok': True, 'items': len(payload['items'])})


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('--port', type=int, default=8095)
    args = ap.parse_args()
    srv = ThreadingHTTPServer(('127.0.0.1', args.port), Handler)
    print(f'editor de cena: http://localhost:{args.port}/_editor.html')
    print(f'grava em: {PLACEMENTS.relative_to(ROOT)}')
    srv.serve_forever()


if __name__ == '__main__':
    main()
