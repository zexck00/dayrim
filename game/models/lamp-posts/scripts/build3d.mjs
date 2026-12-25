// Builds the 10 Dayrim lamp posts as GLB files for Three.js.
// Usage (needs npm package "three" 0.170): node build3d.mjs <out dir>
// Units are metres, y is up, the post stands on y = 0.
// Each lamp has empty nodes named flame_socket (or flame_socket_L / _R) at the base of the flame,
// with extras.flameHeight = suggested flame height in metres.
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import fs from 'fs';

globalThis.FileReader = class {
  readAsArrayBuffer(b) { b.arrayBuffer().then(r => { this.result = r; this.onloadend && this.onloadend(); }); }
  readAsDataURL(b) { b.arrayBuffer().then(r => { this.result = 'data:application/octet-stream;base64,' + Buffer.from(r).toString('base64'); this.onloadend && this.onloadend(); }); }
};

const OUT = process.argv[2] || 'out';
fs.mkdirSync(OUT, { recursive: true });
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const TAU = Math.PI * 2;

// ---------------------------------------------------------------- materials
function M(name, color, o = {}) {
  const m = new THREE.MeshStandardMaterial({
    name, color, metalness: o.metal ?? 0, roughness: o.rough ?? 0.6,
    emissive: o.emissive ?? 0x000000, emissiveIntensity: o.ei ?? 1,
    transparent: !!o.opacity, opacity: o.opacity ?? 1,
    side: o.double ? THREE.DoubleSide : THREE.FrontSide,
  });
  if (o.opacity) m.depthWrite = false;
  return m;
}
const GLASS = (tint = 0xfff1d0) => M('glass', tint, { opacity: 0.28, rough: 0.05, double: true });

// ---------------------------------------------------------------- lamp builder
class Lamp {
  constructor(id, name, post, lamp) {
    this.id = id; this.name = name; this.post = post; this.lamp = lamp;
    this.parts = new Map(); this.sockets = [];
  }
  add(mat, geo, matrix) {
    geo = geo.index ? geo : geo; // keep
    if (geo.attributes.uv) geo.deleteAttribute('uv');
    if (geo.attributes.uv1) geo.deleteAttribute('uv1');
    if (!geo.index) {
      const n = geo.attributes.position.count, idx = []; for (let i = 0; i < n; i++) idx.push(i); geo.setIndex(idx);
    }
    if (matrix) geo.applyMatrix4(matrix);
    if (!geo.attributes.normal) geo.computeVertexNormals();
    if (!this.parts.has(mat)) this.parts.set(mat, []);
    this.parts.get(mat).push(geo);
    return geo;
  }
  socket(name, p, h) { this.sockets.push({ name, p, h }); }
  object() {
    const root = new THREE.Group(); root.name = 'LampPost_' + this.id;
    root.userData = { name: this.name, post: this.post, lamp: this.lamp };
    for (const [mat, geos] of this.parts) {
      const g = mergeGeometries(geos, false); g.computeBoundingBox();
      const mesh = new THREE.Mesh(g, mat); mesh.name = this.id + '_' + mat.name; root.add(mesh);
    }
    for (const s of this.sockets) {
      const o = new THREE.Object3D(); o.name = s.name; o.position.copy(s.p); o.userData = { flameHeight: s.h }; root.add(o);
    }
    return root;
  }
}

// helpers -----------------------------------------------------------------
const T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
const R = (x, y, z) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(x, y, z));
const S = (x, y, z) => new THREE.Matrix4().makeScale(x, y, z);
const mul = (...ms) => ms.reduce((a, b) => a.multiply(b), new THREE.Matrix4());

// lathe from [r, y] pairs (bottom to top)
function lathe(prof, seg = 24, phase = 0) {
  // a profile drawn from the top down would face inwards, so turn it round
  const up = prof.reduce((s, [r, y], i) => i ? s + (y - prof[i - 1][1]) * (r * r + r * prof[i - 1][0] + prof[i - 1][0] ** 2) : 0, 0); if (up < 0) prof = [...prof].reverse();
  const g = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.0001), y)), seg, phase);
  return g;
}
function cyl(r0, r1, y0, y1, seg = 16) { return lathe([[0, y0], [r0, y0], [r1, y1], [0, y1]], seg); }
function sphere(r, ws = 20, hs = 14) { return new THREE.SphereGeometry(r, ws, hs); }
function box(x, y, z) { return new THREE.BoxGeometry(x, y, z); }
function torus(R0, r, rs = 8, ts = 24, arc = TAU) { return new THREE.TorusGeometry(R0, r, rs, ts, arc); }

