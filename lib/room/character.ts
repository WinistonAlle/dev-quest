// O personagem. Não há animação gravada: mãos e pés têm ALVOS e os membros são
// resolvidos por cinemática inversa de dois ossos. Qualquer roupa ou cabelo
// funciona em qualquer movimento, inclusive nos que ainda não existem.
import * as THREE from 'three';
import { C, at, ball, box, cone, cyl, disposeTree, group, mat, mesh, torus, tube } from './kit';
import { DESK_H, SEAT_H } from './items';

export interface Look { skin_tone: string; hair: string; outfit: string; accessory?: string }
export type Spot = 'desk' | 'window' | 'show' | 'arena';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const SKIN: Record<string, number> = { tone_1: 0xf3c6a5, tone_2: 0xd99a6c, tone_3: 0x8a5533, tone_4: 0x5a3521, tone_5: 0x62d08f };
const OUTFIT: Record<string, { top: number; pants: number; hood?: boolean; bare?: boolean; print?: number; cape?: number }> = {
  outfit_tshirt: { top: 0xe9ecf8, pants: 0x3b5fa8, bare: true },
  outfit_hoodie: { top: 0x39407a, pants: 0x3b5fa8, hood: true },
  outfit_hoodie_python: { top: 0x2f6fb0, pants: 0x262b4d, hood: true, print: 0xffd43b },
  outfit_flannel: { top: 0xb8323f, pants: 0x2c3357, print: 0x2a1420 },
  outfit_cape: { top: 0x1d2036, pants: 0x1d2036, print: C.gold, cape: 0xb3263f },
};
const SPOTS: Record<Spot, { x: number; z: number; yaw: number }> = {
  desk: { x: -1.08, z: -0.3, yaw: -Math.PI / 2 },
  window: { x: 0.95, z: -1.5, yaw: Math.PI },
  show: { x: 0.62, z: 0.62, yaw: Math.PI / 4 },
  arena: { x: -0.05, z: 0.75, yaw: 2.45 },
};
const DOOR = [V(-0.85, 0, 0.62), V(0.25, 0, 0.35)];
const ARM = 0.36, LEG = 0.45;

function hair(kind: string): THREE.Group {
  const g = group();
  const brown = mat(kind === 'hair_long' ? 0x3a2030 : kind === 'hair_mohawk' ? C.green : kind === 'hair_spiky' ? 0xe0a83a : 0x5b3626, { rough: 0.55, glow: kind === 'hair_mohawk' ? 0.35 : undefined });
  if (kind === 'hair_mohawk') { for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.4; const c = cone(0.075, 0.24, brown, 0, Math.cos(a) * 0.33, -Math.sin(a) * 0.33, 8); c.rotation.x = -a; g.add(c); } return g; }
  const cap = mesh(new THREE.SphereGeometry(0.285, 32, 20, 0, Math.PI * 2, 0, 1.75), brown, 0, 0.02, -0.03); cap.rotation.x = -0.42; g.add(cap);
  if (kind === 'hair_spiky') { for (let i = 0; i < 15; i++) { const a = i * 2.4, r = Math.sqrt(i / 15) * 0.24; const d = V(Math.cos(a) * r, 0.24 - r * 0.45, Math.sin(a) * r - 0.05).normalize(); const c = cone(0.075, 0.22, brown, d.x * 0.33, d.y * 0.33, d.z * 0.33 - 0.02, 8); c.quaternion.setFromUnitVectors(UP, d); g.add(c); } return g; }
  // mechas: esferas achatadas penteadas para o lado
  ([[-0.12, 0.23, 0.14, 0.12], [0.02, 0.27, 0.13, 0.13], [0.14, 0.22, 0.13, 0.11], [-0.03, 0.29, -0.02, 0.15], [0.12, 0.26, -0.05, 0.13], [-0.15, 0.24, -0.03, 0.12]] as const).forEach(([x, y, z, r], i) => { const b = ball(r, brown, x, y, z, 1.25, 0.6, 0.95); b.rotation.z = 0.25 - i * 0.08; g.add(b); });
  if (kind === 'hair_long') { g.add(ball(0.27, brown, 0, -0.16, -0.12, 1.02, 1.35, 0.62)); for (const x of [-0.24, 0.24]) g.add(ball(0.09, brown, x, -0.12, 0.02, 0.7, 2.1, 0.9)); }
  return g;
}

