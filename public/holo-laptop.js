/**
 * holo-laptop.js — wireframe/holographic laptop built from line geometry.
 * Framework-agnostic: returns a THREE.Group plus an update(elapsed) tick.
 *
 *   import { createHoloLaptop, PALETTES } from './holo-laptop.js';
 *   const laptop = createHoloLaptop({ palette: 'cyan' });
 *   scene.add(laptop.group);
 *   // per frame:
 *   laptop.update(clock.getElapsedTime());
 *
 * Units: meters, y-up, hinge-centered on the origin. ~1.4k line vertices.
 */
import * as THREE from 'three';

export const PALETTES = {
  cyan:   { edge: 0x36f2ff, ui: 0x8ff8ff, accent: 0x00d1ff },
  blue:   { edge: 0x5b8cff, ui: 0xa9c6ff, accent: 0x2f6bff },
  violet: { edge: 0xb072ff, ui: 0xdcb8ff, accent: 0x8a3cff },
};

const W = 0.31;          // chassis width
const D = 0.215;         // chassis depth
const H = 0.011;         // chassis thickness
const SCREEN_H = 0.205;  // lid length
const LID_ANGLE = 1.79;  // ~102° open

function lineMat(color, opacity, name) {
  const m = new THREE.LineBasicMaterial({
    color, transparent: true, opacity,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  m.name = name;
  return m;
}

function fromSegments(segs, mat, name) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3));
  const l = new THREE.LineSegments(g, mat);
  l.name = name;
  return l;
}

/** axis-aligned rectangle in the local XZ plane at height y */
function rectXZ(out, x0, x1, z0, z1, y) {
  const p = [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
  for (let i = 0; i < 4; i++) {
    const a = p[i], b = p[(i + 1) % 4];
    out.push(a[0], a[1], a[2], b[0], b[1], b[2]);
  }
}

export function createHoloLaptop({ palette = 'cyan', colors } = {}) {
  const C = colors || PALETTES[palette] || PALETTES.cyan;

  const group = new THREE.Group();
  group.name = 'HolographicLaptop';

  const matEdge = lineMat(C.edge, 0.95, 'holo-edge');
  const matUI = lineMat(C.ui, 0.72, 'holo-ui');
  const matDetail = lineMat(C.accent, 0.5, 'holo-detail');
  const matScan = lineMat(C.ui, 0.9, 'holo-scan');

  /* ---- chassis ------------------------------------------------------ */
  const chassis = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(W, H, D)), matEdge);
  chassis.name = 'chassis';
  chassis.position.set(0, H / 2, D / 2);
  group.add(chassis);

  // front lip notch + side vents
  const detail = [];
  rectXZ(detail, -0.05, 0.05, D - 0.004, D - 0.001, H + 0.0004);
  for (let i = 0; i < 5; i++) {
    const z = 0.03 + i * 0.012;
    detail.push(-W / 2 + 0.004, H * 0.5, z, -W / 2 + 0.004, H * 0.5, z + 0.006);
    detail.push(W / 2 - 0.004, H * 0.5, z, W / 2 - 0.004, H * 0.5, z + 0.006);
  }
  group.add(fromSegments(detail, matDetail, 'chassis-detail'));

  /* ---- keyboard + trackpad (grid, not individual keys) -------------- */
  const deck = [];
  const kx0 = -0.128, kx1 = 0.128, kz0 = 0.022, kz1 = 0.118, ky = H + 0.0006;
  rectXZ(deck, kx0, kx1, kz0, kz1, ky);
  for (let r = 1; r < 6; r++) {
    const z = kz0 + (kz1 - kz0) * (r / 6);
    deck.push(kx0, ky, z, kx1, ky, z);
  }
  for (let c = 1; c < 14; c++) {
    const x = kx0 + (kx1 - kx0) * (c / 14);
    deck.push(x, ky, kz0, x, ky, kz1);
  }
  rectXZ(deck, -0.055, 0.055, 0.135, 0.20, ky); // trackpad
  group.add(fromSegments(deck, matUI, 'keyboard'));

  /* ---- lid ---------------------------------------------------------- */
  const lid = new THREE.Group();
  lid.name = 'lid';
  lid.position.set(0, H, 0);
  lid.rotation.x = LID_ANGLE;
  group.add(lid);

  const panel = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(W, 0.006, SCREEN_H)), matEdge);
  panel.name = 'lid-panel';
  panel.position.set(0, 0.003, -SCREEN_H / 2);
  lid.add(panel);

  const face = 0.0065; // screen surface, offset off the panel face
  const bezel = [];
  rectXZ(bezel, -0.139, 0.139, -0.014, -SCREEN_H + 0.012, face);
  bezel.push(-0.004, face, -0.008, 0.004, face, -0.008); // camera notch tick
  lid.add(fromSegments(bezel, matEdge, 'screen-bezel'));

  /* ---- scan line ----------------------------------------------------- */
  const scan = fromSegments(
    [-0.132, face + 0.0004, 0, 0.132, face + 0.0004, 0], matScan, 'scan-line');
  lid.add(scan);

  // center the whole rig on its own bounds so consumers can position it freely
  group.position.set(0, -0.06, -D / 2);
  const pivot = new THREE.Group();
  pivot.name = 'HoloLaptopPivot';
  pivot.add(group);

  const materials = [matEdge, matUI, matDetail, matScan];
  const baseOpacity = materials.map((m) => m.opacity);

  // cantos da tela (TL, TR, BR, BL) em espaço local da tampa
  const SX = 0.132, ZB = -0.022, ZT = -0.198;
  const quadLocal = [
    new THREE.Vector3(-SX, face, ZT), new THREE.Vector3(SX, face, ZT),
    new THREE.Vector3(SX, face, ZB), new THREE.Vector3(-SX, face, ZB),
  ];

  return {
    group: pivot,
    /** cantos da tela em coordenadas de mundo: [topo-esq, topo-dir, base-dir, base-esq] */
    screenQuad(){
      pivot.updateMatrixWorld(true);
      return quadLocal.map(v => v.clone().applyMatrix4(lid.matrixWorld));
    },
    inner: group,
    materials,
    /** `idle` (0…1) amortece respiração/bob — em 0 o modelo fica estático,
     *  útil quando algo precisa ficar alinhado à tela com precisão.
     *  O pulso do holograma e a scan line continuam sempre. */
    update(t, idle = 1) {
      // idle float: breathing rotation + gentle bob
      group.rotation.y = Math.sin(t * 0.35) * 0.075 * idle;
      group.rotation.x = Math.sin(t * 0.27 + 1.1) * 0.035 * idle;
      group.position.y = -0.06 + Math.sin(t * 0.6) * 0.006 * idle;
      // pulsing hologram + scan sweep
      const pulse = 0.86 + Math.sin(t * 1.9) * 0.14;
      materials.forEach((m, i) => { m.opacity = baseOpacity[i] * pulse; });
      const p = (t * 0.22) % 1;
      scan.position.z = -0.02 - p * 0.18;
      matScan.opacity = 0.85 * Math.sin(p * Math.PI);
    },
    setPalette(next) {
      const c = typeof next === 'string' ? PALETTES[next] : next;
      if (!c) return;
      matEdge.color.setHex(c.edge);
      matUI.color.setHex(c.ui);
      matScan.color.setHex(c.ui);
      matDetail.color.setHex(c.accent);
    },
    dispose() {
      pivot.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      materials.forEach((m) => m.dispose());
    },
  };
}