// sweep a cross-section along a curve through pts.
// opts: r (number or fn(t)), rx/ry fns for elliptic section, shape(a,t) multiplier, twist (radians over length),
// side: fixed Vector3 to orient the section (major axis = rx along side), n: samples, rs: radial segments, caps
function sweep(pts, opts = {}) {
  const curve = pts.length === 2 ? new THREE.LineCurve3(pts[0], pts[1]) : new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const n = opts.n ?? Math.max(8, Math.ceil(curve.getLength() * 40));
  const rs = opts.rs ?? 12;
  const rf = typeof opts.r === 'function' ? opts.r : () => (opts.r ?? 0.05);
  const rx = opts.rx ?? rf, ry = opts.ry ?? rf;
  const shape = opts.shape ?? (() => 1);
  const twist = opts.twist ?? 0;
  const pos = [], idx = [];
  // parallel transport frames
  let prevT = null, N = null;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const p = curve.getPointAt(t), tg = curve.getTangentAt(t).normalize();
    if (opts.side) {
      N = opts.side.clone().sub(tg.clone().multiplyScalar(opts.side.dot(tg))).normalize();
    } else if (!N) {
      const ref = Math.abs(tg.z) < 0.9 ? V(0, 0, 1) : V(1, 0, 0);
      N = new THREE.Vector3().crossVectors(ref, tg).normalize();
    } else {
      const ax = new THREE.Vector3().crossVectors(prevT, tg);
      if (ax.length() > 1e-6) { const ang = Math.acos(THREE.MathUtils.clamp(prevT.dot(tg), -1, 1)); N.applyAxisAngle(ax.normalize(), ang); }
    }
    const B = new THREE.Vector3().crossVectors(tg, N).normalize();
    prevT = tg.clone();
    for (let j = 0; j < rs; j++) {
      const a = j / rs * TAU + twist * t;
      const k = shape(j / rs * TAU, t);
      const q = p.clone().addScaledVector(N, Math.cos(a) * rx(t) * k).addScaledVector(B, Math.sin(a) * ry(t) * k);
      pos.push(q.x, q.y, q.z);
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < rs; j++) {
    const a = i * rs + j, b = i * rs + (j + 1) % rs, c = (i + 1) * rs + j, d = (i + 1) * rs + (j + 1) % rs;
    idx.push(a, b, c, b, d, c);
  }
  if (opts.caps !== false) {
    for (const [ring, flip] of [[0, true], [n, false]]) {
      const p = curve.getPointAt(ring / n); const ci = pos.length / 3; pos.push(p.x, p.y, p.z);
      for (let j = 0; j < rs; j++) {
        const a = ring * rs + j, b = ring * rs + (j + 1) % rs;
        flip ? idx.push(ci, b, a) : idx.push(ci, a, b);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
const taper = (a, b, e = 1) => t => a + (b - a) * Math.pow(t, e);
// small seeded random
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// chain of links between two points (vertical)
function chain(L, mat, x, y0, y1, z = 0, r = 0.022) {
  const n = Math.max(2, Math.round((y0 - y1) / (r * 2.6)));
  for (let i = 0; i < n; i++) {
    const y = y0 - (i + 0.5) * (y0 - y1) / n;
    L.add(mat, torus(r, r * 0.28, 6, 12), mul(T(x, y, z), R(0, i % 2 ? Math.PI / 2 : 0, 0), S(0.75, 1.2, 1)));
  }
}
// thin ribs along the edges of an n-sided lathe frustum (r measured to corners)
function ribs(L, mat, n, r0, y0, r1, y1, cx = 0, cz = 0, rr = 0.012, phase = 0) {
  for (let i = 0; i < n; i++) {
    const a = phase + i / n * TAU, s = Math.sin(a), c = Math.cos(a);
    L.add(mat, sweep([V(cx + r0 * s, y0, cz + r0 * c), V(cx + r1 * s, y1, cz + r1 * c)], { r: rr, rs: 6, n: 2 }));
  }
}
// leaf: a flat pointed ribbon from p along dir
function leaf(L, mat, p, dir, len, wid, up = V(0, 1, 0)) {
  dir = dir.clone().normalize();
  const side = new THREE.Vector3().crossVectors(dir, up).normalize();
  if (side.length() < 0.1) side.set(1, 0, 0);
  const mid = p.clone().addScaledVector(dir, len * 0.5).addScaledVector(up, len * 0.12);
  const tip = p.clone().addScaledVector(dir, len).addScaledVector(up, -len * 0.05);
  L.add(mat, sweep([p, mid, tip], { side, rx: t => wid * Math.sin(Math.PI * Math.min(1, 0.15 + t * 0.95)) + 0.002, ry: () => 0.006, rs: 10, n: 16 }));
}

// ---------------------------------------------------------------- designs
const lamps = [];

// 1. Old Town: straight fluted iron post, square four-pane lantern with pyramid roof
{
  const L = new Lamp('OldTown', 'Old Town', 'Straight fluted iron post with a ladder rest', 'Four-pane square lantern with a pyramid roof');
  const iron = M('iron', 0x2b2f3a, { metal: 0.6, rough: 0.45 }), glass = GLASS(), brass = M('brass', 0xc9a24a, { metal: 0.85, rough: 0.3 });
  L.add(iron, lathe([[0, 0], [0.3, 0], [0.3, 0.07], [0.25, 0.1], [0.24, 0.16], [0.17, 0.36], [0.13, 0.44], [0.13, 0.5], [0.1, 0.55], [0, 0.55]], 8, Math.PI / 8));
  L.add(iron, sweep([V(0, 0.54), V(0, 1.12)], { r: 0.095, shape: a => 1 + 0.09 * Math.cos(10 * a), rs: 40, n: 2 }));
  L.add(brass, torus(0.1, 0.022, 8, 24), R(Math.PI / 2, 0, 0).premultiply(T(0, 1.13, 0)));
  L.add(iron, cyl(0.075, 0.055, 1.12, 1.3));
  L.add(iron, cyl(0.055, 0.05, 1.3, 2.62));
  // ladder rest
  L.add(iron, sweep([V(-0.27, 2.42), V(0.27, 2.42)], { r: 0.022, n: 2 }));
  for (const x of [-0.28, 0.28]) L.add(brass, sphere(0.035), T(x, 2.42, 0));
  L.add(iron, lathe([[0.05, 2.6], [0.06, 2.64], [0.13, 2.7], [0.15, 2.73], [0.15, 2.77], [0, 2.77]], 4, Math.PI / 4));
  // glass box (square frustum: 4-sided lathe rotated 45 degrees)
  const q = Math.SQRT2;
  L.add(glass, lathe([[0.125 * q, 2.77], [0.165 * q, 3.13]], 4, Math.PI / 4));
  ribs(L, iron, 4, 0.125 * q, 2.77, 0.165 * q, 3.13, 0, 0, 0.016, Math.PI / 4);
  L.add(iron, lathe([[0.17 * q, 3.12], [0.19 * q, 3.15], [0.19 * q, 3.17]], 4, Math.PI / 4));
  L.add(iron, lathe([[0, 3.165], [0.25 * q, 3.16], [0.25 * q, 3.19], [0.05, 3.43], [0, 3.44]], 4, Math.PI / 4));
  L.add(brass, sphere(0.04), T(0, 3.47, 0));
  L.add(brass, cyl(0.02, 0.001, 3.5, 3.62, 8));
  L.socket('flame_socket', V(0, 2.78, 0), 0.3);
  lamps.push(L);
}

// 2. Shepherd's Crook: post bends over into a hook, bell lantern on a chain
{
  const L = new Lamp('ShepherdsCrook', "Shepherd's Crook", 'Post that curls over into a hook', 'Bell-shaped lantern hanging on a chain');
  const iron = M('iron_green', 0x2d5242, { metal: 0.5, rough: 0.45 }), glass = GLASS(0xfff4dc), brass = M('brass', 0xd4b04c, { metal: 0.85, rough: 0.3 });
  L.add(iron, lathe([[0, 0], [0.24, 0], [0.24, 0.05], [0.2, 0.1], [0.12, 0.3], [0.08, 0.42], [0.07, 0.46], [0, 0.46]], 20), T(-0.36, 0, 0));
  const hook = [V(-0.36, 0.45), V(-0.36, 1.6), V(-0.36, 2.62)];
  for (let i = 0; i <= 10; i++) { const a = Math.PI - i / 10 * Math.PI; hook.push(V(0.36 * Math.cos(a), 2.66 + 0.36 * Math.sin(a))); }
  hook.push(V(0.36, 2.6));
  L.add(iron, sweep(hook, { r: taper(0.058, 0.04), rs: 14 }));
  L.add(brass, torus(0.065, 0.016, 8, 20), mul(T(-0.36, 1.1, 0), R(Math.PI / 2, 0, 0)));
  // scroll inside the crook
  const sc = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40, a = Math.PI * 1.05 - t * 3.6 * Math.PI, rr = 0.2 * (1 - t * 0.8); sc.push(V(-0.06 + rr * Math.cos(a), 2.6 + rr * Math.sin(a))); }
  L.add(iron, sweep(sc, { r: 0.014, rs: 6 }));
  L.add(brass, sphere(0.03), T(0.36, 2.6, 0));
  chain(L, brass, 0.36, 2.58, 2.42);
  // bell lantern (6 sides)
  L.add(iron, lathe([[0, 2.42], [0.04, 2.41], [0.12, 2.36], [0.18, 2.31], [0.19, 2.29], [0, 2.295]], 6), T(0.36, 0, 0));
  L.add(glass, lathe([[0.165, 2.29], [0.105, 1.97]], 6), T(0.36, 0, 0));
  ribs(L, iron, 6, 0.165, 2.29, 0.105, 1.97, 0.36, 0, 0.012);
  L.add(iron, lathe([[0, 1.98], [0.115, 1.98], [0.11, 1.95], [0.05, 1.9], [0.03, 1.84], [0, 1.8]], 6), T(0.36, 0, 0));
  L.add(brass, sphere(0.025), T(0.36, 1.8, 0));
  L.socket('flame_socket', V(0.36, 1.99, 0), 0.24);
  lamps.push(L);
}

// 3. Twisted Vine: twisted bronze post wrapped by a vine, glass globe
{
  const L = new Lamp('TwistedVine', 'Twisted Vine', 'Twisted bronze post with a climbing vine', 'Round glass globe with a crown');
  const bronze = M('bronze', 0xa8722e, { metal: 0.8, rough: 0.35 }), glass = GLASS(0xfff6e6), vine = M('vine', 0x3f8a3c, { rough: 0.7 }), leafm = M('leaf', 0x5fb04f, { rough: 0.7, double: true });
  L.add(bronze, lathe([[0, 0], [0.3, 0], [0.3, 0.08], [0.22, 0.12], [0.2, 0.18], [0.14, 0.36], [0.1, 0.46], [0.1, 0.52], [0, 0.52]], 6));
  L.add(bronze, sweep([V(0, 0.5), V(0, 2.56)], { r: 0.07, shape: a => 1 + 0.3 * Math.cos(4 * a), twist: TAU * 5, rs: 32, n: 200 }));
  const vp = [];
  for (let i = 0; i <= 120; i++) { const t = i / 120, a = t * TAU * 3.2, y = 0.62 + t * 1.75; vp.push(V(0.1 * Math.cos(a), y, 0.1 * Math.sin(a))); }
  L.add(vine, sweep(vp, { r: 0.014, rs: 6 }));
  for (let i = 4; i < 120; i += 11) {
    const p = vp[i], out = V(p.x, 0, p.z).normalize();
    const along = vp[i + 1].clone().sub(vp[i]).normalize();
    leaf(L, leafm, p, out.clone().multiplyScalar(0.8).addScaledVector(along, 0.6).add(V(0, 0.25, 0)), 0.13, 0.035);
  }
  L.add(bronze, lathe([[0.07, 2.54], [0.08, 2.58], [0.13, 2.66], [0.15, 2.7], [0.13, 2.71], [0, 2.71]], 20));
  for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; L.add(bronze, sweep([V(0.13 * Math.cos(a), 2.7, 0.13 * Math.sin(a)), V(0.17 * Math.cos(a), 2.78, 0.17 * Math.sin(a)), V(0.19 * Math.cos(a), 2.86, 0.19 * Math.sin(a))], { r: taper(0.018, 0.008), rs: 6 })); }
  L.add(glass, sphere(0.22, 28, 18), T(0, 2.92, 0));
  L.add(bronze, torus(0.22, 0.012, 6, 40), mul(T(0, 2.92, 0), R(Math.PI / 2, 0, 0)));
  L.add(bronze, lathe([[0.1, 3.1], [0.115, 3.12], [0.11, 3.17], [0, 3.17]], 20));
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; L.add(bronze, cyl(0.016, 0.001, 3.16, 3.25, 6), T(0.09 * Math.cos(a), 0, 0.09 * Math.sin(a))); }
  L.add(bronze, sphere(0.035), T(0, 3.22, 0));
  L.socket('flame_socket', V(0, 2.76, 0), 0.3);
  lamps.push(L);
}

// 4. Gnarled Staff: crooked wooden staff with roots, four claws cradle an open flame
{
  const L = new Lamp('GnarledStaff', 'Gnarled Staff', 'Crooked wooden staff with roots and knots', 'Four wooden claws cradling an open flame');
  const wood = M('wood', 0x6b4325, { rough: 0.9 }), dark = M('wood_dark', 0x3d2414, { rough: 0.9 }), rope = M('rope', 0xc8a36a, { rough: 0.95 }), leafm = M('leaf', 0x4f9a3e, { rough: 0.7, double: true }), gem = M('crystal', 0x7fe6ff, { rough: 0.15, emissive: 0x2aa6d6, ei: 0.6 });
  const tp = [V(0, 0), V(0.07, 0.5), V(-0.08, 1.0), V(0.09, 1.5), V(-0.06, 2.0), V(0.03, 2.4), V(0, 2.62)];
  const rnd = rng(7);
  const bumps = Array.from({ length: 6 }, () => [rnd() * TAU, 2 + Math.floor(rnd() * 3), rnd() * 6]);
  L.add(wood, sweep(tp, { r: taper(0.11, 0.06, 0.8), rs: 14, shape: (a, t) => 1 + 0.12 * bumps.reduce((s, [ph, k, f]) => s + Math.sin(k * a + ph + f * t * 6), 0) / 3 }));
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * TAU + 0.4, d = 0.32 + rnd() * 0.12;
    L.add(wood, sweep([V(0, 0.28), V(0.12 * Math.cos(a), 0.14, 0.12 * Math.sin(a)), V(d * Math.cos(a), 0.02, d * Math.sin(a)), V((d + 0.08) * Math.cos(a), -0.01, (d + 0.08) * Math.sin(a))], { r: taper(0.055, 0.012), rs: 8 }));
  }
  for (const [y, s] of [[0.75, 1], [1.28, -1], [1.85, 1]]) {
    const p = new THREE.CatmullRomCurve3(tp, false, 'centripetal').getPointAt(y / 2.62);
    L.add(dark, sphere(0.04, 10, 8), mul(T(p.x + 0.07 * s, p.y, 0.05), S(1, 1.4, 0.8)));
  }
  // twig with leaves
  L.add(wood, sweep([V(-0.05, 1.62), V(-0.2, 1.72), V(-0.3, 1.85)], { r: taper(0.025, 0.008), rs: 6 }));
  leaf(L, leafm, V(-0.3, 1.85), V(-0.6, 0.6, 0.3), 0.16, 0.04);
  leaf(L, leafm, V(-0.22, 1.74), V(-0.2, 0.3, -0.9), 0.13, 0.035);
  // rope band
  const rp = [];
  for (let i = 0; i <= 60; i++) { const t = i / 60, a = t * TAU * 3; rp.push(V(0.075 * Math.cos(a), 2.22 + t * 0.12, 0.075 * Math.sin(a))); }
  L.add(rope, sweep(rp, { r: 0.016, rs: 6 }));
  // claws
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * TAU + Math.PI / 4, c = Math.cos(a), s = Math.sin(a);
    const P = (r, y) => V(r * c, y, r * s);
    L.add(wood, sweep([P(0, 2.58), P(0.1, 2.7), P(0.2, 2.86), P(0.21, 3.0), P(0.15, 3.12), P(0.1, 3.14)], { r: taper(0.045, 0.01), rs: 8 }));
  }
  L.add(gem, new THREE.OctahedronGeometry(0.05), mul(T(0.07, 1.3, 0.07), S(0.7, 1.4, 0.7)));
  L.socket('flame_socket', V(0, 2.7, 0), 0.38);
  lamps.push(L);
}

