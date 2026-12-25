// Shared helpers for the Dayrim nature sets (trees, hills, waterfalls, rivers).
// Builds on common.mjs (the room props' helpers). Metres, y up, front faces +Z. Needs npm "three" 0.170.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { V, T, R, S, mul, TAU, rng } from './common.mjs';
export * from './common.mjs';
export { mergeVertices, mergeGeometries };

// ---------------------------------------------------------------- small maths
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k / 4; };
export const smax = (a, b, k) => -smin(-a, -b, k);
function hash3(x, y, z) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 ^ 0x5bd1e995);
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}
export const hash = hash3;
// smooth value noise, about -1..1
export function noise(x, y = 0, z = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), f = t => t * t * t * (t * (t * 6 - 15) + 10);
  const u = f(x - xi), v = f(y - yi), w = f(z - zi), H = (a, b, c) => hash3(xi + a, yi + b, zi + c);
  const l = (a, b, t) => a + (b - a) * t;
  return 2 * l(l(l(H(0, 0, 0), H(1, 0, 0), u), l(H(0, 1, 0), H(1, 1, 0), u), v), l(l(H(0, 0, 1), H(1, 0, 1), u), l(H(0, 1, 1), H(1, 1, 1), u), v), w) - 1;
}
export const fbm = (x, y, z, o = 3) => { let s = 0, a = 0.5; for (let i = 0; i < o; i++) { s += a * noise(x, y, z); x = x * 2.03 + 11.3; y = y * 2.03 + 5.1; z = z * 2.03 + 7.7; a *= 0.5; } return s; };
// Voronoi cell noise: returns [distance to nearest cell point, random number of that cell]
export function cell(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z); let best = 1e9, id = 0;
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) {
    const X = xi + a, Y = yi + b, Z = zi + c;
    const px = X + hash3(X, Y, Z), py = Y + hash3(X + 57, Y, Z), pz = Z + hash3(X, Y + 91, Z), d = (px - x) ** 2 + (py - y) ** 2 + (pz - z) ** 2;
    if (d < best) { best = d; id = hash3(X + 13, Y + 17, Z + 19); }
  }
  return [Math.sqrt(best), id];
}

