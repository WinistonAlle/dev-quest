import { useEffect, useRef } from 'react';

// Fundo DotField — mesma estética da landing (public/landing.html).
// Porte do <DotField /> (React Bits): grade de pontos, "engajamento" derivado
// da VELOCIDADE do mouse (parado = nada acontece), bulge afastando os pontos do
// cursor com retorno elástico, preenchimento por gradiente diagonal e glow
// radial seguindo o ponteiro — em verde/cyan da marca.
//
// Adaptações: canvas fixed em viewport inteira (clientX/clientY em vez de
// pageX - offset); glow desenhado no próprio canvas em vez de um <circle> SVG
// à parte; e o repintar pausa quando o campo está em repouso, já que sem
// waveAmplitude a grade é estática. Respeita prefers-reduced-motion.
// Web-only (canvas via react-dom). Fallback nativo em TerminalBackground.tsx.

const DOT_RADIUS = 1.5;
const CURSOR_RADIUS = 500;
const BULGE_STRENGTH = 67;
const GLOW_RADIUS = 160;
const GRAD_FROM = 'rgba(0, 255, 136, 0.38)';
const GRAD_TO = 'rgba(0, 229, 255, 0.16)';
const GLOW_COLOR = 'rgba(0, 255, 136, 0.20)';
const TWO_PI = Math.PI * 2;

interface Dot { ax: number; ay: number; sx: number; sy: number }

export function TerminalBackground() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let dots: Dot[] = [];
    let vw = 0, vh = 0, spacing = 14;
    let mx = -9999, my = -9999, pmx = -9999, pmy = -9999, speed = 0;
    let eng = 0, glowA = 0;
    let running = !document.hidden, dirty = 90, raf = 0;

    function build() {
      const step = DOT_RADIUS + spacing;
      const cols = Math.floor(vw / step), rows = Math.floor(vh / step);
      const padX = (vw % step) / 2, padY = (vh % step) / 2;
      dots = new Array(rows * cols);
      let i = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ax = padX + c * step + step / 2;
          const ay = padY + r * step + step / 2;
          dots[i++] = { ax, ay, sx: ax, sy: ay };
        }
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = window.innerWidth; vh = window.innerHeight;
      canvas!.width = vw * dpr;
      canvas!.height = vh * dpr;
      canvas!.style.width = `${vw}px`;
      canvas!.style.height = `${vh}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      // menos pontos em tela pequena — o custo é linear na contagem
      spacing = vw < 920 ? 20 : 14;
      build();
      dirty = 90;
    }
    resize();
    window.addEventListener('resize', resize);

    function onMove(e: MouseEvent) { mx = e.clientX; my = e.clientY; }
    if (fine) window.addEventListener('mousemove', onMove, { passive: true });

    // velocidade do ponteiro amostrada em intervalo fixo, como no original
    const speedTimer = window.setInterval(() => {
      const dx = pmx - mx, dy = pmy - my;
      const d = Math.sqrt(dx * dx + dy * dy);
      speed += (d - speed) * 0.5;
      if (speed < 0.001) speed = 0;
      pmx = mx; pmy = my;
    }, 20);

    function paint() {
      ctx!.clearRect(0, 0, vw, vh);

      if (glowA > 0.002 && mx > -999) {
        const g = ctx!.createRadialGradient(mx, my, 0, mx, my, GLOW_RADIUS);
        g.addColorStop(0, GLOW_COLOR);
        g.addColorStop(1, 'rgba(0, 255, 136, 0)');
        ctx!.globalAlpha = glowA;
        ctx!.fillStyle = g;
        ctx!.fillRect(mx - GLOW_RADIUS, my - GLOW_RADIUS, GLOW_RADIUS * 2, GLOW_RADIUS * 2);
        ctx!.globalAlpha = 1;
      }

      const grad = ctx!.createLinearGradient(0, 0, vw, vh);
      grad.addColorStop(0, GRAD_FROM);
      grad.addColorStop(1, GRAD_TO);
      ctx!.fillStyle = grad;

      const crSq = CURSOR_RADIUS * CURSOR_RADIUS;
      const rad = DOT_RADIUS / 2;
      ctx!.beginPath();
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = mx - d.ax, dy = my - d.ay;
        const dsq = dx * dx + dy * dy;
        if (dsq < crSq && eng > 0.01) {
          const dist = Math.sqrt(dsq);
          const k = 1 - dist / CURSOR_RADIUS;
          const push = k * k * BULGE_STRENGTH * eng;
          const a = Math.atan2(dy, dx);
          d.sx += (d.ax - Math.cos(a) * push - d.sx) * 0.15;
          d.sy += (d.ay - Math.sin(a) * push - d.sy) * 0.15;
        } else {
          d.sx += (d.ax - d.sx) * 0.1;
          d.sy += (d.ay - d.sy) * 0.1;
        }
        ctx!.moveTo(d.sx + rad, d.sy);
        ctx!.arc(d.sx, d.sy, rad, 0, TWO_PI);
      }
      ctx!.fill();
    }

    function loop() {
      if (!running) return;
      raf = requestAnimationFrame(loop);

      const target = Math.min(speed / 5, 1);
      eng += (target - eng) * 0.06;
      if (eng < 0.001) eng = 0;
      glowA += (eng - glowA) * 0.08;

      // em repouso a grade é estática: não repinta e devolve a CPU
      if (eng > 0.001) dirty = 90;
      else if (dirty > 0) dirty--;
      if (dirty > 0 || eng > 0.001) paint();
    }

    if (!reduced) raf = requestAnimationFrame(loop);
    else paint();

    function onVis() {
      running = !document.hidden;
      if (running && !reduced) { dirty = 90; raf = requestAnimationFrame(loop); }
    }
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(speedTimer);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden
        style={{
          position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
          background: '#0d0e16',
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'fixed', top: -180, right: -140, width: 560, height: 560,
          borderRadius: '50%', filter: 'blur(110px)', zIndex: 0, pointerEvents: 'none',
          background: 'rgba(0,255,136,0.05)',
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'fixed', bottom: -160, left: -160, width: 480, height: 480,
          borderRadius: '50%', filter: 'blur(110px)', zIndex: 0, pointerEvents: 'none',
          background: 'rgba(0,229,255,0.04)',
        }}
      />
      <canvas ref={ref} aria-hidden style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.85 }} />
    </>
  );
}
