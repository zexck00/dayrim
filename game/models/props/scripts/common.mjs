// Shared helpers for the Dayrim props (same method as the lamp posts' build3d.mjs).
// Units are metres, y is up, front faces +Z. Needs npm package "three" 0.170.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TessellateModifier } from 'three/examples/jsm/modifiers/TessellateModifier.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export { THREE };
export const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
export const TAU = Math.PI * 2;

// ---------------------------------------------------------------- materials (shared look per name)
const matCache = new Map();
export function M(name, color, o = {}) {
  const key = name + ':' + color + ':' + JSON.stringify(o);
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({
    name, color, metalness: o.metal ?? 0, roughness: o.rough ?? 0.6,
    emissive: o.emissive ?? 0x000000, emissiveIntensity: o.ei ?? 1,
    transparent: !!o.opacity, opacity: o.opacity ?? 1,
    side: o.double ? THREE.DoubleSide : THREE.FrontSide,
  });
  if (o.opacity) m.depthWrite = false;
  matCache.set(key, m);
  return m;
}
export const GLASS = (tint = 0xfff1d0) => M('glass', tint, { opacity: 0.28, rough: 0.05, double: true });

// ---------------------------------------------------------------- prop builder
// Moving parts: L.part(name, pivot, () => { ...L.add(...)... }) puts what is added inside into a child node
// named <id>_<name>, placed at pivot (world coords), so it can turn or slide in an animation clip.
// L.clip(name, tracks, { loop }) adds an animation clip; tracks come from rot(), pos(), scl(), mor() below.
export class Prop {
  constructor(set, id, name, desc, o = {}) {
    this.set = set; this.id = id; this.name = name; this.desc = desc;
    this.mount = o.mount ?? 'floor'; this.extra = o.extra ?? {};
    this.parts = new Map(); this.sockets = []; this.clips = []; this.morphs = new Map();
    this.groups = new Map([[null, { pivot: V(0, 0, 0), parent: null }]]); this.cur = null;
  }
  part(name, pivot, fn) {
    this.groups.set(name, { pivot: pivot.clone(), parent: this.cur });
    const prev = this.cur; this.cur = name; fn(); this.cur = prev;
  }
  add(mat, geo, matrix) {
    for (const k of Object.keys(geo.attributes)) if (k !== 'position' && k !== 'normal') geo.deleteAttribute(k);
    if (!geo.index) {
      const n = geo.attributes.position.count, idx = []; for (let i = 0; i < n; i++) idx.push(i); geo.setIndex(idx);
    }
    if (matrix) geo.applyMatrix4(matrix);
    if (!geo.attributes.normal) geo.computeVertexNormals();
    const key = (this.cur ?? '') + '|' + mat.uuid;
    if (!this.parts.has(key)) this.parts.set(key, { group: this.cur, mat, geos: [] });
    this.parts.get(key).geos.push(geo);
    return geo;
  }
  socket(name, p, h) { this.sockets.push({ name, p, h, group: this.cur }); }
  // after building: move the pieces whose bounding-box centre passes test(c, box, materialName) into a new part
  take(name, pivot, test, parent = null) {
    this.groups.set(name, { pivot: pivot.clone(), parent });
    for (const [key, pt] of [...this.parts]) {
      if (pt.group !== parent) continue;
      const keep = [], move = [];
      for (const g of pt.geos) { g.computeBoundingBox(); const c = g.boundingBox.getCenter(new THREE.Vector3()); (test(c, g.boundingBox, pt.mat.name) ? move : keep).push(g); }
      if (!move.length) continue;
      if (keep.length) pt.geos = keep; else this.parts.delete(key);
      const k2 = name + '|' + pt.mat.uuid;
      if (!this.parts.has(k2)) this.parts.set(k2, { group: name, mat: pt.mat, geos: [] });
      this.parts.get(k2).geos.push(...move);
    }
    for (const s of this.sockets) if (s.group === parent && test(s.p, null, 'socket')) s.group = name;
  }
  // morph target "Pressed" on every mesh of a part: fn(x, y, z) -> [dx, dy, dz] in world coords
  morph(group, fn, maxEdge = 0.07) {
    this.morphs.set(group, fn);
    // split long edges of the upward faces, so a morph can bend them (a box's top has only its 4 corners otherwise)
    const tm = new TessellateModifier(maxEdge, 8);
    const split = g => {
      g = g.index ? g.toNonIndexed() : g;
      const p = g.attributes.position, up = [], rest = [], a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
      for (let i = 0; i < p.count; i += 3) {
        a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
        const n = new THREE.Vector3().crossVectors(b.clone().sub(a), c.clone().sub(a)).normalize();
        (n.y > 0.3 ? up : rest).push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
      }
      const mk = arr => { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); return q; };
      const parts = [];
      if (up.length) parts.push(tm.modify(mk(up)));
      if (rest.length) parts.push(mk(rest));
      let t = parts.length > 1 ? mergeGeometries(parts.map(q => { for (const k of Object.keys(q.attributes)) if (k !== 'position') q.deleteAttribute(k); return q; })) : parts[0];
      for (const k of Object.keys(t.attributes)) if (k !== 'position') t.deleteAttribute(k);
      t = mergeVertices(t, 1e-4); t.computeVertexNormals(); return t;
    };
    for (const pt of this.parts.values()) if (pt.group === group) pt.geos = pt.geos.map(split);
  }
  clip(name, tracks, o = {}) { this.clips.push({ name, tracks: tracks.flat(), loop: !!o.loop }); }
  // wall pieces: move so the back sits on z = 0, the bottom on y = 0 and the piece is centred on x
  normalizeWall() {
    const bb = new THREE.Box3();
    for (const { geos } of this.parts.values()) for (const g of geos) { g.computeBoundingBox(); bb.union(g.boundingBox); }
    const d = new THREE.Vector3(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -bb.min.z);
    for (const { geos } of this.parts.values()) for (const g of geos) g.translate(d.x, d.y, d.z);
    for (const s of this.sockets) s.p.add(d);
    for (const [k, g] of this.groups) if (k !== null) g.pivot.add(d);
  }
  nodeName(g) { return g === null ? this.id : this.id + '_' + g; }
  object(prefixClips = false) {
    const root = new THREE.Group(); root.name = this.id;
    root.userData = { name: this.name, set: this.set, description: this.desc, mount: this.mount, ...this.extra,
      animations: this.clips.map(c => c.name), loops: this.clips.filter(c => c.loop).map(c => c.name) };
    const nodes = new Map([[null, root]]);
    for (const [k, g] of this.groups) {
      if (k === null) continue;
      const n = new THREE.Group(); n.name = this.nodeName(k);
      n.position.copy(g.pivot).sub(this.groups.get(g.parent).pivot);
      nodes.get(g.parent).add(n); nodes.set(k, n);
    }
    const meshesOf = new Map();
    for (const { group, mat, geos } of this.parts.values()) {
      const g = mergeGeometries(geos, false);
      const pv = this.groups.get(group).pivot;
      const fn = this.morphs.get(group);
      if (fn) {
        const p = g.attributes.position, d = new Float32Array(p.count * 3);
        for (let i = 0; i < p.count; i++) { const [dx, dy, dz] = fn(p.getX(i), p.getY(i), p.getZ(i)); d[3 * i] = dx; d[3 * i + 1] = dy; d[3 * i + 2] = dz; }
        g.morphAttributes.position = [new THREE.Float32BufferAttribute(d, 3)];
        g.morphTargetsRelative = true;
      }
      g.translate(-pv.x, -pv.y, -pv.z); g.computeBoundingBox();
      const mesh = new THREE.Mesh(g, mat); mesh.name = this.id + '_' + (group ?? 'body') + '_' + mat.name;
      if (fn) { mesh.updateMorphTargets(); mesh.morphTargetDictionary = { Pressed: 0 }; mesh.morphTargetInfluences = [0]; }
      nodes.get(group).add(mesh);
      if (!meshesOf.has(group)) meshesOf.set(group, []);
      meshesOf.get(group).push(mesh);
    }
    for (const s of this.sockets) {
      const o = new THREE.Object3D(); o.name = s.name; o.position.copy(s.p).sub(this.groups.get(s.group).pivot); o.userData = { flameHeight: s.h };
      nodes.get(s.group).add(o); nodes.set('socket:' + s.name, o);
    }
    const clips = this.clips.map(c => {
      const tracks = [];
      for (const t of c.tracks) {
        const node = nodes.get(t.group);
        if (!node) throw new Error(`${this.id}: clip ${c.name} names unknown part ${t.group}`);
        if (t.type === 'rot') {
          const v = []; for (const e of t.values) v.push(...new THREE.Quaternion().setFromEuler(new THREE.Euler(e[0], e[1], e[2])).toArray());
          tracks.push(new THREE.QuaternionKeyframeTrack(node.name + '.quaternion', t.times, v));
        } else if (t.type === 'rotq') {
          tracks.push(new THREE.QuaternionKeyframeTrack(node.name + '.quaternion', t.times, t.values.flat()));
        } else if (t.type === 'pos') {
          const v = []; for (const e of t.values) v.push(node.position.x + e[0], node.position.y + e[1], node.position.z + e[2]);
          tracks.push(new THREE.VectorKeyframeTrack(node.name + '.position', t.times, v));
        } else if (t.type === 'scl') {
          const v = []; for (const e of t.values) v.push(...(Array.isArray(e) ? e : [e, e, e]));
          tracks.push(new THREE.VectorKeyframeTrack(node.name + '.scale', t.times, v));
        } else if (t.type === 'mor') {
          for (const m of meshesOf.get(t.group) ?? []) if (m.morphTargetInfluences) tracks.push(new THREE.NumberKeyframeTrack(m.name + '.morphTargetInfluences', t.times, t.values));
        }
      }
      return new THREE.AnimationClip(prefixClips ? this.id + '_' + c.name : c.name, -1, tracks);
    });
    return { root, clips };
  }
}
// ---- animation track helpers. keys: [[time, value], ...]; values are offsets from rest
// (rot: euler [x, y, z] radians, pos: [dx, dy, dz] metres, scl: number or [x, y, z], mor: 0..1).
// ease() fills smooth in-between keys so a clip starts and stops gently.
export function ease(keys, steps = 4) {
  const out = [];
  for (let i = 0; i < keys.length - 1; i++) {
    let [t0, a] = keys[i], [t1, b] = keys[i + 1];
    if (Array.isArray(a) !== Array.isArray(b)) { if (!Array.isArray(a)) a = [a, a, a]; if (!Array.isArray(b)) b = [b, b, b]; }
    for (let k = 0; k < steps; k++) {
      const u = k / steps, w = u * u * (3 - 2 * u);
      out.push([t0 + (t1 - t0) * u, Array.isArray(a) ? a.map((x, j) => x + (b[j] - x) * w) : a + (b - a) * w]);
    }
  }
  out.push(keys[keys.length - 1]);
  return out;
}
const tr = type => (group, keys, smooth = true) => { const k = smooth ? ease(keys) : keys; return { type, group, times: k.map(x => x[0]), values: k.map(x => x[1]) }; };
export const rot = tr('rot'), pos = tr('pos'), scl = tr('scl'), mor = tr('mor');
// turn about any axis (a Vector3) by the angles in keys
export function rotAxis(group, axis, keys, smooth = true) {
  const k = smooth ? ease(keys) : keys, a = axis.clone().normalize();
  return { type: 'rotq', group, times: k.map(x => x[0]), values: k.map(x => new THREE.Quaternion().setFromAxisAngle(a, x[1]).toArray()) };
}
// a looping wave: n samples of f(phase 0..1) over dur seconds
export function loopKeys(dur, n, f) { const out = []; for (let i = 0; i <= n; i++) out.push([dur * i / n, f(i / n)]); return out; }
// sockets as a part name, for flame grow and shrink
export const sock = name => 'socket:' + name;
// open/close pairs: the same motion forwards and backwards
export function openClose(L, open, close, make, dur = 0.8) {
  L.clip(open, make(dur, false)); L.clip(close, make(dur, true));
}
export const fwd = (rev, a, b) => rev ? [b, a] : [a, b];

