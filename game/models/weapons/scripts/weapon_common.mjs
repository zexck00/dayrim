// Shared helpers for the Dayrim weapons. Builds on nature_common.mjs and common.mjs (nature sets and room props).
// Metres. Hand frame, the same for every weapon: the origin is the middle of the grip, the fist closes round the
// y axis with the thumb towards +y, and +z points forward, away from the holder. So a gun shoots along +z, and a
// blade stands along +y with its cutting edge towards +z. Right hand: its outer side is -x.
import * as THREE from 'three';
import fs from 'fs';
import { TessellateModifier } from 'three/examples/jsm/modifiers/TessellateModifier.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Piece, Surf, simplify, V, T, R, S, M, mul, TAU, clamp, lerp, sm, lathe, sweep, taper } from './nature_common.mjs';
export * from './nature_common.mjs';
export const PI = Math.PI, H = PI / 2, HID = 0.001;

// ---------------------------------------------------------------- materials
export const glow = (n, c, ei = 0.9, e = c) => M(n, c, { rough: 0.5, emissive: e, ei });
export const metal = (n, c, rough = 0.3, m = 0.85) => M(n, c, { metal: m, rough });
export const matte = (n, c, rough = 0.75) => M(n, c, { rough });
export const glass = (n, c, o = 0.35) => M(n, c, { rough: 0.05, opacity: o, double: false });
// the shared colours, so weapons look like one family
export const C = {
  chrome: metal('black_chrome', 0x23262f, 0.22, 0.9), steel: metal('steel', 0xc3ccd8, 0.25), dark: metal('dark_steel', 0x5b6373, 0.35), iron: metal('iron', 0x353a46, 0.5, 0.7),
  gold: metal('gold', 0xf0bd3c, 0.24, 0.9), brass: metal('brass', 0xcf9f45, 0.3), copper: metal('copper', 0xc9713f, 0.3), silver: metal('silver', 0xe6ebf2, 0.18, 0.9),
  walnut: matte('walnut', 0x6b4024), oak: matte('oak', 0xa06c3c), wood: matte('wood_light', 0xd9a765), darkwood: matte('wood_dark', 0x3f2618), leather: matte('leather', 0x7a4a2a), black: matte('black_leather', 0x26232c), rope: matte('rope', 0xc9a876),
  bone: matte('bone', 0xeadfc4, 0.6), boneD: matte('bone_shade', 0xc2b08c, 0.7), ink: matte('ink', 0x14121a, 0.8), rubber: matte('rubber', 0x2c2f38, 0.9), white: matte('white', 0xf4f3ee, 0.5), red: matte('red_paint', 0xd2312b, 0.4),
};
// one colour family per element
export const EL = { shock: 0x4fd2ff, bleed: 0xff2d3f, holy: 0xffd95e, toxin: 0x7dff3c, soak: 0x2f9dff, void: 0xa04bff, burn: 0xff7a1c, chill: 0x9fe8ff };
export const elGlow = (e, ei = 1) => glow('glow_' + e, EL[e], ei);

// ---------------------------------------------------------------- normals: smooth across gentle bends, crisp at edges,
// large faces weigh most, so flat faces stay flat beside a bevel
export function crease(geo, ang = 0.75) {
  let g = geo.index ? geo.toNonIndexed() : geo; const p = g.attributes.position, n = p.count, at = new Map(), fn = new Float32Array(n), a = V(0, 0), b = V(0, 0), c = V(0, 0), cs = Math.cos(ang);
  const N = []; for (let i = 0; i < n; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); const u = b.clone().sub(a).cross(c.clone().sub(a)), l = u.length(); N.push([u, l > 0 ? u.clone().multiplyScalar(1 / l) : V(0, 1)]); }
  const key = i => Math.round(p.getX(i) * 2e4) + ',' + Math.round(p.getY(i) * 2e4) + ',' + Math.round(p.getZ(i) * 2e4);
  for (let i = 0; i < n; i++) { const k = key(i); if (!at.has(k)) at.set(k, []); at.get(k).push(Math.floor(i / 3)); }
  const out = new Float32Array(n * 3), s = V(0, 0);
  for (let i = 0; i < n; i++) { const f = N[Math.floor(i / 3)]; s.set(0, 0, 0); for (const j of at.get(key(i))) if (N[j][1].dot(f[1]) > cs) s.add(N[j][0]); if (s.lengthSq() < 1e-24) s.copy(f[1]); s.normalize(); out.set([s.x, s.y, s.z], i * 3); }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', p.clone()); o.setAttribute('normal', new THREE.BufferAttribute(out, 3));
  // drop triangles without area, then weld
  const keep = []; for (let i = 0; i < n; i += 3) if (N[i / 3][0].length() > 1e-12) keep.push(i, i + 1, i + 2); o.setIndex(keep); return mergeVertices(o, 1e-6);
}
export const flat = g => crease(g, 0.01);
// cut long edges, so a flat shape can be bent round a curved one
export const tess = (g, e) => { const o = new THREE.BufferGeometry(); o.setAttribute('position', (g.index ? g.toNonIndexed() : g).attributes.position); return new TessellateModifier(e, 8).modify(o); };
const flip = g => { const x = g.index.array; for (let i = 0; i < x.length; i += 3) { const t = x[i]; x[i] = x[i + 1]; x[i + 1] = t; } return g; };

