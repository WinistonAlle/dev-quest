// O quarto vivo: monta a cena, move a câmera e traduz eventos do jogo em
// encenação. A mesma engine roda no app e na landing (tools/build-room.mjs).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { FullScreenQuad, Pass } from 'three/examples/jsm/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { SKY_PALETTES, type DayPhase, type WeatherKind } from '../game/sky';
import { C, Part, at, blob, box, canvasTex, cyl, disposeTree, group, mat, mesh, planks, plaster, terminal } from './kit';
import { DESK_H, ITEMS, WINDOWS, deskLamp, fairyLights, lowShelf } from './items';
import { createArena } from './arena';
import { Character, lookOf, type Spot } from './character';
import { projectile } from './look';
import { buildBoss, type BossKind, type BossRig } from './bosses';

export type Loadout = Partial<Record<string, string>>;
export type ViewName = 'room' | 'boss' | 'avatar' | 'face' | 'back' | 'start' | 'crt' | 'desk' | 'chair' | 'monitor' | 'keyboard' | 'peripherals' | 'pc' | 'window' | 'wall' | 'environment' | 'pet';
export interface Insets { left: number; right: number; top: number; bottom: number }
/** Só a cena é desenhada com antisserrilhado. Se o composer inteiro tiver amostras, cada efeito de tela cheia paga por elas. */
class ScenePass extends Pass {
  private rt: THREE.WebGLRenderTarget; private copy = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: null } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform sampler2D t;varying vec2 v;void main(){gl_FragColor=texture2D(t,v);}', depthTest: false, depthWrite: false, blending: THREE.NoBlending }));
  constructor(public scene: THREE.Scene, public camera: THREE.Camera, samples: number) { super(); this.needsSwap = false; this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples }); }
  setSize(w: number, h: number) { this.rt.setSize(w, h); }
  render(r: THREE.WebGLRenderer, _write: THREE.WebGLRenderTarget, read: THREE.WebGLRenderTarget) { r.setRenderTarget(this.rt); r.clear(); r.render(this.scene, this.camera); (this.copy.material as THREE.ShaderMaterial).uniforms.t.value = this.rt.texture; r.setRenderTarget(this.renderToScreen ? null : read); this.copy.render(r); }
  dispose() { this.rt.dispose(); this.copy.material.dispose(); this.copy.dispose(); }
}
export interface RoomOptions { loadout: Loadout; phase?: DayPhase; weather?: WeatherKind; reducedMotion?: boolean; onReady?: () => void; onPick?: (slot: string) => void; interactive?: boolean; maxPixelRatio?: number; view?: ViewName; quality?: 'high' | 'normal' }

