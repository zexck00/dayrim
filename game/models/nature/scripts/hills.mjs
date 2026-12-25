// Dayrim hills: 9 hills you can walk up, small, medium and large, each with flat resting spots.
// A hill is a height map: a base shape, flat spots pressed into it and paths cut along it. It is a closed solid.
import { THREE, V, T, TAU, rng, Piece, Surf, noise, fbm, cell, sm, clamp, lerp, smax, smin, swayTrack } from './nature_common.mjs';
import { G, bush, flower, grassTuft, boulder } from './ground.mjs';

const RIM = -0.35;   // the hill's edge goes this far into the ground, so it never shows a gap
function hill(P, o) {
  const step = o.step, seed = o.seed ?? 1, H = o.H;
  const rho = (x, z) => { const a = Math.atan2(z / o.rz, x / o.rx); return Math.hypot(x / o.rx, z / o.rz) / (1 + (o.wob ?? 0.07) * (noise(Math.cos(a) * 1.6 + seed, Math.sin(a) * 1.6, seed) + 0.4 * noise(Math.cos(a) * 4 + seed, Math.sin(a) * 4, seed))); };
  const paths = (o.paths ?? []).map(p => {
    const c = new THREE.CatmullRomCurve3(p.pts.map(q => V(...q)), false, 'centripetal'), n = Math.ceil(c.getLength() / 0.45), pt = c.getSpacedPoints(n);
    return { pt, w: p.w ?? 1.1, f: p.f ?? 2.2, len: c.getLength() };
  });
  const near = (p, x, z) => { let b = 1e9, y = 0; for (let i = 0; i < p.pt.length - 1; i++) { const A = p.pt[i], B = p.pt[i + 1], dx = B.x - A.x, dz = B.z - A.z, t = clamp(((x - A.x) * dx + (z - A.z) * dz) / (dx * dx + dz * dz || 1)), d = (A.x + dx * t - x) ** 2 + (A.z + dz * t - z) ** 2; if (d < b) { b = d; y = lerp(A.y, B.y, t); } } return [Math.sqrt(b), y]; };
  const flat = o.flats ?? [];
  const soft = (x, z) => {                                  // everything except the crags
    const q = rho(x, z); let h = o.base(q, x, z, rho); const inn = 1 - sm(0.93, 1.02, q);
    h += (o.bump ?? 0.25) * fbm(x * 0.16 + seed, z * 0.16, seed, 2) * inn * sm(0, 0.12 * H, h);
    for (const f of flat) { const d = Math.hypot(x - f.x, z - f.z); if (d < f.r + f.f) h = lerp(h, f.y, 1 - sm(f.r, f.r + f.f, d)); }
    for (const p of paths) { const [d, y] = near(p, x, z); if (d < p.w + p.f) h = lerp(h, y, (1 - sm(p.w, p.w + p.f, d)) * inn); }
    return q > 1 ? Math.min(h, RIM - (q - 1) * 3) : h;
  };
  const e = step * 0.5, slope = (f, x, z) => Math.hypot(f(x + e, z) - f(x - e, z), f(x, z + e) - f(x, z - e)) / (2 * e);
  const pathD = (x, z) => { let d = 1e9; for (const p of paths) d = Math.min(d, near(p, x, z)[0] - p.w); return d; };
  const flatD = (x, z) => Math.min(1e9, ...flat.map(f => Math.hypot(x - f.x, z - f.z) - f.r));
  const cache = new Map(), h = (x, z) => {
    const K = x.toFixed(3) + ',' + z.toFixed(3); if (cache.has(K)) return cache.get(K);
    let y = soft(x, z); const s = slope(soft, x, z), k = sm(0.8, 1.35, s) * sm(0.2, 1.2, pathD(x, z)) * sm(0.2, 1.2, flatD(x, z)) * (y > 0.1 ? 1 : 0);
    if (k > 0) y += (o.crag ?? 0.9) * k * (cell(x * 0.42 + seed, y * 0.35, z * 0.42)[1] - 0.45);
    cache.set(K, y); return y;
  };
  // triangle grid, cut at the rim, closed underneath
  const s = new Surf(), nx = Math.ceil(o.rx * 1.22 / step), nz = Math.ceil(o.rz * 1.22 / (step * 0.866)), id = new Map();
  for (let j = -nz; j <= nz; j++) for (let i = -nx; i <= nx; i++) { const x = (i + (j & 1 ? 0.5 : 0)) * step, z = j * step * 0.866; id.set(i + ',' + j, s.vert([x, h(x, z), z])); }
  for (let j = -nz; j < nz; j++) for (let i = -nx; i < nx; i++) { const a = id.get(i + ',' + j), b = id.get((i + 1) + ',' + j), c = id.get(i + ',' + (j + 1)), d = id.get((i + 1) + ',' + (j + 1)); if (j & 1) { s.tri(a, d, b, 'g'); s.tri(a, c, d, 'g'); } else { s.tri(a, c, b, 'g'); s.tri(b, c, d, 'g'); } }
  s.split('g', 'out', p => RIM - p[1]); s.remove('out');
  { const u = new Set(s.t.flatMap(t => t.slice(0, 3))), m = new Map(), v = []; for (const i of u) { m.set(i, v.length); v.push(s.v[i]); } s.v = v; s.t = s.t.map(t => [m.get(t[0]), m.get(t[1]), m.get(t[2]), t[3]]); }
  for (const v of s.v) { const [x, , z] = v.p, a = (h(x - e, z) - h(x + e, z)) / (2 * e), c = (h(x, z - e) - h(x, z + e)) / (2 * e), l = Math.hypot(a, 1, c); v.n = [a / l, 1 / l, c / l]; }
  s.split('g', 'rock', (p, n) => 0.75 - n[1] + 0.05 * noise(p[0] * 0.5, p[1] * 0.5, p[2] * 0.5));
  if (paths.length) s.split('g', 'dirt', p => 0.12 * noise(p[0] * 0.9, 0, p[2] * 0.9) - 0.1 - pathD(p[0], p[2]));
  s.split('g', 'light', p => 0.55 * noise(p[0] * (o.patch ?? 0.2) + seed, 0, p[2] * (o.patch ?? 0.2)) - 0.1 + 0.35 * sm(1.2, -0.5, flatD(p[0], p[2])) + 0.18 * (p[1] / H - 0.5));
  s.split('g', 'dark', (p, n) => 0.5 * noise(p[0] * 0.17 + 9, seed, p[2] * 0.17) + 0.3 * (0.93 - n[1]) * 3 - 0.24 + 0.15 * (0.4 - p[1] / H));
  s.split('rock', 'rockD', p => Math.sin(p[1] * 2.1 + 1.6 * noise(p[0] * 0.3, p[1] * 0.2, p[2] * 0.3)) - 0.35);
  s.closeBelow(-0.75, 'rockD');
  P.addSurf(s, { g: G.grass, light: G.light, dark: G.dark, dirt: G.dirt, rock: G.rock, rockD: G.rockD }, ['rock', 'rockD'], 'hill');
  // boulders, then plants (plants are their own node, so Breeze can move them)
  const r = rng(seed * 137 + 11);
  for (const b of o.rocks ?? []) boulder(P, b[0], h(b[0], b[1]), b[1], b[2], b[2] * (b[3] ?? 0.75), b[2] * (b[4] ?? 0.85), b[0] * 3.1 + b[1], { detail: b[2] > 1.6 ? 2 : 1 });
  const spots = []; const free = (x, z, d, sl) => rho(x, z) < 0.9 && h(x, z) > 0.12 && pathD(x, z) > d && slope(h, x, z) < sl && (o.rocks ?? []).every(b => Math.hypot(b[0] - x, b[1] - z) > b[2] * 0.7) && spots.every(q => Math.hypot(q[0] - x, q[1] - z) > q[2] + 0.3);
  P.part('plants', V(0, 0, 0), () => {
    for (let i = 0, n = 0; i < 600 && n < (o.bushes ?? 0); i++) { const x = (r() * 2 - 1) * o.rx, z = (r() * 2 - 1) * o.rz, w = 1.1 + r() * 1.1; if (!free(x, z, w * 0.6 + 0.2, 0.75) || flatD(x, z) < w * 0.4) continue; bush(P, x, h(x, z), z, w, w * 0.8, seed + n * 3); spots.push([x, z, w * 0.5]); n++; }
    for (let i = 0, n = 0; i < 4000 && n < (o.tufts ?? 60); i++) { const x = (r() * 2 - 1) * o.rx, z = (r() * 2 - 1) * o.rz; if (!free(x, z, 0.25, 0.9)) continue; grassTuft(P, r, x, h(x, z), z, 0.9 + r() * 0.7); n++; }
    for (let i = 0, n = 0; i < 4000 && n < (o.flowers ?? 30); i++) { const cx = (r() * 2 - 1) * o.rx, cz = (r() * 2 - 1) * o.rz, k = Math.floor(r() * 3); if (!free(cx, cz, 0.7, 0.6)) continue; for (let q = 0; q < 5 && n < o.flowers; q++) { const x = cx + (r() - 0.5) * 1.8, z = cz + (r() - 0.5) * 1.8; if (free(x, z, 0.15, 0.7)) { flower(P, r, x, h(x, z), z, k); n++; } } }
  });
  P.sway((x, y, z) => { const a = clamp(y - h(x, z), 0, 1.4), l = 0.16 * a, m = 0.13 * a, p = 0.7 * x + 0.45 * z; return [[l, 0, 0.3 * l], [m * Math.cos(p), 0, m * 0.6 * Math.cos(p + 1.2)], [m * Math.sin(p), 0, m * 0.6 * Math.sin(p + 1.2)]]; }, ['plants']);
  P.clip('Breeze', [swayTrack(4, 32, u => [0.7 + 0.5 * Math.sin(TAU * u), Math.cos(TAU * 2 * u), Math.sin(TAU * 2 * u)])], { loop: true });
  // walk check on a fine grid: the gentlest route from the rim to each flat spot, and how steep its steepest step is
  const g = 0.4, n1 = Math.ceil(o.rx * 1.2 / g), n2 = Math.ceil(o.rz * 1.2 / g), W = 2 * n1 + 1, hh = new Float32Array(W * (2 * n2 + 1)); for (let j = -n2; j <= n2; j++) for (let i = -n1; i <= n1; i++) hh[(j + n2) * W + i + n1] = h(i * g, j * g);
  const reach = lim => { const seen = new Uint8Array(hh.length), q = []; for (let k = 0; k < hh.length; k++) if (Math.abs(hh[k]) < 0.12) { seen[k] = 1; q.push(k); } while (q.length) { const k = q.pop(), i = k % W, j = (k - i) / W; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= W || y >= 2 * n2 + 1) continue; const m = y * W + x; if (seen[m] || hh[m] < -0.2) continue; if (Math.abs(hh[m] - hh[k]) / (g * Math.hypot(a, b)) <= lim) { seen[m] = 1; q.push(m); } } } return flat.map(f => seen[(Math.round(f.z / g) + n2) * W + Math.round(f.x / g) + n1]); };
  const deg = flat.map(() => 90); for (let a = 50; a >= 4; a -= 2) reach(Math.tan(a * Math.PI / 180)).forEach((ok, i) => { if (ok) deg[i] = a; });
  P.extra.flatSpots = flat.map((f, i) => ({ name: f.name, centre: [f.x, +h(f.x, f.z).toFixed(2), f.z], radius: f.r, steepestOnTheWayUp: deg[i] })); P.extra.walkable = Math.max(...deg) <= 35;
  if (!P.extra.walkable) console.log('  NOT WALKABLE', P.id, deg);
  console.log('  ', P.id, 'steepest step to each flat spot (degrees):', deg.join(', '));
  const d = P.centre(); for (const f of P.extra.flatSpots) { f.centre[0] = +(f.centre[0] + d.x).toFixed(2); f.centre[2] = +(f.centre[2] + d.z).toFixed(2); }
  const old = P.swayFn; P.swayFn = (x, y, z) => old(x - d.x, y, z - d.z);
}
const dome = (H, k = 1) => q => (H - RIM) * Math.pow(Math.max(0, 1 - Math.pow(Math.min(q, 1), 1.75)), 1.25 * k) + RIM;