// ---------------------------------------------------------------- Weapon
export class Weapon extends Piece {
  constructor(id, name, desc, o = {}) {
    super('weapons', id, name, desc, o); this.rest = new Map(); this.sfx = ''; this.base = null; this.mirror = false; this.cues = {};
    if (!o.pair) { this.groups.set('move', { pivot: V(0, 0, 0), parent: null }); this.cur = 'move'; }
  }
  // one hand of a pair: fn builds the right hand's piece round 0, 0, 0; the left one is its mirror image
  hand(side, x, fn) {
    this.base = side === 'R' ? T(-x, 0, 0) : mul(T(x, 0, 0), S(-1, 1, 1)); this.mirror = side === 'L'; this.sfx = '_' + side;
    this.groups.set(side, { pivot: V(side === 'R' ? -x : x, 0, 0), parent: null }); this.groups.set('move' + this.sfx, { pivot: V(side === 'R' ? -x : x, 0, 0), parent: side }); this.cur = 'move' + this.sfx; fn(); this.cur = null; this.base = null; this.sfx = ''; this.mirror = false;
  }
  part(name, pivot, fn, rest = 1) { const n = name + this.sfx, p = pivot.clone(); if (this.base) p.applyMatrix4(this.base); this.groups.set(n, { pivot: p, parent: this.cur }); if (rest !== 1) this.rest.set(n, rest); const c = this.cur; this.cur = n; fn(); this.cur = c; }
  add(mat, geo, matrix, ang = 0.75) {
    let g = new THREE.BufferGeometry(); g.setAttribute('position', geo.attributes.position.clone()); if (geo.index) g.setIndex(geo.index.clone());
    if (matrix) g.applyMatrix4(matrix); if (matrix && matrix.determinant() < 0) g = flip(g.index ? g : mergeVertices(g, 0));
    g = crease(g, ang); if (this.base) { g.applyMatrix4(this.base); if (this.mirror) flip(g); }
    const key = (this.cur ?? '') + '|' + mat.uuid; if (!this.parts.has(key)) this.parts.set(key, { group: this.cur, mat, geos: [] }); this.parts.get(key).geos.push(g); return g;
  }
  surf(s, mats, ang = 0.75) { const g = s.geometries(); for (const k in g) { if (!mats[k]) throw new Error(this.id + ': no material for ' + k); const base = this.base; let q = new THREE.BufferGeometry(); q.setAttribute('position', g[k].attributes.position); q.setAttribute('normal', g[k].attributes.normal); q.setIndex(g[k].index); if (base) { q.applyMatrix4(base); if (this.mirror) flip(q); } const key = (this.cur ?? '') + '|' + mats[k].uuid; if (!this.parts.has(key)) this.parts.set(key, { group: this.cur, mat: mats[k], geos: [] }); this.parts.get(key).geos.push(q); } }
  // an empty node. dir: where its +z axis points
  socket(name, p, dir = null, data = {}) { if (this.sockets.some(s => s.name === name + this.sfx)) return; const q = new THREE.Quaternion(); if (dir?.isQuaternion) q.copy(dir); else if (dir) q.setFromUnitVectors(V(0, 0, 1), dir.clone().normalize()); const v = p.clone(); if (this.base) { v.applyMatrix4(this.base); if (this.mirror) { q.y *= -1; q.z *= -1; } } this.sockets.push({ name: name + this.sfx, p: v, q, group: this.cur, data }); }
  // sounds: the words of part 2 of taqi's list that belong to this clip
  clip(name, tracks, o = {}) { this.clips.push({ name, tracks: [tracks].flat(9).filter(Boolean), loop: !!o.loop, hold: !!o.hold, sounds: o.sounds ?? [] }); }
  object(prefix = false) {
    const root = new THREE.Group(); root.name = this.id; const { pair, ...x } = this.extra;
    root.userData = { name: this.name, description: this.desc, ...x, ...(pair ? { pair: true } : {}), animations: this.clips.map(c => c.name), loops: this.clips.filter(c => c.loop).map(c => c.name), holds: this.clips.filter(c => c.hold).map(c => c.name) };
    const nodes = new Map([[null, root]]), byName = new Map(), cp = new Map();
    for (const [k, g] of this.groups) { if (k === null) continue; const n = new THREE.Group(); n.name = this.nodeName(k); n.position.copy(g.pivot).sub(this.groups.get(g.parent).pivot); const s = this.rest.get(k); if (s !== undefined) n.scale.setScalar(s); if (!nodes.has(g.parent)) throw new Error(this.id + ': ' + k + ' before its parent'); nodes.get(g.parent).add(n); nodes.set(k, n); }
    for (const { group, mat, geos } of this.parts.values()) { const g = mergeGeometries(geos, false), pv = this.groups.get(group).pivot; g.translate(-pv.x, -pv.y, -pv.z); const m = new THREE.Mesh(g, mat); m.name = this.nodeName(group ?? 'body') + '_' + mat.name; nodes.get(group).add(m); }
    for (const o of this.own) {
      const g = o.geo.clone(), pv = this.groups.get(o.group).pivot; g.morphAttributes.position = o.targets.map(t => new THREE.Float32BufferAttribute(t.pos, 3)); g.morphTargetsRelative = true; g.translate(-pv.x, -pv.y, -pv.z);
      const m = new THREE.Mesh(g, o.mat); m.name = this.id + '_' + o.name; m.updateMorphTargets(); m.morphTargetDictionary = Object.fromEntries(o.targets.map((t, i) => [t.name, i])); nodes.get(o.group).add(m); byName.set(o.name, m);
    }
    for (const s of this.sockets) { const o = new THREE.Object3D(); o.name = prefix ? this.id + '_' + s.name : s.name; o.position.copy(s.p).sub(this.groups.get(s.group).pivot); o.quaternion.copy(s.q); o.userData = { socket: s.name, ...s.data }; nodes.get(s.group).add(o); nodes.set('socket:' + s.name, o); }
    const clips = this.clips.map(c => {
      const tr = [], seen = new Set();
      for (const t of c.tracks) {
        if (t.type === 'weights') { const m = byName.get(t.mesh); if (!m) throw new Error(this.id + ': no mesh ' + t.mesh); tr.push(new THREE.NumberKeyframeTrack(m.name + '.morphTargetInfluences', t.times, t.values.flat())); continue; }
        const node = nodes.get(t.group); if (!node) throw new Error(`${this.id}: clip ${c.name} names unknown part ${t.group}`);
        const kind = { rot: 'quaternion', rotq: 'quaternion', pos: 'position', scl: 'scale' }[t.type], key = node.name + '.' + kind; if (seen.has(key)) throw new Error(`${this.id}: clip ${c.name} moves ${key} twice`); seen.add(key);
        if (kind === 'quaternion') { const v = t.type === 'rotq' ? t.values.flat() : t.values.flatMap(e => new THREE.Quaternion().setFromEuler(new THREE.Euler(...e)).toArray()); for (let i = 4; i < v.length; i += 4) if (v[i] * v[i - 4] + v[i + 1] * v[i - 3] + v[i + 2] * v[i - 2] + v[i + 3] * v[i - 1] < 0) for (let k = 0; k < 4; k++) v[i + k] *= -1; tr.push(new THREE.QuaternionKeyframeTrack(key, t.times, v)); }
        else if (kind === 'position') tr.push(new THREE.VectorKeyframeTrack(key, t.times, t.values.flatMap(e => [node.position.x + e[0], node.position.y + e[1], node.position.z + e[2]])));
        else tr.push(new THREE.VectorKeyframeTrack(key, t.times, t.values.flatMap(e => (Array.isArray(e) ? e : [e, e, e]).map(x => Math.max(x, HID)))));
      }
      const end = Math.max(...tr.map(t => t.times.at(-1))); for (const [i, t] of tr.entries()) { const last = t.times.at(-1), z = t.values.length / t.times.length; if (last < end - 1e-4) tr[i] = new t.constructor(t.name, [...t.times, end], [...t.values, ...t.values.slice(-z)]); if (t.values.some(v => !Number.isFinite(v))) throw new Error(this.id + ': bad numbers in ' + c.name); t.times.forEach((x, j) => { if (j && x <= t.times[j - 1]) throw new Error(`${this.id}: ${c.name} ${t.name} time runs back`); }); } if (!tr.length) throw new Error(this.id + ': empty clip ' + c.name);
      return new THREE.AnimationClip(prefix ? this.id + '_' + c.name : c.name, end, tr);
    });
    return { root, clips };
  }
}

