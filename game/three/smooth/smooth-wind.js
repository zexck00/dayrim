// smooth-wind.js: the wind that Falcon EX throws. Every effect is drawn from flat ribbons, lives for a moment and cleans up after itself.
export function smoothWind(THREE) {
const { sin, cos, PI, min, max } = Math, TAU = PI * 2, V3 = THREE.Vector3, col = c => new THREE.Color(gold.on ? GOLD[c] ?? c : c), ease = x => { x = min(1, max(0, x)); return x * x * (3 - 2 * x); }, out = x => 1 - (1 - min(1, x)) ** 3;
// in berserk his wind is gold: every blue has a gold one in its place
const gold = { on: false }; const GOLD = { '#dffcff': '#fff8dc', '#8df1ff': '#ffdf6b', '#5aa8ff': '#ffab2e', '#2f7dff': '#ff9a1c', '#d6ecff': '#fff1bd', '#1cafff': '#ffb52e' };
const PALE = '#dffcff', CYAN = '#8df1ff', BLUE = '#5aa8ff', GREEN = '#86ffb4', RED = '#ff9584';
const mat = (o = {}) => new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false, ...o });

// a band along at(t), reaching side(t) both ways; edge colour outside, core colour inside, thin and clear at both ends
function band(at, side, width, { n = 28, core = PALE, edge = CYAN, alpha = t => sin(PI * t) ** .6 } = {}) {
  const P = [], C = [], I = [], a = col(edge), b = col(core);
  for (let i = 0; i <= n; i++) { const t = i / n, p = at(t), s = side(t), w = width(t), k = alpha(t); for (const [q, c, m] of [[-1, a, .75], [-.45, b, 1], [.45, b, 1], [1, a, .75]]) { P.push(p.x + s.x * w * q, p.y + s.y * w * q, p.z + s.z * w * q); C.push(c.r, c.g, c.b, k * m); } if (i) for (let j = 0; j < 3; j++) { const o = (i - 1) * 4 + j; I.push(o, o + 4, o + 5, o, o + 5, o + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 4)); g.setIndex(I); return g;
}
const arc = (r, from, span, w, o) => band(t => new V3(cos(from + span * t) * r, sin(from + span * t) * r, 0), t => new V3(cos(from + span * t), sin(from + span * t), 0), t => w * sin(PI * t) ** .7, o);
const flatArc = (r, from, span, w, o) => band(t => new V3(sin(from + span * t) * r, 0, cos(from + span * t) * r), t => new V3(sin(from + span * t), 0, cos(from + span * t)), t => w * sin(PI * t) ** .8, o);
const line = (len, w, o) => band(t => new V3(0, 0, (t - .5) * len), () => new V3(0, 1, 0), t => w * sin(PI * t), { n: 8, ...o });
const helix = (r0, r1, h, turns, w, start, o) => band(t => { const a = start + t * turns * TAU, r = r0 + (r1 - r0) * t; return new V3(cos(a) * r, t * h, sin(a) * r); }, t => { const a = start + t * turns * TAU; return new V3(cos(a) * .25, 1, sin(a) * .25); }, t => w * (.5 + .5 * t), { n: Math.round(26 * turns), alpha: t => min(1, t * 8, (1 - t) * 5), ...o });
function plume(len, edge) { // one feather, pointing forward
  const n = 14, P = [], C = [], I = [], a = col(edge), b = col('#d6ecff');
  for (let i = 0; i <= n; i++) { const t = i / n, z = (t - .5) * len, w = len * .17 * sin(PI * min(1, t * .92 + .06)) ** .8 * (i % 2 && t < .7 ? .82 : 1); for (const q of [-1, 0, 1]) { const c = q ? a : b; P.push(q * w, abs(q) * w * .25, z - abs(q) * len * .06); C.push(c.r, c.g, c.b, q ? .9 : 1); } if (i) for (const j of [0, 1]) { const o = (i - 1) * 3 + j; I.push(o, o + 3, o + 4, o, o + 4, o + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 4)); g.setIndex(I); return g;
}
const circle = (r, w, c) => band(t => new V3(sin(t * TAU) * r, 0, cos(t * TAU) * r), t => new V3(sin(t * TAU), 0, cos(t * TAU)), () => w, { n: 36, core: c, edge: c, alpha: () => 1 }), abs = Math.abs;

class Wind {
  constructor(scene) { this.root = new THREE.Group(); scene.add(this.root); this.live = []; }
  // parts = geometries that share one fading material; step(u, group, seconds) moves them
  add(life, parts, step, { at = [0, 0, 0], turn = 0, fade = u => 1 - ease((u - .55) / .45), order = 3, ...o } = {}) {
    const g = new THREE.Group(), m = mat(o); g.position.set(...at); g.rotation.y = turn; g.renderOrder = order; for (const p of parts) { const q = new THREE.Mesh(p, m); q.renderOrder = order; q.frustumCulled = false; g.add(q); } this.root.add(g); const e = { g, m, life, step, fade, age: 0 }; this.live.push(e); step(0, g, 0); return e;
  }
  update(dt) { this.live = this.live.filter(e => { e.age += dt; const u = e.age / e.life; if (u >= 1) { this.drop(e); return false; } e.m.opacity = e.fade(u); e.step(u, e.g, e.age); return true; }); }
  drop(e) { this.root.remove(e.g); e.g.traverse(o => o.geometry?.dispose()); e.m.dispose(); }
  clear() { this.live.forEach(e => this.drop(e)); this.live = []; }

  gust(at, turn = 0, reach = 2.3) { // the punch that shoots
    const parts = [0, 1, 2].map(i => arc(.2 + .05 * i, i * 2.1, 3.6, .055)), lines = [0, 1, 2, 3, 4].map(() => line(.55, .016)), dir = new V3(sin(turn), 0, cos(turn));
    return this.add(.42, [...parts, ...lines], (u, g) => { const d = reach * out(u); g.position.set(at[0] + dir.x * d, at[1], at[2] + dir.z * d); g.children.forEach((c, i) => { if (i < 3) { c.position.z = -.16 * i; c.rotation.z = u * 7 + i; c.scale.setScalar(.7 + 1.1 * u); } else { const a = i * 1.26; c.position.set(cos(a) * .26, sin(a) * .26, -.35 - .3 * u); c.scale.z = 1 + u; } }); }, { at, turn });
  }
  feather(at, turn, spin = 1) {
    const dir = new V3(sin(turn), 0, cos(turn));
    return this.add(.55, [plume(.72, '#2f7dff'), line(.9, .02, { edge: BLUE }), arc(.13, 0, 4.4, .03, { edge: BLUE })], (u, g) => { const d = 3 * u; g.position.set(at[0] + dir.x * d, at[1] + .05 * sin(u * 9), at[2] + dir.z * d); g.children[0].rotation.z = spin * (.5 + u * 5); g.children[1].position.z = -.7; g.children[2].position.z = -.32; g.children[2].rotation.z = u * 14 * spin; }, { at, turn });
  }
  blade(at) { // flat, wide, cuts a whole line
    return this.add(.6, [flatArc(.95, -1.25, 2.5, .13, { n: 40, edge: GREEN }), flatArc(.74, -1.05, 2.1, .05, { n: 32, edge: GREEN }), flatArc(.58, -.8, 1.6, .03, { n: 24, edge: GREEN })], (u, g) => { g.position.set(at[0], at[1], at[2] - .75 + 3 * out(u * .9)); const s = .55 + .75 * out(u * 1.6); g.scale.set(s, 1, s); g.rotation.set(.38, 0, .05 * sin(u * 8)); }, { at });
  }
  tornado(at) {
    const h = 1.25, parts = [0, 1, 2].map(i => helix(.08, .46, h, 2.3, .075, i * TAU / 3, { edge: '#ff6a58', core: '#ffe3dc' })), foot = circle(.22, .05, '#ffb3a6');
    return this.add(1.25, [...parts, foot], (u, g, s) => { g.position.set(at[0] + .12 * sin(s * 7), 0, at[2] + 2.5 * u); const k = out(u * 5); g.scale.set(k * (1 + .25 * u), k, k * (1 + .25 * u)); g.children.forEach((c, i) => { c.rotation.y = -s * (i < 3 ? 13 : 9); }); g.children[3].position.y = .02; g.children[3].scale.setScalar(1 + .4 * sin(s * 20) ** 2); }, { at, fade: u => 1 - ease((u - .75) / .25) });
  }
  ring(at, to = 1, edge = CYAN, life = .5, delay = 0) { // spreads over the ground
    const parts = [0, 1, 2].map(i => flatArc(1, i * TAU / 3, 2.3, .09, { n: 30, edge }));
    return this.add(life + delay, parts, (u, g, s) => { const k = max(0, (s - delay) / life), r = .12 + (to - .12) * out(k); g.visible = k > 0; g.scale.set(r, 1, r); g.position.set(at[0], .025 + at[1], at[2]); g.rotation.y = s * 2; }, { at, fade: () => 1 });
  }
  wall(at, to = 1.7) { // the last dive: a ring of wind, standing up
    const n = 9, parts = Array.from({ length: n }, () => band(t => new V3((t - .5) * .95, .3 * sin(t * PI) ** .8, 0), () => new V3(0, 1, .2), t => .1 * sin(PI * t) ** .8, { n: 16 }));
    return this.add(.8, parts, (u, g, s) => { const r = .25 + (to - .25) * out(u); g.position.set(...at); g.children.forEach((c, i) => { const a = i / n * TAU + s * 2.4; c.position.set(sin(a) * r, .02, cos(a) * r); c.rotation.y = a; c.scale.set(.5 + r * .75, .6 + 1.2 * sin(PI * min(1, u * 1.2)), 1); }); }, { at });
  }
  chips(at, n = 14, speed = 1) { // bits of the floor
    const g = new THREE.BoxGeometry(.05, .05, .05), c = [col('#c9485c'), col('#ffb04d'), col('#8a2032')], k = [];
    for (let i = 0; i < n; i++) { const b = g.clone(), q = c[i % 3], a = new Float32Array(b.attributes.position.count * 4); for (let j = 0; j < a.length; j += 4) a.set([q.r, q.g, q.b, 1], j); b.setAttribute('color', new THREE.BufferAttribute(a, 4)); k.push(b); } g.dispose();
    const way = k.map((_, i) => { const a = i * 2.4, r = .8 + (i * 37 % 10) / 9; return [sin(a) * r * speed, 1.6 + (i * 53 % 10) / 7, cos(a) * r * speed]; });
    return this.add(.7, k, (u, q, s) => { q.children.forEach((m, i) => { const [x, y, z] = way[i]; m.position.set(x * s, max(.02, y * s - 5.2 * s * s), z * s); m.rotation.set(s * 9 + i, s * 7, 0); m.scale.setScalar(1.2 - u * .6); }); }, { at, depthWrite: true });
  }
  fall(from, to) { // the lines left behind by a dive
    const A = new V3(...from), B = new V3(...to), d = B.clone().sub(A), len = d.length(), parts = Array.from({ length: 7 }, () => line(len, .022));
    return this.add(.36, parts, (u, g) => { g.position.copy(A).lerp(B, .5 + .25 * u); g.lookAt(B.x, B.y, B.z); g.children.forEach((c, i) => { const a = i * TAU / 7; c.position.set(cos(a) * .3, sin(a) * .3, (i % 3) * .12); c.rotation.z = a; c.scale.z = 1 - .7 * u; }); }, { at: from });
  }
  rush(at, len = .7) { return this.add(.3, [line(len, .014)], (u, g) => { g.position.set(at[0], at[1], at[2] - 2.6 * u); }, { at, fade: u => .8 * sin(PI * u) }); } // a line of wind that passes him by
  gather(at, edge) { const parts = [0, 1, 2].map(i => arc(.4, i * 2.1, 1.7, .035, { n: 14, edge })); return this.add(.42, parts, (u, g) => { g.position.set(...at); g.scale.setScalar(1.25 - out(u)); g.rotation.set(.5, u * 2, u * 5); }, { at, fade: u => sin(PI * u) }); }
  storm(at, life = 1.1) {
    const parts = [0, 1, 2, 3].map(i => helix(.75, 1.25, 2.5, 1.7, .11, i * TAU / 4, { edge: i % 2 ? CYAN : BLUE })), f = Array.from({ length: 12 }, () => plume(.42, '#2f7dff'));
    return this.add(life, [...parts, ...f], (u, g, s) => { const k = out(u * 4); g.position.set(...at); g.scale.set(k, .4 + .6 * k, k); g.children.forEach((c, i) => { if (i < 4) c.rotation.y = -s * 9; else { const a = i * TAU / 12 - s * 7.5, r = .95 + .35 * (i % 3) / 2; c.position.set(cos(a) * r, .3 + (i * 7 % 12) / 5.6 + s * .35, sin(a) * r); c.rotation.set(-.3, -a + PI, .5); } }); }, { at, fade: u => 1 - ease((u - .7) / .3) });
  }
  bigStorm(life, size, h = 3) { // the storm at full power: size(seconds) says how wide it stands
    const parts = [0, 1, 2, 3, 4].map(i => helix(.8, 1.5, h, 1.5, .1, i * TAU / 5, { edge: i % 2 ? CYAN : BLUE, n: 34 })), f = Array.from({ length: 16 }, () => plume(.46, '#2f7dff'));
    return this.add(life, [...parts, ...f], (u, g, s) => { const k = max(.001, size(s)); g.scale.set(k, .55 + .45 * min(1, k), k); g.children.forEach((c, i) => { if (i < 5) c.rotation.y = -s * (6 + 1.5 * k); else { const a = i * TAU / 16 - s * 6.5, r = 1.15 + .5 * (i % 3) / 2; c.position.set(cos(a) * r, .15 + (i * 7 % 16) / 16 * h + .12 * sin(s * 3 + i), sin(a) * r); c.rotation.set(-.3, -a + PI, .5); } }); }, { fade: u => .8 * min(1, u * 12) * (1 - ease((u - .86) / .14)) });
  }
  star(at, camera, size = .3, edge = '#ffd45e', behind = false) { // behind: what stands before it hides it
    const P = [0, 0, 0], C = [1, 1, 1, 1], I = [], c = col(edge); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, r = i % 2 ? .32 : i % 4 ? .75 : 1; P.push(cos(a) * r, sin(a) * r, 0); C.push(c.r, c.g, c.b, 1); I.push(0, i + 1, (i + 1) % 16 + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 4)); g.setIndex(I);
    return this.add(.2, [g], (u, q) => { q.position.set(...at); q.quaternion.copy(camera.quaternion); q.scale.setScalar(size * (.5 + .8 * out(u * 2))); }, { at, order: behind ? 1 : 5, depthTest: behind });
  }
  hearts(at) { // for the kisses
    const P = [0, 0, 0], C = [1, .86, .9, 1], I = [], c = col('#ff5d86'), n = 24; for (let i = 0; i < n; i++) { const t = i / n * TAU, x = 16 * sin(t) ** 3, y = 13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t); P.push(x / 17, y / 17, 0); C.push(c.r, c.g, c.b, 1); I.push(0, i + 1, (i + 1) % n + 1); }
    const make = () => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 4)); g.setIndex(I); return g; };
    return this.add(1.3, [make(), make(), make()], (u, g, s) => { g.position.set(...at); g.children.forEach((h, i) => { const k = max(0, s - i * .16); h.position.set((i - 1) * .1 + .05 * sin(k * 6 + i), .1 + .5 * k, .05 * i); h.scale.setScalar(k ? .075 * min(1, k * 6) : 0); }); }, { at, order: 5 });
  }
  mark(at, life) { return this.add(life, [circle(.24, .016, '#ffdf87'), circle(.1, .03, '#ffdf87')], (u, g, s) => { g.position.set(at[0], .02, at[2]); g.scale.setScalar(1 + .08 * sin(s * 10)); }, { at, fade: u => min(1, u * 8, (1 - u) * 12) }); } // a chosen place
}
return { Wind, BLUE, GREEN, RED, gold };
}