// 5. Grand Boulevard: tall post with a scrolled crossbar, two hanging lanterns
{
  const L = new Lamp('GrandBoulevard', 'Grand Boulevard', 'Tall post with a scrolled double arm', 'Two small hexagonal lanterns hanging from the arms');
  const iron = M('iron', 0x22252e, { metal: 0.6, rough: 0.4 }), gold = M('gold', 0xe0b53c, { metal: 0.9, rough: 0.25 }), glass = GLASS();
  L.add(iron, lathe([[0, 0], [0.32, 0], [0.32, 0.08], [0.26, 0.12], [0.26, 0.2], [0.16, 0.4], [0.12, 0.58], [0.09, 0.66], [0, 0.66]], 8, Math.PI / 8));
  L.add(gold, torus(0.215, 0.025, 8, 32), mul(T(0, 0.2, 0), R(Math.PI / 2, 0, 0)));
  L.add(iron, cyl(0.065, 0.055, 0.64, 3.0));
  for (const y of [0.66, 1.6, 2.55]) L.add(gold, torus(0.07, 0.02, 8, 24), mul(T(0, y, 0), R(Math.PI / 2, 0, 0)));
  L.add(gold, sphere(0.07), T(0, 3.05, 0));
  L.add(gold, cyl(0.025, 0.001, 3.1, 3.3, 8));
  for (const s of [-1, 1]) {
    L.add(iron, sweep([V(0, 2.86), V(0.3 * s, 2.9), V(0.55 * s, 2.88), V(0.63 * s, 2.83), V(0.62 * s, 2.77)], { r: taper(0.04, 0.03), rs: 10 }));
    const sp = [];
    for (let i = 0; i <= 40; i++) { const t = i / 40; const a = t * 2.6 * Math.PI; const rr = 0.13 * (1 - 0.75 * t); sp.push(V(s * (0.06 + 0.3 * t + rr * Math.sin(a) * 0.4), 2.58 + 0.26 * t - rr * (1 - Math.cos(a)) * 0.35)); }
    L.add(gold, sweep([V(0.05 * s, 2.5), V(0.2 * s, 2.62), V(0.38 * s, 2.8), V(0.45 * s, 2.87)], { r: 0.014, rs: 6 }));
    const cx = 0.62 * s, sp2 = [];
    for (let i = 0; i <= 30; i++) { const t = i / 30, a = t * 3 * Math.PI, rr = 0.07 * (1 - 0.8 * t); sp2.push(V(0.2 * s + s * rr * Math.cos(a) * 0.9, 2.72 + rr * Math.sin(a) * 0.9)); }
    L.add(gold, sweep(sp2, { r: 0.012, rs: 6 }));
    L.add(gold, sphere(0.028), T(cx, 2.76, 0));
    L.add(iron, lathe([[0, 2.75], [0.03, 2.74], [0.12, 2.65], [0.13, 2.62], [0, 2.625]], 6), T(cx, 0, 0));
    L.add(glass, lathe([[0.11, 2.62], [0.09, 2.36]], 6), T(cx, 0, 0));
    ribs(L, iron, 6, 0.11, 2.62, 0.09, 2.36, cx, 0, 0.01);
    L.add(gold, lathe([[0, 2.37], [0.1, 2.37], [0.1, 2.35], [0.06, 2.31], [0.02, 2.24], [0, 2.22]], 6), T(cx, 0, 0));
    L.socket(s < 0 ? 'flame_socket_L' : 'flame_socket_R', V(cx, 2.37, 0), 0.2);
  }
  lamps.push(L);
}

