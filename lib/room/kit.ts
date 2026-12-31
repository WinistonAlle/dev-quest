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
export interface Part { obj: THREE.Object3D; update?: (t: number, dt: number) => void }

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

export const hsl = (h: number, s = 1, l = 0.55) => new THREE.Color().setHSL(((h % 1) + 1) % 1, s, l);

export function disposeTree(o: THREE.Object3D) {
  o.traverse(n => {
    const m = n as THREE.Mesh;
    m.geometry?.dispose();
    for (const x of ([] as THREE.Material[]).concat(m.material ?? [])) { (x as THREE.MeshBasicMaterial).map?.dispose(); x.dispose(); }
  });
}