function accessory(kind?: string): THREE.Object3D | null {
  if (kind === 'acc_glasses') { const m = mat(0x15172a, { rough: 0.3 }); return group(torus(0.075, 0.012, m, -0.095, 0.02, 0.265), torus(0.075, 0.012, m, 0.095, 0.02, 0.265), box(0.05, 0.014, 0.014, m, 0, 0.03, 0.275, 0.005), box(0.012, 0.014, 0.24, m, -0.17, 0.04, 0.15, 0.005), box(0.012, 0.014, 0.24, m, 0.17, 0.04, 0.15, 0.005)); }
  if (kind === 'acc_headphones') {
    const m = mat(0x1a1d33, { rough: 0.35 }), n = mat(C.cyan, { glow: 2.4 }); const g = group(torus(0.315, 0.03, m, 0, 0.02, -0.01, Math.PI));
    for (const s of [-1, 1]) { const c = cyl(0.115, 0.115, 0.08, m, s * 0.3, 0, 0); c.rotation.z = Math.PI / 2; const r = torus(0.075, 0.011, n, s * 0.345, 0, 0); r.rotation.y = Math.PI / 2; g.add(c, r); } return g;
  }
  if (kind === 'acc_cap') { const m = mat(C.red); const dome = mesh(new THREE.SphereGeometry(0.315, 32, 16, 0, 6.29, 0, 1.45), m, 0, 0.05, -0.02); const brim = cyl(0.2, 0.2, 0.025, m, 0, 0.1, 0.27); brim.scale.z = 0.85; return group(dome, brim); }
  if (kind === 'acc_crown') { const m = mat(C.gold, { metal: 0.85, rough: 0.22, glow: 0.12 }); const band = mesh(new THREE.CylinderGeometry(0.215, 0.2, 0.09, 32, 1, true), m, 0, 0.33, -0.03); (band.material as THREE.Material).side = THREE.DoubleSide; const g = group(band); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; g.add(cone(0.045, 0.13, m, Math.sin(a) * 0.205, 0.42, Math.cos(a) * 0.205 - 0.03, 8), ball(0.022, mat(C.red, { glow: 1 }), Math.sin(a) * 0.205, 0.49, Math.cos(a) * 0.205 - 0.03)); } g.rotation.x = -0.1; return g; }
  return null;
}

interface Pose { hip: number; hipZ: number; lean: number; hy: number; hp: number; hL: THREE.Vector3; hR: THREE.Vector3; fL: THREE.Vector3; fR: THREE.Vector3 }

export class Character {
  root = group();
  /** a cadeira escuta isto para rolar para trás quando ele levanta */
  seated = 1;
  private body = group(); private head = group();
  private limbs: { a: THREE.Mesh; b: THREE.Mesh }[] = []; private hands: THREE.Object3D[] = []; private feet: THREE.Object3D[] = [];
  private cape?: THREE.Object3D; private lids: THREE.Object3D[] = [];
  private pose: Pose = { hip: SEAT_H + 0.12, hipZ: 0, lean: 0.08, hy: 0, hp: 0, hL: V(0.2, 1.08, 0.5), hR: V(-0.55, 1.08, 0.5), fL: V(0.14, 0.06, 0.45), fR: V(-0.14, 0.06, 0.45) };
  private path: THREE.Vector3[] = []; private spot: Spot = 'desk'; private walk = 0;
  private cheerT = 0; private throwT = 0; private onRelease?: () => void;

  constructor(look: Look) { this.root.add(this.body); const s = SPOTS.desk; this.root.position.set(s.x, 0, s.z); this.root.rotation.y = s.yaw; this.dress(look); }