// ---------------------------------------------------------------- motion
// smooth curve through keys [[t, number or [x, y, z]], ...]; the ends start and stop gently
export function curve(keys, fps = 24) {
  keys = keys.filter((k, i) => i === keys.length - 1 || keys[i + 1][0] > k[0] + 1e-6);
  if (keys.some(k => Array.isArray(k[1]))) keys = keys.map(k => Array.isArray(k[1]) ? k : [k[0], [k[1], k[1], k[1]]]);
  const n = keys.length, arr = Array.isArray(keys[0][1]), v = keys.map(k => arr ? k[1] : [k[1]]), t = keys.map(k => k[0]), d = v[0].length, out = [];
  const m = v.map((x, i) => x.map((_, j) => { if (i === 0 || i === n - 1) return 0; const a = (x[j] - v[i - 1][j]) / (t[i] - t[i - 1]), b = (v[i + 1][j] - x[j]) / (t[i + 1] - t[i]); return a * b <= 0 ? 0 : 2 * a * b / (a + b); }));   // no overshoot
  for (let i = 0; i < n - 1; i++) { const h = t[i + 1] - t[i], k = Math.max(1, Math.round(h * fps)); for (let s = 0; s < k; s++) { const u = s / k, a = 2 * u ** 3 - 3 * u * u + 1, b = u ** 3 - 2 * u * u + u, c = -2 * u ** 3 + 3 * u * u, e = u ** 3 - u * u, q = []; for (let j = 0; j < d; j++) q.push(a * v[i][j] + b * h * m[i][j] + c * v[i + 1][j] + e * h * m[i + 1][j]); out.push([+(t[i] + u * h).toFixed(4), arr ? q : q[0]]); } }
  out.push([t[n - 1], keys[n - 1][1]]); return out;
}
const uniq = keys => keys.filter((k, i) => i === keys.length - 1 || keys[i + 1][0] > k[0] + 1e-6);
const track = type => (group, keys, o = {}) => { const k = o.raw ? uniq(keys) : curve(keys, o.fps); return { type, group, times: k.map(x => x[0]), values: k.map(x => x[1]) }; };
export const rot = track('rot'), pos = track('pos'), scl = track('scl');
export const show = (group, t0, t1, end, big = 1) => ({ type: 'scl', group, ...(k => ({ times: k.map(x => x[0]), values: k.map(x => x[1]) }))([[0, t0 <= 0 ? big : HID], ...(t0 > 0 ? [[t0, HID], [t0 + 0.02, big]] : []), ...(t1 < end ? [[t1, big], [t1 + 0.02, HID]] : []), [end, t1 < end ? HID : big]].filter((x, i, a) => !i || x[0] > a[i - 1][0])) });
export function rotAxis(group, axis, keys, o = {}) { const k = o.raw ? keys : curve(keys, o.fps), a = axis.clone().normalize(); return { type: 'rotq', group, times: k.map(x => x[0]), values: k.map(x => new THREE.Quaternion().setFromAxisAngle(a, x[1]).toArray()) }; }
export const loop = (dur, n, f) => Array.from({ length: n + 1 }, (_, i) => [+(dur * i / n).toFixed(4), f(i / n)]);
export const spin = (group, axis, dur, turns = 1) => rotAxis(group, axis, loop(dur, Math.ceil(12 * Math.abs(turns)), u => TAU * turns * u), { raw: true });
export const hum = (group, dur, turns, amp, base = 1) => scl(group, loop(dur, 16 * turns, u => base + amp * Math.sin(TAU * turns * u)), { raw: true });
// the left hand's version of a track written for the right hand
export const forHand = (side, tracks) => tracks.flat(9).filter(Boolean).map(t => { const o = { ...t, group: t.group + '_' + side }; if (side === 'R') return o; if (t.type === 'pos') o.values = t.values.map(([x, y, z]) => [-x, y, z]); if (t.type === 'rot') o.values = t.values.map(([x, y, z]) => [x, -y, -z]); if (t.type === 'rotq') o.values = t.values.map(([x, y, z, w]) => [x, -y, -z, w]); return o; });
// a move of the whole weapon: keys [[t, [rx, ry, rz], [x, y, z]], ...]
export const go = (keys, o = {}, g = 'move') => [rot(g, keys.map(k => [k[0], k[1]]), o), pos(g, keys.map(k => [k[0], k[2] ?? [0, 0, 0]]), o)];
export const Z3 = [0, 0, 0];
const shake = (t0, t1, r, p, a, n = 10) => Array.from({ length: n }, (_, i) => { const u = (i + 1) / n, s = i % 2 ? 1 : -1; return [+(t0 + (t1 - t0) * u).toFixed(3), r.map((x, k) => x + (u < 1 ? s * a * [1, 0.6, 0.8][k] : 0)), p]; });
// The base set every weapon on the list needs. style sets how the weapon is used; k = size of the movement;
// x: more tracks per clip (moving parts); o.power: parts that swell while charging. Charge ends in a held pose and
// ChargedRelease starts from it.
const STYLE = {
  //          wind up                         strike                         after                          held charge                      release
  chop: { w: [[-0.95, 0.1, 0.12], [0, 0.1, -0.12]], s: [[1.35, -0.1, -0.1], [0, -0.06, 0.22]], a: [[1.6, -0.1, -0.1], [0, -0.14, 0.18]], h: [[-1.35, 0.15, 0.2], [0, 0.16, -0.2]], r: [[1.85, -0.1, -0.1], [0, -0.16, 0.3]], T: [0.16, 0.27, 0.36, 0.62] },
  slash: { w: [[-0.35, -0.7, -0.75], [-0.16, 0.1, -0.08]], s: [[1.25, 0.45, 0.75], [0.12, -0.02, 0.2]], a: [[1.4, 0.95, 0.95], [0.2, -0.08, 0.08]], h: [[-0.6, -0.95, -0.95], [-0.2, 0.14, -0.16]], r: [[1.35, 1.35, 1.0], [0.24, -0.08, 0.16]], T: [0.13, 0.23, 0.31, 0.56] },
  heavy: { w: [[-1.2, 0.05, 0.15], [0, 0.2, -0.16]], s: [[1.5, 0, 0], [0, -0.18, 0.28]], a: [[1.46, 0, 0], [0, -0.15, 0.27]], h: [[-1.7, 0.1, 0.25], [0, 0.26, -0.22]], r: [[1.62, 0, 0], [0, -0.28, 0.34]], T: [0.34, 0.5, 0.62, 1.0] },
  stab: { w: [[1.15, 0, 0], [0, 0, -0.2]], s: [[1.5, 0, 0], [0, 0.02, 0.3]], a: [[1.45, 0, 0], [0, 0.02, 0.26]], h: [[1.3, 0.12, 0], [-0.04, 0.02, -0.3]], r: [[1.55, 0, 0], [0, 0.02, 0.46]], T: [0.13, 0.21, 0.27, 0.5] },
  thrust: { w: [[1.42, 0, 0], [0, 0.02, -0.38]], s: [[1.55, 0, 0], [0, 0.02, 0.55]], a: [[1.53, 0, 0], [0, 0.02, 0.48]], h: [[1.48, 0, 0], [0, 0.04, -0.55]], r: [[1.57, 0, 0], [0, 0.02, 0.85]], T: [0.22, 0.33, 0.41, 0.75] },
  gun: { w: [[0, 0, 0], [0, 0, 0.004]], s: [[-0.3, 0, 0.03], [0, 0.03, -0.075]], a: [[-0.18, 0, 0.02], [0, 0.02, -0.05]], h: [[0.05, 0, 0], [0, 0.012, -0.03]], r: [[-0.55, 0, 0.05], [0, 0.06, -0.15]], T: [0.03, 0.08, 0.14, 0.36] },
  cast: { w: [[-0.3, 0, 0], [0, 0.03, -0.12]], s: [[0.35, 0, 0], [0, 0.03, 0.26]], a: [[0.28, 0, 0], [0, 0.02, 0.22]], h: [[-0.25, 0, 0], [0, 0.12, -0.1]], r: [[0.5, 0, 0], [0, 0.05, 0.38]], T: [0.16, 0.28, 0.38, 0.7] },
  staff: { w: [[-0.35, 0, 0.1], [0, 0.08, -0.1]], s: [[0.75, 0, 0], [0, 0.02, 0.22]], a: [[0.65, 0, 0], [0, 0.0, 0.2]], h: [[-0.2, 0, 0.05], [0, 0.22, -0.05]], r: [[1.0, 0, 0], [0, -0.05, 0.34]], T: [0.2, 0.33, 0.44, 0.8] },
  punch: { w: [[0, 0.1, 0.3], [-0.03, -0.02, -0.16]], s: [[0, 0, 0], [0.06, 0.02, 0.42]], a: [[0, 0, -0.1], [0.05, 0.02, 0.38]], h: [[0, 0.15, 0.4], [-0.05, 0, -0.28]], r: [[0, 0, -0.2], [0.08, 0.04, 0.66]], T: [0.12, 0.2, 0.26, 0.46] },
  block: { w: [[0, -0.2, 0], [0, 0, -0.08]], s: [[0, 0.1, 0], [0, 0.04, 0.34]], a: [[0, 0.05, 0], [0, 0.03, 0.3]], h: [[-0.1, -0.35, 0], [0, 0.02, -0.18]], r: [[0, 0.1, 0], [0, 0.05, 0.55]], T: [0.14, 0.24, 0.32, 0.6] },
};
export function base(L, style, o = {}) {
  const s = STYLE[style], k = o.k ?? 1, x = o.x ?? {}, sc = ([r, p]) => [r, p.map(v => v * k)], [w, st, a, h, r] = [s.w, s.s, s.a, s.h, s.r].map(sc), [t1, t2, t3, t4] = s.T.map(t => t * (o.slow ?? 1)), g = o.g ?? 'move', S0 = o.sounds ?? {};
  const pw = [o.power ?? []].flat(), P = (f, big) => pw.map(p => scl(typeof p === 'string' ? p : p[0], f(typeof p === 'string' ? 1 : p[1]))), wrap = t => o.hands ? o.hands.flatMap(q => forHand(q, t)) : t;
  const from = o.from ?? [[0.9, -0.5, 0.35], [-0.1, -0.5, -0.25]], F = [from[0], from[1].map(v => v * Math.max(0.7, k))], dD = o.drawTime ?? 0.55;
  const C1 = (n, tr, op) => L.clip(n, [...wrap([...tr, ...(x[n] ?? [])]), ...(x[n + '!'] ?? [])], op);
  C1('Draw', go([[0, ...F], [dD * 0.66, F[0].map(v => -0.12 * v), [0, 0.03 * k, 0]], [dD, Z3, Z3]], {}, g), { sounds: ['draw', ...(S0.Draw ?? [])] });
  C1('Holster', go([[0, Z3, Z3], [dD * 0.3, F[0].map(v => -0.1 * v), [0, 0.03 * k, 0]], [dD, ...F]], {}, g), { hold: true, sounds: ['holster', ...(S0.Holster ?? [])] });
  C1('Attack', go([[0, Z3, Z3], [t1, ...w], [t2, ...st], [t3, ...a], [t4, Z3, Z3]], { fps: 40 }, g), { sounds: ['attack', ...(S0.Attack ?? [])] });
  const hold = shake(0.6, 1.0, h[0], h[1], 0.012 / Math.max(0.6, k));
  C1('Charge', [...go([[0, Z3, Z3], [0.45, ...h], [0.6, ...h], ...hold], { fps: 30 }, g), ...P(b => [[0, HID], [0.15, HID], [0.6, 0.75 * b], [0.7, 0.68 * b], [0.8, 0.92 * b], [0.88, 0.85 * b], [1.0, b]])], { hold: true, sounds: ['charge', ...(S0.Charge ?? [])] });
  const q2 = t2 * 0.62, q3 = q2 + (t3 - t2) * 1.6, q4 = q3 + (t4 - t3) * 1.25;
  C1('ChargedRelease', [...go([[0, ...h], [q2, ...r], [q3, r[0].map((v, i) => lerp(v, a[0][i], 0.4)), r[1].map((v, i) => lerp(v, a[1][i], 0.4))], [q4, Z3, Z3]], { fps: 40 }, g), ...P(b => [[0, b], [q2, 1.45 * b], [q2 + 0.1, 1.7 * b], [q3 + 0.12, HID], [q4, HID]])], { sounds: ['charged release (burst)', ...(S0.ChargedRelease ?? [])] });
  const e = o.hitPose ?? [st[0].map(v => v * 0.55), st[1].map(v => v * 0.55)];
  C1('Hit', go(style === 'gun' ? [[0, Z3, Z3], [0.05, [0.12, 0, 0], [0, -0.01, 0.05 * k]], [0.12, [-0.06, 0, 0.03], [0, 0.005, -0.03 * k]], [0.26, Z3, Z3]] : [[0, Z3, Z3], [0.08, ...e], [0.13, e[0].map(v => v * 0.72), e[1].map(v => v * 0.5)], [0.18, e[0].map(v => v * 0.86), e[1].map(v => v * 0.7)], [0.36, Z3, Z3]], { fps: 40 }, g), { sounds: ['hit', ...(S0.Hit ?? [])] });
}

