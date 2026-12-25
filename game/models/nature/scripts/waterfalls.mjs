// Dayrim waterfalls: 8 cliffs of solid rock (closed on every side, nothing hollow behind the water) with a stream on
// top, falling water and a pool. The pool's outlet and the stream's inlet have the same shape as the river pieces' ends.
import { THREE, M, V, T, R, S, mul, TAU, rng, Piece, Surf, surfaceNets, simplify, noise, fbm, cell, sm, clamp, lerp, smin, smax, waveTrack, flipTrack } from './nature_common.mjs';
import { CONN, W, channel, line, finishWater, puffs, rings } from './channel.mjs';
import { G, boulder, bush, grassTuft, flower } from './ground.mjs';
const wet = M('rock_wet', 0x57606a, { rough: 0.45 }), GR = 9.8;

// path of the water after the lip: list of { t (seconds), z, y, k (0 falling, 1 running) }
function waterPath(y0, parts) {
  const p = [{ t: 0, z: 0, y: y0, k: 0 }]; let t = 0, z = 0, y = y0; const lands = [];
  for (const q of parts) {
    if (q.fall) { const [dy, leap] = q.fall, T1 = Math.sqrt(2 * dy / GR), v = leap / T1, n = Math.max(6, Math.ceil(T1 / 0.09)); for (let i = 1; i <= n; i++) { const u = T1 * i / n; p.push({ t: t + u, z: z + v * u, y: y - GR * u * u / 2, k: 0 }); } t += T1; z += leap; y -= dy; lands.push({ t, z, y }); }
    else { const [len, dy] = q.run, T1 = len / 3.4, n = Math.ceil(len / 0.7); for (let i = 1; i <= n; i++) { const u = i / n; p.push({ t: t + T1 * u, z: z + len * u, y: y - dy * u, k: 1 }); } t += T1; z += len; y -= dy; }
  }
  return { p, lands, T: t };
}
const along = (path, t) => { const p = path.p; let i = 1; while (i < p.length - 1 && p[i].t < t) i++; const a = p[i - 1], b = p[i], u = clamp((t - a.t) / (b.t - a.t)), dz = b.z - a.z, dy = b.y - a.y, l = Math.hypot(dz, dy) || 1; return { z: lerp(a.z, b.z, u), y: lerp(a.y, b.y, u), uz: -dy / l, uy: dz / l, k: b.k }; };