// ---------------------------------------------------------------- Surf: a welded surface that can be cut along
// smooth lines into differently coloured regions (each region becomes its own plain-colour material).
export class Surf {
  constructor() { this.v = []; this.t = []; }              // v: {p:[x,y,z], n:[x,y,z], q:[extra...]}, t: [a, b, c, tag]
  static fromGeometry(geo, tag = 'a') {
    let g = geo.clone(); for (const k of Object.keys(g.attributes)) if (k !== 'position') g.deleteAttribute(k);
    g = mergeVertices(g, 1e-5); const s = new Surf(), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) s.v.push({ p: [p.getX(i), p.getY(i), p.getZ(i)], n: [0, 1, 0], q: [] });
    const x = g.index.array; for (let i = 0; i < x.length; i += 3) if (x[i] !== x[i + 1] && x[i + 1] !== x[i + 2] && x[i] !== x[i + 2]) s.t.push([x[i], x[i + 1], x[i + 2], tag]);
    s.normals(); return s;
  }
  vert(p, q = []) { this.v.push({ p, n: [0, 1, 0], q }); return this.v.length - 1; }
  tri(a, b, c, tag) { this.t.push([a, b, c, tag]); }
  faceN(t) {
    const [a, b, c] = [this.v[t[0]].p, this.v[t[1]].p, this.v[t[2]].p];
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    return [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
  }
  normals(only = null) {                                    // smooth normals from the triangles (of the given tags)
    const acc = this.v.map(() => [0, 0, 0]);
    for (const t of this.t) { if (only && !only.includes(t[3])) continue; const n = this.faceN(t); for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) acc[t[k]][j] += n[j]; }
    acc.forEach((n, i) => { const l = Math.hypot(...n); if (l > 1e-12) this.v[i].n = n.map(x => x / l); });
    return this;
  }
  // cut the triangles tagged `from` where f(p, n, q) crosses 0; the part with f > 0 becomes `to`
  split(from, to, f, snap = 0.06) {
    const sel = Array.isArray(from) ? t => from.includes(t[3]) : t => t[3] === from;
    const val = new Map(), get = i => { if (!val.has(i)) { const v = this.v[i]; val.set(i, f(v.p, v.n, v.q)); } return val.get(i); };
    // values close to 0 compared to their neighbours are moved onto the line, so no thin slivers appear
    const span = new Map();
    for (const t of this.t) if (sel(t)) { const a = t.slice(0, 3).map(get), r = Math.max(...a) - Math.min(...a); for (let k = 0; k < 3; k++) span.set(t[k], Math.max(span.get(t[k]) ?? 0, r)); }
    for (const [i, r] of span) if (Math.abs(val.get(i)) < snap * r) val.set(i, 0);
    const key = (a, b) => a < b ? a * 1e7 + b : b * 1e7 + a, cut = new Map();
    for (const t of this.t) if (sel(t)) for (let k = 0; k < 3; k++) {
      const a = t[k], b = t[(k + 1) % 3], fa = val.get(a), fb = val.get(b), K = key(a, b);
      if (fa * fb < 0 && !cut.has(K)) {
        const [i, j] = a < b ? [a, b] : [b, a], fi = val.get(i), fj = val.get(j), u = fi / (fi - fj), A = this.v[i], B = this.v[j];
        const n = A.n.map((x, m) => x + (B.n[m] - x) * u), l = Math.hypot(...n) || 1;
        this.v.push({ p: A.p.map((x, m) => x + (B.p[m] - x) * u), n: n.map(x => x / l), q: A.q.map((x, m) => x + (B.q[m] - x) * u) });
        cut.set(K, this.v.length - 1); val.set(this.v.length - 1, 0);
      }
    }
    const out = [];
    for (const t of this.t) {
      const c = [0, 1, 2].map(k => cut.get(key(t[k], t[(k + 1) % 3]))), n = c.filter(x => x !== undefined).length, s = sel(t);
      const push = (a, b, d) => { let tag = t[3]; if (s) { const vs = [a, b, d].map(i => val.get(i)).filter(x => x !== 0); if (vs.length ? vs[0] > 0 : false) tag = to; } out.push([a, b, d, tag]); };
      if (!n) { push(t[0], t[1], t[2]); continue; }
      if (n === 1) { const k = c.findIndex(x => x !== undefined), a = t[k], b = t[(k + 1) % 3], d = t[(k + 2) % 3], m = c[k]; push(a, m, d); push(m, b, d); }
      else if (n === 2) {
        const k = c.findIndex(x => x === undefined), a = t[k], b = t[(k + 1) % 3], d = t[(k + 2) % 3], m1 = c[(k + 1) % 3], m2 = c[(k + 2) % 3];   // edge ab is whole
        push(m1, d, m2); push(a, b, m1); push(a, m1, m2);
      } else { const [x, y, z] = c; push(t[0], x, z); push(x, t[1], y); push(z, y, t[2]); push(x, y, z); }
    }
    this.t = out; return this;
  }
  tag(fn) { for (const t of this.t) t[3] = fn(t, this) ?? t[3]; return this; }
  remove(tag) { this.t = this.t.filter(t => t[3] !== tag); return this; }
  // edges used by one triangle only, joined into loops (in the direction of the triangles)
  loops() {
    const e = new Map(); for (const t of this.t) for (let k = 0; k < 3; k++) e.set(t[k] + ',' + t[(k + 1) % 3], [t[k], t[(k + 1) % 3]]);
    const nx = new Map(); for (const [a, b] of e.values()) if (!e.has(b + ',' + a)) nx.set(a, b);
    const out = []; while (nx.size) { const s = nx.keys().next().value, l = []; let c = s; while (nx.has(c)) { l.push(c); const n = nx.get(c); nx.delete(c); c = n; } out.push(l); }
    return out;
  }
  // close every open rim: straight walls down to y0 and a flat bottom
  closeBelow(y0, tag) {
    for (const l of this.loops()) {
      const low = l.map(i => this.vert([this.v[i].p[0], y0, this.v[i].p[2]], this.v[i].q.slice()));
      for (let i = 0; i < l.length; i++) { const j = (i + 1) % l.length; this.tri(l[j], l[i], low[i], tag); this.tri(l[j], low[i], low[j], tag); }
      const pts = l.map(i => new THREE.Vector2(this.v[i].p[0], this.v[i].p[2]));
      const cw = THREE.ShapeUtils.isClockWise(pts), ps = cw ? pts.slice().reverse() : pts, ix = cw ? low.slice().reverse() : low.slice();
      let f = THREE.ShapeUtils.triangulateShape(ps, []); const N = ps.length;
      { const e = new Set(); for (const t of f) for (let k = 0; k < 3; k++) e.add(t[k] + ',' + t[(k + 1) % 3]).add(t[(k + 1) % 3] + ',' + t[k]); let ok = true; for (let i = 0; i < N; i++) if (!e.has(i + ',' + (i + 1) % N)) ok = false;
        if (!ok) { ix.push(this.vert([pts.reduce((a, q) => a + q.x, 0) / N, y0, pts.reduce((a, q) => a + q.y, 0) / N], this.v[l[0]].q.slice())); f = Array.from({ length: N }, (_, i) => [i, (i + 1) % N, N]); } }   // points in one line: use a fan
      for (const [a, b, c] of f) {
        const t = [ix[a], ix[b], ix[c], tag]; if (this.faceN(t)[1] > 0) [t[0], t[1]] = [t[1], t[0]]; this.t.push(t);
      }
    }
    return this;
  }
  // one BufferGeometry per tag; tags in `flat` get hard-edged faces. extras: attach q as attribute 'q'
  geometries(flat = []) {
    const out = {};
    for (const tag of new Set(this.t.map(t => t[3]))) {
      const ts = this.t.filter(t => t[3] === tag), pos = [], nor = [], idx = [], q = [], src = [];
      const add = (i, n) => { const v = this.v[i]; pos.push(...v.p); nor.push(...(n ?? v.n)); q.push(v.q); src.push(i); return pos.length / 3 - 1; };
      if (flat.includes(tag)) for (const t of ts) { const n = this.faceN(t), l = Math.hypot(...n); if (l < 1e-10) { for (let k = 0; k < 3; k++) idx.push(add(t[k], [0, 1, 0])); continue; } const m = n.map(x => x / l); for (let k = 0; k < 3; k++) idx.push(add(t[k], m)); }
      else { const map = new Map(); for (const t of ts) for (let k = 0; k < 3; k++) { if (!map.has(t[k])) map.set(t[k], add(t[k])); idx.push(map.get(t[k])); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
      g.userData.q = q; out[tag] = g;
    }
    return out;
  }
  // every edge must be shared by exactly two triangles: true for a closed solid
  openEdges() { const e = new Map(); for (const t of this.t) for (let k = 0; k < 3; k++) { const a = t[k], b = t[(k + 1) % 3], K = a < b ? a + ',' + b : b + ',' + a; e.set(K, (e.get(K) ?? 0) + 1); } let n = 0; for (const c of e.values()) if (c % 2) n++; return n; }
}

// ---------------------------------------------------------------- surface nets: turns a solid given by a
// distance-like function (negative inside) into a closed mesh
export function surfaceNets(f, min, max, h, blur = true) {
  min = min.map(x => x - 2 * h); max = max.map(x => x + 2 * h);   // empty cells all round, so the shape always closes
  const n = [0, 1, 2].map(k => Math.ceil((max[k] - min[k]) / h) + 1), id = (i, j, k) => i + n[0] * (j + n[1] * k);
  const val = new Float32Array(n[0] * n[1] * n[2]);
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) {
    const edge = i === 0 || j === 0 || k === 0 || i === n[0] - 1 || j === n[1] - 1 || k === n[2] - 1;
    let v = f(min[0] + i * h, min[1] + j * h, min[2] + k * h); if (v === 0) v = 1e-5; val[id(i, j, k)] = edge ? Math.max(v, 0.3 * h) : v;
  }
  if (blur) for (let ax = 0; ax < 3; ax++) {                  // soften the field, so no one-cell pits or tunnels are left
    const c = val.slice(), st = [1, n[0], n[0] * n[1]][ax];
    for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) { const q = id(i, j, k), v = (c[q - st] + 2 * c[q] + c[q + st]) / 4; val[q] = v === 0 ? 1e-5 : v; }
  }
  const s = new Surf(), vi = new Map();
  const cellV = (i, j, k) => {
    const K = id(i, j, k); if (vi.has(K)) return vi.get(K);
    let c = 0, x = 0, y = 0, z = 0;
    const V8 = (a, b, d) => val[id(i + a, j + b, k + d)];
    const E = [[0, 0, 0, 1, 0, 0], [0, 1, 0, 1, 1, 0], [0, 0, 1, 1, 0, 1], [0, 1, 1, 1, 1, 1], [0, 0, 0, 0, 1, 0], [1, 0, 0, 1, 1, 0], [0, 0, 1, 0, 1, 1], [1, 0, 1, 1, 1, 1], [0, 0, 0, 0, 0, 1], [1, 0, 0, 1, 0, 1], [0, 1, 0, 0, 1, 1], [1, 1, 0, 1, 1, 1]];
    for (const [a, b, d, e, g, l] of E) { const p = V8(a, b, d), q = V8(e, g, l); if ((p < 0) !== (q < 0)) { const t = p / (p - q); x += a + (e - a) * t; y += b + (g - b) * t; z += d + (l - d) * t; c++; } }
    const v = s.vert([min[0] + (i + x / c) * h, min[1] + (j + y / c) * h, min[2] + (k + z / c) * h]); vi.set(K, v); return v;
  };
  const quad = (a, b, c, d, flip) => {
    // split along the shorter diagonal
    const P = i => s.v[i].p, D = (u, w) => Math.hypot(P(u)[0] - P(w)[0], P(u)[1] - P(w)[1], P(u)[2] - P(w)[2]);
    let q = flip ? [a, d, c, b] : [a, b, c, d];
    if (D(q[0], q[2]) <= D(q[1], q[3])) { s.tri(q[0], q[1], q[2], 'a'); s.tri(q[0], q[2], q[3], 'a'); } else { s.tri(q[1], q[2], q[3], 'a'); s.tri(q[1], q[3], q[0], 'a'); }
  };
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const v = val[id(i, j, k)] < 0;
    if (v !== val[id(i + 1, j, k)] < 0) quad(cellV(i, j - 1, k - 1), cellV(i, j, k - 1), cellV(i, j, k), cellV(i, j - 1, k), !v);
    if (v !== val[id(i, j + 1, k)] < 0) quad(cellV(i - 1, j, k - 1), cellV(i - 1, j, k), cellV(i, j, k), cellV(i, j, k - 1), !v);
    if (v !== val[id(i, j, k + 1)] < 0) quad(cellV(i - 1, j - 1, k), cellV(i, j - 1, k), cellV(i, j, k), cellV(i - 1, j, k), !v);
  }
  return s.normals();
}
let MS = null;
export async function loadSimplifier() { const m = await import('meshoptimizer'); MS = m.MeshoptSimplifier; await MS.ready; }
// fewer triangles, same shape (meshoptimizer); keeps a closed solid closed
export function simplify(s, ratio, err = 0.02) {
  const pos = new Float32Array(s.v.length * 3); s.v.forEach((v, i) => pos.set(v.p.map((x, k) => x + 4e-4 * (hash3(i, k, 7) - 0.5)), i * 3));   // no two corners on one spot, which would tear the mesh
  const idx = new Uint32Array(s.t.flatMap(t => t.slice(0, 3)));
  const [res] = MS.simplify(idx, pos, 3, Math.floor(s.t.length * ratio) * 3, err, []);
  const o = new Surf(), map = new Map(), g = i => { if (!map.has(i)) map.set(i, o.vert(s.v[i].p.slice(), s.v[i].q)); return map.get(i); };
  for (let i = 0; i < res.length; i += 3) o.tri(g(res[i]), g(res[i + 1]), g(res[i + 2]), 'a');
  return o.normals();
}

