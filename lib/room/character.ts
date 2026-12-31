// O herói em movimento. Não há animação gravada: mãos e pés têm ALVOS e os membros
// são resolvidos por cinemática inversa de dois ossos. Por isso qualquer altura, peso,
// roupa ou arma funciona em qualquer movimento. A aparência vem toda de look.ts.
import * as THREE from 'three';
import { ball, box, cyl, disposeTree, group, mat, mesh, torus } from './kit';
import { DESK_H, SEAT_H } from './items';
import { OUTFITS, backGear, buildHead, buildTorso, buildWeapon, cloth, skinMat, topMat, type Head, type Mood, type Outfit, type Torso, type Weapon } from './look';
import { BODY, reviveBody, type Body } from '../core/hero';

export interface Look { body: Body; cls: string; rank: number; outfit: string; hat?: string; face?: string; back?: string }
export type Spot = 'desk' | 'window' | 'show' | 'arena' | 'bed' | 'cafe' | 'sofa' | 'kitchen' | 'terrace';
const SITS: Spot[] = ['desk', 'sofa'];
/** As telas mandam só textos; aqui eles viram um visual completo. */
export function lookOf(l: Partial<Record<string, string>>): Look { let b: unknown = null; try { b = l.body ? JSON.parse(l.body) : null; } catch { /* corpo padrão */ } return { body: b ? reviveBody(b) : BODY, cls: l.cls ?? 'security', rank: +(l.rank ?? 0), outfit: l.outfit ?? 'outfit_hoodie', hat: l.hat, face: l.face, back: l.back }; }

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0), X = V(1, 0, 0);
const SPOTS: Record<Spot, { x: number; z: number; yaw: number }> = {
  desk: { x: -1.08, z: -0.3, yaw: -Math.PI / 2 }, window: { x: 0.95, z: -1.5, yaw: Math.PI }, show: { x: 0.62, z: 0.62, yaw: Math.PI / 4 }, arena: { x: -0.05, z: 0.75, yaw: 2.45 },
  bed: { x: 1.72, z: -0.52, yaw: 0 }, cafe: { x: 0.3, z: -1.3, yaw: 0.55 }, sofa: { x: 0.3, z: -1.5, yaw: 0 }, kitchen: { x: -0.95, z: -0.25, yaw: 0.7 }, terrace: { x: 0.15, z: 1.75, yaw: 0.8 },
};
const DOOR = [V(-0.85, 0, 0.62), V(0.25, 0, 0.35)];
const ease = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
interface Pose { hip: number; sx: number; lean: number; twist: number; hy: number; hp: number; hz: number; hL: THREE.Vector3; hR: THREE.Vector3; fL: THREE.Vector3; fR: THREE.Vector3; wR: THREE.Euler; wL: THREE.Euler }
const newPose = (): Pose => ({ hip: SEAT_H + 0.12, sx: 0, lean: 0.08, twist: 0, hy: 0, hp: 0, hz: 0, hL: V(0.2, 1.08, 0.5), hR: V(-0.55, 1.08, 0.5), fL: V(0.14, 0.06, 0.45), fR: V(-0.14, 0.06, 0.45), wR: new THREE.Euler(), wL: new THREE.Euler() });

export class Character {
  root = group();
  /** a cadeira escuta isto para rolar para trás quando ele levanta */
  seated = 1;
  /** 0 em pé, 1 deitado na cama */
  lying = 0;
  look!: Look;
  /** de costas para a câmera, para mostrar capa, mochila e asas */
  turned = false;
  /** de perto, a gracinha com a arma tapa o rosto */
  calm = false;
  private body = group(); private T = group(); private headG = group(); private head!: Head; private torso!: Torso; private weapon!: Weapon; private wr = group(); private wl = group(); private wf = group();
  private limbs: { a: THREE.Mesh; b: THREE.Mesh; len: number }[] = []; private hands: THREE.Object3D[] = []; private feet: THREE.Object3D[] = []; private cape?: THREE.Object3D; private gear?: THREE.Object3D; private mug = group(); private flap?: THREE.Object3D[];
  private k = 1; private arm = 0.36; private leg = 0.43; private drawn = 0; private pose = newPose(); private path: THREE.Vector3[] = []; private spot: Spot = 'desk'; private walk = 0; private cheerT = 0; private actT = 0; private emoteT = 0; private nextEmote = 6; private onRelease?: () => void; private sway = V(); private vel = V(); private last = V(); private lastYaw = 0;

