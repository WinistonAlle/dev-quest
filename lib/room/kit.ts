// Peças básicas do quarto: materiais, formas arredondadas e texturas de canvas.
// Nada aqui conhece React nem o jogo.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const C = {
  bg: 0x0a0b14, wall: 0x2a3170, wallDark: 0x1c2150, floor: 0x262c5e,
  green: 0x00ff88, gold: 0xffc93c, red: 0xe94560, cyan: 0x00e5ff, pink: 0xff4fd8, violet: 0x8b5cff,
  dark: 0x15172a, steel: 0x4a5070, wood: 0x8a5230, woodDark: 0x54301f, pine: 0xc98d55, cream: 0xe4d9bd,
};

/** Uma parte do quarto: malha + animação opcional por quadro. */
export interface Part { obj: THREE.Object3D; update?: (t: number, dt: number) => void; /** resposta ao toque */ tap?: () => void }
export const part = (obj: THREE.Object3D, update?: Part['update'], tap?: Part['tap']): Part => ({ obj, update, tap });
/** O que o mundo lá fora está fazendo. O motor escreve, os móveis leem (abajur, girassol, relógio). */
export const ambient = { night: 1, hour: 0 };

type MatOpts = { rough?: number; metal?: number; glow?: number; opacity?: number };

export function mat(color: number, o: MatOpts = {}) {
  return new THREE.MeshStandardMaterial({
    color, roughness: o.rough ?? 0.62, metalness: o.metal ?? 0,
    emissive: o.glow ? color : 0x000000, emissiveIntensity: o.glow ?? 0,
    transparent: o.opacity !== undefined, opacity: o.opacity ?? 1,
  });
}

export function mesh(geo: THREE.BufferGeometry, m: THREE.Material | number, x = 0, y = 0, z = 0, shadow = true) {
  const o = new THREE.Mesh(geo, typeof m === 'number' ? mat(m) : m);
  o.position.set(x, y, z);
  o.castShadow = shadow; o.receiveShadow = shadow;
  return o;
}

export const box = (w: number, h: number, d: number, m: THREE.Material | number, x = 0, y = 0, z = 0, r = 0.03) =>
  mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z);
export const ball = (r: number, m: THREE.Material | number, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => {
  const o = mesh(new THREE.SphereGeometry(r, 28, 20), m, x, y, z); o.scale.set(sx, sy, sz); return o;
};
export const cyl = (r1: number, r2: number, h: number, m: THREE.Material | number, x = 0, y = 0, z = 0, seg = 28) =>
  mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m, x, y, z);
export const cone = (r: number, h: number, m: THREE.Material | number, x = 0, y = 0, z = 0, seg = 16) =>
  mesh(new THREE.ConeGeometry(r, h, seg), m, x, y, z);
export const torus = (r: number, t: number, m: THREE.Material | number, x = 0, y = 0, z = 0, arc = Math.PI * 2) =>
  mesh(new THREE.TorusGeometry(r, t, 12, 48, arc), m, x, y, z);

export function group(...kids: THREE.Object3D[]) { const g = new THREE.Group(); if (kids.length) g.add(...kids); return g; }
export function at<T extends THREE.Object3D>(o: T, x: number, y: number, z: number, ry = 0) { o.position.set(x, y, z); o.rotation.y = ry; return o; }

/** Tubo que segue pontos: neon, cabos, hastes. */
export function tube(pts: [number, number, number][], r: number, m: THREE.Material | number, closed = false, tension = 0.02) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), closed, 'catmullrom', tension);
  return mesh(new THREE.TubeGeometry(curve, pts.length * 14, r, 10, closed), m);
}

export function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d')!; draw(g, w, h);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return { tex, redraw: () => { draw(g, w, h); tex.needsUpdate = true; } };
}

/** Material que é só luz (telas, céu): ignora a iluminação da cena. */
export const screenMat = (map: THREE.Texture, gain = 1) => {
  const m = new THREE.MeshBasicMaterial({ map, toneMapped: false }); m.color.setScalar(gain); return m;
};