// ---------------------------------------------------------------- shapes
// polygon [[a, b, radius?], ...] with rounded corners as a THREE.Shape
export function poly(pts, holes = [], seg = 4) {
  const n = pts.length, out = [];
  pts.forEach(([x, y, r = 0], i) => {
    if (!r) { out.push([x, y]); return; } const p = pts[(i + n - 1) % n], q = pts[(i + 1) % n], a = [p[0] - x, p[1] - y], b = [q[0] - x, q[1] - y], la = Math.hypot(...a), lb = Math.hypot(...b), th = Math.acos(clamp((a[0] * b[0] + a[1] * b[1]) / la / lb, -1, 1)), d = Math.min(r / Math.tan(th / 2), la * 0.49, lb * 0.49);
    const A = [x + a[0] / la * d, y + a[1] / la * d], B = [x + b[0] / lb * d, y + b[1] / lb * d]; for (let k = 0; k <= seg; k++) { const u = k / seg; out.push([(1 - u) ** 2 * A[0] + 2 * u * (1 - u) * x + u * u * B[0], (1 - u) ** 2 * A[1] + 2 * u * (1 - u) * y + u * u * B[1]]); }
  });
  if (out.reduce((q, [x, y], i) => { const [u, v] = out[(i + 1) % out.length]; return q + x * v - u * y; }, 0) < 0) out.reverse();   // counter-clockwise, or three.js turns the walls of the holes inside out
  const s = new THREE.Shape(out.map(p => new THREE.Vector2(...p))); for (const h of holes) s.holes.push(h instanceof THREE.Path ? h : new THREE.Path(h.map(p => new THREE.Vector2(...p)))); return s;
}
export const ring2 = (x, y, r, n = 16, cw = true) => Array.from({ length: n }, (_, i) => { const a = (cw ? -1 : 1) * i / n * TAU; return [x + r * Math.cos(a), y + r * Math.sin(a)]; });
// thickness w centred on z = 0, bevel b on both rims (the outline keeps its size)
// Own version of three's bevelled extrusion: where a rim is wider than a corner's radius, the corner closes up instead of folding over itself.
export function slab(shape, w, b = 0, seg = 1) {
  const e = shape.extractPoints(10), tidy = (q, ccw) => { q = q.filter((p, i) => p.distanceTo(q[(i + 1) % q.length]) > 1e-6); if ((THREE.ShapeUtils.area(q) > 0) !== ccw) q = q.slice().reverse(); return q.map(p => [p.x, p.y]); }, rings = [tidy(e.shape, true), ...e.holes.map(h => tidy(h, false))];
  const inset = (P, d) => {                                       // solid lies on the left of every edge
    const n = P.length; if (d < 1e-9) return P; const U = P.map((p, i) => { const q = P[(i + 1) % n], x = q[0] - p[0], y = q[1] - p[1], l = Math.hypot(x, y); return [x / l, y / l]; });
    const meet = (a, b) => { const A = U[a], B = U[b], pa = P[a], pb = P[b], a0 = [pa[0] - A[1] * d, pa[1] + A[0] * d], b0 = [pb[0] - B[1] * d, pb[1] + B[0] * d], k = A[0] * B[1] - A[1] * B[0]; if (Math.abs(k) < 1e-4) return [(a0[0] + b0[0] + 0) / 2, (a0[1] + b0[1]) / 2]; const t = ((b0[0] - a0[0]) * B[1] - (b0[1] - a0[1]) * B[0]) / k; return [a0[0] + A[0] * t, a0[1] + A[1] * t]; };
    const Q = P.map((p, i) => { const A = U[(i + n - 1) % n], B = U[i], c = 1 + A[0] * B[0] + A[1] * B[1], k = d / Math.max(c, 0.3); return [p[0] - (A[1] + B[1]) * k, p[1] + (A[0] + B[0]) * k]; }), dead = new Array(n).fill(false);
    for (let it = 0; it < n; it++) { let hit = false; for (let i = 0; i < n; i++) if (!dead[i]) { const a = Q[i], c = Q[(i + 1) % n]; if ((c[0] - a[0]) * U[i][0] + (c[1] - a[1]) * U[i][1] < -1e-9) { dead[i] = hit = true; } } if (!hit) break; if (dead.every(Boolean)) { const m = [0, 1].map(k => P.reduce((x, p) => x + p[k], 0) / n); return P.map(() => m); }
      for (let i = 0; i < n; i++) if (dead[i] && !dead[(i + n - 1) % n]) { let j = i; while (dead[j % n]) j++; const m = meet((i + n - 1) % n, j % n); for (let k = i; k <= j; k++) Q[k % n] = m; } }
    return Q; };
  const lv = b > 0 ? Array.from({ length: seg + 1 }, (_, k) => { const a = k / seg * H; return [b * (1 - Math.sin(a)), w / 2 - b + b * Math.cos(a)]; }) : [[0, w / 2]], L3 = lv.map(([d, z]) => ({ z, r: rings.map(q => inset(q, d)) })), out = [], tri = (a, b, c) => { const x = Math.hypot((b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])); if (x > 1e-13) out.push(...a, ...b, ...c); };
  const walls = [...L3, ...L3.slice().reverse().map(l => ({ z: -l.z, r: l.r }))];                          // from the top rim down to the bottom rim
  for (let k = 0; k < walls.length - 1; k++) walls[k].r.forEach((q, r) => { const o = walls[k + 1].r[r], z = walls[k].z, y = walls[k + 1].z; q.forEach((p, i) => { const j = (i + 1) % q.length, A = [...p, z], B = [...q[j], z], C = [...o[i], y], D = [...o[j], y]; tri(A, C, B); tri(B, C, D); }); });
  const cap = L3[0].r.map(q => q.filter((p, i) => { const n = q[(i + 1) % q.length]; return Math.hypot(p[0] - n[0], p[1] - n[1]) > 1e-7; }).map(p => new THREE.Vector2(...p))), all = cap.flat(); for (const f of THREE.ShapeUtils.triangulateShape(cap[0], cap.slice(1))) { const [p, q, r] = f.map(i => all[i]), up = (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x) > 0, z = L3[0].z, t = (a, b, c, z) => tri([a.x, a.y, z], [b.x, b.y, z], [c.x, c.y, z]); up ? (t(p, q, r, z), t(p, r, q, -z)) : (t(p, r, q, z), t(p, q, r, -z)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(out, 3)); return g;
}
export const SIDE = R(0, -H, 0);                                // turns a shape drawn as [forward, up] into the weapon's side view
export const prof = (pts, w, b = 0, holes = [], seg = 1) => slab(pts instanceof THREE.Shape ? pts : poly(pts, holes), w, b, seg).applyMatrix4(SIDE);
export const zl = (p, seg = 20) => lathe(p, seg).applyMatrix4(R(H, 0, 0));                 // lathe [r, z] round the z axis
export const xl = (p, seg = 20) => lathe(p, seg).applyMatrix4(R(0, 0, -H));                // lathe [r, x] round the x axis
export const tube = (r, a, b, seg = 18, c0 = 0.002, c = Math.min(c0, (b - a) * 0.4, r * 0.8)) => [[0, a], [r - c, a], [r, a + c], [r, b - c], [r - c, b], [0, b]];        // solid rod profile with a small bevel
export const pipe = (r, ri, a, b, c0 = 0.0015, c = Math.min(c0, (b - a) * 0.4, (r - ri) * 0.45)) => [[ri, b], [ri, a + c], [ri + c, a], [r - c, a], [r, a + c], [r, b - c], [r - c, b], [ri + c, b], [ri, b]];   // hollow
export const zrod = (r, a, b, seg = 18, c) => zl(tube(r, a, b, seg, c), seg);
export const yrod = (r, a, b, seg = 18, c) => lathe(tube(r, a, b, seg, c), seg);
export const xrod = (r, a, b, seg = 18, c) => xl(tube(r, a, b, seg, c), seg);
export const ico = (r, d = 2) => mergeVertices(new THREE.IcosahedronGeometry(r, d).deleteAttribute('uv').deleteAttribute('normal'), 1e-5);
export const gem = (rx, ry, rz) => new THREE.OctahedronGeometry(1, 0).applyMatrix4(S(rx, ry, rz));
// six-sided crystal standing on y = 0
export const crystal = (r, h, n = 6, sh = 0.72, k = 0.82) => lathe([[0, 0], [r * k, 0], [r, h * sh], [0, h]], n);
export const gearShape = (n, r, d, hole = 0, w = 0.5) => { const p = []; for (let i = 0; i < n; i++) for (const [a, q] of [[-w / 2 - 0.12, r - d], [-w / 2 + 0.05, r], [w / 2 - 0.05, r], [w / 2 + 0.12, r - d]]) { const t = (i + a) / n * TAU; p.push([Math.cos(t) * q, Math.sin(t) * q]); } return poly(p, hole ? [ring2(0, 0, hole, Math.max(14, n))] : []); };
export const starShape = (n, r1, r0, a0 = H) => poly(Array.from({ length: 2 * n }, (_, i) => { const a = a0 + i / n * PI, r = i % 2 ? r0 : r1; return [Math.cos(a) * r, Math.sin(a) * r]; }));
export const boltShape = s => poly([[-0.1, 1], [0.35, 1], [0.12, 0.3], [0.42, 0.3], [-0.22, -1], [-0.02, -0.1], [-0.36, -0.1]].map(p => p.map(v => v * s)));
// strap wound round a handle: rings that lean, one after the other
export function wrapped(L, mat, y0, y1, r, n, o = {}) { const h = (y1 - y0) / n, f = typeof r === 'function' ? r : () => r; for (let i = 0; i < n; i++) { const y = y0 + (i + 0.5) * h, q = f(y); L.add(mat, lathe([[q * 0.8, -h * 0.5], [q * 1.0, -h * 0.5], [q * 1.12, -h * 0.2], [q * 1.12, h * 0.2], [q * 1.0, h * 0.5], [q * 0.8, h * 0.5]], o.seg ?? 12), mul(o.at ?? T(0, 0, 0), T(0, y, 0), R(o.lean ?? 0.22, 0, 0), S(o.sx ?? 1, 1, o.sz ?? 1))); } }
// chain of links from a to b
export function links(L, mat, a, b, r = 0.012, w = 0.3) { const d = b.clone().sub(a), l = d.length(), n = Math.max(1, Math.round(l / (r * 2.5))), q = new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); for (let i = 0; i < n; i++) { const p = a.clone().lerp(b, (i + 0.5) / n); L.add(mat, new THREE.TorusGeometry(r, r * w, 5, 10), mul(T(p.x, p.y, p.z), q, R(0, i % 2 ? H : 0, 0), S(0.72, l / n / (r * 2) * 1.32, 1))); } }
// Blade along a path. st: [{ p: [y, z], n: [ny, nz] towards the edge, a: width on the edge side, b: width on the back side, t: half thickness }]; last one with a = b = 0 is a sharp tip.
// double: both sides cut. bev: width of the ground edge as a share of a. Returns { body, edge } geometries.
export function blade(st, o = {}) {
  const bev = o.bev ?? 0.38, D = !!o.double, ring = s => {
    const [y, z] = s.p, [ny, nz] = s.n ?? [0, 1], P = (d, x) => [x, y + ny * d, z + nz * d], e = s.bev ?? bev, a = s.a, b = s.b, t = s.t;
    const L_ = [P(a, 0), P(a * (1 - e), t), D ? P(-b * (1 - e), t) : P(-b, t * 0.8)], R_ = [D ? P(-b * (1 - e), -t) : P(-b, -t * 0.8), P(a * (1 - e), -t)]; return D ? [L_[0], L_[1], L_[2], P(-b, 0), R_[0], R_[1]] : [L_[0], L_[1], L_[2], R_[0], R_[1]];
  };
  const rs = st.map(ring), n = rs[0].length, tip = s => s.a + s.b < 1e-6, out = { body: [], edge: [] }, isE = j => D ? (j === 0 || j === 2 || j === 3 || j === 5) : (j === 0 || j === 4);
  for (let i = 0; i < rs.length - 1; i++) for (let j = 0; j < n; j++) { const k = (j + 1) % n, A = rs[i][j], B = rs[i][k], C2 = rs[i + 1][j], D2 = rs[i + 1][k], o2 = isE(j) ? out.edge : out.body; if (!tip(st[i])) o2.push(...A, ...C2, ...B); if (!tip(st[i + 1])) o2.push(...B, ...C2, ...D2); }
  const cap = (r, f) => { for (let j = 1; j < n - 1; j++) out.body.push(...(f ? [...r[0], ...r[j], ...r[j + 1]] : [...r[0], ...r[j + 1], ...r[j]])); }; if (!tip(st[0])) cap(rs[0], true); if (!tip(st.at(-1))) cap(rs.at(-1), false);
  // faces must look outwards, whichever side the edge is on
  let vol = 0; for (const a of [out.body, out.edge]) for (let i = 0; i < a.length; i += 9) vol += a[i] * (a[i + 4] * a[i + 8] - a[i + 5] * a[i + 7]) - a[i + 1] * (a[i + 3] * a[i + 8] - a[i + 5] * a[i + 6]) + a[i + 2] * (a[i + 3] * a[i + 7] - a[i + 4] * a[i + 6]);
  if (vol < 0) for (const a of [out.body, out.edge]) for (let i = 0; i < a.length; i += 9) for (let k = 0; k < 3; k++) [a[i + 3 + k], a[i + 6 + k]] = [a[i + 6 + k], a[i + 3 + k]];
  const mk = a => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); return g; }; return { body: mk(out.body), edge: mk(out.edge) };
}
// blade stations along a curve through pts [[y, z], ...]; wa, wb, th: functions of 0..1. Edge on the side of +z (or side = -1)
export function stations(pts, n, wa, wb, th, side = 1) { const c = new THREE.CatmullRomCurve3(pts.map(p => V(0, p[0], p[1])), false, 'centripetal'); return Array.from({ length: n + 1 }, (_, i) => { const u = i / n, p = c.getPointAt(u), t = c.getTangentAt(u), m = Math.hypot(t.y, t.z); return { p: [p.y, p.z], n: [-t.z / m * side, t.y / m * side], a: wa(u), b: wb(u), t: th(u) }; }); }
export function addBlade(L, st, body, edge, o = {}, m) { const g = blade(st, o); L.add(body, g.body, m, o.ang ?? 0.3); L.add(edge, g.edge, m, o.ang ?? 0.3); return g; }

