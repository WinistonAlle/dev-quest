// Onde cada canto da casa fica, como a câmera olha para ele e a casca de cada cômodo.
import * as THREE from 'three';
import type { RoomKey } from '../core/types';
import type { Spot } from './character';
import { ambient, at, ball, blob, box, canvasTex, cyl, group, mat, mesh, planks, plaster, screenMat, tube } from './kit';
import { bush, clear, glass, shiny, steel, wood } from './bits';

const Q = Math.PI / 2, I = Math.PI / 4;
export interface Place { room: RoomKey; p: [number, number, number]; ry: number; w: number; h: number; up: number }
const p = (room: RoomKey, x: number, y: number, z: number, ry: number, w: number, h: number, up = h * 0.38): Place => ({ room, p: [x, y, z], ry, w, h, up });
export const PLACES: Record<string, Place> = {
  bed: p('quarto', 2.72, 0, -1.32, 0, 3.7, 2.9, 0.6), rug: p('quarto', 0.75, 0, 0.9, 0, 3.6, 2.4, 0.1), lamp: p('quarto', -2.0, 0, 2.75, 0, 3, 2.7, 1.0), hobby: p('quarto', 2.5, 0, 2.2, I, 3, 2.6, 0.7),
  sofa: p('sala', 0.75, 0, -1.72, 0, 4, 2.8, 0.6), tv: p('sala', -2.12, 0, 0.75, Q, 3.8, 3, 1.1), table: p('sala', 0.75, 0, -0.1, 0, 3, 2.2, 0.5), art: p('sala', 1.35, 2.3, -2.5, 0, 3.2, 2.3, 0), music: p('sala', -1.8, 0, -1.75, I, 3.2, 2.8, 0.85), nook: p('sala', -2.12, 0, 2.6, Q, 3, 2.6, 0.9), play: p('sala', 2.85, 0, -1.7, -0.12, 3.2, 2.8, 0.95),
  fridge: p('cozinha', -1.95, 0, -2.08, 0, 3, 2.9, 1.0), stove: p('cozinha', -0.72, 0, -2.08, 0, 3.4, 3, 1.05), coffee: p('cozinha', 0.5, 0.98, -2.1, 0, 2, 1.6, 0.3), food: p('cozinha', 2.75, 0.98, -2.05, 0, 2, 1.6, 0.25), dining: p('cozinha', 1.05, 0, 0.75, 0, 4, 3, 0.8), helper: p('cozinha', -2.1, 0, 1.5, Q, 3, 2.6, 0.85),
  train: p('terraco', -1.45, 0, -1.35, 0.45, 3.6, 3, 1.0), garden: p('terraco', 1.55, 0, -2.0, 0, 3.8, 2.9, 0.9), lounge: p('terraco', 1.95, 0, 0.95, 0.5, 3.9, 2.9, 0.7), grill: p('terraco', -1.85, 0, 1.65, Q, 3.4, 2.8, 0.95), air: p('terraco', 0.75, 3.3, -1.7, 0.25, 4.6, 3.2, 0),
};
export const ROOM_SPOT: Record<RoomKey, Spot> = { quarto: 'desk', sala: 'sofa', cozinha: 'kitchen', terraco: 'terrace' };