// 6. Ancient Brazier: stacked stone column with an iron fire bowl
{
  const L = new Lamp('AncientBrazier', 'Ancient Brazier', 'Chunky column of stacked stone blocks', 'Wide iron brazier bowl full of coals');
  const st = [M('stone', 0x8d8b94, { rough: 0.95 }), M('stone_dark', 0x6c6a74, { rough: 0.95 }), M('stone_light', 0xa9a7b0, { rough: 0.95 })];
  const moss = M('moss', 0x5a8a3a, { rough: 1 }), rust = M('rust_iron', 0x6e3a22, { metal: 0.5, rough: 0.7 }), coal = M('coal', 0x2a1a16, { rough: 0.9, emissive: 0x7a1e08, ei: 0.8 });
  const rnd = rng(3);
  L.add(st[1], box(0.82, 0.16, 0.82), T(0, 0.08, 0));
  let y = 0.16;
  const sizes = [0.6, 0.54, 0.56, 0.5, 0.52];
  sizes.forEach((w, i) => {
    const h = 0.3 + rnd() * 0.04;
    L.add(st[i % 3], box(w, h - 0.015, w), mul(T((rnd() - 0.5) * 0.04, y + h / 2, (rnd() - 0.5) * 0.04), R(0, (rnd() - 0.5) * 0.25, 0)));
    if (i % 2 === 0) L.add(moss, sphere(0.08, 10, 6), mul(T(w / 2 * (rnd() > 0.5 ? 1 : -1) * 0.9, y + h - 0.02, (rnd() - 0.5) * w * 0.7), S(1.2, 0.35, 1.6)));
    y += h;
  });
  L.add(st[2], box(0.7, 0.1, 0.7), T(0, y + 0.05, 0)); y += 0.1;
  const top = y;
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * TAU + 0.5, c = Math.cos(a), s = Math.sin(a);
    L.add(rust, sweep([V(0.22 * c, top, 0.22 * s), V(0.27 * c, top + 0.1, 0.27 * s), V(0.2 * c, top + 0.2, 0.2 * s)], { r: 0.028, rs: 8 }));
  }
  const b = top + 0.16;
  L.add(rust, lathe([[0, b], [0.14, b], [0.3, b + 0.08], [0.42, b + 0.22], [0.46, b + 0.26], [0.42, b + 0.26], [0.38, b + 0.22], [0.27, b + 0.11], [0.12, b + 0.06], [0, b + 0.06]], 28));
  L.add(rust, torus(0.445, 0.022, 8, 40), mul(T(0, b + 0.26, 0), R(Math.PI / 2, 0, 0)));
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; L.add(rust, sphere(0.03, 8, 6), T(0.4 * Math.cos(a), b + 0.18, 0.4 * Math.sin(a))); }
  for (let i = 0; i < 16; i++) { const a = rnd() * TAU, rr = rnd() * 0.26; L.add(coal, new THREE.DodecahedronGeometry(0.05 + rnd() * 0.03), T(rr * Math.cos(a), b + 0.09 + rnd() * 0.04, rr * Math.sin(a))); }
  L.socket('flame_socket', V(0, b + 0.12, 0), 0.55);
  lamps.push(L);
}

