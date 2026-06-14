import { useEffect, useRef } from 'react';

// Fundo "commit graph vivo" — mesma estética da landing (public/landing.html):
// malha estilo gráfico de contribuições, ondas de verde, células acendem perto
// do mouse e commits dourados raros piscam. rAF único, ~24fps, respeita
// prefers-reduced-motion. Web-only (canvas via react-dom).
export function TerminalBackground() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let pitch = 22, cell = 13, cols = 0, rows = 0;
    let mx = -9999, my = -9999;
    let sparks: { x: number; y: number; life: number }[] = [];
    let running = !document.hidden, last = 0, raf = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = window.innerWidth * dpr;
      canvas!.height = window.innerHeight * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      pitch = window.innerWidth < 920 ? 28 : 22;
      cell = pitch - 9;
      cols = Math.ceil(window.innerWidth / pitch) + 1;
      rows = Math.ceil(window.innerHeight / pitch) + 1;
    }
    resize();
    window.addEventListener('resize', resize);

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    function onMove(e: MouseEvent) { mx = e.clientX; my = e.clientY; }
    if (fine) window.addEventListener('mousemove', onMove);

    function paint(ts: number) {
      ctx!.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const t = ts * 0.00045;
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          const wv = Math.sin(gx * 0.32 + t * 2.1) * Math.sin(gy * 0.24 - t * 1.7);
          let b = wv > 0 ? wv * wv * 0.085 : 0;
          const px = gx * pitch, py = gy * pitch;
          if (mx > -999) {
            const dx = px - mx, dy = py - my;
            const d2 = dx * dx + dy * dy;
            if (d2 < 32400) b += (1 - Math.sqrt(d2) / 180) * 0.3;
          }
          if (b < 0.018) continue;
          ctx!.fillStyle = 'rgba(0,255,136,' + Math.min(b, 0.4).toFixed(3) + ')';
          ctx!.fillRect(px, py, cell, cell);
        }
      }
      if (Math.random() < 0.06 && sparks.length < 10) {
        sparks.push({ x: (Math.random() * cols | 0) * pitch, y: (Math.random() * rows | 0) * pitch, life: 1 });
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life -= 0.012;
        if (sp.life <= 0) { sparks.splice(i, 1); continue; }
        const a = sp.life < 0.7 ? sp.life * 0.5 : (1 - sp.life) * 1.2;
        ctx!.fillStyle = 'rgba(255,215,0,' + Math.min(a, 0.5).toFixed(3) + ')';
        ctx!.fillRect(sp.x, sp.y, cell, cell);
      }
    }

    function loop(ts: number) {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      if (ts - last < 42) return;
      last = ts;
      paint(ts);
    }
    if (!reduced) {
      raf = requestAnimationFrame(loop);
    } else {
      paint(0);
    }

    function onVis() {
      running = !document.hidden;
      if (running && !reduced) raf = requestAnimationFrame(loop);
    }
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(raf);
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
