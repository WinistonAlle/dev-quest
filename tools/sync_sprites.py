#!/usr/bin/env python3
"""Regenera lib/game/spriteAssets.ts a partir de assets/sprites/.

Antes, cada sprite novo exigia dois passos manuais e propensos a erro: escrever
o require() no spriteAssets.ts e descobrir a largura/altura do PNG para o
cálculo de aspecto. Com inúmeros itens isso não escala.

Aqui a pasta é a fonte de verdade: varre assets/sprites/{slot}/*.png, lê as
dimensões do cabeçalho IHDR e escreve o arquivo inteiro. Metro exige require()
estático, por isso o registro é gerado como código e não montado em runtime.

Uso:
  python3 tools/sync_sprites.py           # escreve
  python3 tools/sync_sprites.py --check   # só confere se está atualizado (CI)
"""
import argparse
import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SPRITES = ROOT / 'assets' / 'sprites'
TARGET = ROOT / 'lib' / 'game' / 'spriteAssets.ts'

# pastas que não são slots de item
SKIP = {'_inbox', '_reference', 'base'}

HEADER = '''import type { ImageSourcePropType } from 'react-native';

// GERADO POR tools/sync_sprites.py — NÃO EDITE À MÃO.
// Para adicionar um sprite: coloque o PNG em assets/sprites/{slot}/ e rode
//   python3 tools/sync_sprites.py
//
// As dimensões vêm junto de propósito: Image.resolveAssetSource não existe no
// react-native-web, e sem width/height o aspecto sairia errado (a cena chegou a
// quebrar por isso). Guardando aqui, web e nativo calculam igual.

export interface SpriteAsset {
  src: ImageSourcePropType;
  w: number;
  h: number;
  /**
   * Sprite CO-REGISTRADO: retângulo que ele ocupava no canvas de origem, em
   * frações. Com isto o item se posiciona sozinho (left = x*lado, top = y*lado,
   * width = w*lado) — sem cx/by/w calibrados na mão e sem cálculo de aspecto.
   * Sprite sem `frame` é legado e ainda depende de âncora em placements.json.
   */
  frame?: { x: number; y: number; w: number; h: number };
}

'''


FRAME_KEY = b'habitexe:frame'


def png_size(path: Path) -> tuple[int, int]:
    data = path.read_bytes()[16:24]
    w, h = struct.unpack('>II', data)
    return w, h


def png_frame(path: Path) -> tuple[float, float, float, float] | None:
    """Quadro de origem (x, y, w, h em frações) gravado por process_sprite.py.

    Lido do chunk tEXt em vez de deduzido do tamanho do arquivo: sprite legado
    pode sair quadrado por coincidência, e adivinhar errado aqui poria o item no
    lugar errado da cena sem emitir nenhum aviso.
    """
    data = path.read_bytes()
    pos = 8  # pula a assinatura PNG
    while pos + 8 <= len(data):
        length = struct.unpack('>I', data[pos:pos + 4])[0]
        ctype = data[pos + 4:pos + 8]
        if ctype == b'IDAT':
            break  # chunks de texto vêm antes dos dados de imagem
        if ctype == b'tEXt':
            payload = data[pos + 8:pos + 8 + length]
            key, _, value = payload.partition(b'\x00')
            if key == FRAME_KEY:
                nums = [float(n) for n in value.decode('latin-1').split(',')]
                if len(nums) != 4:
                    raise SystemExit(f'{path.name}: quadro malformado: {value!r}')
                return tuple(nums)  # type: ignore[return-value]
        pos += 12 + length  # length + type + data + crc
    return None


def collect() -> tuple[list[tuple[str, str, int, int, bool]], dict[str, tuple[str, int, int, bool]]]:
    items: list[tuple[str, str, int, int, bool]] = []
    for slot_dir in sorted(SPRITES.iterdir()):
        if not slot_dir.is_dir() or slot_dir.name in SKIP:
            continue
        for png in sorted(slot_dir.glob('*.png')):
            w, h = png_size(png)
            items.append((png.stem, f'@/assets/sprites/{slot_dir.name}/{png.name}', w, h, png_frame(png)))

    base: dict[str, tuple[str, int, int, bool]] = {}
    base_dir = SPRITES / 'base'
    for key, filename in (('room', 'base_room.png'), ('character', 'base_character.png')):
        p = base_dir / filename
        if p.exists():
            w, h = png_size(p)
            base[key] = (f'@/assets/sprites/base/{filename}', w, h, png_frame(p))
    return items, base


def entry(path: str, w: int, h: int, frame) -> str:
    tail = ''
    if frame:
        x, y, fw, fh = frame
        tail = f', frame: {{ x: {x:.5f}, y: {y:.5f}, w: {fw:.5f}, h: {fh:.5f} }}'
    return f"{{ src: require('{path}'), w: {w}, h: {h}{tail} }}"


def render(items, base) -> str:
    out = [HEADER, 'const SPRITES: Record<string, SpriteAsset> = {\n']
    for key, path, w, h, frame in items:
        out.append(f'  {key}: {entry(path, w, h, frame)},\n')
    out.append('};\n\n')

    out.append('// Assets base fixos (não são itens).\n')
    out.append('export const BASE_SPRITES: { room: SpriteAsset | null; character: SpriteAsset | null } = {\n')
    for key in ('room', 'character'):
        if key in base:
            path, w, h, frame = base[key]
            out.append(f'  {key}: {entry(path, w, h, frame)},\n')
        else:
            out.append(f'  {key}: null,\n')
    out.append('};\n\n')

    out.append('export function getSprite(assetKey: string): SpriteAsset | null {\n')
    out.append('  return SPRITES[assetKey] ?? null;\n}\n\n')
    out.append('/** Todas as chaves registradas — usado por testes e pelo editor de cena. */\n')
    out.append('export const SPRITE_KEYS: string[] = Object.keys(SPRITES);\n')
    return ''.join(out)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('--check', action='store_true', help='falha se o arquivo estiver desatualizado')
    args = ap.parse_args()

    items, base = collect()
    content = render(items, base)

    if args.check:
        current = TARGET.read_text(encoding='utf-8') if TARGET.exists() else ''
        if current != content:
            print('spriteAssets.ts DESATUALIZADO — rode: python3 tools/sync_sprites.py')
            sys.exit(1)
        print(f'ok: {len(items)} sprites registrados, arquivo atualizado')
        return

    TARGET.write_text(content, encoding='utf-8')
    n_reg = sum(1 for *_, frame in items if frame)
    print(f'ok: {TARGET.relative_to(ROOT)} — {len(items)} sprites '
          f'({n_reg} co-registrados, {len(items) - n_reg} legados) + {len(base)} base')
    for key, _, w, h, frame in items:
        print(f'  {key:24} {w}x{h:<5} {"co-registrado" if frame else "legado"}')


if __name__ == '__main__':
    main()
