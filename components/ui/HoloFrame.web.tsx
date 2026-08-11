import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import * as THREE from 'three';
import { createHoloLaptop } from '@/public/holo-laptop.js';

// Emoldura os filhos com o notebook holográfico da landing: ele desce de cima,
// assenta no centro e a tela dele fica exatamente em volta do conteúdo.
// Mesmo modelo de public/holo-laptop.js que a landing usa (uma fonte só).
//
// O encaixe não é chutado: projetamos os 4 cantos reais da tela (screenQuad) em
// pixels da viewport e convergimos por realimentação até emoldurar o retângulo
// medido do conteúdo — continua certo em qualquer tamanho de janela.
//
// IMPORTANTE: o canvas vai para o document.body por portal, NÃO fica junto dos
// filhos. Um `transform` em qualquer ancestral (o FadeIn das telas de auth usa
// translateY, e mantém translateY(0px) depois de terminar) vira o bloco
// contentor de descendentes `position: fixed` — o canvas deixaria de cobrir a
// viewport e passaria a ter o tamanho do card, escondendo o notebook.
//
// Web-only (canvas + three via react-dom). Fallback nativo em HoloFrame.tsx.

const FOV = 38;
const DIST = 0.95;
const ENTER_MS = 1800;

// pose de repouso (encaixado) e pose de partida da entrada
const REST_ROT: readonly [number, number, number] = [0.02, 0, 0];
const ENTER_ROT: readonly [number, number, number] = [0.55, -0.38, 0.06];
const ENTER_SCALE = 0.42;
const ENTER_DROP = 2.6;   // em múltiplos de meia-altura do frustum
const ENTER_DX = 0;

export interface HoloFrameProps {
  children: ReactNode;
  /** folga entre a borda do conteúdo e a moldura da tela, em px */
  pad?: number;
}