// helpers -----------------------------------------------------------------
export const T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
export const R = (x, y, z) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(x, y, z));
export const S = (x, y, z) => new THREE.Matrix4().makeScale(x, y, z);
export const mul = (...ms) => ms.reduce((a, b) => a.multiply(b), new THREE.Matrix4());

// lathe from [r, y] pairs (bottom to top)
export function lathe(prof, seg = 24, phase = 0) {
  // a profile drawn from the top down would face inwards, so turn it round
  const up = prof.reduce((s, [r, y], i) => i ? s + (y - prof[i - 1][1]) * (r * r + r * prof[i - 1][0] + prof[i - 1][0] ** 2) : 0, 0); if (up < 0) prof = [...prof].reverse();
  const g = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.0001), y)), seg, phase);
  return g;
}
export function cyl(r0, r1, y0, y1, seg = 16) { return lathe([[0, y0], [r0, y0], [r1, y1], [0, y1]], seg); }
export function sphere(r, ws = 20, hs = 14) { return new THREE.SphereGeometry(r, ws, hs); }
export function box(x, y, z) { return new THREE.BoxGeometry(x, y, z); }
export function torus(R0, r, rs = 8, ts = 24, arc = TAU) { return new THREE.TorusGeometry(R0, r, rs, ts, arc); }