type G2 = CanvasRenderingContext2D;
const tiles = () => { const t = canvasTex(512, 512, (g: G2, w: number) => { const n = 8, c = w / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? '#7a7f96' : '#3b3f58'; g.fillRect(x * c, y * c, c, c); g.fillStyle = `rgba(255,255,255,${((x * 7 + y * 3) % 5) * 0.012})`; g.fillRect(x * c, y * c, c, c); g.strokeStyle = 'rgba(12,12,24,.6)'; g.lineWidth = 2; g.strokeRect(x * c, y * c, c, c); } }).tex; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.42 }); };
export interface Shell { wall: THREE.MeshStandardMaterial; floor: THREE.MeshStandardMaterial; edge: number; trim: number }
/** Tinta e piso de cada cômodo. */
export const SHELLS: Record<RoomKey, () => Shell> = {
  quarto: () => ({ wall: plaster(), floor: planks(), edge: 0x3a4382, trim: 0x3b437f }),
  sala: () => ({ wall: plaster(['#215058', '#1b434b', '#15353c', '#132e35']), floor: planks(1024, 7, [24, 44, 30]), edge: 0x2c5f68, trim: 0x2f6670 }),
  cozinha: () => ({ wall: plaster(['#6a4238', '#5a382f', '#472c26', '#3d2722']), floor: tiles(), edge: 0x7a4c40, trim: 0x84564a }),
  terraco: () => ({ wall: plaster(), floor: planks(1024, 12, [27, 34, 38]), edge: 0x4a5078, trim: 0x4a5078 }),
};
const NIGHT = new THREE.Color(0x20264a);
interface Fixture { obj: THREE.Object3D; update?: (t: number, dt: number) => void }
/** Janela simples para os cômodos que não vendem janela. */
function pane(sky: THREE.Texture, w: number, h: number, c: number) { const f = wood(c); const g = group(mesh(new THREE.PlaneGeometry(w, h), screenMat(sky, 1.15), 0, 0, 0.03, false), box(w + 0.16, 0.09, 0.12, f, 0, h / 2, 0.05), box(w + 0.26, 0.09, 0.24, f, 0, -h / 2, 0.09), box(0.045, h, 0.07, f, 0, 0, 0.05), box(w, 0.04, 0.07, f, 0, h * 0.12, 0.05)); for (const x of [-1, 1]) g.add(box(0.09, h, 0.12, f, x * w / 2, 0, 0.05)); return g; }
const flatTex = (w: number, d: number, px: number, draw: (g: G2, w: number, h: number) => void) => { const m = mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: canvasTex(px, Math.round(px * d / w), draw).tex, roughness: 1 }), 0, 0.012, 0, false); m.receiveShadow = true; m.rotation.x = -Q; return m; };

