// Bancada de desenvolvimento: vários heróis lado a lado num estúdio neutro.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Character, type Look } from '../lib/room/character';
import { BODY, type Body } from '../lib/core/hero';
type Row = { b?: Partial<Body>; cls?: string; rank?: number; outfit?: string; hat?: string; face?: string; back?: string; yaw?: number; act?: 'cheer' | 'attack' | 'emote'; at?: number };
(window as any).bench = (rows: Row[], cols: number, w: number, h: number, zoom: 'full' | 'head') => {
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(cols * w, Math.ceil(rows.length / cols) * h); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.setScissorTest(true); r.autoClear = false; document.body.style.margin = '0'; document.body.append(r.domElement);
  const env = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.03).texture;
  rows.forEach((q, i) => {
    const s = new THREE.Scene(); s.background = new THREE.Color(0x1b2040); s.environment = env; s.environmentIntensity = 0.3; const k = new THREE.DirectionalLight(0xffe2bd, 2.7); k.position.set(2.4, 4, 3.4); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); k.shadow.camera.left = k.shadow.camera.bottom = -1.6; k.shadow.camera.right = 1.6; k.shadow.camera.top = 2.4; k.shadow.normalBias = 0.02; k.shadow.radius = 5; const rim = new THREE.DirectionalLight(0x6f8dff, 3); rim.position.set(-3, 2.5, -3); s.add(k, rim, new THREE.HemisphereLight(0x9fb0ff, 0x2a1d30, 0.7)); const f = new THREE.Mesh(new THREE.CircleGeometry(3, 48), new THREE.MeshStandardMaterial({ color: 0x2a3160, roughness: 0.9 })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; s.add(f);
    const L: Look = { body: { ...BODY, ...q.b }, cls: q.cls ?? 'frontend', rank: q.rank ?? 1, outfit: q.outfit ?? `set_${q.cls ?? 'frontend'}`, hat: q.hat, face: q.face, back: q.back }; const c = new Character(L); c.go('show', true); c.root.position.set(0, 0, 0); let t = 1.0; for (let j = 0; j < 60; j++) c.update(t += 0.02, 0.02); if (q.act) { q.act === 'attack' ? c.attack(() => {}) : q.act === 'cheer' ? c.cheer() : c.emote(); for (let j = 0; j < (q.at ?? 0.3) / 0.016; j++) c.update(t += 0.016, 0.016); } c.root.position.set(0, 0, 0); c.root.rotation.y = q.yaw ?? 0.35; s.add(c.root);
    const cam = new THREE.PerspectiveCamera(22, w / h, 0.1, 40); if (zoom === 'head') { const y = c.top - 0.36; cam.position.set(0, y + 0.12, 3.1); cam.lookAt(0, y, 0); } else { cam.position.set(0, 1.5, 6.6); cam.lookAt(0, 0.98, 0); }
    const x = (i % cols) * w, y = (Math.ceil(rows.length / cols) - 1 - Math.floor(i / cols)) * h; r.setViewport(x, y, w, h); r.setScissor(x, y, w, h); r.clear(); r.render(s, cam);
  });
};