// one ribbon of falling water: o = { x (centre), w(t) half width, path, lip(x), seed }
function ribbon(P, name, o) {
  const { path, seed } = o, Tm = path.T, tr = [], at = (t, x, up) => { const f = along(path, t); return [x, f.y + f.uy * up, o.lip(x) + f.z + f.uz * up]; };
  const wd = t => o.w(t) * (1 + 0.06 * sm(0.1, 0.4, t) * noise(t * 5, seed)), curl = v => -0.3 * Math.abs(v) ** 5;
  const ts = path.p.map(q => q.t), nv = Math.max(6, Math.ceil(o.w(0) * 2 / 0.8)), po = [], idx = [], A = [], B = [], NA = [], NB = [], s = new Surf(), am = (t, v) => 0.11 * sm(0, 0.25, t) * (1 - v ** 4), ph = (t, v) => TAU * 1.5 * t + 4 * Math.sin(v * 2.2 + seed) + 2 * noise(v * 3, seed);
  const g = ts.map(t => Array.from({ length: nv + 1 }, (_, j) => { const v = j / nv * 2 - 1; return s.vert(at(t, o.x + v * wd(t), curl(v) * sm(0, 0.3, t)), [t, v]); }));
  for (let i = 0; i < g.length - 1; i++) for (let j = 0; j < nv; j++) { const a = g[i][j], b = g[i][j + 1], c = g[i + 1][j], d = g[i + 1][j + 1]; s.tri(a, c, b, 'f'); s.tri(b, c, d, 'f'); }
  s.normals(); const geo = s.geometries().f, q = geo.userData.q, d = [0, 1].map(() => new Float32Array(q.length * 3));
  q.forEach(([t, v], i) => { const f = along(path, t), a = am(t, v), p = ph(t, v); [Math.cos(p), Math.sin(p)].forEach((c, k) => { d[k][i * 3 + 1] = f.uy * a * c; d[k][i * 3 + 2] = f.uz * a * c; }); });
  P.mesh(name, W.fall, geo, [{ name: 'WaveA', pos: d[0] }, { name: 'WaveB', pos: d[1] }]); tr.push(waveTrack(name, 4, 6, 1, 8));
  // streaks that race down: 6 poses of a flipbook, 8 rounds in 4 seconds
  const per = 0.5, K = 6, seg = 6, r = rng(seed * 991 + 3), lanes = Math.ceil(o.w(0) * 2 / (o.gap ?? 0.36)), sets = { foam: [[], []], pale: [[], []] }; for (const k in sets) sets[k][1] = Array.from({ length: K }, () => []);
  for (let l = 0; l < lanes; l++) {
    const v0 = (l + 0.5) / lanes * 2 - 1 + (r() - 0.5) / lanes, off = r() * per, len = 0.13 + r() * 0.24, w = (0.05 + r() * 0.13) * (o.fat ?? 1), [ba, tg] = sets[r() < 0.62 ? 'foam' : 'pale'];
    for (let n = -1; n <= Math.ceil(Tm / per); n++) for (let k = 0; k <= K; k++) for (let i = 0; i <= seg; i++) for (const e of [-1, 1]) {
      const u = i / seg, t = clamp(n * per + off + k / K * per + (u - 0.5) * len, 0, Tm), hw = e * w * Math.pow(Math.sin(Math.PI * clamp(u, 0.02, 0.98)), 0.7) * (0.35 + 0.65 * sm(0, 0.35, t)), p = at(t, o.x + v0 * wd(t) * 0.97 + hw, 0.09 + 0.09 * sm(0, 0.25, t) + curl(v0) * sm(0, 0.3, t)); (k ? tg[k - 1] : ba).push(...p);
    }
  }
  for (const k in sets) {
    const [ba, tg] = sets[k], nvS = (seg + 1) * 2, keep = [[], ...tg.map(() => [])]; let cnt = 0;
    for (let q1 = 0; q1 < ba.length / 3 / nvS; q1++) { const all = [ba, ...tg].map(a => a.slice(q1 * nvS * 3, (q1 + 1) * nvS * 3)); if (!all.some(a => Math.abs(a[1] - a[a.length - 2]) + Math.abs(a[2] - a[a.length - 1]) > 0.15)) continue; all.forEach((a, i) => { for (const x of a) keep[i].push(x); }); cnt++; }
    if (!cnt) continue; const ix = []; for (let c = 0; c < cnt; c++) for (let i = 0; i < seg; i++) { const a = c * nvS + i * 2; ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(keep[0], 3)); ge.setAttribute('normal', new THREE.Float32BufferAttribute(keep[0].map((_, i) => [0, 0.45, 0.89][i % 3]), 3)); ge.setIndex(ix);
    P.mesh(name + '_' + k, k === 'foam' ? W.foam : W.pale, ge, keep.slice(1).map((a, i) => ({ name: 'Rush' + (i + 1), pos: new Float32Array(a.map((x, j) => x - keep[0][j])) }))); tr.push(flipTrack(name + '_' + k, K, 4, 8));
  }
  return tr;
}
// drops that leap out of the foam: list of [x, y, z, reach]
function drops(P, name, list, seed) {
  const K = 6, r = rng(seed), ba = [], tg = Array.from({ length: K }, () => []), no = [], idx = [], ico = Surf.fromGeometry(new THREE.IcosahedronGeometry(1, 0));
  for (const [x, y, z, h] of list) { const p0 = r(), a = r() * TAU, sp = (0.4 + r() * 0.9) * h, sz = 0.05 + r() * 0.07; for (const g of [0, -1]) { const st = ba.length / 3; for (let k = 0; k <= K; k++) { const u = clamp(k / K + p0 + g), c = [x + Math.cos(a) * sp * u, y + 4 * h * u * (1 - u) * 0.8, z + Math.abs(Math.sin(a)) * sp * u], s = sz * Math.min(1, 5 * u * (1 - u)) + 0.0005; for (const v of ico.v) (k ? tg[k - 1] : ba).push(c[0] + v.p[0] * s, c[1] + v.p[1] * s, c[2] + v.p[2] * s); } for (const v of ico.v) no.push(...v.n); for (const t of ico.t) idx.push(st + t[0], st + t[1], st + t[2]); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(ba, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(no, 3)); g.setIndex(idx);
  P.mesh(name, W.foam, g, tg.map((a, k) => ({ name: 'Leap' + (k + 1), pos: new Float32Array(a.map((v, i) => v - ba[i])) }))); return flipTrack(name, K, 4, 4);
}
// the rock: o = { H, half, back, tiers: [{ y, z(x) front edge, w channel half width }], clear(x, y) -> furthest z the rock may reach, topIn(x, z) -> true under the top stream }
function cliff(P, o) {
  const { H, half, back, seed } = o, h = o.voxel ?? 0.6, am = o.amp ?? 1.5, bat = o.batter ?? 0.1;
  const chunk = (x, y, z) => { const a = cell(x * 0.36 + seed, y * 0.17 + seed * 2, z * 0.36)[1] - 0.5, b = cell(x * 0.8 + 5, y * 0.4 + seed, z * 0.8)[1] - 0.5; return am * a + am * 0.38 * b; };
  const F = (x, y, z) => {
    const c = chunk(x, y, z), low = clamp((H - y) / H); let best = 1e9;
    const side = Math.abs(x) - (half + bat * 1.2 * (H - y) - 0.5) - c * 0.9, bk = back - z - Math.min(0, c * 0.35);
    for (const t of o.tiers) {
      let zf = t.z(x) + 0.3 + bat * Math.max(0, t.y - y) - 1.6 * sm(half * 0.72, half * 1.05, Math.abs(x)) + c * sm(t.y + 0.2, t.y - 1.6, y); const cl = o.clear(x, y); zf = Math.min(zf, cl);
      const lat = smax(smax(side + (t.in ?? 0), z - zf, 2.2), bk, 0.7); best = Math.min(best, smax(lat, y - t.top(x, z), 0.35));
    }
    return Math.max(best, -0.8 - y);
  };
  const front = Math.max(...o.tiers.map(t => t.z(0) + bat * t.y)) + 4 + am, wide = half + bat * 1.3 * H + 2 + am;
  let s = surfaceNets(F, [-wide, -1.6, back - 1.2], [wide, H + 2.4, front], h);
  // keep the one big solid, drop stray crumbs
  { const par = s.v.map((_, i) => i), f = i => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }; for (const t of s.t) { par[f(t[0])] = f(t[1]); par[f(t[1])] = f(t[2]); } const n = new Map(); for (const t of s.t) { const k = f(t[0]); n.set(k, (n.get(k) ?? 0) + 1); } const big = [...n].sort((a, b) => b[1] - a[1])[0][0]; s.t = s.t.filter(t => f(t[0]) === big); }
  s = simplify(s, (o.tris ?? 6500) / s.t.length, 0.03);
  const topAt = (x, z) => { let b = -1e9; for (const t of o.tiers) if (z < t.z(x) + 1.3) b = Math.max(b, t.y); return b < 0 ? 1e9 : b; };
  s.split('a', 'grass', (p, n) => { const drip = 0.45 + 1.3 * Math.max(0, noise(p[0] * 0.75 + seed, p[2] * 0.75)), t = topAt(p[0], p[2]); return Math.min(o.dry(p[0], p[2]) * 9, Math.max(p[1] - (t - drip), n[1] > 0.8 && p[1] > 1 ? 0.3 : -9)); });
  s.split('a', 'wet', p => o.wet(p[0], p[1], p[2]));
  s.split('a', 'moss', (p, n) => noise(p[0] * 0.28 + seed, p[1] * 0.16, p[2] * 0.28) + 0.35 * n[1] - 0.42); s.split('a', 'dark', p => Math.sin(p[1] * 1.25 + 2.2 * noise(p[0] * 0.2, p[1] * 0.15, p[2] * 0.2) + seed) - 0.45); s.split('grass', 'light', p => noise(p[0] * 0.3, seed, p[2] * 0.3) - 0.1);
  P.addSurf(s, { a: G.rock, dark: G.rockD, moss: G.moss, grass: G.grass, light: G.light, wet }, ['a', 'dark', 'wet', 'moss'], 'cliff'); return s;
}
// puts the parts together. o: { H, half, depth, streams: [{ x, w, spread }], lip(x), parts (path of the water), pool: { w, len }, ... }
function fall(P, o) {
  const { H, half, depth, seed } = o, lip = o.lip ?? (() => 0), path = waterPath(H + CONN.level, o.parts), end = path.lands.at(-1), st = o.streams, topW = Math.max(...st.map(s => Math.abs(s.x) + s.w)), two = st.length > 1, isl = two ? st[1].x - st[1].w : 0;
  const zAt = y => { const p = path.p; let z = p[0].z; for (const q of p) if (q.y >= y - 0.05) z = q.z; return z; }, near = x => Math.min(...st.map(s => Math.abs(x - s.x) - s.w)), wmax = s => s.w + (s.spread ?? 0.4);
  // rock keeps behind the water: at height y the water is at lip + zAt(y)
  const back = -depth, L = depth, Wt = s => lerp(5, topW, sm(1.5, L - 1.5, s)), stream = (x, z) => Math.abs(x) - Wt(z + depth);
  const tops = o.tiers ?? [{ y: H, z: lip }];
  cliff(P, {
    H, half, back, seed, amp: o.amp, batter: o.batter, tris: o.tris, voxel: o.voxel,
    tiers: tops.map((t, i) => ({ ...t, top: (x, z) => {
      const w = near(x), rim = t.y + 0.62 + 0.5 * noise(x * 0.5, z * 0.5, seed);
      if (i === 0) { const front = sm(-1.5, -0.7, z - lip(x)), d = stream(x, z), under = lerp(H - 1.35, H - 0.07 + 0.25 * noise(x * 0.4, z * 0.4) * sm(4.2, 6, d), sm(3.2, 3.9, d)); return lerp(under, lerp(t.y + 0.02, rim, sm(0.15, 1.3, w)), front * sm(4.2, 3.2, d)); }
      return lerp(t.y + 0.02, rim, sm(0.2, 1.4, w));
    } })),
    clear: (x, y) => { let m = 1e9; for (const s of st) { const k = Math.abs(x - s.x) - wmax(s); if (k < 1.6) m = Math.min(m, lip(x) + zAt(y) - 0.42 + 3.2 * sm(0.5, 1.6, k)); } return m; },
    dry: (x, z) => (near(x) < 0.25 && z > lip(x) - 1) || (stream(x, z) < 0.3 && z < lip(x)) ? -1 : 1, wet: (x, y, z) => 1.1 + 0.8 * noise(x * 0.6, y * 0.25, seed) - Math.min(...st.map(s => Math.abs(x - s.x) - wmax(s))) - (z < lip(x) - 0.8 ? 99 : 0),
  });
  const tr = [], ln = line([{ len: L }]), turn = f => ({ c: V(f.c.z, 0, f.c.x + back), t: V(0, 0, 1), n: V(-1, 0, 0) });
  // stream on top (flows towards +z)
  const topc = channel(P, { pre: 'top_', name: 'top', at: s => turn(ln.at(s)), L, W: Wt, I: two ? s => isl * sm(L * 0.35, L - 0.5, s) : undefined, y: () => H, bottom: H - 1.9, seed: seed + 1, ends: [1, 0], shift: 0, step: 1.5, inner: two ? 8 : 3, nv: 10, tufts: o.topTufts ?? 16, flowers: 6, stoneGap: 1.7, wobble: true, foamFade: s => 1 - sm(L - 1.2, L - 0.1, s),
    shear: (s, x) => { const u = s / L, b = lip(x) * sm(0, 1, u); return b - 0.95 * u ** 6 * sm(topW + 0.1, topW + 1.1, Math.abs(x)); }, side: G.rockD, free: (s, x) => s < L - 1.4, bushes: o.topBushes });
  tr.push(...topc.tracks);
  st.forEach((s, i) => tr.push(...ribbon(P, 'fall' + (i + 1), { x: s.x, w: t => lerp(s.w, wmax(s), sm(0, path.T, t)), path, lip, seed: seed * 3 + i, fat: o.fat, gap: o.gap })));
  // pool and outlet
  const z0 = -1.4 + Math.min(0, lip(0)), zE = end.z + lip(0), pl = o.pool, zOut = zE + pl.len, Lp = zOut - z0, lp = line([{ len: Lp }]), Wp = s => lerp(pl.w, 5, sm(Lp * (pl.narrow ?? 0.45), Lp - 2.6, s)), shp = -(Lp % 4), poolTop = 0;
  const pc = channel(P, { pre: 'pool_', name: 'pool', at: s => ({ c: V(0, 0, z0 + lp.at(s).c.x), t: V(0, 0, 1), n: V(-1, 0, 0) }), L: Lp, W: Wp, seed: seed + 5, ends: [0, 1], shift: shp, step: 1.5, inner: 4, nv: 14, wave: 0.06, tufts: o.tufts ?? 26, flowers: o.flowers ?? 12, foamFade: s => sm(zE - z0 + 0.6, zE - z0 + 3.4, s), foamFrom: 0, reeds: o.reeds, bushes: o.bushes, pads: o.pads, free: (s, x) => s > (o.poolFree ?? 3.4) + z0 * 0 - 0 });
  tr.push(...pc.tracks);
  // foam, rings and leaping drops wherever the water lands
  const pf = [], ri = [], dr = [], r = rng(seed * 57 + 1);
  path.lands.forEach((l, k) => { const last = k === path.lands.length - 1, y = last ? CONN.level : l.y; for (const s of st) { const w = lerp(s.w, wmax(s), l.t / path.T), n = Math.ceil(w * 2 / 0.55); for (let row = 0; row < (last ? 2 : 1); row++) for (let i = 0; i <= n; i++) { const x = s.x + (i / n * 2 - 1) * (w + 0.35) + (r() - 0.5) * 0.3, sz = (last ? 0.34 : 0.22) * (0.8 + r() * 0.8) * (o.foamSize ?? 1) * (row ? 0.75 : 1); pf.push([x, y + sz * 0.1, lip(x) + l.z + 0.1 + row * (0.65 + 0.3 * r()) + (r() - 0.5) * 0.4, sz]); } const nd = Math.ceil(w * (last ? 5 : 2)); for (let i = 0; i < Math.min(nd, 34); i++) { const x = s.x + (r() * 2 - 1) * w; dr.push([x, y, lip(x) + l.z + 0.2, (last ? 1.1 : 0.6) * (0.5 + r()) * (o.foamSize ?? 1)]); } if (last) ri.push([s.x, y + 0.075, lip(s.x) + l.z + 1.1, Math.min(w + 2.6, pl.w - 0.6), 0.62]); } });
  tr.push(puffs(P, 'splash_foam', pf, 6), rings(P, 'rings', ri, 3, 2), drops(P, 'drops', dr, seed + 9));
  // rocks in and round the pool, bushes on the ledges
  for (const [x, z, w, k] of o.rocks ?? []) boulder(P, x, (k ?? 0) - 0.1, z, w, w * 0.85, w * 0.9, x * 2.3 + z + seed, { detail: w > 1.7 ? 2 : 1 });
  P.part('plants', V(0, 0, 0), () => { for (const [x, y, z, w] of o.greens ?? []) { bush(P, x, y, z, w, w * 0.8, x + z + seed); P.plantH.push([x, z, y]); } });
  // a rock that closes the upstream end; hide or remove this node when a river feeds the waterfall
  P.part('backstop', V(0, H, back), () => { [[-6.1, 2.6, 2.4], [-3.7, 3.6, 3.4], [-1.0, 3.9, 4.0], [1.9, 3.7, 3.7], [4.6, 3.4, 3.1], [6.6, 2.4, 2.2]].forEach(([x, w, h], i) => boulder(P, x, H - 0.75, back + 1.15 + 0.25 * Math.sin(i * 2.2), w * 1.25, h * 1.1, 2.9, seed + i * 2.2, { detail: 2, up: 0.24 })); });
  P.extra.fallHeight = H; P.extra.backstop = P.id + '_backstop';
  finishWater(P, tr, { in: [V(0, H, back), V(0, 0, 1)], out: [V(0, 0, zOut), V(0, 0, 1)] }, ['plants']);
}
export function waterfalls(ids) {
  const out = [], P = (id, name, desc, o) => { if (ids && !ids.includes(id)) return; const L = new Piece('waterfalls', id, name, desc, {}); fall(L, o); out.push(L); };
  const D = H => H + CONN.level - 0.15;
  P('ForestFall', 'Forest Fall', 'Low, mossy fall among bushes, the smallest of the set', { seed: 3, H: 6, half: 11.2, depth: 12, amp: 1.3, streams: [{ x: 0, w: 2.4 }], parts: [{ fall: [D(6), 1.9] }], pool: { w: 6.6, len: 13 }, reeds: [[9, 6], [10.5, -6]], bushes: [[8, 9.0, 1.7], [10, -8.6, 1.5]], greens: [[-7.5, 5.95, -3.6, 1.9], [7.4, 5.95, -5, 1.6], [-5.4, 0.3, 2.6, 1.5]], rocks: [[-4.6, 2.4, 1.6], [4.4, 1.9, 1.9], [-3.4, 4.0, 1.0], [5.6, 4.4, 1.1]], tris: 5000 });
  P('RibbonFall', 'Ribbon Fall', 'Slim ribbon of water dropping down a tall cliff', { seed: 9, H: 18, half: 11.4, depth: 13, amp: 1.9, streams: [{ x: 0, w: 1.3, spread: 0.7 }], parts: [{ fall: [D(18), 2.8] }], pool: { w: 6.4, len: 14 }, greens: [[-6.6, 17.95, -3.4, 2.0], [6.9, 17.95, -4.2, 1.7]], rocks: [[-3.8, 3.2, 2.0], [3.9, 2.8, 1.7], [-5.2, 5.2, 1.2], [4.9, 5.2, 1.1]], reeds: [[11, 6]], tris: 7000 });
  P('CurtainFall', 'Curtain Fall', 'Wide, even curtain of water across a broad cliff', { seed: 14, H: 10, half: 15.5, depth: 13, amp: 1.5, streams: [{ x: 0, w: 7.2, spread: 0.3 }], parts: [{ fall: [D(10), 2.4] }], pool: { w: 9.6, len: 15 }, greens: [[-12, 9.95, -4, 2.0], [12.2, 9.95, -5, 1.8]], rocks: [[-9.0, 3.0, 2.2], [9.0, 2.6, 1.9], [-6.8, 4.6, 1.2], [7.6, 5.0, 1.3], [0.8, 4.2, 1.2]], reeds: [[12, 6], [12.5, -6]], tris: 7000 });
  P('SteppedCascade', 'Stepped Cascade', 'Water that drops over three rock steps, resting on a ledge after each', { seed: 21, H: 14, half: 12.6, depth: 13, amp: 1.4, batter: 0.07, streams: [{ x: 0, w: 2.8, spread: 1.4 }], tiers: [{ y: 14, z: () => 0 }, { y: 9.2, z: () => 4.9, in: 0.8 }, { y: 4.6, z: () => 9.8, in: 1.9 }], parts: [{ fall: [4.8, 1.5] }, { run: [3.6, 0] }, { fall: [4.6, 1.5] }, { run: [3.4, 0] }, { fall: [4.6 + CONN.level - 0.15, 1.5] }], pool: { w: 7.4, len: 13.5 }, poolFree: 13, greens: [[-7.8, 13.95, -3.6, 1.9], [7.6, 9.6, 2.6, 1.6], [-7.4, 9.6, 2.8, 1.4], [-6.6, 5.0, 7.4, 1.6], [7.2, 5.0, 7.2, 1.3]], rocks: [[-5.4, 13.2, 1.7], [5.4, 13.0, 1.9], [6.4, 15.0, 1.1]], tris: 8500 });
  P('TwinFalls', 'Twin Falls', 'Two streams that fall side by side round a rock in the middle', { seed: 27, H: 13, half: 14, depth: 14, amp: 1.6, streams: [{ x: -4.3, w: 1.9, spread: 0.5 }, { x: 4.3, w: 1.9, spread: 0.5 }], parts: [{ fall: [D(13), 2.4] }], pool: { w: 9.2, len: 15 }, greens: [[0, 13.5, -1.0, 1.9], [-10.4, 12.95, -4, 1.9], [10.6, 12.95, -4, 1.7]], rocks: [[0, 3.0, 2.8], [1.6, 4.4, 1.3], [-8.2, 3.6, 1.8], [8.4, 3.4, 2.0]], reeds: [[12, -6]], tris: 7500 });
  P('HorseshoeFall', 'Horseshoe Fall', 'Broad fall that curves inward like a horseshoe', { seed: 33, H: 12, half: 17.5, depth: 17, amp: 1.5, lip: x => -5.2 * (1 - clamp(Math.abs(x) / 10) ** 2) + 0, streams: [{ x: 0, w: 8.6, spread: 0.2 }], parts: [{ fall: [D(12), 2.2] }], pool: { w: 11, len: 20, narrow: 0.5 }, poolFree: 8, greens: [[-13.4, 11.95, -5, 2.1], [13.6, 11.95, -5, 2.1]], rocks: [[-10.6, 3.6, 2.3], [10.8, 3.2, 2.1], [-1.2, 1.4, 1.4], [2.4, 2.2, 1.1]], reeds: [[16, 6]], tris: 8000 });
  P('LeapingFall', 'Leaping Fall', 'Jet of water that shoots out over the edge and lands far from the cliff, like the one in the game now, with solid rock behind it', { seed: 40, H: 15, half: 11.6, depth: 13, amp: 1.8, batter: 0.06, streams: [{ x: 0, w: 1.7, spread: 0.6 }], parts: [{ fall: [D(15), 7.6] }], pool: { w: 7.2, len: 13 }, poolFree: 4, greens: [[-6.8, 14.95, -3.2, 2.0], [6.6, 14.95, -3.6, 1.9], [-6.2, 0.2, 3.0, 1.4]], rocks: [[-4.8, 3.2, 1.9], [5.2, 3.0, 1.7], [-5.4, 8.6, 1.2], [4.9, 9.4, 1.3]], tris: 6500 });
  P('ThunderFall', 'Thunder Fall', 'Giant of the set: a huge, heavy fall in clouds of foam', { seed: 47, H: 26, half: 17, depth: 16, amp: 2.4, voxel: 0.75, streams: [{ x: 0, w: 5, spread: 1.0 }], parts: [{ fall: [D(26), 4.4] }], pool: { w: 11.5, len: 20 }, foamSize: 1.9, fat: 1.6, gap: 0.5, greens: [[-10.8, 25.95, -4.6, 2.4], [11.2, 25.95, -4.8, 2.2]], rocks: [[-9.4, 5.4, 3.4], [9.8, 4.8, 3.0], [-7.4, 8.4, 1.8], [8.6, 8.6, 1.6]], reeds: [[18, 6]], tris: 9000 });
  return out;
}