  dress(look: Look) {
    disposeTree(this.body); this.body.clear(); this.limbs = []; this.hands = []; this.feet = []; this.lids = []; this.head = group(); this.cape = undefined;
    const o = OUTFIT[look.outfit] ?? OUTFIT.outfit_hoodie; const skin = mat(SKIN[look.skin_tone] ?? SKIN.tone_1, { rough: 0.55 }); const top = mat(o.top, { rough: 0.8 }), pants = mat(o.pants, { rough: 0.85 });
    // tronco: perfil torneado, mais largo no quadril do moletom
    const prof = [[0, -0.06], [0.17, -0.06], [0.215, 0], [0.215, 0.12], [0.2, 0.3], [0.17, 0.44], [0.09, 0.54], [0, 0.56]].map(([x, y]) => new THREE.Vector2(x, y));
    const torso = mesh(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(28), 32), top); torso.scale.z = 0.82; torso.name = 'torso';
    const T = group(torso); T.name = 'T'; this.body.add(T);
    if (o.hood) { const h = torus(0.135, 0.062, top, 0, 0.53, -0.045); h.rotation.x = 1.25; T.add(h, ball(0.13, top, 0, 0.47, -0.15, 1.05, 0.95, 0.55), tube([[-0.05, 0.47, 0.13], [-0.055, 0.34, 0.172]], 0.009, 0xe9ecf8), tube([[0.05, 0.47, 0.13], [0.055, 0.32, 0.175]], 0.009, 0xe9ecf8)); }
    if (o.print) { const p = mat(o.print); if (look.outfit === 'outfit_flannel') for (const y of [0.08, 0.2, 0.32]) { const r = torus(0.213 - y * 0.05, 0.007, p, 0, y, 0); r.rotation.x = Math.PI / 2; r.scale.y = 0.83; T.add(r); } else { T.add(at(box(0.15, 0.15, 0.02, p, 0, 0, 0, 0.03), 0, 0.22, 0.17), at(box(0.22, 0.22, 0.02, p, 0, 0, 0, 0.04), 0, 0.24, -0.168)); } }
    if (o.cape) { const m = mat(o.cape, { rough: 0.7 }); m.side = THREE.DoubleSide; const g = new THREE.CylinderGeometry(0.2, 0.4, 0.86, 24, 6, true, Math.PI * 0.62, Math.PI * 0.76); g.translate(0, -0.43, 0); this.cape = mesh(g, m, 0, 0.52, 0); T.add(this.cape); }
    T.add(cyl(0.075, 0.085, 0.12, skin, 0, 0.58, 0), this.head);
    this.head.position.set(0, 0.8, 0.015);
    this.head.add(ball(0.265, skin, 0, 0, 0, 1, 1.02, 0.96), ball(0.055, skin, -0.262, -0.01, 0, 0.5, 1, 0.8), ball(0.055, skin, 0.262, -0.01, 0, 0.5, 1, 0.8), ball(0.03, skin, 0, -0.035, 0.258));
    for (const x of [-0.095, 0.095]) { const e = group(ball(0.034, 0x15131f, 0, 0, 0, 0.85, 1.25, 0.5), ball(0.011, mat(0xffffff, { glow: 1 }), 0.012, 0.016, 0.015)); e.position.set(x, 0.025, 0.24); this.head.add(e, box(0.07, 0.016, 0.02, 0x3a2030, x, 0.1, 0.24, 0.007)); this.lids.push(e); }
    const smile = torus(0.05, 0.009, 0x7a3030, 0, -0.085, 0.24, Math.PI * 0.8); smile.rotation.z = Math.PI * 1.1; this.head.add(smile, hair(look.accessory === 'acc_cap' ? 'hair_long' === look.hair ? 'hair_long' : 'hair_basic' : look.hair));
    const acc = accessory(look.accessory); if (acc) this.head.add(acc);
    const limb = (r1: number, r2: number, len: number, m1: THREE.Material, m2: THREE.Material) => { const a = mesh(new THREE.CapsuleGeometry(r1, len, 6, 16), m1), b = mesh(new THREE.CapsuleGeometry(r2, len, 6, 16), m2); this.body.add(a, b); this.limbs.push({ a, b }); };
    for (let i = 0; i < 2; i++) limb(0.08, o.bare ? 0.055 : 0.07, ARM, top, o.bare ? skin : top);
    for (let i = 0; i < 2; i++) limb(0.105, 0.088, LEG, pants, pants);
    for (const s of [1, -1]) { const h = group(ball(0.072, skin, 0, 0, 0.02, 0.9, 0.6, 1.15), ball(0.03, skin, -s * 0.055, 0.005, 0.03, 1, 0.8, 1.4)); this.body.add(h); this.hands.push(h); }
    for (let i = 0; i < 2; i++) { const f = group(box(0.16, 0.12, 0.29, C.red, 0, 0.01, 0.06, 0.055), box(0.17, 0.045, 0.31, 0xf4f1ea, 0, -0.045, 0.06, 0.02)); this.body.add(f); this.feet.push(f); }
  }

  get position() { return this.root.position; }
  handWorld(out: THREE.Vector3) { return this.hands[1].getWorldPosition(out); }

  go(spot: Spot, instant = false) {
    if (spot === this.spot && !instant) return;
    const from = this.spot; this.spot = spot; const s = SPOTS[spot]; const end = V(s.x, 0, s.z);
    if (instant) { this.root.position.copy(end); this.root.rotation.y = s.yaw; this.path = []; this.seated = spot === 'desk' ? 1 : 0; return; }
    this.path = from === 'desk' ? [DOOR[0].clone(), DOOR[1].clone(), end] : spot === 'desk' ? [DOOR[1].clone(), DOOR[0].clone(), end] : [end];
  }
  get busy() { return this.path.length > 0 || this.throwT > 0 || this.cheerT > 0; }
  cheer() { this.cheerT = 1.5; }
  /** arremessa; `release` dispara no quadro em que a mão solta o projétil */
  attack(release: () => void) { this.onRelease?.(); this.throwT = 0.75; this.onRelease = release; }

  update(t: number, dt: number) {
    const p = this.pose, s = SPOTS[this.spot]; const k = (r: number) => 1 - Math.exp(-r * dt);
    const turn = (yaw: number, r: number) => { let d = yaw - this.root.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); this.root.rotation.y += d * k(r); };
    const moving = this.path.length > 0;
    if (moving) {
      const to = this.path[0], d = V().subVectors(to, this.root.position); const dist = d.length(), step = 1.55 * dt;
      if (dist <= step) { this.root.position.copy(to); this.path.shift(); } else { this.root.position.addScaledVector(d.normalize(), step); turn(Math.atan2(d.x, d.z), 11); }
      this.walk += dt * 9.5;
    } else turn(s.yaw, 9);
    const sit = !moving && this.spot === 'desk';
    this.seated += ((sit ? 1 : 0) - this.seated) * k(8);
    const q: Pose = sit
      ? { hip: SEAT_H + 0.12, hipZ: 0, lean: 0.1, hy: Math.sin(t * 0.43) * 0.22 - 0.05, hp: 0.1 + Math.sin(t * 0.8) * 0.03, hL: V(0.2, DESK_H + 0.1 + Math.max(0, Math.sin(t * 13)) * 0.035, 0.6), hR: V(-0.14, DESK_H + 0.1 + Math.max(0, Math.sin(t * 13 + 2.4)) * 0.035, 0.6), fL: V(0.16, 0.07, 0.42), fR: V(-0.15, 0.07, 0.5) }
      : { hip: 0.92 + Math.sin(t * 2) * 0.006, hipZ: 0, lean: 0.02, hy: Math.sin(t * 0.6) * 0.12, hp: 0, hL: V(0.32, 0.86 + Math.sin(t * 2) * 0.01, 0.08), hR: V(-0.32, 0.86 + Math.sin(t * 2) * 0.01, 0.08), fL: V(0.12, 0.07, 0), fR: V(-0.12, 0.07, 0) };
    // de tempos em tempos a direita vai ao mouse
    if (sit && Math.sin(t * 0.55) > 0.35) { q.hR.set(-0.54 + Math.sin(t * 2.1) * 0.025, DESK_H + 0.09, 0.5 + Math.cos(t * 1.7) * 0.02); q.hy -= 0.1; }
    if (moving) { const w = this.walk, a = Math.sin(w), b = Math.cos(w); q.hip = 0.9 + Math.abs(b) * 0.03; q.lean = 0.12; q.fL.set(0.1, 0.07 + Math.max(0, b) * 0.13, a * 0.25); q.fR.set(-0.1, 0.07 + Math.max(0, -b) * 0.13, -a * 0.25); q.hL.set(0.3, 0.92, -a * 0.26); q.hR.set(-0.3, 0.92, a * 0.26); }
    if (this.cheerT > 0) { this.cheerT -= dt; const w = Math.sin(t * 15) * 0.06; q.hL.set(0.34, q.hip + 1.02 + w, 0.08); q.hR.set(-0.34, q.hip + 1.02 - w, 0.08); q.hp = -0.22; q.lean = -0.06; if (!sit) { const j = Math.abs(Math.sin(t * 7)) * 0.16; q.hip += j; q.fL.y += j; q.fR.y += j; } }
    if (this.throwT > 0) {
      const before = this.throwT; this.throwT -= dt;
      if (this.throwT > 0.36) { q.hR.set(-0.36, q.hip + 0.78, -0.28); q.lean = -0.1; } else { q.hR.set(-0.12, q.hip + 0.55, 0.62); q.lean = 0.26; }
      if (before > 0.33 && this.throwT <= 0.33) { const f = this.onRelease; this.onRelease = undefined; f?.(); }
    }
    const fast = k(this.throwT > 0 ? 22 : moving ? 18 : 12);
    p.hip += (q.hip - p.hip) * fast; p.lean += (q.lean - p.lean) * fast; p.hy += (q.hy - p.hy) * k(5); p.hp += (q.hp - p.hp) * k(6);
    p.hL.lerp(q.hL, fast); p.hR.lerp(q.hR, fast); p.fL.lerp(q.fL, fast); p.fR.lerp(q.fR, fast);
    this.solve(p, t);
  }

  private solve(p: Pose, t: number) {
    const T = this.body.getObjectByName('T')!; T.position.set(0, p.hip, 0); T.rotation.x = p.lean; T.getObjectByName('torso')!.scale.y = 1 + Math.sin(t * 1.9) * 0.008;
    this.head.rotation.set(p.hp - p.lean * 0.6, p.hy, 0);
    const blink = t % 3.7 < 0.11 ? 0.12 : 1; this.lids.forEach(l => { l.scale.y = blink; });
    if (this.cape) this.cape.rotation.x = 0.1 + Math.sin(t * 2.1) * 0.04 + (this.path.length ? 0.25 : 0);
    const sh = (x: number) => V(x, 0.43, 0).applyAxisAngle(V(1, 0, 0), p.lean).add(V(0, p.hip, 0));
    this.ik(this.limbs[0], sh(0.2), p.hL, ARM, V(0.7, -0.7, -0.6)); this.ik(this.limbs[1], sh(-0.2), p.hR, ARM, V(-0.7, -0.7, -0.6));
    this.ik(this.limbs[2], V(0.1, p.hip - 0.02, 0), p.fL, LEG, V(0.05, 0.3, 1)); this.ik(this.limbs[3], V(-0.1, p.hip - 0.02, 0), p.fR, LEG, V(-0.05, 0.3, 1));
    this.hands[0].position.copy(p.hL); this.hands[1].position.copy(p.hR); this.feet[0].position.copy(p.fL); this.feet[1].position.copy(p.fR);
  }

  private ik(l: { a: THREE.Mesh; b: THREE.Mesh }, a: THREE.Vector3, target: THREE.Vector3, len: number, pole: THREE.Vector3) {
    const d = V().subVectors(target, a); const D = Math.min(d.length(), len * 1.98); d.normalize(); const end = a.clone().addScaledVector(d, D); target.copy(end);
    const h = Math.sqrt(Math.max(0, len * len - D * D / 4)); const side = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(); const mid = a.clone().addScaledVector(d, D / 2).addScaledVector(side, h);
    for (const [m, from, to] of [[l.a, a, mid], [l.b, mid, end]] as const) { m.position.copy(from).add(to).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, V().subVectors(to, from).normalize()); }
  }
}
