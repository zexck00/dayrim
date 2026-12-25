// Dayrim books set: 10 pieces. Floor/table props: stand on y = 0, centred on x and z, front faces +Z.
import { THREE, V, TAU, M, Prop, T, R, S, mul, lathe, cyl, sphere, box, torus, sweep, taper, rng, rbox, bx, rbx, extrude, book, flatBook, openBook, jit, rot, pos, scl, rotAxis, sock, fwd } from './common.mjs';

const C = {
  red: M('book_red', 0x9c2b2b, { rough: 0.7 }), blue: M('book_blue', 0x2c4f8c, { rough: 0.7 }), green: M('book_green', 0x2f6b3a, { rough: 0.7 }),
  brown: M('book_brown', 0x6e4422, { rough: 0.7 }), purple: M('book_purple', 0x5b3478, { rough: 0.7 }), teal: M('book_teal', 0x23716e, { rough: 0.7 }),
  black: M('book_black', 0x26222a, { rough: 0.6 }), tan: M('leather_tan', 0xa86e3c, { rough: 0.75 }),
};
const COLS = [C.red, C.blue, C.green, C.brown, C.purple, C.teal, C.black];
const pages = M('pages', 0xeadfc0, { rough: 0.9 }), gold = M('gold', 0xe0b53c, { metal: 0.9, rough: 0.25 }), brass = M('brass', 0xc9a24a, { metal: 0.85, rough: 0.3 });
const oak = M('oak', 0x8a5a32, { rough: 0.8 }), walnut = M('walnut', 0x5a3820, { rough: 0.8 }), iron = M('iron', 0x2b2f3a, { metal: 0.6, rough: 0.45 });
const ribbon = M('ribbon_red', 0xc0283a, { rough: 0.7, double: true }), strap = M('strap', 0x4a2c18, { rough: 0.8 });
const wax = M('wax', 0xf2e6c8, { rough: 0.6 }), ink = M('ink', 0x2b2630, { rough: 0.8 });

