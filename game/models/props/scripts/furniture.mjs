// Dayrim furniture set: 10 pieces. Floor props: stand on y = 0, centred on x and z, front faces +Z.
import { THREE, V, TAU, M, GLASS, Prop, T, R, S, mul, lathe, cyl, sphere, box, torus, sweep, taper, rng, leaf, rbox, bx, rbx, extrude, turnedLeg, book, jit, rot, pos, scl, rotAxis, fwd } from './common.mjs';

const oak = M('oak', 0x8a5a32, { rough: 0.8 }), walnut = M('walnut', 0x5a3820, { rough: 0.8 }), darkwood = M('wood_dark', 0x3d2414, { rough: 0.9 });
const brass = M('brass', 0xc9a24a, { metal: 0.85, rough: 0.3 }), iron = M('iron', 0x2b2f3a, { metal: 0.6, rough: 0.45 }), gold = M('gold', 0xe0b53c, { metal: 0.9, rough: 0.25 });
const bookMats = [M('book_red', 0x9c2b2b, { rough: 0.7 }), M('book_blue', 0x2c4f8c, { rough: 0.7 }), M('book_green', 0x2f6b3a, { rough: 0.7 }), M('book_brown', 0x6e4422, { rough: 0.7 }), M('book_purple', 0x5b3478, { rough: 0.7 })];
const pagesM = M('pages', 0xeadfc0, { rough: 0.9 });

