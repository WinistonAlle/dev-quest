/**
 * @jest-environment jsdom
 *
 * Regressão do bug "notebook não aparece na tela de login":
 * o canvas do HoloFrame é `position: fixed` e PRECISA morar no document.body.
 * Se ficar junto dos filhos, qualquer `transform` num ancestral (o FadeIn das
 * telas de auth usa translateY, e mantém translateY(0px) ao terminar) vira o
 * bloco contentor do fixed — o canvas encolhe para o tamanho do card enquanto o
 * renderer desenha em innerWidth × innerHeight, e o notebook some da tela.
 *
 * Componente web puro (DOM), então roda em react-dom e não no renderer do RN.
 */
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';

// three e o modelo são stubados: jsdom não tem WebGL
jest.mock('three', () => {
  class Vec3 {
    constructor(public x = 0, public y = 0, public z = 0) {}
    clone() { return new Vec3(this.x, this.y, this.z); }
    project() { return this; }
  }
  return {
    __esModule: true,
    Vector3: Vec3,
    Scene: class { add() {} },
    Clock: class { getElapsedTime() { return 0; } },
    PerspectiveCamera: class {
      aspect = 1;
      position = { set() {} };
      updateProjectionMatrix() {}
    },
    WebGLRenderer: class {
      constructor(_opts: unknown) {}
      setClearAlpha() {}
      setPixelRatio() {}
      setSize() {}
      render() {}
      dispose() {}
    },
  };
});

jest.mock('@/public/holo-laptop.js', () => ({
  __esModule: true,
  createHoloLaptop: () => ({
    group: {
      position: { set() {} },
      scale: { setScalar() {} },
      rotation: { set() {} },
    },
    screenQuad: () => [],
    update() {},
    dispose() {},
  }),
}));

import { HoloFrame } from '@/components/ui/HoloFrame.web';

describe('HoloFrame (web)', () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeAll(() => {
    // jsdom não implementa matchMedia
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        addEventListener() {},
        removeEventListener() {},
      }),
    });
  });

  beforeEach(() => {
    host = document.createElement('div');
    document.body.appendChild(host);
    root = createRoot(host);
    act(() => {
      root.render(<HoloFrame><div id="conteudo">card</div></HoloFrame>);
    });
  });

  afterEach(() => {
    act(() => root.unmount());
    host.remove();
  });

  it('monta o canvas no document.body, fora da subárvore dos filhos', () => {
    const canvas = document.querySelector('canvas[data-holo-frame]');
    expect(canvas).not.toBeNull();
    // filho direto do body — nenhum ancestral pode interceptar o `fixed`
    expect(canvas!.parentElement).toBe(document.body);
    // e não pode estar dentro do host onde os filhos foram renderizados
    expect(host.contains(canvas)).toBe(false);
  });

  it('deixa o canvas fixed em zIndex 0, abaixo do conteúdo', () => {
    const canvas = document.querySelector('canvas[data-holo-frame]') as HTMLCanvasElement;
    expect(canvas.style.position).toBe('fixed');
    expect(canvas.style.zIndex).toBe('0');

    // canvas é elemento substituído: sem width/height explícitos ele assume o
    // tamanho intrínseco (viewport × devicePixelRatio) em vez de esticar pelos
    // insets, e em retina a cena vai parar fora da tela
    expect(canvas.style.width).toBe('100%');
    expect(canvas.style.height).toBe('100%');

    // o wrapper dos filhos fica acima, em zIndex 1
    const wrapper = document.getElementById('conteudo')!.parentElement!;
    expect(wrapper.style.zIndex).toBe('1');
  });
});