// ---------------------------------------------------------------- soft solids from distance functions (negative inside)
export const sd = {
  ball: (p, c, r) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) - r,
  egg: (p, c, r) => { const q = [(p[0] - c[0]) / r[0], (p[1] - c[1]) / r[1], (p[2] - c[2]) / r[2]], k = Math.hypot(...q); return (k - 1) * Math.min(...r) * (k < 1 ? 1 : 1); },
  rod: (p, a, b, r1, r2 = r1) => { const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ap = [p[0] - a[0], p[1] - a[1], p[2] - a[2]], t = clamp((ab[0] * ap[0] + ab[1] * ap[1] + ab[2] * ap[2]) / (ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2)); return Math.hypot(ap[0] - ab[0] * t, ap[1] - ab[1] * t, ap[2] - ab[2] * t) - lerp(r1, r2, t); },
  box: (p, c, h, r = 0) => { const q = [0, 1, 2].map(i => Math.abs(p[i] - c[i]) - h[i] + r); return Math.hypot(...q.map(v => Math.max(v, 0))) + Math.min(Math.max(...q), 0) - r; },
};
export const moved = (g, m) => { const o = g.clone(); o.applyMatrix4(m); return o; };
// turn a Surf with a matrix (keeps tags)
export function moveSurf(s, m) { const o = new Surf(), nm = new THREE.Matrix3().getNormalMatrix(m), f = m.determinant() < 0; o.v = s.v.map(v => ({ p: V(...v.p).applyMatrix4(m).toArray(), n: V(...v.n).applyMatrix3(nm).normalize().toArray(), q: v.q })); o.t = s.t.map(t => f ? [t[1], t[0], t[2], t[3]] : t.slice()); return o; }