/** O que já vem no cômodo e não se troca. */
export function fixtures(room: RoomKey, sky: THREE.Texture): Fixture {
  if (room === 'sala') {
    const bulb = mat(0xffdba0, { glow: 2 }), l = new THREE.PointLight(0xffc27a, 6, 6, 1.5); l.position.set(0.6, 2.5, 0.2);
    const rug = flatTex(3.4, 2.3, 512, (g, w, h) => { g.fillStyle = '#c9553f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f0d9a8'; g.lineWidth = 10; g.strokeRect(18, 18, w - 36, h - 36); g.lineWidth = 4; g.strokeRect(36, 36, w - 72, h - 72); for (let i = 0; i < 5; i++) { const x = w * (0.18 + i * 0.16); g.fillStyle = i % 2 ? '#f0d9a8' : '#2f7f86'; g.beginPath(); g.moveTo(x, h * 0.28); g.lineTo(x + 32, h / 2); g.lineTo(x, h * 0.72); g.lineTo(x - 32, h / 2); g.fill(); g.fillStyle = '#c9553f'; g.beginPath(); g.arc(x, h / 2, 9, 0, 7); g.fill(); } });
    rug.position.set(0.75, 0.012, -0.15); const g = group(rug, at(pane(sky, 1.25, 1.3, 0xc9d4d0), -0.75, 2.2, -2.5), blob(3, 1.4, 0.75, -1.75, 0.7), blob(1.1, 2.6, -2.1, 0.75, 0.6), l);
    // varal de luzinhas acompanha a parede
    const pts: [number, number, number][] = Array.from({ length: 21 }, (_, i) => { const u = i / 20; return [-2.3 + u * 5.5, 3.5 - Math.abs(Math.sin(u * Math.PI * 3)) * 0.28, -2.45]; }); g.add(tube(pts, 0.007, 0x0d0f1c, false, 0.5)); for (const q of pts) g.add(clear(ball(0.034, bulb, q[0], q[1] - 0.045, q[2])));
    return { obj: g, update: () => { bulb.emissiveIntensity = 0.12 + ambient.night * 2.4; l.intensity = ambient.night * 7; } };
  }
  if (room === 'cozinha') {
    const top = mat(0xe9e4da, { rough: 0.25 }), cab = mat(0x2f6f73, { rough: 0.55 }), bulb = mat(0xffe2b0, { glow: 2 }), l = new THREE.PointLight(0xffc888, 6, 6, 1.5); l.position.set(1.0, 2.35, 0.7); const g = group(box(3.3, 0.88, 0.7, cab, 1.7, 0.45, -2.12, 0.02), box(3.36, 0.07, 0.78, top, 1.7, 0.94, -2.1, 0.02), box(3.3, 0.06, 0.6, 0x1b1c26, 1.7, 0.03, -2.12), blob(5.6, 1.6, 0.6, -2.0, 0.65), l);
    for (let i = 0; i < 5; i++) g.add(box(0.6, 0.66, 0.02, mat(0x3a8287, { rough: 0.5 }), 0.4 + i * 0.65, 0.48, -1.765, 0.012), box(0.2, 0.025, 0.03, steel(), 0.4 + i * 0.65, 0.74, -1.745, 0.01));
    g.add(box(0.7, 0.02, 0.44, steel(0x8890a8), 1.65, 0.978, -2.08), box(0.6, 0.012, 0.34, 0x3a3f52, 1.65, 0.988, -2.08), tube([[1.65, 0.98, -2.36], [1.65, 1.36, -2.36], [1.65, 1.42, -2.22], [1.65, 1.3, -2.14]], 0.022, steel(), false, 0.4), at(pane(sky, 1.5, 1.1, 0xf0e4d0), 1.65, 2.2, -2.5));
    for (const x of [0.35, 2.95]) { g.add(box(0.8, 0.045, 0.28, wood(0xb57a45), x, 1.95, -2.36)); for (let i = 0; i < 4; i++) g.add(i % 2 ? cyl(0.055, 0.045, 0.11, shiny([0xe5484d, 0x35a0a8, 0xffc93c, 0xf4f1ea][i]), x - 0.27 + i * 0.18, 2.03, -2.36) : cyl(0.1, 0.06, 0.06, 0xf7f3ea, x - 0.27 + i * 0.18, 2.0, -2.36)); }
    // azulejo atrás da bancada
    const tl = canvasTex(1024, 192, (c, w, h) => { c.fillStyle = '#d9d2c4'; c.fillRect(0, 0, w, h); for (let y = 0; y < 3; y++) for (let x = -1; x < 12; x++) { c.fillStyle = ['#f0eadc', '#e6dfcf', '#ece5d6'][(x * 5 + y * 2 + 9) % 3]; c.fillRect(x * 90 + (y % 2) * 45 + 3, y * 64 + 3, 84, 58); } }).tex; g.add(mesh(new THREE.PlaneGeometry(4.75, 0.86), new THREE.MeshStandardMaterial({ map: tl, roughness: 0.3 }), 1.0, 1.4, -2.49, false));
    const lustre = group(cyl(0.006, 0.006, 1.2, 0x15131a, 1.05, 3.1, 0.75, 6), mesh(new THREE.CylinderGeometry(0.05, 0.3, 0.24, 30, 1, true), Object.assign(mat(0xe0714a, { rough: 0.4 }), { side: THREE.DoubleSide }), 1.05, 2.45, 0.75), ball(0.08, bulb, 1.05, 2.37, 0.75)); lustre.name = 'lustre'; g.add(lustre);
    return { obj: g, update: () => { bulb.emissiveIntensity = 0.1 + ambient.night * 2.6; l.intensity = ambient.night * 3.2; } };
  }
  if (room === 'terraco') {
    const rail = steel(0x8d95b8), g = group(), bulb = mat(0xffd79a, { glow: 2 }), l = new THREE.PointLight(0xffc07a, 6, 7, 1.4); l.position.set(0.4, 2.6, 0.2); g.add(l, box(6.1, 0.34, 0.2, 0x5a6088, 0.4, 0.17, -2.6), box(0.2, 0.34, 6.1, 0x5a6088, -2.6, 0.17, 0.4), clear(box(6.0, 0.66, 0.03, glass(0xa8dcff, 0.16), 0.4, 0.68, -2.6)), clear(box(0.03, 0.66, 6.0, glass(0xa8dcff, 0.16), -2.6, 0.68, 0.4)), box(6.1, 0.05, 0.08, rail, 0.4, 1.03, -2.6), box(0.08, 0.05, 6.1, rail, -2.6, 1.03, 0.4)); for (let i = 0; i < 6; i++) g.add(box(0.05, 0.7, 0.05, rail, -2.6 + i * 1.2, 0.68, -2.6), box(0.05, 0.7, 0.05, rail, -2.6, 0.68, -2.6 + i * 1.2));
    for (const [x, z] of [[-2.55, -2.55], [3.35, -2.55], [-2.55, 3.35]]) g.add(cyl(0.035, 0.045, 3, wood(0x6a4226), x, 1.5, z));
    const run = (a: [number, number], b: [number, number]) => { const pts: [number, number, number][] = Array.from({ length: 13 }, (_, i) => { const u = i / 12; return [a[0] + (b[0] - a[0]) * u, 2.92 - Math.sin(u * Math.PI) * 0.45, a[1] + (b[1] - a[1]) * u]; }); g.add(tube(pts, 0.008, 0x0d0f1c, false, 0.5)); pts.slice(1, -1).forEach(q => g.add(clear(ball(0.045, bulb, q[0], q[1] - 0.05, q[2])))); }; run([-2.55, -2.55], [3.35, -2.55]); run([-2.55, -2.55], [-2.55, 3.35]);
    g.add(bush(0.2, 0x3f9a4c, 3.1, 0.55, -2.2, 6), cyl(0.2, 0.15, 0.4, 0xd2693c, 3.1, 0.2, -2.2));
    // cidade lá embaixo: prédios instanciados, janelas acendem à noite
    const paint = (lit: boolean) => canvasTex(64, 256, (c, w, h) => { c.fillStyle = lit ? '#000' : '#ffffff'; c.fillRect(0, 0, w, h); for (let y = 0; y < 16; y++) for (let x = 0; x < 4; x++) { c.fillStyle = lit ? ((x * 7 + y * 5 + (x * y) % 3) % 5 < 2 ? '#ffcf7a' : '#0a0c18') : '#8fa2c8'; c.fillRect(6 + x * 14, 6 + y * 16, 9, 9); } }).tex; const m = new THREE.MeshStandardMaterial({ map: paint(false), emissiveMap: paint(true), emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.9 });
    const roof = new THREE.MeshStandardMaterial({ color: 0xb9c4e0, roughness: 1 }); const N = 74, im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), [m, m, roof, roof, m, m], N), m4 = new THREE.Matrix4(), c = new THREE.Color(); for (let i = 0; i < N; i++) { const left = i % 2, u = (i * 0.618) % 1, v = (i * 0.414) % 1, d = -5 - v * 13, s = -13 + u * 21, w = 1 + (i % 4) * 0.35, top = -3.2 + (i * 7 % 9) * 0.42 - v * 1.2; m4.makeScale(w, 12, w).setPosition(left ? d : s, top - 6, left ? s : d); im.setMatrixAt(i, m4); im.setColorAt(i, c.setHSL(0.58 + (i % 5) * 0.03, 0.34, 0.3 + (i % 6) * 0.045)); } im.castShadow = im.receiveShadow = false; im.frustumCulled = false; g.add(im);
    const S = 120, a = new Float32Array(S * 3); for (let i = 0; i < S; i++) { const left = i % 2, s = -14 + (i * 0.618 % 1) * 26; a.set([left ? -16 : s, -2 + (i * 0.414 % 1) * 13, left ? s : -16], i * 3); } const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(a, 3)); const sm = new THREE.PointsMaterial({ color: 0xffffff, size: 0.09, transparent: true, opacity: 0, depthWrite: false }); g.add(new THREE.Points(sg, sm));
    const puff = [0, 1, 2].map(i => { const cm = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 }); const k = group(...[[-0.9, 0, 0.6], [0, 0.25, 0.85], [0.95, 0.02, 0.62], [0.3, -0.1, 0.7]].map(([x, y, r]) => mesh(new THREE.SphereGeometry(r, 16, 12), cm, x, y, 0, false))); k.userData.noAO = true; g.add(k); return { k, cm, i }; });
    return { obj: g, update: t => { const n = ambient.night; m.emissiveIntensity = Math.max(0, n - 0.15) * 1.25; m.color.setHex(0xffffff).lerp(NIGHT, n); roof.color.setHex(0xb9c4e0).lerp(NIGHT, n); sm.opacity = Math.max(0, n * 1.2 - 0.3); bulb.emissiveIntensity = 0.12 + n * 2.6; l.intensity = n * 9; puff.forEach(({ k, cm, i }) => { const s = ((t * 0.12 + i * 7) % 24) - 14; k.position.set(i === 1 ? -13 : s, 3.2 + i * 0.9, i === 1 ? s : -13); cm.opacity = 0.85 - n * 0.78; }); } };
  }
  return { obj: group() };
}
