// Dayrim wall decorations set: 10 pieces. Each hangs on a wall: the back sits on z = 0, front faces +Z,
// origin at the bottom centre of the back. extra.hangHeight = suggested height of the bottom above the floor.
import { THREE, V, TAU, M, GLASS, Prop, T, R, S, mul, lathe, cyl, sphere, box, torus, sweep, taper, rng, leaf, rbox, bx, rbx, extrude, shapeGeo, jit, rot, pos, scl, sock, loopKeys } from './common.mjs';

const gold = M('gold', 0xe0b53c, { metal: 0.9, rough: 0.25 }), brass = M('brass', 0xc9a24a, { metal: 0.85, rough: 0.3 }), iron = M('iron', 0x2b2f3a, { metal: 0.6, rough: 0.45 });
const oak = M('oak', 0x8a5a32, { rough: 0.8 }), walnut = M('walnut', 0x5a3820, { rough: 0.8 }), darkwood = M('wood_dark', 0x3d2414, { rough: 0.9 });
const ink = M('ink', 0x2b2630, { rough: 0.8 }), wax = M('wax', 0xf2e6c8, { rough: 0.6 });
const flat = (pts, z, depth, mat, L, m) => L.add(mat, extrude(pts, depth, z), m);
function rectHole(w, h, iw, ih) {
  const s = new THREE.Shape([V(-w / 2, -h / 2), V(w / 2, -h / 2), V(w / 2, h / 2), V(-w / 2, h / 2)].map(v => new THREE.Vector2(v.x, v.y)));
  s.holes.push(new THREE.Path([[-iw / 2, -ih / 2], [-iw / 2, ih / 2], [iw / 2, ih / 2], [iw / 2, -ih / 2]].map(([x, y]) => new THREE.Vector2(x, y))));
  return s;
}
// a flame emblem outline (like the Dayrim flames), height h, base at y0
function flameShape(h, y0 = 0, cx = 0) {
  const s = new THREE.Shape(); const w = h * 0.36;
  s.moveTo(cx, y0);
  s.bezierCurveTo(cx + w * 1.3, y0, cx + w * 1.2, y0 + h * 0.5, cx + w * 0.35, y0 + h * 0.7);
  s.quadraticCurveTo(cx + w * 0.55, y0 + h * 0.45, cx + w * 0.15, y0 + h * 0.5);
  s.quadraticCurveTo(cx + w * 0.3, y0 + h * 0.8, cx, y0 + h);
  s.quadraticCurveTo(cx - w * 0.75, y0 + h * 0.62, cx - w * 0.45, y0 + h * 0.35);
  s.quadraticCurveTo(cx - w * 0.2, y0 + h * 0.55, cx - w * 0.3, y0 + h * 0.35);
  s.bezierCurveTo(cx - w * 1.4, y0 + h * 0.3, cx - w * 1.2, y0, cx, y0);
  return s;
}