const CODE = ['#ff7ab8', '#7ee787', '#79c0ff', '#ffd866', '#c9d1d9', '#8b93ad'];
/** Editor de código rolando. `mono` pinta tudo de uma cor (fósforo do CRT). */
export function codeScreen(w: number, h: number, mono?: string) {
  let line = 0;
  const rows = Array.from({ length: 60 }, (_, i) => {
    const rnd = (n: number) => { const x = Math.sin((i + 1) * 91.7 + n * 37.3) * 43758.5; return x - Math.floor(x); };
    return { indent: Math.floor(rnd(1) * 4), words: Array.from({ length: i % 7 === 6 ? 0 : 1 + Math.floor(rnd(2) * 4) }, (_, k) => ({ w: 0.05 + rnd(k + 3) * 0.13, c: Math.floor(rnd(k + 9) * CODE.length) })) };
  });
  const s = canvasTex(w, h, g => {
    g.fillStyle = mono ? '#03150c' : '#10131f'; g.fillRect(0, 0, w, h);
    const rh = h / 15, left = mono ? w * 0.06 : w * 0.17;
    if (!mono) {
      g.fillStyle = '#181c2c'; g.fillRect(0, 0, w * 0.13, h); g.fillRect(0, 0, w, rh);
      ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(rh * (0.6 + i * 0.7), rh / 2, rh * 0.2, 0, 7); g.fill(); });
      for (let i = 0; i < 9; i++) { g.fillStyle = i === 2 ? '#00ff88' : '#39405e'; g.fillRect(w * 0.02, rh * (1.6 + i), w * (0.05 + (i * 13 % 5) / 100), rh * 0.28); }
    }
    for (let i = 0; i < 13; i++) {
      const r = rows[(i + line) % rows.length]; let x = left + r.indent * w * 0.035; const y = rh * (1.5 + i);
      for (const wd of r.words) { g.fillStyle = mono ?? CODE[wd.c]; g.fillRect(x, y, wd.w * w, rh * 0.36); x += (wd.w + 0.018) * w; }
    }
    g.fillStyle = '#00ff88'; g.fillRect(left + (line % 5) * w * 0.05, rh * 14, w * 0.018, rh * 0.6);
  });
  let next = 0;
  return { tex: s.tex, tick: (t: number) => { if (t > next) { next = t + 0.42; line++; s.redraw(); } } };
}

/** Texto que o tubo mostra no lugar do código. A landing digita aqui. */
export const terminal: { lines: string[] | null; v: number } = { lines: null, v: 0 };
/** Tela de fósforo: código rolando ou terminal, com linhas de varredura e borda queimada. */
export function crtScreen(w = 1024, h = 744) {
  const code = codeScreen(512, 372, '#3dff9a'); let seen = -1, blink = 0;
  const s = canvasTex(w, h, g => {
    g.fillStyle = '#021009'; g.fillRect(0, 0, w, h);
    if (terminal.lines) {
      const fs = Math.round(w * 0.043); g.font = `700 ${fs}px "JetBrains Mono", JetBrainsMono_700Bold, monospace`; g.textBaseline = 'top'; g.shadowColor = '#00ff88'; g.shadowBlur = 16;
      terminal.lines.slice(-9).forEach((l, i, all) => { g.fillStyle = l.startsWith('+') ? '#ffc93c' : l.startsWith('>') ? '#d8ffe9' : '#3dff9a'; const y = h * 0.24 + i * fs * 1.7; g.fillText(l, w * 0.2, y); if (i === all.length - 1 && blink % 2 === 0) g.fillRect(w * 0.2 + g.measureText(l).width + 8, y + fs * 0.06, fs * 0.56, fs * 0.98); });
      g.shadowBlur = 0;
    } else g.drawImage(code.tex.image as CanvasImageSource, 0, 0, w, h);
    g.fillStyle = 'rgba(0,0,0,.26)'; for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2.4);
    const v = g.createRadialGradient(w / 2, h / 2, h * 0.32, w / 2, h / 2, w * 0.66); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.78)'); g.fillStyle = v; g.fillRect(0, 0, w, h);
  });
  let next = 0; return { tex: s.tex, tick: (t: number) => { code.tick(t); const due = t > next; if (due) { next = t + 0.45; blink++; } if (due || seen !== terminal.v) { seen = terminal.v; s.redraw(); } } };
}

