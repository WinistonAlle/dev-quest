#!/usr/bin/env python3
"""Deriva a máscara emissiva de um sprite já processado.

A máscara alimenta o sistema de LED RGB: o renderer a recorta em colunas e
tinge cada uma com um matiz defasado, fazendo a cor CORRER pela peça.

POR QUE DERIVAR EM VEZ DE GERAR
-------------------------------
Gerar a máscara num segundo prompt exigiria que o modelo reproduzisse a mesma
peça, no mesmo enquadramento, com os mesmos pixels — e pintasse de branco só as
luzes. Testado: não acontece. O modelo redesenha a peça, e a luz cai fora.

Derivando do próprio sprite, o co-registro é PERFEITO POR CONSTRUÇÃO: é o mesmo
arquivo, mesmo tamanho, mesmos pixels. Zero geração, zero desalinhamento.

DOIS MODOS
----------
silhouette (padrão)
  Todo pixel opaco vira branco. É o modo certo para peças SEM luz própria na
  arte — o teclado membrana, por exemplo, tem corpo uniforme em RGB [58,58,95]
  e luminância p95 de 114: não há o que extrair.

  Parece grosseiro e não é. Na cena o teclado ocupa 13,5% de um lado de ~470px,
  ou seja ~63px de largura. Nesse tamanho, o RGB correndo pelo corpo inteiro é
  visualmente indistinguível de iluminação por tecla.

bright
  Só os pixels acima de um percentil de luminância. Use quando a peça JÁ tem
  luz desenhada na arte (tela de monitor acesa, botões de LCD).

Uso:
  python3 tools/make_emissive.py SPRITE.png OUT.emissive.png
  python3 tools/make_emissive.py SPRITE.png OUT.emissive.png --mode bright --percentile 80
  python3 tools/make_emissive.py SPRITE.png OUT.emissive.png --erode 3 --band 0,0.75
"""
import argparse
import numpy as np
from PIL import Image, ImageFilter

ALPHA_MIN = 128


def silhouette_mask(rgba: np.ndarray) -> np.ndarray:
    return rgba[..., 3] >= ALPHA_MIN


def bright_mask(rgba: np.ndarray, percentile: float) -> np.ndarray:
    opaque = silhouette_mask(rgba)
    if not opaque.any():
        return opaque
    lum = rgba[..., :3].astype(np.float32).mean(axis=2)
    threshold = np.percentile(lum[opaque], percentile)
    return opaque & (lum >= threshold)


def apply_band(mask: np.ndarray, band: str) -> np.ndarray:
    """Restringe a máscara a uma faixa vertical do BOUNDING BOX do sprite.

    Frações do próprio objeto, não do canvas: assim a faixa continua valendo
    depois de recortar, que é o estado em que os sprites chegam aqui.
    """
    y0f, y1f = (float(v) for v in band.split(','))
    rows = np.where(mask.any(axis=1))[0]
    if rows.size == 0:
        return mask
    top, bottom = rows[0], rows[-1]
    height = bottom - top + 1
    lo = top + int(round(height * y0f))
    hi = top + int(round(height * y1f))
    out = np.zeros_like(mask)
    out[lo:hi + 1, :] = mask[lo:hi + 1, :]
    return out


def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument('input')
    p.add_argument('output')
    p.add_argument('--mode', choices=['silhouette', 'bright'], default='silhouette')
    p.add_argument('--percentile', type=float, default=80.0,
                   help='modo bright: percentil de luminância a partir do qual acende')
    p.add_argument('--erode', type=int, default=2,
                   help='encolhe a máscara N px, para a luz não vazar pela borda do sprite')
    p.add_argument('--band', default=None,
                   help='faixa vertical do objeto, em frações: "0,0.75" acende só os 75%% de cima')
    args = p.parse_args()

    src = Image.open(args.input).convert('RGBA')
    rgba = np.array(src)

    mask = bright_mask(rgba, args.percentile) if args.mode == 'bright' else silhouette_mask(rgba)

    if args.band:
        mask = apply_band(mask, args.band)

    alpha = Image.fromarray((mask * 255).astype(np.uint8), 'L')

    if args.erode > 0:
        # MinFilter é erosão: o mínimo da vizinhança apaga a franja da borda.
        # Sem isso o brilho escapa 1-2px além da silhueta e o objeto ganha um
        # contorno aceso que não existe na arte.
        size = args.erode * 2 + 1
        alpha = alpha.filter(ImageFilter.MinFilter(size))

    out = np.zeros(rgba.shape, dtype=np.uint8)
    out[..., :3] = 255                      # máscara é branca: a cor vem do runtime
    out[..., 3] = np.array(alpha)
    Image.fromarray(out, 'RGBA').save(args.output, 'PNG', optimize=True)

    coverage = 100 * (np.array(alpha) > 0).mean()
    print(f'ok: {args.output} {src.size[0]}x{src.size[1]}  '
          f'[{args.mode}, cobertura {coverage:.1f}% do canvas]')


if __name__ == '__main__':
    main()
