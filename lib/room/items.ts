// Todos os móveis do quarto, modelados em código. Convenção: cada peça é
// construída olhando para +z; a montagem (engine.ts) a encosta na parede certa.
import * as THREE from 'three';
import { ambient, C, Part, at, ball, box, canvasTex, codeScreen, crtScreen, cone, cyl, group, hsl, mat, mesh, part, screenMat, torus, tube } from './kit';
import { HOUSE } from './items-casa';
import { BEDROOM, BEDROOM_WINDOWS } from './items-quarto';

export const DESK_H = 1.0;
export const SEAT_H = 0.66;

const grainTex = (base: string, dark: string) => { const t = canvasTex(1024, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 150; i++) { const y = (i * 53.7) % h; g.strokeStyle = `rgba(${dark},${0.05 + (i % 6) * 0.035})`; g.lineWidth = 0.7 + (i % 4) * 0.6; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 9 * Math.sin(i), w * 0.6, y - 9 * Math.cos(i), w, y + 4); g.stroke(); } }).tex; return t; };
export const pine = () => new THREE.MeshStandardMaterial({ map: grainTex('#c08550', '70,32,10'), roughness: 0.5 });
export const walnut = () => new THREE.MeshStandardMaterial({ map: grainTex('#7d4a30', '25,8,2'), roughness: 0.42 });
export const metal = () => mat(0x30344d, { rough: 0.35, metal: 0.7 });