export function hills(ids) {
  const out = [], P = (id, name, size, desc, fn) => { if (ids && !ids.includes(id)) return; const L = new Piece('hills', id, name, desc, { sizeClass: size }); fn(L); out.push(L); };
  // ---------------------------------------------------------------- small
  P('MeadowKnoll', 'Meadow Knoll', 'small', 'Soft round mound with a flat top and flowers; walk up it from any side', L => hill(L, { seed: 3, rx: 8.4, rz: 7.4, H: 2.3, step: 0.6, base: dome(2.45), bump: 0.12, flats: [{ name: 'top', x: 0, z: 0, r: 2.1, f: 2.2, y: 2.25 }], rocks: [[-4.6, 2.6, 1.1], [-3.7, 3.4, 0.7], [5.2, -1.2, 0.9]], tufts: 55, flowers: 45, bushes: 2 }));
  P('RockyKnoll', 'Rocky Knoll', 'small', 'Small hill with a steep rock face at the front and an easy grass slope behind and at the sides', L => hill(L, { seed: 8, rx: 9.2, rz: 8.4, H: 3.4, step: 0.55, crag: 0.7,
    base: (q, x, z) => { const f = sm(-0.35, 0.75, z / 8.4 * 0.95 + x / 9.2 * 0.25), w = lerp(0.95, 0.3, f); return (3.4 - RIM) * sm(0, 1, clamp((1 - q) / w)) + RIM; }, flats: [{ name: 'top', x: -0.4, z: 0.6, r: 2.0, f: 1.2, y: 3.35 }],
    rocks: [[-5.2, 5.6, 2.0, 0.9], [-3.2, 7.1, 1.2], [4.7, 7.0, 1.7, 0.8], [6.7, 5.7, 1.0], [1.4, 7.6, 0.9]], tufts: 45, flowers: 18, bushes: 3 }));
  P('SunkenDell', 'Sunken Dell', 'small', 'Ring-shaped hill with a hollow in the middle: walk in through the gap, or climb the rim and go down', L => hill(L, { seed: 14, rx: 10.6, rz: 10.2, H: 2.5, step: 0.6, bump: 0.15,
    base: q => q > 0.66 ? (2.5 - RIM) * sm(1.05, 0.66, q) * 1.0 + RIM * (q > 0.99 ? 1 : 1) : lerp(0.2, 2.5, sm(0.3, 0.68, q)), flats: [{ name: 'hollow', x: 0, z: 0, r: 2.8, f: 1.2, y: 0.22 }, { name: 'rim', x: -5.6, z: -3.6, r: 1.2, f: 1.2, y: 2.5 }],
    paths: [{ w: 1.1, f: 1.9, pts: [[0.6, 0.0, 11], [0.4, 0.3, 8], [-0.2, 0.45, 5], [0, 0.24, 2]] }], rocks: [[2.9, 6.6, 1.3, 1.0], [-2.6, 6.9, 1.5, 1.0], [5.6, -5.0, 1.0]], tufts: 60, flowers: 30, bushes: 3 }));
  // ---------------------------------------------------------------- medium
  const arc = (r0, r1, a0, a1, y0, y1, n) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n, a = lerp(a0, a1, u), r = lerp(r0, r1, u); return [Math.cos(a) * r, lerp(y0, y1, u), Math.sin(a) * r]; });
  P('TerracedHill', 'Terraced Hill', 'medium', 'Three wide steps joined by ramps, with room to stand, fight or camp on every level', L => {
    const lv = [2.2, 4.5, 6.8], ph = Math.PI / 2;
    hill(L, { seed: 21, rx: 19, rz: 18, H: 6.8, step: 0.8, wob: 0.05, bump: 0.12, crag: 0.6, base: q => RIM + (lv[0] - RIM) * sm(0.985, 0.88, q) + (lv[1] - lv[0]) * sm(0.63, 0.55, q) + (lv[2] - lv[1]) * sm(0.36, 0.28, q),
      flats: [{ name: 'first step', x: 13.2, z: -3, r: 1.8, f: 0.8, y: 2.2 }, { name: 'second step', x: -8.2, z: 1, r: 1.6, f: 0.7, y: 4.5 }, { name: 'top', x: 0, z: 0, r: 4.4, f: 0.8, y: 6.8 }],
      paths: [{ w: 1.3, f: 1.3, pts: [[-3, -0.1, 19.4], [-1.5, 0.35, 17], [1.5, 1.6, 14.6], [5, 2.2, 12.6], [8.5, 2.2, 10.2]] }, { w: 1.2, f: 1.2, pts: arc(13.6, 8.4, ph - 0.9, ph - 2.05, 2.2, 4.5, 8) .map(p => [p[0], p[1], -p[2]]) }, { w: 1.1, f: 1.1, pts: arc(8.8, 3.8, ph + 0.35, ph + 1.6, 4.5, 6.8, 8) }],
      rocks: [[-12.5, 9.5, 1.9, 0.8], [-10.8, 11.2, 1.1], [14.8, 5.5, 1.5], [6.6, -6.2, 1.2], [-4.5, -12.5, 1.6]], tufts: 90, flowers: 40, bushes: 7 });
  });
  P('SpiralHill', 'Spiral Hill', 'medium', 'Round hill with a path that winds once around it, past a ledge half way, to a flat top', L => {
    const pts = arc(18.6, 5.2, Math.PI / 2 - 0.15, Math.PI / 2 - 0.15 + TAU * 1.12, -0.05, 8.2, 26); for (const p of pts) { const k = Math.hypot(p[0], p[2]); p[1] = p[1]; } pts.push([0.5, 8.4, 2.4]);
    hill(L, { seed: 27, rx: 18.5, rz: 17.5, H: 8.4, step: 0.85, bump: 0.2, crag: 0.6, base: q => RIM + (8.7 - RIM) * Math.pow(Math.max(0, 1 - Math.pow(Math.min(q, 1), 1.25)), 1.05), flats: [{ name: 'half-way ledge', x: 1.2, z: -12.0, r: 2.1, f: 1.8, y: 4.05 }, { name: 'top', x: 0, z: 0, r: 3.0, f: 1.6, y: 8.4 }],
      paths: [{ w: 1.15, f: 1.9, pts }], rocks: [[4.4, 15.4, 1.5, 0.9], [-5.5, 7, 1.4], [8.4, -1.4, 1.5], [3.6, 4.0, 1.0], [-14.5, -5.5, 1.3]], tufts: 90, flowers: 40, bushes: 7 });
  });
  P('SaddleHill', 'Saddle Hill', 'medium', 'Two tops, one higher than the other, with a flat saddle to rest on in between', L => hill(L, { seed: 33, rx: 21.5, rz: 13.5, H: 7.2, step: 0.85, bump: 0.25, crag: 0.6,
    base: (q, x, z) => { const a = 7.4 * Math.exp(-(((x + 8) / 8.2) ** 2 + (z / 7.8) ** 2)), b = 5.4 * Math.exp(-(((x - 9) / 7.6) ** 2 + (z / 7.4) ** 2)); return RIM * sm(0.55, 1, q) + (smax(a, b, 1.5) + 0.35) * sm(1.0, 0.72, q); },
    flats: [{ name: 'high top', x: -8, z: 0, r: 2.1, f: 2.2, y: 7.1 }, { name: 'saddle', x: 1.0, z: 0.4, r: 2.4, f: 2.4, y: 3.5 }, { name: 'low top', x: 9.2, z: 0, r: 2.0, f: 2.0, y: 5.2 }],
    paths: [{ w: 1.0, f: 2.0, pts: [[3.6, -0.05, 13.8], [3.2, 0.9, 10], [1.8, 2.5, 5.4], [1.0, 3.5, 1.4]] }, { w: 0.9, f: 1.8, pts: [[0, 3.55, 0.2], [-2.6, 4.6, -1.4], [-5.0, 6.1, -1.6], [-7, 7.05, -0.4]] }, { w: 0.9, f: 1.6, pts: [[2.4, 3.55, 0.4], [4.8, 4.2, 1.2], [7.4, 5.1, 0.6]] }],
    rocks: [[-13.6, 5.0, 2.0, 0.9], [-12, 6.6, 1.1], [13.8, -5.0, 1.6], [-5, 8.2, 1.3], [6.2, 6.6, 1.0]], tufts: 85, flowers: 40, bushes: 7 }));
  // ---------------------------------------------------------------- large
  P('LongRidge', 'Long Ridge', 'large', 'Long ridge with a trail along its back and three flat lookouts; good as the edge of a stage', L => {
    const crest = x => 10.6 * Math.exp(-(((x + 11) / 15) ** 2)) + 8.4 * Math.exp(-(((x - 15) / 12) ** 2)) + 1.2, zc = x => 2.6 * Math.sin(x * 0.11);
    hill(L, { seed: 40, rx: 37, rz: 17, H: 11, step: 1.25, wob: 0.09, bump: 0.5, crag: 1.3, base: (q, x, z) => { const d = z - zc(x), w = d > 0 ? 7.8 + 1.5 * noise(x * 0.12, 3) : 11.5; return RIM + (crest(x) - RIM) * sm(1.15, 0.12, Math.abs(d) / w) * sm(1.0, 0.72, q) - 0.5 * sm(1.1, 1.5, Math.abs(d) / w); },
      flats: [{ name: 'west lookout', x: -11, z: -2.6, r: 3.0, f: 2.6, y: 11.0 }, { name: 'middle rest', x: 3.0, z: 0.8, r: 2.6, f: 2.6, y: 7.0 }, { name: 'east lookout', x: 15.5, z: 2.6, r: 2.8, f: 2.4, y: 9.0 }],
      paths: [{ w: 1.3, f: 2.6, pts: [[-37, -0.1, 1], [-32.5, 0.6, 2.4], [-26, 3.6, 0.8], [-19, 7.6, -1.6], [-13, 10.9, -2.4], [-9, 11, -2.4], [-3.5, 9.2, -0.8], [1.5, 7.05, 0.8], [5, 7.05, 1.2], [10.5, 8.2, 2.4], [15.5, 9, 2.6], [21, 7.0, 1.8], [28, 3.4, 0.4], [33, 0.7, -0.6], [37.4, -0.1, -1]] }],
      rocks: [[-20, 6.4, 2.8, 0.9], [-16.8, 7.4, 1.6], [6, 9.4, 2.2, 0.9], [21, 9.6, 2.0], [-4, -9.5, 2.2], [27, -6, 1.5], [-28.5, 6.5, 1.7]], tufts: 130, flowers: 50, bushes: 12, patch: 0.12 });
  });
  P('BroadPlateau', 'Broad Plateau', 'large', 'Table-top hill with cliffs in front, a ramp road at the side and a top wide enough for a small castle or a boss fight', L => hill(L, { seed: 46, rx: 31, rz: 26, H: 9, step: 1.2, wob: 0.08, bump: 0.3, crag: 1.5,
    base: (q, x, z) => { const f = sm(-0.5, 0.35, z / 26 + 0.15 * Math.sin(x * 0.2)), w = lerp(0.42, 0.17, f); return RIM + (9 - RIM) * sm(0, 1, clamp((1 - q) / w)); },
    flats: [{ name: 'top', x: -1, z: -0.5, r: 13.5, f: 3.0, y: 9 }, { name: 'ramp landing', x: 25.0, z: 2.4, r: 2.4, f: 2.0, y: 4.6 }],
    paths: [{ w: 1.8, f: 2.4, pts: [[9, -0.1, 27.4], [13.5, 0.6, 24.6], [19.4, 2.4, 18.6], [23.6, 4.1, 10.5], [25.0, 4.6, 3], [23.6, 5.6, -3.5], [19.6, 7.6, -7.6], [13, 9, -7.4], [8, 9, -5]] }],
    rocks: [[-16, 20.5, 3.4, 0.9], [-12.6, 23, 1.9], [-20, 17, 1.8], [2, 24.4, 2.4, 0.8], [-25, 6, 2.0], [27.4, 11.5, 1.8], [-9, -9.5, 1.5], [8.6, 7.4, 1.4]], tufts: 130, flowers: 60, bushes: 12, patch: 0.13 }));
  P('LookoutPeak', 'Lookout Peak', 'large', 'The highest hill: a zigzag trail climbs past three rest ledges to a rocky lookout', L => hill(L, { seed: 52, rx: 34, rz: 32, H: 19, step: 1.25, wob: 0.08, bump: 0.6, crag: 1.7,
    base: (q, x, z) => RIM + (19.6 - RIM) * Math.pow(Math.max(0, 1 - Math.pow(Math.min(q, 1), 1.15)), 1.12),
    flats: [{ name: 'first ledge', x: 15.6, z: 18.8, r: 2.7, f: 2.0, y: 4.8 }, { name: 'second ledge', x: -14.4, z: 12.6, r: 2.7, f: 2.0, y: 10.2 }, { name: 'third ledge', x: 9.6, z: 7.6, r: 2.5, f: 1.8, y: 14.6 }, { name: 'lookout', x: 0, z: 0, r: 3.2, f: 1.8, y: 19 }],
    paths: [{ w: 1.3, f: 2.1, pts: [[-15, -0.1, 30.6], [-9, 0.8, 28], [2, 2.8, 25.4], [11, 4.5, 21.4], [15.6, 4.8, 18.8], [11, 5.6, 17.0], [1, 7.6, 17.2], [-9, 9.7, 15.6], [-14.4, 10.2, 12.6], [-10, 11.0, 10.0], [-1, 12.8, 10.6], [6, 14.3, 9.4], [9.6, 14.6, 7.6], [8.4, 15.6, 3.2], [6.2, 17.3, -1.6], [3.6, 18.6, -2.8], [1, 19, -1]] }],
    rocks: [[-3.4, 2.0, 2.4, 1.1], [-2.6, -2.8, 1.8, 1.0], [-22, 16, 3.0, 0.9], [-19.5, 19, 1.7], [21, 9, 2.6, 0.9], [6, 27.5, 2.0], [-16, -14, 2.8], [14, -15, 2.4]], tufts: 140, flowers: 50, bushes: 14, patch: 0.12 }));
  return out;
}
