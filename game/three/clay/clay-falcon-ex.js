// clay-falcon-ex.js: plays the clay Falcon EX. It holds every picture until the next one, joins his moves, turns him gold and back, and colours his streaks.
//
//   import * as THREE from 'three';  import { ClayFalconEX } from './clay-falcon-ex.js';
//   const hero = new ClayFalconEX(THREE, gltf, moves);   // gltf from GLTFLoader, moves = moves.json
//   scene.add(hero.root);                                // yours to place and turn; he faces +z, 1 unit = 1 metre
//   hero.go('Fly');                                      // takes off, then flies. go() finds the moves in between, play() starts one at once
//   hero.setForm('berserk');  hero.trail = 'green';      // normal | berserk; wind | green | blue | red | gold
//   if (hero.update(dt)) hero.root.translateZ(hero.stride(5));   // a new picture: now he moves on, at 5 metres a second
//
// Stop motion holds still between pictures, so he should too. Move hero.root only when update() says true, and by hero.stride(speed). Otherwise his planted
// foot slides under him. A game can let its own idea of where he is run on smoothly, for hits and walls, and show the figure at the last picture.
export class ClayFalconEX {
  constructor(THREE, gltf, moves, { boil = true } = {}) {
    const T = this.T = THREE; this.info = moves; this.moves = moves.moves; this.boil = boil; this.model = gltf.scene; this.root = new T.Group(); this.root.add(this.model); this.clips = Object.fromEntries(gltf.animations.map(a => [a.name, a])); for (const k in this.clips) this.clips[k].duration = this.moves[k].seconds; this.mixer = new T.AnimationMixer(this.model);
    this.uniforms = { gold: { value: 0 }, grey: { value: 0 }, dull: { value: new T.Color('#b9b2a6') }, glow: { value: 0 } }; this.body = this.aura = this.air = null;
    this.model.traverse(o => { if (o.isSkinnedMesh) { o.frustumCulled = false; const a = o.geometry.attributes; if (a.color_4) this.air = o; else if (a.color_1) this.body = o; else this.aura = o; } });
    this.coats = [0, 1, 2, 3, 4].map(k => this.air.geometry.attributes[k ? 'color_' + k : 'color']); for (const o of [this.body, this.aura, this.air]) this.#paint(o);
    const first = this.model.getObjectByName('hips'); this.joints = []; first.traverse(o => { if (o.isBone) this.joints.push(o); }); this.was = this.joints.map(() => ({ p: new T.Vector3(), q: new T.Quaternion(), s: new T.Vector3() }));   // the joints of his body: these are what an in-between picture is made of
    this.rate = 1; this.gone = 0; this.height = 0; this.form = 'normal'; this.sweep = null; this.wish = 'gold'; this.queue = []; this.picture = 0; this.time = 0; this.now = null; this.onSound = this.onBed = this.onMove = this.onPicture = null; this.play('Stance', { between: 0 });
  }
  // ---- what he does
  get name() { return this.now; } get move() { return this.moves[this.now]; }
  /** Starts a move at once. between = pictures put in to get there from whatever he is doing (a hand-made in-between, never a blur). */
  play(name, { between, then } = {}) {
    const m = this.moves[name]; if (!m) throw new Error('no move called ' + name); if (m.only && this.form !== m.only) this.setForm(m.only, .6); const from = this.moves[this.now], meets = from && (from.to === name || (m.from === this.now) || (m.loop && this.now === name)), k = between ?? (!from || (meets && (this.last || m.from === this.now && this.picture === 0)) ? 0 : m.pictures_a_second > 12 ? 3 : 2);
    if (k) this.joints.forEach((b, i) => { const w = this.was[i]; w.p.copy(b.position); w.q.copy(b.quaternion); w.s.copy(b.scale); });
    if (this.now) this.#leave(); if (!m.air || (m.from && !this.moves[m.from].air)) this.height = 0; else if (this.height < .05) this.height = m.lift?.[0] > .5 ? m.lift[0] : 1.6; if (m.gold) this.sweep = null; this.mixer.stopAllAction(); this.mixer.clipAction(this.clips[name]).reset().play(); this.now = name; this.picture = 0; this.time = 0; this.mix = k ? { k, i: 1 } : null; this.last = false; this.after = then ?? null; this.base = m.lift && !m.loop && m.lift[0] > .5 ? this.height / m.lift[0] : 1; this.#coat(); this.onMove?.(name, m); this.#show(true); return this;
  }
  /** Goes to a move by way of the ones that join it: from standing to FlyFast he takes off, starts flying, then speeds up. */
  go(name) {
    const m = this.moves[name]; let start = this.now ?? 'Stance'; while (!this.moves[start].loop) start = this.moves[start].to ?? 'Stance'; const goal = m.loop ? name : m.from ?? 'Stance', path = this.#path(start, goal); if (!path) return this.play(name); this.queue = path; if (!m.loop) this.queue.push(name); if (!this.move.loop && this.now) return this; if (this.queue.length) { const next = this.queue.shift(); this.play(next); } return this; }
  /** For a game: say what the player wants, and he does what fits. speed in metres a second; air, turbo and glide are true or false. */
  steer({ speed = 0, air = false, turbo = false, glide = false } = {}) {
    const pick = air ? speed < 1 ? 'Hover' : turbo && this.form === 'berserk' ? 'FlyTurbo' : glide ? 'Glide' : speed > 8 ? 'FlyFast' : 'Fly' : speed < .2 ? 'Stance' : speed < 1.3 ? 'Walk' : speed < 5 ? 'Run' : 'RunFast', L = this.moves[pick]; if (this.goal !== pick) { this.goal = pick; this.go(pick); }
    this.rate = this.now === pick && L.suits && !air ? Math.min(1.6, Math.max(.5, speed / L.suits)) : 1; return pick; }
  /** The share of his speed that the picture on show asks for: 1 in a loop, less while he brakes or gathers himself. */
  get push() { const g = this.move.go, t = this.picture / this.move.pictures_a_second; if (!g) return 1; for (let i = 1; i < g.length; i++) if (t <= g[i][0]) { const [a, x] = g[i - 1], [b, y] = g[i]; return x + (y - x) * (t - a) / (b - a); } return g.at(-1)[1]; }
  // ---- normal and berserk
  setForm(form, seconds = 0) { if (form !== this.form || seconds === 0) { const to = form === 'berserk' ? 1 : 0; this.sweep = seconds ? { from: this.uniforms.gold.value, to, t: 0, d: seconds } : null; if (!seconds) this.uniforms.gold.value = to; this.form = form; this.#coat(); } return this; }
  get trail() { return this.wish; } set trail(c) { this.wish = c; this.#coat(); }
  set grey(on) { this.uniforms.grey.value = on ? 1 : 0; }
  /** Call once a frame. Returns true when there is a new picture. */
  update(dt) {
    const m = this.move, step = 1 / m.pictures_a_second; if (this.sweep) { const s = this.sweep; s.t += dt; this.uniforms.gold.value = s.from + (s.to - s.from) * Math.min(1, Math.floor(s.t * 12) / 12 / s.d); if (s.t >= s.d + .1) { this.uniforms.gold.value = s.to; this.sweep = null; } }
    this.time += Math.min(dt, .25) * this.rate; let news = false; this.gone = 0; while (this.time >= step - 1e-9) { this.time -= step; news = true; this.gone += step / this.rate; if (this.#next()) break; } return news; }
  /** How many metres he has come since the picture before, at this speed (metres a second). Ask when update() says true, and move him by exactly that: then his planted foot stays where it is. */
  stride(speed) { return speed * this.push * this.gone; }
  /** One picture on, by hand. */
  step() { this.time = 0; this.#next(); return this; }
  #next() { // true when another move has begun
    const m = this.move; if (this.mix) { if (++this.mix.i > this.mix.k) this.mix = null; else { this.#show(false); return false; } }
    if (this.picture + 1 < m.pictures) { this.picture++; this.last = this.picture === m.pictures - 1; if (m.loop && this.queue.length && !this.last) { this.#pass(); return true; } this.#show(true); return false; }
    this.last = true; if (this.queue.length) { this.#pass(); return true; } if (m.loop) { this.picture = 0; this.#show(true); return false; } if (this.after) { this.play(this.after); return true; } if (m.to) { this.play(m.to); return true; } this.time = 0; return false; }
  #pass() { const q = this.queue; this.play(q.shift()); }
  #leave() { const m = this.move, to = this.moves[m.to]; if (!m.loop) this.height = !this.last ? this.y : to?.air ? this.height + (m.lift ? m.lift.at(-1) : 0) : 0; if (m.form) this.setForm(this.picture > m.pictures * .55 ? m.form : this.form); }
  #path(a, b) { if (a === b) return []; const seen = { [a]: null }, line = [a]; while (line.length) { const x = line.shift(); for (const j of this.info.joins) if (j.from === x && !(j.to in seen) && !(this.moves[j.to].only && this.moves[j.to].only !== this.form && j.to !== b)) { seen[j.to] = j; if (j.to === b) { const out = []; let y = b; while (seen[y]) { out.unshift(y); if (seen[y].by) out.unshift(seen[y].by); y = seen[y].from; } return out; } line.push(j.to); } } return null; }
  #coat() { const gold = this.now === 'FlyTurbo' || this.now === 'TurboStart' || this.form === 'berserk' && !this.move?.colours && !['Boost', 'FlyStop'].includes(this.now), c = this.now === 'ToBerserk' || gold ? 'gold' : this.move?.colours || this.now === 'Boost' ? this.wish : this.now === 'FlyStop' && this.trailed ? this.wish : 'wind'; if (this.move?.colours) this.trailed = true; else if (this.now !== 'FlyStop') this.trailed = false; const a = this.coats[['wind', 'green', 'blue', 'red', 'gold'].indexOf(c)]; if (this.air.geometry.attributes.color !== a) this.air.geometry.setAttribute('color', a); this.colour = c; }
  #show(fresh) {
    const m = this.move, i = this.picture; this.mixer.setTime((i + .5) / m.pictures_a_second);
    if (this.mix) { const w = this.mix.i / (this.mix.k + 1), e = w * w * (3 - 2 * w); this.joints.forEach((b, k) => { const a = this.was[k], q = b.quaternion.clone(); b.quaternion.copy(a.q).slerp(q, e); b.position.lerpVectors(a.p, b.position.clone(), e); b.scale.lerpVectors(a.s, b.scale.clone(), e); }); }
    const lift = m.lift ? m.lift[i] : 0; this.y = m.lift && !m.loop ? (m.lift[0] > .5 ? lift * this.base : this.height + lift) : this.height + lift; this.model.position.y = this.y;
    if (m.gold) this.uniforms.gold.value = m.gold[i]; const lit = m.gold ? true : this.form === 'berserk'; this.aura.visible = lit; this.aura.morphTargetInfluences[0] = lit ? 1 : 0; this.uniforms.glow.value = m.gold ? m.gold[i] : lit ? 1 : 0;
    if (this.boil && fresh) for (const o of [this.body, this.aura, this.air]) for (const t of [o.material.normalMap, o.material.roughnessMap]) t?.offset.set(Math.random(), Math.random());
    if (fresh && !this.mix) { for (const s of m.sounds) if (Math.floor(s.t * m.pictures_a_second + 1e-6) === i) this.onSound?.(s); if (i === 0) this.onBed?.(m.bed ?? null); } this.onPicture?.(i, m); }
  // ---- his clay: two coats of colour on every point. The fourth number of the second coat says when that point turns
  #paint(o) {
    const m = o.material = o.material.clone(), u = this.uniforms, body = o === this.body; for (const k of ['normalMap', 'roughnessMap', 'metalnessMap']) if (m[k]) m[k] = m[k].clone(); if (o === this.aura) m.emissive.set('#ff9a20').multiplyScalar(.28); m.vertexColors = true; m.transparent = false;
    m.onBeforeCompile = s => { Object.assign(s.uniforms, u); if (body) { s.vertexShader = 'attribute vec4 color_1; varying vec4 vGold;\n' + s.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n vGold = color_1;'); }
      s.fragmentShader = 'uniform float gold, grey, glow; uniform vec3 dull; ' + (body ? 'varying vec4 vGold;\n' : '\n') + s.fragmentShader.replace('#include <color_fragment>', body ? 'float turned = gold > vGold.a * .999 + .0005 ? 1. : 0.; diffuseColor.rgb *= mix(mix(vColor.rgb, vGold.rgb, turned), dull * vColor.a, grey);' : 'diffuseColor.rgb *= mix(vColor.rgb, dull * vColor.a, grey);');
      if (o === this.aura) s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= vColor.r * (1. - grey);');
      if (body) s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n float edge = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition))); totalEmissiveRadiance += vec3(1., .5, .08) * .34 * edge * edge * edge * glow * (1. - grey);').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor *= mix(1., .74, turned * smoothstep(.1, .3, vGold.r - vGold.b));'); }; m.customProgramCacheKey = () => 'clay-' + (body ? 'body' : o === this.aura ? 'aura' : 'air'); }
}