export function furniture() {
  const out = [];
  const P = (...a) => { const p = new Prop('furniture', ...a); out.push(p); return p; };

  // 1. Oak Table: long dining table with turned legs and a low stretcher
  {
    const L = P('OakTable', 'Oak Table', 'Long dining table with turned legs and a stretcher bar');
    rbx(L, oak, 1.6, 0.06, 0.86, 0.012, 0, 0.75, 0);
    for (const z of [-0.36, 0.36]) bx(L, walnut, 1.36, 0.1, 0.03, 0, 0.67, z);
    for (const x of [-0.7, 0.7]) bx(L, walnut, 0.03, 0.1, 0.66, x, 0.67, 0);
    for (const x of [-0.7, 0.7]) for (const z of [-0.34, 0.34]) L.add(walnut, turnedLeg(0.045, 0, 0.72), T(x, 0, z));
    for (const x of [-0.7, 0.7]) bx(L, walnut, 0.04, 0.05, 0.66, x, 0.14, 0);
    bx(L, walnut, 1.4, 0.05, 0.04, 0, 0.14, 0);
    out.at(-1).extra = { seats: 6 };
  }

  // 2. Spindle Chair: wooden chair with a curved top rail, spindles and a red cushion
  {
    const L = P('SpindleChair', 'Spindle Chair', 'Wooden chair with a curved top rail, four spindles and a red cushion');
    const red = M('cushion_red', 0xa8323a, { rough: 0.85 });
    rbx(L, oak, 0.46, 0.05, 0.44, 0.01, 0, 0.45, 0);
    rbx(L, red, 0.4, 0.05, 0.38, 0.02, 0, 0.495, 0.01);
    for (const x of [-0.19, 0.19]) {
      L.add(walnut, turnedLeg(0.022, 0, 0.43), T(x, 0, 0.18));
      L.add(walnut, sweep([V(x, 0, -0.19), V(x, 0.45, -0.19), V(x, 0.75, -0.215), V(x, 1.0, -0.245)], { r: 0.024, rs: 10 }));
      L.add(walnut, sphere(0.03, 12, 8), T(x, 1.0, -0.245));
    }
    for (const z of [-0.18, 0.18]) bx(L, walnut, 0.38, 0.025, 0.025, 0, 0.15, z);
    const rail = []; for (let i = 0; i <= 12; i++) { const k = i / 12; rail.push(V(-0.19 + 0.38 * k, 0.94 + 0.04 * Math.sin(Math.PI * k), -0.24 + 0.03 * Math.sin(Math.PI * k))); }
    L.add(oak, sweep(rail, { rx: () => 0.04, ry: () => 0.014, side: V(0, 1, 0), rs: 10 }));
    for (let i = 0; i < 4; i++) { const x = -0.12 + i * 0.08; L.add(oak, sweep([V(x, 0.47, -0.19), V(x, 0.7, -0.21), V(x, 0.92 + 0.03 * Math.sin(Math.PI * (x + 0.19) / 0.38), -0.235)], { r: 0.011, rs: 6 })); }
  }

  // 3. Milking Stool: round seat on three splayed legs
  {
    const L = P('MilkingStool', 'Milking Stool', 'Round wooden seat on three splayed legs');
    L.add(oak, lathe([[0, 0.4], [0.17, 0.4], [0.185, 0.415], [0.185, 0.43], [0.17, 0.445], [0, 0.45]], 24));
    for (let i = 0; i < 3; i++) {
      const a = i / 3 * TAU + Math.PI / 2, c = Math.cos(a), s = Math.sin(a);
      L.add(walnut, sweep([V(0.08 * c, 0.41, 0.08 * s), V(0.2 * c, 0, 0.2 * s)], { r: taper(0.028, 0.022), rs: 8, n: 2 }));
    }
    L.add(walnut, torus(0.14, 0.012, 6, 24), mul(T(0, 0.16, 0), R(Math.PI / 2, 0, 0)));
  }

  // 4. Long Bench: thick plank on two slab legs with a stretcher and wedges
  {
    const L = P('LongBench', 'Long Bench', 'Thick plank seat on two slab legs, held by a wedged stretcher');
    rbx(L, oak, 1.4, 0.07, 0.34, 0.015, 0, 0.42, 0);
    for (const x of [-0.52, 0.52]) {
      L.add(walnut, extrude([[-0.15, 0], [-0.1, 0], [-0.04, 0.07], [0.04, 0.07], [0.1, 0], [0.15, 0], [0.12, 0.385], [-0.12, 0.385]], 0.05, -0.025), mul(T(x, 0, 0), R(0, Math.PI / 2, 0)));
    }
    bx(L, walnut, 1.24, 0.05, 0.04, 0, 0.2, 0);
    for (const x of [-0.6, 0.6]) bx(L, darkwood, 0.02, 0.09, 0.05, x, 0.2, 0);
  }

  // 5. Tall Bookshelf: open shelves full of books, a cornice on top
  {
    const L = P('TallBookshelf', 'Tall Bookshelf', 'Open bookshelf with a cornice, four shelves and rows of books');
    const W = 1.0, H = 1.9, D = 0.36;
    for (const x of [-W / 2 + 0.025, W / 2 - 0.025]) bx(L, walnut, 0.05, H, D, x, H / 2, 0);
    bx(L, darkwood, W - 0.05, H - 0.1, 0.02, 0, H / 2, -D / 2 + 0.01);
    bx(L, walnut, W, 0.1, D, 0, 0.05, 0);
    L.add(walnut, lathe([[0.71, 0], [0.71, 0.04], [0.76, 0.07], [0.76, 0.11], [0, 0.11]], 4, Math.PI / 4), mul(T(0, H, 0), S(1, 1, D / W + 0.06)));
    const shelfY = [0.1, 0.55, 1.0, 1.45];
    for (const y of shelfY.slice(1)) bx(L, walnut, W - 0.1, 0.03, D - 0.03, 0, y, 0.01);
    const rnd = rng(11);
    for (const y0 of shelfY) {
      const top = y0 === 0.1 ? 0.1 : y0 + 0.015;
      let x = -W / 2 + 0.06, nb = 0;
      const stop = y0 === 1.45 ? 0.1 : W / 2 - 0.06;
      while (x < stop - 0.06) {
        const t = 0.03 + rnd() * 0.04, h = 0.24 + rnd() * 0.13, d = 0.2 + rnd() * 0.08;
        if (x + t > stop) break;
        const lean = (rnd() < 0.08 && x > -0.3) ? 0.25 : 0;
        const bm = bookMats[Math.floor(rnd() * 5)], bb = rnd() < 0.5 ? gold : null, bz = 0.04 - (0.28 - d) / 2;
        nb++;
        const pick = !lean && ((y0 === 1.0 && nb === 3 + 0) || (y0 === 0.55 && nb === 2));
        const draw = () => book(L, bm, pagesM, bb, t, h, d, mul(T(x + t / 2 + (lean ? 0.05 : 0), top, bz), R(0, 0, lean)));
        if (pick) L.part(y0 === 1.0 ? 'book' : 'book2', V(x + t / 2, top, bz), draw); else draw();
        x += t + (lean ? 0.08 : 0.003);
      }
    }
    L.add(brass, sphere(0.05, 14, 10), T(0.3, 1.515, 0.04));
    L.add(darkwood, cyl(0.06, 0.06, 1.465, 1.475, 16), T(0.3, 0, 0.04));
  }

  // 6. Wardrobe: two panelled doors, brass knobs, crown moulding and bun feet
  {
    const L = P('Wardrobe', 'Wardrobe', 'Tall wardrobe with two panelled doors, brass knobs, crown moulding and bun feet');
    const W = 1.1, D = 0.6;
    bx(L, walnut, W, 1.82, D, 0, 0.1 + 0.91, 0);
    L.add(walnut, lathe([[0.79, 0], [0.79, 0.04], [0.83, 0.08], [0.85, 0.12], [0.85, 0.15], [0, 0.15]], 4, Math.PI / 4), mul(T(0, 1.92, 0), S(1, 1, D / W + 0.08)));
    for (const x of [-0.45, 0.45]) for (const z of [-0.22, 0.22]) L.add(darkwood, sphere(0.07, 14, 10), mul(T(x, 0.07, z), S(1, 1, 1)));
    bx(L, darkwood, W + 0.04, 0.06, D + 0.04, 0, 0.13, 0);
    for (const s of [-1, 1]) {
      const cx = s * W / 4;
      bx(L, oak, W / 2 - 0.05, 1.66, 0.02, cx, 1.01, D / 2 + 0.01);
      for (const [y, h] of [[0.6, 0.62], [1.4, 0.78]]) rbx(L, walnut, W / 2 - 0.17, h, 0.025, 0.01, cx, y, D / 2 + 0.03);
      L.add(brass, sphere(0.025, 12, 8), T(s * 0.06, 1.02, D / 2 + 0.05));
    }
    bx(L, darkwood, 0.012, 1.66, 0.025, 0, 1.01, D / 2 + 0.02);
  }

  // 7. Iron-Bound Chest: wooden chest with a rounded lid, iron bands and a gold lock
  {
    const L = P('IronBoundChest', 'Iron-Bound Chest', 'Wooden chest with a rounded lid, iron bands and a gold lock');
    const W = 0.9, D = 0.5, Hb = 0.42;
    bx(L, oak, W, Hb, D, 0, Hb / 2, 0);
    const lid = new THREE.CylinderGeometry(D / 2, D / 2, W, 20, 1, false, 0, Math.PI);
    L.add(oak, lid, mul(T(0, Hb, 0), R(0, 0, Math.PI / 2)));
    for (const x of [-0.36, 0, 0.36]) {
      bx(L, iron, 0.06, Hb + 0.004, D + 0.012, x, Hb / 2, 0);
      L.add(iron, new THREE.CylinderGeometry(D / 2 + 0.008, D / 2 + 0.008, 0.06, 20, 1, true, 0, Math.PI), mul(T(x, Hb, 0), R(0, 0, Math.PI / 2)));
      for (const y of [0.08, 0.34]) L.add(iron, sphere(0.012, 8, 6), T(x, y, D / 2 + 0.008));
    }
    for (const x of [-0.44, 0.44]) bx(L, iron, 0.03, 0.06, D + 0.02, x, 0.03, 0);
    rbx(L, gold, 0.11, 0.13, 0.02, 0.01, 0, Hb - 0.02, D / 2 + 0.012);
    bx(L, darkwood, 0.015, 0.04, 0.01, 0, Hb - 0.03, D / 2 + 0.024);
    L.add(darkwood, cyl(0.012, 0.012, 0, 0.01, 10), mul(T(0, Hb - 0.003, D / 2 + 0.019), R(Math.PI / 2, 0, 0)));
    for (const s of [-1, 1]) L.add(iron, torus(0.04, 0.008, 6, 16, Math.PI), mul(T(s * (W / 2 + 0.01), 0.3, 0), R(0, Math.PI / 2, Math.PI)));
  }

  // 8. Chest of Drawers: five drawers with brass pulls, top with an overhang
  {
    const L = P('ChestOfDrawers', 'Chest of Drawers', 'Five drawers with brass pulls, a top with an overhang and bracket feet');
    const W = 0.9, D = 0.48;
    bx(L, oak, W, 0.86, D, 0, 0.1 + 0.43, 0);
    rbx(L, walnut, W + 0.06, 0.04, D + 0.04, 0.01, 0, 0.98, 0.01);
    for (const x of [-0.41, 0.41]) bx(L, walnut, 0.08, 0.1, D - 0.02, x, 0.05, 0);
    bx(L, walnut, W - 0.02, 0.05, 0.02, 0, 0.115, D / 2);
    const rows = [[0.25, 2], [0.43, 1], [0.6, 1], [0.79, 2]];
    for (const [y, n] of rows) {
      for (let i = 0; i < n; i++) {
        const w = (W - 0.06) / n - (n > 1 ? 0.01 : 0), x = n === 1 ? 0 : (i ? 1 : -1) * ((W - 0.06) / 4 + 0.003);
        rbx(L, walnut, w, 0.15, 0.02, 0.006, x, y, D / 2 + 0.01);
        for (const k of (n === 1 ? [-0.22, 0.22] : [0])) {
          L.add(brass, torus(0.022, 0.005, 6, 14, Math.PI), mul(T(x + k, y + 0.01, D / 2 + 0.026), R(0, 0, Math.PI)));
          L.add(brass, cyl(0.012, 0.012, 0, 0.006, 10), mul(T(x + k, y + 0.01, D / 2 + 0.02), R(Math.PI / 2, 0, 0)));
        }
      }
    }
    // a candle stub on top
    L.add(brass, lathe([[0, 1.0], [0.06, 1.0], [0.06, 1.01], [0.02, 1.02], [0.02, 1.03], [0, 1.03]], 16), T(0.28, 0, 0));
    L.add(M('wax', 0xf2e6c8, { rough: 0.6 }), cyl(0.016, 0.016, 1.03, 1.1, 12), T(0.28, 0, 0));
  }

  // 9. Writing Desk: desk with a drawer pedestal, a back shelf, an inkwell, a quill and papers
  {
    const L = P('WritingDesk', 'Writing Desk', 'Desk with a drawer pedestal, a small back shelf, an inkwell, a quill and papers');
    const W = 1.2, D = 0.6;
    rbx(L, oak, W, 0.04, D, 0.01, 0, 0.76, 0);
    bx(L, walnut, 0.38, 0.74, D - 0.04, -0.38, 0.37, 0);
    for (const y of [0.15, 0.39, 0.62]) { rbx(L, oak, 0.33, 0.2, 0.02, 0.006, -0.38, y, D / 2 - 0.01); L.add(brass, sphere(0.018, 10, 8), T(-0.38, y, D / 2 + 0.01)); }
    for (const z of [-0.25, 0.25]) L.add(walnut, cyl(0.025, 0.02, 0, 0.74, 10), T(0.54, 0, z));
    bx(L, walnut, 0.03, 0.03, 0.5, 0.54, 0.12, 0);
    bx(L, walnut, 0.74, 0.08, 0.02, 0.18, 0.7, D / 2 - 0.03);
    // back shelf
    for (const x of [-0.56, 0.56]) bx(L, walnut, 0.02, 0.24, 0.16, x, 0.9, -0.22);
    bx(L, walnut, 1.14, 0.02, 0.16, 0, 0.93, -0.22);
    bx(L, walnut, 1.14, 0.02, 0.16, 0, 1.01, -0.22);
    bx(L, darkwood, 1.12, 0.24, 0.01, 0, 0.9, -0.295);
    for (let i = 0; i < 6; i++) book(L, bookMats[i % 5], pagesM, null, 0.03, 0.15 + (i % 3) * 0.015, 0.12, T(-0.5 + i * 0.033, 0.78, -0.22));
    // inkwell and quill
    const ink = M('ink_glass', 0x1d2333, { rough: 0.2, metal: 0.3 });
    L.add(ink, lathe([[0, 0.78], [0.035, 0.78], [0.04, 0.8], [0.035, 0.83], [0.015, 0.84], [0.015, 0.855], [0, 0.855]], 16), T(0.38, 0, -0.05));
    const feather = M('feather', 0xf4f1ea, { rough: 0.8, double: true });
    L.add(darkwood, sweep([V(0.38, 0.8, -0.05), V(0.42, 0.95, -0.08)], { r: 0.004, n: 2, rs: 6 }));
    leaf(L, feather, V(0.39, 0.86, -0.055), V(0.3, 1, -0.2), 0.2, 0.025, V(0, 0, 1));
    const paper = M('paper', 0xf1ead2, { rough: 0.9 });
    bx(L, paper, 0.21, 0.004, 0.29, 0.05, 0.782, 0.05, R(0, 0.15, 0));
    bx(L, paper, 0.21, 0.004, 0.29, 0.1, 0.786, 0.04, R(0, -0.1, 0));
  }

  // 10. Velvet Armchair: padded armchair with rolled arms, buttoned back and gold-tipped feet
  {
    const L = P('VelvetArmchair', 'Velvet Armchair', 'Padded red velvet armchair with rolled arms, a buttoned back and gold-tipped feet');
    const vel = M('velvet_red', 0x8f1f2e, { rough: 0.95 }), velD = M('velvet_dark', 0x6a1422, { rough: 0.95 });
    rbx(L, walnut, 0.8, 0.12, 0.7, 0.02, 0, 0.21, 0);
    rbx(L, vel, 0.6, 0.14, 0.62, 0.05, 0, 0.33, 0.03);
    rbx(L, vel, 0.66, 0.62, 0.16, 0.06, 0, 0.62, -0.28, R(-0.16, 0, 0));
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) L.add(gold, sphere(0.016, 8, 6), mul(T(0, 0.62, -0.28), R(-0.16, 0, 0), T(-0.18 + i * 0.18, -0.12 + j * 0.22, 0.078)));
    for (const s of [-1, 1]) {
      rbx(L, vel, 0.12, 0.3, 0.64, 0.04, s * 0.35, 0.4, 0.02);
      L.add(velD, cyl(0.075, 0.075, -0.32, 0.36, 16), mul(T(s * 0.36, 0.56, 0.02), R(Math.PI / 2, 0, 0)));
      L.add(gold, cyl(0.06, 0.06, 0.36, 0.37, 16), mul(T(s * 0.36, 0.56, 0.02), R(Math.PI / 2, 0, 0)));
    }
    for (const x of [-0.33, 0.33]) for (const z of [-0.28, 0.28]) {
      L.add(walnut, cyl(0.03, 0.022, 0.03, 0.16, 10), T(x, 0, z));
      L.add(gold, cyl(0.024, 0.024, 0, 0.03, 10), T(x, 0, z));
    }
  }

  // ---------------------------------------------------------------- interactions (animation clips)
  const get = id => out.find(p => p.id === id);
  const all = () => true;
  { // table: bumped, rocks on one leg and settles
    const L = get('OakTable'); L.take('body', V(0.72, 0, 0), all);
    L.clip('Bump', [rot('body', [[0, [0, 0, 0]], [0.12, [0, 0, 0.025]], [0.3, [0, 0, -0.01]], [0.45, [0, 0, 0.005]], [0.6, [0, 0, 0]]]),
      pos('body', [[0, [0, 0, 0]], [0.12, [0.03, 0, 0]], [0.6, [0.04, 0, 0]]])]);
    L.clip('Reset', [pos('body', [[0, [0.04, 0, 0]], [0.4, [0, 0, 0]]])]);
  }
  { // chair: pulled out and turned, pushed back in
    const L = get('SpindleChair'); L.take('body', V(0, 0, 0), all);
    for (const rev of [false, true]) L.clip(rev ? 'PushIn' : 'PullOut', [pos('body', [[0, fwd(rev, [0, 0, 0], [0, 0, 0.38])[0]], [0.7, fwd(rev, [0, 0, 0], [0, 0, 0.38])[1]]]),
      rot('body', [[0, fwd(rev, [0, 0, 0], [0, 0.35, 0])[0]], [0.7, fwd(rev, [0, 0, 0], [0, 0.35, 0])[1]]])]);
  }
  { // stool: sat on (seat squashes, stool wobbles), stood up from
    const L = get('MilkingStool'); L.take('body', V(0, 0, 0), all); L.take('seat', V(0, 0.4, 0), c => c.y > 0.39, 'body');
    L.clip('SitDown', [scl('seat', [[0, 1], [0.25, [1.06, 0.7, 1.06]], [0.4, [1.04, 0.82, 1.04]]]),
      rot('body', [[0, [0, 0, 0]], [0.2, [0.04, 0, -0.03]], [0.35, [-0.02, 0, 0.015]], [0.5, [0, 0, 0]]])]);
    L.clip('StandUp', [scl('seat', [[0, [1.04, 0.82, 1.04]], [0.2, [0.98, 1.06, 0.98]], [0.35, 1]]), rot('body', [[0, [0, 0, 0]], [0.15, [-0.02, 0, 0.01]], [0.3, [0, 0, 0]]])]);
  }
  { // bench: the plank flexes when sat on
    const L = get('LongBench'); L.take('seat', V(0, 0.385, 0), (c, b) => c.y > 0.4 && b.max.x - b.min.x > 1);
    L.clip('SitDown', [scl('seat', [[0, 1], [0.25, [1, 0.7, 1]], [0.4, [1, 0.82, 1]]]), pos('seat', [[0, [0, 0, 0]], [0.25, [0, -0.012, 0]], [0.4, [0, -0.008, 0]]])]);
    L.clip('StandUp', [scl('seat', [[0, [1, 0.82, 1]], [0.2, [1, 1.05, 1]], [0.35, 1]]), pos('seat', [[0, [0, -0.008, 0]], [0.35, [0, 0, 0]]])]);
  }
  { // bookshelf: one or two books slide out, tip down into the hand, go back
    const L = get('TallBookshelf');
    const out1 = [[0, [0, 0, 0]], [0.45, [0, 0.01, 0.24]], [0.8, [0, 0.06, 0.4]]], r1 = [[0, [0, 0, 0]], [0.45, [0, 0, 0]], [0.8, [0.5, 0, 0]]];
    const back = k => k.map(([t, v]) => [0.8 - t, v]).reverse();
    L.clip('TakeBook', [pos('book', out1), rot('book', r1)]);
    L.clip('ReturnBook', [pos('book', back(out1)), rot('book', back(r1))]);
    const out2 = out1.map(([t, v]) => [t + 0.25, [v[0], v[1], v[2]]]), r2 = r1.map(([t, v]) => [t + 0.25, v]);
    L.clip('TakeTwoBooks', [pos('book', out1), rot('book', r1), pos('book2', [[0, [0, 0, 0]], ...out2]), rot('book2', [[0, [0, 0, 0]], ...r2])]);
    L.clip('ReturnTwoBooks', [pos('book', back(out1)), rot('book', back(r1)), pos('book2', back(out1)), rot('book2', back(r1))]);
  }
  { // wardrobe: both doors swing open on their hinges
    const L = get('Wardrobe'), W = 1.1, D = 0.6;
    L.take('door_L', V(-W / 2, 1.01, D / 2 + 0.01), c => c.z > D / 2 - 0.001 && c.x < -0.001);
    L.take('door_R', V(W / 2, 1.01, D / 2 + 0.01), c => c.z > D / 2 - 0.001 && c.x >= -0.001);
    bx(L, darkwood, W - 0.06, 1.72, 0.02, 0, 1.01, D / 2 - 0.005);   // shadowy inside, seen when the doors open
    L.clip('Open', [rot('door_L', [[0, [0, 0, 0]], [0.9, [0, -1.9, 0]]]), rot('door_R', [[0, [0, 0, 0]], [0.1, [0, 0, 0]], [1.0, [0, 1.9, 0]]])]);
    L.clip('Close', [rot('door_L', [[0, [0, -1.9, 0]], [0.1, [0, -1.9, 0]], [1.0, [0, 0, 0]]]), rot('door_R', [[0, [0, 1.9, 0]], [0.9, [0, 0, 0]]])]);
  }
  { // iron-bound chest: the lid lifts on its back hinge
    const L = get('IronBoundChest'), Hb = 0.42, D = 0.5;
    L.take('lid', V(0, Hb, -D / 2), (c, b) => b && b.min.y > Hb - 0.01);
    L.add(M('gold_coins', 0xf2c84b, { metal: 0.8, rough: 0.35 }), sphere(0.2, 16, 8), mul(T(0, Hb - 0.01, 0), S(2.05, 0.22, 1.15)));   // treasure under the lid
    for (const rev of [false, true]) L.clip(rev ? 'Close' : 'Open', [rot('lid', [[0, [fwd(rev, 0, -1.85)[0], 0, 0]], [0.5, [fwd(rev, 0, -1.85)[0] + (rev ? 0.1 : -0.15), 0, 0]], [1.0, [fwd(rev, 0, -1.85)[1], 0, 0]]])]);
  }
  { // chest of drawers: the wide middle drawer and the top-left drawer slide out
    const L = get('ChestOfDrawers'), D = 0.48;
    const tray = (x, y, w) => { bx(L, oak, w - 0.02, 0.012, D - 0.06, x, y - 0.06, -0.02); for (const s of [-1, 1]) bx(L, oak, 0.012, 0.12, D - 0.06, x + s * (w / 2 - 0.016), y - 0.01, -0.02); bx(L, oak, w - 0.02, 0.12, 0.012, x, y - 0.01, -D / 2 + 0.03); };
    tray(0, 0.43, 0.84); tray(-0.212, 0.79, 0.41);
    L.take('drawer', V(0, 0.43, 0), (c, b, m) => Math.abs(c.y - 0.43) < 0.075 && c.z > -0.25 && (b.max.x - b.min.x) < 0.9);
    L.take('drawer_top', V(-0.212, 0.79, 0), (c, b, m) => Math.abs(c.y - 0.79) < 0.075 && c.x < -0.01 && c.z > -0.25 && (b.max.x - b.min.x) < 0.45);
    for (const rev of [false, true]) {
      L.clip(rev ? 'CloseDrawer' : 'OpenDrawer', [pos('drawer', [[0, [0, 0, fwd(rev, 0, 0.3)[0]]], [0.6, [0, 0, fwd(rev, 0, 0.3)[1]]]])]);
      L.clip(rev ? 'CloseTopDrawer' : 'OpenTopDrawer', [pos('drawer_top', [[0, [0, 0, fwd(rev, 0, 0.28)[0]]], [0.5, [0, 0, fwd(rev, 0, 0.28)[1]]]])]);
    }
  }
  { // writing desk: the top drawer of the pedestal slides out
    const L = get('WritingDesk'), D = 0.6;
    bx(L, oak, 0.3, 0.012, D - 0.1, -0.38, 0.56, 0.0); for (const s of [-1, 1]) bx(L, oak, 0.012, 0.13, D - 0.1, -0.38 + s * 0.15, 0.615, 0.0); bx(L, oak, 0.3, 0.13, 0.012, -0.38, 0.615, -D / 2 + 0.06);
    L.take('drawer', V(-0.38, 0.62, 0), (c, b) => Math.abs(c.y - 0.6) < 0.075 && Math.abs(c.x + 0.38) < 0.17 && c.z > -0.28 && (b.max.y - b.min.y) < 0.3);
    for (const rev of [false, true]) L.clip(rev ? 'CloseDrawer' : 'OpenDrawer', [pos('drawer', [[0, [0, 0, fwd(rev, 0, 0.3)[0]]], [0.6, [0, 0, fwd(rev, 0, 0.3)[1]]]])]);
  }
  { // armchair: the seat cushion sinks, the back cushion gives a little
    const L = get('VelvetArmchair');
    L.take('cushion', V(0, 0.26, 0.03), (c, b, m) => m === 'velvet_red' && Math.abs(c.x) < 0.1 && c.y < 0.4);
    L.take('back', V(0, 0.32, -0.32), (c, b, m) => (m === 'velvet_red' || m === 'gold') && Math.abs(c.x) < 0.3 && c.y > 0.45 && c.z < -0.1);
    L.clip('SitDown', [scl('cushion', [[0, 1], [0.3, [1.03, 0.62, 1.03]], [0.45, [1.02, 0.7, 1.02]]]), rot('back', [[0, [0, 0, 0]], [0.35, [-0.08, 0, 0]], [0.5, [-0.06, 0, 0]]])]);
    L.clip('StandUp', [scl('cushion', [[0, [1.02, 0.7, 1.02]], [0.4, 1]]), rot('back', [[0, [-0.06, 0, 0]], [0.4, [0, 0, 0]]])]);
  }
  return out;
}
