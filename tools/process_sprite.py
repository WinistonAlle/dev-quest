#!/usr/bin/env python3
"""Processa sprites gerados por IA para uso no app.

DOIS MODOS, e a diferença entre eles é a decisão mais importante do pipeline.

--registered (CO-REGISTRADO, use este para tudo que for novo)
  chroma-key -> vidro opcional -> trim -> grava O QUADRO DE ORIGEM no PNG.

  O recorte continua (senão cada item carregaria um canvas inteiro: 20 itens a
  1024x1024 RGBA são ~80MB decodificados, e um objeto pequeno ficaria com uma
  fração dos pixels que a arte original tinha). O que muda é que o retângulo
  que o objeto ocupava no canvas vai junto, num chunk tEXt:

      habitexe:frame = x,y,w,h   (frações do canvas de origem)

  Com isso o app posiciona por leitura, não por calibração: left = x*lado,
  top = y*lado, width = w*lado. Sem cx/by/w na mão, sem cálculo de aspecto,
  e sem perder um pixel de resolução.

legado (padrão, mantido só para os sprites antigos)
  chroma-key -> vidro opcional -> trim do bbox -> resize para altura 512.

  Por que o legado é o problema: os dois últimos passos APAGAM informação que
  não volta. O trim joga fora ONDE o objeto estava no quadro; o resize por
  altura joga fora QUAL O TAMANHO dele. Foi assim que um mouse e um quarto
  inteiro acabaram os dois com 512px de altura — e daí em diante a posição e a
  escala de cada item tinham que ser reinventadas na mão, item a item, dentro
  de placements.json. Como cada largura era chutada isoladamente, nada garantia
  coerência entre elas: a mesa acabou com 1,23x a largura da cadeira e o teclado
  com 54% da largura da mesa, o que é geometricamente impossível de acomodar.

O contrato do modo co-registrado (é o mesmo do §4.1 da spec de personalização,
agora valendo também para cenário, não só para peças de personagem):

  Canvas de entrada:  1024x1024, quadrado
  Câmera/enquadramento: idênticos aos de assets/sprites/_reference/master-scene.png
  Conteúdo:           APENAS o item pedido; todo o resto transparente/chroma
  Saída:              512x512, registro preservado

Uso:
  python3 tools/process_sprite.py IN.png OUT.png --registered
  python3 tools/process_sprite.py IN.png OUT.png --registered --glass "ellipse:512,400,180,200"
  python3 tools/process_sprite.py IN.png OUT.png            # legado
"""
import argparse
import numpy as np
from PIL import Image, ImageDraw
from PIL.PngImagePlugin import PngInfo

MAX_HEIGHT = 512
CHROMA_G_MIN = 180  # só verdes berrantes (fundo chroma) são removidos

# Quadro de origem, gravado num chunk tEXt do PNG. É assim que sync_sprites.py
# sabe, sem heurística, que o sprite se posiciona sozinho.
FRAME_KEY = 'habitexe:frame'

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
    p.add_argument('--registered', action='store_true',
                   help='co-registrado: preserva quadro e escala (use para tudo que for novo)')
    args = p.parse_args()

    img = Image.open(args.input)
    img = chroma_key(img)
    if args.glass:
        img = cut_glass(img, args.glass)

    bbox = img.getbbox()
    if bbox is None:
        raise SystemExit('imagem ficou 100% transparente — chroma key comeu tudo?')

    meta = PngInfo()

    if args.registered:
        if img.width != img.height:
            raise SystemExit(
                f'canvas co-registrado precisa ser quadrado, veio {img.width}x{img.height}. '
                'Gere em 1024x1024 com o mesmo enquadramento da master-scene.'
            )
        side = img.width
        x0, y0, x1, y1 = bbox
        # o quadro é medido ANTES do recorte, em frações — é a informação que o
        # pipeline antigo jogava fora
        frame = (x0 / side, y0 / side, (x1 - x0) / side, (y1 - y0) / side)
        meta.add_text(FRAME_KEY, ','.join(f'{v:.5f}' for v in frame))
        img = img.crop(bbox)
        print(f'   quadro: x={frame[0]:.4f} y={frame[1]:.4f} w={frame[2]:.4f} h={frame[3]:.4f}')
    else:
        img = img.crop(bbox)
        if img.height > MAX_HEIGHT:
            w = round(img.width * MAX_HEIGHT / img.height)
            img = img.resize((w, MAX_HEIGHT), Image.LANCZOS)

    img.save(args.output, 'PNG', optimize=True, pnginfo=meta)
    modo = 'co-registrado' if args.registered else 'legado (trim+resize)'
    print(f'ok: {args.output} {img.size[0]}x{img.size[1]}  [{modo}]')

if __name__ == '__main__':
    main()