// 7. Swan Neck: S-curved copper post ending in a swan head, shaded oil lamp below it
{
  const L = new Lamp('SwanNeck', 'Swan Neck', 'S-curved copper post ending in a swan head', 'Hanging oil lamp with a wide shade and glass chimney');
  const cu = M('verdigris', 0x4c9283, { metal: 0.6, rough: 0.45 }), brass = M('copper', 0xc2703a, { metal: 0.85, rough: 0.3 }), glass = GLASS(0xfff4dc), dark = M('eye', 0x111111, { rough: 0.4 });
  L.add(cu, box(0.42, 0.1, 0.42), T(-0.3, 0.05, 0));
  L.add(cu, lathe([[0, 0.1], [0.16, 0.1], [0.16, 0.14], [0.1, 0.3], [0.08, 0.4], [0, 0.4]], 16), T(-0.3, 0, 0));
  const neck = [V(-0.3, 0.38), V(-0.3, 1.8), V(-0.28, 2.4), V(-0.16, 2.84), V(0.06, 3.06), V(0.28, 3.06), V(0.42, 2.96)];
  L.add(cu, sweep(neck, { r: taper(0.062, 0.04, 1.4), rs: 14 }));
  L.add(cu, sphere(0.06, 16, 12), mul(T(0.44, 2.94, 0), S(1.3, 0.9, 0.9)));
  L.add(brass, cyl(0.03, 0.006, 0, 0.1, 8), mul(T(0.51, 2.93, 0), R(0, 0, -Math.PI / 2 - 0.5)));
  for (const z of [-0.05, 0.05]) L.add(dark, sphere(0.012, 8, 6), T(0.47, 2.96, z));
  L.add(brass, torus(0.07, 0.018, 8, 24), mul(T(-0.3, 1.2, 0), R(Math.PI / 2, 0, 0)));
  // feather scrolls on the bend
  for (const z of [-0.035, 0.035]) {
    const sp = []; for (let i = 0; i <= 30; i++) { const t = i / 30, a = 0.3 + t * 2.8 * Math.PI, rr = 0.15 * (1 - 0.8 * t); sp.push(V(-0.14 + rr * Math.cos(a) * 0.8, 2.55 + rr * Math.sin(a), z)); }
    L.add(brass, sweep(sp, { r: 0.012, rs: 6 }));
  }
  chain(L, brass, 0.47, 2.86, 2.74, 0, 0.018);
  L.add(brass, lathe([[0, 2.74], [0.03, 2.74], [0.08, 2.71], [0.2, 2.62], [0.25, 2.58], [0.24, 2.575], [0.19, 2.61], [0.07, 2.7], [0, 2.71]], 24), T(0.47, 0, 0));
  L.add(glass, lathe([[0.065, 2.6], [0.07, 2.42], [0.085, 2.37], [0.085, 2.32]], 16), T(0.47, 0, 0));
  L.add(brass, lathe([[0.04, 2.6], [0.075, 2.6], [0.075, 2.62], [0.04, 2.62]], 16), T(0.47, 0, 0));
  L.add(brass, lathe([[0, 2.33], [0.095, 2.33], [0.12, 2.3], [0.12, 2.25], [0.08, 2.2], [0.03, 2.15], [0, 2.12]], 20), T(0.47, 0, 0));
  L.socket('flame_socket', V(0.47, 2.34, 0), 0.2);
  lamps.push(L);
}