// ---------------------------------------------------------------- Piece: like Prop in common.mjs, plus meshes with
// their own morph targets (for sway and flowing water)
export class Piece {
  constructor(set, id, name, desc, extra = {}) {
    Object.assign(this, { set, id, name, desc, extra }); this.mount = 'floor';
    this.parts = new Map(); this.own = []; this.clips = []; this.sockets = []; this.solids = [];
    this.groups = new Map([[null, { pivot: V(0, 0, 0), parent: null }]]); this.cur = null; this.swayFn = null; this.off = V(0, 0, 0);
  }
  part(name, pivot, fn) { this.groups.set(name, { pivot: pivot.clone(), parent: this.cur }); const p = this.cur; this.cur = name; fn(); this.cur = p; }
  add(mat, geo, matrix) {
    for (const k of Object.keys(geo.attributes)) if (k !== 'position' && k !== 'normal') geo.deleteAttribute(k);
    if (!geo.index) { const n = geo.attributes.position.count, i = []; for (let k = 0; k < n; k++) i.push(k); geo.setIndex(i); }
    if (matrix) geo.applyMatrix4(matrix); if (!geo.attributes.normal) geo.computeVertexNormals();
    const key = (this.cur ?? '') + '|' + mat.uuid; if (!this.parts.has(key)) this.parts.set(key, { group: this.cur, mat, geos: [] });
    this.parts.get(key).geos.push(geo); return geo;
  }
  addSurf(s, mats, flat = [], solidName = null) {           // a Surf with one material per tag; solids are checked for holes
    if (solidName) this.solids.push([solidName, s]);
    const g = s.geometries(flat); for (const k in g) { if (!mats[k]) throw new Error(this.id + ': no material for ' + k); this.add(mats[k], g[k]); }
  }
  // a mesh with named morph targets. targets: [{ name, pos: Float32Array of offsets, nor?: offsets }]
  mesh(name, mat, geo, targets) { this.own.push({ name, mat, geo, targets, group: this.cur }); }
  clip(name, tracks, o = {}) { this.clips.push({ name, tracks: tracks.flat(), loop: !!o.loop }); }
  // sway: every merged mesh gets the three targets Lean, FlutterA, FlutterB from fn(x, y, z) -> [lean3, a3, b3]
  sway(fn, groups = [null]) { this.swayFn = fn; this.swayGroups = groups; }
  // move everything so that the footprint is centred on x = z = 0
  centre() {
    const bb = new THREE.Box3(); this.each(g => { g.computeBoundingBox(); bb.union(g.boundingBox); });
    const d = V(-(bb.min.x + bb.max.x) / 2, 0, -(bb.min.z + bb.max.z) / 2); this.off.add(d);
    this.each(g => g.translate(d.x, 0, d.z)); for (const [k, g] of this.groups) if (k !== null) g.pivot.add(d); return d;
  }
  each(fn) { for (const { geos } of this.parts.values()) geos.forEach(fn); this.own.forEach(o => fn(o.geo)); }
  nodeName(g) { return g === null ? this.id : this.id + '_' + g; }
  object(prefix = false) {
    const root = new THREE.Group(); root.name = this.id;
    root.userData = { name: this.name, set: this.set, description: this.desc, ...this.extra, animations: this.clips.map(c => c.name), loops: this.clips.filter(c => c.loop).map(c => c.name) };
    const nodes = new Map([[null, root]]), swayed = [], byName = new Map();
    for (const [k, g] of this.groups) { if (k === null) continue; const n = new THREE.Group(); n.name = this.nodeName(k); n.position.copy(g.pivot).sub(this.groups.get(g.parent).pivot); nodes.get(g.parent).add(n); nodes.set(k, n); }
    for (const { group, mat, geos } of this.parts.values()) {
      const g = mergeGeometries(geos.map(x => { const y = x.clone(); y.userData = {}; return y; }), false), pv = this.groups.get(group).pivot;
      const sw = this.swayFn && this.swayGroups.includes(group);
      if (sw) {
        const p = g.attributes.position, D = [0, 1, 2].map(() => new Float32Array(p.count * 3)); let big = 0;
        for (let i = 0; i < p.count; i++) { const r = this.swayFn(p.getX(i), p.getY(i), p.getZ(i)); r.forEach((v, k) => { D[k].set(v, i * 3); big = Math.max(big, Math.hypot(...v)); }); }
        if (big > 1e-3) { g.morphAttributes.position = D.map(d => new THREE.Float32BufferAttribute(d, 3)); g.morphTargetsRelative = true; }
      }
      g.translate(-pv.x, -pv.y, -pv.z);
      const m = new THREE.Mesh(g, mat); m.name = this.id + '_' + (group ?? 'body') + '_' + mat.name;
      if (g.morphAttributes.position) { m.updateMorphTargets(); m.morphTargetDictionary = { Lean: 0, FlutterA: 1, FlutterB: 2 }; swayed.push(m); }
      nodes.get(group).add(m);
    }
    for (const o of this.own) {
      const g = o.geo.clone(); g.userData = {}; const pv = this.groups.get(o.group).pivot;
      g.morphAttributes.position = o.targets.map(t => new THREE.Float32BufferAttribute(t.pos, 3)); g.morphTargetsRelative = true;
      if (o.targets.every(t => t.nor)) g.morphAttributes.normal = o.targets.map(t => new THREE.Float32BufferAttribute(t.nor, 3));
      g.translate(-pv.x, -pv.y, -pv.z);
      const m = new THREE.Mesh(g, o.mat); m.name = this.id + '_' + o.name; m.updateMorphTargets(); m.morphTargetDictionary = Object.fromEntries(o.targets.map((t, i) => [t.name, i]));
      nodes.get(o.group).add(m); byName.set(o.name, m);
    }
    const clips = this.clips.map(c => {
      const tr = [];
      for (const t of c.tracks) {
        if (t.type === 'sway') { for (const m of swayed) tr.push(new THREE.NumberKeyframeTrack(m.name + '.morphTargetInfluences', t.times, t.values.flat())); continue; }
        if (t.type === 'weights') { const m = byName.get(t.mesh); if (!m) throw new Error(this.id + ': no mesh ' + t.mesh); tr.push(new THREE.NumberKeyframeTrack(m.name + '.morphTargetInfluences', t.times, t.values.flat())); continue; }
        const node = nodes.get(t.group); if (!node) throw new Error(`${this.id}: clip ${c.name} names unknown part ${t.group}`);
        if (t.type === 'rot') tr.push(new THREE.QuaternionKeyframeTrack(node.name + '.quaternion', t.times, t.values.flatMap(e => new THREE.Quaternion().setFromEuler(new THREE.Euler(...e)).toArray())));
        else if (t.type === 'rotq') tr.push(new THREE.QuaternionKeyframeTrack(node.name + '.quaternion', t.times, t.values.flat()));
        else if (t.type === 'pos') tr.push(new THREE.VectorKeyframeTrack(node.name + '.position', t.times, t.values.flatMap(e => [node.position.x + e[0], node.position.y + e[1], node.position.z + e[2]])));
        else if (t.type === 'scl') tr.push(new THREE.VectorKeyframeTrack(node.name + '.scale', t.times, t.values.flatMap(e => Array.isArray(e) ? e : [e, e, e])));
      }
      return new THREE.AnimationClip(prefix ? this.id + '_' + c.name : c.name, -1, tr);
    });
    return { root, clips };
  }
}
// two-target wave: weights cos and sin over a loop, `turns` waves in `dur` seconds
export function waveTrack(mesh, dur, turns, amp = 1, n = 16) {
  const N = n * turns, times = [], values = []; for (let i = 0; i <= N; i++) { const a = i / N * turns * TAU; times.push(dur * i / N); values.push([amp * Math.cos(a), amp * Math.sin(a)]); }
  return { type: 'weights', mesh, times, values };
}
// flipbook of K poses played `turns` times in `dur` seconds; pose K looks the same as the rest pose
export function flipTrack(mesh, K, dur, turns) {
  const times = [], values = [], z = () => new Array(K).fill(0), one = dur / turns;
  for (let c = 0; c < turns; c++) for (let k = 0; k <= K; k++) { const w = z(); if (k) w[k - 1] = 1; times.push(c * one + k / K * one + (k === 0 && c ? 1e-4 : 0)); values.push(w); }
  return { type: 'weights', mesh, times, values };
}
export function swayTrack(dur, n, f) { const times = [], values = []; for (let i = 0; i <= n; i++) { times.push(dur * i / n); values.push(f(i / n)); } return { type: 'sway', times, values }; }