interface View { to: [number, number, number]; dir: [number, number, number]; w: number; h: number; spot: Spot }
const ISO: [number, number, number] = [1, 0.74, 1];
const VIEWS: Record<ViewName, View> = {
  room: { to: [0, 1.3, 0], dir: ISO, w: 8.9, h: 8.1, spot: 'desk' },
  start: { to: [0, 1.3, 0], dir: [1.1, 0.6, 0.9], w: 9, h: 8, spot: 'desk' },
  crt: { to: [-1.95, 1.53, -0.35], dir: [1, 0.01, 0], w: 0.5, h: 0.2, spot: 'window' },
  boss: { to: [0.62, 1.4, -0.1], dir: [0.8, 0.36, 1.15], w: 4.7, h: 4.1, spot: 'arena' },
  avatar: { to: [0.62, 0.98, 0.62], dir: [0.85, 0.22, 1], w: 2.7, h: 2.9, spot: 'show' },
  face: { to: [0.62, 1.6, 0.62], dir: [0.88, 0.1, 1], w: 1.3, h: 1.4, spot: 'show' },
  back: { to: [0.62, 0.98, 0.62], dir: [0.85, 0.22, 1], w: 2.7, h: 2.9, spot: 'show' },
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
const LIGHT: Record<DayPhase, { hemi: number; ground: number; hi: number; key: number; ki: number; win: number; bg: number; beam: number; bi: number; lamp: number; rim: number }> = {
  morning: { hemi: 0xffe0c0, ground: 0x4a3a52, hi: 1.4, key: 0xffd9a6, ki: 2.3, win: 5, bg: 0x211f40, beam: 0xffd7a0, bi: 0.9, lamp: 0.35, rim: 0.5 },
  day: { hemi: 0xdce8ff, ground: 0x54466a, hi: 1.7, key: 0xfff2dd, ki: 2.5, win: 6, bg: 0x1b2244, beam: 0xfff0d0, bi: 0.85, lamp: 0.2, rim: 0.5 },
  sunset: { hemi: 0xff9f86, ground: 0x2d2148, hi: 0.7, key: 0xff8d58, ki: 1.7, win: 5, bg: 0x1a1230, beam: 0xff8a4a, bi: 1.25, lamp: 0.8, rim: 1 },
  night: { hemi: 0x7f8de8, ground: 0x1a1430, hi: 0.62, key: 0xaeb9ff, ki: 0.95, win: 2.4, bg: 0x0b0d18, beam: 0x8fa6ff, bi: 1, lamp: 1, rim: 1.3 },
};
/** Acabamento: vinheta, grão, franja de cor no impacto e o mosaico das trocas de cena. */
const GRADE = { uniforms: { tDiffuse: { value: null }, res: { value: new THREE.Vector2(1, 1) }, t: { value: 0 }, px: { value: 0 }, hit: { value: 0 }, vig: { value: 1 } },
  vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 res; uniform float t, px, hit, vig; varying vec2 u;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){ vec2 q = u; if (px > .001) { float n = mix(2., 64., px * px) * res.y / 900.; vec2 c = floor(u * res / n); q = (c + .5) * n / res; }
      vec2 d = (q - .5) * hit * .02; vec3 c = hit > .002 ? vec3(texture2D(tDiffuse, q + d).r, texture2D(tDiffuse, q).g, texture2D(tDiffuse, q - d).b) : texture2D(tDiffuse, q).rgb;
      float v = smoothstep(1.15, .35, length((u - .5) * vec2(1.25, 1.05)) * 1.25); c *= mix(1., mix(.5, 1., v), vig); c = mix(c, c * c * (3. - 2. * c), .28); c += (h(u * res + t) - .5) * .022; gl_FragColor = vec4(c, 1.); }` };
const DESK_SLOTS: Record<string, [number, number, number]> = { desk: [0, 0, 0], monitor: [0.05, DESK_H, -0.26], keyboard: [-0.08, DESK_H, 0.32], peripherals: [-0.06, DESK_H, 0.2], pc: [1.42, DESK_H, -0.06] };
const AVATAR = ['body', 'cls', 'rank', 'outfit', 'hat', 'face', 'back'];

export function createRoom(canvas: HTMLCanvasElement, opt: RoomOptions) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
  const scene = new THREE.Scene(); const bg = new THREE.Color(C.bg); scene.background = bg;
  const pm = new THREE.PMREMGenerator(renderer); const envScene = new RoomEnvironment(); scene.environment = pm.fromScene(envScene, 0.03).texture; scene.environmentIntensity = 0.2; pm.dispose();
  const cam = new THREE.PerspectiveCamera(22, 1, 1, 90);
  const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
  const composer = new EffectComposer(renderer, target); const base = new ScenePass(scene, cam, (window.devicePixelRatio || 1) > 1.4 ? 2 : 4); composer.addPass(base);
  // oclusão nos cantos: só onde sobra placa de vídeo
  let ao: GTAOPass | null = null; if (opt.quality === 'high') { ao = new GTAOPass(scene, cam, 4, 4); const full = ao.setSize.bind(ao); ao.setSize = (w: number, h: number) => full(Math.ceil(w / 2), Math.ceil(h / 2)); ao.output = GTAOPass.OUTPUT.Default; ao.blendIntensity = 0.95; ao.updateGtaoMaterial({ radius: 0.34, distanceExponent: 1.4, thickness: 1.2, scale: 1.15, samples: 12 }); const px = ao as unknown as { _overrideVisibility: () => void; _restoreVisibility: () => void; }; const hid: THREE.Object3D[] = []; const h0 = px._overrideVisibility.bind(ao), h1 = px._restoreVisibility.bind(ao); px._overrideVisibility = () => { h0(); base.scene.traverse(o => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (o.visible && (o.userData.noAO || (m && !Array.isArray(m) && m.transparent))) { o.visible = false; hid.push(o); } }); }; px._restoreVisibility = () => { hid.splice(0).forEach(o => { o.visible = true; }); h1(); }; composer.addPass(ao); }
  const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.42, 0.62, 0.98); composer.addPass(bloom); composer.addPass(new OutputPass()); const grade = new ShaderPass(GRADE); composer.addPass(grade);

  // ---------- casca ----------
  const edge = mat(0x3a4382, { rough: 0.7 }), slabM = mat(0x151833, { rough: 0.8 }), trim = mat(0x3b437f, { rough: 0.55 });
  const wallR = box(5.5, 4.1, 0.28, edge, 0, 1.75, -2.645, 0.05), wallL = box(0.28, 4.1, 5.5, edge, -2.645, 1.75, 0, 0.05); const slab = box(5.56, 0.34, 5.56, slabM, 0, -0.176, 0, 0.05);
  for (const w of [wallR, wallL]) w.castShadow = false; const wallM = plaster(), floorM = planks();
  const faceR = mesh(new THREE.PlaneGeometry(5.2, 3.72), wallM, 0.1, 1.86, -2.503), faceL = mesh(new THREE.PlaneGeometry(5.2, 3.72), wallM, -2.503, 1.86, 0.1); faceL.rotation.y = Math.PI / 2; const floor = mesh(new THREE.PlaneGeometry(5.24, 5.24), floorM, 0.12, 0.001, 0.12); floor.rotation.x = -Math.PI / 2; for (const f of [faceR, faceL, floor]) f.castShadow = false;
  const rail = 1.075; scene.add(wallR, wallL, slab, faceR, faceL, floor, box(5.1, 0.16, 0.05, trim, 0.08, 0.08, -2.475, 0.015), box(0.05, 0.16, 5.1, trim, -2.475, 0.08, 0.08, 0.015), box(5.1, 0.05, 0.05, trim, 0.08, rail, -2.48, 0.012), box(0.05, 0.05, 5.1, trim, -2.48, rail, 0.08, 0.012));
  // sombras de contato e quinas
  scene.add(blob(1.9, 4.6, -1.85, -0.3, 0.75), blob(1.5, 1.5, -1.05, -0.3, 0.6), blob(3, 1.1, 0.35, -2.2, 0.7));
  // o quarto assenta num chão que some no escuro
  const pool = mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ map: canvasTex(512, 512, (g, w) => { const q = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); q.addColorStop(0, 'rgba(70,84,190,.42)'); q.addColorStop(0.3, 'rgba(48,58,140,.2)'); q.addColorStop(1, 'rgba(20,24,60,0)'); g.fillStyle = q; g.fillRect(0, 0, w, w); }).tex, transparent: true, depthWrite: false, toneMapped: false }), 0, -0.36, 0, false); pool.rotation.x = -Math.PI / 2; pool.userData.noAO = true; const under = blob(9, 9, 0.2, 0.2, 0.95); under.position.y = -0.35; scene.add(pool, under);
  const cabinet = at(lowShelf(), 0.35, 0, -2.27); const lights = fairyLights(); at(lights.obj, 0, 0, -2.5); scene.add(cabinet, lights.obj);

  const deskG = at(group(), -1.93, 0, -0.3, Math.PI / 2), wallLG = at(group(), -2.5, 0, 0, Math.PI / 2), chairG = at(group(), -1.08, 0, -0.3, -Math.PI / 2); scene.add(deskG, wallLG, chairG);
  const shelf = group(box(2.0, 0.08, 0.42, C.wood, 0, 0, 0.21), box(0.05, 0.16, 0.3, C.woodDark, -0.75, -0.1, 0.15), box(0.05, 0.16, 0.3, C.woodDark, 0.75, -0.1, 0.15)); at(shelf, 1.05, 2.72, 0); wallLG.add(shelf);
  const books = group(); [0xe94560, 0xffc93c, 0x3f7cff, 0x35a85a].forEach((c, i) => books.add(box(0.075, 0.34 + (i % 2) * 0.05, 0.25, c, -0.9 + i * 0.082, 0.22 + (i % 2) * 0.025, 0.2, 0.012))); shelf.add(books); const trophies = group(); shelf.add(trophies);
  const lamp = at(deskLamp(), -1.52, DESK_H, -0.3, -0.5); deskG.add(lamp); const lampL = new THREE.PointLight(0xffa04d, 6, 4.2, 1.7); lampL.position.set(-1.25, 1.62, 0.15); deskG.add(lampL);
  const mug = group(cyl(0.065, 0.058, 0.14, mat(C.gold, { rough: 0.35 }), 0, 0.07, 0), cyl(0.055, 0.055, 0.01, 0x2a1408, 0, 0.137, 0)); at(mug, -1.2, DESK_H, 0.36); deskG.add(mug);

  // ---------- luz ----------
  const hemi = new THREE.HemisphereLight(0xffffff, 0x202040, 1), key = new THREE.DirectionalLight(0xffffff, 2), win = new THREE.PointLight(0xffffff, 3, 6, 1.6), screen = new THREE.PointLight(0x8fd0ff, 1.5, 2.6, 1.8);
  key.position.set(3.2, 7.5, 5.4); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.025; key.shadow.radius = 5; Object.assign(key.shadow.camera, { left: -4.4, right: 4.4, top: 4.4, bottom: -4.4, near: 1, far: 18 });
  win.position.set(0.95, 2.1, -1.8); screen.position.set(-1.55, 1.6, -0.3); scene.add(hemi, key, win, screen); const rim = new THREE.DirectionalLight(0x6f7dff, 1.2); rim.position.set(-5, 5.5, -6); scene.add(rim);
  // luar: recorte da janela no assoalho, feixe no ar e poeira
  const beamC = new THREE.Color(); const beam = group(); scene.add(beam); let beamKey = ''; const gobo = canvasTex(512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.filter = 'blur(7px)'; g.fillStyle = '#fff'; if (beamKey === 'window_panoramic') { for (let i = 0; i < 3; i++) g.fillRect(24 + i * 160, 90, 144, 330); } else if (beamKey === 'window_neon') { g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(w / 2 + Math.cos(i / 6 * 6.283) * 200, h / 2 + Math.sin(i / 6 * 6.283) * 200); g.fill(); } else { g.beginPath(); g.arc(w / 2, h / 2, 190, 0, 7); g.fill(); g.globalCompositeOperation = 'destination-out'; g.fillRect(w / 2 - 9, 0, 18, h); g.fillRect(0, h / 2 - 9, w, 18); g.globalCompositeOperation = 'source-over'; } g.filter = 'none'; });
  const spotM = new THREE.MeshBasicMaterial({ map: gobo.tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); const patch = mesh(new THREE.PlaneGeometry(1, 1), spotM, 0, 0, 0, false); patch.rotation.x = -Math.PI / 2; patch.userData.noAO = true; beam.add(patch);
  const shaftM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: beamC }, a: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 u; uniform vec3 c; uniform float a; void main(){ float e = smoothstep(0., .22, u.y) * smoothstep(1., .78, u.y); gl_FragColor = vec4(c * a * e * mix(.05, .012, u.x), 1.); }' });
  const DUST = 70, dPos = new Float32Array(DUST * 3), dGeo = new THREE.BufferGeometry(); dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3)); const dust = new THREE.Points(dGeo, new THREE.PointsMaterial({ size: 0.022, color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending })); dust.frustumCulled = false; scene.add(dust);
  function layBeam(k: string) {
    beamKey = k; gobo.redraw(); beam.children.slice(1).forEach(o => { (o as THREE.Mesh).geometry.dispose(); o.removeFromParent(); }); const wide = k === 'window_panoramic', hw = wide ? 1.2 : 0.7, hh = wide ? 0.65 : 0.7, cy = 2.12, sx = -0.32, run = 0.78; const z0 = -2.44; const near = z0 + (cy - hh) * run + 0.35, far = z0 + (cy + hh) * run + 0.75; const mx = 0.95 + sx * 1.2;
    patch.scale.set(hw * 2.25, far - near, 1); patch.position.set(mx, 0.016, (near + far) / 2); const n = wide ? 13 : 9;
    for (let i = 0; i < n; i++) { const f = (i + 0.5) / n * 2 - 1, x = 0.95 + f * hw, x2 = mx + f * hw * 1.05, half = wide ? hh : Math.sqrt(1 - f * f) * hh; const g = new THREE.BufferGeometry(); const mid = (near + far) / 2, ext = (far - near) / 2 * (half / hh); g.setAttribute('position', new THREE.Float32BufferAttribute([x, cy - half, z0, x, cy + half, z0, x2, 0.02, mid - ext, x2, 0.02, mid + ext], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0, 1, 1, 0, 1, 1], 2)); g.setIndex([0, 2, 1, 1, 2, 3]); const m = new THREE.Mesh(g, shaftM); m.userData.noAO = true; m.renderOrder = 5; beam.add(m); }
  }

  // ---------- céu ----------
  let phase: DayPhase = opt.phase ?? 'night', weather: WeatherKind = opt.weather ?? 'clear', skyT = 0;
  const sky = canvasTex(640, 400, (g, w, h) => {
    const p = SKY_PALETTES[phase]; const grey = weather === 'clear' ? 0 : weather === 'clouds' ? 0.25 : 0.5; const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, p.top); v.addColorStop(1, p.bottom); g.fillStyle = v; g.fillRect(0, 0, w, h); if (phase === 'night') { const q = g.createLinearGradient(0, h * 0.35, 0, h); q.addColorStop(0, 'rgba(92,84,220,0)'); q.addColorStop(1, 'rgba(126,104,235,.55)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }
    if (p.showStars && grey < 0.4) for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${0.35 + 0.5 * Math.abs(Math.sin(i * 7 + skyT * 1.4))})`; g.fillRect((i * 97.3) % w, (i * 53.7) % (h * 0.7), 2 + i % 2, 2 + i % 2); }
    g.fillStyle = p.celestial; g.beginPath(); g.arc(w * 0.4, h * (phase === 'sunset' ? 0.55 : 0.25), 32, 0, 7); g.fill(); if (phase === 'night') { g.fillStyle = p.top; g.beginPath(); g.arc(w * 0.4 + 14, h * 0.25 - 8, 28, 0, 7); g.fill(); }
    if (grey) { g.fillStyle = `rgba(52,60,92,${grey})`; g.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { g.fillStyle = phase === 'night' ? 'rgba(96,108,150,.6)' : 'rgba(240,244,255,.75)'; const x = ((i * 137 + skyT * 9) % (w + 160)) - 80, y = 50 + (i * 47) % 110; for (const [dx, r] of [[-30, 20], [0, 30], [32, 22]]) { g.beginPath(); g.arc(x + dx, y, r, 0, 7); g.fill(); } } }
    for (const [layer, col] of [[0, phase === 'night' ? '#27316b' : '#7f8fc9'], [1, phase === 'night' ? '#10163a' : '#46538f']] as const) for (let i = 0; i < 15; i++) { const bw = 38 + (i * 17 + layer * 11) % 26, bh = 60 + ((i * 61 + layer * 37) % 96) - layer * 26, x = i * 45 - layer * 16; g.fillStyle = col; g.fillRect(x, h - bh, bw, bh); if (layer) { g.fillStyle = phase === 'day' || phase === 'morning' ? 'rgba(255,255,255,.35)' : '#ffd77a'; for (let k = 0; k < 12; k++) if ((i * 5 + k * 3) % 4 === 0) g.fillRect(x + 7 + (k % 3) * 11, h - bh + 9 + Math.floor(k / 3) * 15, 5, 7); } }
    if (weather === 'rain' || weather === 'storm') { g.strokeStyle = 'rgba(190,215,255,.55)'; g.lineWidth = 2; for (let i = 0; i < 90; i++) { const x = (i * 71) % w, y = (i * 113 + skyT * 760) % h; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + 17); g.stroke(); } }
    if (weather === 'snow') { g.fillStyle = '#fff'; for (let i = 0; i < 80; i++) { g.beginPath(); g.arc((i * 71 + Math.sin(skyT + i) * 12) % w, (i * 113 + skyT * 55) % h, 2 + i % 2, 0, 7); g.fill(); } }
    if (weather === 'storm' && Math.sin(skyT * 2.1) > 0.985) { g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(0, 0, w, h); }
  });
  function setSky(p: DayPhase, w: WeatherKind) { phase = p; weather = w; const l = LIGHT[p]; hemi.color.set(l.hemi); hemi.groundColor.set(l.ground); hemi.intensity = l.hi; key.color.set(l.key); key.intensity = l.ki * (w === 'clear' ? 1 : 0.8); win.intensity = l.win; win.color.set(SKY_PALETTES[p].bottom); if (p === 'night') win.color.set(0x7f94ff); bg.set(l.bg); beamC.set(l.beam); const dim = w === 'clear' ? 1 : w === 'clouds' ? 0.5 : 0.28; spotM.color.set(l.beam).multiplyScalar(0.42 * l.bi * dim); shaftM.uniforms.a.value = l.bi * dim; lampL.intensity = 4.4 * l.lamp; rim.intensity = l.rim; sky.redraw(); }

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
    if (slot === 'window') layBeam(key);
    parts.set(slot, { key, part: { obj: holder, update: part.update }, born: animate && !opt.reducedMotion ? now : -9 });
    if (animate) { const p = holder.getWorldPosition(new THREE.Vector3()); p.y += slot === 'chair' ? 0.8 : 0.35; burst(p, [C.green, C.cyan, 0xffffff], 26, 1.7, 1.5); }
  }
  function setLoadout(next: Loadout, animate = true) {
    for (const s of new Set([...Object.keys(load), ...Object.keys(next)])) { if (AVATAR.includes(s) || load[s] === next[s]) continue; if (next[s]) mount(s, next[s]!, animate); else { const o = parts.get(s); if (o) { o.part.obj.removeFromParent(); disposeTree(o.part.obj); parts.delete(s); } } }
    if (AVATAR.some(s => load[s] !== next[s]) && Object.keys(load).length) { hero.dress(lookOf(next)); if (animate && ['outfit', 'hat', 'back', 'cls', 'rank'].some(s => load[s] !== next[s])) burst(hero.position.clone().setY(1.2), [hero.color, C.gold, 0xffffff], 30, 1.8, 1.5); }
    load = { ...next }; screen.color.set(next.monitor === 'monitor_crt' ? 0x4dffa0 : 0x8fc4ff);
  }
  function setTrophies(kinds: BossKind[]) { disposeTree(trophies); trophies.clear(); kinds.slice(0, 6).forEach((k, i) => { const m = buildBoss(k).obj; m.scale.setScalar(0.17); m.position.set(-0.38 + i * 0.25, 0.24, 0.24); trophies.add(m, cyl(0.075, 0.09, 0.08, mat(C.gold, { metal: 0.8, rough: 0.3 }), -0.38 + i * 0.25, 0.08, 0.24)); }); }

  // ---------- chefe ----------
  let boss: { kind: BossKind; rig: BossRig; hit: number; dying: number; scale: number } | null = null; let bossShown = true; const bossHome = new THREE.Vector3(1.3, 1.85, -0.85);
  const bossLight = new THREE.PointLight(0xffffff, 0, 3.4, 1.8); scene.add(bossLight);
  function setBoss(kind: BossKind | null) { if (boss?.kind === kind && !boss?.dying) return; if (boss) { boss.rig.obj.removeFromParent(); disposeTree(boss.rig.obj); boss = null; bossLight.intensity = 0; } if (!kind) return; const rig = buildBoss(kind); boss = { kind, rig, hit: 0, dying: 0, scale: 0.01 }; bossLight.color.set(rig.color); scene.add(rig.obj); }
  const shots: { m: THREE.Object3D; spin: boolean; from: THREE.Vector3; t: number; dmg: number; crit: boolean; kill: boolean }[] = [];
  function strike(dmg: number, crit: boolean, kill: boolean) { if (!boss) return; const p = boss.rig.obj.position.clone(); boss.hit = 1; burst(p, [boss.rig.color, 0xffffff, crit ? C.gold : hero.color], crit ? 60 : 32, crit ? 3.4 : 2.4); floatText(crit ? `-${dmg}!` : `-${dmg}`, crit ? '#ffc93c' : '#ffffff', p.clone().add(new THREE.Vector3(0.1, 0.75, 0.3)), crit ? 0.46 : 0.34); if (kill) { boss.dying = 0.001; } }
  function attack(dmg: number, crit = false, kill = false) {
    if (!boss) return; if (opt.reducedMotion) { strike(dmg, crit, kill); return; }
    hero.attack(() => { const { obj, spin } = projectile(hero.look.cls, crit); const from = hero.handWorld(new THREE.Vector3()); obj.position.copy(from); scene.add(obj); shots.push({ m: obj, spin, from, t: 0, dmg, crit, kill }); burst(from, [hero.color, 0xffffff], crit ? 34 : 18, 1.8, 1); });
  }

  // ---------- palco dos chefes e troca de cena ----------
  const arena = createArena(scene.environment!); let inArena = false; let cutT = -1, cutFn: (() => void) | null = null; let punch = 0;
  function cut(fn: () => void) { if (opt.reducedMotion || !ready) { fn(); snap = true; return; } if (cutFn) cutFn(); cutFn = fn; if (cutT < 0 || cutT > 0.24) cutT = 0; }

  // ---------- câmera ----------
  let view: ViewName = opt.view ?? 'room', ins: Insets = { left: 0, right: 0, top: 0, bottom: 0 }, W = 1, H = 1; let mx = 0, my = 0, mxT = 0, myT = 0; let pace = 3.6; let yaw = 0, yawTo = 0, tilt = 0, tiltTo = 0, zoom = 1, snap = true, custom: Partial<View> | null = null; let spotOverride: Spot | null = null, idleAt = 22;
  const cur = { to: new THREE.Vector3(), dir: new THREE.Vector3(1, 0.7, 1).normalize(), dist: 24, ox: 0, oy: 0 }; let shake = 0;
  function frameCamera(dt: number) {
    const v = { ...VIEWS[view], ...custom }; const close = view === 'face' || view === 'avatar' || view === 'back'; if (close && !custom) v.to = [v.to[0], view === 'face' ? hero.top - 0.36 : hero.top * 0.53, v.to[2]]; const fw = Math.max(80, W - ins.left - ins.right), fh = Math.max(80, H - ins.top - ins.bottom); const tan = Math.tan(cam.fov * Math.PI / 360); const dist = Math.max((v.h / 2 / tan) * (H / fh), (v.w / 2 / tan) * (H / fw)) / zoom;
    const k = snap || opt.reducedMotion ? 1 : 1 - Math.exp(-pace * dt); mx += (mxT - mx) * (1 - Math.exp(-4 * dt)); my += (myT - my) * (1 - Math.exp(-4 * dt)); cur.to.lerp(new THREE.Vector3(...v.to), k); cur.dir.lerp(new THREE.Vector3(...v.dir).normalize(), k).normalize(); cur.dist += (dist - cur.dist) * k; cur.ox += ((ins.right - ins.left) / 2 - cur.ox) * k; cur.oy += ((ins.bottom - ins.top) / 2 - cur.oy) * k; snap = false;
    yaw += (yawTo - yaw) * (1 - Math.exp(-9 * dt)); tilt += (tiltTo - tilt) * (1 - Math.exp(-9 * dt)); if (!drag) { yawTo *= Math.exp(-0.35 * dt * (view === 'avatar' || view === 'face' ? 0.7 : 1)); tiltTo *= Math.exp(-0.35 * dt); }
    const breathe = opt.reducedMotion ? 0 : Math.sin(now * 0.22) * 0.035; const a = Math.atan2(cur.dir.x, cur.dir.z) + yaw + breathe + mx * 0.09, e = Math.min(1.25, Math.max(0.08, Math.asin(cur.dir.y) + tilt + my * 0.05));
    cam.position.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(cur.dist).add(cur.to); if (shake > 0) { cam.position.x += Math.sin(now * 71) * shake * 0.12; cam.position.y += Math.sin(now * 93) * shake * 0.12; shake = Math.max(0, shake - dt * 2.4); }
    cam.lookAt(cur.to); cam.near = Math.max(0.3, cur.dist - 9); cam.far = cur.dist + 14; cam.setViewOffset(W, H, cur.ox, cur.oy, W, H);
  }
  let drag: { x: number; y: number; moved: boolean } | null = null; const ray = new THREE.Raycaster();
  const pick = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), cam); const list: THREE.Object3D[] = [hero.root, ...[...parts.values()].map(p => p.part.obj)]; if (boss) list.push(boss.rig.obj); let o: THREE.Object3D | null = ray.intersectObjects(list, true)[0]?.object ?? null; while (o) { if (o === hero.root) return 'avatar'; if (boss && o === boss.rig.obj) return 'boss'; if (o.userData.slot) return o.userData.slot as string; o = o.parent; } return null; };
  const onDown = (e: PointerEvent) => { drag = { x: e.clientX, y: e.clientY, moved: false }; canvas.setPointerCapture?.(e.pointerId); };
  let hoverAt = 0; const onMove = (e: PointerEvent) => { if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true; if (drag.moved) { const free = view === 'avatar' || view === 'face'; yawTo = free ? yawTo - dx * 0.008 : Math.max(-0.62, Math.min(0.62, yawTo - dx * 0.005)); tiltTo = Math.max(-0.35, Math.min(0.5, tiltTo + dy * 0.004)); drag.x = e.clientX; drag.y = e.clientY; canvas.style.cursor = 'grabbing'; } } else if (opt.onPick && e.pointerType === 'mouse' && now - hoverAt > 0.08) { hoverAt = now; canvas.style.cursor = pick(e) ? 'pointer' : 'grab'; } };
  const onUp = (e: PointerEvent) => { const d = drag; drag = null; canvas.style.cursor = 'grab'; if (d && !d.moved) { const s = pick(e); if (s) opt.onPick?.(s); } }; const onCancel = () => { drag = null; };
  if (opt.interactive !== false) { canvas.style.touchAction = 'pan-y'; canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove); canvas.addEventListener('pointerup', onUp); canvas.addEventListener('pointercancel', onCancel); }

  // ---------- laço ----------
  let raf = 0, last = 0, alive = true, ready = false, dpr = Math.min(window.devicePixelRatio || 1, opt.maxPixelRatio ?? 1.75), visible = true, frames = 0, spent = 0, level = 0, first = 0, locked = false, warm = false, skyNext = 0;
  const top = dpr; const tune = (n: number) => { level = n; if (ao) ao.enabled = !n; dpr = n < 2 ? top : Math.min(top, n === 2 ? 1.25 : 1); resize(W, H); };
  function resize(w: number, h: number) { if (!w || !h) return; W = w; H = h; cam.aspect = w / h; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); composer.setPixelRatio(dpr); composer.setSize(w, h); grade.uniforms.res.value.set(w * dpr, h * dpr); if (!ready) snap = true; }
  function step(dt: number) {
    now += dt; const t = now;
    for (const p of parts.values()) { p.part.update?.(t, dt); const a = (t - p.born) / 0.42; if (a < 1) { const b = a - 1; p.part.obj.scale.setScalar(Math.max(0.01, 1 + 2.4 * b * b * b + 1.4 * b * b)); } else if (p.part.obj.scale.x !== 1) p.part.obj.scale.setScalar(1); }
    // vida própria: sem nada acontecendo, ele levanta, olha a janela e volta
    if (view === 'room' && !opt.reducedMotion && t > idleAt && !hero.busy) { spotOverride = spotOverride ? null : 'window'; idleAt = t + (spotOverride ? 7 : 34); }
    if (!hero.busy || view !== 'room') hero.go(view === 'room' && spotOverride ? spotOverride : (custom?.spot ?? VIEWS[view].spot));
    hero.update(t, dt); const s = hero.seated; chairG.position.set(-0.62 - 0.46 * s, 0, -0.42 + 0.12 * s); chairG.rotation.y = -Math.PI / 2 + (1 - s) * 0.85;
    if (boss) {
      const o = boss.rig.obj, big = view === 'boss'; const roomy = opt.view === 'crt' && big; boss.rig.update(t); boss.hit = Math.max(0, boss.hit - dt * 2.6); const want = bossShown ? (roomy ? 1.12 : big ? 0.95 : 0.6) : 0.001; boss.scale += (want - boss.scale) * (1 - Math.exp(-5 * dt));
      o.position.set(bossHome.x + Math.sin(t * 0.7) * 0.1 + boss.hit * Math.sin(t * 60) * 0.06, bossHome.y + Math.sin(t * 1.4) * 0.09, bossHome.z - boss.hit * 0.25); const face = Math.atan2(hero.position.x - o.position.x, hero.position.z - o.position.z); o.rotation.set(-boss.hit * 0.35, big ? face * 0.35 + 0.35 : 0.6, Math.sin(t * 0.9) * 0.06);
      let sc = boss.scale * (1 + boss.hit * 0.12); if (boss.dying) { boss.dying += dt; const d = boss.dying; o.rotation.y += d * d * 9; sc *= Math.max(0.001, 1 - (d / 1.25) ** 3); if (Math.floor(d * 9) !== Math.floor((d - dt) * 9)) burst(o.position, [boss.rig.color, C.gold, 0xffffff], 14, 2.6); if (d > 1.25) { burst(o.position, [C.gold, C.green, C.pink, 0xffffff], 110, 4.2, 2.4); shake = 0.5; setBoss(null); hero.cheer(); } }
      if (boss) { o.scale.setScalar(sc); bossLight.position.copy(o.position).add(new THREE.Vector3(0, -0.3, 0.7)); bossLight.intensity = (big ? 1.6 : 1.1) * boss.scale + boss.hit * 8; }
    }
    for (let i = shots.length - 1; i >= 0; i--) { const q = shots[i]; q.t += dt / 0.34; const to = boss?.rig.obj.position ?? bossHome; const a = Math.min(1, q.t); q.m.position.lerpVectors(q.from, to, a); q.m.position.y += Math.sin(a * Math.PI) * 0.35; q.m.lookAt(to); if (q.spin) q.m.rotateX(t * 20); burst(q.m.position, [q.crit ? C.gold : hero.color], 2, 0.4, 0); if (a >= 1) { q.m.removeFromParent(); disposeTree(q.m); shots.splice(i, 1); shake = q.crit ? 0.32 : 0.14; strike(q.dmg, q.crit, q.kill); } }
    for (let i = 0; i < MAX; i++) { const b = bits[i]; if (b.life <= 0) continue; b.life -= dt; b.v.y -= b.g * dt; pPos[i * 3] += b.v.x * dt; pPos[i * 3 + 1] += b.v.y * dt; pPos[i * 3 + 2] += b.v.z * dt; const f = Math.max(0, b.life / b.max) * 1.6; pCol[i * 3] = b.c.r * f; pCol[i * 3 + 1] = b.c.g * f; pCol[i * 3 + 2] = b.c.b * f; if (b.life <= 0) pPos[i * 3 + 1] = -99; } pGeo.attributes.position.needsUpdate = true; pGeo.attributes.color.needsUpdate = true;
    for (let i = floats.length - 1; i >= 0; i--) { const f = floats[i]; f.t += dt; f.s.position.y += dt * 0.75 * Math.max(0.1, 1 - f.t); f.s.material.opacity = f.t < 0.8 ? 1 : Math.max(0, 1 - (f.t - 0.8) / 0.4); if (f.t > 1.2) { f.s.removeFromParent(); f.s.material.map?.dispose(); f.s.material.dispose(); floats.splice(i, 1); } }
    if (t > skyNext && !opt.reducedMotion) { skyT = t; skyNext = t + (weather === 'rain' || weather === 'storm' || weather === 'snow' ? 0.066 : 0.4); sky.redraw(); }
    lights.update(t); for (let i = 0; i < DUST; i++) { const f = i * 12.9898, u = ((t * 0.018 + (i * 0.618) % 1) % 1); dPos[i * 3] = 0.2 + ((i * 0.37) % 1) * 1.5 + Math.sin(t * 0.3 + f) * 0.12; dPos[i * 3 + 1] = 0.1 + u * 2.4; dPos[i * 3 + 2] = -2.2 + ((i * 0.71) % 1) * 2.6 + Math.cos(t * 0.24 + f) * 0.12; } dGeo.attributes.position.needsUpdate = true;
    if (cutT >= 0) { const was = cutT; cutT += dt; if (was < 0.24 && cutT >= 0.24) { const f = cutFn; cutFn = null; snap = true; f?.(); } grade.uniforms.px.value = cutT < 0.24 ? cutT / 0.24 : Math.max(0, 1 - (cutT - 0.24) / 0.42); if (cutT > 0.66) cutT = -1; }
    punch = Math.max(0, punch - dt * 3); grade.uniforms.hit.value = Math.max(punch, shake * 1.6); grade.uniforms.t.value = t % 10;
    if (inArena) arena.step(t, dt, W, H, ins, mx, my); else frameCamera(dt);
  }
  function loop(ms: number) {
    if (!alive) return; raf = requestAnimationFrame(loop); if (document.hidden || !visible) { last = ms; return; } const raw = (ms - last) / 1000; last = ms; const dt = Math.min(0.05, Math.max(0.001, raw)); step(dt); composer.render(dt);
    // Máquina apertada: tira a oclusão, depois resolução. Se nada disso ajudar, o teto é do navegador (economia de bateria trava em 30) e a qualidade volta.
    if (raw < 0.2 && !locked) { frames++; spent += raw; if (frames >= 50) { const avg = spent / frames; frames = spent = 0; if (avg > 0.024) { if (!level && !warm) { warm = true; } else if (!level) { first = avg; tune(1); } else if (level < 3) tune(level + 1); else { locked = true; if (avg > first * 0.85) tune(0); } } } }
    if (!ready) { ready = true; opt.onReady?.(); }
  }
  setSky(phase, weather); setLoadout(opt.loadout, false); resize(canvas.clientWidth, canvas.clientHeight); hero.go(VIEWS[view].spot, true);
  // compila os shaders antes do primeiro quadro: sem isso a primeira visita engasga
  // Quem chega durante a compilação espera na fila: descartar material no meio dela derruba o three.
  const queue: (() => void)[] = []; let compiled = false; const safe = <A extends unknown[]>(f: (...a: A) => void) => (...a: A) => { if (compiled) f(...a); else queue.push(() => f(...a)); };
  step(0.016); renderer.compileAsync(scene, cam).catch(() => {}).then(() => { if (alive) { compiled = true; queue.splice(0).forEach(f => f()); last = performance.now(); raf = requestAnimationFrame(loop); } });

  return {
    setLoadout: safe(setLoadout), setSky, setTrophies: safe(setTrophies), setBoss: safe(setBoss), attack: safe(attack), resize, cut,
    /** linhas no tubo do CRT; null volta ao código rolando */
    setTerminal: (l: string[] | null) => { terminal.lines = l; terminal.v++; },
    /** troca para o palco escuro onde o chefe aparece sozinho */
    setArena: (k: BossKind | null, name = '') => { inArena = !!k; base.scene = k ? arena.scene : scene; base.camera = k ? arena.cam : cam; if (ao) { ao.scene = base.scene; ao.camera = base.camera; } bloom.strength = k ? 0.55 : 0.42; if (k) arena.show(k, name); },
    /** -1 a 1: a câmera acompanha o ponteiro */
    look: (x: number, y: number) => { mxT = opt.reducedMotion ? 0 : x; myT = opt.reducedMotion ? 0 : y; },
    setPace: (v: number) => { pace = v; },
    emote: () => hero.emote(),
    showBoss: (v: boolean) => { bossShown = v; },
    cheer: () => { if (!opt.reducedMotion) hero.cheer(); burst(hero.position.clone().setY(hero.top), [C.gold, C.green, C.cyan], 46, 2.4); },
    reward: (text: string) => floatText(text, '#ffc93c', hero.position.clone().setY(hero.top + 0.3), 0.36),
    setView: (v: ViewName, instant = false) => { if (v !== view) { view = v; hero.turned = v === 'back'; hero.calm = v === 'face'; if (instant) { snap = true; hero.go(VIEWS[v].spot, true); } yawTo = tiltTo = 0; spotOverride = null; idleAt = now + 22; } },
    /** a landing conduz a câmera pela rolagem */
    setCamera: (v: Partial<View> | null, z = 1) => { custom = v; zoom = z; },
    setInsets: (i: Insets) => { ins = i; if (!ready) snap = true; },
    setVisible: (v: boolean) => { visible = v; },
    dispose: () => { alive = false; cancelAnimationFrame(raf); canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerup', onUp); canvas.removeEventListener('pointercancel', onCancel); disposeTree(scene); scene.environment?.dispose(); sky.tex.dispose(); arena.dispose(); base.dispose(); composer.dispose(); target.dispose(); renderer.dispose(); },
  };
}
export type Room = ReturnType<typeof createRoom>;