// 8. Bent Knee: hinged post bent sideways at the knee, caged cylinder lantern
{
  const L = new Lamp('BentKnee', 'Bent Knee', 'Red iron post bent sideways at a bolted hinge', 'Cylinder lantern inside an iron cage');
  const red = M('red_iron', 0x9a3a22, { metal: 0.4, rough: 0.55 }), dark = M('iron_dark', 0x26262c, { metal: 0.6, rough: 0.45 }), glass = GLASS(0xfff1d0);
  const X = 0.22, K = V(X, 1.62), TOP = V(-0.22, 2.62);
  L.add(dark, box(0.52, 0.06, 0.52), T(X, 0.03, 0));
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) L.add(dark, lathe([[0, 0.06], [0.035, 0.06], [0.035, 0.09], [0.02, 0.1], [0, 0.1]], 6), T(X + dx * 0.19, 0, dz * 0.19));
  L.add(red, cyl(0.1, 0.075, 0.06, 0.3, 12), T(X, 0, 0));
  L.add(red, sweep([V(X, 0.28), K], { r: 0.068, n: 2, rs: 14 }));
  L.add(red, sweep([K, TOP], { r: 0.06, n: 2, rs: 14 }));
  L.add(dark, cyl(0.1, 0.1, -0.1, 0.1, 16), mul(T(K.x, K.y, 0), R(Math.PI / 2, 0, 0)));
  L.add(red, cyl(0.04, 0.04, -0.12, 0.12, 6), mul(T(K.x, K.y, 0), R(Math.PI / 2, 0, 0)));
  L.add(dark, cyl(0.07, 0.07, -0.08, 0.08, 16), mul(T(TOP.x, TOP.y, 0), R(Math.PI / 2, 0, 0)));
  // brace
  const mid = K.clone().lerp(TOP, 0.55);
  L.add(dark, sweep([V(X, 1.12), V(X - 0.02, 1.3), mid], { r: 0.025, rs: 8 }));
  for (const p of [V(X, 1.12), mid]) L.add(dark, sphere(0.035, 10, 8), T(p.x, p.y, 0));
  // cage lantern
  const cx = TOP.x, y0 = 2.68;
  L.add(dark, cyl(0.04, 0.05, 2.62, 2.68, 12), T(cx, 0, 0));
  L.add(dark, lathe([[0, y0], [0.17, y0], [0.18, y0 + 0.02], [0.17, y0 + 0.05], [0, y0 + 0.05]], 24), T(cx, 0, 0));
  L.add(glass, cyl(0.13, 0.13, y0 + 0.05, y0 + 0.4, 24), T(cx, 0, 0));
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; L.add(red, sweep([V(cx + 0.155 * Math.cos(a), y0 + 0.04, 0.155 * Math.sin(a)), V(cx + 0.155 * Math.cos(a), y0 + 0.42, 0.155 * Math.sin(a))], { r: 0.011, n: 2, rs: 6 })); }
  for (const yy of [y0 + 0.05, y0 + 0.23, y0 + 0.41]) L.add(red, torus(0.155, 0.014, 6, 32), mul(T(cx, yy, 0), R(Math.PI / 2, 0, 0)));
  L.add(dark, lathe([[0, y0 + 0.415], [0.17, y0 + 0.41], [0.18, y0 + 0.43], [0.15, y0 + 0.5], [0.08, y0 + 0.55], [0, y0 + 0.56]], 24), T(cx, 0, 0));
  L.add(dark, torus(0.06, 0.013, 6, 20), T(cx, y0 + 0.62, 0));
  L.socket('flame_socket', V(cx, y0 + 0.06, 0), 0.27);
  lamps.push(L);
}