// ---------------------------------------------------------------- shapes
// lumpy ball (tree crowns, bushes); d = detail
export function ball(rx, ry, rz, d, amp, seed, freq = 1.6) {
  const g = mergeVertices(new THREE.IcosahedronGeometry(1, d).deleteAttribute('uv').deleteAttribute('normal'), 1e-4), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const b = 1 + amp * (1 - 2 * Math.abs(noise(x * freq + seed, y * freq + seed * 1.7, z * freq - seed)) * 1.3) * 0.8;
    if (y < 0) y *= 0.72; p.setXYZ(i, x * rx * b, y * ry * b, z * rz * b);
  }
  g.computeVertexNormals(); return g;
}
// hard-edged stone: a cut-up ball
export function stone(w, h, d, seed, detail = 1) {
  const r = rng(Math.floor(seed * 7919) + 3), planes = []; for (let i = 0; i < 7; i++) { const n = V(r() - 0.5, (r() - 0.35) * 0.9, r() - 0.5).normalize(); planes.push([n, 0.62 + r() * 0.25]); }
  const g = mergeVertices(new THREE.IcosahedronGeometry(1, detail).deleteAttribute('uv').deleteAttribute('normal'), 1e-4), p = g.attributes.position, q = V(0, 0, 0);
  for (let i = 0; i < p.count; i++) {
    q.fromBufferAttribute(p, i); q.multiplyScalar(1 + 0.12 * noise(q.x * 2 + seed, q.y * 2, q.z * 2 + seed));
    for (const [n, k] of planes) { const e = q.dot(n) - k; if (e > 0) q.addScaledVector(n, -e); }
    p.setXYZ(i, q.x * w / 2 * 1.2, q.y * h / 2 * 1.2, q.z * d / 2 * 1.2);
  }
  const o = g.toNonIndexed(); o.computeVertexNormals(); return o;
}
// tuft of grass blades (flat, two-sided material) or reeds
export function tuft(r, n, h, w, spread) {
  const pos = [], nor = [];
  for (let i = 0; i < n; i++) {
    const a = r() * TAU, l = h * (0.7 + r() * 0.5), b = a + (r() - 0.5), s = spread * (0.4 + r() * 0.8), x0 = Math.cos(a) * w * 1.2, z0 = Math.sin(a) * w * 1.2, px = -Math.sin(b) * w, pz = Math.cos(b) * w;
    const mx = x0 + Math.cos(a) * s * 0.35, mz = z0 + Math.sin(a) * s * 0.35, tx = x0 + Math.cos(a) * s, tz = z0 + Math.sin(a) * s;
    const A = [x0 - px, -0.05, z0 - pz], B = [x0 + px, -0.05, z0 + pz], C = [mx - px * 0.7, l * 0.55, mz - pz * 0.7], D = [mx + px * 0.7, l * 0.55, mz + pz * 0.7], E = [tx, l, tz];
    for (const t of [[A, B, D], [A, D, C], [C, D, E]]) for (const v of t) { pos.push(...v); nor.push(Math.cos(a) * 0.35, 0.93, Math.sin(a) * 0.35); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return g;
}
export const triCount = g => (g.index ? g.index.count : g.attributes.position.count) / 3;
