// Dayrim beds set: 10 pieces. Floor props: stand on y = 0, centred on x and z.
// The long side faces the front (+Z), the head end is on the left (-X).
import { THREE, V, TAU, M, Prop, T, R, S, mul, lathe, cyl, sphere, box, torus, sweep, taper, rng, rbox, bx, rbx, extrude, shapeGeo, turnedLeg, jit, rot, mor, loopKeys } from './common.mjs';

const oak = M('oak', 0x8a5a32, { rough: 0.8 }), walnut = M('walnut', 0x5a3820, { rough: 0.8 }), darkwood = M('wood_dark', 0x3d2414, { rough: 0.9 });
const gold = M('gold', 0xe0b53c, { metal: 0.9, rough: 0.25 }), brass = M('brass', 0xc9a24a, { metal: 0.85, rough: 0.3 }), iron = M('iron', 0x2b2f3a, { metal: 0.6, rough: 0.45 });
const sheet = M('linen', 0xf1ece0, { rough: 0.95 }), mattressM = M('mattress', 0xe6dcc4, { rough: 0.95 });
const cloth = (n, c) => M(n, c, { rough: 0.95 });

// mattress centred on x, top at y
const mattress = (L, mat, len, wid, th, x, top) => rbx(L, mat, len, th, wid, 0.04, x, top - th / 2, 0);
// blanket from xa to xb over a mattress (top at y), with a folded sheet edge at xa
function blanket(L, mat, xa, xb, wid, top, drop, fold = sheet) {
  rbx(L, mat, xb - xa, drop + 0.035, wid + 0.04, 0.025, (xa + xb) / 2, top - drop / 2 + 0.017, 0);
  if (fold) rbx(L, fold, 0.12, 0.03, wid + 0.05, 0.015, xa + 0.04, top + 0.022, 0);
}
const pillow = (L, mat, x, z, top, w = 0.5, h = 0.12, len = 0.34) => rbx(L, mat, len, h, w, h * 0.45, x, top + h / 2 - 0.02, z, R(0, 0, -0.12));

