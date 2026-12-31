// Fotografa cada item e cada opção do criador com fundo transparente (tools/build-thumbs.mjs).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ITEMS as MODELS, WINDOWS } from '../lib/room/items';
import { Character } from '../lib/room/character';
import { backGear, buildHead, faceGear, headgear } from '../lib/room/look';
import { buildBoss, type BossKind } from '../lib/room/bosses';
import { ITEMS, BOSSES } from '../lib/core/catalog';
import { BEARDS, BODY, BROWS, CLASS_KEYS, EYES, HAIRS, HEADS, MARKS, MOUTHS, RACES, type Body } from '../lib/core/hero';
import { canvasTex, group } from '../lib/room/kit';
const N = 320, r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(N, N); r.setPixelRatio(1); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.25; r.setClearColor(0, 0); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
const env = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.03).texture;
const sky = canvasTex(320, 200, (g, w, h) => { const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, '#141a45'); v.addColorStop(1, '#6a5cd0'); g.fillStyle = v; g.fillRect(0, 0, w, h); g.fillStyle = '#ffe9a8'; g.beginPath(); g.arc(w * 0.55, h * 0.36, 17, 0, 7); g.fill(); for (let i = 0; i < 12; i++) { g.fillStyle = '#10163a'; g.fillRect(i * 28, h - 30 - (i * 37) % 50, 24, 90); } }).tex;
const hero = (cls: string, outfit: string, hat?: string, body: Partial<Body> = {}, rank = 1, keepWeapon = false) => { const c = new Character({ body: { ...BODY, ...body }, cls, rank, outfit, hat }); if (keepWeapon) c.go('show', true); else { c.go('window', true); } for (let i = 0; i < 60; i++) c.update(1 + i / 60, 0.03); c.root.position.set(0, 0, 0); c.root.rotation.y = 0; return c.root; };
function item(key: string, slot: string): [THREE.Object3D, number] {
  if (WINDOWS[key]) return [WINDOWS[key](sky).obj, 0.35]; if (MODELS[key]) { const p = MODELS[key](); p.update?.(1.2, 0.016); return [p.obj, key.startsWith('wall') ? 0.3 : 0.65]; }
  if (slot === 'hat') return [headgear(key)!, 0.5]; if (slot === 'face') return [faceGear(key)!, 0.45]; if (slot === 'back') return [backGear(key)!.obj, 2.7]; return [hero('security', key), 0.4];
}
/** `frame`: [x, y, altura] recorta um pedaço em vez de enquadrar tudo */
/** peças espalhadas pelo cômodo: a miniatura mostra só o pedaço mais bonito */
const CROP: Record<string, [number, number, number, number]> = { env_vines: [2.55, 2.75, 2.1, -2.4], periph_stick: [0.76, 0.24, 0.62, 0.1], env_galaxy: [2.2, 2.85, 1.5, -1.9], tv_projector: [0, 1.4, 2.5, 0.2] };
const FULL: [number, number, number] = [0, 0.98, 2.06];
function shot(o: THREE.Object3D, yaw: number, rim: number, frame?: [x: number, y: number, h: number, z?: number]) {
  const s = new THREE.Scene(); s.environment = env; s.environmentIntensity = 0.4; const k = new THREE.DirectionalLight(0xfff0da, 2.6); k.position.set(2, 4, 4); k.castShadow = true; k.shadow.mapSize.set(1024, 1024); k.shadow.normalBias = 0.02; for (const d of ['left', 'bottom'] as const) k.shadow.camera[d] = -2; for (const d of ['right', 'top'] as const) k.shadow.camera[d] = 2; const b = new THREE.DirectionalLight(rim, 2.4); b.position.set(-4, 2, -3); s.add(k, b, new THREE.HemisphereLight(0xaab4ff, 0x201a38, 0.9), o); o.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(o), c = frame ? new THREE.Vector3(frame[0], frame[1], frame[3] ?? 0) : bb.getCenter(new THREE.Vector3()), dir = new THREE.Vector3(Math.sin(yaw), frame ? 0.06 : 0.42, Math.cos(yaw)).normalize(); const cam = new THREE.PerspectiveCamera(20, 1, 0.05, 80); cam.position.copy(c).addScaledVector(dir, frame ? 6 : 30); cam.lookAt(c); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  if (frame) cam.fov = 2 * Math.atan(frame[2] / 2 / 6) * 180 / Math.PI; else { let m = 0; for (let i = 0; i < 8; i++) { const v = new THREE.Vector3(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).project(cam); m = Math.max(m, Math.abs(v.x), Math.abs(v.y)); } cam.fov = 2 * Math.atan(Math.tan(10 * Math.PI / 180) * m * 1.04) * 180 / Math.PI; } cam.updateProjectionMatrix(); r.render(s, cam); return r.domElement.toDataURL('image/webp', 0.84);
}
(window as unknown as { shoot: () => Record<string, string> }).shoot = () => {
  const out: Record<string, string> = {}; for (const i of ITEMS) { const [o, y] = item(i.key, i.slot); out[i.key] = shot(o, y, 0x7f7dff, i.slot === 'outfit' ? FULL : CROP[i.key]); }
  for (const b of BOSSES) { const g = buildBoss(b.kind as BossKind); g.update(0.9); out['boss_' + b.kind] = shot(g.obj, 0.3, g.color); }
  for (const c of CLASS_KEYS) out['class_' + c] = shot(hero(c, 'set_' + c, 'hat_' + c, { hair: c === 'data' ? 'long' : 'messy' }, 1, true), 0.4, 0x7f7dff, [-0.04, 1.08, 2.36]);
  const head = (b: Partial<Body>) => group(buildHead({ ...BODY, ...b }).obj); const put = (kind: string, list: readonly { key: string }[], b: (k: string) => Partial<Body>, yaw: number, f: [number, number, number]) => { for (const x of list) out[`${kind}_${x.key}`] = shot(head(b(x.key)), yaw, 0x7f7dff, f); };
  put('hair', HAIRS, k => ({ hair: k }), 0.55, [0, 0.02, 0.98]); put('race', RACES, k => ({ race: k, hair: k === 'robot' || k === 'orc' ? 'bald' : 'messy', skin: k === 'orc' ? 'f1' : k === 'robot' ? 'f6' : 's3' }), 0.4, [0, 0.07, 0.95]); put('head', HEADS, k => ({ head: k, hair: 'buzz' }), 0, [0, 0, 0.72]);
  put('eyes', EYES, k => ({ eyes: k, hair: 'bald' }), 0, [0, 0.02, 0.36]); put('brows', BROWS, k => ({ brows: k, hair: 'buzz' }), 0, [0, 0.06, 0.36]); put('mouth', MOUTHS, k => ({ mouth: k, hair: 'bald' }), 0, [0, -0.08, 0.3]); put('beard', BEARDS, k => ({ beard: k, hair: 'buzz' }), 0.4, [0, -0.09, 0.86]); put('mark', MARKS, k => ({ mark: k, hair: 'buzz' }), k0, [0, 0, 0.62]); return out;
};
const k0 = 0.15;
