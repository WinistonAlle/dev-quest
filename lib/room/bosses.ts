// Os seis chefes. Todos flutuam, piscam e reagem a dano pelo mesmo contrato.
import * as THREE from 'three';
import { C, at, ball, box, canvasTex, cone, cyl, group, mat, mesh, screenMat, torus, tube } from './kit';

export type BossKind = 'bug' | 'deadline' | 'legacy' | 'merge' | 'meeting' | 'panic';
export interface BossRig { obj: THREE.Group; color: number; update: (t: number) => void }

function eyes(g: THREE.Group, y: number, z: number, gap: number, r: number, iris: number, angry = 0.35) {
  for (const s of [-1, 1]) { const e = group(ball(r, 0xffffff), ball(r * 0.52, mat(iris, { glow: 0.8 }), -s * r * 0.12, 0, r * 0.68), ball(r * 0.27, 0x0a0b14, -s * r * 0.14, 0, r * 1.02), box(r * 2.2, r * 0.6, r * 0.8, 0x15172a, 0, r * 0.92, r * 0.42, r * 0.2)); e.children[3].rotation.z = s * angry; e.position.set(s * gap, y, z); g.add(e); }
}
function teeth(g: THREE.Group, y: number, z: number, w: number, n: number) { for (let i = 0; i < n; i++) { const c = cone(w / n * 0.5, w / n * 0.95, 0xfff6e0, (i - (n - 1) / 2) * w / n, y, z, 4); c.rotation.x = Math.PI; g.add(c); } }