export function wall() {
  const out = [];
  const P = (id, name, desc, hang) => { const p = new Prop('wall', id, name, desc, { mount: 'wall', extra: { hangHeight: hang } }); out.push(p); return p; };

  // 1. Gilt Painting: landscape in a carved gold frame
  {
    const L = P('GiltPainting', 'Gilt Painting', 'Landscape of hills, a river and a sun in a carved gold frame', 1.2);
    const W = 0.9, H = 0.7, iw = 0.72, ih = 0.52;
    L.add(gold, shapeGeo(rectHole(W, H, iw, ih), 0.04, 0, 0.012), T(0, H / 2, 0));
    L.add(gold, shapeGeo(rectHole(iw + 0.02, ih + 0.02, iw - 0.01, ih - 0.01), 0.008, 0.06), T(0, H / 2, 0));
    const x0 = -iw / 2, x1 = iw / 2, y0 = H / 2 - ih / 2, y1 = H / 2 + ih / 2;
    const sky = M('paint_sky', 0x8ec5e8, { rough: 0.9 }), far = M('paint_hill_far', 0x7aa86a, { rough: 0.9 }), near = M('paint_hill', 0x4f8a3c, { rough: 0.9 });
    const sun = M('paint_sun', 0xffd86a, { rough: 0.9 }), river = M('paint_river', 0x4a8fc4, { rough: 0.9 }), trunk = M('paint_trunk', 0x6b4325, { rough: 0.9 }), tree = M('paint_tree', 0x2f6b30, { rough: 0.9 });
    bx(L, darkwood, iw + 0.02, ih + 0.02, 0.01, 0, H / 2, 0.005);
    flat([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 0.01, 0.003, sky, L);
    const hill = (amp, base, ph, f) => { const pts = [[x1, y0], [x0, y0]]; for (let i = 0; i <= 24; i++) { const x = x0 + (x1 - x0) * i / 24; pts.push([x, base + amp * Math.sin(f * x + ph)]); } return pts; };
    flat(hill(0.06, y0 + 0.28, 1.0, 5), 0.013, 0.003, far, L);
    flat(hill(0.05, y0 + 0.16, 2.6, 7), 0.016, 0.003, near, L);
    flat([[0.02, y0], [0.12, y0], [0.06, y0 + 0.1], [0.0, y0 + 0.16], [-0.03, y0 + 0.2], [-0.05, y0 + 0.2], [-0.01, y0 + 0.15], [0.03, y0 + 0.09]], 0.019, 0.003, river, L);
    L.add(sun, new THREE.CylinderGeometry(0.05, 0.05, 0.003, 24), mul(T(0.2, y1 - 0.11, 0.0145), R(Math.PI / 2, 0, 0)));
    flat([[-0.23, y0 + 0.1], [-0.215, y0 + 0.1], [-0.215, y0 + 0.2], [-0.23, y0 + 0.2]], 0.019, 0.003, trunk, L);
    L.add(tree, new THREE.CylinderGeometry(0.055, 0.055, 0.003, 18), mul(T(-0.222, y0 + 0.23, 0.0235), R(Math.PI / 2, 0, 0)));
    for (const [x, y] of [[-W / 2 + 0.045, H / 2], [W / 2 - 0.045, H / 2], [0, H - 0.045], [0, 0.045]]) L.add(gold, sphere(0.022, 12, 8), mul(T(x, y, 0.064), S(1, 1, 0.6)));
  }

  // 2. Round Mirror: round mirror in a brass frame with beads and a leaf crest
  {
    const L = P('RoundMirror', 'Round Mirror', 'Round mirror in a brass frame ringed with beads and topped by a crest of leaves', 1.25);
    const mirror = M('mirror', 0xd9e6ee, { metal: 1, rough: 0.05 }), cy = 0.32;
    L.add(darkwood, cyl(0.31, 0.31, 0, 0.015, 40), mul(T(0, cy, 0), R(Math.PI / 2, 0, 0)));
    L.add(mirror, cyl(0.27, 0.27, 0, 0.022, 40), mul(T(0, cy, 0), R(Math.PI / 2, 0, 0)));
    L.add(brass, torus(0.285, 0.028, 10, 48), mul(T(0, cy, 0.024), S(1, 1, 0.8)));
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; L.add(brass, sphere(0.018, 10, 8), T(0.33 * Math.cos(a), cy + 0.33 * Math.sin(a), 0.02)); }
    for (let i = 0; i < 5; i++) {
      const a = Math.PI / 2 + (i - 2) * 0.32, c = Math.cos(a), s = Math.sin(a);
      L.add(brass, extrude([[0, 0], [0.04, 0.05], [0, 0.14], [-0.04, 0.05]], 0.012, 0.012, 0.004), mul(T(0.3 * c, cy + 0.3 * s, 0), R(0, 0, a - Math.PI / 2)));
    }
    L.add(brass, sphere(0.03, 14, 10), T(0, cy + 0.36, 0.03));
  }

  // 3. Shield and Swords: heater shield with a gold chevron over two crossed swords
  {
    const L = P('ShieldAndSwords', 'Shield and Swords', 'Red heater shield with a gold chevron and a boss, over two crossed swords', 1.3);
    const red = M('paint_red', 0xa3232b, { rough: 0.6 }), steel = M('steel', 0xc8ced6, { metal: 0.9, rough: 0.25 }), leather = M('leather_grip', 0x4a2c18, { rough: 0.85 });
    const heater = (w, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2, h); s.lineTo(w / 2, h); s.lineTo(w / 2, h * 0.5); s.quadraticCurveTo(w / 2, h * 0.12, 0, 0); s.quadraticCurveTo(-w / 2, h * 0.12, -w / 2, h * 0.5); s.lineTo(-w / 2, h); return s; };
    const cy = 0.5;   // cross point of the swords
    for (const s of [-1, 1]) {
      const m = mul(T(0, cy, 0.012), R(0, 0, s * 0.75));
      L.add(steel, extrude([[-0.025, 0], [0.025, 0], [0.025, 0.82], [0, 0.9], [-0.025, 0.82]], 0.008, -0.004, 0.002), mul(m.clone(), T(0, -0.4, 0)));
      L.add(gold, rbox(0.2, 0.025, 0.025, 0.008), mul(m.clone(), T(0, -0.41, 0)));
      L.add(leather, cyl(0.016, 0.016, 0, 0.14, 10), mul(m.clone(), T(0, -0.42, 0), R(Math.PI, 0, 0)));
      L.add(gold, sphere(0.026, 12, 8), mul(m.clone(), T(0, -0.575, 0)));
    }
    const sh = mul(T(0, cy - 0.33, 0.03));
    L.add(red, shapeGeo(heater(0.5, 0.62), 0.03, 0, 0.012), sh.clone());
    const chev = new THREE.Shape(); chev.moveTo(-0.24, 0.2); chev.lineTo(0, 0.42); chev.lineTo(0.24, 0.2); chev.lineTo(0.24, 0.28); chev.lineTo(0, 0.5); chev.lineTo(-0.24, 0.28); chev.lineTo(-0.24, 0.2);
    L.add(gold, shapeGeo(chev, 0.008, 0.054), sh.clone());
    L.add(steel, sphere(0.06, 18, 12), mul(sh.clone(), T(0, 0.3, 0.06), S(1, 1, 0.55)));
    for (const [x, y] of [[-0.2, 0.56], [0.2, 0.56], [0, 0.08]]) L.add(steel, sphere(0.014, 8, 6), mul(sh.clone(), T(x, y, 0.058)));
  }

  // 4. Mounted Antlers: a wooden plaque with a bone skull and two branching antlers
  {
    const L = P('MountedAntlers', 'Mounted Antlers', 'Branching antlers on a small bone skull, mounted on a carved wooden plaque', 1.6);
    const bone = M('bone', 0xe8dcc0, { rough: 0.7 }), boneD = M('bone_dark', 0xb8a27a, { rough: 0.8 });
    const pl = new THREE.Shape(); pl.moveTo(0, 0); pl.quadraticCurveTo(0.16, 0.02, 0.17, 0.16); pl.quadraticCurveTo(0.18, 0.3, 0.1, 0.36); pl.quadraticCurveTo(0, 0.42, -0.1, 0.36); pl.quadraticCurveTo(-0.18, 0.3, -0.17, 0.16); pl.quadraticCurveTo(-0.16, 0.02, 0, 0);
    L.add(walnut, shapeGeo(pl, 0.03, 0, 0.01));
    L.add(bone, sphere(0.09, 18, 12), mul(T(0, 0.24, 0.07), S(0.9, 0.8, 0.8)));
    L.add(bone, sweep([V(0, 0.22, 0.09), V(0, 0.15, 0.15), V(0, 0.09, 0.17)], { r: taper(0.06, 0.03), rs: 12 }));
    for (const s of [-1, 1]) L.add(ink, sphere(0.016, 8, 6), T(s * 0.045, 0.22, 0.13));
    for (const s of [-1, 1]) {
      const base = V(s * 0.06, 0.3, 0.09);
      const beam = [base, V(s * 0.16, 0.38, 0.13), V(s * 0.27, 0.5, 0.14), V(s * 0.32, 0.66, 0.12), V(s * 0.3, 0.82, 0.1), V(s * 0.24, 0.94, 0.09)];
      L.add(bone, sweep(beam, { r: taper(0.024, 0.008), rs: 8 }));
      L.add(boneD, torus(0.024, 0.01, 6, 12), mul(T(base.x + s * 0.01, base.y + 0.01, base.z), R(0, Math.PI / 2, 0.6 * s)));
      const cv = new THREE.CatmullRomCurve3(beam, false, 'centripetal');
      for (const [k, dx, dy, dz, len] of [[0.2, 0.25, 0.4, 0.6, 0.11], [0.42, -0.5, 0.8, 0.2, 0.16], [0.62, 0.5, 0.8, 0.1, 0.13], [0.8, -0.6, 0.7, 0.1, 0.12]]) {
        const p = cv.getPointAt(k), d = V(s * dx, dy, dz).normalize();
        L.add(bone, sweep([p, p.clone().addScaledVector(d, len * 0.6).add(V(0, len * 0.08, 0)), p.clone().addScaledVector(d, len)], { r: taper(0.014, 0.005), rs: 7 }));
      }
    }
  }

  // 5. Hanging Banner: swallow-tailed cloth banner with a gold flame emblem on a rod
  {
    const L = P('HangingBanner', 'Hanging Banner', 'Blue swallow-tailed cloth banner with a gold flame emblem, hanging from a rod on a cord', 1.0);
    const cloth = M('cloth_blue', 0x24427e, { rough: 0.95 }), trim = M('cloth_gold', 0xd9a83a, { rough: 0.8 }), cord = M('cord', 0xc8a36a, { rough: 0.95 });
    const W = 0.5, Htop = 1.25, n = 12;
    const zf = x => 0.04 + 0.012 * Math.sin(x * 22);
    for (let i = 0; i < n; i++) {
      const xa = -W / 2 + W * i / n, xb = xa + W / n, xm = (xa + xb) / 2;
      const bot = 0.16 * (1 - Math.abs(xm) / (W / 2));
      const h = Htop - 0.02 - bot, ang = Math.atan(0.012 * 22 * Math.cos(xm * 22));
      L.add(cloth, box(W / n + 0.003, h, 0.008), mul(T(xm, bot + h / 2, zf(xm)), R(0, -ang, 0)));
      L.add(trim, box(W / n + 0.003, 0.025, 0.012), mul(T(xm, bot + 0.02, zf(xm)), R(0, -ang, 0)));
      L.add(trim, box(W / n + 0.003, 0.04, 0.012), mul(T(xm, Htop - 0.05, zf(xm)), R(0, -ang, 0)));
    }
    L.add(trim, shapeGeo(flameShape(0.34, 0.45), 0.006, 0.062));
    L.add(walnut, cyl(0.016, 0.016, -0.33, 0.33, 12), mul(T(0, Htop, 0.04), R(0, 0, Math.PI / 2)));
    for (const s of [-1, 1]) L.add(gold, lathe([[0, 0], [0.02, 0.005], [0.028, 0.03], [0.015, 0.06], [0, 0.075]], 12), mul(T(s * 0.33, Htop, 0.04), R(0, 0, -s * Math.PI / 2)));
    for (const s of [-1, 1]) L.add(cord, sweep([V(s * 0.24, Htop + 0.01, 0.04), V(s * 0.1, Htop + 0.14, 0.03), V(0, Htop + 0.2, 0.015)], { r: 0.006, rs: 6 }));
    L.add(iron, cyl(0.008, 0.008, 0, 0.03, 8), mul(T(0, Htop + 0.2, 0), R(Math.PI / 2, 0, 0)));
  }

  // 6. Pendulum Clock: house-shaped wooden clock with a white face and a brass pendulum behind glass
  {
    const L = P('PendulumClock', 'Pendulum Clock', 'House-shaped wooden wall clock with a white face, brass ring and a pendulum behind glass', 1.1);
    const face = M('clock_face', 0xf6f0de, { rough: 0.5 });
    L.add(walnut, extrude([[-0.17, 0.45], [0.17, 0.45], [0.17, 0.85], [0, 0.98], [-0.17, 0.85]], 0.12));
    L.add(darkwood, extrude([[-0.2, 0.83], [0, 1.0], [0.2, 0.83], [0.2, 0.86], [0, 1.03], [-0.2, 0.86]], 0.14));
    L.add(brass, lathe([[0, 0], [0.02, 0], [0.012, 0.04], [0.02, 0.06], [0, 0.08]], 10), T(0, 1.02, 0.07));
    L.add(walnut, box(0.24, 0.46, 0.1), T(0, 0.23, 0.05));
    L.add(darkwood, box(0.28, 0.03, 0.13), T(0, 0.015, 0.065));
    L.add(darkwood, box(0.26, 0.03, 0.13), T(0, 0.455, 0.065));
    L.add(darkwood, box(0.18, 0.36, 0.005), T(0, 0.24, 0.07));
    L.add(GLASS(0xe8f4ff), box(0.18, 0.36, 0.004), T(0, 0.24, 0.1));
    for (const x of [-0.095, 0.095]) L.add(walnut, box(0.02, 0.38, 0.01), T(x, 0.24, 0.1));
    L.add(brass, box(0.008, 0.28, 0.006), T(0, 0.3, 0.08));
    L.add(brass, cyl(0.045, 0.045, 0, 0.012, 24), mul(T(0, 0.14, 0.076), R(Math.PI / 2, 0, 0)));
    const fy = 0.66;
    L.add(face, cyl(0.12, 0.12, 0, 0.01, 32), mul(T(0, fy, 0.12), R(Math.PI / 2, 0, 0)));
    L.add(brass, torus(0.125, 0.012, 8, 36), T(0, fy, 0.13));
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; L.add(ink, box(0.008, i % 3 ? 0.014 : 0.026, 0.002), mul(T(0.1 * Math.sin(a), fy + 0.1 * Math.cos(a), 0.131), R(0, 0, -a))); }
    L.add(ink, box(0.01, 0.07, 0.003), mul(T(0, fy, 0.133), R(0, 0, -0.9), T(0, 0.03, 0)));
    L.add(ink, box(0.007, 0.095, 0.003), mul(T(0, fy, 0.136), R(0, 0, 0.35), T(0, 0.042, 0)));
    L.add(brass, sphere(0.01, 8, 6), T(0, fy, 0.138));
  }

  // 7. Candle Sconce: iron backplate with two curved arms holding candles (flame sockets)
  {
    const L = P('CandleSconce', 'Candle Sconce', 'Iron backplate with two curved arms, brass drip pans and two candles', 1.45);
    const pl = new THREE.Shape(); pl.moveTo(0, 0); pl.quadraticCurveTo(0.08, 0.05, 0.07, 0.2); pl.quadraticCurveTo(0.06, 0.32, 0.1, 0.38); pl.quadraticCurveTo(0.06, 0.44, 0, 0.48); pl.quadraticCurveTo(-0.06, 0.44, -0.1, 0.38); pl.quadraticCurveTo(-0.06, 0.32, -0.07, 0.2); pl.quadraticCurveTo(-0.08, 0.05, 0, 0);
    L.add(iron, shapeGeo(pl, 0.015, 0, 0.006));
    L.add(brass, sphere(0.03, 14, 10), mul(T(0, 0.3, 0.03), S(1, 1, 0.6)));
    L.add(brass, sphere(0.02, 12, 8), T(0, 0.48, 0.015));
    for (const s of [-1, 1]) {
      const end = V(s * 0.22, 0.24, 0.14);
      L.add(iron, sweep([V(s * 0.02, 0.18, 0.02), V(s * 0.08, 0.1, 0.08), V(s * 0.18, 0.12, 0.13), end], { r: 0.012, rs: 8 }));
      const scroll = []; for (let i = 0; i <= 20; i++) { const t = i / 20, a = t * TAU * 0.85, rr = 0.04 * (1 - 0.6 * t); scroll.push(V(s * (0.07 + rr * Math.cos(a)), 0.06 + rr * Math.sin(a) + 0.02, 0.06)); }
      L.add(iron, sweep(scroll, { r: 0.006, rs: 6 }));
      L.add(brass, lathe([[0, -0.01], [0.04, 0.0], [0.05, 0.012], [0.045, 0.015], [0.02, 0.005], [0, 0.005]], 18), T(end.x, end.y, end.z));
      L.add(brass, cyl(0.022, 0.024, 0.005, 0.03, 14), T(end.x, end.y, end.z));
      const ch = s < 0 ? 0.16 : 0.12;
      L.add(wax, cyl(0.018, 0.018, 0.03, 0.03 + ch, 14), T(end.x, end.y, end.z));
      L.add(wax, sphere(0.007, 8, 6), mul(T(end.x + 0.018, end.y + 0.03 + ch * 0.7, end.z), S(0.8, 2.4, 0.8)));
      L.add(ink, cyl(0.002, 0.002, 0.03 + ch, 0.045 + ch, 6), T(end.x, end.y, end.z));
      L.socket(s < 0 ? 'flame_socket_L' : 'flame_socket_R', V(end.x, end.y + 0.044 + ch, end.z), 0.12);
    }
  }

  // 8. Pine Wreath: round wreath of pine needles with red berries and a red bow
  {
    const L = P('PineWreath', 'Pine Wreath', 'Round wreath of pine sprigs with red berries, pine cones and a red ribbon bow', 1.4);
    const pine = M('pine', 0x2f6b3a, { rough: 0.85 }), pineL = M('pine_light', 0x4f8f45, { rough: 0.85 }), berry = M('berry_red', 0xc0283a, { rough: 0.4 }), cone = M('pine_cone', 0x6e4422, { rough: 0.9 });
    const bow = M('ribbon_red', 0xc0283a, { rough: 0.7, double: true });
    const cy = 0.3, rr = 0.24, rnd = rng(17);
    L.add(pine, torus(rr, 0.06, 10, 40), mul(T(0, cy, 0.05), S(1, 1, 0.6)));
    for (let i = 0; i < 60; i++) {
      const a = i / 60 * TAU + jit(rnd, 0.05), r = rr + jit(rnd, 0.05), c = Math.cos(a), s = Math.sin(a);
      const dir = V(-s, c, 0).multiplyScalar(rnd() < 0.5 ? 1 : -1).add(V(c * 0.4, s * 0.4, 0.5 + rnd() * 0.3)).normalize();
      const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), dir);
      L.add(i % 3 ? pine : pineL, new THREE.ConeGeometry(0.028, 0.12, 6), new THREE.Matrix4().compose(V(r * c, cy + r * s, 0.07 + rnd() * 0.02), q, V(1, 1, 0.6)));
    }
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + 0.3, r = rr + jit(rnd, 0.04); L.add(berry, sphere(0.014, 8, 6), T(r * Math.cos(a), cy + r * Math.sin(a), 0.12)); }
    for (const a of [0.7, 2.4, 4.0, 5.4]) L.add(cone, sphere(0.03, 10, 8), mul(T(rr * Math.cos(a), cy + rr * Math.sin(a), 0.12), S(0.8, 1.3, 0.8), R(0, 0, a)));
    const by = cy - rr - 0.01;
    for (const s of [-1, 1]) {
      L.add(bow, torus(0.045, 0.014, 8, 18), mul(T(s * 0.05, by + 0.01, 0.14), R(0, 0, s * 0.3), S(1.3, 0.75, 0.5)));
      L.add(bow, sweep([V(s * 0.01, by, 0.14), V(s * 0.04, by - 0.08, 0.13), V(s * 0.07, by - 0.15, 0.12)], { rx: () => 0.022, ry: () => 0.003, side: V(1, 0, 0), rs: 6 }));
    }
    L.add(bow, sphere(0.024, 10, 8), mul(T(0, by + 0.01, 0.15), S(1, 1, 0.7)));
    L.add(bow, box(0.018, 0.08, 0.004), T(0, cy + rr + 0.06, 0.03));
    L.add(iron, cyl(0.006, 0.006, 0, 0.04, 6), mul(T(0, cy + rr + 0.1, 0), R(Math.PI / 2, 0, 0)));
  }

  // 9. Plant Shelf: wooden shelf on scrolled brackets with three potted plants and a trailing ivy
  {
    const L = P('PlantShelf', 'Plant Shelf', 'Wooden shelf on two curved brackets with a fern, a round cactus and a trailing ivy in clay pots', 1.5);
    const clay = M('clay', 0xb85c38, { rough: 0.85 }), soil = M('soil', 0x3a2716, { rough: 1 }), leafm = M('leaf', 0x4f9a3e, { rough: 0.7, double: true }), leafD = M('leaf_dark', 0x2f6b30, { rough: 0.7, double: true });
    const cact = M('cactus', 0x5a9a4a, { rough: 0.7 }), flower = M('flower_pink', 0xf06aa0, { rough: 0.5 });
    const sy = 0.2;
    rbx(L, oak, 0.8, 0.03, 0.22, 0.008, 0, sy + 0.015, 0.11);
    for (const x of [-0.28, 0.28]) {
      L.add(walnut, extrude([[0, 0], [0.025, 0], [0.025, 0.06], [0.06, 0.12], [0.18, sy], [0, sy]], 0.025, -0.0125), mul(T(x, 0, 0), R(0, -Math.PI / 2, 0)));
    }
    const pot = (x, r, h) => { L.add(clay, lathe([[0, 0], [r * 0.75, 0], [r, h * 0.85], [r * 1.12, h * 0.86], [r * 1.12, h], [r * 0.95, h], [r * 0.9, h * 0.92], [0, h * 0.92]], 18), T(x, sy + 0.03, 0.11)); return sy + 0.03 + h * 0.9; };
    let top = pot(-0.24, 0.065, 0.11);
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; leaf(L, i % 2 ? leafm : leafD, V(-0.24, top, 0.11), V(Math.cos(a), 1.6, Math.sin(a)), 0.2, 0.03); }
    top = pot(0.02, 0.06, 0.1);
    L.add(cact, sphere(0.055, 14, 10), mul(T(0.02, top + 0.045, 0.11), S(1, 1.1, 1)));
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; L.add(cact, sweep([V(0.02, top, 0.11), V(0.02 + 0.058 * Math.cos(a), top + 0.045, 0.11 + 0.058 * Math.sin(a)), V(0.02, top + 0.105, 0.11)], { r: 0.006, rs: 4 })); }
    L.add(flower, sphere(0.018, 8, 6), mul(T(0.02, top + 0.105, 0.11), S(1, 0.6, 1)));
    top = pot(0.26, 0.06, 0.1);
    const vine = [V(0.26, top, 0.15), V(0.3, top + 0.02, 0.2), V(0.34, sy, 0.23), V(0.33, sy - 0.15, 0.24), V(0.36, sy - 0.3, 0.22), V(0.34, sy - 0.42, 0.21)];
    L.add(leafD, sweep(vine, { r: 0.005, rs: 5 }));
    const cv = new THREE.CatmullRomCurve3(vine, false, 'centripetal');
    for (let i = 1; i < 12; i++) { const p = cv.getPointAt(i / 12); leaf(L, i % 2 ? leafm : leafD, p, V(i % 2 ? 1 : -1, -0.3, 0.6), 0.05, 0.022); }
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; leaf(L, leafm, V(0.26, top, 0.11), V(Math.cos(a), 0.7, Math.sin(a)), 0.07, 0.025); }
  }

  // 10. Treasure Map: curled parchment map of an island, pinned with brass tacks
  {
    const L = P('TreasureMap', 'Treasure Map', 'Curled parchment map of an island with a dotted path, a red X and a compass, pinned with brass tacks', 1.3);
    const parch = M('parchment', 0xe8d4a2, { rough: 0.9 }), sea = M('paint_sea', 0x9cc4c8, { rough: 0.9 }), sand = M('paint_sand', 0xe3c07a, { rough: 0.9 });
    const forest = M('paint_tree', 0x2f6b30, { rough: 0.9 }), red = M('paint_red', 0xa3232b, { rough: 0.6 });
    const W = 0.62, H = 0.44;
    const rnd = rng(9), edge = [];
    for (let i = 0; i <= 10; i++) edge.push([-W / 2 + W * i / 10, jit(rnd, 0.006)]);
    for (let i = 0; i <= 10; i++) edge.push([W / 2 + jit(rnd, 0.006), H * i / 10]);
    for (let i = 10; i >= 0; i--) edge.push([-W / 2 + W * i / 10, H + jit(rnd, 0.006)]);
    for (let i = 10; i >= 1; i--) edge.push([-W / 2 + jit(rnd, 0.006), H * i / 10]);
    L.add(parch, extrude(edge, 0.004, 0.0));
    for (const y of [0.0, H]) L.add(parch, cyl(0.018, 0.018, -W / 2, W / 2, 14), mul(T(0, y, 0.018), R(0, 0, Math.PI / 2)));
    flat([[-0.26, 0.05], [0.26, 0.05], [0.26, 0.39], [-0.26, 0.39]], 0.004, 0.002, sea, L);
    const isl = []; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, r = 0.12 * (1 + 0.25 * Math.sin(3 * a) + 0.12 * Math.cos(5 * a)); isl.push([-0.02 + r * 1.3 * Math.cos(a), 0.22 + r * Math.sin(a)]); }
    flat(isl, 0.006, 0.002, sand, L);
    const fo = []; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, r = 0.045 * (1 + 0.3 * Math.sin(4 * a)); fo.push([-0.08 + r * 1.3 * Math.cos(a), 0.25 + r * Math.sin(a)]); }
    flat(fo, 0.008, 0.002, forest, L);
    for (let i = 0; i < 7; i++) { const t = i / 6; flat([[0, 0], [0.012, 0], [0.012, 0.006], [0, 0.006]], 0.008, 0.001, ink, L, T(-0.03 + t * 0.13, 0.2 - 0.06 * Math.sin(t * Math.PI) + 0.03 * t, 0)); }
    for (const a of [0.785, -0.785]) L.add(red, box(0.05, 0.01, 0.002), mul(T(0.11, 0.21, 0.0095), R(0, 0, a)));
    const star = []; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = i % 2 ? 0.012 : 0.04; star.push([0.19 + r * Math.sin(a), 0.32 + r * Math.cos(a)]); }
    flat(star, 0.006, 0.002, ink, L);
    for (const [x, y] of [[-0.28, 0.045], [0.28, 0.045], [-0.28, 0.395], [0.28, 0.395]]) {
      L.add(brass, cyl(0.014, 0.014, 0, 0.006, 12), mul(T(x, y, 0.004), R(Math.PI / 2, 0, 0)));
      L.add(brass, sphere(0.008, 8, 6), T(x, y, 0.012));
    }
  }
  // ---------------------------------------------------------------- interactions (animation clips)
  const get = id => out.find(p => p.id === id);
  const all = () => true;
  const back = (k, d) => k.map(([t, v]) => [d - t, v]).reverse();
  const knock = (a) => [[0, [0, 0, 0]], [0.15, [0, 0, a]], [0.4, [0, 0, -a * 0.55]], [0.65, [0, 0, a * 0.25]], [0.9, [0, 0, -a * 0.08]], [1.1, [0, 0, 0]]];
  { const L = get('GiltPainting'); L.take('body', V(0, 0.7, 0), all); L.clip('Knock', [rot('body', knock(0.14))]); }
  { const L = get('RoundMirror'); L.take('body', V(0, 0.62, 0), all); L.clip('Knock', [rot('body', knock(0.12))]); }
  { // one sword slides out by its hilt, and goes back
    const L = get('ShieldAndSwords');
    L.take('sword', V(0, 0.5, 0.012), (c, b, m) => c.z < 0.025 && Math.abs(0.73 * c.x + 0.68 * (c.y - 0.5)) <= Math.abs(0.73 * c.x - 0.68 * (c.y - 0.5)) && m !== 'paint_red');
    const k = [[0, [0, 0, 0]], [0.6, [0.68 * 0.45, -0.73 * 0.45, 0.05]], [0.9, [0.68 * 0.55, -0.73 * 0.55, 0.25]]];
    L.clip('TakeSword', [pos('sword', k)]); L.clip('ReturnSword', [pos('sword', back(k, 0.9))]); }
  { const L = get('MountedAntlers'); L.take('body', V(0, 0.36, 0), all); L.clip('Wobble', [rot('body', knock(0.08))]); }
  { // the cloth ripples, strip by strip
    const L = get('HangingBanner'), W = 0.5, Htop = 1.25, n = 12;
    L.take('emblem', V(0, Htop - 0.02, 0.06), (c, b, m) => m === 'cloth_gold' && b.max.y - b.min.y > 0.2);
    const tracks = [];
    for (let i = 0; i < n; i++) {
      const xa = -W / 2 + W * i / n, xb = xa + W / n, g = 'strip' + i;
      L.take(g, V((xa + xb) / 2, Htop - 0.02, 0.04), (c, b, m) => (m === 'cloth_blue' || m === 'cloth_gold') && c.x >= xa && c.x < xb && c.y < Htop);
      tracks.push(rot(g, loopKeys(2, 16, u => [0.09 * Math.sin(TAU * u - i * 0.45) - 0.03, 0, 0]), false));
    }
    tracks.push(rot('emblem', loopKeys(2, 16, u => [0.09 * Math.sin(TAU * u - 2.7) - 0.03, 0, 0]), false));
    L.clip('Wave', tracks, { loop: true });
  }
  { // pendulum swings (loop); the hands spin round once
    const L = get('PendulumClock'), fy = 0.66;
    L.take('pendulum', V(0, 0.44, 0.08), (c, b, m) => m === 'brass' && c.y < 0.45 && Math.abs(c.x) < 0.05 && c.z > 0.07);
    const near = c => Math.hypot(c.x, c.y - fy) < 0.06 && c.z > 0.13;
    L.take('minute', V(0, fy, 0.13), (c, b, m) => m === 'ink' && near(c) && Math.max(b.max.x - b.min.x, b.max.y - b.min.y) > 0.08);
    L.take('hour', V(0, fy, 0.13), (c, b, m) => m === 'ink' && near(c));
    L.clip('Tick', [rot('pendulum', loopKeys(2, 16, u => [0, 0, 0.22 * Math.sin(TAU * u)]), false)], { loop: true });
    const turn = (a) => [[0, [0, 0, 0]], [0.5, [0, 0, a / 4]], [1, [0, 0, a / 2]], [1.5, [0, 0, 3 * a / 4]], [2, [0, 0, a]]];
    L.clip('SetTime', [rot('minute', turn(-TAU), false), rot('hour', turn(-TAU / 12), false)]);
  }
  { const L = get('CandleSconce'), on = [[0, 0.001], [0.35, 1.2], [0.6, 1]], off = [[0, 1], [0.15, 1.1], [0.5, 0.001]];
    L.clip('Light', [scl(sock('flame_socket_L'), on), scl(sock('flame_socket_R'), [[0, 0.001], [0.25, 0.001], ...on.slice(1).map(([t, v]) => [t + 0.25, v])])]);
    L.clip('Snuff', [scl(sock('flame_socket_L'), off), scl(sock('flame_socket_R'), off)]); }
  { const L = get('PineWreath'); L.take('body', V(0, 0.64, 0), all); L.clip('Swing', [rot('body', knock(0.1))]); }
  { const L = get('PlantShelf');
    L.take('fern', V(-0.24, 0.33, 0.11), (c, b, m) => (m === 'leaf' || m === 'leaf_dark') && c.x < -0.1);
    L.take('ivy', V(0.28, 0.33, 0.18), (c, b, m) => (m === 'leaf' || m === 'leaf_dark') && c.x > 0.15);
    L.clip('Sway', [rot('fern', loopKeys(3, 18, u => [0.06 * Math.sin(TAU * u + 1), 0, 0.08 * Math.sin(TAU * u)]), false),
      rot('ivy', loopKeys(3, 18, u => [0.05 * Math.sin(TAU * u), 0, 0.07 * Math.sin(TAU * u + 2)]), false)], { loop: true }); }
  { const L = get('TreasureMap'); L.take('sheet', V(0, 0.44, 0.004), (c, b, m) => m !== 'brass');
    L.clip('Flutter', [rot('sheet', [[0, [0, 0, 0]], [0.25, [-0.22, 0, 0.02]], [0.5, [-0.06, 0, -0.01]], [0.75, [-0.14, 0, 0]], [1.1, [0, 0, 0]]])]); }
  return out;
}
