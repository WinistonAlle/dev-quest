// Palco escuro: um chefe por vez, com o nome em letras gigantes atrás e o chão espelhado.
import * as THREE from 'three';
import { canvasTex, disposeTree, group, mesh } from './kit';
import { buildBoss, type BossKind, type BossRig } from './bosses';

export function createArena(env: THREE.Texture) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x05060c); scene.environment = env; scene.environmentIntensity = 0.16; scene.fog = new THREE.Fog(0x05060c, 9, 19);
  const cam = new THREE.PerspectiveCamera(26, 1, 0.5, 40); const tint = new THREE.Color(0xff4fd8), want = tint.clone();
  const key = new THREE.SpotLight(0xffffff, 90, 14, 0.5, 0.75, 1.7); key.position.set(1.6, 6, 4.4); key.target.position.set(0, 1.4, 0); const back = new THREE.PointLight(0xffffff, 26, 9, 1.6); back.position.set(-1.8, 2.6, -2); const fill = new THREE.PointLight(0xffffff, 9, 9, 1.6); fill.position.set(2.4, 0.5, 2.4); scene.add(key, key.target, back, fill, new THREE.AmbientLight(0x8088c0, 0.35));
  // chão: vidro escuro sobre uma cópia espelhada, com grade na cor do chefe
  const gridT = canvasTex(1024, 1024, (g, w) => { g.clearRect(0, 0, w, w); g.strokeStyle = '#fff'; for (let i = 0; i <= 32; i++) { g.globalAlpha = i % 4 ? 0.16 : 0.5; g.lineWidth = i % 4 ? 1 : 2; const p = i * w / 32; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, w); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); } g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; const q = g.createRadialGradient(w / 2, w / 2, w * 0.04, w / 2, w / 2, w * 0.46); q.addColorStop(0, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, w); g.globalCompositeOperation = 'source-over'; }).tex;
  const glass = mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ color: 0x05060c, transparent: true, opacity: 0.8, fog: false }), 0, 0, 0, false); glass.rotation.x = -Math.PI / 2; glass.renderOrder = 1;
  const gridM = new THREE.MeshBasicMaterial({ map: gridT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }); const grid = mesh(new THREE.PlaneGeometry(17, 17), gridM, 0, 0.005, 0, false); grid.rotation.x = -Math.PI / 2; grid.renderOrder = 2; scene.add(glass, grid);
  // nome gigante
  let words: string[] = []; const nameT = canvasTex(2048, 1024, (g, w, h) => { g.clearRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; const long = Math.max(1, ...words.map(x => x.length)); const fs = Math.min(400, Math.floor(w * 0.96 / long / 8) * 8); g.font = `${fs}px "Press Start 2P", monospace`; words.forEach((x, i) => g.fillText(x, w / 2, h / 2 + (i - (words.length - 1) / 2) * fs * 1.18)); });
  const nameM = new THREE.MeshBasicMaterial({ map: nameT.tex, transparent: true, toneMapped: false, fog: false, depthWrite: false }); const name = mesh(new THREE.PlaneGeometry(8.4, 4.2), nameM, 0, 2.05, -2.6, false), nameR = mesh(new THREE.PlaneGeometry(8.4, 4.2), nameM, 0, -2.05, -2.6, false); nameR.scale.y = -1; (nameM as THREE.Material).side = THREE.DoubleSide; scene.add(name, nameR);
  const N = 120, pos = new Float32Array(N * 3), geo = new THREE.BufferGeometry(); for (let i = 0; i < N; i++) pos.set([(Math.random() - 0.5) * 11, Math.random() * 5, (Math.random() - 0.5) * 7], i * 3); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const embM = new THREE.PointsMaterial({ size: 0.045, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }); const embers = new THREE.Points(geo, embM); embers.frustumCulled = false; scene.add(embers);
  let rig: BossRig | null = null, twin: BossRig | null = null, born = -9, now = 0, spin = 0; const hold = group(), under = group(); under.scale.y = -1; scene.add(hold, under);
  return {
    scene, cam,
    show(k: BossKind, title: string) { for (const r of [rig, twin]) if (r) { r.obj.removeFromParent(); disposeTree(r.obj); } rig = buildBoss(k); twin = buildBoss(k); hold.add(rig.obj); under.add(twin.obj); want.set(rig.color); words = title.toUpperCase().replace(/,/g, '').split(' ').reduce<string[]>((a, w) => { const l = a[a.length - 1]; if (l && (l + ' ' + w).length <= 8) a[a.length - 1] = l + ' ' + w; else a.push(w); return a; }, []); nameT.redraw(); born = now; spin = -1.5; },
    step(t: number, dt: number, W: number, H: number, ins: { left: number; right: number; top: number; bottom: number }, mx: number, my: number) {
      now = t; tint.lerp(want, 1 - Math.exp(-6 * dt)); back.color.copy(tint); fill.color.copy(tint); gridM.color.copy(tint).multiplyScalar(0.55); nameM.color.copy(tint).multiplyScalar(0.62); embM.color.copy(tint);
      const a = Math.min(1, (t - born) / 0.7), e = 1 - (1 - a) ** 4; spin += (0 - spin) * (1 - Math.exp(-4 * dt)); const y = 1.72 + Math.sin(t * 1.3) * 0.1 + (1 - e) * 2.4;
      for (const [g, r] of [[hold, rig], [under, twin]] as const) if (r) { r.update(t); r.obj.position.y = y; r.obj.rotation.set(Math.sin(t * 0.8) * 0.05, 0.16 + Math.sin(t * 0.5) * 0.26 + spin * 2 + mx * 0.35, Math.sin(t * 0.9) * 0.05); r.obj.scale.setScalar(1.62 * (0.4 + 0.6 * e)); g.position.y = 0; }
      name.position.x = nameR.position.x = -mx * 0.25; for (let i = 0; i < N; i++) { pos[i * 3 + 1] += dt * (0.12 + (i % 7) * 0.05); if (pos[i * 3 + 1] > 5) pos[i * 3 + 1] = 0; } geo.attributes.position.needsUpdate = true;
      const fw = Math.max(80, W - ins.left - ins.right), fh = Math.max(80, H - ins.top - ins.bottom), tan = Math.tan(cam.fov * Math.PI / 360); const d = Math.max(2.35 / tan * (H / fh), 3.4 / tan * (H / fw)); cam.aspect = W / H; cam.position.set(Math.sin(mx * 0.12) * d, 1.5 + my * 0.4, d); cam.lookAt(0, 1.72, 0); cam.far = d + 16; (scene.fog as THREE.Fog).near = d + 1; (scene.fog as THREE.Fog).far = d + 13; cam.setViewOffset(W, H, (ins.right - ins.left) / 2, (ins.bottom - ins.top) / 2, W, H);
    },
    dispose() { disposeTree(scene); },
  };
}