// 9. Bamboo: curved bamboo pole with a side branch, red paper lantern hanging from it
{
  const L = new Lamp('Bamboo', 'Bamboo', 'Curved bamboo pole with a side branch', 'Round red paper lantern with a tassel');
  const bam = M('bamboo', 0x9fae45, { rough: 0.6 }), node = M('bamboo_node', 0x7a8a30, { rough: 0.6 }), stone = M('stone', 0x8a8892, { rough: 0.95 });
  const paper = M('paper', 0xd8352b, { rough: 0.8, opacity: 0.9, double: true }), rib = M('paper_rib', 0x7a1414, { rough: 0.8 }), blk = M('lacquer', 0x1c1717, { rough: 0.35 }), gold = M('tassel', 0xf0c040, { rough: 0.6 }), leafm = M('leaf', 0x4e9a3a, { rough: 0.7, double: true });
  const rnd = rng(11);
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + rnd(), d = 0.12 + rnd() * 0.1; L.add(stone, new THREE.DodecahedronGeometry(0.1 + rnd() * 0.06), mul(T(d * Math.cos(a), 0.04, d * Math.sin(a)), S(1, 0.6, 1))); }
  const pole = [V(0, 0), V(0.05, 1.0), V(0.02, 2.0), V(-0.06, 2.95)];
  const pc = new THREE.CatmullRomCurve3(pole, false, 'centripetal');
  L.add(bam, sweep(pole, { r: 0.07, rs: 16 }));
  for (let y = 0.4; y < 2.9; y += 0.45) { const p = pc.getPointAt(y / 2.98); L.add(node, torus(0.072, 0.016, 6, 24), mul(T(p.x, p.y, 0), R(Math.PI / 2, 0, 0))); }
  const tp = pc.getPointAt(1);
  L.add(node, cyl(0.06, 0.06, 0, 0.012, 16), T(tp.x, tp.y, 0));
  for (const [dx, dz, l] of [[0.5, 0.2, 0.3], [-0.5, 0.3, 0.26], [0.1, -0.7, 0.24]]) leaf(L, leafm, V(tp.x, tp.y - 0.08, 0), V(dx, 0.35, dz), l, 0.05);
  const bp = pc.getPointAt(2.4 / 2.98);
  L.add(bam, sweep([bp, V(0.28, 2.52), V(0.55, 2.6), V(0.62, 2.6)], { r: taper(0.03, 0.022), rs: 10 }));
  L.add(node, torus(0.032, 0.008, 6, 16), mul(T(0.3, 2.53, 0), R(Math.PI / 2, 0, Math.PI / 2 - 0.3)));
  leaf(L, leafm, V(0.55, 2.6), V(0.5, 0.4, 0.4), 0.22, 0.045);
  leaf(L, leafm, V(0.4, 2.57), V(0.2, 0.5, -0.8), 0.2, 0.04);
  const cx = 0.6;
  L.add(blk, cyl(0.004, 0.004, 2.44, 2.6, 6), T(cx, 0, 0));
  const prof = [];
  for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI; prof.push([0.2 * Math.sin(a) + 0.04 * (1 - Math.sin(a)), 1.97 + 0.46 * (1 - Math.cos(a)) / 2]); }
  L.add(paper, lathe(prof, 28), T(cx, 0, 0));
  for (let i = 3; i < 16; i += 3) { const [r, y] = prof[i]; L.add(rib, torus(r + 0.002, 0.006, 4, 36), mul(T(cx, y, 0), R(Math.PI / 2, 0, 0))); }
  L.add(blk, cyl(0.07, 0.07, 2.41, 2.45, 20), T(cx, 0, 0));
  L.add(blk, cyl(0.07, 0.07, 1.95, 1.99, 20), T(cx, 0, 0));
  L.add(gold, cyl(0.006, 0.006, 1.86, 1.95, 6), T(cx, 0, 0));
  L.add(gold, lathe([[0, 1.88], [0.025, 1.86], [0.04, 1.72], [0, 1.72]], 10), T(cx, 0, 0));
  L.socket('flame_socket', V(cx, 2.02, 0), 0.26);
  lamps.push(L);
}