// sweep a cross-section along a curve through pts.
// opts: r (number or fn(t)), rx/ry fns for elliptic section, shape(a,t) multiplier, twist (radians over length),
// side: fixed Vector3 to orient the section (major axis = rx along side), n: samples, rs: radial segments, caps
export function sweep(pts, opts = {}) {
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
export const taper = (a, b, e = 1) => t => a + (b - a) * Math.pow(t, e);
// small seeded random
export function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// chain of links between two points (vertical)
export function chain(L, mat, x, y0, y1, z = 0, r = 0.022) {
  const n = Math.max(2, Math.round((y0 - y1) / (r * 2.6)));
  for (let i = 0; i < n; i++) {
    const y = y0 - (i + 0.5) * (y0 - y1) / n;
    L.add(mat, torus(r, r * 0.28, 6, 12), mul(T(x, y, z), R(0, i % 2 ? Math.PI / 2 : 0, 0), S(0.75, 1.2, 1)));
  }
}
// thin ribs along the edges of an n-sided lathe frustum (r measured to corners)
export function ribs(L, mat, n, r0, y0, r1, y1, cx = 0, cz = 0, rr = 0.012, phase = 0) {
  for (let i = 0; i < n; i++) {
    const a = phase + i / n * TAU, s = Math.sin(a), c = Math.cos(a);
    L.add(mat, sweep([V(cx + r0 * s, y0, cz + r0 * c), V(cx + r1 * s, y1, cz + r1 * c)], { r: rr, rs: 6, n: 2 }));
  }
}
// leaf: a flat pointed ribbon from p along dir
export function leaf(L, mat, p, dir, len, wid, up = V(0, 1, 0)) {
  dir = dir.clone().normalize();
  const side = new THREE.Vector3().crossVectors(dir, up).normalize();
  if (side.length() < 0.1) side.set(1, 0, 0);
  const mid = p.clone().addScaledVector(dir, len * 0.5).addScaledVector(up, len * 0.12);
  const tip = p.clone().addScaledVector(dir, len).addScaledVector(up, -len * 0.05);
  L.add(mat, sweep([p, mid, tip], { side, rx: t => wid * Math.sin(Math.PI * Math.min(1, 0.15 + t * 0.95)) + 0.002, ry: () => 0.006, rs: 10, n: 16 }));
}


// ---------------------------------------------------------------- extra helpers for props
export function rbox(w, h, d, r = 0.03, seg = 2) { return new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4)); }
// box centred at x,y,z
export function bx(L, mat, w, h, d, x, y, z, rot) { return L.add(mat, box(w, h, d), rot ? mul(T(x, y, z), rot) : T(x, y, z)); }
// rounded box centred at x,y,z
export function rbx(L, mat, w, h, d, r, x, y, z, rot) { return L.add(mat, rbox(w, h, d, r), rot ? mul(T(x, y, z), rot) : T(x, y, z)); }
// 2D shape (points [x,y]) extruded along z by depth, back face at z0
export function extrude(pts, depth, z0 = 0, bevel = 0) {
  const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 16 });
  g.translate(0, 0, z0 + (bevel > 0 ? bevel : 0));
  return g;
}
export function shapeGeo(shape, depth, z0 = 0, bevel = 0) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 20 });
  g.translate(0, 0, z0 + (bevel > 0 ? bevel : 0));
  return g;
}
// turned leg from y0 to y1 (lathe), radius r, with beads
export function turnedLeg(r, y0, y1, seg = 12) {
  const h = y1 - y0, P = (k, rr) => [rr, y0 + h * k];
  return lathe([[0, y0], P(0, r * 0.75), P(0.06, r * 0.9), P(0.12, r * 0.7), P(0.4, r * 0.85), P(0.5, r * 1.1), P(0.56, r * 0.8), P(0.8, r * 0.9), P(0.86, r * 1.15), P(0.9, r), P(1, r), [0, y1]], seg);
}
// book standing on y=0, thickness t (x), height h (y), depth d (z), spine on +Z
export function book(L, cover, pages, band, t, h, d, matrix) {
  const c = Math.min(0.006, t * 0.15), parts = [];
  parts.push([cover, box(c, h, d), T(-t / 2 + c / 2, h / 2, 0)]);
  parts.push([cover, box(c, h, d), T(t / 2 - c / 2, h / 2, 0)]);
  parts.push([cover, rbox(t, h, 0.012, 0.005), T(0, h / 2, d / 2 - 0.006)]);
  parts.push([pages, box(t - 2 * c, h - 0.012, d - 0.014), T(0, h / 2, -0.004)]);
  if (band) for (const k of [0.18, 0.82]) parts.push([band, box(t * 1.02, 0.008, 0.004), T(0, h * k, d / 2 + 0.001)]);
  for (const [m, g, mm] of parts) L.add(m, g, matrix ? mm.clone().premultiply(matrix) : mm);
}
// book lying flat (cover on top), spine towards +Z: size w (x), d (z), thickness t (y)
export function flatBook(L, cover, pages, band, w, d, t, matrix) {
  book(L, cover, pages, band, t, w, d, mul(matrix ?? new THREE.Matrix4(), T(0, t / 2, 0), R(0, 0, -Math.PI / 2), T(0, -w / 2, 0)));
}
// open book lying flat: each page w x d, total thickness t, gutter along z at x=0
export function openBook(L, cover, pages, w, d, t, matrix) {
  const m = matrix ?? new THREE.Matrix4();
  L.add(cover, box(2 * w + 0.02, 0.006, d + 0.02), mul(m.clone(), T(0, 0.003, 0)));
  for (const s of [-1, 1]) {
    const pts = [], n = 10;
    for (let i = 0; i <= n; i++) { const k = i / n; pts.push([s * (0.004 + k * w), 0.006 + t * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, k * 1.6 + 0.0)) * (1 - 0.35 * k))]); }
    const sh = [[s * 0.004, 0.006], [s * w, 0.006], ...pts.reverse()];
    if (s < 0) sh.reverse();
    L.add(pages, extrude(sh, d), mul(m.clone(), T(0, 0, -d / 2)));
  }
}
// seeded jitter helper
export const jit = (r, a) => (r() - 0.5) * 2 * a;
