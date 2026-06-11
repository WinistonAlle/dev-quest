#!/usr/bin/env python3
"""Processa sprites gerados por IA para uso no app.

Pipeline: chroma-key (fundo verde #00FF00) -> recorte de vidro opcional ->
trim do bbox de alpha -> resize (altura max 512) -> PNG otimizado.

Uso:
  python3 tools/process_sprite.py IN.png OUT.png
  python3 tools/process_sprite.py IN.png OUT.png --glass "ellipse:512,400,180,200"
  python3 tools/process_sprite.py IN.png OUT.png --glass "rect:300,200,400,300,40"

Coordenadas do --glass são em pixels da imagem ORIGINAL (antes do trim).
"""
import argparse
import numpy as np
from PIL import Image, ImageDraw

MAX_HEIGHT = 512
CHROMA_G_MIN = 180  # só verdes berrantes (fundo chroma) são removidos

def chroma_key(img: Image.Image) -> Image.Image:
    rgba = np.array(img.convert('RGBA'), dtype=np.int16)
    r, g, b = rgba[..., 0], rgba[..., 1], rgba[..., 2]
    green_mask = (g > CHROMA_G_MIN) & (g > r * 1.4) & (g > b * 1.4)
    rgba[..., 3] = np.where(green_mask, 0, rgba[..., 3])
    # despill: só pixels encostados no fundo removido (dilatação de 2px),
    # para não dessaturar verdes legítimos do sprite (ex.: folhas de planta)
    near = green_mask.copy()
    for _ in range(2):
        shifted = near.copy()
        shifted[1:, :] |= near[:-1, :]
        shifted[:-1, :] |= near[1:, :]
        shifted[:, 1:] |= near[:, :-1]
        shifted[:, :-1] |= near[:, 1:]
        near = shifted
    spill = (~green_mask) & near & (g > r) & (g > b)
    rgba[..., 1] = np.where(spill, np.maximum(r, b), g)
    return Image.fromarray(rgba.astype(np.uint8), 'RGBA')

def cut_glass(img: Image.Image, spec: str) -> Image.Image:
    kind, _, rest = spec.partition(':')
    nums = [int(n) for n in rest.split(',')]
    mask = Image.new('L', img.size, 255)
    draw = ImageDraw.Draw(mask)
    if kind == 'ellipse':
        cx, cy, rx, ry = nums
        draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=0)
    elif kind == 'rect':
        x, y, w, h, radius = nums
        draw.rounded_rectangle([x, y, x + w, y + h], radius=radius, fill=0)
    else:
        raise SystemExit(f'glass spec desconhecida: {kind}')
    rgba = np.array(img.convert('RGBA'))
    rgba[..., 3] = np.minimum(rgba[..., 3], np.array(mask))
    return Image.fromarray(rgba, 'RGBA')

def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument('input')
    p.add_argument('output')
    p.add_argument('--glass', default=None)
    args = p.parse_args()

    img = Image.open(args.input)
    img = chroma_key(img)
    if args.glass:
        img = cut_glass(img, args.glass)
    bbox = img.getbbox()
    if bbox is None:
        raise SystemExit('imagem ficou 100% transparente — chroma key comeu tudo?')
    img = img.crop(bbox)
    if img.height > MAX_HEIGHT:
        w = round(img.width * MAX_HEIGHT / img.height)
        img = img.resize((w, MAX_HEIGHT), Image.LANCZOS)
    img.save(args.output, 'PNG', optimize=True)
    print(f'ok: {args.output} {img.size[0]}x{img.size[1]}')

if __name__ == '__main__':
    main()