// 10. Tulip: curving green stem with leaves, flower cup of petals holding the flame
{
  const L = new Lamp('Tulip', 'Tulip', 'Curving flower stem with broad leaves', 'Tulip cup of five open petals');
  const stem = M('stem', 0x4f9c3e, { rough: 0.6 }), leafm = M('leaf', 0x3f8a34, { rough: 0.6, double: true }), petal = M('petal', 0xf06aa0, { rough: 0.5, double: true }), inner = M('petal_inner', 0xffc0d8, { rough: 0.5 });
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * TAU + 0.3, c = Math.cos(a), s = Math.sin(a), side = V(-s, 0, c);
    L.add(leafm, sweep([V(0.03 * c, 0, 0.03 * s), V(0.2 * c, 0.35, 0.2 * s), V(0.38 * c, 0.6, 0.38 * s), V(0.52 * c, 0.6, 0.52 * s)], { side, rx: t => 0.09 * Math.sin(Math.PI * Math.min(1, 0.2 + t * 0.85)) + 0.003, ry: () => 0.012, rs: 10, n: 24 }));
  }
  const sp = [V(0, 0), V(0.1, 0.8), V(-0.07, 1.6), V(0.05, 2.3), V(0, 2.62)];
  L.add(stem, sweep(sp, { r: taper(0.06, 0.04), rs: 12 }));
  for (const [y, a] of [[1.15, 0.4], [1.75, 3.6]]) {
    const p = new THREE.CatmullRomCurve3(sp, false, 'centripetal').getPointAt(y / 2.66), c = Math.cos(a), s = Math.sin(a);
    L.add(leafm, sweep([p, V(p.x + 0.18 * c, p.y + 0.2, 0.18 * s), V(p.x + 0.3 * c, p.y + 0.42, 0.3 * s), V(p.x + 0.36 * c, p.y + 0.4, 0.36 * s)], { side: V(-s, 0, c), rx: t => 0.07 * Math.sin(Math.PI * Math.min(1, 0.15 + t * 0.9)) + 0.003, ry: () => 0.01, rs: 10, n: 24 }));
  }
  L.add(stem, lathe([[0.04, 2.58], [0.07, 2.64], [0.1, 2.69], [0, 2.69]], 16));
  L.add(inner, lathe([[0, 2.67], [0.1, 2.68], [0.12, 2.71], [0, 2.72]], 16));
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * TAU + 0.6, c = Math.cos(a), s = Math.sin(a), side = V(-s, 0, c);
    const P = (r, y) => V(r * c, y, r * s);
    L.add(petal, sweep([P(0.06, 2.66), P(0.17, 2.76), P(0.22, 2.92), P(0.2, 3.06), P(0.16, 3.12)], { side, rx: t => 0.115 * Math.sin(Math.PI * (0.12 + 0.8 * t)) + 0.01, ry: () => 0.014, rs: 12, n: 28 }));
  }
  L.socket('flame_socket', V(0, 2.72, 0), 0.32);
  lamps.push(L);
}

// ---------------------------------------------------------------- export
const index = [];
for (const L of lamps) {
  const obj = L.object();
  const scene = new THREE.Scene(); scene.add(obj);
  const glb = await new GLTFExporter().parseAsync(scene, { binary: true });
  const file = `${L.id}.glb`;
  fs.writeFileSync(`${OUT}/${file}`, Buffer.from(glb));
  const bb = new THREE.Box3().setFromObject(obj);
  let tris = 0; obj.traverse(o => { if (o.isMesh) tris += o.geometry.index.count / 3; });
  index.push({
    id: L.id, name: L.name, post: L.post, lamp: L.lamp, file,
    height: +bb.max.y.toFixed(2), width: +(bb.max.x - bb.min.x).toFixed(2), triangles: tris,
    sockets: L.sockets.map(s => ({ name: s.name, position: [+s.p.x.toFixed(3), +s.p.y.toFixed(3), +s.p.z.toFixed(3)], flameHeight: s.h })),
  });
  console.log(file, fs.statSync(`${OUT}/${file}`).size, 'bytes', tris, 'tris');
}
fs.writeFileSync(`${OUT}/lamps3d.json`, JSON.stringify({ units: 'metres, y up, base at y=0', lamps: index }, null, 1));
