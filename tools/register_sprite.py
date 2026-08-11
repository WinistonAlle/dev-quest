#!/usr/bin/env python3
"""Converte um sprite LEGADO em CO-REGISTRADO, sem regerar arte e sem perder pixel.

Não mexe na imagem: calcula o retângulo que placements.json já manda para aquele
item e grava esse quadro nos metadados do PNG. Os pixels ficam byte a byte os
mesmos, então a cena renderiza IDÊNTICA — o que muda é que o item passa a
carregar o próprio enquadramento e some da calibração manual.

(A primeira versão disto redesenhava o sprite dentro de um canvas 512x512. Era
errado: um item pequeno perdia a maior parte da sua resolução — a janela caiu de
398px de largura para 82px — e cada item passaria a custar um canvas inteiro de
memória. Gravar o quadro como metadado dá o mesmo resultado sem os dois custos.)

Para que serve: migrar item a item sem parar o app. Sprite co-registrado e
sprite legado convivem na mesma cena (o renderer decide pela marca no PNG), e a
conversão é reversível — o arquivo legado continua no git.

O que NÃO faz: consertar a arte. Se a calibração atual de um item está errada,
converter só congela o erro; esse item precisa ser regerado dentro da cena de
referência. Converter vale para o que já está no lugar certo.

Uso:
  python3 tools/register_sprite.py window_round window          # escreve
  python3 tools/register_sprite.py window_round window --out /tmp/x.png
"""
import argparse
import json
import sys
from pathlib import Path

from PIL import Image
from PIL.PngImagePlugin import PngInfo

ROOT = Path(__file__).resolve().parent.parent
SPRITES = ROOT / 'assets' / 'sprites'
PLACEMENTS = SPRITES / 'placements.json'

FRAME_KEY = 'habitexe:frame'


def placement_for(data: dict, slot: str, asset_key: str) -> dict:
    """Padrão do slot com o ajuste do item por cima — mesma regra do getPlacement()."""
    base = data['slots'].get(slot)
    if base is None:
        raise SystemExit(f'slot desconhecido: {slot}')
    return {**base, **data.get('items', {}).get(asset_key, {})}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('asset_key', help='ex.: window_round')
    ap.add_argument('slot', help='ex.: window (use "character" para o base_character)')
    ap.add_argument('--out', default=None, help='destino alternativo (padrão: sobrescreve o sprite)')
    args = ap.parse_args()

    data = json.loads(PLACEMENTS.read_text(encoding='utf-8'))

    if args.slot == 'character':
        src = SPRITES / 'base' / 'base_character.png'
        place = data['character']
    else:
        src = SPRITES / args.slot / f'{args.asset_key}.png'
        place = placement_for(data, args.slot, args.asset_key)

    if not src.exists():
        raise SystemExit(f'sprite não encontrado: {src}')
    if place.get('rot') or place.get('flip'):
        raise SystemExit('item com rot/flip: converta pelo editor visual, não por aqui')

    img = Image.open(src)

    # mesma matemática do placeSprite() em SceneRenderer.tsx, só que em frações
    w = place['w']
    h = w * img.height / img.width
    x = place['cx'] - w / 2
    y = (place['by'] - h) if place.get('anchor', 'bottom') == 'bottom' else (place['by'] - h / 2)

    meta = PngInfo()
    meta.add_text(FRAME_KEY, ','.join(f'{v:.5f}' for v in (x, y, w, h)))

    out = Path(args.out) if args.out else src
    img.save(out, 'PNG', optimize=True, pnginfo=meta)
    print(f'ok: {out} {img.width}x{img.height} [co-registrado]')
    print(f'   quadro: x={x:.4f} y={y:.4f} w={w:.4f} h={h:.4f}')
    if not args.out:
        print('   rode agora: python3 tools/sync_sprites.py')


if __name__ == '__main__':
    main()
