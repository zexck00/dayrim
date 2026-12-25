// Dayrim rivers: 9 pieces of one river that join end to end, so a river can have any length and shape.
import { THREE, V, T, TAU, Piece, noise, sm, clamp, lerp, rng } from './nature_common.mjs';
import { CONN, W, channel, line, finishWater, puffs, rings } from './channel.mjs';
import { G, boulder, bush, grassTuft } from './ground.mjs';
const D = Math.PI / 180;
export function rivers(ids) {
  const out = [], P = (id, name, desc, fn, x = {}) => { if (ids && !ids.includes(id)) return; const L = new Piece('rivers', id, name, desc, { ...x }); fn(L); out.push(L); };
  const run = (L, segs, o = {}) => {
    const l = line(segs), c = channel(L, { at: l.at, L: l.L, ...o }), a = l.at(0), b = l.at(l.L), y = o.y ?? (() => 0), tr = c.tracks;
    if (o.more) tr.push(...o.more(c, l)); const conn = { in: [a.c.clone().setY(y(0)), a.t] }; if (o.cap !== 'lake') conn.out = [b.c.clone().setY(y(l.L)), b.t];
    L.extra.length = l.L; finishWater(L, tr, conn); return c;
  };
  P('LongReach', 'Long Reach', 'Straight stretch of river, 40 m long', L => run(L, [{ len: 40 }], { seed: 3, tufts: 46, flowers: 16, reeds: [[9, 5], [12, 5], [28, -5], [30, -5]], bushes: [[18, -8.0, 1.5], [34, 8, 1.3]] }));
  P('ShortReach', 'Short Reach', 'Straight stretch, 12 m long, to make a river just the right length', L => run(L, [{ len: 12 }], { seed: 5, tufts: 14, flowers: 6, reeds: [[6, 5]] }));
  P('LeftBend', 'Left Bend', 'Turns the river 45 degrees to the left', L => run(L, [{ len: 24, turn: 45 * D }], { seed: 7, step: 1.3, tufts: 28, flowers: 10, reeds: [[12, -5]], bushes: [[11, 7.8, 1.5]] }));
  P('RightBend', 'Right Bend', 'Turns the river 45 degrees to the right', L => run(L, [{ len: 24, turn: -45 * D }], { seed: 11, step: 1.3, tufts: 28, flowers: 10, reeds: [[11, 5], [13, 5]], bushes: [[13, -7.8, 1.5]] }));
  P('Winding', 'Winding Reach', 'Lazy S-shaped stretch, 48 m long, that ends flowing the same way it started', L => run(L, [{ len: 2 }, { len: 11, turn: 50 * D }, { len: 22, turn: -100 * D }, { len: 11, turn: 50 * D }, { len: 2 }], { seed: 13, step: 1.4, tufts: 50, flowers: 18, reeds: [[14, 5], [16, 5], [34, -5]], bushes: [[24, 7.9, 1.6], [10, -7.9, 1.3]] }));
  P('Rapids', 'Rapids', 'Fast, rocky stretch, 40 m long, that drops 2 m over three small steps in white water', L => {
    const y = s => 2 - 0.7 * sm(8, 10.2, s) - 0.65 * sm(18, 20.2, s) - 0.65 * sm(28, 30.2, s), r = rng(77);
    run(L, [{ len: 40 }], { seed: 17, y, step: 1.1, wave: 0.075, bottom: -1.9, tufts: 34, flowers: 10, stoneGap: 1.25, wstep: 0.5, extraLanes: [[-0.7, 1.9, 2.8, 0.13], [-0.3, 0.2, 2.9, 0.15], [0.15, 2.7, 2.9, 0.14], [0.56, 0.9, 2.8, 0.13], [-0.5, 3.6, 2.2, 0.1], [0.36, 1.1, 2.2, 0.1]],
      more: (c) => {
        const rk = [[7.6, -2.6, 1.7], [8.4, 1.4, 1.3], [8.8, 3.9, 1.5], [17.6, 0.2, 2.0], [18.4, -3.8, 1.5], [18.2, 3.4, 1.4], [27.8, -1.6, 1.6], [28.4, 2.6, 2.0], [28.6, -4.2, 1.2], [13.6, 2.2, 1.2], [23.4, -2.4, 1.3], [35, 1.8, 1.1]], pf = [], ri = [];
        rk.forEach(([s, x, w], i) => { boulder(L, ...c.pos(s, x, y(s) - 0.55), w, w * 1.15, w * 0.9, 200 + i * 3.1, { detail: 1, moss: i % 3 === 0, up: 0.32 }); for (const k of [-0.45, 0.45]) pf.push([...c.pos(s + w * 0.42, x + k * w, y(s + w * 0.4) + 0.24), 0.2 + 0.12 * r()]); });
        for (const s of [10.4, 20.4, 30.4]) for (let x = -4.4; x <= 4.4; x += 0.62) pf.push([...c.pos(s + 0.5 * r(), x + 0.3 * r(), y(s) + 0.22), 0.2 + 0.22 * r()]);
        return [puffs(L, 'rapids_foam', pf, 6)];
      } });
  }, { drop: 2 });
  P('RiverIsland', 'River Island', 'The river splits round a grassy island and joins again, 48 m long', L => {
    const I = s => 3.8 * Math.pow(Math.max(0, Math.sin(Math.PI * clamp((s - 12) / 24))), 0.75), Wd = s => 5 + 4.4 * sm(4, 19, s) * sm(44, 29, s);
    run(L, [{ len: 48 }], { seed: 19, I, W: Wd, step: 1.2, inner: 9, nv: 16, tufts: 50, flowers: 16, reeds: [[10, 5], [38, -5]], bushes: [[24, 0, 2.2], [21, 1.4, 1.4], [27.4, -1.0, 1.3]] });
  });
  P('SteppingStones', 'Stepping Stones', 'Shallow crossing, 24 m long, with a row of flat stones to walk or jump across', L => {
    run(L, [{ len: 24 }], { seed: 23, tufts: 26, flowers: 10, reeds: [[19, 5]], bushes: [[5, 7.9, 1.3]], free: (s, x) => Math.abs(s - 12) > 1.1,
      more: (c, l) => {
        const st = [[-4.9, 0.1], [-3.35, -0.25], [-1.7, 0.2], [0, -0.15], [1.65, 0.25], [3.3, -0.1], [4.85, 0.15]], ri = [];
        st.forEach(([x, d], i) => { const p = c.pos(12 + d, x, 0), w = 1.3 + 0.15 * Math.sin(i * 2.3), g = new THREE.CylinderGeometry(w / 2 * 0.94, w / 2 * 1.12, 1.9, 9, 1), q = g.attributes.position; for (let k = 0; k < q.count; k++) { const a = Math.atan2(q.getZ(k), q.getX(k)), f = Math.hypot(q.getX(k), q.getZ(k)) > 0.01 ? 1 + 0.12 * noise(Math.cos(a) * 1.7 + i * 3, Math.sin(a) * 1.7) : 1; q.setX(k, q.getX(k) * f); q.setZ(k, q.getZ(k) * f * 0.92); } const f = g.toNonIndexed(); f.computeVertexNormals(); L.add(i % 2 ? G.rock : G.rockL, f, T(p[0], 0.5 - 0.95, p[2])); ri.push([p[0], CONN.level + 0.05, p[2], w * 0.72, 0.95]); });
        return [rings(L, 'stone_rings', ri, 2, 2)];
      } });
    const d = L.off; L.extra.steppingStones = { topHeight: 0.5, gap: 0.35 };
  });
  P('LakeEnd', 'Lake', 'Wide lake with lily pads and reeds where the river comes to rest; it closes the river', L => {
    const len = 43.9, Lk = 39.5, el = (s, a, b) => b * Math.sqrt(Math.max(0, 1 - ((s - 22.5) / a) ** 2)), Wd = s => s >= Lk ? 0 : s < 5 ? 5 : lerp(5, el(s, 17, 17.5), s < 22.5 ? sm(4.5, 13, s) : 1), outer = s => Math.max(0.7, lerp(9.3, el(s, 21.45, 21.9), s < 22.5 ? sm(4, 12.5, s) : 1)), rows = [];
    for (let i = 0; i <= 25; i++) rows.push(35 * i / 25); for (const s of [36.2, 37.2, 38.1, 38.8, 39.4, 40, 40.7, 41.5, 42.3, 43, 43.5, 43.9]) rows.push(s);
    run(L, [{ len }], { seed: 29, W: s => Math.max(Wd(s), 0.02), outer, cap: 'lake', ends: [1, 0], rows, inner: 6, nv: 18, tip: Lk, ellipse: [22.5, 17, 17.5], waterTo: 40.05, waterW: s => s < 22.5 ? Wd(s) + 0.45 : el(s, 17.55, 17.95), wave: 0.035, foamFade: s => 1 - sm(12, 24, s), tufts: 60, flowers: 26, stoneGap: 2.2, free: s => s < 36, reeds: [[14, 5], [16, 5], [30, 5], [32, 5], [20, -5], [34, -5]], pads: [[20, 9, 1.0], [21.4, 10.2, 0.7], [19, 10.6, 0.8], [27, -9.6, 1.05], [28.4, -8.4, 0.7], [25.8, -11, 0.8], [31, 4, 0.9], [32.4, 5.2, 0.65], [17, -8, 0.85]] });
  }, { closesRiver: true });
  return out;
}
