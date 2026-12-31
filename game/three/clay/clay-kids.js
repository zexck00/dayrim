// clay-kids.js: plays the clay boy, girl and bicycle. It holds every picture until the next one, joins their moves, and keeps the three in step.
//
//   import * as THREE from 'three';  import { ClayKids } from './clay-kids.js';
//   const kids = new ClayKids(THREE, { boy, girl, bike }, moves);   // three files from GLTFLoader (the bicycle with wings), moves = moves.json
//   scene.add(kids.root);                       // 1 unit = 1 metre, they face +z
//   kids.boy.play('Wave');                      // one of them alone
//   kids.scene('HighFive');                     // both together: she is put where she has to stand, and both start at the same moment
//   kids.scene('Ride');                         // all three. kids.scene('GetOn') first, if they should climb on
//   kids.scene('WingsGrow');                    // wings on: goes on to Fly by itself. 'Land' and 'WingsGone' are the way back
//   if (kids.update(dt)) kids.travel(kids.stride(2));   // once a frame. When there is a new picture they move on, at 2 metres a second
//
// Stop motion holds still between pictures, so they should too: move them only when update() says true, and by stride(speed).
// A game can let its own idea of where they are run on smoothly, for walls and turns, and show the figures at the last picture.
export class ClayFigure {
  constructor(THREE, gltf, info, { boil = true, name = '' } = {}) {
    const T = this.T = THREE; this.name = name; this.moves = info.moves; this.boil = boil; this.model = gltf.scene; this.root = new T.Group(); this.root.add(this.model); this.clips = Object.fromEntries(gltf.animations.map(a => [a.name, a])); this.mixer = new T.AnimationMixer(this.model); this.meshes = []; this.grey = { value: 0 };
    this.model.traverse(o => { if (!o.isSkinnedMesh) return; o.frustumCulled = false; this.meshes.push(o); if (o.material.name === 'glass') this.#glass(o); else this.#paint(o); });
    this.joints = []; this.model.traverse(o => { if (o.isBone) this.joints.push(o); }); this.was = this.joints.map(() => ({ p: new T.Vector3(), q: new T.Quaternion(), s: new T.Vector3() }));
    this.rate = 1; this.queue = []; this.now = null; this.over = null; this.lift = 0; this.gone = 0; this.onSound = this.onBed = this.onMove = this.onPicture = null; this.play('Idle', { between: 0 });
  }
  get move() { return this.moves[this.now]; }
  /** Starts a move at once. between = in how many pictures he gets there from what he is doing (hand-made in-betweens, never a blur). then = what follows, instead of what moves.json says. */
  play(name, { between, then, hold = false, quiet = false } = {}) {
    const m = this.moves[name], old = this.move; if (!m) throw new Error(`${this.name} has no move called ${name}`); const done = old && !old.loop && this.last, meets = done && (old.to === name || m.from === old.to), jump = m.begins_at ?? null, k = between ?? (!old || meets || jump ? 0 : m.pictures_a_second > 12 ? 3 : 2);
    if (k) this.joints.forEach((b, i) => { const w = this.was[i]; w.p.copy(b.position); w.q.copy(b.quaternion); w.s.copy(b.scale); });
    if (done && old.ends_at) this.#shift(old.ends_at, 1); if (jump) this.#shift(jump, -1); // getting on and off: the figure's own middle moves to the bicycle and back
    this.action?.stop(); this.action = this.mixer.clipAction(this.clips[name]).reset().play(); this.now = name; this.clock = 0; this.picture = 0; this.k = k; this.last = false; this.after = then; this.hold = hold; this.quiet = quiet; this.onMove?.(name, m, this); this.#show(true); return this;
  }
  /** Goes to a move by way of the ones that join it: from standing to Sit, he sits down first; from the ball, he makes himself first. */
  go(name) { const goal = this.moves[name], via = [], seen = new Set(); let at = this.move.loop ? this.now : this.move.to ?? 'Idle'; const start = goal.loop ? name : goal.from ?? 'Idle'; const same = (a, b) => a === b || this.#state(a) === this.#state(b); if (!same(at, start)) { const from = [[at, []]]; while (from.length) { const [x, line] = from.shift(); if (same(x, start)) { via.push(...line); break; } for (const [n, m] of Object.entries(this.moves)) if (!m.loop && m.to !== m.from && m.from && same(m.from, x) && !seen.has(n)) { seen.add(n); from.push([m.to, [...line, n]]); } } } this.queue = [...via, name]; if (this.move.loop || this.last) this.play(this.queue.shift()); return this; }
  #state(n) { const m = this.moves[n]; return /^(Ride|Turn|Reverse|LegsOut)/.test(n) ? 'ride' : n === 'Sit' ? 'sit' : m?.holds || /^MakeH/.test(n) ? 'ball' : m && !m.loop ? n : 'stand'; }
  /** A clip on top: the wings of the bicycle, or its bell. null takes it off. */
  top(name) { if (name === this.over?.name) return this; this.over?.action.stop(); this.over = name ? { name, m: this.moves[name], action: this.mixer.clipAction(this.clips[name]).reset().play(), clock: 0, picture: 0 } : null; this.#show(false); return this; }
  #shift([x, z], s) { const v = new this.T.Vector3(x * s, 0, z * s).applyQuaternion(this.root.quaternion).multiply(this.root.scale); this.root.position.add(v); }
  /** Call once a frame. Returns true when there is a new picture. */
  update(dt) {
    dt = Math.min(dt, .25) * this.rate; this.clock += dt; let news = false; this.gone = 0; const o = this.over; if (o) { o.clock += dt; let p = Math.floor(o.clock * o.m.pictures_a_second + 1e-6); p = o.m.loop ? p % o.m.pictures : Math.min(p, o.m.pictures - 1); if (p !== o.picture) { o.picture = p; news = true; if (!this.quiet) this.#hear(o.m, p); } }
    for (let i = 0; i < 40; i++) { const m = this.move, f = m.pictures_a_second, p = Math.floor(this.clock * f + 1e-6); if (p === this.picture) break; news = true; this.gone += 1 / f / this.rate;
      if (this.picture + 1 < m.pictures) { this.picture++; this.last = this.picture === m.pictures - 1; if (m.loop && this.queue.length) { this.#pass(); break; } this.#show(true); continue; }
      this.last = true; const rest = this.clock - m.pictures / f; if (this.queue.length) { this.#pass(rest); continue; } if (m.loop) { this.picture = 0; this.k = 0; this.clock = rest; this.#show(true); continue; } if (this.hold || m.holds && !this.after) { this.clock = this.picture / f; this.gone = 0; news = false; break; } this.play(this.after ?? m.to ?? 'Idle'); this.clock = rest; }
    if (news && o) this.#show(false); return news; }
  #pass(rest = 0) { this.play(this.queue.shift()); this.clock = rest; }
  /** One picture on, by hand. */
  step() { return this.update((this.picture + 1) / this.move.pictures_a_second / this.rate - this.clock / this.rate + 1e-4); }
  /** Metres to move on by, now that update() has said true. At the move's own speed planted feet stay where they are. */
  stride(speed) { return speed * this.gone; }
  #hear(m, i) { for (const s of m.sounds) if (Math.floor(s.t * m.pictures_a_second + 1e-6) === i && !(s.once && this.heard === this.now)) this.onSound?.(s, this); if (m.sounds.some(s => s.once)) this.heard = this.now; }
  #show(fresh) {
    const m = this.move, i = this.picture; this.action.time = (i + .5) / m.pictures_a_second; if (this.over) this.over.action.time = (this.over.picture + .5) / this.over.m.pictures_a_second; this.mixer.update(0);
    if (this.k && i < this.k) { const e = (i + 1) / (this.k + 1); this.joints.forEach((b, j) => { const a = this.was[j]; if (b.scale.x < .01 || a.s.x < .01) return; const q = b.quaternion.clone(), p = b.position.clone(), s = b.scale.clone(); b.quaternion.copy(a.q).slerp(q, e); b.position.lerpVectors(a.p, p, e); b.scale.lerpVectors(a.s, s, e); }); }
    this.lift = m.lift ? m.lift[i] : 0; this.model.position.y = this.lift;
    if (fresh) { if (this.boil) for (const o of this.meshes) for (const t of [o.material.normalMap, o.material.roughnessMap]) t?.offset.set(Math.random(), Math.random()); if (!this.quiet) { this.#hear(m, i); if (i === 0) this.onBed?.(m.bed ?? null, this); } this.onPicture?.(i, m, this); } }
  #paint(o) { const m = o.material = o.material.clone(), g = this.grey; for (const k of ['normalMap', 'roughnessMap', 'metalnessMap']) if (m[k]) m[k] = m[k].clone(); m.vertexColors = true; m.transparent = false; m.onBeforeCompile = s => { s.uniforms.grey = g; s.fragmentShader = 'uniform float grey;\n' + s.fragmentShader.replace('#include <color_fragment>', 'diffuseColor.rgb *= mix(vColor.rgb, vec3(.47, .44, .38) * vColor.a, grey);'); }; m.customProgramCacheKey = () => 'clay-kids'; }
  #glass(o) { const T = this.T, m = o.material = o.material.clone(); m.transparent = true; m.depthWrite = false; m.side = T.FrontSide; o.castShadow = false; o.renderOrder = 5; this.dome = o; m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float rim = 1. - abs(dot(normal, normalize(vViewPosition))); diffuseColor.a = .05 + .5 * rim * rim * rim;\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'clay-kids-glass'; } // clear in the middle, more to see at the rim
}
export class ClayKids {
  constructor(THREE, files, info, options = {}) {
    this.T = THREE; this.info = info; this.root = new THREE.Group(); this.all = []; for (const w of ['boy', 'girl', 'bike']) if (files[w]) { const f = this[w] = new ClayFigure(THREE, files[w], info.figures[w], { ...options, name: w }); this.all.push(f); this.root.add(f.root); }
    this.scenes = Object.fromEntries(['together', 'riding', 'flying'].flatMap(g => Object.entries(info.scenes[g]).map(([k, s]) => [k, { ...s, kind: g }]))); this.doing = null; this.height = 0; this.wings = false; this.fly_height = .55; this.onScene = null;
  }
  get wings() { return this.winged; } set wings(on) { this.winged = on; const w = this.bike?.meshes.find(o => o.name === 'Wings'); if (w) w.visible = on; if (this.bike && !on && this.bike.over?.m.wings) this.bike.top(null); else if (on && !this.bike.over) this.bike.top('WingsFolded'); }
  /** All that take part start at the same moment, at the place where the first of them is (he, or the bicycle). */
  scene(name, { between } = {}) {
    const s = this.scenes[name]; if (!s) throw new Error('no scene called ' + name); const was = this.doing, rides = s.kind !== 'together', lead = s.bike ? this.bike : this.boy; this.doing = { name, s, clock: 0 };
    if (s.kind === 'flying') { this.winged = false; this.wings = true; } else if (rides && this.bike.over) this.bike.top(this.winged && !s.on_top ? 'WingsFolded' : null); if (s.on_top) this.bike.top(s.on_top); this.air = { from: this.height, to: s.air ? this.fly_height : 0, d: s.comes_down ? s.seconds * .9 : .8 };
    const at = lead.root, put = (f, p) => { const v = p ? new this.T.Vector3(p[0], 0, p[1]).applyQuaternion(at.quaternion) : new this.T.Vector3(); f.root.position.copy(at.position).add(v); f.root.quaternion.copy(at.quaternion).multiply(new this.T.Quaternion().setFromAxisAngle(new this.T.Vector3(0, 1, 0), (p?.[2] ?? 0) * Math.PI / 180)); };
    for (const w of ['bike', 'boy', 'girl']) { const f = this[w]; if (!f || !s[w]) continue; f.queue = []; const m = f.moves[s[w]], stay = rides && was?.s.kind !== 'together' && f.now === s[w] && m.loop; if (f !== lead) put(f, s[w + '_at']); if (stay) { if (f.over && f.over.name !== s.on_top) f.top(null); f.play(s[w], { between: 0 }); } else { f.play(s[w], { between, hold: !m.loop && !!s.then }); if (m.begins_at) put(f); } }
    this.onScene?.(name, s); return this;
  }
  /** Call once a frame. Returns true when one of them has a new picture. */
  update(dt) {
    let news = false; for (const f of this.all) if (f.root.visible) news = f.update(dt) || news; this.gone = Math.max(...this.all.filter(f => f.root.visible).map(f => f.gone)); const d = this.doing; if (!d) return news; d.clock += Math.min(dt, .25);
    const a = this.air; if (a && news) { const k = Math.min(1, d.clock / a.d); this.height = a.from + (a.to - a.from) * k * k * (3 - 2 * k); for (const f of this.all) f.root.position.y = this.height; }
    if (d.s.seconds && d.clock >= d.s.seconds - 1e-6) { if (d.s.then) this.scene(d.s.then, { between: 0 }); else this.doing = null; news = true; } return news; }
  stride(speed) { return speed * this.gone; }
  /** Moves everybody who is in the scene. */
  travel(metres) { for (const f of this.all) f.root.translateZ(metres); }
}