export function books() {
  const out = [];
  const P = (...a) => { const p = new Prop('books', ...a); out.push(p); return p; };

  // 1. Reading Lectern: tripod stand with a slanted top holding an open book
  {
    const L = P('ReadingLectern', 'Reading Lectern', 'Wooden tripod stand with a slanted top and an open book with a ribbon');
    for (let i = 0; i < 3; i++) {
      const a = i / 3 * TAU + Math.PI / 2, c = Math.cos(a), s = Math.sin(a);
      L.add(walnut, sweep([V(0.04 * c, 0.22, 0.04 * s), V(0.17 * c, 0.08, 0.17 * s), V(0.27 * c, 0.02, 0.27 * s), V(0.29 * c, 0.0, 0.29 * s)], { r: taper(0.03, 0.02), rs: 8 }));
      L.add(walnut, sphere(0.028, 10, 8), T(0.29 * c, 0.022, 0.29 * s));
    }
    L.add(oak, lathe([[0, 0.12], [0.05, 0.12], [0.06, 0.18], [0.04, 0.26], [0.035, 0.5], [0.05, 0.55], [0.035, 0.6], [0.032, 0.95], [0.05, 0.98], [0.06, 1.02], [0, 1.02]], 14));
    const top = mul(T(0, 1.08, 0), R(0.4, 0, 0));
    L.add(walnut, rbox(0.5, 0.03, 0.38, 0.01), top.clone());
    L.add(walnut, box(0.08, 0.1, 0.08), T(0, 1.03, 0));
    L.add(oak, box(0.5, 0.035, 0.02), mul(top.clone(), T(0, 0.03, 0.18)));
    openBook(L, C.brown, pages, 0.16, 0.24, 0.03, mul(top.clone(), T(0, 0.015, -0.01)));
    L.part('page', V(0, 0.047, -0.01).applyMatrix4(top), () => L.add(pages, box(0.155, 0.002, 0.235), mul(top.clone(), T(0.0815, 0.047, -0.01))));
    L.extra.pageAxis = V(0, 0, 1).transformDirection(top);
    L.add(ribbon, box(0.012, 0.002, 0.2), mul(top.clone(), T(0.02, 0.05, 0.12), R(0.6, 0, 0)));
  }

  // 2. Pedestal Tome: big tome with gold corners and a glowing gem on a stone pedestal
  {
    const L = P('PedestalTome', 'Pedestal Tome', 'Huge tome with gold corners and a glowing gem, lying on an eight-sided stone pedestal');
    const st = M('stone', 0x8d8b94, { rough: 0.95 }), stL = M('stone_light', 0xa9a7b0, { rough: 0.95 });
    L.add(st, lathe([[0, 0], [0.3, 0], [0.3, 0.08], [0.25, 0.12], [0.2, 0.16], [0.16, 0.22], [0.15, 0.7], [0.2, 0.76], [0.26, 0.8], [0.27, 0.86], [0, 0.86]], 8, Math.PI / 8));
    L.add(stL, lathe([[0.155, 0.3], [0.165, 0.32], [0.165, 0.36], [0.155, 0.38]], 8, Math.PI / 8));
    const tm = T(0, 0.86, 0);
    const tp = mul(tm.clone(), R(0, 0.12, 0)), w = 0.38, d = 0.3, t = 0.09;
    L.add(C.black, box(w, 0.01, d), mul(tp.clone(), T(0, 0.005, 0)));
    L.add(pages, box(w - 0.02, t - 0.02, d - 0.02), mul(tp.clone(), T(0, t / 2, -0.006)));
    L.add(C.black, rbox(w, t, 0.014, 0.005), mul(tp.clone(), T(0, t / 2, d / 2 - 0.007)));
    for (const x of [-0.12, 0.12]) L.add(gold, box(0.012, t + 0.002, 0.004), mul(tp.clone(), T(x, t / 2, d / 2 + 0.001)));
    const gem = M('gem_glow', 0x7fe6ff, { rough: 0.15, emissive: 0x2aa6d6, ei: 0.8 });
    L.part('cover', V(0, t, d / 2).applyMatrix4(tp), () => {   // the front cover opens on the spine
      L.add(C.black, box(w, 0.01, d), mul(tp.clone(), T(0, t - 0.005, 0)));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) L.add(gold, extrude([[0, 0], [-sx * 0.06, 0], [0, sz * 0.06]], 0.006), mul(tp.clone(), T(sx * 0.19, 0.09, sz * 0.15), R(-Math.PI / 2, 0, 0)));
      L.add(gem, new THREE.OctahedronGeometry(0.04), mul(tp.clone(), T(0, 0.1, 0), S(1, 0.5, 1.3)));
      L.add(gold, torus(0.05, 0.008, 6, 20), mul(tp.clone(), T(0, 0.094, 0), R(Math.PI / 2, 0, 0)));
      L.add(gold, box(0.06, 0.05, 0.02), mul(tp.clone(), T(0, 0.07, -0.155)));
    });
    L.extra.coverAxis = V(1, 0, 0).transformDirection(tp);
  }

  // 3. Candle Stack: a tall pile of books with a lit candle stub on top
  {
    const L = P('CandleStack', 'Candle Stack', 'Nine books piled on the floor with a melted candle stub on top', { extra: {} });
    const rnd = rng(5); let y = 0;
    for (let i = 0; i < 9; i++) {
      const w = 0.24 + rnd() * 0.1 - i * 0.008, d = 0.17 + rnd() * 0.06 - i * 0.005, t = 0.03 + rnd() * 0.035;
      flatBook(L, COLS[Math.floor(rnd() * 7)], pages, rnd() < 0.5 ? gold : null, w, d, t, mul(T(jit(rnd, 0.025), y, jit(rnd, 0.02)), R(0, jit(rnd, 0.25), 0)));
      y += t;
    }
    L.add(brass, lathe([[0, y], [0.05, y], [0.055, y + 0.008], [0.02, y + 0.015], [0, y + 0.015]], 16), T(0.03, 0, 0));
    L.add(wax, lathe([[0, y + 0.012], [0.024, y + 0.012], [0.024, y + 0.07], [0.02, y + 0.078], [0.01, y + 0.08], [0, y + 0.08]], 14), T(0.03, 0, 0));
    for (let i = 0; i < 4; i++) { const a = i * 1.7; L.add(wax, sphere(0.008, 8, 6), mul(T(0.03 + 0.024 * Math.cos(a), y + 0.04 + i * 0.008, 0.024 * Math.sin(a)), S(0.8, 2.2, 0.8))); }
    L.add(ink, cyl(0.002, 0.002, y + 0.078, y + 0.092, 6), T(0.03, 0, 0));
    L.socket('flame_socket', V(0.03, y + 0.09, 0), 0.1);
  }

  // 4. Tumbled Pile: a messy heap, two leaning books and one lying open on top
  {
    const L = P('TumbledPile', 'Tumbled Pile', 'Messy heap of books: some flat, two leaning together, one lying open on top');
    flatBook(L, C.blue, pages, gold, 0.3, 0.22, 0.05, mul(T(-0.06, 0, 0), R(0, 0.3, 0)));
    flatBook(L, C.red, pages, null, 0.26, 0.19, 0.04, mul(T(-0.04, 0.05, 0.01), R(0, -0.2, 0)));
    flatBook(L, C.green, pages, gold, 0.24, 0.18, 0.035, mul(T(0.18, 0, -0.06), R(0, 0.9, 0)));
    book(L, C.purple, pages, gold, 0.04, 0.25, 0.17, mul(T(0.17, 0.0, 0.08), R(0, 0.2, -0.38)));
    L.part('book', V(0.31, 0, 0.09), () => book(L, C.teal, pages, null, 0.035, 0.22, 0.16, mul(T(0.31, 0.0, 0.09), R(0, 0.2, 0.42))));
    openBook(L, C.brown, pages, 0.12, 0.19, 0.02, mul(T(-0.05, 0.09, 0.0), R(0.05, -0.5, 0.06)));
  }

  // 5. Books with Bookends: a row of seven books held between two brass owl-ball bookends
  {
    const L = P('BookendRow', 'Books with Bookends', 'Row of seven standing books held by two brass bookends topped with balls');
    const rnd = rng(21); let x = -0.14;
    const list = [];
    for (let i = 0; i < 7; i++) { const t = 0.03 + rnd() * 0.025, h = 0.2 + rnd() * 0.07, d = 0.15 + rnd() * 0.03; list.push([t, h, d]); }
    const total = list.reduce((s, [t]) => s + t + 0.002, 0); x = -total / 2;
    list.forEach(([t, h, d], i) => {
      const draw = () => book(L, COLS[i % 7], pages, i % 2 ? gold : null, t, h, d, T(x + t / 2, 0, (0.18 - d) / 2));
      if (i === 2 || i === 4) L.part(i === 2 ? 'book' : 'book2', V(x + t / 2, 0, 0), draw); else draw();
      x += t + 0.002;
    });
    for (const s of [-1, 1]) {
      const bx0 = s * (total / 2 + 0.012);
      L.add(brass, box(0.02, 0.18, 0.16), T(bx0, 0.09, 0.01));
      L.add(brass, box(0.12, 0.012, 0.16), T(bx0 - s * 0.05, 0.006, 0.01));
      L.add(brass, sphere(0.045, 16, 12), T(bx0 + s * 0.02, 0.225, 0.01));
      L.add(brass, cyl(0.02, 0.03, 0.17, 0.19, 12), T(bx0 + s * 0.012, 0, 0.01));
    }
  }

  // 6. Spellbook: thick purple book with gold corners, a staring eye gem and two straps
  {
    const L = P('Spellbook', 'Spellbook', 'Thick purple spellbook with gold corners, a staring eye gem and two buckled straps');
    const w = 0.3, d = 0.24, t = 0.09;
    flatBook(L, C.purple, pages, gold, w, d, t, R(0, 0.1, 0));
    const tp = R(0, 0.1, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      L.add(gold, extrude([[0, 0], [-sx * 0.05, 0], [0, sz * 0.05]], 0.006), mul(tp.clone(), T(sx * w / 2, t, sz * d / 2), R(-Math.PI / 2, 0, 0)));
      L.add(gold, box(0.012, t + 0.004, 0.012), mul(tp.clone(), T(sx * (w / 2 - 0.004), t / 2, sz * (d / 2 - 0.004))));
    }
    const eyeW = M('eye_white', 0xf4efe0, { rough: 0.4 }), iris = M('gem_glow_red', 0xff4a3a, { rough: 0.15, emissive: 0xc0201a, ei: 0.8 });
    L.add(eyeW, sphere(0.045, 18, 10), mul(tp.clone(), T(0, t, 0), S(1.3, 0.35, 0.8)));
    L.add(iris, sphere(0.022, 14, 10), mul(tp.clone(), T(0, t + 0.012, 0), S(1, 0.4, 1)));
    L.add(ink, sphere(0.01, 10, 8), mul(tp.clone(), T(0, t + 0.02, 0), S(0.5, 0.3, 1.2)));
    L.add(gold, torus(0.065, 0.008, 6, 28), mul(tp.clone(), T(0, t + 0.002, 0), R(Math.PI / 2, 0, 0), S(1.25, 0.85, 1)));
    for (const x of [-0.08, 0.08]) {
      L.add(strap, box(0.03, 0.006, d * 0.55), mul(tp.clone(), T(x, t + 0.003, -d * 0.2)));
      L.add(strap, box(0.03, t + 0.012, 0.006), mul(tp.clone(), T(x, t / 2, -d / 2 - 0.003)));
      L.add(brass, torus(0.014, 0.003, 6, 12), mul(tp.clone(), T(x, t + 0.007, 0.0), R(Math.PI / 2, 0, 0), S(1.2, 1, 1)));
    }
  }

  // 7. Open Book: lying open on the floor with a ribbon bookmark and a pair of spectacles
  {
    const L = P('OpenBook', 'Open Book', 'Book lying open with a ribbon bookmark and a pair of round spectacles');
    openBook(L, C.green, pages, 0.16, 0.23, 0.028, R(0, 0.15, 0));
    L.part('page', V(0, 0.029, 0).applyMatrix4(R(0, 0.15, 0)), () => L.add(pages, box(0.156, 0.002, 0.235), mul(R(0, 0.15, 0), T(0.082, 0.029, 0))));
    L.extra.pageAxis = V(0, 0, 1).transformDirection(R(0, 0.15, 0));
    L.add(ribbon, box(0.01, 0.002, 0.27), mul(R(0, 0.15, 0), T(0.005, 0.03, 0.02)));
    const sp = mul(T(0.3, 0.02, 0.08), R(0, -0.4, 0), R(-Math.PI / 2 + 0.25, 0, 0));
    for (const s of [-1, 1]) L.add(iron, torus(0.026, 0.0035, 6, 20), mul(sp.clone(), T(s * 0.033, 0, 0)));
    L.add(GLASSM(), new THREE.CircleGeometry(0.025, 16), mul(sp.clone(), T(-0.033, 0, 0)));
    L.add(GLASSM(), new THREE.CircleGeometry(0.025, 16), mul(sp.clone(), T(0.033, 0, 0)));
    L.add(iron, torus(0.01, 0.003, 6, 10, Math.PI), mul(sp.clone(), T(0, 0.004, 0)));
    for (const s of [-1, 1]) L.add(iron, sweep([V(s * 0.058, 0, 0), V(s * 0.062, 0, -0.06), V(s * 0.06, -0.015, -0.11)].map(v => v.applyMatrix4(sp)), { r: 0.0025, rs: 5 }));
  }

  // 8. Leather Journal: one standing journal wrapped by a strap with a brass buckle
  {
    const L = P('LeatherJournal', 'Leather Journal', 'Standing leather journal wrapped by a strap with a brass buckle and a pencil tucked in');
    book(L, C.tan, pages, null, 0.035, 0.21, 0.15, R(0, 0, 0));
    L.add(strap, rbox(0.045, 0.022, 0.162, 0.006), T(0, 0.11, -0.004));
    L.add(brass, torus(0.012, 0.0035, 6, 12), mul(T(0.0, 0.11, 0.08), S(1, 1.2, 1)));
    const pencil = M('pencil_yellow', 0xe3b23c, { rough: 0.6 });
    L.add(pencil, cyl(0.004, 0.004, 0.0, 0.17, 6), mul(T(0.02, 0.06, -0.07), R(0, 0, 0)));
    L.add(ink, cyl(0.001, 0.004, 0.17, 0.19, 6), T(0.02, 0.06, -0.07));
  }

  // 9. Strapped Bundle: three books tied with crossed straps and a carry handle
  {
    const L = P('StrappedBundle', 'Strapped Bundle', 'Three books tied together by two crossed straps with a buckle and a carry handle');
    const sizes = [[0.28, 0.2, 0.05, C.blue], [0.26, 0.19, 0.04, C.red], [0.25, 0.185, 0.045, C.green]];
    let y = 0;
    for (const [w, d, t, c] of sizes) { flatBook(L, c, pages, gold, w, d, t, T(0, y, 0)); y += t; }
    L.add(strap, box(0.03, y + 0.01, 0.205), T(0, y / 2, 0));
    L.add(strap, box(0.29, y + 0.01, 0.03), T(0, y / 2, 0));
    L.add(brass, rbox(0.035, 0.006, 0.035, 0.002), T(0, y + 0.008, 0));
    L.add(strap, sweep([V(-0.06, y + 0.004, 0), V(-0.05, y + 0.06, 0), V(0, y + 0.08, 0), V(0.05, y + 0.06, 0), V(0.06, y + 0.004, 0)], { rx: () => 0.012, ry: () => 0.004, side: V(0, 0, 1), rs: 8 }));
  }

  // 10. Rolled Scroll: parchment scroll on wooden rods, half unrolled, tied with a ribbon and a wax seal
  {
    const L = P('RolledScroll', 'Rolled Scroll', 'Parchment scroll on wooden rods, half unrolled on the floor, with a ribbon and a red wax seal');
    const parch = M('parchment', 0xe8d4a2, { rough: 0.9 }), seal = M('wax_red', 0xa01e22, { rough: 0.5 });
    const rod = (z) => {
      L.add(parch, cyl(0.032, 0.032, -0.15, 0.15, 18), mul(T(0, 0.034, z), R(0, 0, Math.PI / 2)));
      L.add(walnut, cyl(0.009, 0.009, -0.2, 0.2, 8), mul(T(0, 0.034, z), R(0, 0, Math.PI / 2)));
      for (const s of [-1, 1]) L.add(walnut, sphere(0.018, 10, 8), T(s * 0.2, 0.034, z));
    };
    rod(-0.08);
    L.part('rod', V(0, 0.034, 0.17), () => rod(0.17));
    L.part('sheet', V(0, 0, -0.08), () => {
      L.add(parch, box(0.3, 0.003, 0.25), T(0, 0.0015, 0.045));
      for (let i = 0; i < 6; i++) L.add(ink, box(0.18 + (i % 3) * 0.02, 0.001, 0.008), T(-0.01, 0.0035, -0.02 + i * 0.026));
      L.add(ink, box(0.05, 0.001, 0.05), mul(T(0.08, 0.0035, 0.1), R(0, 0.785, 0)));
    });
    L.add(ribbon, torus(0.034, 0.006, 6, 18), mul(T(-0.05, 0.034, -0.08), R(0, Math.PI / 2, 0)));
    L.add(seal, cyl(0.022, 0.022, 0, 0.008, 14), mul(T(-0.05, 0.034, -0.044), R(Math.PI / 2, 0, 0)));
    L.add(ribbon, sweep([V(-0.05, 0.02, -0.05), V(-0.06, 0.008, -0.01), V(-0.075, 0.002, 0.03)], { rx: () => 0.007, ry: () => 0.0015, side: V(1, 0, 0), rs: 6 }));
  }
  // ---------------------------------------------------------------- interactions (animation clips)
  const get = id => out.find(p => p.id === id);
  const all = () => true;
  const back = (k, d) => k.map(([t, v]) => [d - t, v]).reverse();
  { const L = get('ReadingLectern'), ax = L.extra.pageAxis; delete L.extra.pageAxis;
    L.clip('TurnPage', [rotAxis('page', ax, [[0, 0], [0.35, 1.6], [0.7, Math.PI * 0.97]])]);
    L.clip('TurnBack', [rotAxis('page', ax, [[0, Math.PI * 0.97], [0.35, 1.6], [0.7, 0]])]); }
  { const L = get('PedestalTome'), ax = L.extra.coverAxis; delete L.extra.coverAxis;
    L.clip('Open', [rotAxis('cover', ax, [[0, 0], [0.9, 2.6]])]); L.clip('Close', [rotAxis('cover', ax, [[0, 2.6], [0.9, 0]])]); }
  { const L = get('CandleStack'); L.take('body', V(0.12, 0, 0), all);
    L.clip('Wobble', [rot('body', [[0, [0, 0, 0]], [0.15, [0, 0, 0.05]], [0.35, [0, 0, -0.02]], [0.5, [0, 0, 0.01]], [0.65, [0, 0, 0]]])]);
    L.clip('Light', [scl(sock('flame_socket'), [[0, 0.001], [0.35, 1.2], [0.6, 1]])]);
    L.clip('Snuff', [scl(sock('flame_socket'), [[0, 1], [0.15, 1.1], [0.5, 0.001]])]); }
  { const L = get('TumbledPile'), k = [[0, [0, 0, 0]], [0.4, [0, 0.12, 0.05]], [0.8, [0, 0.35, 0.18]]], r = [[0, [0, 0, 0]], [0.4, [0, 0, -0.25]], [0.8, [0.3, 0, -0.42]]];
    L.clip('TakeBook', [pos('book', k), rot('book', r)]); L.clip('PutBack', [pos('book', back(k, 0.8)), rot('book', back(r, 0.8))]); }
  { const L = get('BookendRow'), k = [[0, [0, 0, 0]], [0.4, [0, 0.16, 0]], [0.8, [0, 0.24, 0.2]]], r = [[0, [0, 0, 0]], [0.4, [0, 0, 0]], [0.8, [0.45, 0, 0]]];
    const later = a => [[0, a[0][1]], ...a.map(([t, v]) => [t + 0.25, v])];
    L.clip('TakeBook', [pos('book', k), rot('book', r)]); L.clip('ReturnBook', [pos('book', back(k, 0.8)), rot('book', back(r, 0.8))]);
    L.clip('TakeTwoBooks', [pos('book', k), rot('book', r), pos('book2', later(k)), rot('book2', later(r))]);
    L.clip('ReturnTwoBooks', [pos('book', back(k, 0.8)), rot('book', back(r, 0.8)), pos('book2', back(k, 0.8)), rot('book2', back(r, 0.8))]); }
  { const L = get('Spellbook'); L.take('body', V(0, 0, 0), all);
    L.take('eye', V(0, 0.1, 0), (c, b, m) => (m === 'gem_glow_red' || m === 'ink') && Math.abs(c.x) < 0.05 && Math.abs(c.z) < 0.05, 'body');
    L.clip('Awaken', [pos('body', [[0, [0, 0, 0]], [0.15, [0, 0.05, 0]], [0.3, [0, 0, 0]], [0.45, [0, 0.03, 0]], [0.6, [0, 0, 0]], [2, [0, 0, 0]]]),
      pos('eye', [[0, [0, 0, 0]], [0.6, [0, 0, 0]], [0.9, [-0.018, 0, 0.004]], [1.3, [0.018, 0, -0.004]], [1.7, [0, 0, 0]]]),
      scl('eye', [[0, 1], [1.75, 1], [1.82, [1, 1, 0.1]], [1.9, 1]], false)]); }
  { const L = get('OpenBook'), ax = L.extra.pageAxis; delete L.extra.pageAxis;
    L.clip('TurnPage', [rotAxis('page', ax, [[0, 0], [0.35, 1.6], [0.7, Math.PI * 0.97]])]);
    L.clip('TurnBack', [rotAxis('page', ax, [[0, Math.PI * 0.97], [0.35, 1.6], [0.7, 0]])]); }
  for (const id of ['LeatherJournal', 'StrappedBundle']) {
    const L = get(id); L.take('body', V(0, 0, 0), all);
    const k = [[0, [0, 0, 0]], [0.5, [0, 0.4, 0.1]], [0.8, [0, 0.45, 0.15]]], r = [[0, [0, 0, 0]], [0.5, [0.1, 0, id === 'LeatherJournal' ? -0.5 : 0.12]], [0.8, [0, 0, id === 'LeatherJournal' ? -0.6 : -0.06]]];
    L.clip('PickUp', [pos('body', k), rot('body', r)]); L.clip('PutDown', [pos('body', back(k, 0.8)), rot('body', back(r, 0.8))]);
  }
  { const L = get('RolledScroll');
    const k = [[0, [0, 0, 0]], [0.8, [0, 0, -0.185]]], r = [[0, [0, 0, 0]], [0.4, [-2.9, 0, 0]], [0.8, [-5.8, 0, 0]]], sc = [[0, 1], [0.8, [1, 1, 0.26]]];
    L.clip('RollUp', [pos('rod', k), rot('rod', r, false), scl('sheet', sc)]);
    L.clip('Unroll', [pos('rod', back(k, 0.8)), rot('rod', back(r, 0.8), false), scl('sheet', back(sc, 0.8))]); }
  return out;
}

function GLASSM() { return M('glass', 0xdfeff7, { opacity: 0.3, rough: 0.05, double: true }); }