const rand = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
/** Assoalho: tábuas de tons diferentes, veio e fresta escura. Devolve cor e aspereza. */
export function planks(size = 1024, n = 9, tone: [number, number, number] = [21, 38, 25]) {
  const paint = (rough: boolean) => canvasTex(size, size, (g, w, h) => {
    const pw = w / n; for (let i = 0; i < n; i++) for (let j = 0, y = -rand(i + 3) * h * 0.4; y < h; j++) {
      const len = h * (0.36 + rand(i * 7 + j) * 0.3), k = rand(i * 13 + j * 5); g.fillStyle = rough ? `rgb(${95 + k * 60},${95 + k * 60},${95 + k * 60})` : `hsl(${tone[0] + k * 5} ${tone[1]}% ${tone[2] + (k - 0.5) * 9}%)`; g.fillRect(i * pw, y, pw, len);
      g.save(); g.beginPath(); g.rect(i * pw, y, pw, len); g.clip(); for (let q = 0; q < 26; q++) { const x = i * pw + rand(q + i * 31 + j * 17) * pw; g.strokeStyle = rough ? `rgba(255,255,255,${0.03 + rand(q) * 0.07})` : `rgba(${rand(q + j) > 0.6 ? '255,200,150' : '10,4,2'},${0.03 + rand(q * 3 + i) * 0.1})`; g.lineWidth = 0.8 + rand(q * 9) * 2; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 9, y + len * 0.3, x - 9, y + len * 0.7, x + 3, y + len); g.stroke(); } g.restore();
      g.fillStyle = rough ? '#fff' : 'rgba(6,3,4,.85)'; g.fillRect(i * pw, y, 2.4, len); g.fillRect(i * pw, y, pw, 2.4); y += len;
    }
  }).tex;
  const map = paint(false), roughnessMap = paint(true); roughnessMap.colorSpace = THREE.NoColorSpace; return new THREE.MeshStandardMaterial({ map, roughnessMap, roughness: 0.86, metalness: 0.05 });
}
/** Parede: tinta com variação leve e ripado até a altura da mesa. */
export function plaster([hi, mid, low, wain]: [string, string, string, string] = ['#2d3468', '#262c5a', '#1f244b', '#1c2147']) {
  const tex = canvasTex(1024, 768, (g, w, h) => {
    const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, hi); v.addColorStop(0.7, mid); v.addColorStop(1, low); g.fillStyle = v; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rand(i) > 0.5 ? '150,165,255' : '4,5,22'},${0.012 + rand(i * 3) * 0.022})`; g.beginPath(); g.ellipse(rand(i * 5) * w, rand(i * 7) * h, 8 + rand(i * 11) * 46, 6 + rand(i * 13) * 30, rand(i) * 3, 0, 7); g.fill(); }
    const top = h * 0.715; g.fillStyle = wain; g.fillRect(0, top, w, h - top); const nn = 26; for (let i = 0; i < nn; i++) { const x = i * w / nn; g.fillStyle = 'rgba(3,4,16,.62)'; g.fillRect(x, top, 5, h); g.fillStyle = 'rgba(130,145,230,.13)'; g.fillRect(x + 5, top, 3, h); }
  }).tex; return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88 });
}
/** Mancha de contato: ancora o objeto no chão. */
export function blob(w: number, d: number, x: number, z: number, a = 0.6) { const t = canvasTex(128, 128, (g, s) => { const r = g.createRadialGradient(s / 2, s / 2, 4, s / 2, s / 2, s / 2); r.addColorStop(0, `rgba(2,2,10,${a})`); r.addColorStop(0.55, `rgba(2,2,10,${a * 0.5})`); r.addColorStop(1, 'rgba(2,2,10,0)'); g.fillStyle = r; g.fillRect(0, 0, s, s); }).tex; const o = mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }), x, 0.006, z, false); o.rotation.x = -Math.PI / 2; o.userData.noAO = true; return o; }

export const hsl = (h: number, s = 1, l = 0.55) => new THREE.Color().setHSL(((h % 1) + 1) % 1, s, l);

export function disposeTree(o: THREE.Object3D) {
  o.traverse(n => {
    const m = n as THREE.Mesh;
    m.geometry?.dispose();
    for (const x of ([] as THREE.Material[]).concat(m.material ?? [])) { (x as THREE.MeshBasicMaterial).map?.dispose(); x.dispose(); }
  });
}
