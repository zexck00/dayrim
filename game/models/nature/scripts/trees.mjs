// Dayrim trees: 10 trees, small (under 4 m), medium (5 to 9 m) and large (12 m and up).
import { THREE, M, V, T, R, S, mul, TAU, rng, sweep, taper, sphere, lathe, cyl, Piece, Surf, ball, stone, noise, fbm, sm, clamp, lerp, tuft, swayTrack, ease } from './nature_common.mjs';

// adds one triangle whose front side faces along N (lighting needs the two to agree)
function face(Q, W, A, Bv, C, N) { const f = Bv.clone().sub(A).cross(C.clone().sub(A)); if (f.dot(N) < 0) [Bv, C] = [C, Bv]; for (const v of [A, Bv, C]) { Q.push(v.x, v.y, v.z); W.push(N.x, N.y, N.z); } }
const leafM = (n, c) => M(n, c, { rough: 0.75, double: true });
const bark = M('bark_brown', 0x6b4a32, { rough: 0.95 }), barkD = M('bark_dark', 0x47301f, { rough: 0.95 });

// ---- crown made of overlapping lumpy balls, cut into three tones, with loose leaves standing out of it
function crown(L, blobs, mat, o = {}) {
  const r = rng(o.seed ?? 5), inside = (p, skip) => blobs.some((b, k) => k !== skip && ((p[0] - b.c[0]) / b.r[0]) ** 2 + ((p[1] - b.c[1]) / (b.r[1] * (p[1] < b.c[1] ? 0.72 : 1))) ** 2 + ((p[2] - b.c[2]) / b.r[2]) ** 2 < (o.cull ?? 0.72));
  const mid = [0, 1, 2].map(k => blobs.reduce((s, b) => s + b.c[k], 0) / blobs.length), top = Math.max(...blobs.map(b => b.c[1] + b.r[1])), low = Math.min(...blobs.map(b => b.c[1] - b.r[1]));
  const nf = o.tone ?? 1.4 / (blobs[0].r[0]), leaves = { mid: [[], []], light: [[], []], dark: [[], []] };
  blobs.forEach((b, k) => {
    const g = ball(b.r[0], b.r[1], b.r[2], b.d ?? o.d ?? 2, o.amp ?? 0.16, (o.seed ?? 5) + k * 3.7, o.freq ?? 1.8); g.applyMatrix4(mul(T(...b.c), R(0, k * 1.3, 0)));
    const s = Surf.fromGeometry(g, 'mid');
    s.t = s.t.filter(t => !t.slice(0, 3).every(i => inside(s.v[i].p, k)));
    const lit = (p, n) => 0.62 * n[1] - 0.18 * n[0] + 0.3 * n[2] * 0.6 + 0.4 * ((p[1] - low) / (top - low)) + 0.34 * noise(p[0] * nf, p[1] * nf, p[2] * nf + k) - (o.light ?? 0.66);
    s.split('mid', 'light', lit); s.split('mid', 'dark', (p, n) => -lit(p, n) - (o.dark ?? 0.72));
    const gs = s.geometries(); for (const q in gs) L.add(mat[q], gs[q]);
    // loose leaves
    const area = s.t.map(t => Math.hypot(...s.faceN(t)) / 2), tot = area.reduce((a, c) => a + c, 0), n = Math.round(tot * (o.density ?? 6)), ls = o.leaf ?? 0.16;
    for (let i = 0; i < n; i++) {
      let u = r() * tot, j = 0; while (j < area.length - 1 && u > area[j]) u -= area[j++];
      const t = s.t[j]; let a = r(), c = r(); if (a + c > 1) { a = 1 - a; c = 1 - c; }
      const P = V(0, 0, 0), N = V(0, 0, 0); [[t[0], 1 - a - c], [t[1], a], [t[2], c]].forEach(([q, w]) => { P.addScaledVector(V(...s.v[q].p), w); N.addScaledVector(V(...s.v[q].n), w); });
      if (inside([P.x, P.y, P.z], k)) continue; N.normalize();
      const dir = V(r() - 0.5, r() - 0.75, r() - 0.5).normalize().addScaledVector(N, 0.75).normalize(), side = new THREE.Vector3().crossVectors(dir, N).normalize(), z = ls * (0.7 + r() * 0.7), w = z * (o.leafW ?? 0.36);
      const A = P.clone().addScaledVector(N, -0.03 * z), B = A.clone().addScaledVector(dir, z * 0.45).addScaledVector(side, w).addScaledVector(N, z * 0.1), C = A.clone().addScaledVector(dir, z * 0.45).addScaledVector(side, -w).addScaledVector(N, z * 0.1), D = A.clone().addScaledVector(dir, z);
      const tone = t[3] === 'light' ? (r() < 0.75 ? 'light' : 'mid') : t[3] === 'dark' ? (r() < 0.6 ? 'dark' : 'mid') : (r() < 0.45 ? 'light' : 'mid'), out = leaves[tone];
      face(out[0], out[1], A, B, D, N); face(out[0], out[1], A, D, C, N);
    }
  });
  for (const k in leaves) if (leaves[k][0].length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(leaves[k][0], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(leaves[k][1], 3)); L.add(mat[k], g); }
}
const B = (x, y, z, rx, ry = rx, rz = rx, d) => ({ c: [x, y, z], r: [rx, ry, rz], d });
const tones = (n, dark, mid, light) => ({ dark: leafM(n + '_dark', dark), mid: leafM(n, mid), light: leafM(n + '_light', light) });
// trunk through points with a flared foot and roots
function trunk(L, mat, pts, r0, r1, o = {}) {
  const fl = o.flare ?? 1.7, fz = o.flareTo ?? 0.14, k = o.flutes ?? 5, fa = o.fluteAmp ?? 0.12;
  L.add(mat, sweep(pts, { n: o.n ?? 12, rs: o.rs ?? 10, r: t => lerp(r0, r1, Math.pow(t, o.e ?? 0.8)) * (1 + (fl - 1) * Math.pow(Math.max(0, 1 - t / fz), 2)), shape: (a, t) => 1 + fa * Math.cos(a * k + 1.3) * (0.35 + 0.65 * Math.max(0, 1 - t / 0.45)) }));
  const n = o.roots ?? 5; for (let i = 0; i < n; i++) {
    const a = i / n * TAU + (o.ra ?? 0.4) + 0.3 * Math.sin(i * 5.1), l = r0 * (o.rootLen ?? 2.6) * (0.85 + 0.3 * Math.sin(i * 3.3)), c = Math.cos(a), s = Math.sin(a), b = pts[0];
    L.add(mat, sweep([V(b.x + c * r0 * 0.5, r0 * 1.1, b.z + s * r0 * 0.5), V(b.x + c * r0 * 1.35, r0 * 0.4, b.z + s * r0 * 1.35), V(b.x + c * l, -r0 * 0.18, b.z + s * l)], { n: 4, rs: 6, r: taper(r0 * 0.42, r0 * 0.1) }));
  }
}
const limb = (L, mat, pts, a, b, n = 5, rs = 6) => L.add(mat, sweep(pts, { n, rs, r: taper(a, b) }));
// how a tree moves: Lean bends it down-wind, FlutterA/B make waves run through the leaves
function moves(L, H, o = {}) {
  const lean = o.lean ?? 0.03, fl = o.flutter ?? 0.012 * H, y0 = o.y0 ?? 0.3 * H, R0 = o.R ?? 0.3 * H, f = o.f ?? 5 / H, mask = o.mask ?? ((x, y, z) => sm(y0, y0 + 0.25 * H, y) * (0.25 + 0.75 * clamp(Math.hypot(x, z) / R0)));
  L.sway((x, y, z) => {
    const b = Math.pow(clamp(y / H), 1.7) * lean * H, m = fl * mask(x, y, z), p = f * (1.2 * x + 0.7 * z + 0.5 * y) + 1.6 * noise(x * f * 0.5, y * f * 0.5, z * f * 0.5);
    const w = [0.6, 0.75, 0.55], q = [0, 1.1, 2.3];
    return [[b, -0.12 * b, 0.3 * b], w.map((k, i) => m * k * Math.cos(p + q[i])), w.map((k, i) => m * k * Math.sin(p + q[i]))];
  });
  const T0 = 4; L.clip('Sway', [swayTrack(T0, 32, u => [0.3 * Math.sin(TAU * u), Math.cos(2 * TAU * u) * 0.9, Math.sin(2 * TAU * u) * 0.9])], { loop: true });
  // a gust: bends over, shakes, swings back past upright and settles
  const g = ease([[0, 0], [0.5, 1.9], [0.95, 1.35], [1.4, 2.1], [2.1, -0.5], [2.7, 0.22], [3.2, 0]], 5), D = 3.2, at = t => { for (let i = 1; i < g.length; i++) if (t <= g[i][0]) return lerp(g[i - 1][1], g[i][1], (t - g[i - 1][0]) / (g[i][0] - g[i - 1][0])); return 0; };
  L.clip('Gust', [swayTrack(D, 64, u => { const e = Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 1 * (u * 1.15 < 1 ? 1 : 0) * 2.2; return [at(u * D), e * Math.cos(TAU * 7 * u), e * Math.sin(TAU * 7 * u)]; })]);
}
// fallen leaves or petals lying round the trunk
function litter(L, mats, n, r0, r1, size, seed) {
  const r = rng(seed), out = mats.map(() => []);
  for (let i = 0; i < n; i++) {
    const a = r() * TAU, d = lerp(r0, r1, Math.sqrt(r())), x = Math.cos(a) * d, z = Math.sin(a) * d, b = r() * TAU, s = size * (0.7 + r() * 0.6), c = Math.cos(b) * s, e = Math.sin(b) * s, y = 0.012 + r() * 0.02, k = Math.floor(r() * mats.length);
    out[k].push(x - c, y, z - e, x + e * 0.5, y + s * 0.18, z - c * 0.5, x + c, y, z + e, x - c, y, z - e, x + c, y, z + e, x - e * 0.5, y + s * 0.12, z + c * 0.5);
  }
  out.forEach((p, k) => { if (!p.length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); const nn = new Float32Array(p.length); for (let i = 1; i < nn.length; i += 3) nn[i] = 1; g.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); for (let i = 0; i < p.length / 9; i++) { /* keep faces up */ const q = g.attributes.position, A = V().fromBufferAttribute(q, i * 3), Bv = V().fromBufferAttribute(q, i * 3 + 1), C = V().fromBufferAttribute(q, i * 3 + 2); if (Bv.clone().sub(A).cross(C.clone().sub(A)).y < 0) { q.setXYZ(i * 3 + 1, C.x, C.y, C.z); q.setXYZ(i * 3 + 2, Bv.x, Bv.y, Bv.z); } } L.add(mats[k], g); });
}