export function HoloFrame({ children, pad = 26 }: HoloFrameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  // o portal só existe no cliente — o web do Expo é pré-renderizado (output
  // static), e lá não há document
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    if (!mounted || !canvas || !box) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setClearAlpha(0);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 20);
    camera.position.set(0, 0, DIST);

    const laptop = createHoloLaptop({
      colors: { edge: 0x00ff88, ui: 0x8ffcc8, accent: 0x00d17a },
    });
    scene.add(laptop.group);

    const halfH = Math.tan((FOV * Math.PI / 180) / 2) * DIST;
    let vw = 0, vh = 0;

    // Pose final do encaixe. dz existe porque o modelo tem offset em z (o rig é
    // centrado na dobradiça): ao escalar o pivô esse offset escala junto e a
    // tela sai do plano z = 0, que é onde a conversão px↔mundo vale.
    const fit = { s: 2.2, dx: 0, dy: 0, dz: 0 };

    // Resolve o encaixe de forma SÍNCRONA, antes de qualquer frame: põe o rig na
    // pose final e itera as correções até a tela emoldurar o conteúdo. É só
    // matemática de matriz (nada de render), converge a sub-pixel em ~60 passos.
    // Resolver antes é o que deixa a entrada fluida: a animação vira uma
    // interpolação única até a pose exata, sem um reassentamento no fim.
    function solveFit(iterations = 120) {
      const r = box!.getBoundingClientRect();
      if (!(r.width > 1 && r.height > 1)) return;
      camera.updateMatrixWorld(true);
      const worldPerPx = (2 * halfH) / vh;
      const tcx = r.left + r.width / 2, tcy = r.top + r.height / 2;

      for (let i = 0; i < iterations; i++) {
        laptop.group.position.set(fit.dx, fit.dy, fit.dz);
        laptop.group.scale.setScalar(fit.s);
        laptop.group.rotation.set(REST_ROT[0], REST_ROT[1], REST_ROT[2]);
        laptop.update(0, 0);

        const quad = laptop.screenQuad();
        let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, zc = 0;
        for (const v of quad) {
          zc += v.z;
          const n = v.clone().project(camera);
          const px = (n.x * 0.5 + 0.5) * vw, py = (-n.y * 0.5 + 0.5) * vh;
          x0 = Math.min(x0, px); x1 = Math.max(x1, px);
          y0 = Math.min(y0, py); y1 = Math.max(y1, py);
        }
        zc /= Math.max(1, quad.length);
        const sw = x1 - x0, sh = y1 - y0;
        if (!Number.isFinite(sw) || !Number.isFinite(zc) || sw <= 0 || sh <= 0) return;

        const g = 0.14;
        fit.dz -= zc * 0.5;
        const need = Math.max((r.width + pad * 2) / sw, (r.height + pad * 2) / sh);
        fit.s = Math.min(9, Math.max(0.4, fit.s + fit.s * (need - 1) * g));
        fit.dx += (tcx - (x0 + sw / 2)) * worldPerPx * g;
        fit.dy -= (tcy - (y0 + sh / 2)) * worldPerPx * g;
      }
    }

    function resize() {
      vw = window.innerWidth; vh = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(vw, vh, false);
      camera.aspect = vw / vh;
      camera.updateProjectionMatrix();
      solveFit();
    }
    resize();
    window.addEventListener('resize', resize);

    // o card pode mudar de tamanho depois da montagem (fonte carregando, flex
    // assentando, erro de validação aparecendo). Sem isso, um encaixe resolvido
    // cedo demais com medida errada ficaria errado para sempre, já que não há
    // mais correção por frame.
    const ro = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => solveFit())
      : null;
    ro?.observe(box);

    const clock = new THREE.Clock();
    const t0 = performance.now();
    let raf = 0;
    let running = !document.hidden;
    // estado aplicado, para suavizar mudanças de alvo (ex.: resize) depois que
    // a entrada terminou
    const cur = { s: 0, x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 };
    let started = false;

    // desaceleração longa e sem repique: a chegada some em vez de "bater"
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);
    const mix = (a: number, b: number, t: number) => a + (b - a) * t;

    function frame() {
      raf = requestAnimationFrame(frame);
      if (!running) return;

      const pr = reduced ? 1 : easeOut(Math.min(1, (performance.now() - t0) / ENTER_MS));

      // pose desejada: interpola da entrada (acima, torta, menor) até o encaixe
      const want = {
        s: fit.s * mix(ENTER_SCALE, 1, pr),
        x: mix(fit.dx + ENTER_DX, fit.dx, pr),
        y: mix(fit.dy + halfH * ENTER_DROP, fit.dy, pr),
        z: fit.dz,
        rx: mix(ENTER_ROT[0], REST_ROT[0], pr),
        ry: mix(ENTER_ROT[1], REST_ROT[1], pr),
        rz: mix(ENTER_ROT[2], REST_ROT[2], pr),
      };

      // durante a entrada segue exato; depois, amortece para absorver resize
      const k = started && pr >= 1 ? 0.18 : 1;
      cur.s = mix(cur.s, want.s, k); cur.x = mix(cur.x, want.x, k);
      cur.y = mix(cur.y, want.y, k); cur.z = mix(cur.z, want.z, k);
      cur.rx = mix(cur.rx, want.rx, k); cur.ry = mix(cur.ry, want.ry, k);
      cur.rz = mix(cur.rz, want.rz, k);
      started = true;

      laptop.group.position.set(cur.x, cur.y, cur.z);
      laptop.group.scale.setScalar(cur.s);
      laptop.group.rotation.set(cur.rx, cur.ry, cur.rz);

      // a respiração vai sumindo junto com a chegada — assentado, o conteúdo
      // não pode dançar dentro da tela
      laptop.update(clock.getElapsedTime(), 1 - 0.92 * pr);

      renderer.render(scene, camera);
    }
    raf = requestAnimationFrame(frame);

    function onVis() { running = !document.hidden; }
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      laptop.dispose();
      renderer.dispose();
    };
  }, [pad, mounted]);

  return (
    <>
      {mounted && createPortal(
        <canvas
          ref={canvasRef}
          aria-hidden
          data-holo-frame
          style={{
            position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
            // width/height explícitos são OBRIGATÓRIOS: canvas é elemento
            // substituído, então com width auto ele assume o tamanho intrínseco
            // (canvas.width = viewport × devicePixelRatio) em vez de esticar
            // pelos insets — em tela retina virava o dobro da viewport, ancorado
            // no topo-esquerdo, jogando a cena para fora do campo de visão.
            width: '100%', height: '100%',
            filter: 'drop-shadow(0 0 7px rgba(0,255,136,.42)) drop-shadow(0 0 22px rgba(0,255,136,.18))',
          }}
        />,
        document.body,
      )}
      {/* zIndex 1 mantém o conteúdo acima do canvas (que fica em zIndex 0 no
          body), do mesmo jeito que na última dobra da landing */}
      <div ref={boxRef} style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </>
  );
}