// ---------------------------------------------------------------- the Dayrim 3D flames (skin from flames/3d) as one mesh that licks by two morph targets
// SPRITES=1 builds them in plain colours without movement, which is what the sprite script can read
const FIRES = { soul: ['#0a7a3a', '#1fc85a', '#8dff8a', '#f0ffd8'], inferno: ['#fd0301', '#ff5600', '#ffa800', '#fefc64'], hell: ['#3a0106', '#930c12', '#dc2410', '#ff8a30'], arcane: ['#5a12c8', '#8a2cff', '#c06bff', '#f0d0ff'], venom: ['#158a1c', '#3fc22a', '#9aef3c', '#f0ff9a'], frost: ['#1450d8', '#2f8cff', '#86d0ff', '#f0fbff'], spirit: ['#5a48c0', '#8f8bf0', '#cfd8ff', '#ffffff'] };
let SKIN = null; const skins = new Map(), FLAT = !!process.env.SPRITES;
function flameSkin(tris) { SKIN ??= JSON.parse(fs.readFileSync(new URL('./flame_skin.json', import.meta.url))); if (!skins.has(tris)) { const s = new Surf(); for (let i = 0; i < SKIN.heat.length; i++) s.vert(SKIN.v.slice(i * 3, i * 3 + 3), [SKIN.heat[i]]); for (let i = 0; i < SKIN.t.length; i += 3) s.tri(SKIN.t[i], SKIN.t[i + 1], SKIN.t[i + 2], 'a'); skins.set(tris, simplify(s, tris / s.t.length, 0.2)); } return skins.get(tris); }
const fireMat = (() => { const m = new THREE.MeshBasicMaterial({ vertexColors: true }); m.name = 'fire'; return m; })();
// list: { p: base, d: way it points, s: height, turn, ph, tris }
export function flames(L, name, list, pal = 'inferno') {
  const F = FIRES[pal].map(h => new THREE.Color(h)), at = h => { const x = clamp(h, 0, 0.95) * 3, i = Math.min(2, Math.floor(x)); return F[i].clone().lerp(F[i + 1], x - i); };
  const P = [], N = [], K = [], I = [], A = [], B = [], fl = new Surf(), up = V(0, 1, 0), v = V(0, 0, 0), n = V(0, 0, 0);
  for (const f of list) {
    const s = flameSkin(f.tris ?? 300), d = (f.d ?? up).clone().normalize(), q = new THREE.Quaternion().setFromUnitVectors(up, d).multiply(new THREE.Quaternion().setFromAxisAngle(up, f.turn ?? 0)), e1 = V(1, 0, 0).applyQuaternion(q), e2 = V(0, 0, 1).applyQuaternion(q), b0 = P.length / 3, w = f.w ?? 1;
    s.v.forEach(x => {
      const h = Math.max(x.p[1], 0), k = 0.085 * f.s * h ** 1.5, th = (f.ph ?? 0) - 3.4 * h, t2 = th + 1.1, lift = 0.07 * f.s * h, c = at(x.q[0]);
      v.set(x.p[0] * w, x.p[1], x.p[2] * w).multiplyScalar(f.s).applyQuaternion(q).add(f.p); n.set(...x.n).applyQuaternion(q); P.push(v.x, v.y, v.z); N.push(n.x, n.y, n.z); K.push(c.r, c.g, c.b);
      for (const [T_, a, b, c3] of [[A, Math.cos(th), 0.8 * Math.sin(th), Math.cos(t2)], [B, -Math.sin(th), 0.8 * Math.cos(th), -Math.sin(t2)]]) T_.push(...['x', 'y', 'z'].map(m => k * (a * e1[m] + b * e2[m]) + lift * c3 * d[m]));
    });
    s.t.forEach(t => { I.push(t[0] + b0, t[1] + b0, t[2] + b0); if (FLAT) fl.tri(t[0] + b0, t[1] + b0, t[2] + b0, 'a'); });
    if (FLAT) s.v.forEach((x, i) => { fl.vert(P.slice((b0 + i) * 3, (b0 + i) * 3 + 3), [x.q[0]]); fl.v.at(-1).n = N.slice((b0 + i) * 3, (b0 + i) * 3 + 3); });
  }
  if (L.base) { const m = L.base, sc = m.getMaxScaleOnAxis(), q = new THREE.Vector3(); for (let i = 0; i < P.length; i += 3) { q.set(P[i], P[i + 1], P[i + 2]).applyMatrix4(m); P[i] = q.x; P[i + 1] = q.y; P[i + 2] = q.z; } for (const t of [A, B]) for (let i = 0; i < t.length; i++) t[i] *= sc; if (FLAT) fl.v.forEach((v, i) => { v.p = P.slice(i * 3, i * 3 + 3); }); }
  if (FLAT) { [0.18, 0.38, 0.58, 0.8].forEach((h, i) => fl.split('abcd'[i], 'abcde'[i + 1], (p, n, q) => q[0] - h)); const keep = L.base; L.base = null; L.surf(fl, Object.fromEntries('abcde'.split('').map((k, i) => { const h = '#' + at([0.08, 0.28, 0.48, 0.69, 0.95][i]).getHexString(); return [k, glow('fire_' + pal + k, h, 0.95)]; }))); L.base = keep; return; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(new Uint16Array(K.map(x => Math.round(x * 65535))), 3, true)); g.setIndex(I);
  L.mesh(name, fireMat, g, [{ name: 'LickA', pos: new Float32Array(A) }, { name: 'LickB', pos: new Float32Array(B) }]);
}
export function lick(mesh, dur, turns, amp = 1, n = 10) { if (FLAT) return []; const m = n * turns, times = [], values = []; for (let i = 0; i <= m; i++) { const a = i / m * turns * TAU; times.push(dur * i / m); values.push([amp * Math.cos(a), amp * Math.sin(a)]); } return { type: 'weights', mesh, times, values }; }
// sparks: small gems placed by fn(i, u) -> [x, y, z, size]
export function sparks(L, mat, n, fn) { for (let i = 0; i < n; i++) { const [x, y, z, s] = fn(i, i / n); L.add(mat, gem(s * 0.6, s, s * 0.6), mul(T(x, y, z), R(i * 1.7, i * 2.3, i)), 0.01); } }
// what gathers round a blade or shaft while it charges: a helix of sparks and two thin rings
export function aura(L, el, y0, y1, r, z = 0, n = 14) { const c = (y0 + y1) / 2, m = typeof el === 'string' ? elGlow(el, 1.2) : el; L.part('power', V(0, c, z), () => sparks(L, m, n, (i, u) => { const a = u * TAU * 2.5; return [Math.cos(a) * r, lerp(y0, y1, u), z + Math.sin(a) * r, 0.016 + 0.012 * ((i * 7) % 5) / 5]; }), HID); }
// what gathers in front of a muzzle: a ball and a ring
export function muzzleBall(L, el, z, y, r) { const m = elGlow(el, 1.3); L.part('power', V(0, y, z), () => { L.add(m, ico(r * 0.62, 2), T(0, y, z)); L.add(m, new THREE.TorusGeometry(r, r * 0.09, 6, 22), T(0, y, z)); sparks(L, m, 6, i => [Math.cos(i / 6 * TAU) * r * 1.35, y + Math.sin(i / 6 * TAU) * r * 1.35, z, r * 0.3]); }, HID); }
// ---------------------------------------------------------------- skull, 1 high, centred, looking along +z. Tags: a = bone, eye = hollows
let SK = null;
export function skull(tris = 900) {
  if (!SK) {
    const eyes = [[0.17, 0.0, 0.4], [-0.17, 0.0, 0.4]], nose = [0, -0.17, 0.5];
    const f = (x, y, z) => { const p = [x, y, z], X = Math.abs(x); let d = sminK(sd.egg(p, [0, 0.13, -0.08], [0.37, 0.36, 0.45]), sd.box([X, y, z], [0, -0.22, 0.2], [0.2, 0.15, 0.17], 0.08), 0.14); d = sminK(d, sd.rod([X, y, z], [0.27, -0.07, 0.24], [0.33, -0.1, -0.08], 0.055, 0.04), 0.05); d = sminK(d, sd.rod([X, y, z], [0.06, 0.11, 0.41], [0.26, 0.13, 0.3], 0.05, 0.05), 0.06); d = sminK(d, sd.box(p, [0, -0.42, 0.17], [0.17, 0.05, 0.16], 0.045), 0.05); for (const e of eyes) d = smaxK(d, -sd.egg(p, e, [0.115, 0.105, 0.15]), 0.03); d = smaxK(d, -sd.egg(p, nose, [0.045, 0.075, 0.12]), 0.02); return smaxK(d, -sd.box(p, [0, -0.365, 0.4], [0.16, 0.012, 0.12], 0.008), 0.01); };
    const s0 = surfaceNetsK(f, [-0.42, -0.52, -0.56], [0.42, 0.52, 0.52], 0.034, false), s = simplify(s0, 1500 / s0.t.length, 0.05); s.split('a', 'eye', p => Math.max(0.1 - Math.max(0, sd.egg(p, eyes[0], [0.115, 0.105, 0.15]) * 6 + 0.05), 0.1 - Math.max(0, sd.egg(p, eyes[1], [0.115, 0.105, 0.15]) * 6 + 0.05), 0.1 - Math.max(0, sd.egg(p, nose, [0.045, 0.075, 0.12]) * 6 + 0.05))); SK = s;
  }
  const o = new Surf(); o.v = SK.v; o.t = SK.t; return o;
}
import { smin as sminK, smax as smaxK, surfaceNets as surfaceNetsK } from './nature_common.mjs';
export function addSkull(L, m, k, bone = C.bone, dark = C.ink, eye = null) { L.surf(moveSurf(skull(), mul(m, S(k, k, k))), { a: bone, eye: dark }); for (let i = 0; i < 5; i++) L.add(bone, rbox0(0.05, 0.075, 0.03), mul(m, S(k, k, k), T((i - 2) * 0.062, -0.36, 0.355 - 0.012 * (i - 2) ** 2)), 0.3); if (eye) for (const s of [-1, 1]) L.add(eye, ico(0.056 * k, 2), mul(m, T(s * 0.165 * k, 0.0, 0.3 * k))); }
const rbox0 = (w, h, d) => new THREE.BoxGeometry(w, h, d);
// long bone along y from y0 to y1 with knobs at both ends (SDF, simplified)
export function longBone(y0, y1, r, knob = 2, tris = 700) { const k = r * knob, h = r * 0.55, f = (x, y, z) => { const p = [x, y, z]; let d = sd.rod(p, [0, y0, 0], [0, y1, 0], r * (1 + 0.0), r); for (const Y of [y0, y1]) for (const s of [-1, 1]) d = sminK(d, sd.ball(p, [0, Y, s * k * 0.62], k * 0.68), r * 0.9); return d; }; const s = surfaceNetsK(f, [-k * 1.1, y0 - k * 1.1, -k * 1.7], [k * 1.1, y1 + k * 1.1, k * 1.7], h, true); return simplify(s, Math.min(1, tris / s.t.length), 0.02); }

export { sweepClosed } from './sweep_closed.mjs';
// an orb floats over the open palm: its middle is OY above the grip
export const OY = 0.17;