export function trees() {
  const out = [], P = (id, name, size, desc) => { const L = new Piece('trees', id, name, desc, { sizeClass: size }); out.push(L); return L; };

  { // ---------------------------------------------------------------- small
    const L = P('AppleTree', 'Apple Tree', 'small', 'Low orchard tree with a round crown and red apples you can shake down');
    const g = tones('leaf_apple', 0x2c6b2c, 0x479a3a, 0x7cc64e), red = M('apple_red', 0xd2322c, { rough: 0.35 }), stem = barkD;
    trunk(L, bark, [V(0, -0.05), V(0.05, 0.5, 0.02), V(-0.04, 1.0, 0), V(0.02, 1.7, 0)], 0.14, 0.07, { roots: 4 });
    limb(L, bark, [V(0, 0.95), V(0.3, 1.35, 0.1), V(0.55, 1.75, 0.1)], 0.06, 0.03); limb(L, bark, [V(0, 0.9), V(-0.3, 1.3, -0.05), V(-0.55, 1.7, 0)], 0.06, 0.03);
    const bl = [B(0, 2.3, 0, 0.78, 0.72), B(0.62, 1.92, 0.12, 0.6, 0.52), B(-0.62, 1.95, 0.05, 0.62, 0.54), B(0.1, 1.9, 0.55, 0.58, 0.5), B(-0.05, 1.95, -0.55, 0.6, 0.5)];
    crown(L, bl, g, { seed: 4, leaf: 0.17, density: 9 });
    const apple = (x, y, z) => { L.add(red, new THREE.SphereGeometry(0.075, 8, 6), T(x, y, z)); L.add(stem, cyl(0.008, 0.008, 0.06, 0.12, 4), T(x, y, z)); };
    // a spot on ball k of the crown, in the direction (x, y, z)
    const on = (k, x, y, z) => { const b = bl[k], n = Math.hypot(x, y, z); return [b.c[0] + b.r[0] * 0.97 * x / n, b.c[1] + b.r[1] * (y < 0 ? 0.72 : 1) * 0.97 * y / n, b.c[2] + b.r[2] * 0.97 * z / n]; };
    for (const a of [on(1, 0.7, 0.35, 0.8), on(1, 1, -0.2, 0.1), on(0, 0.35, 0.3, 1), on(0, -0.75, 0.25, 0.75), on(2, -0.8, 0.3, 0.7), on(2, -1, -0.1, -0.2), on(3, 0.75, 0.25, 0.8), on(4, 0.5, 0.2, -1), on(4, -0.6, -0.2, -0.8)]) apple(...a);
    const drop = [[...on(3, -0.35, -0.15, 1), 0.55], [...on(2, -0.35, -0.3, 1), -0.35], [...on(1, 0.35, -0.35, 1), 0.4]];
    drop.forEach(([x, y, z], i) => L.part('apple' + (i + 1), V(x, y, z), () => apple(x, y, z)));
    moves(L, 3.05, { y0: 0.7, R: 1.1 });
    const fall = (i, t0) => { const [x, y, z, k] = drop[i], h = y - 0.075, tf = Math.sqrt(2 * h / 9.8), key = [[0, [0, 0, 0]], [t0, [0, 0, 0]]]; for (let q = 1; q <= 6; q++) key.push([t0 + tf * q / 6, [0, -h * (q / 6) ** 2, 0]]); const b = t0 + tf; key.push([b + 0.1, [k * 0.25, -h + 0.13, 0.06]], [b + 0.22, [k * 0.5, -h, 0.12]], [b + 0.32, [k * 0.65, -h + 0.03, 0.15]], [b + 0.42, [k * 0.78, -h, 0.18]], [b + 0.8, [k, -h, 0.22]], [2, [k, -h, 0.22]]); return key; };
    const tr = (type, group, keys) => ({ type, group, times: keys.map(k => k[0]), values: keys.map(k => k[1]) });
    L.clip('DropApples', [0, 1, 2].flatMap(i => [tr('pos', 'apple' + (i + 1), fall(i, [0.25, 0.05, 0.5][i])), tr('scl', 'apple' + (i + 1), [[0, 1], [2, 1]])]));
    L.clip('RegrowApples', [0, 1, 2].flatMap(i => [tr('pos', 'apple' + (i + 1), [[0, [0, 0, 0]], [1.5, [0, 0, 0]]]), tr('scl', 'apple' + (i + 1), [[0, 0.001], [0.2 * i, 0.001], [0.2 * i + 0.8, 1.12], [0.2 * i + 1, 1], [1.5, 1]])]));
  }
  { const L = P('DwarfPine', 'Dwarf Pine', 'small', 'Old wind-bent pine with a twisted red trunk and flat cushions of needles');
    const g = tones('needle_pine', 0x1f4d3a, 0x2f7350, 0x5aa56a), b = M('bark_red', 0x7a4630, { rough: 0.95 }), rk = M('stone_grey', 0x8b8f96, { rough: 0.9 });
    const tr = [V(-0.35, -0.05), V(-0.3, 0.35, 0.05), V(0.12, 0.72, 0.1), V(0.2, 1.1, -0.02), V(-0.12, 1.5, -0.08), V(-0.02, 1.95, 0)];
    trunk(L, b, tr, 0.17, 0.05, { n: 18, roots: 5, rootLen: 3 });
    limb(L, b, [V(0.12, 0.75, 0.1), V(0.6, 0.95, 0.15), V(1.0, 1.02, 0.1)], 0.07, 0.03); limb(L, b, [V(0.15, 1.2, -0.02), V(-0.45, 1.3, 0.1), V(-0.85, 1.42, 0.1)], 0.06, 0.03); limb(L, b, [V(-0.1, 1.5, -0.08), V(0.3, 1.72, -0.1), V(0.62, 1.74, -0.1)], 0.045, 0.02);
    crown(L, [B(1.05, 1.18, 0.1, 0.62, 0.24, 0.5), B(-0.95, 1.58, 0.1, 0.6, 0.24, 0.48), B(0.72, 1.9, -0.1, 0.5, 0.22, 0.42), B(-0.02, 2.2, 0, 0.62, 0.28, 0.52), B(0.1, 1.62, 0.42, 0.36, 0.16, 0.3)], g, { seed: 9, leaf: 0.17, leafW: 0.16, density: 26, amp: 0.2, freq: 2.4, light: 0.72 });
    for (const [x, z, s, k] of [[-0.75, 0.3, 0.42, 1], [0.12, 0.38, 0.3, 2], [-0.6, -0.35, 0.34, 3]]) L.add(rk, stone(s, s * 0.7, s * 0.9, k), T(x, s * 0.16, z));
    moves(L, 2.45, { y0: 0.6, R: 1.1, lean: 0.022 });
  }
  { const L = P('LittlePalm', 'Little Palm', 'small', 'Short leaning palm with arching leaves and a bunch of coconuts');
    const lf = leafM('leaf_palm', 0x3f9a4a), ll = leafM('leaf_palm_light', 0x7ccb58), tk = M('bark_palm', 0x9a7a52, { rough: 0.95 }), td = M('bark_palm_dark', 0x6f5436, { rough: 0.95 }), co = M('coconut', 0x5b3a22, { rough: 0.7 });
    const c = [V(-0.35, -0.05), V(-0.28, 0.7), V(-0.05, 1.5), V(0.3, 2.35)];
    L.add(tk, sweep(c, { n: 26, rs: 9, r: t => (0.15 - 0.055 * t) * (1 + 0.5 * Math.max(0, 1 - t / 0.08)) * (1 + 0.09 * ((t * 13) % 1)) }));
    const cv = new THREE.CatmullRomCurve3(c, false, 'centripetal'), top = V(0.3, 2.35);
    for (let i = 1; i < 9; i++) { const p = cv.getPointAt(i / 9.2), t = cv.getTangentAt(i / 9.2); L.add(td, new THREE.CylinderGeometry(0.158 - 0.05 * i / 9, 0.152 - 0.05 * i / 9, 0.025, 9), mul(T(p.x, p.y, p.z), new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), t)))); }
    for (let i = 0; i < 4; i++) L.add(co, new THREE.SphereGeometry(0.1, 9, 7), T(top.x + Math.cos(i * 1.6 + 0.6) * 0.14, 2.24, Math.sin(i * 1.6 + 0.6) * 0.14));
    const r = rng(11), N = 13;
    for (let i = 0; i < N; i++) {
      const a = i * 2.4 + 0.75, up = i < 5 ? 1 : i < 9 ? 0.55 : 0.12, len = 1.35 + 0.25 * r(), d = V(Math.cos(a), 0, Math.sin(a)), pts = [];
      for (let k = 0; k <= 8; k++) { const u = k / 8; pts.push(top.clone().addScaledVector(d, len * (0.98 * u - 0.1 * u * u * (1 - up))).add(V(0, len * (up * 0.85 * u - (0.62 + 0.45 * (1 - up)) * u * u) + 0.03, 0))); }
      const pos = [], nor = [], pos2 = [], nor2 = [], s = V(-d.z, 0, d.x);
      const put = (A, X, C, Q, W) => { const n = X.clone().sub(A).cross(C.clone().sub(A)).normalize(); if (n.y < 0) { [X, C] = [C, X]; n.negate(); } n.lerp(V(0, 1, 0), 0.45).normalize(); for (const v of [A, X, C]) { Q.push(v.x, v.y, v.z); W.push(n.x, n.y, n.z); } };
      for (let k = 0; k < 16; k++) {
        const u0 = 0.1 + k / 16 * 0.88, u1 = u0 + 0.062, at = u => { const f = Math.min(7.999, u * 8), j = Math.floor(f); return pts[j].clone().lerp(pts[j + 1], f - j); }, A = at(u0), C = at(Math.min(1, u1)), w = 0.36 * Math.sin(Math.PI * Math.min(1, 0.18 + u0 * 0.86));
        for (const q of [-1, 1]) { const tip = at(Math.min(1, u0 + 0.13)).addScaledVector(s, q * w).add(V(0, -w * 0.5, 0)); (k % 3 === 1 && up > 0.4) ? put(A, C, tip, pos2, nor2) : put(A, C, tip, pos, nor); }
      }
      for (const [Q, W, m] of [[pos, nor, lf], [pos2, nor2, ll]]) if (Q.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(Q, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(W, 3)); L.add(m, g); }
      L.add(ll, sweep(pts, { n: 7, rs: 3, r: taper(0.022, 0.006) }));
    }
    moves(L, 3.2, { lean: 0.035, flutter: 0.075, f: 2.6, mask: (x, y, z) => sm(0.25, 1.4, Math.hypot(x - 0.3, z)) * sm(0.9, 1.6, y) });
  }
  { // ---------------------------------------------------------------- medium
    const L = P('CherryBlossom', 'Cherry Blossom', 'medium', 'Spreading cherry tree in full pink bloom, with fallen petals round its foot');
    const g = tones('blossom', 0xd9709a, 0xf29bbd, 0xffd3e2), bk = M('bark_plum', 0x4e3532, { rough: 0.95 });
    trunk(L, bk, [V(0, -0.05), V(0.12, 0.7, 0.05), V(-0.08, 1.4, 0), V(0.1, 2.3, 0.05)], 0.28, 0.17, { roots: 6 });
    for (const [a, l, h, y] of [[0.3, 1.75, 3.5, 1.7], [2.2, 1.6, 3.7, 1.9], [3.6, 1.85, 3.4, 1.6], [5.1, 1.5, 3.6, 2.0]]) limb(L, bk, [V(0, y - 0.1), V(Math.cos(a) * l * 0.45, y + 0.55, Math.sin(a) * l * 0.45), V(Math.cos(a) * l, h, Math.sin(a) * l)], 0.13, 0.05, 6, 7);
    limb(L, bk, [V(0.1, 2.2, 0.05), V(0, 3.1), V(0.1, 4)], 0.16, 0.06);
    crown(L, [B(0, 4.45, 0, 1.45, 1.05, 1.4, 3), B(1.75, 3.7, 0.45, 1.2, 0.85), B(-1.05, 3.85, 1.2, 1.15, 0.85), B(-1.75, 3.6, -0.75, 1.2, 0.85), B(0.6, 3.75, -1.45, 1.15, 0.85), B(0.75, 3.55, 1.4, 0.95, 0.7), B(-0.6, 3.5, -0.1, 0.9, 0.6)], g, { seed: 21, leaf: 0.2, leafW: 0.55, density: 6, amp: 0.18, freq: 2.1, dark: 0.55 });
    litter(L, [g.light, g.mid], 70, 0.45, 2.6, 0.06, 8);
    moves(L, 5.5, { y0: 1.8, R: 2.6 });
  }
  { const L = P('SilverBirch', 'Silver Birch', 'medium', 'Tall slim birch with white bark, dark marks and a light, airy crown');
    const g = tones('leaf_birch', 0x5f9a35, 0x8dbf43, 0xc6e06a), w = M('bark_white', 0xe9e6dc, { rough: 0.85 }), k = M('bark_mark', 0x35302d, { rough: 0.95 });
    const c = [V(0, -0.05), V(0.1, 2), V(-0.06, 4.2), V(0.08, 7.0)], cv = new THREE.CatmullRomCurve3(c, false, 'centripetal'), rad = t => lerp(0.2, 0.05, Math.pow(t, 0.85));
    trunk(L, w, c, 0.2, 0.05, { roots: 4, n: 14, fluteAmp: 0.03, e: 0.85, rootLen: 2, flare: 1.35 });
    const r = rng(31);
    for (let i = 0; i < 26; i++) { const t = 0.04 + r() * 0.62, p = cv.getPointAt(t), a = r() * TAU, rr = rad(t) * (1 + 0.35 * Math.pow(Math.max(0, 1 - t / 0.14), 2)), len = 0.5 + r() * 0.8, h = 0.02 + r() * 0.045, pos = [], N = 4; for (let j = 0; j < N; j++) { const a0 = a + len * (j / N - 0.5), a1 = a + len * ((j + 1) / N - 0.5), h0 = h * Math.sin(Math.PI * (j + 0.02) / N), h1 = h * Math.sin(Math.PI * (j + 0.98) / N), q = (b, y) => [p.x + Math.sin(b) * (rr + 0.014), p.y + y, p.z + Math.cos(b) * (rr + 0.014)]; pos.push(...q(a0, -h0), ...q(a1, -h1), ...q(a1, h1), ...q(a0, -h0), ...q(a1, h1), ...q(a0, h0)); } const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.computeVertexNormals(); L.add(k, G); }
    for (const [a, y, l] of [[0.5, 2.9, 1.0], [2.4, 3.3, 1.15], [4.2, 3.7, 1.05], [5.6, 4.4, 0.95], [1.3, 5.0, 0.8], [3.3, 5.4, 0.7]]) limb(L, w, [V(0, y), V(Math.cos(a) * l * 0.5, y + 0.55, Math.sin(a) * l * 0.5), V(Math.cos(a) * l, y + 0.8, Math.sin(a) * l)], 0.055, 0.02, 4, 5);
    crown(L, [B(0.05, 7.1, 0, 0.75, 1.0), B(0.55, 6.1, 0.3, 0.8, 0.85), B(-0.6, 6.0, -0.2, 0.8, 0.9), B(0.95, 4.9, 0.45, 0.8, 0.75), B(-0.85, 4.75, 0.6, 0.85, 0.8), B(-0.5, 4.9, -0.95, 0.8, 0.75), B(0.75, 5.1, -0.75, 0.75, 0.7), B(0.95, 3.7, 0.5, 0.55, 0.5), B(-0.95, 3.95, 0.55, 0.5, 0.45), B(-0.5, 4.3, -1.05, 0.5, 0.45)], g, { seed: 33, leaf: 0.2, density: 9, amp: 0.2, freq: 2.2 });
    moves(L, 8.1, { y0: 2.6, R: 1.6, lean: 0.035 });
  }
  { const L = P('MountainSpruce', 'Mountain Spruce', 'medium', 'Pointed evergreen with layered, jagged skirts of needles');
    const dk = leafM('needle_spruce_dark', 0x17402f), md = leafM('needle_spruce', 0x24684a), lt = leafM('needle_spruce_light', 0x4c9a63);
    trunk(L, barkD, [V(0, -0.05), V(0, 1.5), V(0, 4)], 0.24, 0.12, { roots: 5, n: 6 });
    const N = 8, r = rng(17);
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1), y = lerp(1.35, 7.55, Math.pow(u, 0.92)), Rr = lerp(2.05, 0.5, Math.pow(u, 0.9)), h = lerp(2.0, 1.45, u), seg = i < 3 ? 22 : i < 6 ? 18 : 12, s = new Surf(), ring = (f, k) => { const o = []; for (let j = 0; j < seg; j++) o.push(s.vert(f(j), [k])); return o; };
      const ph = r() * 3, jit = Array.from({ length: seg }, () => 0.9 + r() * 0.2), an = j => j / seg * TAU + ph, tooth = j => (j % 2 ? 0.76 : 1.04) * jit[j];
      const top = s.vert([0, y + h, 0], [0]);
      const a = ring(j => [Math.cos(an(j)) * Rr * 0.34, y + h * 0.58, Math.sin(an(j)) * Rr * 0.34], 0.34), b = ring(j => [Math.cos(an(j)) * Rr * 0.7, y + h * 0.2 + (j % 2 ? 0.05 : 0), Math.sin(an(j)) * Rr * 0.7], 0.7), c = ring(j => [Math.cos(an(j)) * Rr * tooth(j), y - (j % 2 ? -0.1 : 0.12), Math.sin(an(j)) * Rr * tooth(j)], 1), d = ring(j => [Math.cos(an(j)) * Rr * 0.3, y + h * 0.2, Math.sin(an(j)) * Rr * 0.3], 0.2);
      for (let j = 0; j < seg; j++) { const q = (j + 1) % seg; s.tri(top, a[q], a[j], 'mid'); s.tri(a[j], a[q], b[q], 'mid'); s.tri(a[j], b[q], b[j], 'mid'); s.tri(b[j], b[q], c[q], 'mid'); s.tri(b[j], c[q], c[j], 'mid'); s.tri(c[j], c[q], d[q], 'dark'); s.tri(c[j], d[q], d[j], 'dark'); }
      s.normals(['mid']); s.split('mid', 'light', (p, n, q) => q[0] - 0.84 + 0.12 * noise(p[0] * 3, p[1] * 3, p[2] * 3)); s.split('mid', 'dark', (p, n, q) => 0.3 - q[0] + 0.06 * noise(p[0] * 4, p[1], p[2] * 4));
      const gs = s.geometries(['dark']); for (const k in gs) L.add({ mid: md, light: lt, dark: dk }[k], gs[k]);
    }
    moves(L, 9, { y0: 1, R: 1.6, lean: 0.022, flutter: 0.08 });
  }
  { const L = P('AutumnMaple', 'Autumn Maple', 'medium', 'Broad maple glowing orange, red and gold, with leaves on the ground');
    const g = tones('leaf_maple', 0xb5381f, 0xe2682a, 0xf7ac3b);
    trunk(L, bark, [V(0, -0.05), V(-0.06, 0.9), V(0.08, 1.9, 0.05), V(0, 3)], 0.3, 0.18, { roots: 6 });
    for (const [a, l, h, y] of [[0.1, 1.9, 4.0, 2.1], [1.5, 1.5, 4.2, 2.3], [2.8, 1.9, 3.9, 2.0], [4.3, 1.6, 4.2, 2.3]]) limb(L, bark, [V(0, y - 0.1), V(Math.cos(a) * l * 0.45, y + 0.8, Math.sin(a) * l * 0.45), V(Math.cos(a) * l, h, Math.sin(a) * l)], 0.14, 0.05, 5, 7);
    limb(L, bark, [V(0, 2.9), V(0.1, 3.9), V(0, 5)], 0.17, 0.06);
    crown(L, [B(0, 5.55, 0, 1.45, 1.3, 1.4, 3), B(1.55, 4.55, 0.35, 1.3, 1.1), B(0.15, 4.55, 1.5, 1.25, 1.05), B(-1.6, 4.5, 0.4, 1.3, 1.1), B(-0.5, 4.6, -1.5, 1.25, 1.05), B(1.0, 4.5, -1.15, 1.1, 0.95), B(-1.0, 5.4, 0.55, 0.95, 0.85), B(0.95, 5.5, 0.4, 0.95, 0.85)], g, { seed: 41, leaf: 0.27, leafW: 0.5, density: 5, amp: 0.2, freq: 2 });
    litter(L, [g.mid, g.light, g.dark], 60, 0.5, 2.7, 0.09, 12);
    moves(L, 6.9, { y0: 2.2, R: 2.6 });
  }
  { // ---------------------------------------------------------------- large
    const L = P('GreatOak', 'Great Oak', 'large', 'Huge old oak with a thick trunk, wide roots and a crown broad enough to shelter a camp');
    const g = tones('leaf_oak', 0x24572c, 0x3b8238, 0x72b148);
    trunk(L, bark, [V(0, -0.1), V(0.15, 1.6), V(-0.15, 3.4), V(0.1, 5.4)], 0.95, 0.62, { roots: 8, rs: 14, n: 12, rootLen: 2.9, fluteAmp: 0.14, flutes: 6 });
    const r = rng(51);
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + 0.35, l = 4.6 + 0.9 * Math.sin(i * 2.3), y = 3.5 + (i % 3) * 0.6, h = 7.3 + (i % 2) * 0.8; limb(L, bark, [V(0, y - 0.3), V(Math.cos(a) * l * 0.4, y + 1.0, Math.sin(a) * l * 0.4), V(Math.cos(a + 0.15) * l * 0.75, y + 2.0, Math.sin(a + 0.15) * l * 0.75), V(Math.cos(a) * l, h, Math.sin(a) * l)], 0.42, 0.12, 8, 7); }
    limb(L, bark, [V(0.1, 5.2), V(-0.2, 7.5), V(0, 10)], 0.6, 0.2, 6, 8);
    const bl = [B(0, 11.0, 0, 3.4, 2.5, 3.3, 4)];
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + 0.35; bl.push(B(Math.cos(a) * 5.0, 8.4 + 0.5 * Math.sin(i * 2.7), Math.sin(a) * 4.8, 2.75, 2.0, 2.7, 3)); }
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + 0.9; bl.push(B(Math.cos(a) * 3.0, 10.3, Math.sin(a) * 2.9, 2.35, 1.9, 2.3, 3)); }
    crown(L, bl, g, { seed: 52, leaf: 0.55, leafW: 0.42, density: 1.6, amp: 0.2, freq: 2.2 });
    const hol = M('hollow', 0x2a1c14, { rough: 1 }); L.add(hol, new THREE.SphereGeometry(1, 12, 8), mul(T(0.02, 2.5, 0.72), S(0.26, 0.38, 0.12)));
    moves(L, 13.4, { y0: 4.5, R: 6, lean: 0.016, flutter: 0.17, f: 0.55 });
  }
  { const L = P('WeepingWillow', 'Weeping Willow', 'large', 'Wide willow with long curtains of leaves that hang almost to the ground, made to stand by water');
    const g = tones('leaf_willow', 0x4d7f35, 0x79ac46, 0xb0d566);
    trunk(L, bark, [V(0, -0.1), V(-0.25, 1.4), V(0.1, 3.0), V(0.0, 5.0)], 0.72, 0.5, { roots: 7, rs: 12, fluteAmp: 0.13 });
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + 0.2, l = 3.4 + 0.5 * Math.sin(i * 2.1); limb(L, bark, [V(0, 4.0), V(Math.cos(a) * l * 0.45, 6.4, Math.sin(a) * l * 0.45), V(Math.cos(a) * l, 8.0, Math.sin(a) * l)], 0.32, 0.1, 6, 7); }
    const bl = [B(0, 9.6, 0, 2.9, 1.9, 2.8, 3)]; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + 0.2; bl.push(B(Math.cos(a) * 3.3, 8.5 + 0.35 * Math.sin(i * 2.4), Math.sin(a) * 3.2, 2.2, 1.55, 2.15, 3)); }
    crown(L, bl, g, { seed: 63, leaf: 0.55, leafW: 0.2, density: 1.8, amp: 0.16, freq: 2 });
    const r = rng(64), geo = { dark: [[], []], mid: [[], []], light: [[], []] }, N = 150;
    for (let i = 0; i < N; i++) {
      const ring = i < 95 ? 1 : 0.62, a = i / (ring === 1 ? 95 : 55) * TAU + r() * 0.05, R0 = (4.85 + 0.45 * Math.cos(a * 6 - 1.2) + r() * 0.45) * ring, y0 = (ring === 1 ? 8.6 : 9.0) - r() * 0.6, y1 = 0.6 + r() * 2.4 + (ring === 1 ? 0 : 1.6), seg = 13, tone = r() < 0.4 ? 'light' : r() < 0.75 ? 'mid' : 'dark', [Q, W] = geo[tone], tw = a + (r() - 0.5) * 1.4, n = V(Math.cos(a), 0.35, Math.sin(a)).normalize(), side = V(-Math.sin(tw), 0, Math.cos(tw));
      const at = u => { const d = R0 + 0.75 * Math.sin(Math.min(1, u * 2) * Math.PI / 2) - 0.45 * u; return V(Math.cos(a) * d + 0.1 * Math.sin(u * 7 + i), lerp(y0, y1, u), Math.sin(a) * d + 0.1 * Math.cos(u * 6 + i)); };
      for (let k = 0; k < 5; k++) { const A = at(k / 5), C = at((k + 1) / 5), w = 0.045 * (1 - k / 6); face(Q, W, A.clone().addScaledVector(side, w), A.clone().addScaledVector(side, -w), C, n); }
      for (let k = 0; k < seg; k++) { const u = (k + 0.2) / seg, q = k % 2 ? 1 : -1, z = (0.42 + 0.2 * r()) * (1 - 0.35 * u), A = at(u), C = at(Math.min(1, u + 0.055)), tip = at(Math.min(1, u + 0.03)).addScaledVector(side, q * z * 0.62).add(V(0, -z, 0)).addScaledVector(n, 0.1 * r()); face(Q, W, A, C, tip, n); }
    }
    for (const k in geo) { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(geo[k][0], 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(geo[k][1], 3)); L.add(g[k], q); }
    moves(L, 11.4, { lean: 0.02, flutter: 0.34, f: 0.7, mask: (x, y, z) => { const d = Math.hypot(x, z); return d < 2.4 ? 0.15 * sm(5, 8, y) : lerp(0.35, 1, clamp((8.5 - y) / 7)) * sm(2.4, 3.2, d); } });
  }
  { const L = P('GiantRedwood', 'Giant Redwood', 'large', 'Towering redwood with a buttressed trunk; the tallest tree in the set, a landmark you can see from far away');
    const g = tones('needle_redwood', 0x1c4a30, 0x2f7142, 0x5f9f52), b = M('bark_redwood', 0x8a4a30, { rough: 0.95 }), bd = M('bark_redwood_dark', 0x5e2f1f, { rough: 0.95 });
    const s = Surf.fromGeometry(sweep([V(0, -0.15), V(0.05, 6), V(-0.05, 14), V(0, 25.2)], { n: 26, rs: 20, r: t => lerp(1.35, 0.12, Math.pow(t, 0.9)) * (1 + 0.85 * Math.pow(Math.max(0, 1 - t / 0.13), 2)), shape: (a, t) => 1 + 0.16 * Math.cos(a * 7 + 0.5) * (0.25 + 0.75 * Math.max(0, 1 - t / 0.35)) }), 'a');
    s.split('a', 'dark', p => { const a = Math.atan2(p[2], p[0]); return Math.cos(a * 7 + 0.5 + 0.25 * noise(p[1] * 0.4)) * -1 - 0.62 + 0.35 * noise(a * 2, p[1] * 0.5) - 0.02 * p[1]; });
    const gs = s.geometries(); for (const k in gs) L.add(k === 'dark' ? bd : b, gs[k]);
    const bl = [], r = rng(77), Nt = 8;
    for (let i = 0; i < Nt; i++) {
      const u = i / (Nt - 1), y = lerp(11.2, 23.0, u), Rr = lerp(3.0, 0.75, Math.pow(u, 0.9)), n = i < 3 ? 5 : i < 6 ? 4 : 3, ph = r() * 3;
      for (let k = 0; k < n; k++) { const a = k / n * TAU + ph, q = Rr * (0.85 + 0.3 * r()), sz = lerp(1.65, 0.85, u); bl.push(B(Math.cos(a) * q, y + (r() - 0.5) * 0.8, Math.sin(a) * q, sz * 1.1, sz * 0.62, sz * 1.1, i < 4 ? 2 : 1)); limb(L, b, [V(0, y + 0.5), V(Math.cos(a) * q * 0.5, y + 0.45, Math.sin(a) * q * 0.5), V(Math.cos(a) * q, y - 0.05, Math.sin(a) * q)], lerp(0.2, 0.07, u), 0.05, 3, 5); }
    }
    bl.push(B(0, 24.6, 0, 0.75, 1.15, 0.75, 2), B(0, 23.4, 0, 1.05, 1.0, 1.05, 2));
    crown(L, bl, g, { seed: 78, leaf: 0.6, leafW: 0.2, density: 0.8, cull: 0.85, amp: 0.2, freq: 2.2, tone: 0.8 });
    const hol = M('hollow', 0x2a1c14, { rough: 1 }); L.add(hol, new THREE.SphereGeometry(1, 14, 10), mul(T(0, 0.9, 1.72), R(-0.22, 0, 0), S(0.5, 1.15, 0.3)));
    moves(L, 25.8, { y0: 9, R: 3, lean: 0.014, flutter: 0.2, f: 0.6 });
  }
  return out;
}