const BUILD: Record<BossKind, () => BossRig> = {
  bug() {
    const s = mat(0x7a2fe0, { rough: 0.25, metal: 0.25 }), d = mat(0x1c1433); const g = group(ball(0.55, s, 0, 0, -0.12, 1.05, 0.88, 1), ball(0.36, d, 0, -0.03, 0.34), box(0.03, 0.05, 0.95, d, 0, 0.44, -0.16)); for (const [x, y, z] of [[-0.3, 0.3, -0.05], [0.32, 0.26, -0.1], [-0.24, 0.32, -0.42], [0.24, 0.34, -0.42]]) g.add(ball(0.1, mat(C.pink, { glow: 1.1 }), x, y, z));
    eyes(g, 0.09, 0.6, 0.16, 0.12, C.red); teeth(g, -0.17, 0.62, 0.26, 4); for (const x of [-1, 1]) g.add(tube([[x * 0.1, 0.25, 0.45], [x * 0.24, 0.62, 0.5], [x * 0.4, 0.7, 0.62]], 0.02, d, false, 0.5), ball(0.05, mat(C.pink, { glow: 2.5 }), x * 0.4, 0.7, 0.62));
    const legs = Array.from({ length: 6 }, (_, i) => { const x = i % 2 ? 1 : -1; const L = group(tube([[0, 0, 0], [x * 0.34, 0.14, 0], [x * 0.5, -0.32, 0]], 0.04, d)); L.position.set(x * 0.42, -0.12, 0.2 - Math.floor(i / 2) * 0.32); g.add(L); return L; });
    const wm = mat(0xc9b6ff, { opacity: 0.35 }); const wings = [-1, 1].map(x => { const w = group(ball(0.4, wm, x * 0.4, 0, -0.1, 1, 0.05, 0.5)); w.position.set(x * 0.12, 0.42, -0.2); g.add(w); return w; });
    return { obj: g, color: C.pink, update: t => { legs.forEach((l, i) => { l.rotation.z = Math.sin(t * 9 + i) * 0.13; }); wings.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * (0.45 + Math.sin(t * 38) * 0.35); }); } };
  },
  deadline() {
    const r = mat(0xd9304a, { rough: 0.3 }), k = mat(0x1b1429); const face = cyl(0.55, 0.55, 0.26, r, 0, 0, 0, 44); face.rotation.x = Math.PI / 2; const g = group(face, mesh(new THREE.CircleGeometry(0.46, 44), mat(0xfff0d2), 0, 0, 0.135), torus(0.5, 0.05, mat(C.gold, { metal: 0.8, rough: 0.3 }), 0, 0, 0.12)); for (const x of [-0.32, 0.32]) g.add(ball(0.18, mat(C.gold, { metal: 0.8, rough: 0.3 }), x, 0.6, 0, 1, 0.8, 1)); g.add(cyl(0.02, 0.02, 0.2, k, 0, 0.62, 0)); eyes(g, 0.1, 0.19, 0.18, 0.12, C.red, 0.5); teeth(g, -0.2, 0.17, 0.42, 6);
    const hand = box(0.03, 0.4, 0.02, k, 0, 0.2, 0, 0.01), piv = group(hand); piv.position.set(0, 0, 0.16); g.add(piv); const arms = [-1, 1].map(x => { const a = group(tube([[0, 0, 0], [x * 0.25, 0.1, 0.05], [x * 0.42, -0.1, 0.12]], 0.04, k, false, 0.5), ball(0.09, 0xfff0d2, x * 0.43, -0.13, 0.12)); a.position.set(x * 0.52, 0, 0); g.add(a); return a; });
    return { obj: g, color: C.red, update: t => { piv.rotation.z = -Math.floor(t * 3) * 0.52; g.children[3].position.x = -0.32 + Math.sin(t * 40) * 0.012; arms.forEach((a, i) => { a.rotation.z = Math.sin(t * 5 + i * 3) * 0.4; }); } };
  },
  legacy() {
    const st = mat(0x6e7a6a, { rough: 0.95 }), ms = mat(0x4c9a4a, { rough: 1 }), n = mat(0x9dff57, { glow: 1.4 }); const g = group(box(0.95, 0.72, 0.62, st, 0, 0.05, 0, 0.09), box(0.62, 0.36, 0.5, st, 0, 0.56, 0.05, 0.08), box(0.7, 0.07, 0.52, ms, 0, 0.75, 0.04), ball(0.17, ms, -0.4, 0.42, 0.12, 1.3, 0.4, 1), ball(0.13, ms, 0.4, 0.4, 0.18, 1.3, 0.4, 1)); for (const x of [-0.15, 0.15]) g.add(box(0.14, 0.07, 0.03, n, x, 0.58, 0.31, 0.01)); g.add(box(0.36, 0.05, 0.02, 0x20241f, 0, 0.45, 0.31, 0.01));
    const lab = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#e4d9bd'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a372c'; c.font = 'bold 34px monospace'; c.fillText('COBOL', 20, 52); c.font = '22px monospace'; c.fillText('nao mexer!!', 20, 94); }).tex; g.add(mesh(new THREE.PlaneGeometry(0.46, 0.23), new THREE.MeshStandardMaterial({ map: lab }), 0, 0.1, 0.316)); const fists = [-1, 1].map(x => { const f = group(box(0.3, 0.32, 0.32, st, 0, 0, 0, 0.08), box(0.31, 0.06, 0.33, ms, 0, 0.14, 0, 0.02)); f.position.set(x * 0.74, -0.15, 0.2); g.add(f); return f; });
    const rocks = [0, 1, 2].map(i => { const r = mesh(new THREE.DodecahedronGeometry(0.09 + i * 0.02), st); g.add(r); return r; }); return { obj: g, color: 0x9dff57, update: t => { fists.forEach((f, i) => { f.position.y = -0.15 + Math.sin(t * 1.8 + i * 2.5) * 0.12; }); rocks.forEach((r, i) => { const a = t * 0.8 + i * 2.1; r.position.set(Math.cos(a) * 0.45, -0.55 + Math.sin(t + i) * 0.05, Math.sin(a) * 0.35); r.rotation.set(a, a, 0); }); } };
  },
  merge() {
    const g = group(); const heads = ([[-1, C.green, '<<<'], [1, C.red, '>>>']] as const).map(([x, c, s]) => { const m = mat(c, { rough: 0.35 }); const tex = canvasTex(128, 64, (k, w, h) => { k.clearRect(0, 0, w, h); k.fillStyle = '#0a0b14'; k.font = 'bold 54px monospace'; k.textAlign = 'center'; k.fillText(s, w / 2, 50); }).tex; const h = group(ball(0.36, m), cone(0.09, 0.26, 0xfff0d2, -0.18, 0.36, 0), cone(0.09, 0.26, 0xfff0d2, 0.18, 0.36, 0), mesh(new THREE.PlaneGeometry(0.36, 0.18), new THREE.MeshBasicMaterial({ map: tex, transparent: true }), 0, 0.23, 0.32, false)); eyes(h, 0.03, 0.3, 0.13, 0.09, x < 0 ? 0x0a8f50 : 0x8f0a28); teeth(h, -0.16, 0.32, 0.26, 4); h.position.set(x * 0.44, 0.28, 0); g.add(h, tube([[x * 0.44, 0.1, -0.02], [x * 0.3, -0.18, -0.05], [0, -0.45, -0.05]], 0.13, m, false, 0.5)); return h; }); g.add(ball(0.24, 0x2b2350, 0, -0.5, -0.05), torus(0.2, 0.035, mat(C.gold, { glow: 1.4 }), 0, -0.36, -0.03));
    return { obj: g, color: C.green, update: t => heads.forEach((h, i) => { h.rotation.y = (i ? -1 : 1) * (0.35 + Math.sin(t * 2.3 + i) * 0.35); h.position.y = 0.28 + Math.sin(t * 3 + i * Math.PI) * 0.07; }) };
  },
  meeting() {
    const m = mat(0x3f7cff, { rough: 0.4 }); const g = group(box(1.0, 0.76, 0.3, m, 0, 0.05, 0, 0.15), cone(0.17, 0.3, m, -0.24, -0.42, 0)); g.children[1].rotation.x = Math.PI; eyes(g, 0.12, 0.17, 0.2, 0.13, C.gold, 0.12); const dots = [0, 1, 2].map(i => { const d = ball(0.055, 0xffffff, (i - 1) * 0.17, -0.16, 0.17); g.add(d); return d; });
    const orb = Array.from({ length: 6 }, (_, i) => { const c = [C.green, C.gold, C.pink, C.cyan, C.red, C.violet][i]; const b = group(box(0.25, 0.2, 0.05, 0xf4f6ff, 0, 0, 0, 0.03), box(0.25, 0.06, 0.055, c, 0, 0.075, 0, 0.02), box(0.14, 0.02, 0.055, 0xa8aec8, 0, -0.02, 0, 0.005)); g.add(b); return b; }); return { obj: g, color: 0x3f7cff, update: t => { dots.forEach((d, i) => { d.position.y = -0.16 + Math.max(0, Math.sin(t * 5 - i * 0.8)) * 0.07; }); orb.forEach((o, i) => { const a = t * 0.7 + i / 6 * 6.283; o.position.set(Math.cos(a) * 0.86, Math.sin(a * 2) * 0.12, Math.sin(a) * 0.62); o.rotation.y = 0.2; }); } };
  },
  panic() {
    const tex = canvasTex(320, 240, (k, w, h) => { k.fillStyle = '#1346d8'; k.fillRect(0, 0, w, h); k.fillStyle = '#fff'; k.font = 'bold 92px monospace'; k.fillText(':(', 26, 104); k.font = '17px monospace'; ['*** KERNEL PANIC ***', '0xDEADBEEF', 'sem ponto de retorno'].forEach((s, i) => k.fillText(s, 28, 150 + i * 26)); }).tex; const sm = screenMat(tex, 1.2), b = mat(0x20233a, { rough: 0.4, metal: 0.3 }); const g = group(box(1.05, 0.84, 0.3, b, 0, 0.05, 0, 0.08), mesh(new THREE.PlaneGeometry(0.9, 0.68), sm, 0, 0.06, 0.156, false), at(cone(0.12, 0.34, C.red), -0.4, 0.58, 0), at(cone(0.12, 0.34, C.red), 0.4, 0.58, 0)); teeth(g, -0.42, 0.1, 0.8, 7); g.children[2].rotation.z = 0.35; g.children[3].rotation.z = -0.35;
    const tent = Array.from({ length: 5 }, (_, i) => { const c = group(tube([[0, 0, 0], [0.05, -0.22, 0.05], [-0.04, -0.44, 0], [0.06, -0.62, 0.08]], 0.035, [C.red, C.gold, C.green, C.cyan, C.pink][i], false, 0.5)); c.position.set((i - 2) * 0.2, -0.33, -0.08); g.add(c); return c; }); return { obj: g, color: 0x4d7dff, update: t => { tent.forEach((c, i) => { c.rotation.set(Math.sin(t * 2.2 + i) * 0.25, 0, Math.sin(t * 1.7 + i * 1.3) * 0.3); }); sm.color.setScalar(Math.sin(t * 9) * Math.sin(t * 2.3) > 0.75 ? 0.5 : 1.2); } };
  },
};
export const buildBoss = (k: BossKind) => { return BUILD[k](); };
