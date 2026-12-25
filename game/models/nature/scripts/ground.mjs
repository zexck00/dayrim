// Shared looks for the landscape sets: grass, rock, stones, tufts, flowers, bushes.
import { THREE, M, V, T, R, S, mul, TAU, rng, Surf, ball, stone, noise, clamp, lerp, sm, tuft } from './nature_common.mjs';
export const G = {
  grass: M('grass', 0x5da044, { rough: 0.9 }), light: M('grass_light', 0x86c055, { rough: 0.9 }), dark: M('grass_dark', 0x3f7d3a, { rough: 0.9 }),
  dirt: M('path_dirt', 0xb08a58, { rough: 0.95 }), rock: M('rock', 0x8f8b84, { rough: 0.9 }), rockD: M('rock_dark', 0x67645f, { rough: 0.9 }), rockL: M('rock_light', 0xb3aea4, { rough: 0.9 }),
  moss: M('moss', 0x5d8a3a, { rough: 0.95 }), blade: M('grass_blade', 0x8ccc58, { rough: 0.85 }),
  bd: M('bush_dark', 0x2f6b34, { rough: 0.8 }), bm: M('bush', 0x458a3c, { rough: 0.8 }), bl: M('bush_light', 0x7ab850, { rough: 0.8 }),
  white: M('flower_white', 0xf7f3ea, { rough: 0.6, double: true }), yellow: M('flower_yellow', 0xffd23f, { rough: 0.6, double: true }), purple: M('flower_purple', 0xb48be8, { rough: 0.6, double: true }),
};
export function bush(L, x, y, z, w, h, seed) {
  const r = rng(seed * 91 + 7);
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * TAU + r() * 2, d = i ? w * 0.28 : 0, k = i ? 0.68 : 1, g = ball(w / 2 * k, h * 0.62 * k, w / 2 * k * 0.92, i ? 1 : 2, 0.2, seed + i * 2.3, 2.2); g.applyMatrix4(T(x + Math.cos(a) * d, y + h * 0.36 * k, z + Math.sin(a) * d));
    const s = Surf.fromGeometry(g, 'm'), c = y + h * 0.4; s.split('m', 'l', (p, n) => n[1] * 0.8 - 0.2 * n[0] + 0.3 * noise(p[0] * 1.7, p[1] * 1.7, p[2] * 1.7) - 0.52); s.split('m', 'd', (p, n) => -n[1] * 0.8 + 0.25 * noise(p[0] * 2, p[1] * 2, p[2]) - (p[1] - c) * 0.3 / h - 0.02);
    s.t = s.t.filter(t => t.slice(0, 3).some(j => s.v[j].p[1] > y - 0.15 * h)); const gs = s.geometries(); for (const q in gs) L.add({ m: G.bm, l: G.bl, d: G.bd }[q], gs[q]);
  }
}
export function flower(L, r, x, y, z, k) {
  const h = 0.22 + r() * 0.16, s = 0.085 + r() * 0.04, a = r() * TAU, tilt = 0.2 + r() * 0.35, pos = [], N = 5, m = mul(T(x, y + h, z), R(tilt * Math.cos(a), 0, tilt * Math.sin(a)));
  for (let i = 0; i < N; i++) { const b = i / N * TAU, c = b + TAU / N; pos.push(0, 0.0, 0, Math.sin((b + c) / 2) * s * 1.05, 0.02, Math.cos((b + c) / 2) * s * 1.05, Math.sin(b) * s * 0.42, 0.005, Math.cos(b) * s * 0.42); pos.push(0, 0, 0, Math.sin(c) * s * 0.42, 0.005, Math.cos(c) * s * 0.42, Math.sin((b + c) / 2) * s * 1.05, 0.02, Math.cos((b + c) / 2) * s * 1.05); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  const q = g.attributes.normal; for (let i = 0; i < q.count; i++) if (q.getY(i) < 0) q.setXYZ(i, -q.getX(i), -q.getY(i), -q.getZ(i)); fixWinding(g); L.add([G.white, G.yellow, G.purple][k % 3], g, m);
  const c = new THREE.BufferGeometry(), w = 0.012; c.setAttribute('position', new THREE.Float32BufferAttribute([x - w, y - 0.05, z, x + w, y - 0.05, z, x, y + h, z], 3)); c.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0.8, 0.6, 0, 0.8, 0.6, 0, 0.8, 0.6], 3)); L.add(G.blade, bothSides(c));
}
// make each triangle's front side agree with its normals
export function fixWinding(g) {
  const p = g.attributes.position, n = g.attributes.normal, A = V(0, 0, 0), B = V(0, 0, 0), C = V(0, 0, 0), N = V(0, 0, 0), sw = (at, i, j) => { const t = [at.getX(i), at.getY(i), at.getZ(i)]; at.setXYZ(i, at.getX(j), at.getY(j), at.getZ(j)); at.setXYZ(j, ...t); };
  for (let i = 0; i < p.count; i += 3) { A.fromBufferAttribute(p, i); B.fromBufferAttribute(p, i + 1); C.fromBufferAttribute(p, i + 2); N.fromBufferAttribute(n, i); if (B.sub(A).cross(C.sub(A)).dot(N) < 0) { sw(p, i + 1, i + 2); sw(n, i + 1, i + 2); } }
  return g;
}
export function grassTuft(L, r, x, y, z, k = 1, mat = G.blade) { L.add(mat, bothSides(tuft(r, 4 + Math.floor(r() * 3), 0.42 * k, 0.045 * k, 0.24 * k)), T(x, y, z)); }
// thin blades and leaves: a front and a back copy that share the same upward normals, so neither side turns dark
// (the back copy sits a hair behind the front one, so the two never shade each other)
export function bothSides(g, gap = 0.002) {
  g = g.index ? g.toNonIndexed() : g; const p = [...g.attributes.position.array], n = [...g.attributes.normal.array], P = [], N = [];
  for (let i = 0; i < p.length; i += 9) {
    const u = [0, 1, 2].map(k => p[i + 3 + k] - p[i + k]), w = [0, 1, 2].map(k => p[i + 6 + k] - p[i + k]), f = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...f) || 1;
    for (const [o, d] of [[[0, 1, 2], 0], [[0, 2, 1], gap]]) for (const k of o) { P.push(...[0, 1, 2].map(j => p[i + k * 3 + j] - f[j] / l * d)); N.push(...n.slice(i + k * 3, i + k * 3 + 3)); }
  }
  const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); return q;
}
// boulder with a mossy top, sunk into the ground
export function boulder(L, x, y, z, w, h, d, seed, o = {}) {
  const g = stone(w, h, d, seed, o.detail ?? 1); g.applyMatrix4(mul(T(x, y + h * (o.up ?? 0.2), z), R(0, seed * 1.7, 0)));
  const s = Surf.fromGeometry(g, 'r'); if (o.moss !== false) s.split('r', 'g', (p, n) => n[1] - 0.72 + 0.22 * noise(p[0] * 1.3, p[1], p[2] * 1.3)); s.split('r', 'd', p => (y + h * 0.12) - p[1] + 0.2 * h * noise(p[0] * 1.5, p[1], p[2] * 1.5));
  const q = s.geometries(['r', 'd']); for (const k in q) L.add({ r: o.mat ?? G.rock, d: G.rockD, g: G.moss }[k], q[k]);
}