  constructor(look: Look) { this.root.add(this.body); const s = SPOTS.desk; this.root.position.set(s.x, 0, s.z); this.root.rotation.y = s.yaw; this.dress(look); }

  dress(look: Look) {
    disposeTree(this.body); this.body.clear(); this.limbs = []; this.hands = []; this.feet = []; this.cape = this.flap = undefined; this.look = look; const b = look.body, o: Outfit = OUTFITS[look.outfit] ?? OUTFITS.outfit_hoodie;
    const h = b.height - 0.5; this.k = 1 + h * 0.2; this.leg = 0.41 * (1 + h * 0.42); this.arm = 0.345 * (1 + h * 0.3);
    this.T = group(); this.torso = buildTorso(b, o, look.rank); this.headG = group(); this.head = buildHead(b, look.hat, look.face); this.headG.add(this.head.obj); this.headG.position.set(0, 0.82, 0.015); this.headG.scale.setScalar(1.13 * (1 - h * 0.13)); const skin = skinMat(b);
    this.T.add(this.torso.obj, cyl(0.078 * (1 + b.muscle * 0.35), 0.1 * (1 + b.muscle * 0.4), 0.15, skin, 0, 0.57, 0), this.headG); this.T.scale.setScalar(this.k); this.body.add(this.T);
    // o anjo já nasce com asas pequenas; item de costas comprado fica no lugar delas
    const back = look.back ? backGear(look.back) : b.race === 'angel' ? backGear('back_wings') : null; if (back && !look.back) back.obj.scale.setScalar(0.78), back.obj.position.set(0, 0.08, -0.02); this.gear = back?.obj; if (back) { this.T.add(back.obj); this.cape = back.cape; this.flap = back.flap; }
    const top = topMat(o, true), pants = cloth(o.pants, o.denim ? 'denim' : 'knit'), fore = o.bare ? skin : top; const { arm: A, leg: L } = this.torso;
    const limb = (r1: number, r2: number, len: number, m1: THREE.Material, m2: THREE.Material) => { const mk = (ra: number, rb: number, m: THREE.Material) => { const n = 7, pts: THREE.Vector2[] = []; for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + i / n * Math.PI / 2; pts.push(new THREE.Vector2(Math.cos(a) * rb, -len / 2 + Math.sin(a) * rb)); } pts.push(new THREE.Vector2(THREE.MathUtils.lerp(rb, ra, 0.55) * 1.07, len * 0.08)); for (let i = 0; i <= n; i++) { const a = i / n * Math.PI / 2; pts.push(new THREE.Vector2(Math.cos(a) * ra, len / 2 + Math.sin(a) * ra)); } return mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(Math.max(0, p.x), p.y)), 20), m); }; const a = mk(r1, (r1 + r2) / 2, m1), c = mk((r1 + r2) / 2, r2, m2); this.body.add(a, c); this.limbs.push({ a, b: c, len }); };
    for (let i = 0; i < 2; i++) limb(0.083 * A, (o.bare ? 0.052 : 0.062) * A, this.arm, top, fore); for (let i = 0; i < 2; i++) limb(0.112 * L, 0.082 * L, this.leg, pants, pants);
    if (o.bare) for (let i = 0; i < 2; i++) { const c = torus(0.076 * A, 0.014, top, 0, -this.arm / 2 + 0.03, 0); c.rotation.x = Math.PI / 2; this.limbs[i].a.add(c); }
    const gm = o.gloves ? cloth(o.gloves) : skin; for (const s of [1, -1]) { const f = [0, 1, 2].map(i => ball(0.027, gm, s * (0.03 - i * 0.03), -0.012, 0.075, 0.9, 0.95, 1.5)); const g = group(ball(0.07, gm, 0, 0, 0.015, 0.95, 0.68, 1.05), ball(0.027, gm, -s * 0.058, 0.012, 0.03, 0.95, 0.9, 1.5), ...f); g.scale.setScalar(0.94 + b.muscle * 0.16 + b.weight * 0.08); if (o.gloves) { const c = torus(0.06 * A, 0.022, gm, 0, 0.005, -0.05); g.add(c); } this.body.add(g); this.hands.push(g); }
    const sole = 0xf4f1ea, sh = o.shoes ?? 0xe0414f, boots = !!o.gloves || !!o.robe; for (let i = 0; i < 2; i++) { const m = cloth(sh); const f = group(box(0.17, 0.11, 0.27, m, 0, 0.015, 0.045, 0.052), ball(0.088, m, 0, 0.005, 0.15, 1, 0.68, 0.85), box(0.185, 0.045, 0.33, boots ? 0x1a1420 : sole, 0, -0.045, 0.062, 0.022)); if (boots) { const c = cyl(0.108 * L, 0.095 * L, 0.2, m, 0, -this.leg / 2 + 0.07, 0), r = torus(0.108 * L, 0.02, m, 0, -this.leg / 2 + 0.17, 0); r.rotation.x = Math.PI / 2; this.limbs[2 + i].b.add(c, r); } else f.add(ball(0.07, sole, 0, -0.008, 0.185, 1.05, 0.6, 0.7), ...[0, 1, 2].map(q => box(0.095, 0.012, 0.018, sole, 0, 0.074, 0.01 + q * 0.036, 0.005)), cyl(0.09 * L, 0.098 * L, 0.07, pants, 0, 0.1, -0.015)); this.body.add(f); this.feet.push(f); }
    const mm = mat(0xffc93c, { rough: 0.3 }); this.mug = group(cyl(0.055, 0.048, 0.12, mm, 0, 0.03, 0.05), torus(0.034, 0.01, mm, -0.065, 0.03, 0.05), cyl(0.046, 0.046, 0.01, 0x2a1408, 0, 0.088, 0.05)); this.mug.visible = false; this.hands[1].add(this.mug);
    this.weapon = buildWeapon(look.cls, look.rank); this.wr = group(); this.wl = group(); this.wf = group(); if (this.weapon.right) this.wr.add(this.weapon.right); if (this.weapon.left) this.wl.add(this.weapon.left); if (this.weapon.float) this.wf.add(this.weapon.float); this.body.add(this.wr, this.wl, this.wf); for (const w of [this.wr, this.wl, this.wf]) w.scale.setScalar(Math.max(0.001, this.drawn * this.k));
  }

  get position() { return this.root.position; }
  get color() { return this.weapon.color; }
  get at() { return this.spot; }
  /** topo da cabeça, para textos e brilhos acompanharem a altura */
  get top() { return this.pose.hip + 1.2 * this.k; }
  handWorld(out: THREE.Vector3) { return (this.weapon.float && this.weapon.move === 'cast' ? this.wf : this.hands[1]).getWorldPosition(out); }

  go(spot: Spot, instant = false) {
    if (spot === this.spot && !instant) return; const from = this.spot; this.spot = spot; const s = SPOTS[spot], end = V(s.x, 0, s.z); this.nextEmote = 2.5;
    if (instant) { this.root.position.copy(end); this.root.rotation.y = s.yaw; this.path = []; this.seated = SITS.includes(spot) ? 1 : 0; this.lying = spot === 'bed' ? 1 : 0; this.drawn = spot === 'show' || spot === 'arena' ? 1 : 0; return; }
    this.path = from === 'desk' ? [DOOR[0].clone(), DOOR[1].clone(), end] : spot === 'desk' ? [DOOR[1].clone(), DOOR[0].clone(), end] : [end];
  }
  get busy() { return this.path.length > 0 || this.actT > 0 || this.cheerT > 0; }
  cheer() { this.cheerT = 1.6; }
  /** a gracinha da classe: gira a arma, sopra o orbe, toca um riff */
  emote() { if (!this.calm && !this.busy && !SITS.includes(this.spot) && this.spot !== 'bed') this.emoteT = 1.7; }
  /** ataca; `release` dispara no quadro do golpe */
  attack(release: () => void) { this.onRelease?.(); this.actT = 0.95; this.emoteT = 0; this.onRelease = release; }

  update(t: number, dt: number) {
    const p = this.pose, s = SPOTS[this.spot], K = this.k, b = this.look.body, mood = b.mood; const f = (r: number) => 1 - Math.exp(-r * dt); const turn = (yaw: number, r: number) => { let d = yaw - this.root.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); this.root.rotation.y += d * f(r); };
    const moving = this.path.length > 0; if (moving) { const to = this.path[0], d = V().subVectors(to, this.root.position), dist = d.length(), step = (mood === 'hyper' ? 1.95 : mood === 'tired' ? 1.3 : 1.6) * dt; if (dist <= step) { this.root.position.copy(to); this.path.shift(); } else { this.root.position.addScaledVector(d.normalize(), step); turn(Math.atan2(d.x, d.z), 11); } this.walk += dt * (mood === 'hyper' ? 11 : 9.2) / (0.75 + this.leg * 0.6); } else turn(s.yaw + (this.turned ? Math.PI * 0.86 : 0), 7);
    const sit = !moving && SITS.includes(this.spot), desk = this.spot === 'desk', rest = this.spot === 'bed' && !moving && this.actT <= 0 && this.cheerT <= 0; this.lying += ((rest ? 1 : 0) - this.lying) * f(rest ? 3.2 : 9); const cafe = (this.spot === 'cafe' || this.spot === 'kitchen') && !moving && this.actT <= 0 && this.cheerT <= 0; this.mug.visible = cafe; this.seated += ((sit ? 1 : 0) - this.seated) * f(8); const armed = !sit && !moving && (this.spot === 'show' || this.spot === 'arena') && this.cheerT <= 0 || this.actT > 0; this.drawn += ((armed ? 1 : 0) - this.drawn) * f(armed ? 9 : 14);
    if (this.calm && this.emoteT > 0) this.emoteT = 0; if (this.spot === 'show' && !this.calm && !moving && !this.busy && this.emoteT <= 0) { this.nextEmote -= dt; if (this.nextEmote < 0) { this.nextEmote = 7.5; this.emoteT = 1.7; } }
    const W = this.torso.shoulder * K, stand = this.leg * 1.965 + 0.09, fat = Math.max(0, b.weight - 0.4), q = newPose(), mv = this.weapon.move, hx = W + 0.1 + fat * 0.12; const amp = mood === 'hyper' ? 1.9 : mood === 'tired' ? 0.6 : 1;
    if (sit) {
      Object.assign(q, { hip: SEAT_H + 0.12, lean: mood === 'tired' ? 0.2 : 0.1, hy: Math.sin(t * 0.43) * 0.2 - 0.05, hp: 0.1 + Math.sin(t * 0.8) * 0.03 }); q.hL.set(0.2, DESK_H + 0.1 + Math.max(0, Math.sin(t * 13)) * 0.035, 0.6); q.hR.set(-0.14, DESK_H + 0.1 + Math.max(0, Math.sin(t * 13 + 2.4)) * 0.035, 0.6); q.fL.set(0.16, 0.07, 0.42); q.fR.set(-0.15, 0.07, 0.5);
      if (Math.sin(t * 0.55) > 0.35) { q.hR.set(-0.54 + Math.sin(t * 2.1) * 0.025, DESK_H + 0.09, 0.5 + Math.cos(t * 1.7) * 0.02); q.hy -= 0.1; }
      if (!desk) { q.hip = 0.67; q.lean = -0.1; q.hy = -0.35 + Math.sin(t * 0.4) * 0.25; q.hp = 0.04; q.hL.set(0.2 + fat * 0.1, 0.72, 0.36); q.hR.set(-0.2 - fat * 0.1, 0.72, 0.36); q.fL.set(0.17, 0.07, 0.5); q.fR.set(-0.15, 0.07, 0.56 + Math.max(0, Math.sin(t * 3)) * 0.02); }
    } else {
      // peso numa perna só, troca de lado devagar, respiração: é o que tira a cara de boneco
      const sw = Math.sin(t * 0.55), br = Math.sin(t * 1.9 * (mood === 'hyper' ? 1.7 : 1)); q.sx = sw * 0.028; q.hip = stand + br * 0.007 * amp - (mood === 'tired' ? 0.02 : 0); q.lean = mood === 'proud' ? -0.05 : mood === 'tired' ? 0.13 : 0.015; q.hy = Math.sin(t * 0.6) * 0.16 * amp; q.hz = -sw * 0.045; q.hp = mood === 'tired' ? 0.12 + Math.max(0, Math.sin(t * 0.5)) * 0.12 : mood === 'proud' ? -0.06 : 0; const fx = this.torso.hipX * K + 0.02 + fat * 0.05; q.fL.set(fx, 0.07, 0.04); q.fR.set(-fx, 0.07, -0.03);
      if (mood === 'hyper' && !moving) q.hip += Math.abs(Math.sin(t * 4.2)) * 0.018; const low = q.hip - 0.03 + br * 0.008; q.hL.set(hx, low, 0.07); q.hR.set(-hx, low, 0.07); if (mood === 'proud') q.hL.set(W * 0.98 + fat * 0.12, q.hip + 0.05, 0.1 + fat * 0.12);
      if (this.drawn > 0.3) {
        const c = this.look.cls;
        const tap = (o: number) => Math.max(0, Math.sin(t * 12 + o)) * 0.035;
        if (c === 'security') { q.hR.set(-0.15 * K, q.hip + 0.2 * K + tap(0), 0.37 + fat * 0.25); q.hL.set(0.15 * K, q.hip + 0.2 * K + tap(2.4), 0.37 + fat * 0.25); q.hp += 0.06; }
        if (c === 'frontend') { q.hR.set(-hx - 0.06, q.hip + 0.1 * K, 0.22); q.wR.set(0.35, 0, 0.42); }
        if (c === 'backend') { q.hR.set(-hx - 0.05, q.hip + 0.06, 0.2); q.wR.set(2.15, 0, 0.16); q.hL.set(hx - 0.05, q.hip + 0.07, 0.12); }
        if (c === 'devops') { q.hR.set(-hx - 0.08, q.hip + 0.12 * K, 0.24); q.wR.set(-0.1, 0, 0.85); }
        if (c === 'data') { q.hR.set(-hx - 0.07, q.hip + 0.32 * K + br * 0.02, 0.27); q.wR.set(0, 0, Math.sin(t * 2.2) * 0.14); }
        if (c === 'mobile') { q.hR.set(-hx - 0.12, q.hip + 0.05, 0.1); q.wR.set(0, 0.15, 0.1); }
        if (c === 'qa') { q.hR.set(-hx + 0.06, q.hip + 0.44 * K, 0.27); q.wR.set(-1.15, 0, 0.12); q.hL.set(hx - 0.03, q.hip + 0.06, 0.08); }
        if (c === 'indie') { q.hR.set(-0.2 * K, q.hip + 0.13 * K, 0.4 + fat * 0.3); q.hL.set(0.42 * K, q.hip + 0.24 * K, 0.33 + fat * 0.3); }
      }
    }
    if (cafe) { const sip = ease(Math.sin(t * 0.7) * 3 - 1.7); q.hR.set(-0.16 * K, q.hip + (0.3 + 0.36 * sip) * K, 0.34 + fat * 0.25 - sip * 0.08); q.hp -= sip * 0.1; }
    if (this.spot === 'bed' && !moving) Object.assign(q, { lean: 0, sx: 0, hy: 0.12, hz: 0, hp: 0, hip: stand });
    if (moving) { const w = this.walk, sn = Math.sin(w), cs = Math.cos(w), st = this.torso.skirt ? 0.17 : 0.25 * (0.6 + this.leg); q.hip = stand - 0.03 + Math.abs(cs) * 0.035; q.sx = sn * 0.02; q.lean = 0.12; q.twist = sn * 0.14; q.hz = sn * 0.05; const fx = 0.09 + fat * 0.06; q.fL.set(fx, 0.07 + Math.max(0, cs) * 0.13, sn * st); q.fR.set(-fx, 0.07 + Math.max(0, -cs) * 0.13, -sn * st); q.hL.set(hx, q.hip + 0.03, -sn * 0.26); q.hR.set(-hx, q.hip + 0.03, sn * 0.26); }
    let face: Mood = 'normal'; const tired = mood === 'tired';
    if (this.emoteT > 0) {
      this.emoteT -= dt; const u = 1 - this.emoteT / 1.7, sp = ease(u * 1.25), on = Math.sin(Math.min(1, u) * Math.PI); face = 'happy'; q.hp -= 0.1 * on;
      if (mv === 'strum') { q.hR.x += Math.sin(t * 22) * 0.07 * on; q.hy += Math.sin(t * 9) * 0.14; q.hp += Math.sin(t * 11) * 0.16 * on; q.hip -= Math.abs(Math.sin(t * 5.5)) * 0.05; }
      else if (mv === 'cast') { const w = Math.sin(t * 26) * 0.03; q.hR.set(-0.17 * K, q.hip + (0.2 + 0.2 * on) * K + w, 0.4 + fat * 0.25); q.hL.set(0.17 * K, q.hip + (0.2 + 0.2 * on) * K - w, 0.4 + fat * 0.25); }
      else if (mv === 'throw') { q.hR.set(-hx - 0.1, q.hip + (0.32 + 0.34 * on) * K, 0.26); q.wR.set(0, 0, Math.sin(t * 16) * 0.35 * on); }
      else { q.hR.set(-hx - 0.2, q.hip + (0.3 + 0.42 * on) * K, 0.24); q.wR.set(sp * Math.PI * 4, 0, 0.18); }
    }
    if (this.cheerT > 0) { this.cheerT -= dt; face = 'happy'; const w = Math.sin(t * 15) * 0.06; if (!sit) { const j = Math.abs(Math.sin(t * 7)) * 0.19; q.hip += j; q.fL.y += j; q.fR.y += j; q.fL.z -= j * 0.6; } q.hL.set(W + 0.3, q.hip + 0.86 * K + w, 0.12); q.hR.set(-W - 0.3, q.hip + 0.86 * K - w, 0.12); q.hp = -0.2; q.lean = -0.06; }
    if (this.actT > 0) {
      const was = this.actT; this.actT -= dt; const wind = this.actT > 0.46; face = 'fierce'; q.hp = 0; if (!sit) { q.fL.z = 0.2; q.fR.z = -0.2; q.hip -= 0.055; }
      if (mv === 'slash') { if (wind) { q.hR.set(-0.3 * K, q.hip + 0.92 * K, -0.16); q.wR.set(-1.25, 0, 0.3); q.lean = -0.14; q.twist = -0.42; } else { q.hR.set(0.1, q.hip + 0.24 * K, 0.6); q.wR.set(1.55, 0, -0.35); q.lean = 0.3; q.twist = 0.4; } }
      else if (mv === 'throw') { if (wind) { q.hR.set(-0.42, q.hip + 0.66 * K, -0.22); q.wR.set(-0.9, 0, 0); q.hL.set(0.3, q.hip + 0.4 * K, 0.42); q.twist = -0.5; } else { q.hR.set(0.02, q.hip + 0.44 * K, 0.62); q.wR.set(1.5, 0, 0); q.hL.set(0.42, q.hip + 0.2, -0.2); q.lean = 0.24; q.twist = 0.5; } }
      else if (mv === 'blast') { q.hL.set(0.02, q.hip + 0.42 * K, wind ? 0.44 : 0.4); q.hR.set(-0.06, q.hip + (wind ? 0.47 : 0.58) * K, wind ? 0.62 : 0.5); q.wR.set(wind ? 0 : -0.5, 0, 0); q.lean = wind ? 0.06 : -0.1; q.twist = 0.12; }
      else if (mv === 'strum') { q.hR.set(-0.2 + (wind ? -0.05 : 0.16) + Math.sin(t * 40) * 0.03, q.hip + 0.1, 0.42 + fat * 0.3); q.hL.set(0.44, q.hip + (wind ? 0.3 : 0.52) * K, 0.36); q.lean = wind ? 0.12 : -0.22; q.hp = wind ? 0.25 : -0.3; }
      else { if (wind) { q.hR.set(-0.44, q.hip + 0.74 * K, 0.02); q.hL.set(0.38, q.hip + 0.5 * K, 0.3); q.lean = -0.12; q.wR.set(-0.35, 0, 0.25); } else { q.hR.set(-0.12, q.hip + 0.5 * K, 0.62); q.hL.set(0.28, q.hip + 0.5 * K, 0.52); q.lean = 0.22; q.wR.set(0.85, 0, 0); } }
      if (was > 0.42 && this.actT <= 0.42) { const g = this.onRelease; this.onRelease = undefined; g?.(); }
    }
    const fast = f(this.actT > 0 ? 20 : moving ? 18 : 10); for (const k of ['hip', 'lean', 'sx', 'twist'] as const) p[k] += (q[k] - p[k]) * fast; for (const k of ['hy', 'hp', 'hz'] as const) p[k] += (q[k] - p[k]) * f(5.5); for (const k of ['hL', 'hR', 'fL', 'fR'] as const) p[k].lerp(q[k], fast); for (const k of ['wR', 'wL'] as const) { const spin = this.emoteT > 0 && k === 'wR'; for (const a of ['x', 'y', 'z'] as const) { if (!spin && Math.abs(p[k][a] - q[k][a]) > Math.PI) p[k][a] -= Math.round((p[k][a] - q[k][a]) / 6.283) * 6.283; p[k][a] += (q[k][a] - p[k][a]) * (spin ? f(16) : fast); } }
    const cyc = t % (tired ? 2.6 : 3.9), blink = cyc < 0.12 || (cyc > 0.26 && cyc < 0.35); this.head.face(face === 'normal' && (blink || this.lying > 0.6) ? 'blink' : face); this.solve(p, t, dt, moving);
  }

  private solve(p: Pose, t: number, dt: number, moving: boolean) {
    const K = this.k, T = this.T; T.position.set(p.sx, p.hip, 0); T.rotation.set(p.lean, p.twist, -p.sx * 1.2); const br = Math.sin(t * 1.9); this.torso.body.scale.y = 1 + br * 0.008; this.torso.body.scale.x = 1 + br * 0.006; this.headG.rotation.set(p.hp - p.lean * 0.6, p.hy - p.twist * 0.8, p.hz);
    // mola: cabelo, capa e asas chegam atrasados
    const hw = V(p.hy + this.root.rotation.y - this.lastYaw, p.hip, 0); const dx = THREE.MathUtils.clamp((hw.x - this.last.x) / Math.max(dt, 0.004), -6, 6), dy = THREE.MathUtils.clamp((hw.y - this.last.y) / Math.max(dt, 0.004), -3, 3); this.last.copy(hw); const n = Math.min(dt, 0.033); this.vel.x += (-this.sway.x * 90 - this.vel.x * 9 - dx * 7) * n; this.vel.y += (-this.sway.y * 90 - this.vel.y * 9 - dy * 16) * n; this.sway.addScaledVector(this.vel, n); this.sway.clampLength(0, 0.6);
    this.head.sway.forEach((s, i) => { s.rotation.z = THREE.MathUtils.clamp(this.sway.x, -0.4, 0.4) + Math.sin(t * 1.6 + i * 0.8) * 0.025; s.rotation.x = THREE.MathUtils.clamp(this.sway.y, -0.2, 0.5) * 0.6 + (moving ? 0.12 : 0) + Math.sin(t * 1.3 + i) * 0.02; });
    if (this.cape) { this.cape.rotation.x = 0.1 + Math.sin(t * 2.1) * 0.04 + (moving ? 0.3 : 0) + this.sway.y * 0.3 + this.seated * 0.1; this.cape.scale.y = 1 - this.seated * 0.45; } this.flap?.forEach((w, i) => { const s = i ? 1 : -1; w.rotation.y = s * (0.35 + Math.sin(t * 2.2) * 0.2); w.rotation.z = s * Math.sin(t * 2.2 + 0.5) * 0.09; }); if (this.torso.skirt) { this.torso.skirt.scale.y = 1 - this.seated * 0.72; this.torso.skirt.rotation.x = -p.lean + (moving ? Math.sin(this.walk) * 0.05 : 0); }
    const at = (x: number, y: number, z = 0) => V(x, y, z).multiplyScalar(K).applyAxisAngle(UP, p.twist).applyAxisAngle(X, p.lean).add(T.position); const sh = this.torso.shoulder, hx = this.torso.hipX * K;
    this.ik(this.limbs[0], at(sh, 0.425), p.hL, V(0.7, -0.7, -0.6)); this.ik(this.limbs[1], at(-sh, 0.425), p.hR, V(-0.7, -0.7, -0.6)); this.ik(this.limbs[2], V(p.sx + hx, p.hip - 0.02, 0), p.fL, V(0.08, 0.3, 1)); this.ik(this.limbs[3], V(p.sx - hx, p.hip - 0.02, 0), p.fR, V(-0.08, 0.3, 1));
    [p.hL, p.hR].forEach((h, i) => { this.hands[i].position.copy(h); const l = this.limbs[i].b; const d = V(0, -1, 0).applyQuaternion(l.quaternion); this.hands[i].quaternion.setFromUnitVectors(V(0, 0, 1), d.lerp(V(0, 0, 1), this.seated * 0.8).normalize()); }); this.feet[0].position.copy(p.fL); this.feet[1].position.copy(p.fR); this.feet[0].rotation.y = this.seated < 0.5 && !moving ? 0.2 : 0; this.feet[1].rotation.y = -this.feet[0].rotation.y;
    if (this.mug.visible) this.mug.quaternion.copy(this.hands[1].quaternion).invert();
    const ly = ease(this.lying); this.body.rotation.x = -Math.PI / 2 * ly; this.body.position.set(1.0 * ly, 0.66 * ly + Math.sin(ly * Math.PI) * 0.25, 0.2 * ly); this.body.scale.setScalar(1 - 0.08 * ly); if (this.gear) this.gear.visible = ly < 0.4;
    const s = Math.max(0.001, this.drawn * K); this.wr.position.copy(p.hR); this.wr.rotation.copy(p.wR); this.wl.position.copy(p.hL); this.wl.rotation.copy(p.wL); for (const w of [this.wr, this.wl, this.wf]) { w.scale.setScalar(s); w.visible = s > 0.02; }
    if (this.weapon.float) { if (this.weapon.move === 'strum') { this.wf.position.set(p.sx - 0.02, p.hip + 0.1 * K, 0.27 + Math.max(0, this.look.body.weight - 0.4) * 0.4); this.wf.rotation.set(-0.15, 0, 0.32 + p.lean); } else this.wf.position.copy(p.hR).add(V(0, 0.24 * K + Math.sin(t * 2.1) * 0.02, 0.03)); } this.weapon.tick?.(t);
  }

  private ik(l: { a: THREE.Mesh; b: THREE.Mesh; len: number }, a: THREE.Vector3, target: THREE.Vector3, pole: THREE.Vector3) {
    const len = l.len, d = V().subVectors(target, a), D = Math.min(d.length(), len * 1.98); d.normalize(); const end = a.clone().addScaledVector(d, D); target.copy(end); const h = Math.sqrt(Math.max(0, len * len - D * D / 4)), side = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(), mid = a.clone().addScaledVector(d, D / 2).addScaledVector(side, h);
    for (const [m, from, to] of [[l.a, a, mid], [l.b, mid, end]] as const) { m.position.copy(from).add(to).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, V().subVectors(from, to).normalize()); }
  }
}
