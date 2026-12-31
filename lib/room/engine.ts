// O quarto vivo: monta a cena, move a câmera e traduz eventos do jogo em
// encenação. A mesma engine roda no app e na landing (tools/build-room.mjs).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { SKY_PALETTES, type DayPhase, type WeatherKind } from '../game/sky';
import { C, Part, at, box, canvasTex, cyl, disposeTree, group, mat } from './kit';
import { DESK_H, ITEMS, WINDOWS } from './items';
import { Character, type Look, type Spot } from './character';
import { buildBoss, type BossKind, type BossRig } from './bosses';

export type Loadout = Partial<Record<string, string>>;
export type ViewName = 'room' | 'boss' | 'avatar' | 'start' | 'desk' | 'chair' | 'monitor' | 'keyboard' | 'peripherals' | 'pc' | 'window' | 'wall' | 'environment' | 'pet';
export interface Insets { left: number; right: number; top: number; bottom: number }
export interface RoomOptions { loadout: Loadout; phase?: DayPhase; weather?: WeatherKind; reducedMotion?: boolean; onReady?: () => void; onPick?: (slot: string) => void; interactive?: boolean; maxPixelRatio?: number }

interface View { to: [number, number, number]; dir: [number, number, number]; w: number; h: number; spot: Spot }
const ISO: [number, number, number] = [1, 0.74, 1];
const VIEWS: Record<ViewName, View> = {
  room: { to: [0, 1.3, 0], dir: ISO, w: 8.9, h: 8.1, spot: 'desk' },
  start: { to: [0, 1.3, 0], dir: [1.1, 0.6, 0.9], w: 9, h: 8, spot: 'desk' },
  boss: { to: [0.62, 1.4, -0.1], dir: [0.8, 0.36, 1.15], w: 4.7, h: 4.1, spot: 'arena' },
  avatar: { to: [0.62, 0.98, 0.62], dir: [0.85, 0.22, 1], w: 2.4, h: 2.7, spot: 'show' },
  desk: { to: [-1.6, 0.95, -0.3], dir: [1, 0.55, 0.85], w: 4.9, h: 3.2, spot: 'window' },
  chair: { to: [-0.75, 0.95, -0.4], dir: [1, 0.45, 0.75], w: 2.9, h: 2.6, spot: 'window' },
  monitor: { to: [-2, 1.65, -0.35], dir: [1, 0.34, 0.5], w: 3.3, h: 2.2, spot: 'window' },
  keyboard: { to: [-1.6, 1.05, -0.35], dir: [1, 0.95, 0.3], w: 2.1, h: 1.5, spot: 'window' },
  peripherals: { to: [-1.65, 1.1, -0.3], dir: [1, 0.85, 0.3], w: 3, h: 1.9, spot: 'window' },
  pc: { to: [-1.95, 1.5, -1.6], dir: [1, 0.38, 0.95], w: 2.4, h: 2, spot: 'show' },
  window: { to: [0.95, 2.05, -2.4], dir: [0.35, 0.22, 1], w: 4, h: 3, spot: 'desk' },
  wall: { to: [-2.4, 2.4, 0.9], dir: [1, 0.2, 0.42], w: 3.2, h: 2.3, spot: 'desk' },
  environment: { to: [0.75, 0.75, 0.1], dir: [1, 0.72, 1], w: 5.4, h: 4.4, spot: 'desk' },
  pet: { to: [-0.45, 0.55, 1.75], dir: [0.9, 0.42, 1], w: 2.5, h: 2.1, spot: 'desk' },
};
const LIGHT: Record<DayPhase, { hemi: number; ground: number; hi: number; key: number; ki: number; win: number; bg: number }> = {
  morning: { hemi: 0xffe3c4, ground: 0x3a3f7a, hi: 1.15, key: 0xffdfb0, ki: 1.8, win: 4, bg: 0x323a6e },
  day: { hemi: 0xdce8ff, ground: 0x444b8c, hi: 1.3, key: 0xfff4e2, ki: 1.9, win: 4, bg: 0x35407a },
  sunset: { hemi: 0xffb08a, ground: 0x30285f, hi: 1.0, key: 0xff9f6b, ki: 1.9, win: 5, bg: 0x3a2f60 },
  night: { hemi: 0xa3aef0, ground: 0x1c1f3c, hi: 0.95, key: 0xd3d9ff, ki: 1.35, win: 1.8, bg: 0x1e2238 },
};
const DESK_SLOTS: Record<string, [number, number, number]> = { desk: [0, 0, 0], monitor: [0.05, DESK_H, -0.26], keyboard: [-0.08, DESK_H, 0.32], peripherals: [-0.06, DESK_H, 0.2], pc: [1.42, DESK_H, -0.06] };
const AVATAR = ['skin_tone', 'hair', 'outfit', 'accessory'];
const lookOf = (l: Loadout): Look => ({ skin_tone: l.skin_tone ?? 'tone_1', hair: l.hair ?? 'hair_basic', outfit: l.outfit ?? 'outfit_hoodie', accessory: l.accessory });