// ---------- mesas (3.6 de largura, 1.15 de profundidade) ----------
function deskBasic() {
  const g = group(box(3.5, 0.08, 1.1, pine(), 0, DESK_H - 0.04, 0));
  for (const x of [-1.62, 1.62]) for (const z of [-0.45, 0.45]) g.add(box(0.09, DESK_H - 0.08, 0.09, 0xa26c3c, x, (DESK_H - 0.08) / 2, z));
  g.add(box(3.2, 0.12, 0.04, 0xa26c3c, 0, 0.82, -0.45));
  return part(g);
}
function deskNormal() {
  const g = group(box(3.6, 0.1, 1.15, walnut(), 0, DESK_H - 0.05, 0));
  g.add(box(0.8, 0.84, 1.0, C.woodDark, -1.35, 0.45, 0));
  for (let i = 0; i < 3; i++) { g.add(box(0.7, 0.23, 0.03, walnut(), -1.35, 0.2 + i * 0.26, 0.51)); g.add(box(0.2, 0.025, 0.03, C.gold, -1.35, 0.2 + i * 0.26, 0.54, 0.01)); }
  g.add(box(0.1, 0.9, 1.05, C.woodDark, 1.7, 0.45, 0));
  return part(g);
}
/** Tampo que dobra em cascata até o chão, com LED por baixo: a mesa da arte original. */
function deskWaterfall() {
  const s = new THREE.Shape(); const w = 1.8, r = 0.34, t = 0.12, h = DESK_H;
  s.moveTo(-w, 0); s.lineTo(-w, h - r); s.quadraticCurveTo(-w, h, -w + r, h); s.lineTo(w, h); s.lineTo(w, h - t);
  s.lineTo(-w + r, h - t); s.quadraticCurveTo(-w + t, h - t, -w + t, h - r); s.lineTo(-w + t, 0); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 1.1, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 3, curveSegments: 20 });
  const grain = canvasTex(512, 128, (g, W, H) => {
    g.fillStyle = '#7a452b'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(35,15,8,${0.06 + (i % 5) * 0.04})`; g.beginPath(); const y = (i * 53) % H; g.moveTo(0, y); g.bezierCurveTo(W * 0.3, y + 6, W * 0.6, y - 7, W, y + 3); g.stroke(); }
  }).tex;
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping; grain.repeat.set(0.5, 0.9);
  const wood = new THREE.MeshStandardMaterial({ map: grain, roughness: 0.42 });
  const g = group(mesh(geo, wood, 0, 0, -0.55), box(0.12, DESK_H - 0.12, 1.0, C.woodDark, 1.72, 0.44, 0));
  const led = mat(C.cyan, { glow: 3 }); g.add(box(3.1, 0.03, 0.03, led, 0.1, DESK_H - 0.14, 0.5, 0.012));
  const l = new THREE.PointLight(C.cyan, 5, 3.4, 1.8); l.position.set(0.1, 0.62, 0.35); g.add(l);
  return part(g);
}
function deskStanding() {
  const g = group(box(3.6, 0.09, 1.15, 0x20233a, 0, DESK_H - 0.045, 0), box(3.5, 0.012, 1.05, mat(0x2b2f4c, { rough: 0.9 }), 0, DESK_H + 0.002, 0, 0.005));
  for (const x of [-1.25, 1.25]) g.add(box(0.2, 0.5, 0.14, metal(), x, 0.7, 0), box(0.14, 0.6, 0.1, mat(0x9aa0bd, { rough: 0.25, metal: 0.8 }), x, 0.35, 0), box(0.2, 0.07, 1.0, metal(), x, 0.05, 0));
  g.add(box(0.34, 0.06, 0.05, 0x0c0d18, 1.3, 0.9, 0.56), box(0.12, 0.03, 0.01, mat(C.green, { glow: 2.5 }), 1.24, 0.9, 0.59, 0.004));
  const strip = mat(C.violet, { glow: 3 }); g.add(box(3.4, 0.025, 0.025, strip, 0, DESK_H - 0.1, 0.55, 0.01));
  const l = new THREE.PointLight(C.violet, 4, 3.2, 1.8); l.position.set(0, 0.6, 0.4); g.add(l);
  return part(g);
}

// ---------- monitores ----------
function stand(g: THREE.Group, h = 0.34, w = 0.5) { g.add(box(w, 0.03, 0.26, metal(), 0, 0.015, -0.05), box(0.07, h, 0.05, metal(), 0, h / 2, -0.1)); }
function monCrt() {
  const scr = crtScreen(); const beige = mat(C.cream, { rough: 0.75 });
  const g = group(box(0.92, 0.74, 0.34, beige, 0, 0.5, 0.05, 0.07), box(0.7, 0.56, 0.4, beige, 0, 0.5, -0.24, 0.1), box(0.6, 0.1, 0.5, beige, 0, 0.06, 0), box(0.76, 0.58, 0.04, 0x2a2820, 0, 0.53, 0.21, 0.05));
  g.add(at(mesh(new THREE.PlaneGeometry(0.66, 0.48), screenMat(scr.tex, 1.25), 0, 0, 0, false), 0, 0.53, 0.236), box(0.05, 0.03, 0.02, mat(C.green, { glow: 3 }), 0.36, 0.18, 0.225, 0.008));
  return part(g, t => scr.tick(t));
}
function mon24() {
  const scr = codeScreen(512, 288); const g = group(box(1.28, 0.76, 0.06, 0x14162a, 0, 0.66, 0, 0.025)); stand(g);
  g.add(mesh(new THREE.PlaneGeometry(1.2, 0.67), screenMat(scr.tex, 1.1), 0, 0.67, 0.034, false));
  return part(g, t => scr.tick(t));
}
/** Tela curva: casca de cilindro, com moldura um pouco maior atrás. */
function curved(w: number, h: number, tex: THREE.Texture, y: number) {
  const R = 2.0, a = w / R;
  const shell = (r: number, hh: number, aa: number, m: THREE.Material) => mesh(new THREE.CylinderGeometry(r, r, hh, 48, 1, true, Math.PI - aa / 2, aa), m, 0, y, R, false);
  tex.wrapS = THREE.RepeatWrapping; tex.repeat.x = -1;
  const sm = screenMat(tex, 1.1); sm.side = THREE.BackSide;
  const back = mat(0x14162a, { rough: 0.4 }); back.side = THREE.DoubleSide;
  return group(shell(R + 0.012, h + 0.05, a + 0.025, back), shell(R + 0.05, h, a, back), shell(R, h, a, sm));
}
function monUltra() {
  const scr = codeScreen(1024, 384); const g = group(curved(2.0, 0.78, scr.tex, 0.72)); stand(g, 0.5, 0.7);
  return part(g, t => scr.tick(t));
}
function monTriple() {
  const a = codeScreen(512, 288), b = codeScreen(288, 512, '#79c0ff'); const g = group(curved(1.55, 0.74, a.tex, 0.68)); stand(g, 0.5, 0.6);
  const side = group(box(0.52, 0.94, 0.05, 0x14162a, 0, 0.72, 0), mesh(new THREE.PlaneGeometry(0.46, 0.86), screenMat(b.tex), 0, 0.72, 0.03, false)); g.add(at(side, -1.12, 0, 0.14, 0.38));
  g.add(at(box(1.3, 0.06, 0.05, mat(C.pink, { glow: 1.6 }), 0, 0, 0, 0.02), 0, 1.12, -0.08));
  return part(g, t => { a.tick(t); b.tick(t + 0.2); });
}

// ---------- teclados ----------
function keyboard(o: { body: number; keys: (x: number, t: number) => THREE.Color; glow: number; anim?: boolean; w?: number }) {
  const w = o.w ?? 0.86, cols = 14, rows = 4; const g = group(box(w, 0.045, 0.3, o.body, 0, 0.022, 0, 0.018));
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(w / cols * 0.78, 0.03, 0.05), o.glow ? new THREE.MeshBasicMaterial({ toneMapped: false }) : new THREE.MeshStandardMaterial({ roughness: 0.5 }), cols * rows);
  const m4 = new THREE.Matrix4();
  const paint = (t: number) => { for (let i = 0; i < cols * rows; i++) im.setColorAt(i, o.keys((i % cols) / cols + Math.floor(i / cols) * 0.05, t)); im.instanceColor!.needsUpdate = true; };
  for (let i = 0; i < cols * rows; i++) im.setMatrixAt(i, m4.makeTranslation((i % cols - (cols - 1) / 2) * w / cols * 0.95, 0.055, (Math.floor(i / cols) - 1.5) * 0.066));
  paint(0); g.add(im);
  let n = 0; return part(g, o.anim ? t => { if (n++ % 3 === 0) paint(t); } : undefined);
}
const kbMembrane = () => keyboard({ body: 0xcfc5a8, keys: () => new THREE.Color(0xf0e8d2), glow: 0 });
const kbMech = () => keyboard({ body: 0x1d2036, keys: x => new THREE.Color(x > 0.86 ? 0xe94560 : x < 0.09 ? 0x00ff88 : 0x6a7296), glow: 0 });
const kbRgb = () => keyboard({ body: 0x10121f, keys: (x, t) => hsl(x * 0.8 - t * 0.25, 1, 0.55).multiplyScalar(0.95), glow: 1, anim: true });

// ---------- mouse e periféricos ----------
export const mouse = (c: number) => group(ball(0.075, c, 0, 0.035, 0, 0.72, 0.6, 1.15), box(0.012, 0.012, 0.04, 0x222539, 0, 0.078, -0.035, 0.005));
const perSimple = () => part(at(mouse(0xe8dfc6), 0.68, 0, 0.12));
function perGaming(): Part {
  const rim = mat(C.pink, { glow: 2.4 }); const g = group(box(1.75, 0.012, 0.5, rim, 0.18, 0.005, 0.1, 0.006), box(1.72, 0.018, 0.47, mat(0x12142a, { rough: 0.95 }), 0.18, 0.008, 0.1, 0.008));
  const m = at(mouse(0x1b1d30), 0.72, 0.015, 0.12); m.add(ball(0.02, rim, 0, 0.06, 0.05)); g.add(m);
  return part(g, t => { rim.emissive.copy(hsl(t * 0.09)); rim.color.copy(rim.emissive); });
}
function perDeck(): Part {
  const base = perGaming(); const g = group(base.obj); const deck = group(box(0.42, 0.05, 0.28, 0x15172a, 0, 0.05, 0));
  const cols = [C.green, C.red, C.gold, C.cyan, C.pink, C.violet, C.green, C.cyan];
  cols.forEach((c, i) => deck.add(box(0.075, 0.02, 0.09, mat(c, { glow: 1.3 }), (i % 4 - 1.5) * 0.095, 0.085, (i < 4 ? -0.06 : 0.06), 0.01)));
  deck.rotation.x = 0.35; g.add(at(group(deck), -0.92, 0.02, 0.16, 0.25));
  const mic = group(cyl(0.1, 0.11, 0.025, metal(), 0, 0.012, 0), tube([[0, 0, 0], [0, 0.3, -0.03], [0.05, 0.42, 0.06]], 0.013, metal(), false, 0.5), at(mesh(new THREE.CapsuleGeometry(0.055, 0.1, 6, 16), 0x24273f), 0.06, 0.45, 0.09));
  mic.children[2].rotation.x = 1.1; mic.add(torus(0.057, 0.008, mat(C.red, { glow: 3 }), 0.06, 0.45, 0.09)); g.add(at(mic, -1.3, 0, 0.12, 0.5));
  return part(g, base.update);
}

// ---------- gabinete (fica na ponta da mesa, junto do canto) ----------
function pcBeige() {
  const b = mat(C.cream, { rough: 0.8 }); const g = group(box(0.42, 0.9, 0.8, b, 0, 0.45, 0, 0.03), box(0.32, 0.07, 0.02, 0xbdb193, 0, 0.74, 0.405, 0.01), box(0.32, 0.07, 0.02, 0xbdb193, 0, 0.62, 0.405, 0.01), box(0.2, 0.012, 0.02, 0x3a372c, 0, 0.62, 0.417, 0.004), box(0.06, 0.06, 0.02, 0x9e9479, 0.1, 0.4, 0.41, 0.01));
  const led = mat(C.green, { glow: 3 }); g.add(box(0.025, 0.025, 0.02, led, -0.1, 0.4, 0.41, 0.008)); for (let i = 0; i < 5; i++) g.add(box(0.3, 0.012, 0.02, 0x9e9479, 0, 0.12 + i * 0.035, 0.405, 0.004));
  return part(g, t => { led.emissiveIntensity = Math.sin(t * 23) * Math.sin(t * 7) > 0.2 ? 4 : 0.6; });
}
function fan(r: number) {
  const ring = mat(C.cyan, { glow: 2.6 }); const blades = group(cyl(r * 0.24, r * 0.24, 0.03, 0x1b1e33).rotateX(Math.PI / 2));
  for (let i = 0; i < 7; i++) { const b = box(r * 0.62, r * 0.26, 0.008, mat(0x7079b8, { opacity: 0.55 }), r * 0.5, 0, 0, 0.004); b.castShadow = false; b.rotation.x = 0.5; const p = group(b); p.rotation.z = i / 7 * Math.PI * 2; blades.add(p); }
  return { obj: group(torus(r * 0.9, r * 0.09, ring), blades), ring, blades };
}
function pcGlass() {
  const g = group(box(0.5, 0.05, 0.9, 0x14162a, 0, 0.03, 0), box(0.5, 0.05, 0.9, 0x14162a, 0, 0.97, 0), box(0.04, 0.92, 0.9, 0x14162a, 0.23, 0.5, 0), box(0.5, 0.92, 0.04, 0x14162a, 0, 0.5, -0.43));
  g.add(box(0.03, 0.8, 0.7, 0x1f2340, 0.19, 0.5, -0.05), box(0.24, 0.09, 0.6, 0x2c3157, 0.05, 0.42, -0.08), box(0.2, 0.02, 0.5, mat(C.pink, { glow: 2 }), -0.02, 0.475, -0.06, 0.008));
  const fans = [0.22, 0.5, 0.78].map((y, i) => { const f = fan(0.145); at(f.obj, 0, y, 0.42); g.add(f.obj); return { ...f, i }; });
  const cooler = fan(0.12); at(cooler.obj, 0.13, 0.68, -0.05, -Math.PI / 2); g.add(cooler.obj);
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x9fb4ff, transparent: true, opacity: 0.1, roughness: 0.05 }); const pane = box(0.012, 0.9, 0.88, glass, -0.245, 0.5, 0, 0.004); pane.castShadow = false; g.add(pane);
  const l = new THREE.PointLight(C.pink, 1.6, 1.8, 2); l.position.set(-0.2, 0.6, 0.6); g.add(l);
  return part(g, (t, dt) => { for (const f of [...fans, { ...cooler, i: 3 }]) { f.blades.rotation.z -= dt * 9; f.ring.emissive.copy(hsl(t * 0.12 + f.i * 0.14)); f.ring.color.copy(f.ring.emissive); } l.color.copy(hsl(t * 0.12 + 0.1)); });
}
function pcReactor() {
  const coreM = mat(0x35e6ff, { glow: 3.5 }); const core = mesh(new THREE.IcosahedronGeometry(0.17, 0), coreM, 0, 0.55, 0);
  const g = group(cyl(0.3, 0.36, 0.14, metal(), 0, 0.07, 0, 8), cyl(0.3, 0.26, 0.1, metal(), 0, 1.02, 0, 8), core);
  for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283 + 0.78; g.add(cyl(0.025, 0.025, 0.86, mat(C.gold, { metal: 0.8, rough: 0.3 }), Math.cos(a) * 0.27, 0.55, Math.sin(a) * 0.27)); }
  const rings = [0, 1].map(i => { const r = torus(0.23 + i * 0.03, 0.012, mat(C.gold, { glow: 1.2 }), 0, 0.55, 0); g.add(r); return r; });
  const l = new THREE.PointLight(0x35e6ff, 4, 2.6, 2); l.position.set(0, 0.6, 0.3); g.add(l);
  return part(g, t => { core.rotation.set(t * 0.7, t, 0); core.position.y = 0.55 + Math.sin(t * 2) * 0.03; rings[0].rotation.set(t * 1.3, 0.4, 0); rings[1].rotation.set(0.6, t * 1.1, 0); l.intensity = 4 + Math.sin(t * 5); });
}

// ---------- cadeiras: assento sempre em SEAT_H ----------
export function casters(g: THREE.Group, m: THREE.Material) {
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 + 0.3; const leg = box(0.42, 0.05, 0.07, m, 0.2, 0, 0, 0.02); const p = at(group(leg), 0, 0.12, 0, -a); g.add(p, ball(0.055, 0x0d0e18, Math.cos(a) * 0.4, 0.055, Math.sin(a) * 0.4)); }
  g.add(cyl(0.04, 0.05, 0.42, mat(0x8890b0, { metal: 0.8, rough: 0.3 }), 0, 0.34, 0));
}
function chSimple() {
  const w = mat(0xb0713d), g = group(box(0.62, 0.07, 0.6, w, 0, SEAT_H - 0.035, 0), box(0.54, 0.05, 0.52, 0x3f6fb5, 0, SEAT_H, 0, 0.025));
  for (const x of [-0.26, 0.26]) { g.add(box(0.065, SEAT_H, 0.065, w, x, SEAT_H / 2, 0.25), box(0.065, 1.34, 0.065, w, x, 0.67, -0.27)); }
  g.add(box(0.5, 0.13, 0.04, w, 0, 1.24, -0.27), box(0.5, 0.1, 0.04, w, 0, 1.0, -0.27)); return part(g);
}
function racing(main: number, trim: number, glow = 0) {
  const a = mat(main, { rough: 0.45 }), b = mat(trim, glow ? { glow } : { rough: 0.5 }), k = mat(0x1a1c2e, { rough: 0.4 }); const g = group(); casters(g, k);
  g.add(box(0.7, 0.14, 0.66, a, 0, SEAT_H - 0.06, 0, 0.06), box(0.13, 0.16, 0.62, k, -0.31, SEAT_H - 0.01, 0, 0.06), box(0.13, 0.16, 0.62, k, 0.31, SEAT_H - 0.01, 0, 0.06));
  const back = group(box(0.52, 1.0, 0.13, a, 0, 0.52, 0, 0.06), box(0.14, 0.6, 0.18, k, -0.27, 0.42, 0.04, 0.06), box(0.14, 0.6, 0.18, k, 0.27, 0.42, 0.04, 0.06), box(0.42, 0.26, 0.12, a, 0, 1.0, 0, 0.055), box(0.06, 0.8, 0.02, b, -0.13, 0.5, -0.07, 0.01), box(0.06, 0.8, 0.02, b, 0.13, 0.5, -0.07, 0.01), box(0.3, 0.12, 0.08, b, 0, 0.95, 0.08, 0.035));
  back.rotation.x = -0.12; g.add(at(back, 0, SEAT_H + 0.02, -0.33)); back.rotation.x = -0.12;
  for (const x of [-0.42, 0.42]) g.add(box(0.05, 0.28, 0.07, k, x, SEAT_H + 0.08, -0.02), box(0.1, 0.05, 0.34, k, x, SEAT_H + 0.24, 0.04, 0.02));
  return part(g);
}
function chErgo() {
  const k = mat(0x23263d, { rough: 0.4 }), net = mat(0x4b5378, { opacity: 0.8 }), al = mat(0xc4cae0, { metal: 0.85, rough: 0.25 }); const g = group(); casters(g, al);
  g.add(box(0.68, 0.09, 0.62, k, 0, SEAT_H - 0.04, 0, 0.045));
  const back = group(); for (let i = 0; i < 9; i++) back.add(box(0.6 - Math.abs(i - 4) * 0.018, 0.045, 0.03, net, 0, 0.1 + i * 0.085, Math.sin(i / 8 * 3.1) * 0.06, 0.015));
  back.add(tube([[-0.31, 0.06, 0], [-0.33, 0.45, 0.05], [-0.28, 0.84, 0], [0.28, 0.84, 0], [0.33, 0.45, 0.05], [0.31, 0.06, 0]], 0.022, k, true, 0.4), box(0.07, 0.8, 0.05, al, 0, 0.36, -0.07, 0.02)); back.rotation.x = -0.14; g.add(back); back.position.set(0, SEAT_H, -0.31);
  for (const x of [-0.4, 0.4]) g.add(box(0.04, 0.24, 0.06, al, x, SEAT_H + 0.08, 0), box(0.09, 0.04, 0.32, k, x, SEAT_H + 0.22, 0.04, 0.018));
  return part(g);
}

// ---------- janelas (z = 0 é a parede; o céu vem do motor) ----------
export type Win = (sky: THREE.Texture) => Part;
export const skyPane = (geo: THREE.BufferGeometry, sky: THREE.Texture) => mesh(geo, screenMat(sky, 1.15), 0, 0, 0.03, false);
const winRound: Win = sky => {
  const f = mat(0x4c55a0, { rough: 0.5 }); const pane = new THREE.CircleGeometry(0.72, 48);
  return part(group(skyPane(pane, sky), torus(0.76, 0.085, f, 0, 0, 0.05), box(0.05, 1.44, 0.06, f, 0, 0, 0.06), box(1.44, 0.05, 0.06, f, 0, 0, 0.06)));
};
const winPano: Win = sky => {
  const f = mat(0x4c55a0, { rough: 0.5 }), W = 2.5, H = 1.35;
  return part(group(skyPane(new THREE.PlaneGeometry(W, H), sky), box(W + 0.16, 0.1, 0.14, f, 0, H / 2, 0.05), box(W + 0.26, 0.1, 0.26, f, 0, -H / 2, 0.09), ...[-W / 2, -W / 6, W / 6, W / 2].map(x => box(0.08, H, 0.1, f, x, 0, 0.05))));
};
const winNeon: Win = sky => {
  const n = mat(C.pink, { glow: 2.4 }), n2 = mat(C.cyan, { glow: 2.4 }); const hex = (r: number): [number, number, number][] => Array.from({ length: 6 }, (_, i) => [Math.cos(i / 6 * 6.283) * r, Math.sin(i / 6 * 6.283) * r, 0.08]);
  const geo = new THREE.CircleGeometry(0.86, 6); const g = group(skyPane(geo, sky), tube(hex(0.9), 0.035, n, true), tube(hex(1.02), 0.018, n2, true)); const l = new THREE.PointLight(C.pink, 3.5, 3, 2); l.position.z = 0.5; g.add(l);
  return part(g, t => { n.emissiveIntensity = 2.2 + Math.sin(t * 1.7) * 0.35; });
};

// ---------- parede esquerda ----------
const NEON_R = 0.022;
function wallNeon(): Part {
  const m = mat(C.pink, { glow: 3.2 }); const g = group(tube([[-0.28, 0.3, 0], [-0.62, 0, 0], [-0.28, -0.3, 0]], NEON_R, m), tube([[0.13, 0.42, 0], [-0.13, -0.42, 0]], NEON_R, m), tube([[0.28, 0.3, 0], [0.62, 0, 0], [0.28, -0.3, 0]], NEON_R, m)); g.position.z = 0.07;
  const l = new THREE.PointLight(C.pink, 4.5, 3.2, 1.9); l.position.z = 0.45; const o = group(g, l);
  return part(o, t => { const k = Math.sin(t * 1.3) > 0.995 ? 0.35 : 1; m.emissiveIntensity = 3.2 * k; l.intensity = 4.5 * k; });
}
function wallPoster(): Part {
  const poster = (bg: string, fg: string, l1: string, l2: string) => mesh(new THREE.PlaneGeometry(0.62, 0.86), new THREE.MeshStandardMaterial({ map: canvasTex(248, 344, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = 'bold 74px monospace'; g.textAlign = 'center'; g.fillText(l1, w / 2, h * 0.47); g.font = 'bold 21px monospace'; g.fillText(l2, w / 2, h * 0.74); g.fillRect(w * 0.15, h * 0.8, w * 0.7, 5);
  }).tex, roughness: 0.8 }), 0, 0, 0.02);
  const a = poster('#e94560', '#fff3dc', ':wq', 'salve e saia'), b = poster('#ffc93c', '#1b1e33', '{ }', 'sem bugs hoje'); at(a, -0.4, 0.04, 0.02).rotation.z = 0.05; at(b, 0.4, -0.06, 0.025).rotation.z = -0.04; return part(group(a, b));
}
function wallClock(): Part {
  const g = group(cyl(0.52, 0.52, 0.09, mat(C.red, { rough: 0.4 }), 0, 0, 0.05, 40).rotateX(Math.PI / 2), mesh(new THREE.CircleGeometry(0.44, 40), mat(0xfff3dc), 0, 0, 0.1)); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g.add(box(0.025, i % 3 ? 0.05 : 0.1, 0.01, 0x1b1e33, Math.sin(a) * 0.37, Math.cos(a) * 0.37, 0.108, 0.004)); (g.children[g.children.length - 1] as THREE.Object3D).rotation.z = -a; }
  const hand = (len: number, w: number, c: number) => { const p = group(box(w, len, 0.015, c, 0, len / 2, 0, 0.005)); p.position.z = 0.12; g.add(p); return p; }; const h = hand(0.2, 0.035, 0x1b1e33), m = hand(0.31, 0.025, 0x1b1e33), s = hand(0.35, 0.012, C.red);
  return part(g, () => { const d = new Date(); s.rotation.z = -d.getSeconds() / 60 * 6.283; m.rotation.z = -(ambient.hour % 1) * 6.283; h.rotation.z = -(ambient.hour % 12) / 12 * 6.283; });
}
function wallFloppy(): Part {
  const au = mat(C.gold, { metal: 0.85, rough: 0.28 }); return part(group(box(1.15, 1.15, 0.06, 0x14162a, 0, 0, 0.03), box(0.8, 0.8, 0.06, au, 0, 0, 0.08, 0.04), box(0.44, 0.24, 0.03, mat(0xfff0b8, { metal: 0.6, rough: 0.3 }), 0.03, 0.27, 0.12, 0.01), box(0.09, 0.17, 0.035, 0x14162a, 0.13, 0.27, 0.125, 0.005), box(0.58, 0.34, 0.02, 0xfff3dc, 0, -0.18, 0.115, 0.01), ...[0, 1, 2].map(i => box(0.44, 0.02, 0.01, 0xb99b45, 0, -0.1 - i * 0.08, 0.128, 0.003))));
}

// ---------- chão ----------
function envMessy(): Part {
  const g = group(box(0.62, 0.05, 0.62, 0xb98555, 1.2, 0.03, -0.1, 0.012)); const lid = box(0.62, 0.62, 0.03, 0xc7935f, 0, 0.31, 0, 0.012); const p = at(group(lid), 1.2, 0.05, -0.41); p.rotation.x = -0.35; g.add(p);
  const pz = mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.03, 24, 1, false, 0, 4.6), 0xf2b544, 1.2, 0.07, -0.1); g.add(pz); for (let i = 0; i < 5; i++) g.add(cyl(0.035, 0.035, 0.012, C.red, 1.2 + Math.cos(i * 0.95 + 1.8) * 0.15, 0.09, -0.1 + Math.sin(i * 0.95 + 4.2) * 0.13));
  [[1.35, 1.5, 0.4], [-0.1, 1.75, 1.2], [1.75, 0.55, 2]].forEach(([x, z, r]) => { const s = box(0.3, 0.006, 0.4, 0xe7e9f5, x, 0.006, z, 0.002); s.rotation.y = r; g.add(s); });
  [[1.55, 1.05, C.red], [1.7, 1.2, C.green]].forEach(([x, z, c]) => g.add(cyl(0.06, 0.06, 0.2, mat(c, { metal: 0.6, rough: 0.3 }), x, 0.1, z))); const fallen = cyl(0.06, 0.06, 0.2, mat(C.cyan, { metal: 0.6, rough: 0.3 }), 1.35, 0.06, 0.85); fallen.rotation.set(Math.PI / 2, 0, 0.6); g.add(fallen);
  [0x3f6fb5, 0x35609e, 0x4d7dc4].forEach((c, i) => g.add(ball(0.2, c, 0.15 + i * 0.16, 0.07, 1.6 + (i % 2) * 0.12, 1.1, 0.42, 0.9))); return part(g);
}
export function plantPot(leaf: number, n = 9, s = 1) {
  const g = group(cyl(0.27, 0.2, 0.42, 0xd2693c, 0, 0.21, 0), cyl(0.3, 0.3, 0.08, 0xde7a4b, 0, 0.42, 0), cyl(0.25, 0.25, 0.02, 0x3a2418, 0, 0.455, 0)); const sway: THREE.Object3D[] = [];
  const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.bezierCurveTo(0.26, 0.03, 0.24, 0.34, 0, 0.5); shape.bezierCurveTo(-0.24, 0.34, -0.26, 0.03, 0, 0); const lg = new THREE.ShapeGeometry(shape, 12); const pos = lg.attributes.position; for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i); pos.setZ(i, -Math.abs(x) * 0.35 - y * y * 0.5); } lg.computeVertexNormals();
  for (let i = 0; i < n; i++) { const a = i * 2.4, tilt = 0.3 + (i % 3) * 0.27, len = 0.5 + ((i * 7) % 5) * 0.09; const lm = mat(leaf, { rough: 0.5 }); lm.color.offsetHSL((i % 3) * 0.012, 0, (i % 4 - 1.5) * 0.03); lm.side = THREE.DoubleSide; const lf = mesh(lg, lm, 0, len, 0); lf.rotation.x = -0.5; const p = group(cyl(0.014, 0.018, len, 0x2f7a45, 0, len / 2, 0, 8), lf); p.rotation.order = 'YXZ'; p.rotation.set(tilt, a, 0); p.position.y = 0.44; g.add(p); sway.push(p); }
  g.scale.setScalar(s); return part(g, t => sway.forEach((p, i) => { p.rotation.z = Math.sin(t * 0.9 + i) * 0.025; }));
}
function envPlant(): Part { const p = plantPot(0x35a85a, 11, 1.15); at(p.obj, 1.86, 0, -2.02); const q = plantPot(0x57b86b, 7, 0.6); at(q.obj, -2.1, 0, 1.75); return part(group(p.obj, q.obj), (t, d) => { p.update!(t, d); q.update!(t + 2, d); }); }
function envPro(): Part {
  const p = plantPot(0x35a85a, 11, 1.1); at(p.obj, 1.86, 0, -2.02); const a = mat(C.cyan, { glow: 2.6 }), b = mat(C.pink, { glow: 2.6 }); const g = group(p.obj, box(5.7, 0.035, 0.035, a, 0.4, 0.2, -2.4, 0.015), box(0.035, 0.035, 5.7, b, -2.4, 0.2, 0.4, 0.015));
  return part(g, (t, d) => { p.update!(t, d); a.emissive.copy(hsl(t * 0.05 + 0.5)); a.color.copy(a.emissive); b.emissive.copy(hsl(t * 0.05 + 0.85)); b.color.copy(b.emissive); });
}

// ---------- mascotes (andam/flutuam num laço perto da origem local) ----------
export const eye = (x: number, y: number, z: number, r = 0.035, c = 0x10121f) => { const e = group(ball(r, c), ball(r * 0.35, mat(0xffffff, { glow: 1 }), r * 0.35, r * 0.4, r * 0.75)); e.position.set(x, y, z); return e; };
function petDuck(): Part {
  const y = mat(0xffd23c, { rough: 0.35 }); const g = group(ball(0.2, y, 0, 0.18, 0, 0.95, 0.82, 1.2), ball(0.14, y, 0, 0.42, 0.1), cone(0.05, 0.1, 0xff8a2b, 0, 0.4, 0.26), eye(-0.06, 0.46, 0.21, 0.022), eye(0.06, 0.46, 0.21, 0.022), cone(0.07, 0.15, y, 0, 0.27, -0.24)); g.children[2].rotation.x = Math.PI / 2; g.children[5].rotation.x = -0.9;
  const o = group(g); return part(o, t => { const hop = Math.abs(Math.sin(t * 3)) * (Math.sin(t * 0.4) > 0 ? 1 : 0); g.position.y = hop * 0.09; g.rotation.y = Math.sin(t * 0.4) * 0.9 + 0.7; });
}
function petCat(): Part {
  const f = mat(0xf29a4a), w = mat(0xfff0dc); const tail = group(tube([[0, 0, 0], [0.02, 0.14, -0.12], [0, 0.34, -0.12], [0.05, 0.44, -0.04]], 0.033, f, false, 0.5)); tail.position.set(0, 0.14, -0.22);
  const head = group(ball(0.17, f, 0, 0, 0, 1.08, 0.95, 0.95), cone(0.065, 0.13, f, -0.1, 0.16, 0, 4), cone(0.065, 0.13, f, 0.1, 0.16, 0, 4), ball(0.07, w, 0, -0.045, 0.125, 1.1, 0.75, 0.8), ball(0.018, 0xe06a7a, 0, -0.01, 0.185), eye(-0.075, 0.03, 0.14, 0.026), eye(0.075, 0.03, 0.14, 0.026)); head.position.set(0, 0.44, 0.13);
  const g = group(ball(0.19, f, 0, 0.2, -0.04, 0.9, 1.05, 1.1), ball(0.12, w, 0, 0.2, 0.1, 0.8, 1, 0.7), ball(0.055, w, -0.09, 0.05, 0.16, 1, 0.8, 1.3), ball(0.055, w, 0.09, 0.05, 0.16, 1, 0.8, 1.3), tail, head); g.rotation.y = 0.7;
  return part(group(g), t => { tail.rotation.z = Math.sin(t * 1.8) * 0.4; head.rotation.y = Math.sin(t * 0.5) * 0.5; head.rotation.z = Math.sin(t * 0.9) * 0.07; g.scale.y = 1 + Math.sin(t * 2.2) * 0.012; });
}
function petDrone(): Part {
  const s = mat(0xe6eaff, { rough: 0.3 }), v = mat(0x0c0e1a, { rough: 0.1 }), n = mat(C.green, { glow: 3 }); const g = group(ball(0.19, s), ball(0.15, v, 0, 0.01, 0.075, 1, 0.75, 0.9), ball(0.024, n, -0.055, 0.02, 0.205), ball(0.024, n, 0.055, 0.02, 0.205), torus(0.25, 0.018, n), cyl(0.05, 0.02, 0.05, n, 0, -0.19, 0)); g.children[4].rotation.x = Math.PI / 2;
  return part(group(g), t => { g.position.set(Math.sin(t * 0.5) * 0.35, 1.2 + Math.sin(t * 1.6) * 0.08, Math.cos(t * 0.5) * 0.25); g.rotation.y = 0.7 + Math.sin(t * 0.5) * 0.6; g.rotation.z = Math.cos(t * 0.5) * 0.15; });
}
function petBug(): Part {
  const s = mat(C.green, { rough: 0.25, metal: 0.4 }); const g = group(ball(0.2, s, 0, 0.17, -0.03, 1, 0.72, 1.2), ball(0.11, 0x15172a, 0, 0.17, 0.2), eye(-0.055, 0.21, 0.28, 0.03, 0xffffff), eye(0.055, 0.21, 0.28, 0.03, 0xffffff), box(0.012, 0.02, 0.42, 0x0b3d26, 0, 0.31, -0.03, 0.005)); const legs: THREE.Object3D[] = []; for (let i = 0; i < 6; i++) { const L = tube([[0, 0, 0], [0.12, 0.05, 0], [0.18, -0.12, 0]], 0.014, 0x15172a); const p = at(group(L), (i % 2 ? 1 : -1) * 0.13, 0.13, (Math.floor(i / 2) - 1) * 0.13, i % 2 ? 0 : Math.PI); g.add(p); legs.push(p); }
  return part(group(g), t => { const a = t * 0.45; g.position.set(Math.cos(a) * 0.5, 0, Math.sin(a) * 0.38); g.rotation.y = -a; legs.forEach((l, i) => { l.rotation.z = Math.sin(t * 12 + i * 2.1) * 0.22; }); });
}

// ---------- coisas que sempre moram no quarto ----------
export function deskLamp() {
  const m = mat(0xd9304a, { rough: 0.32, metal: 0.2 }), k = mat(0x9aa0bd, { metal: 0.85, rough: 0.25 }); const shade = mesh(new THREE.CylinderGeometry(0.05, 0.15, 0.2, 28, 1, true), m); (shade.material as THREE.Material).side = THREE.DoubleSide;
  const headG = group(shade, ball(0.052, mat(0xffd9a0, { glow: 4 }), 0, -0.05, 0)); headG.position.set(0.12, 0.56, 0.2); headG.rotation.set(-0.45, 0, 0.35);
  return group(cyl(0.12, 0.135, 0.035, m, 0, 0.017, 0), tube([[0, 0.02, 0], [-0.1, 0.34, -0.02], [0.1, 0.64, 0.14]], 0.012, k, false, 0.1), ball(0.024, k, -0.1, 0.34, -0.02), headG);
}
/** Mostrador que acompanha a hora do quarto. */
export function clockFace(w: number, h: number, color = '#ffb347') { let seen = -1; const s = canvasTex(256, 96, (g, W, H) => { g.fillStyle = '#120c08'; g.fillRect(0, 0, W, H); const m = Math.floor(ambient.hour * 60 + 0.001) % 1440; g.fillStyle = color; g.font = 'bold 74px "JetBrains Mono", JetBrainsMono_700Bold, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, W / 2, H / 2 + 5, W * 0.92); }); return { obj: mesh(new THREE.PlaneGeometry(w, h), screenMat(s.tex, 1.3), 0, 0, 0, false), tick: () => { const m = Math.floor(ambient.hour * 60 + 0.001); if (m !== seen) { seen = m; s.redraw(); } } }; }
/** Estante baixa sob a janela: livros, cacto, rádio-relógio, disquetes. */
export function lowShelf() {
  const w = walnut(), d = mat(0x3b2118); const g = group(box(2.3, 0.06, 0.38, w, 0, 0.62, 0), box(2.3, 0.05, 0.38, w, 0, 0.06, 0), box(0.05, 0.6, 0.38, w, -1.12, 0.32, 0), box(0.05, 0.6, 0.38, w, 1.12, 0.32, 0), box(0.04, 0.54, 0.34, w, -0.25, 0.33, 0), box(2.24, 0.56, 0.02, d, 0, 0.33, -0.17));
  const cs = [0xe94560, 0x2f6fb0, 0xffc93c, 0x35a85a, 0x8b5cff, 0xe9e2cf, 0xd2693c, 0x24305f]; let x = -1.05; for (let i = 0; x < -0.33; i++) { const t = 0.045 + (i * 7 % 5) * 0.011, h = 0.3 + (i * 11 % 6) * 0.028; const b = box(t, h, 0.25, mat(cs[(i * 3) % 8], { rough: 0.75 }), x + t / 2, 0.09 + h / 2, 0.02, 0.006); if (i % 6 === 5) b.rotation.z = -0.12; g.add(b, box(t * 0.7, 0.014, 0.004, mat(0xf4e7c0), x + t / 2, 0.09 + h * 0.8, 0.147, 0.001)); x += t + 0.006; }
  g.add(box(0.5, 0.34, 0.3, mat(0xb98555, { rough: 0.95 }), 0.1, 0.26, 0.01, 0.015), box(0.5, 0.045, 0.302, mat(0xd8b27e, { rough: 0.9 }), 0.1, 0.3, 0.011, 0.004)); [0, 1, 2, 3].forEach(i => g.add(at(box(0.34, 0.034, 0.27, cs[(i + 1) % 8], 0, 0, 0, 0.006), 0.72, 0.105 + i * 0.038, 0.01, i * 0.12)));
  const cactus = group(cyl(0.075, 0.058, 0.1, 0xd2693c, 0, 0.05, 0), mesh(new THREE.CapsuleGeometry(0.05, 0.13, 6, 14), 0x4fa866, 0, 0.18, 0), at(mesh(new THREE.CapsuleGeometry(0.022, 0.05, 5, 10), 0x4fa866), 0.07, 0.21, 0), ball(0.022, mat(C.pink, { glow: 0.4 }), 0, 0.3, 0)); g.add(at(cactus, 0.92, 0.65, 0.03));
  const radio = group(box(0.56, 0.25, 0.16, mat(0x2b6f77, { rough: 0.4 }), 0, 0.125, 0, 0.035), box(0.46, 0.17, 0.01, 0x120c08, 0, 0.13, 0.078, 0.01), box(0.008, 0.24, 0.008, metal(), 0.22, 0.36, -0.03, 0.003)); const face = clockFace(0.42, 0.157); radio.add(at(face.obj, 0, 0.13, 0.085)); g.add(at(radio, -0.62, 0.65, 0.04, 0.22));
  return part(g, face.tick);
}
/** Varal de lâmpadas no alto da parede da janela. */
export function fairyLights() { const pts: [number, number, number][] = Array.from({ length: 25 }, (_, i) => { const u = i / 24; return [-2.3 + u * 4.6, 3.5 - Math.abs(Math.sin(u * Math.PI * 3)) * 0.3, 0.05]; }); const bulbs = [0, 1, 2].map(() => mat(0xffb765, { glow: 2.6 })); const g = group(tube(pts, 0.007, 0x0d0f1c, false, 0.5)); pts.forEach((p, i) => { const b = ball(0.032, bulbs[i % 3], p[0], p[1] - 0.045, p[2]); b.castShadow = false; g.add(b); }); return { obj: g, update: (t: number) => bulbs.forEach((b, i) => { b.emissiveIntensity = (2.1 + Math.sin(t * 1.3 + i * 2.1) * 0.9) * (0.06 + 0.94 * ambient.night); }) }; }

export const ITEMS: Record<string, () => Part> = {
  ...BEDROOM, ...HOUSE,
  desk_basic: deskBasic, desk_normal: deskNormal, desk_waterfall: deskWaterfall, desk_standing: deskStanding,
  monitor_crt: monCrt, monitor_24: mon24, monitor_ultrawide: monUltra, monitor_triple: monTriple,
  keyboard_membrane: kbMembrane, keyboard_mechanical: kbMech, keyboard_custom_rgb: kbRgb,
  periph_simple_mouse: perSimple, periph_gaming_mouse: perGaming, periph_stream_deck: perDeck,
  pc_beige: pcBeige, pc_glass: pcGlass, pc_reactor: pcReactor,
  chair_simple: chSimple, chair_gamer: () => racing(0xb3263f, 0xf3d9d9), chair_herman_miller: chErgo, chair_throne: () => racing(0x2b2350, C.gold, 1.1),
  wall_poster: wallPoster, wall_neon: wallNeon, wall_clock: wallClock, wall_floppy: wallFloppy,
  env_messy: envMessy, env_plant: envPlant, env_pro_lighting: envPro,
  pet_duck: petDuck, pet_cat: petCat, pet_drone: petDrone, pet_bug: petBug,
};
export const WINDOWS: Record<string, Win> = { window_round: winRound, window_panoramic: winPano, window_neon: winNeon, ...BEDROOM_WINDOWS };
