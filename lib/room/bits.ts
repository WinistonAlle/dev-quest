// Formas que se repetem entre os cômodos. Tudo olha para +z e nasce no chão, salvo quando dito.
import * as THREE from 'three';
import { at, ball, box, canvasTex, cyl, cone, group, mat, mesh, part, screenMat, torus, type Part } from './kit';

export const DESK_H = 1.0;
export const wood = (c = 0x8a5230) => mat(c, { rough: 0.55 });
export const steel = (c = 0xb9c0d8) => mat(c, { rough: 0.28, metal: 0.8 });
export const cloth = (c: number) => mat(c, { rough: 0.95 });
export const shiny = (c: number) => mat(c, { rough: 0.25 });
export const glass = (c = 0xa8d8ff, opacity = 0.22) => { const m = mat(c, { rough: 0.05, opacity }); m.depthWrite = false; m.side = THREE.DoubleSide; return m; };
export const clear = <T extends THREE.Object3D>(o: T) => { o.castShadow = false; return o; };
export const rx = <T extends THREE.Object3D>(o: T, x: number, z = 0) => { o.rotation.x = x; o.rotation.z = z; return o; };
/** Quatro pés. */
export const legs = (w: number, d: number, h: number, m: THREE.Material | number, t = 0.07) => group(...[-1, 1].flatMap(x => [-1, 1].map(z => box(t, h, t, m, x * w / 2, h / 2, z * d / 2, 0.015))));
/** Desenho em canvas numa placa. `lit`: a placa brilha sozinha. */
export function card(w: number, h: number, px: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, lit = 0) {
  const t = canvasTex(px, Math.round(px * h / w), draw); const o = mesh(new THREE.PlaneGeometry(w, h), lit ? screenMat(t.tex, lit) : new THREE.MeshStandardMaterial({ map: t.tex, roughness: 0.85 }), 0, 0, 0, false); o.receiveShadow = !lit; return { obj: o, redraw: t.redraw };
}
export const flat = (w: number, d: number, px: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) => { const c = card(w, d, px, draw).obj; c.rotation.x = -Math.PI / 2; c.position.y = 0.012; return c; };
export const fishy = (c: number, s = 1) => { const m = mat(c, { rough: 0.35, glow: 0.25 }); const tail = cone(0.05, 0.08, m, 0, 0, -0.1, 4); tail.rotation.x = Math.PI / 2; const g = group(ball(0.06, m, 0, 0, 0, 0.55, 0.85, 1.25), tail, ball(0.012, 0x10121f, 0.03, 0.015, 0.05), ball(0.012, 0x10121f, -0.03, 0.015, 0.05)); g.traverse(o => { o.castShadow = false; }); g.scale.setScalar(s); return g; };
/** Cardume que dá voltas dentro de uma caixa w × h × d. */
export function school(colors: number[], w: number, h: number, d: number, y: number, s = 1) {
  const fish = colors.map(c => fishy(c, s)), g = group(...fish);
  return { obj: g, tick: (t: number) => fish.forEach((f, i) => { const a = t * (0.35 + (i % 3) * 0.12) + i * 2.4; f.position.set(Math.cos(a) * w * 0.4, y + Math.sin(t * 0.7 + i * 1.7) * h * 0.3, Math.sin(a) * d * 0.36); f.rotation.y = Math.atan2(-Math.sin(a) * w, Math.cos(a) * d); }) };
}
export function flame(s = 1) {
  const a = clear(cone(0.13, 0.42, mat(0xff7a1f, { glow: 2.4, opacity: 0.85 }), 0, 0.21, 0, 10)), b = clear(cone(0.08, 0.28, mat(0xffd04a, { glow: 3 }), 0, 0.14, 0, 10)); const g = group(a, b); g.scale.setScalar(s);
  return { obj: g, tick: (t: number) => { a.scale.set(1 + Math.sin(t * 13) * 0.1, 1 + Math.sin(t * 9) * 0.16, 1 + Math.cos(t * 11) * 0.1); b.scale.y = 1 + Math.sin(t * 15 + 1) * 0.2; g.rotation.y = t; } };
}
/** Folhagem em bolas. */
export const bush = (r: number, c: number, x: number, y: number, z: number, n = 6) => { const g = group(ball(r, cloth(c), 0, 0, 0)); for (let i = 0; i < n; i++) { const a = i * 2.4, m = cloth(c); m.color.offsetHSL((i % 3 - 1) * 0.012, 0, (i % 4 - 1.5) * 0.03); g.add(ball(r * 0.62, m, Math.cos(a) * r * 0.7, Math.sin(i * 1.7) * r * 0.5, Math.sin(a) * r * 0.7)); } g.position.set(x, y, z); return g; };
export const cushion = (w: number, h: number, d: number, c: number, x: number, y: number, z: number) => box(w, h, d, cloth(c), x, y, z, Math.min(h, d, w) * 0.45);
export const wheel = (r: number, t: number, c = 0x15172a) => { const g = group(torus(r, t, c), torus(r * 0.55, t * 0.35, steel())); return g; };
/** Pula quando tocam: `hop` devolve a altura no instante t. */
export function bouncer(h = 0.25, dur = 0.5) { let at0 = -9, now = 0; return { go: () => { at0 = now; }, y: (t: number) => { now = t; const k = (t - at0) / dur; return k >= 0 && k < 1 ? Math.sin(k * Math.PI) * h : 0; }, on: (t: number) => t - at0 < dur }; }
/** Interruptor com valor suave de 0 a 1. */
export function toggler(on = false) { let want = on ? 1 : 0, v = want; return { flip: () => { want = 1 - want; }, get on() { return want > 0.5; }, k: (dt: number) => (v += (want - v) * (1 - Math.exp(-7 * dt))) }; }
export { at, part }; export type { Part };