export function createRoom(canvas: HTMLCanvasElement, opt: RoomOptions) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
  const scene = new THREE.Scene(); const bg = new THREE.Color(C.bg); scene.background = bg;
  const pm = new THREE.PMREMGenerator(renderer); const envScene = new RoomEnvironment(); scene.environment = pm.fromScene(envScene, 0.03).texture; scene.environmentIntensity = 0.28; pm.dispose();
  const cam = new THREE.PerspectiveCamera(22, 1, 1, 90);
  const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, target); composer.addPass(new RenderPass(scene, cam));
  const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.3, 0.5, 1.0); composer.addPass(bloom); composer.addPass(new OutputPass());

  // ---------- casca ----------
  const shade = (base: string, lit: string) => canvasTex(256, 256, (g, w, h) => {
    const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, lit); v.addColorStop(1, base); g.fillStyle = v; g.fillRect(0, 0, w, h);
    const s = g.createRadialGradient(w / 2, h / 2, w * 0.25, w / 2, h / 2, w * 0.75); s.addColorStop(0, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(4,5,20,.42)'); g.fillStyle = s; g.fillRect(0, 0, w, h);
  }).tex;
  const wallM = new THREE.MeshStandardMaterial({ map: shade('#262a52', '#3b4176'), roughness: 0.78 }), floorM = new THREE.MeshStandardMaterial({ map: shade('#30345c', '#30345c'), roughness: 0.42, metalness: 0.08 }), trim = mat(0x3d4478, { rough: 0.6 });
  const wallR = box(5.5, 4.1, 0.28, wallM, 0, 1.75, -2.64, 0.12), wallL = box(0.28, 4.1, 5.5, wallM, -2.64, 1.75, 0, 0.12); const slab = box(5.56, 0.32, 5.56, floorM, 0, -0.16, 0, 0.12);
  for (const w of [wallR, wallL]) w.castShadow = false;
  scene.add(wallR, wallL, slab, box(4.9, 0.14, 0.05, trim, 0.03, 0.07, -2.47, 0.02), box(0.05, 0.14, 4.9, trim, -2.47, 0.07, 0.03, 0.02));

  const deskG = at(group(), -1.93, 0, -0.3, Math.PI / 2), wallLG = at(group(), -2.5, 0, 0, Math.PI / 2), chairG = at(group(), -1.08, 0, -0.3, -Math.PI / 2); scene.add(deskG, wallLG, chairG);
  const shelf = group(box(2.0, 0.08, 0.42, C.wood, 0, 0, 0.21), box(0.05, 0.16, 0.3, C.woodDark, -0.75, -0.1, 0.15), box(0.05, 0.16, 0.3, C.woodDark, 0.75, -0.1, 0.15)); at(shelf, 1.05, 2.72, 0); wallLG.add(shelf);
  const books = group(); [0xe94560, 0xffc93c, 0x3f7cff, 0x35a85a].forEach((c, i) => books.add(box(0.075, 0.34 + (i % 2) * 0.05, 0.25, c, -0.9 + i * 0.082, 0.22 + (i % 2) * 0.025, 0.2, 0.012))); shelf.add(books); const trophies = group(); shelf.add(trophies);
  const mug = group(cyl(0.065, 0.058, 0.14, mat(C.gold, { rough: 0.35 }), 0, 0.07, 0), cyl(0.055, 0.055, 0.01, 0x2a1408, 0, 0.137, 0)); at(mug, -1.52, DESK_H, 0.32); deskG.add(mug);

  // ---------- luz ----------
  const hemi = new THREE.HemisphereLight(0xffffff, 0x202040, 1), key = new THREE.DirectionalLight(0xffffff, 2), win = new THREE.PointLight(0xffffff, 3, 6, 1.6), screen = new THREE.PointLight(0x8fd0ff, 1.5, 2.6, 1.8);
  key.position.set(3.2, 7.5, 5.4); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.025; key.shadow.radius = 5; Object.assign(key.shadow.camera, { left: -4.4, right: 4.4, top: 4.4, bottom: -4.4, near: 1, far: 18 });
  win.position.set(0.95, 2.1, -1.8); screen.position.set(-1.55, 1.6, -0.3); scene.add(hemi, key, win, screen);

  // ---------- céu ----------
  let phase: DayPhase = opt.phase ?? 'night', weather: WeatherKind = opt.weather ?? 'clear', skyT = 0;
  const sky = canvasTex(640, 400, (g, w, h) => {
    const p = SKY_PALETTES[phase]; const grey = weather === 'clear' ? 0 : weather === 'clouds' ? 0.25 : 0.5; const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, p.top); v.addColorStop(1, p.bottom); g.fillStyle = v; g.fillRect(0, 0, w, h);
    if (p.showStars && grey < 0.4) for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${0.35 + 0.5 * Math.abs(Math.sin(i * 7 + skyT * 1.4))})`; g.fillRect((i * 97.3) % w, (i * 53.7) % (h * 0.7), 2 + i % 2, 2 + i % 2); }
    g.fillStyle = p.celestial; g.beginPath(); g.arc(w * 0.4, h * (phase === 'sunset' ? 0.55 : 0.25), 32, 0, 7); g.fill(); if (phase === 'night') { g.fillStyle = p.top; g.beginPath(); g.arc(w * 0.4 + 14, h * 0.25 - 8, 28, 0, 7); g.fill(); }
    if (grey) { g.fillStyle = `rgba(52,60,92,${grey})`; g.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { g.fillStyle = phase === 'night' ? 'rgba(96,108,150,.6)' : 'rgba(240,244,255,.75)'; const x = ((i * 137 + skyT * 9) % (w + 160)) - 80, y = 50 + (i * 47) % 110; for (const [dx, r] of [[-30, 20], [0, 30], [32, 22]]) { g.beginPath(); g.arc(x + dx, y, r, 0, 7); g.fill(); } } }
    for (const [layer, col] of [[0, phase === 'night' ? '#18204a' : '#5d6ca8'], [1, phase === 'night' ? '#0d1230' : '#38447e']] as const) for (let i = 0; i < 15; i++) { const bw = 38 + (i * 17 + layer * 11) % 26, bh = 70 + ((i * 61 + layer * 37) % 100) - layer * 30, x = i * 45 - layer * 16; g.fillStyle = col; g.fillRect(x, h - bh, bw, bh); if (layer) { g.fillStyle = phase === 'day' || phase === 'morning' ? 'rgba(255,255,255,.35)' : '#ffd77a'; for (let k = 0; k < 12; k++) if ((i * 5 + k * 3) % 4 === 0) g.fillRect(x + 7 + (k % 3) * 11, h - bh + 9 + Math.floor(k / 3) * 15, 5, 7); } }
    if (weather === 'rain' || weather === 'storm') { g.strokeStyle = 'rgba(190,215,255,.55)'; g.lineWidth = 2; for (let i = 0; i < 90; i++) { const x = (i * 71) % w, y = (i * 113 + skyT * 760) % h; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + 17); g.stroke(); } }
    if (weather === 'snow') { g.fillStyle = '#fff'; for (let i = 0; i < 80; i++) { g.beginPath(); g.arc((i * 71 + Math.sin(skyT + i) * 12) % w, (i * 113 + skyT * 55) % h, 2 + i % 2, 0, 7); g.fill(); } }
    if (weather === 'storm' && Math.sin(skyT * 2.1) > 0.985) { g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(0, 0, w, h); }
  });
  function setSky(p: DayPhase, w: WeatherKind) { phase = p; weather = w; const l = LIGHT[p]; hemi.color.set(l.hemi); hemi.groundColor.set(l.ground); hemi.intensity = l.hi; key.color.set(l.key); key.intensity = l.ki * (w === 'clear' ? 1 : 0.8); win.intensity = l.win; win.color.set(SKY_PALETTES[p].bottom); if (p === 'night') win.color.set(0x7f94ff); bg.set(l.bg); sky.redraw(); }

  // ---------- partículas e números ----------
  const MAX = 260, pGeo = new THREE.BufferGeometry(), pPos = new Float32Array(MAX * 3), pCol = new Float32Array(MAX * 3); const bits = Array.from({ length: MAX }, () => ({ v: new THREE.Vector3(), c: new THREE.Color(), life: 0, max: 1, g: 3 })); let pi = 0; pPos.fill(-99);
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3)); pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3)); const points = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.085, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); points.frustumCulled = false; scene.add(points);
  function burst(o: THREE.Vector3, colors: number[], n: number, power = 2, gravity = 3) { if (opt.reducedMotion) return; for (let i = 0; i < n; i++) { const b = bits[pi]; pPos.set([o.x, o.y, o.z], pi * 3); b.v.set(Math.random() - 0.5, Math.random() - 0.25, Math.random() - 0.5).normalize().multiplyScalar(power * (0.4 + Math.random())); b.c.set(colors[i % colors.length]); b.life = b.max = 0.5 + Math.random() * 0.7; b.g = gravity; pi = (pi + 1) % MAX; } }
  const floats: { s: THREE.Sprite; t: number }[] = [];
  function floatText(text: string, color: string, o: THREE.Vector3, size = 0.5) { const tex = canvasTex(512, 128, (g, w, h) => { g.font = '56px "Press Start 2P", PressStart2P_400Regular, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 14; g.lineJoin = 'round'; g.strokeStyle = '#0a0b14'; g.strokeText(text, w / 2, h / 2); g.fillStyle = color; g.fillText(text, w / 2, h / 2); }).tex; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, toneMapped: false })); s.position.copy(o); s.scale.set(size * 4, size, 1); s.renderOrder = 10; scene.add(s); floats.push({ s, t: 0 }); }

  // ---------- itens ----------
  const parts = new Map<string, { key: string; part: Part; born: number }>(); let load: Loadout = {}; let now = 0;
  const hero = new Character(lookOf(opt.loadout)); scene.add(hero.root);
  function mount(slot: string, key: string, animate: boolean) {
    const old = parts.get(slot); if (old) { old.part.obj.removeFromParent(); disposeTree(old.part.obj); parts.delete(slot); }
    const part = slot === 'window' ? WINDOWS[key]?.(sky.tex) : ITEMS[key]?.(); if (!part) return;
    const holder = group(part.obj); holder.userData.slot = slot;
    if (DESK_SLOTS[slot]) { holder.position.set(...DESK_SLOTS[slot]); deskG.add(holder); }
    else if (slot === 'chair') chairG.add(holder);
    else if (slot === 'wall') { holder.position.set(-1.38, 2.42, 0); wallLG.add(holder); }
    else if (slot === 'window') { const wide = key === 'window_panoramic'; sky.tex.repeat.x = wide ? 1 : 0.625; sky.tex.offset.x = wide ? 0 : 0.12; holder.position.set(0.95, 2.12, -2.5); scene.add(holder); }
    else { if (key === 'env_messy') holder.position.set(0.5, 0, 0.3); if (slot === 'pet') holder.position.set(-0.45, 0, 1.75); scene.add(holder); }
    parts.set(slot, { key, part: { obj: holder, update: part.update }, born: animate && !opt.reducedMotion ? now : -9 });
    if (animate) { const p = holder.getWorldPosition(new THREE.Vector3()); p.y += slot === 'chair' ? 0.8 : 0.35; burst(p, [C.green, C.cyan, 0xffffff], 26, 1.7, 1.5); }
  }
  function setLoadout(next: Loadout, animate = true) {
    for (const s of new Set([...Object.keys(load), ...Object.keys(next)])) { if (AVATAR.includes(s) || load[s] === next[s]) continue; if (next[s]) mount(s, next[s]!, animate); else { const o = parts.get(s); if (o) { o.part.obj.removeFromParent(); disposeTree(o.part.obj); parts.delete(s); } } }
    if (AVATAR.some(s => load[s] !== next[s]) && Object.keys(load).length) { hero.dress(lookOf(next)); if (animate) burst(hero.position.clone().setY(1.2), [C.green, C.gold, 0xffffff], 30, 1.8, 1.5); }
    load = { ...next }; screen.color.set(next.monitor === 'monitor_crt' ? 0x4dffa0 : 0x8fc4ff);
  }
  function setTrophies(kinds: BossKind[]) { disposeTree(trophies); trophies.clear(); kinds.slice(0, 6).forEach((k, i) => { const m = buildBoss(k).obj; m.scale.setScalar(0.17); m.position.set(-0.38 + i * 0.25, 0.24, 0.24); trophies.add(m, cyl(0.075, 0.09, 0.08, mat(C.gold, { metal: 0.8, rough: 0.3 }), -0.38 + i * 0.25, 0.08, 0.24)); }); }

  // ---------- chefe ----------
  let boss: { kind: BossKind; rig: BossRig; hit: number; dying: number; scale: number } | null = null; let bossShown = true; const bossHome = new THREE.Vector3(1.3, 1.85, -0.85);
  const bossLight = new THREE.PointLight(0xffffff, 0, 3.4, 1.8); scene.add(bossLight);
  function setBoss(kind: BossKind | null) { if (boss?.kind === kind && !boss?.dying) return; if (boss) { boss.rig.obj.removeFromParent(); disposeTree(boss.rig.obj); boss = null; bossLight.intensity = 0; } if (!kind) return; const rig = buildBoss(kind); boss = { kind, rig, hit: 0, dying: 0, scale: 0.01 }; bossLight.color.set(rig.color); scene.add(rig.obj); }
  const shots: { m: THREE.Mesh; from: THREE.Vector3; t: number; dmg: number; crit: boolean; kill: boolean }[] = [];
  function strike(dmg: number, crit: boolean, kill: boolean) { if (!boss) return; const p = boss.rig.obj.position.clone(); boss.hit = 1; burst(p, [boss.rig.color, 0xffffff, crit ? C.gold : C.green], crit ? 60 : 32, crit ? 3.4 : 2.4); floatText(crit ? `-${dmg}!` : `-${dmg}`, crit ? '#ffc93c' : '#ffffff', p.clone().add(new THREE.Vector3(0.1, 0.75, 0.3)), crit ? 0.46 : 0.34); if (kill) { boss.dying = 0.001; } }
  function attack(dmg: number, crit = false, kill = false) {
    if (!boss) return; if (opt.reducedMotion) { strike(dmg, crit, kill); return; }
    hero.attack(() => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(crit ? 0.15 : 0.1), new THREE.MeshBasicMaterial({ color: new THREE.Color(crit ? C.gold : C.green).multiplyScalar(2.2), toneMapped: false })); const from = hero.handWorld(new THREE.Vector3()); m.position.copy(from); scene.add(m); shots.push({ m, from, t: 0, dmg, crit, kill }); });
  }

  // ---------- câmera ----------
  let view: ViewName = 'room', ins: Insets = { left: 0, right: 0, top: 0, bottom: 0 }, W = 1, H = 1; let yaw = 0, yawTo = 0, tilt = 0, tiltTo = 0, zoom = 1, snap = true, custom: Partial<View> | null = null; let spotOverride: Spot | null = null, idleAt = 22;
  const cur = { to: new THREE.Vector3(), dir: new THREE.Vector3(1, 0.7, 1).normalize(), dist: 24, ox: 0, oy: 0 }; let shake = 0;
  function frameCamera(dt: number) {
    const v = { ...VIEWS[view], ...custom }; const fw = Math.max(80, W - ins.left - ins.right), fh = Math.max(80, H - ins.top - ins.bottom); const tan = Math.tan(cam.fov * Math.PI / 360); const dist = Math.max((v.h / 2 / tan) * (H / fh), (v.w / 2 / tan) * (H / fw)) / zoom;
    const k = snap || opt.reducedMotion ? 1 : 1 - Math.exp(-3.6 * dt); cur.to.lerp(new THREE.Vector3(...v.to), k); cur.dir.lerp(new THREE.Vector3(...v.dir).normalize(), k).normalize(); cur.dist += (dist - cur.dist) * k; cur.ox += ((ins.right - ins.left) / 2 - cur.ox) * k; cur.oy += ((ins.bottom - ins.top) / 2 - cur.oy) * k; snap = false;
    yaw += (yawTo - yaw) * (1 - Math.exp(-9 * dt)); tilt += (tiltTo - tilt) * (1 - Math.exp(-9 * dt)); if (!drag) { yawTo *= Math.exp(-0.35 * dt); tiltTo *= Math.exp(-0.35 * dt); }
    const breathe = opt.reducedMotion ? 0 : Math.sin(now * 0.22) * 0.035; const a = Math.atan2(cur.dir.x, cur.dir.z) + yaw + breathe, e = Math.min(1.25, Math.max(0.08, Math.asin(cur.dir.y) + tilt));
    cam.position.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(cur.dist).add(cur.to); if (shake > 0) { cam.position.x += Math.sin(now * 71) * shake * 0.12; cam.position.y += Math.sin(now * 93) * shake * 0.12; shake = Math.max(0, shake - dt * 2.4); }
    cam.lookAt(cur.to); cam.near = Math.max(0.5, cur.dist - 9); cam.far = cur.dist + 14; cam.setViewOffset(W, H, cur.ox, cur.oy, W, H);
  }
  let drag: { x: number; y: number; moved: boolean } | null = null; const ray = new THREE.Raycaster();
  const pick = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), cam); const list: THREE.Object3D[] = [hero.root, ...[...parts.values()].map(p => p.part.obj)]; if (boss) list.push(boss.rig.obj); let o: THREE.Object3D | null = ray.intersectObjects(list, true)[0]?.object ?? null; while (o) { if (o === hero.root) return 'avatar'; if (boss && o === boss.rig.obj) return 'boss'; if (o.userData.slot) return o.userData.slot as string; o = o.parent; } return null; };
  const onDown = (e: PointerEvent) => { drag = { x: e.clientX, y: e.clientY, moved: false }; canvas.setPointerCapture?.(e.pointerId); };
  let hoverAt = 0; const onMove = (e: PointerEvent) => { if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true; if (drag.moved) { yawTo = Math.max(-0.62, Math.min(0.62, yawTo - dx * 0.005)); tiltTo = Math.max(-0.35, Math.min(0.5, tiltTo + dy * 0.004)); drag.x = e.clientX; drag.y = e.clientY; canvas.style.cursor = 'grabbing'; } } else if (opt.onPick && e.pointerType === 'mouse' && now - hoverAt > 0.08) { hoverAt = now; canvas.style.cursor = pick(e) ? 'pointer' : 'grab'; } };
  const onUp = (e: PointerEvent) => { const d = drag; drag = null; canvas.style.cursor = 'grab'; if (d && !d.moved) { const s = pick(e); if (s) opt.onPick?.(s); } }; const onCancel = () => { drag = null; };
  if (opt.interactive !== false) { canvas.style.touchAction = 'pan-y'; canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove); canvas.addEventListener('pointerup', onUp); canvas.addEventListener('pointercancel', onCancel); }

  // ---------- laço ----------
  let raf = 0, last = 0, alive = true, ready = false, dpr = Math.min(window.devicePixelRatio || 1, opt.maxPixelRatio ?? 1.75), slow = 0, visible = true, skyNext = 0;
  function resize(w: number, h: number) { if (!w || !h) return; W = w; H = h; cam.aspect = w / h; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); composer.setPixelRatio(dpr); composer.setSize(w, h); if (!ready) snap = true; }
  function step(dt: number) {
    now += dt; const t = now;
    for (const p of parts.values()) { p.part.update?.(t, dt); const a = (t - p.born) / 0.42; if (a < 1) { const b = a - 1; p.part.obj.scale.setScalar(Math.max(0.01, 1 + 2.4 * b * b * b + 1.4 * b * b)); } else if (p.part.obj.scale.x !== 1) p.part.obj.scale.setScalar(1); }
    // vida própria: sem nada acontecendo, ele levanta, olha a janela e volta
    if (view === 'room' && !opt.reducedMotion && t > idleAt && !hero.busy) { spotOverride = spotOverride ? null : 'window'; idleAt = t + (spotOverride ? 7 : 34); }
    if (!hero.busy || view !== 'room') hero.go(view === 'room' && spotOverride ? spotOverride : (custom?.spot ?? VIEWS[view].spot));
    hero.update(t, dt); const s = hero.seated; chairG.position.set(-0.62 - 0.46 * s, 0, -0.42 + 0.12 * s); chairG.rotation.y = -Math.PI / 2 + (1 - s) * 0.85;
    if (boss) {
      const o = boss.rig.obj, big = view === 'boss'; boss.rig.update(t); boss.hit = Math.max(0, boss.hit - dt * 2.6); const want = bossShown ? (big ? 0.95 : 0.6) : 0.001; boss.scale += (want - boss.scale) * (1 - Math.exp(-5 * dt));
      o.position.set(bossHome.x + Math.sin(t * 0.7) * 0.1 + boss.hit * Math.sin(t * 60) * 0.06, bossHome.y + Math.sin(t * 1.4) * 0.09, bossHome.z - boss.hit * 0.25); const face = Math.atan2(hero.position.x - o.position.x, hero.position.z - o.position.z); o.rotation.set(-boss.hit * 0.35, big ? face * 0.35 + 0.35 : 0.6, Math.sin(t * 0.9) * 0.06);
      let sc = boss.scale * (1 + boss.hit * 0.12); if (boss.dying) { boss.dying += dt; const d = boss.dying; o.rotation.y += d * d * 9; sc *= Math.max(0.001, 1 - (d / 1.25) ** 3); if (Math.floor(d * 9) !== Math.floor((d - dt) * 9)) burst(o.position, [boss.rig.color, C.gold, 0xffffff], 14, 2.6); if (d > 1.25) { burst(o.position, [C.gold, C.green, C.pink, 0xffffff], 110, 4.2, 2.4); shake = 0.5; setBoss(null); hero.cheer(); } }
      if (boss) { o.scale.setScalar(sc); bossLight.position.copy(o.position).add(new THREE.Vector3(0, -0.3, 0.7)); bossLight.intensity = (big ? 1.6 : 1.1) * boss.scale + boss.hit * 8; }
    }
    for (let i = shots.length - 1; i >= 0; i--) { const q = shots[i]; q.t += dt / 0.34; const to = boss?.rig.obj.position ?? bossHome; const a = Math.min(1, q.t); q.m.position.lerpVectors(q.from, to, a); q.m.position.y += Math.sin(a * Math.PI) * 0.35; q.m.rotation.set(t * 14, t * 11, 0); burst(q.m.position, [q.crit ? C.gold : C.green], 1, 0.4, 0); if (a >= 1) { q.m.removeFromParent(); disposeTree(q.m); shots.splice(i, 1); shake = q.crit ? 0.32 : 0.14; strike(q.dmg, q.crit, q.kill); } }
    for (let i = 0; i < MAX; i++) { const b = bits[i]; if (b.life <= 0) continue; b.life -= dt; b.v.y -= b.g * dt; pPos[i * 3] += b.v.x * dt; pPos[i * 3 + 1] += b.v.y * dt; pPos[i * 3 + 2] += b.v.z * dt; const f = Math.max(0, b.life / b.max) * 1.6; pCol[i * 3] = b.c.r * f; pCol[i * 3 + 1] = b.c.g * f; pCol[i * 3 + 2] = b.c.b * f; if (b.life <= 0) pPos[i * 3 + 1] = -99; } pGeo.attributes.position.needsUpdate = true; pGeo.attributes.color.needsUpdate = true;
    for (let i = floats.length - 1; i >= 0; i--) { const f = floats[i]; f.t += dt; f.s.position.y += dt * 0.75 * Math.max(0.1, 1 - f.t); f.s.material.opacity = f.t < 0.8 ? 1 : Math.max(0, 1 - (f.t - 0.8) / 0.4); if (f.t > 1.2) { f.s.removeFromParent(); f.s.material.map?.dispose(); f.s.material.dispose(); floats.splice(i, 1); } }
    if (t > skyNext && !opt.reducedMotion) { skyT = t; skyNext = t + (weather === 'rain' || weather === 'storm' || weather === 'snow' ? 0.066 : 0.4); sky.redraw(); }
    frameCamera(dt);
  }
  function loop(ms: number) {
    if (!alive) return; raf = requestAnimationFrame(loop); if (document.hidden || !visible) { last = ms; return; } const raw = (ms - last) / 1000; last = ms; const dt = Math.min(0.05, Math.max(0.001, raw)); step(dt); composer.render(dt);
    // máquina apertada: baixa a resolução em vez de engasgar
    slow = raw > 0.024 && raw < 0.2 ? slow + 1 : Math.max(0, slow - 0.5); if (slow > 50 && dpr > 0.8) { dpr = Math.max(0.8, dpr - 0.3); slow = 0; resize(W, H); }
    if (!ready) { ready = true; opt.onReady?.(); }
  }
  setSky(phase, weather); setLoadout(opt.loadout, false); resize(canvas.clientWidth, canvas.clientHeight); hero.go('desk', true);
  // compila os shaders antes do primeiro quadro: sem isso a primeira visita engasga
  step(0.016); renderer.compileAsync(scene, cam).catch(() => {}).then(() => { if (alive) { last = performance.now(); raf = requestAnimationFrame(loop); } });

  return {
    setLoadout, setSky, setTrophies, setBoss, attack, resize,
    showBoss: (v: boolean) => { bossShown = v; },
    cheer: () => { if (!opt.reducedMotion) hero.cheer(); burst(hero.position.clone().setY(2), [C.gold, C.green, C.cyan], 46, 2.4); },
    reward: (text: string) => floatText(text, '#ffc93c', hero.position.clone().setY(2.25), 0.36),
    setView: (v: ViewName) => { if (v !== view) { view = v; yawTo = tiltTo = 0; spotOverride = null; idleAt = now + 22; } },
    /** a landing conduz a câmera pela rolagem */
    setCamera: (v: Partial<View> | null, z = 1) => { custom = v; zoom = z; },
    setInsets: (i: Insets) => { ins = i; if (!ready) snap = true; },
    setVisible: (v: boolean) => { visible = v; },
    dispose: () => { alive = false; cancelAnimationFrame(raf); canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerup', onUp); canvas.removeEventListener('pointercancel', onCancel); disposeTree(scene); scene.environment?.dispose(); sky.tex.dispose(); composer.dispose(); target.dispose(); renderer.dispose(); },
  };
}
export type Room = ReturnType<typeof createRoom>;
