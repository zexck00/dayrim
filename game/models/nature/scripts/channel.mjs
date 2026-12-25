// Moving water and river beds for the Dayrim rivers and waterfalls.
// Every river end has the same shape (CONN), so any two pieces join without a gap, and the moving parts
// repeat every 4 m, so waves and foam run on from one piece into the next.
import { THREE, M, V, T, R, S, mul, TAU, rng, Surf, noise, sm, clamp, lerp, waveTrack, flipTrack, swayTrack } from './nature_common.mjs';
import { G, bush, flower, grassTuft, boulder, bothSides, fixWinding } from './ground.mjs';
export const CONN = { half: 5, total: 9, level: 0.25, period: 4 };
export const W = {
  water: M('water', 0x55bfe0, { rough: 0.12, opacity: 0.8, double: true }), deep: M('water_deep', 0x2e8fc6, { rough: 0.12, opacity: 0.86, double: true }),
  fall: M('water_fall', 0x6cc8ea, { rough: 0.2, opacity: 0.86, double: true }), foam: M('foam', 0xffffff, { rough: 0.7, emissive: 0x8fa8b0, ei: 0.35 }), pale: M('water_light', 0xbfe9f7, { rough: 0.4, emissive: 0x406a78, ei: 0.3 }),
  sand: M('sand', 0xcdb181, { rough: 0.95 }), bed: M('river_bed', 0x7c7358, { rough: 0.95 }), reed: M('reed', 0x6fae4c, { rough: 0.85 }), cat: M('cattail', 0x7a4a2a, { rough: 0.9 }), pad: M('lily_pad', 0x4fa04a, { rough: 0.6 }), lily: M('lily_flower', 0xf9c6da, { rough: 0.6 }),
};
// height of the ground against the distance d from the water's edge (d > 0 on the bank, d < 0 under water)
const PROF = [[-2.8, -1.2], [-1.6, -0.85], [-0.6, -0.15], [0, 0.2], [0.7, 0.5], [1.3, 0.55], [2.4, 0.34], [4, 0], [4.3, -0.35]];
export function profile(d) { if (d <= PROF[0][0]) return PROF[0][1]; for (let i = 1; i < PROF.length; i++) if (d <= PROF[i][0]) { const [a, y] = PROF[i - 1], [b, z] = PROF[i]; return lerp(y, z, (d - a) / (b - a)); } return -0.35; }
const DS = PROF.map(p => p[0]);
// centre line from straight and curved parts: segs = [{ len, turn (radians, + = left) }]
export function line(segs) {
  const L = segs.reduce((s, g) => s + g.len, 0), at = s => {
    let x = 0, z = 0, a = 0, r = clamp(s, 0, L);
    for (const g of segs) { const l = Math.min(r, g.len), k = (g.turn ?? 0) / g.len; if (Math.abs(k) < 1e-9) { x += Math.cos(a) * l; z -= Math.sin(a) * l; } else { x += (Math.sin(a + k * l) - Math.sin(a)) / k; z -= (-Math.cos(a + k * l) + Math.cos(a)) / k; a += k * l; } r -= l; if (r <= 0) break; }
    const t = V(Math.cos(a), 0, -Math.sin(a)); return { c: V(x, 0, z), t, n: V(-t.z, 0, t.x) };
  };
  return { L, at };
}
// Builds one stretch of river: ground (closed solid), water with waves, foam lines, drifting foam and plants.
// o: { at(s), L, W(s) half width, I(s) half width of an island, y(s) height, shift (river coordinate of s = 0),
//      cap: 'lake' when the far end is closed, foamFade(s), step, seed, stones, reeds, tufts, flowers, pads }
export function channel(P, o) {
  const L = o.L, at = o.at, Wd = o.W ?? (() => CONN.half), I = o.I ?? (() => 0), Y = o.y ?? (() => 0), seed = o.seed ?? 1, sh = o.shift ?? 0, step = o.step ?? 1.6, ends = o.ends ?? [1, 1];
  const win = s => (ends[0] ? sm(0, 3, s) : 1) * (ends[1] ? sm(0, 3, L - s) : 1);
  const wob = (s, k) => 0.45 * win(s) * (o.tip ? sm(o.tip, o.tip - 5, s) : 1) * noise(s * 0.33 + seed * 3.1, k * 7.7, seed);
  const pos = (s, x, y) => { const f = at(s), e = o.shear ? o.shear(s, x) : 0; return [f.c.x + f.n.x * x + f.t.x * e, y, f.c.z + f.n.z * x + f.t.z * e]; };   // shear: push a point along the flow (a curved lip)
  const edge = (s, k) => Wd(s) + (o.wobble === false ? 0 : wob(s, k));                 // k = -1 left, 1 right
  // distance from the water's edge; islands and closed ends count too
  const outline = o.cap === 'lake' ? Array.from({ length: 241 }, (_, i) => { const s = L * i / 240; return [s, Wd(s)]; }).filter(p => p[1] > 0.05).concat(Array.from({ length: 60 }, (_, i) => { const t = 1 + (Math.PI / 2 - 1) * i / 59, [m, a, b] = o.ellipse; return [m + a * Math.sin(t), b * Math.cos(t)]; })) : null;
  const dist = (s, x) => {
    const k = x < 0 ? -1 : 1, ax = Math.abs(x); let d = ax - edge(s, k);
    if (outline) { let b = 1e9; for (const [a, w] of outline) b = Math.min(b, Math.hypot(a - s, w - ax)); const inn = Wd(s) > 0.05 && Wd(s) > ax; d = (inn ? -b : b) + wob(s, k) * -0.6; }
    const i = I(s); if (i > 0.02) d = Math.max(d, i - ax); return d;
  };
  const H = (s, x) => { const i = I(s), ax = Math.abs(x); let d = dist(s, x), y; if (i > 0.02 && ax < i + 2.8 && i - ax > d - 1e-6) { y = profile(Math.min(i - ax, 1.3)) + 0.25 * sm(0.8, 2.6, i - ax); } else y = profile(d); return y + 0.16 * win(s) * noise(s * 0.5 + seed, x * 0.5, 3) * sm(0.2, 1.2, d) * sm(4.1, 3, d); };
  // ---- ground
  const rows = o.rows ?? Array.from({ length: Math.ceil(L / step) + 1 }, (_, i) => L * i / Math.ceil(L / step)), s = new Surf(), g = [];
  const cols = s0 => {
    const c = []; for (const k of [-1, 1]) {
      const e = edge(s0, k); if (o.outer) { const B = o.outer(s0), w = clamp(Wd(s0), 0, B * 0.9), a = []; for (const f of [0.15, 0.3, 0.44, 0.56, 0.68, 0.78, 0.88, 0.95, 1]) a.push(w * f); for (const f of [0.7, 1.3, 1.85, 2.4, 3.2, 4, 4.3]) a.push(lerp(w, B, f / 4.3));   // the same corners as CONN where W = 5
        c.push(a); continue; }
      const h = DS.map(d => d <= 0 ? Math.max(e + d, 0) : e + d).filter(x => x > 0.01), half = [];
      const n = o.inner ?? 3; for (let i = 1; i <= n; i++) half.push(Math.max(e - 2.8, 0.2) * i / (n + 1));
      while (h.length < DS.length) h.unshift(h[0] * 0.5);
      const all = [...half.map(x => Math.min(x, h[0] * 0.98)), ...h].sort((a, b) => a - b); c.push(all);
    }
    return [...c[0].map(x => -x).reverse(), 0, ...c[1]];
  };
  for (const r of rows) g.push(cols(r).map(x => s.vert(pos(r, x, Y(r) + H(r, x)), [r, x, dist(r, x)])));
  for (let i = 0; i < g.length - 1; i++) for (let j = 0; j < g[0].length - 1; j++) { const a = g[i][j], b = g[i][j + 1], c = g[i + 1][j], d = g[i + 1][j + 1]; if ((i + j) & 1) { s.tri(a, b, c, 'g'); s.tri(c, b, d, 'g'); } else { s.tri(a, b, d, 'g'); s.tri(a, d, c, 'g'); } }
  s.normals(); for (const k of [0, 1]) if (ends[k]) for (const i of g[k ? g.length - 1 : 0]) { const v = s.v[i], n = V(...v.n), t = at(k ? L : 0).t; n.addScaledVector(t, -n.dot(t)).normalize(); v.n = [n.x, n.y, n.z]; }   // same shading on both sides of a joint
  s.split('g', 'sand', (p, n, q) => 0.55 + 0.3 * win(q[0]) * noise(p[0] * 0.6, 0, p[2] * 0.6) - q[2]); s.split('sand', 'bed', (p, n, q) => -0.55 - q[2] + 0.2 * win(q[0]) * noise(p[0] * 0.5, 0, p[2] * 0.5));
  s.split('g', 'light', (p, n, q) => win(q[0]) * (noise(p[0] * 0.23 + seed, 0, p[2] * 0.23) - 0.12)); s.split('g', 'dark', (p, n, q) => win(q[0]) * (noise(p[0] * 0.21, seed, p[2] * 0.21 + 5) - 0.38) - (1 - win(q[0])));
  const lowY = Math.min(Y(0), Y(L)) - 1.9; s.closeBelow(o.bottom ?? lowY, 'side');
  P.addSurf(s, { g: G.grass, light: G.light, dark: G.dark, sand: W.sand, bed: W.bed, side: o.side ?? M('soil', 0x7a5a3a, { rough: 0.95 }) }, ['side'], o.name ?? 'ground');
  // ---- water surface: a sheet whose edges run into the banks. Waves = two morph targets (cosine and sine)
  const wL = o.waterTo ?? L, nr = Math.max(4, Math.ceil(wL / (o.wstep ?? 0.62))), nv = o.nv ?? 10, k1 = TAU / CONN.period, sw = new Surf(), wg = [];
  const wx = (r, v) => v * ((o.waterW ? o.waterW(r) : Math.max(Wd(r), 0) + (outline ? 0.45 : 0.3)) + (o.wobble === false ? 0 : wob(r, v < 0 ? -1 : 1) * Math.abs(v)));
  for (let i = 0; i <= nr; i++) { const r = wL * i / nr; wg.push(Array.from({ length: nv + 1 }, (_, j) => { const v = j / nv * 2 - 1; return sw.vert(pos(r, wx(r, v), Y(r) + CONN.level), [r, v, wx(r, v)]); })); }
  for (let i = 0; i < nr; i++) for (let j = 0; j < nv; j++) { const a = wg[i][j], b = wg[i][j + 1], c = wg[i + 1][j], d = wg[i + 1][j + 1]; if ((i + j) & 1) { sw.tri(a, b, c, 'water'); sw.tri(c, b, d, 'water'); } else { sw.tri(a, b, d, 'water'); sw.tri(a, d, c, 'water'); } }
  sw.normals(); sw.split('water', 'deep', (p, n, q) => { const i = I(q[0]), t = i > 0.05 ? Math.abs((Math.abs(q[2]) - i) / Math.max(0.5, Wd(q[0]) - i) - 0.5) * 2 : Math.max(Math.abs(q[1]), o.tip ? (q[0] - o.tip + 7) / 7 : 0); return 0.56 + 0.2 * win(q[0]) * noise(q[0] * 0.3 + seed, q[1] * 1.4, 2) - t; });
  const wave = q => {                                        // [height, slope along, slope across] of the cosine and sine part
    const [r, v] = q, a = lerp(0.05, o.wave ?? 0.05, win(r)) * (1 - v ** 4), p1 = k1 * (r + sh) + 1.4 * Math.sin(2.6 * v), p2 = 2 * k1 * (r + sh) - 2.2 * v, b = 0.45 * a, w = Math.max(1, Wd(r));
    const f = (F, D) => [a * F(p1) + b * F(p2), a * k1 * D(p1) + b * 2 * k1 * D(p2), (a * D(p1) * 1.4 * 2.6 * Math.cos(2.6 * v) - b * D(p2) * 2.2) / w]; return [f(Math.cos, x => -Math.sin(x)), f(Math.sin, Math.cos)];
  };
  const waves = (geo, name) => {
    const q = geo.userData.q, A = [0, 1].map(() => [new Float32Array(q.length * 3), new Float32Array(q.length * 3)]);
    q.forEach((x, i) => { const f = at(x[0]); wave(x).forEach((h, k) => { A[k][0][i * 3 + 1] = h[0]; for (const [c, j] of [['x', 0], ['y', 1], ['z', 2]]) A[k][1][i * 3 + j] = -h[1] * f.t[c] - h[2] * f.n[c]; }); });
    return ['WaveA', 'WaveB'].map((n, k) => ({ name: n, pos: A[k][0], nor: A[k][1] }));
  };
  const gs = sw.geometries(), pre = o.pre ?? '', tracks = [];
  for (const k in gs) { const n = pre + (k === 'deep' ? 'water_deep' : 'water'); P.mesh(n, k === 'deep' ? W.deep : W.water, gs[k], waves(gs[k])); tracks.push(waveTrack(n, 4, 2)); }
  // ---- foam line along the shore: its width pulses as the waves pass
  {
    const po = [], A = [], B = [], idx = [], add = (r, x, a, b, y) => { const p = pos(r, x, y), f = at(r); po.push(...p); A.push(f.n.x * a, 0, f.n.z * a); B.push(f.n.x * b, 0, f.n.z * b); return po.length / 3 - 1; };
    const strip = (xf, dir, fr, to, name) => { const n = Math.ceil((to - fr) / 0.5); let pv = null; for (let i = 0; i <= n; i++) { const r = lerp(fr, to, i / n), x = xf(r), ph = k1 * (r + sh) + (dir > 0 ? 0 : 1.7), w = 0.17, c = 0.1, y = Y(r) + CONN.level + 0.035, a = add(r, x + dir * 0.12, 0, 0, y), b = add(r, x - dir * w, -dir * c * Math.cos(ph), -dir * c * Math.sin(ph), y); if (pv) (dir > 0) ? idx.push(pv[0], a, pv[1], pv[1], a, b) : idx.push(pv[0], pv[1], a, pv[1], b, a); pv = [a, b]; } };
    // the waterline: where the bank reaches the water level (d = 0.1)
    const end = o.foamTo ?? wL; for (const k of [-1, 1]) if (!outline) strip(r => k * (edge(r, k) + 0.12), k, o.foamFrom ?? 0, end);
    if (outline) {   // one line right round the lake, from the left bank past the far end to the right bank
      const [mid, a, b] = o.ellipse, t0 = Math.asin((mid + a * 0.68 - mid) / a), pl = [], e = s => Wd(s) + lerp(0.12, 0.02, sm(0, 4, s)); for (let i = 0; i <= 66; i++) { const s = (mid + a * 0.68) * i / 66; pl.push([s, e(s)]); }
      for (let i = 1; i < 40; i++) { const t = lerp(t0, Math.PI - t0, i / 40); pl.push([mid + a * Math.sin(t), (b + 0.02) * Math.cos(t)]); } for (let i = 66; i >= 0; i--) { const [s, x] = pl[i]; pl.push([s, -x]); }
      let pv = null; pl.forEach(([s, x], i) => {
        const [q, r] = [pl[Math.max(0, i - 1)], pl[Math.min(pl.length - 1, i + 1)]], l = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1, n = s < 1e-6 ? [0, -Math.sign(x)] : [(r[1] - q[1]) / l, -(r[0] - q[0]) / l], ph = k1 * (s + sh) + 1.7 * sm(0.4, 0.6, i / (pl.length - 1)), y = Y(s) + CONN.level + 0.035, f = at(clamp(s, 0, L)), c = 0.1;
        const vert = (h, m) => { po.push(...pos(s + n[0] * h, x + n[1] * h, y)); for (const [T1, k] of [[A, Math.cos(ph)], [B, Math.sin(ph)]]) T1.push(m * c * k * (f.t.x * n[0] + f.n.x * n[1]), 0, m * c * k * (f.t.z * n[0] + f.n.z * n[1])); return po.length / 3 - 1; }, u = vert(-0.12, 0), v = vert(0.17, 1);
        if (pv) idx.push(pv[0], u, pv[1], pv[1], u, v); pv = [u, v];
      });
    }
    if (o.I) { let a = -1, b = -1; for (let r = 0; r <= L; r += 0.25) if (I(r) > 0.12) { if (a < 0) a = r; b = r; } for (const k of [-1, 1]) strip(r => k * Math.max(I(r) - 0.12, 0.02), -k, a, b); }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(po, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(po.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); q.setIndex(idx);
    if (po.length) { P.mesh(pre + 'shore_foam', W.foam, q, [{ name: 'WaveA', pos: new Float32Array(A) }, { name: 'WaveB', pos: new Float32Array(B) }]); tracks.push(waveTrack(pre + 'shore_foam', 4, 2)); }
  }
  // ---- foam drifting with the current: 8 poses of a flipbook, one pose every 0.5 m
  {
    const per = CONN.period, K = 8, lanes = [[-0.82, 0.3, 1.7, 0.05], [-0.6, 2.6, 2.4, 0.08], [-0.4, 1.2, 1.5, 0.05], [-0.18, 3.3, 2.6, 0.09], [0.06, 0.8, 1.9, 0.06], [0.27, 2.2, 2.3, 0.08], [0.48, 3.7, 1.5, 0.05], [0.66, 1.6, 2.5, 0.08], [0.85, 0.1, 1.6, 0.05], ...(o.extraLanes ?? [])], seg = 6, base = [], idx = [], T8 = Array.from({ length: K }, () => []);
    const fade = o.foamFade ?? (() => 1), A = -Math.ceil((sh) / per) - 2, N = Math.ceil(L / per) + 3;
    const lat = (r, v) => { const i = I(r), w = Wd(r); return i > 0.02 ? Math.sign(v || 1) * (i + 0.25 + Math.abs(v) * Math.max(0, w - i - 0.35)) : v * w; };
    for (const [v, off, len, w] of lanes) for (let n = Math.floor(-sh / per) * 0 - 1; n <= N; n++) {
      const s0 = n * per + off - ((sh % per) + per) % per, st = base.length / 3;
      for (let ph = 0; ph <= K; ph++) for (let i = 0; i <= seg; i++) for (const k of [-1, 1]) {
        const u = i / seg, r = clamp(s0 + (ph / K) * per + (u - 0.5) * len, 0, wL), hw = k * w * Math.pow(Math.sin(Math.PI * clamp(u, 0.02, 0.98)), 0.7) * clamp(fade(r)), p = pos(r, lat(r, v) + 0.16 * Math.sin(u * 5 + v * 9) * 0.6 + hw, Y(r) + CONN.level + 0.06 + (o.wave ?? 0.05) * 0.9);
        ph ? T8[ph - 1].push(...p) : base.push(...p);
      }
      for (let i = 0; i < seg; i++) { const a = st + i * 2; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
    }
    // drop streaks that never show
    const keep = [], nvS = (seg + 1) * 2, out = [[], ...T8.map(() => [])]; for (let k = 0; k < base.length / 3 / nvS; k++) { const all = [base, ...T8].map(a => a.slice(k * nvS * 3, (k + 1) * nvS * 3)); let vis = false; for (const a of all) for (let i = 3; i < a.length; i++) if (Math.abs(a[i] - a[i % 3]) > 0.3) { vis = true; break; } if (vis) { keep.push(k); all.forEach((a, i) => { for (const x of a) out[i].push(x); }); } }
    const ix = []; keep.forEach((_, k) => { for (let i = 0; i < seg; i++) { const a = k * nvS + i * 2; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } });
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(out[0], 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(out[0].map((_, i) => i % 3 === 1 ? 1 : 0), 3)); q.setIndex(ix);
    P.mesh(pre + 'drift_foam', W.foam, q, out.slice(1).map((a, k) => ({ name: 'Drift' + (k + 1), pos: new Float32Array(a.map((x, i) => x - out[0][i])) }))); tracks.push(flipTrack(pre + 'drift_foam', K, 4, 2));
  }
  // ---- stones along the shore, plants on the banks
  const r = rng(seed * 311 + 5), put = (s0, x) => { const p = pos(s0, x, 0); return [p[0], Y(s0) + H(s0, x), p[2]]; }, free = o.free ?? (() => true);
  let n = 0; for (const k of [-1, 1]) for (let q = 0.9 + r() * 0.5; q < L - 0.9; q += (o.stoneGap ?? 1.55) * (0.7 + r() * 0.7)) { const w = 0.55 + r() * 0.55, x = k * (edge(q, k) + 0.12 + r() * 0.3); if (Wd(q) < 1 || !free(q, x)) continue; const p = put(q, x); boulder(P, p[0], p[1] - 0.05, p[2], w, w * 0.65, w * 0.8, seed + n * 1.37, { detail: 0, moss: n % 3 === 0, up: 0.18, mat: n % 4 === 1 ? G.rockL : G.rock }); n++; }
  if (o.I) { let c = 0; for (const k of [-1, 1]) for (let q = 1; q < L - 1; q += 2.1 * (0.7 + r() * 0.7)) if (I(q) > 0.8) { const p = put(q, k * (I(q) - 0.1)), w = 0.5 + r() * 0.5; boulder(P, p[0], p[1] - 0.05, p[2], w, w * 0.65, w * 0.8, seed + 40 + c++ * 1.37, { detail: 0, moss: false, up: 0.18 }); } }
  P.plantH = P.plantH ?? []; const mark = (p, h) => P.plantH.push([p[0], p[2], p[1]]);
  P.part('plants', V(0, 0, 0), () => {
    for (let i = 0; i < (o.tufts ?? 40); i++) { const q = 0.6 + r() * (L - 1.2), k = r() < 0.5 ? -1 : 1, x = k * (edge(q, k) + 0.9 + r() * 2.6); if (!free(q, x)) continue; const p = put(q, x); grassTuft(P, r, ...p, 0.8 + r() * 0.6); mark(p); }
    for (let i = 0; i < (o.flowers ?? 14); i++) { const q = 0.6 + r() * (L - 1.2), k = r() < 0.5 ? -1 : 1, x = k * (edge(q, k) + 1.2 + r() * 2.2); if (!free(q, x)) continue; const p = put(q, x); flower(P, r, ...p, i); mark(p); }
    for (const [q, x0] of o.reeds ?? []) for (let i = 0; i < 9; i++) { const k = Math.sign(x0), q1 = q + (r() - 0.5) * 1.8, x = k * (edge(q1, k) - 0.15 - r() * 0.8), p = put(q1, x), h = 1.0 + r() * 0.7, g1 = bothSides(blade(r, h)); P.add(W.reed, g1, T(p[0], p[1] - 0.05, p[2])); if (i % 3 === 0) { P.add(W.cat, new THREE.CylinderGeometry(0.045, 0.045, 0.26, 6), T(p[0] + 0.02, p[1] + h + 0.02, p[2])); P.add(W.reed, new THREE.CylinderGeometry(0.014, 0.018, h, 4), T(p[0] + 0.02, p[1] + h / 2 - 0.05, p[2])); } mark(p); }
    for (const [q, x, w] of o.bushes ?? []) { const p = put(q, x); bush(P, p[0], p[1] - 0.05, p[2], w, w * 0.75, seed + q); mark(p); }
  });
  for (const [q, x, w] of o.pads ?? []) { const p = pos(q, x, Y(q) + CONN.level + 0.07), a = r() * TAU, sh1 = new THREE.CircleGeometry(w / 2, 11, 0.25, TAU - 0.5); sh1.applyMatrix4(mul(T(...p), R(0, a, 0), R(-Math.PI / 2, 0, 0))); P.add(W.pad, sh1); if (w > 0.75) for (let i = 0; i < 6; i++) { const b = i / 6 * TAU, l = new THREE.ConeGeometry(0.07, 0.22, 4); l.applyMatrix4(mul(T(p[0] + Math.cos(b) * 0.08, p[1] + 0.09, p[2] + Math.sin(b) * 0.08), R(Math.sin(b) * 0.6, 0, -Math.cos(b) * 0.6))); P.add(W.lily, l); } }
  return { tracks, pos, H, dist, edge, Y };
}
function blade(r, h) { const a = r() * TAU, l = 0.12 + r() * 0.3, w = 0.03, c = Math.cos(a), s = Math.sin(a), p = [[-s * w, 0, c * w], [s * w, 0, -c * w], [c * l * 0.4 - s * w * 0.8, h * 0.6, s * l * 0.4 + c * w * 0.8], [c * l * 0.4 + s * w * 0.8, h * 0.6, s * l * 0.4 - c * w * 0.8], [c * l, h, s * l]], f = [[0, 1, 3], [0, 3, 2], [2, 3, 4]], P = [], N = []; for (const t of f) for (const i of t) { P.push(...p[i]); N.push(c * 0.4, 0.85, s * 0.4); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); return g; }
// plants near water move with the Flow clip: how far a point is above its nearest plant foot decides how much
export function plantSway(P, groups) {
  const cells = new Map(), key = (x, z) => Math.round(x / 2) + ',' + Math.round(z / 2); for (const p of P.plantH ?? []) for (const a of [-2, 0, 2]) for (const b of [-2, 0, 2]) { const k = key(p[0] + a, p[1] + b); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(p); }
  P.sway((x, y, z) => { x -= P.off.x; z -= P.off.z; let b = 1e9, h = y; for (const p of cells.get(key(x, z)) ?? []) { const d = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (d < b) { b = d; h = p[2]; } } const a = clamp(y - h, 0, 1.6), l = 0.12 * a, m = 0.1 * a, q = 0.7 * x + 0.45 * z; return [[l, 0, 0.3 * l], [m * Math.cos(q), 0, m * 0.6 * Math.cos(q + 1.2)], [m * Math.sin(q), 0, m * 0.6 * Math.sin(q + 1.2)]]; }, groups);
  return swayTrack(4, 32, u => [0.7 + 0.5 * Math.sin(TAU * u), Math.cos(TAU * 2 * u), Math.sin(TAU * 2 * u)]);
}
// white foam balls that swell and bob where water hits water: list of [x, y, z, radius]
export function puffs(P, name, list, turns = 4) {
  const po = [], no = [], A = [], B = [], idx = [];
  list.forEach(([x, y, z, r], i) => { const g = Surf.fromGeometry(new THREE.IcosahedronGeometry(1, 1)), st = po.length / 3, f = i * 2.4; for (const v of g.v) { const q = v.p; po.push(x + q[0] * r, y + q[1] * r * 0.75, z + q[2] * r); no.push(...v.n); for (const [T1, c] of [[A, Math.cos(f)], [B, Math.sin(f)]]) T1.push(q[0] * r * 0.26 * c, q[1] * r * 0.2 * c + r * 0.22 * c, q[2] * r * 0.26 * c); } for (const t of g.t) idx.push(st + t[0], st + t[1], st + t[2]); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(po, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(no, 3)); g.setIndex(idx);
  P.mesh(name, W.foam, g, [{ name: 'PuffA', pos: new Float32Array(A) }, { name: 'PuffB', pos: new Float32Array(B) }]); return waveTrack(name, 4, turns);
}
// rings that spread on the water: list of [x, y, z, biggest radius, squash]
export function rings(P, name, list, n = 3, turns = 2) {
  const K = 6, seg = 20, base = [], tg = Array.from({ length: K }, () => []), idx = [];
  for (const [x, y, z, R1, sq] of list) for (let i = 0; i < n; i++) { const st = base.length / 3; for (let ph = 0; ph <= K; ph++) { const u = clamp((i + ph / K) / n, 0, 1), r = lerp(0.25, 1, u) * R1, w = 0.16 * Math.sin(Math.PI * clamp(u, 0.001, 0.999)) * Math.min(1, R1 / 2) + 0.0001; for (let k = 0; k < seg; k++) for (const e of [-1, 1]) { const a = k / seg * TAU, q = [x + Math.cos(a) * (r + e * w * 0.5), y, z + Math.sin(a) * (r + e * w * 0.5) * (sq ?? 1)]; ph ? tg[ph - 1].push(...q) : base.push(...q); } } for (let k = 0; k < seg; k++) { const a = st + k * 2, b = st + ((k + 1) % seg) * 2; idx.push(a, b, a + 1, a + 1, b, b + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(base, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(base.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(idx);
  P.mesh(name, W.foam, g, tg.map((a, k) => ({ name: 'Ring' + (k + 1), pos: new Float32Array(a.map((v, i) => v - base[i])) }))); return flipTrack(name, K, 4, turns);
}
export function finishWater(P, tracks, conn, groups = ['plants']) {
  const d = P.centre(); P.extra.connectors = {}; const f = v => +v.toFixed(4);
  for (const k in conn) { const [p, t] = conn[k]; P.extra.connectors[k] = { position: [f(p.x + d.x), f(p.y), f(p.z + d.z)], direction: [f(t.x), 0, f(t.z)] }; }
  P.clip('Flow', [...tracks, plantSway(P, groups)], { loop: true });
}