export function beds() {
  const out = [];
  const P = (...a) => { const p = new Prop('beds', ...a); out.push(p); return p; };

  // 1. Straw Pallet: lumpy straw pile with a sack mattress and a rough wool blanket
  {
    const L = P('StrawPallet', 'Straw Pallet', 'Lumpy pile of straw with a sack mattress, a sack pillow and a rough wool blanket', { extra: { sleeps: 1 } });
    const straw = M('straw', 0xd9b45a, { rough: 1 }), strawD = M('straw_dark', 0xb08a3c, { rough: 1 }), sack = cloth('burlap', 0xa88a5c), wool = cloth('wool_grey', 0x7d7f86);
    const rnd = rng(4);
    for (let i = 0; i < 14; i++) L.add(i % 2 ? straw : strawD, sphere(0.2, 12, 8), mul(T(jit(rnd, 0.85), 0.03, jit(rnd, 0.42)), S(1.3 + rnd() * 0.5, 0.35, 0.9 + rnd() * 0.4)));
    mattress(L, sack, 1.8, 0.8, 0.12, 0, 0.2);
    for (let i = 0; i < 40; i++) {
      const a = rnd() * TAU, x = jit(rnd, 0.95), z = (rnd() < 0.5 ? -1 : 1) * (0.38 + rnd() * 0.12);
      L.add(straw, cyl(0.004, 0.003, 0, 0.12 + rnd() * 0.08, 4), mul(T(x, 0.03 + rnd() * 0.08, z), R(jit(rnd, 1.2), a, jit(rnd, 1.2))));
    }
    blanket(L, wool, -0.15, 0.88, 0.8, 0.2, 0.08, null);
    pillow(L, sack, -0.68, 0, 0.2, 0.55, 0.1, 0.32);
  }

  // 2. Farmhouse Bed: plank bed with square posts and a patchwork quilt
  {
    const L = P('FarmhouseBed', 'Farmhouse Bed', 'Single plank bed with square posts, a slatted headboard and a patchwork quilt', { extra: { sleeps: 1 } });
    const len = 2.0, wid = 1.0, hx = -len / 2, fx = len / 2;
    for (const [x, h] of [[hx, 1.0], [fx, 0.68]]) for (const z of [-wid / 2, wid / 2]) {
      bx(L, oak, 0.08, h, 0.08, x, h / 2, z);
      L.add(walnut, lathe([[0, 0], [0.05, 0], [0.04, 0.04], [0, 0.07]], 4, Math.PI / 4), T(x, h, z));
    }
    for (const z of [-wid / 2, wid / 2]) bx(L, walnut, len, 0.14, 0.05, 0, 0.32, z);
    for (let i = 0; i < 5; i++) bx(L, oak, 0.035, 0.6, 0.15, hx, 0.62, -0.36 + i * 0.18);
    bx(L, walnut, 0.06, 0.08, wid, hx, 0.94, 0);
    bx(L, walnut, 0.06, 0.08, wid, hx, 0.3, 0);
    for (const y of [0.36, 0.6]) bx(L, walnut, 0.05, 0.08, wid, fx, y, 0);
    for (let i = 0; i < 3; i++) bx(L, oak, 0.03, 0.18, 0.1, fx, 0.48, -0.25 + i * 0.25);
    const top = 0.55;
    mattress(L, mattressM, len - 0.1, wid - 0.06, 0.16, 0, top);
    const q1 = cloth('quilt_blue', 0x3d6aa8), q2 = cloth('quilt_cream', 0xe9dcb8), q3 = cloth('quilt_red', 0xa8323a);
    blanket(L, q1, -0.35, fx - 0.05, wid - 0.06, top, 0.14);
    const qs = [q1, q2, q3];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) rbx(L, qs[(i + j) % 3], 0.2, 0.01, 0.2, 0.004, -0.15 + i * 0.22, top + 0.04, -0.33 + j * 0.22);
    pillow(L, sheet, -0.68, 0, top, 0.7, 0.13, 0.36);
  }

  // 3. Four-Poster Bed: turned posts, a cloth canopy, tied-back curtains and a red quilt
  {
    const L = P('FourPosterBed', 'Four-Poster Bed', 'Double bed with tall turned posts, a cloth canopy with a valance, tied-back curtains and a red quilt', { extra: { sleeps: 2 } });
    const len = 2.1, wid = 1.6, H = 2.15, hx = -len / 2, fx = len / 2;
    const canopy = cloth('canopy_cream', 0xeadcc0), curtain = cloth('curtain_red', 0x8f1f2e), quilt = cloth('quilt_red', 0xa8323a);
    for (const x of [hx, fx]) for (const z of [-wid / 2, wid / 2]) L.add(walnut, turnedLeg(0.05, 0, H, 14), T(x, 0, z));
    for (const z of [-wid / 2, wid / 2]) { bx(L, walnut, len, 0.16, 0.06, 0, 0.36, z); bx(L, walnut, len + 0.1, 0.06, 0.06, 0, H, z); }
    for (const x of [hx, fx]) bx(L, walnut, 0.06, 0.06, wid + 0.1, x, H, 0);
    const hb = new THREE.Shape(); hb.moveTo(-wid / 2, 0.3); hb.lineTo(wid / 2, 0.3); hb.lineTo(wid / 2, 1.05); hb.quadraticCurveTo(wid / 4, 1.12, 0.12, 1.32); hb.quadraticCurveTo(0, 1.4, -0.12, 1.32); hb.quadraticCurveTo(-wid / 4, 1.12, -wid / 2, 1.05); hb.lineTo(-wid / 2, 0.3);
    L.add(walnut, shapeGeo(hb, 0.05, -0.025, 0.01), T(hx, 0, 0).multiply(R(0, Math.PI / 2, 0)));
    L.add(gold, sphere(0.04, 12, 8), T(hx + 0.04, 1.33, 0));
    bx(L, walnut, 0.05, 0.4, wid, fx, 0.5, 0);
    bx(L, canopy, len + 0.06, 0.02, wid + 0.06, 0, H + 0.04, 0);
    for (const z of [-wid / 2 - 0.04, wid / 2 + 0.04]) for (let i = 0; i < 10; i++) bx(L, canopy, len / 10 + 0.01, 0.22, 0.015, hx + len * (i + 0.5) / 10, H - 0.07, z + (i % 2 ? 0.012 : -0.004) * Math.sign(z));
    for (const x of [hx - 0.04, fx + 0.04]) bx(L, canopy, 0.015, 0.22, wid + 0.1, x, H - 0.07, 0);
    for (const x of [hx, fx]) for (const z of [-wid / 2, wid / 2]) {
      const dx = x < 0 ? 0.13 : -0.13, dz = z < 0 ? 0.1 : -0.1;
      const c = [V(x + dx, H - 0.1, z + dz * 0.6), V(x + dx * 0.8, 1.6, z + dz * 0.3), V(x + dx * 0.35, 1.05, z + 0.02 * Math.sign(dz)), V(x + dx * 0.6, 0.5, z + dz * 0.3), V(x + dx * 0.9, 0.06, z + dz * 0.5)];
      L.add(curtain, sweep(c, { r: t => 0.03 + 0.13 * Math.pow(Math.abs(t - 0.5) * 2, 1.4), rs: 12, shape: a => 1 + 0.08 * Math.cos(7 * a) }));
      L.add(gold, torus(0.045, 0.01, 6, 16), mul(T(x + dx * 0.35, 1.05, z + 0.02 * Math.sign(dz)), R(Math.PI / 2, 0, 0)));
    }
    const top = 0.66;
    mattress(L, mattressM, len - 0.08, wid - 0.06, 0.2, 0, top);
    blanket(L, quilt, -0.4, fx - 0.04, wid - 0.06, top, 0.2);
    rbx(L, gold, len / 2 + 0.36, 0.02, wid + 0.0, 0.006, (-0.4 + fx - 0.04) / 2, top - 0.17, 0);
    for (const z of [-0.36, 0.36]) pillow(L, sheet, -0.78, z, top, 0.62, 0.16, 0.38);
  }

  // 4. Bunk Bed: two decks, a ladder at the foot end and a guard rail on top
  {
    const L = P('BunkBed', 'Bunk Bed', 'Two-deck bunk bed with a ladder at the foot end, a guard rail on top and two blankets', { extra: { sleeps: 2 } });
    const len = 2.0, wid = 0.95, H = 1.8, hx = -len / 2, fx = len / 2;
    for (const x of [hx, fx]) for (const z of [-wid / 2, wid / 2]) {
      bx(L, oak, 0.07, H, 0.07, x, H / 2, z);
      L.add(walnut, sphere(0.045, 12, 8), T(x, H + 0.02, z));
    }
    const decks = [0.42, 1.32], bl = [cloth('blanket_green', 0x3f7a46), cloth('blanket_orange', 0xd0752e)];
    decks.forEach((top, i) => {
      for (const z of [-wid / 2, wid / 2]) bx(L, walnut, len, 0.12, 0.045, 0, top - 0.15, z);
      for (const x of [hx, fx]) { bx(L, walnut, 0.045, 0.12, wid, x, top - 0.15, 0); bx(L, oak, 0.04, 0.22, wid, x, top + 0.18, 0); }
      mattress(L, mattressM, len - 0.08, wid - 0.06, 0.13, 0, top);
      blanket(L, bl[i], -0.4, fx - 0.04, wid - 0.06, top, 0.12);
      pillow(L, sheet, -0.72, 0, top, 0.62, 0.11, 0.3);
    });
    bx(L, oak, 1.3, 0.05, 0.04, -0.3, 1.62, wid / 2);
    bx(L, oak, 0.04, 0.3, 0.04, 0.35, 1.48, wid / 2);
    const lx = fx + 0.05;
    for (const z of [0.02, 0.42]) bx(L, walnut, 0.05, H - 0.1, 0.045, lx, (H - 0.1) / 2, z);
    for (let i = 0; i < 6; i++) L.add(oak, cyl(0.018, 0.018, 0.02, 0.42, 8), mul(T(lx, 0.2 + i * 0.27, 0), R(Math.PI / 2, 0, 0)));
  }

  // 5. Royal Bed: tall padded headboard with a crown, gold frame, velvet quilt and many pillows
  {
    const L = P('RoyalBed', 'Royal Bed', 'Wide bed with a tall buttoned velvet headboard under a gold crown, a gold frame, lion feet and a pile of pillows', { extra: { sleeps: 2 } });
    const len = 2.2, wid = 1.9, hx = -len / 2, fx = len / 2;
    const vel = cloth('velvet_purple', 0x5a2a7a), velD = cloth('velvet_dark', 0x3e1a56), quilt = cloth('quilt_purple', 0x6b3590);
    rbx(L, walnut, len, 0.28, wid, 0.03, 0, 0.26, 0);
    for (const z of [-wid / 2 - 0.005, wid / 2 + 0.005]) { bx(L, gold, len, 0.03, 0.01, 0, 0.38, z); bx(L, gold, len, 0.03, 0.01, 0, 0.15, z); }
    for (const x of [hx + 0.1, fx - 0.1]) for (const z of [-wid / 2 + 0.1, wid / 2 - 0.1]) {
      L.add(gold, sphere(0.07, 14, 10), mul(T(x, 0.06, z), S(1.2, 0.85, 1.2)));
      for (let k = -1; k <= 1; k++) L.add(gold, sphere(0.03, 8, 6), T(x + (x < 0 ? -0.07 : 0.07), 0.03, z + k * 0.04));
    }
    const hbs = new THREE.Shape(); hbs.moveTo(-wid / 2 - 0.05, 0); hbs.lineTo(wid / 2 + 0.05, 0); hbs.lineTo(wid / 2 + 0.05, 1.35); hbs.quadraticCurveTo(wid / 2 - 0.1, 1.55, 0.25, 1.58); hbs.quadraticCurveTo(0.05, 1.6, 0, 1.75); hbs.quadraticCurveTo(-0.05, 1.6, -0.25, 1.58); hbs.quadraticCurveTo(-wid / 2 + 0.1, 1.55, -wid / 2 - 0.05, 1.35); hbs.lineTo(-wid / 2 - 0.05, 0);
    L.add(gold, shapeGeo(hbs, 0.06, -0.03, 0.01), T(hx - 0.03, 0, 0).multiply(R(0, Math.PI / 2, 0)));
    rbx(L, vel, 0.08, 0.95, wid - 0.1, 0.04, hx + 0.03, 0.95, 0);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) L.add(gold, sphere(0.015, 8, 6), T(hx + 0.075, 0.62 + j * 0.3, -0.66 + i * 0.44 + (j % 2) * 0.0));
    L.add(gold, lathe([[0, 0], [0.12, 0], [0.13, 0.03], [0.1, 0.05], [0.1, 0.12], [0, 0.12]], 16), T(hx - 0.03, 1.72, 0));
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; L.add(gold, cyl(0.025, 0.002, 0.12, 0.25, 6), T(hx - 0.03 + 0.09 * Math.cos(a), 1.72, 0.09 * Math.sin(a))); L.add(M('gem_red', 0xd02a3a, { rough: 0.15, metal: 0.2 }), sphere(0.015, 8, 6), T(hx - 0.03 + 0.09 * Math.cos(a), 1.98, 0.09 * Math.sin(a))); }
    const fbs = new THREE.Shape(); fbs.moveTo(-wid / 2 - 0.05, 0); fbs.lineTo(wid / 2 + 0.05, 0); fbs.lineTo(wid / 2 + 0.05, 0.7); fbs.quadraticCurveTo(0, 0.82, -wid / 2 - 0.05, 0.7); fbs.lineTo(-wid / 2 - 0.05, 0);
    L.add(walnut, shapeGeo(fbs, 0.05, -0.025, 0.01), T(fx, 0, 0).multiply(R(0, Math.PI / 2, 0)));
    L.add(gold, torus(0.1, 0.012, 6, 24), T(fx + 0.04, 0.5, 0).multiply(R(0, Math.PI / 2, 0)));
    const top = 0.66;
    mattress(L, mattressM, len - 0.1, wid - 0.08, 0.26, 0.02, top);
    blanket(L, quilt, -0.45, fx - 0.07, wid - 0.08, top, 0.24);
    rbx(L, gold, 0.06, 0.02, wid - 0.02, 0.008, fx - 0.2, top + 0.025, 0);
    for (const z of [-0.45, 0.45]) pillow(L, sheet, -0.88, z, top, 0.8, 0.2, 0.42);
    for (const z of [-0.42, 0.42]) pillow(L, velD, -0.7, z, top, 0.5, 0.14, 0.28);
    L.add(gold, cyl(0.08, 0.08, -0.6, 0.6, 18), mul(T(-0.56, top + 0.07, 0), R(Math.PI / 2, 0, 0)));
  }

  // 6. Rope Hammock: a cloth hammock slung on ropes between the arms of a curved wooden stand
  {
    const L = P('RopeHammock', 'Rope Hammock', 'Striped cloth hammock on fanned ropes, slung from a curved wooden stand, with a small pillow', { extra: { sleeps: 1 } });
    const stripe = [cloth('hammock_red', 0xc8483a), cloth('hammock_cream', 0xeadcc0)], rope = M('rope', 0xc8a36a, { rough: 0.95 });
    const tips = [V(-1.55, 1.2, 0), V(1.55, 1.2, 0)];
    for (const s of [-1, 1]) L.add(oak, sweep([V(0, 0.06, 0), V(s * 0.9, 0.08, 0), V(s * 1.45, 0.3, 0), V(s * 1.6, 0.8, 0), V(s * 1.55, 1.2, 0)], { rx: () => 0.05, ry: () => 0.04, side: V(0, 0, 1), rs: 10 }));
    for (const x of [-0.8, 0.8]) bx(L, walnut, 0.1, 0.06, 0.9, x, 0.03, 0);
    for (const t of tips) L.add(brass, torus(0.035, 0.008, 6, 14), T(t.x, t.y - 0.02, 0).multiply(R(0, Math.PI / 2, 0)));
    const n = 8, ends = [-1.05, 1.05];
    for (let k = 0; k < n; k++) {
      const z0 = -0.42 + 0.84 * (k + 0.5) / n, zw = 0.84 / n;
      const pts = []; for (let i = 0; i <= 16; i++) { const x = ends[0] + (ends[1] - ends[0]) * i / 16, u = x / 1.05; const squeeze = 0.22 + 0.78 * Math.sqrt(Math.max(0, 1 - u * u)); pts.push(V(x, 0.62 + 0.3 * u * u - 0.04 * (1 - Math.pow(Math.abs(z0) / 0.45, 2)) * (1 - u * u), z0 * squeeze)); }
      L.add(stripe[k % 2], sweep(pts, { rx: t => zw * 0.52 * (0.22 + 0.78 * Math.sqrt(Math.max(0, 1 - Math.pow(2 * t - 1, 2)))), ry: () => 0.008, side: V(0, 0, 1), rs: 6, n: 32 }));
    }
    for (const s of [-1, 1]) {
      L.add(oak, cyl(0.014, 0.014, -0.11, 0.11, 8), mul(T(s * 1.07, 0.92, 0), R(Math.PI / 2, 0, 0)));
      for (let k = 0; k < 5; k++) { const z = -0.1 + k * 0.05; L.add(rope, sweep([V(s * 1.07, 0.92, z), V(s * 1.55, 1.18, 0)], { r: 0.006, rs: 5, n: 2 })); }
    }
    pillow(L, cloth('pillow_cream', 0xf1ece0), -0.72, 0, 0.76, 0.35, 0.1, 0.22);
  }

  // 7. Camp Cot: canvas stretched between poles on crossed legs, with a bedroll and a folded blanket
  {
    const L = P('CampCot', 'Camp Cot', 'Folding camp cot: canvas on two poles over crossed legs, with a rolled bedroll and a folded blanket', { extra: { sleeps: 1 } });
    const canvas = cloth('canvas_olive', 0x6f7448), roll = cloth('bedroll_brown', 0x7a5a3a), wool = cloth('wool_grey', 0x7d7f86), strap = M('strap', 0x4a2c18, { rough: 0.8 });
    const len = 1.95, wid = 0.72, top = 0.42;
    for (const z of [-wid / 2, wid / 2]) L.add(oak, cyl(0.025, 0.025, -len / 2, len / 2, 10), mul(T(0, top, z), R(0, 0, Math.PI / 2)));
    bx(L, canvas, len - 0.1, 0.012, wid, 0, top + 0.005, 0);
    for (const z of [-wid / 2, wid / 2]) bx(L, canvas, len - 0.1, 0.06, 0.012, 0, top - 0.01, z * 1.02);
    for (const x of [-0.85, 0, 0.85]) {
      for (const s of [-1, 1]) L.add(walnut, sweep([V(x, top, s * wid / 2), V(x, 0.0, -s * wid / 2)], { r: 0.018, rs: 8, n: 2 }));
      L.add(iron, cyl(0.02, 0.02, -0.03, 0.03, 10), mul(T(x, top / 2, 0), R(Math.PI / 2, 0, 0)));
      for (const z of [-wid / 2, wid / 2]) bx(L, walnut, 0.06, 0.025, 0.06, x, 0.012, z);
    }
    L.add(roll, cyl(0.13, 0.13, -0.33, 0.33, 18), mul(T(-0.72, top + 0.14, 0), R(Math.PI / 2, 0, 0)));
    L.add(sheet, cyl(0.13, 0.08, 0.33, 0.335, 18), mul(T(-0.72, top + 0.14, 0), R(Math.PI / 2, 0, 0)));
    for (const z of [-0.18, 0.18]) L.add(strap, torus(0.135, 0.012, 6, 20), T(-0.72, top + 0.14, z));
    rbx(L, wool, 0.5, 0.08, 0.6, 0.03, 0.6, top + 0.05, 0);
  }

  // 8. Rocking Cradle: a small spindled cradle on rockers, with a hood and a soft blanket
  {
    const L = P('RockingCradle', 'Rocking Cradle', 'Small spindled wooden cradle on two rockers, with a cloth hood, a pillow and a soft pink blanket', { extra: { sleeps: 1 } });
    const hood = cloth('hood_blue', 0x9cc4e0), pink = cloth('blanket_pink', 0xf0a8bc);
    const len = 0.95, wid = 0.5, hx = -len / 2, fx = len / 2;
    for (const x of [hx + 0.1, fx - 0.1]) {
      const rk = []; for (let i = 0; i <= 12; i++) { const u = (i / 12) * 2 - 1; rk.push(V(x, 0.05 + 0.1 * u * u, u * 0.36)); }
      L.add(walnut, sweep(rk, { rx: () => 0.04, ry: () => 0.018, side: V(0, 1, 0), rs: 8 }));
      bx(L, walnut, 0.04, 0.16, 0.06, x, 0.13, 0);
    }
    bx(L, oak, len, 0.03, wid, 0, 0.22, 0);
    const endS = (h) => extrude([[-wid / 2, 0], [wid / 2, 0], [wid / 2, h], [wid / 4, h + 0.06], [0, h + 0.08], [-wid / 4, h + 0.06], [-wid / 2, h]], 0.03, -0.015);
    L.add(oak, endS(0.55), T(hx, 0.2, 0).multiply(R(0, Math.PI / 2, 0)));
    L.add(oak, endS(0.35), T(fx, 0.2, 0).multiply(R(0, Math.PI / 2, 0)));
    for (const z of [-wid / 2, wid / 2]) {
      bx(L, walnut, len, 0.035, 0.035, 0, 0.53, z);
      for (let i = 1; i < 10; i++) L.add(oak, cyl(0.009, 0.009, 0.23, 0.52, 6), T(hx + len * i / 10, 0, z));
    }
    const hd = new THREE.CylinderGeometry(0.32, 0.32, wid + 0.02, 18, 1, true, 0, Math.PI / 2);
    L.add(M('hood_blue', 0x9cc4e0, { rough: 0.95, double: true }), hd, mul(T(hx, 0.5, 0), R(-Math.PI / 2, 0, 0)));
    L.add(walnut, torus(0.32, 0.012, 6, 16, Math.PI / 2), mul(T(hx, 0.5, wid / 2 + 0.01)));
    L.add(walnut, torus(0.32, 0.012, 6, 16, Math.PI / 2), mul(T(hx, 0.5, -wid / 2 - 0.01)));
    mattress(L, mattressM, len - 0.06, wid - 0.06, 0.1, 0, 0.34);
    blanket(L, pink, -0.12, fx - 0.04, wid - 0.06, 0.34, 0.08);
    pillow(L, sheet, -0.3, 0, 0.34, 0.32, 0.07, 0.16);
  }

  // 9. Sleigh Bed: head and foot boards that roll outward like a sleigh, with a green quilt
  {
    const L = P('SleighBed', 'Sleigh Bed', 'Double bed whose head and foot boards roll outward like a sleigh, with a green quilt', { extra: { sleeps: 2 } });
    const len = 2.1, wid = 1.5, quilt = cloth('quilt_green', 0x3f7a46);
    const board = (h, curl) => {   // profile in x (outward is -x), y; extruded across the bed's width
      const pts = [[0.05, 0.05], [0.05, h - 0.05]];
      for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 1.25; pts.push([0.05 - curl * (1 - Math.cos(a)) * 0.9 - 0.02 * i / 12, h - 0.05 + curl * Math.sin(a) * 0.7]); }
      pts.push([-curl * 1.6, h - 0.2]); pts.push([-0.05, h - 0.3]); pts.push([-0.05, 0.05]);
      return extrude(pts, wid, -wid / 2, 0.012);
    };
    L.add(walnut, board(1.1, 0.14), T(-len / 2, 0, 0));
    L.add(walnut, board(0.72, 0.1), T(len / 2, 0, 0).multiply(R(0, Math.PI, 0)));
    for (const [x, h, c] of [[-len / 2, 1.1, 0.14], [len / 2, 0.72, 0.1]]) {
      const sx = x < 0 ? -1 : 1;
      L.add(darkwood, cyl(c * 0.62, c * 0.62, -wid / 2 - 0.02, wid / 2 + 0.02, 16), mul(T(x - sx * (0.05 - 0.9 * c), h - 0.05 + 0.1 * c, 0), R(Math.PI / 2, 0, 0)));
      for (const z of [-wid / 2 - 0.025, wid / 2 + 0.025]) bx(L, darkwood, 0.14, 0.08, 0.02, x, 0.12, z);
    }
    for (const z of [-wid / 2, wid / 2]) {
      const rail = new THREE.Shape(); rail.moveTo(-len / 2, 0.15); rail.lineTo(len / 2, 0.15); rail.lineTo(len / 2, 0.45); rail.quadraticCurveTo(0, 0.35, -len / 2, 0.45); rail.lineTo(-len / 2, 0.15);
      L.add(walnut, shapeGeo(rail, 0.04, z - 0.02));
    }
    const top = 0.6;
    mattress(L, mattressM, len - 0.12, wid - 0.06, 0.2, 0, top);
    blanket(L, quilt, -0.4, len / 2 - 0.07, wid - 0.06, top, 0.2);
    for (const z of [-0.34, 0.34]) pillow(L, sheet, -0.78, z, top, 0.6, 0.15, 0.36);
  }

  // 10. Low Futon: a thick futon on a low slatted platform, with a folded duvet and a roll pillow
  {
    const L = P('LowFuton', 'Low Futon', 'Thick futon on a low slatted wooden platform, with a folded indigo duvet and a roll pillow', { extra: { sleeps: 2 } });
    const indigo = cloth('duvet_indigo', 0x2c3e74), stripe = cloth('duvet_white', 0xe8e4da), buck = cloth('pillow_beige', 0xcdb88e);
    const len = 2.1, wid = 1.5;
    for (const z of [-wid / 2 + 0.05, wid / 2 - 0.05]) bx(L, oak, len, 0.14, 0.06, 0, 0.07, z);
    for (const x of [-len / 2 + 0.05, 0, len / 2 - 0.05]) bx(L, oak, 0.06, 0.14, wid, x, 0.07, 0);
    for (let i = 0; i < 11; i++) bx(L, oak, 0.12, 0.025, wid + 0.1, -len / 2 + 0.1 + i * 0.19, 0.152, 0);
    const top = 0.32;
    rbx(L, sheet, len - 0.1, top - 0.165, wid - 0.1, 0.06, 0, (top + 0.165) / 2, 0);
    rbx(L, indigo, 0.62, 0.1, wid - 0.16, 0.04, 0.6, top + 0.045, 0);
    for (const k of [-0.2, 0, 0.2]) rbx(L, stripe, 0.03, 0.102, wid - 0.15, 0.01, 0.6 + k, top + 0.045, 0);
    L.add(buck, cyl(0.08, 0.08, -0.3, 0.3, 16), mul(T(-0.82, top + 0.07, 0), R(Math.PI / 2, 0, 0)));
    for (const s of [-1, 1]) L.add(indigo, cyl(0.081, 0.081, 0, 0.02, 16), mul(T(-0.82, top + 0.07, s * 0.29), R(Math.PI / 2, 0, 0)));
  }
  // ---------------------------------------------------------------- interactions (animation clips)
  // The bedding of each bed gets a morph target "Pressed": a body-shaped dent along the sleeper's side,
  // deepest in the pillow and the middle. LieDown / GetUp blend it in and out; Pressed holds it.
  const get = id => out.find(p => p.id === id);
  const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function press(L, o, g = 'bedding', parent = null, suffix = '') {
    L.take(g, V(0, 0, 0), (c, b, m) => o.mats.includes(m) && c.y > o.top - o.th - 0.04 && c.y < o.top + 0.35 && (!o.test || o.test(c, b, m)), parent);
    L.morph(g, (x, y, z) => {
      const gx = sm(o.x0, o.x0 + 0.18, x) * (1 - sm(o.x1 - 0.25, o.x1, x));
      const gz = Math.exp(-((z - o.zc) ** 2) / (2 * 0.21 ** 2));
      const wy = sm(o.top - o.th * 0.7, o.top + 0.02, y);
      const head = 1 + 0.6 * Math.exp(-((x - o.x0 - 0.15) ** 2) / (2 * 0.12 ** 2));   // the head sinks into the pillow
      return [0, -o.depth * 1.35 * gx * gz * wy * head, 0];
    });
    L.clip('LieDown' + suffix, [mor(g, [[0, 0], [0.6, 1]])]);
    L.clip('GetUp' + suffix, [mor(g, [[0, 1], [0.6, 0]])]);
    L.clip('Pressed' + suffix, [mor(g, [[0, 1], [0.1, 1]], false)]);
  }
  const bedding = ['mattress', 'linen'];
  press(get('StrawPallet'), { top: 0.2, th: 0.12, mats: ['burlap', 'wool_grey'], x0: -0.85, x1: 0.8, zc: 0, depth: 0.06 });
  press(get('FarmhouseBed'), { top: 0.55, th: 0.16, mats: [...bedding, 'quilt_blue', 'quilt_cream', 'quilt_red'], x0: -0.85, x1: 0.88, zc: 0, depth: 0.07 });
  press(get('FourPosterBed'), { top: 0.66, th: 0.2, mats: [...bedding, 'quilt_red', 'gold'], test: c => Math.abs(c.x) < 1.04, x0: -0.97, x1: 1.0, zc: 0.36, depth: 0.08 });
  { const L = get('BunkBed'), mats = [...bedding, 'blanket_green', 'blanket_orange'];
    press(L, { top: 0.42, th: 0.13, mats, test: c => c.y < 0.9, x0: -0.92, x1: 0.95, zc: 0, depth: 0.07 }, 'bedding_low', null, 'Bottom');
    press(L, { top: 1.32, th: 0.13, mats, test: c => c.y > 0.9, x0: -0.92, x1: 0.95, zc: 0, depth: 0.07 }, 'bedding_top', null, 'Top'); }
  press(get('RoyalBed'), { top: 0.66, th: 0.26, mats: [...bedding, 'quilt_purple', 'velvet_dark', 'gold'], test: c => Math.abs(c.x) < 1.0 && c.y > 0.45, x0: -1.05, x1: 1.0, zc: 0.42, depth: 0.09 });
  { // hammock: swings on its stand (loop), and sags deeper when someone lies in it
    const L = get('RopeHammock');
    L.take('hammock', V(0, 1.18, 0), (c, b, m) => ['hammock_red', 'hammock_cream', 'rope', 'pillow_cream'].includes(m) || (m === 'oak' && b.max.x - b.min.x < 0.1 && Math.abs(c.x) > 1));
    L.morph('hammock', (x, y, z) => { const u = Math.min(1, Math.abs(x) / 1.05); return [0, -0.11 * (1 - u * u) * (y < 0.95 ? 1 : 0), 0]; });
    L.clip('Swing', [rot('hammock', loopKeys(2.4, 16, u => [0.1 * Math.sin(TAU * u), 0, 0]), false)], { loop: true });
    L.clip('LieDown', [mor('hammock', [[0, 0], [0.6, 1]])]); L.clip('GetUp', [mor('hammock', [[0, 1], [0.6, 0]])]); L.clip('Pressed', [mor('hammock', [[0, 1], [0.1, 1]], false)]);
  }
  press(get('CampCot'), { top: 0.42, th: 0.06, mats: ['canvas_olive', 'bedroll_brown', 'linen', 'wool_grey', 'strap'], x0: -0.9, x1: 0.9, zc: 0, depth: 0.06 });
  { // cradle: rocks side to side on its rockers (loop); the baby's bedding presses down a little
    const L = get('RockingCradle');
    L.take('body', V(0, 0, 0), () => true);
    press(L, { top: 0.34, th: 0.1, mats: [...bedding, 'blanket_pink'], x0: -0.42, x1: 0.42, zc: 0, depth: 0.03 }, 'bedding', 'body');
    L.clip('Rock', [rot('body', loopKeys(2, 16, u => [0.12 * Math.sin(TAU * u), 0, 0]), false)], { loop: true });
  }
  press(get('SleighBed'), { top: 0.6, th: 0.2, mats: [...bedding, 'quilt_green'], x0: -0.95, x1: 0.95, zc: 0.34, depth: 0.08 });
  press(get('LowFuton'), { top: 0.32, th: 0.155, mats: ['linen', 'duvet_indigo', 'duvet_white', 'pillow_beige'], x0: -0.95, x1: 0.9, zc: 0, depth: 0.07 });
  return out;
}
