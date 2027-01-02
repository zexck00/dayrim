// smooth-stage.js: shows the smooth Falcon EX, Pixie, June, Ivy, Selene and Ember one at a time, each on the stage they have on the Dayrim Heroes page, and does what a button says.
//
//   import * as THREE from 'three';  import { SmoothStage } from './smooth-stage.js';
//   const stage = new SmoothStage(THREE, { load, lists, buttons, light, still, films });
//     load(file)  gives a fresh model each time: smoothModel(THREE, bytes).gltf() from smooth-model.js, or what GLTFLoader gives. The stage takes the model apart when the hero leaves, so never hand it one that somebody else uses
//     lists       { 'falcon-ex': …, 'mirror-jester': …, 'june-ranger': …, ivy: …, selene: …, ember: … }, the six .moves.json, already parsed.   buttons = smooth-buttons.json, already parsed
//     films       films(name) gives the bytes of a film of real fire: 'medium', 'large' or 'aura' (on a weak phone give the -light file). Only Ember asks. Without it she is there, but nothing burns
//     light       true for a weak phone: no ink line and no shadows.   still = true for somebody who asked their device for less motion
//   await stage.open('falcon-ex');                      // or 'mirror-jester', 'june-ranger', 'ivy', 'selene', 'ember'. false = another hero was asked for meanwhile. It throws when the model doesn't come: show the block body then
//   await stage.press('falcon-ex.Storm');               // hero + '.' + id, both from smooth-buttons.json. It opens the right hero first if need be. hero + '.Berserk' turns berserk on or off
//   stage.size(width, height, { left, right, top, bottom });   // the canvas, and how much of each side is covered by words and buttons, in pixels: the hero stands in the middle of what is left
//   stage.update(dt);  stage.draw(renderer);            // every frame. draw() leaves the renderer's own settings as they were, so a renderer can be shared
//   stage.turn(dx, dy);  stage.zoom(1.1);               // a drag, in radians, and a wheel or a pinch
//   stage.look('Front');  stage.views;                  // the camera places this hero has
//   stage.onSound = ({ file, gain, rate, seconds, part, voice }) => {};   // play this file now. rate = how fast. skip = seconds to leave out at the beginning. seconds and part [from, to]: go round that part for so long. voice: one at a time
//   stage.onBed = bed => {};                            // the sound that goes on under a move: { file, gain, part }, or null for silence. The same file again means: only the loudness changes
//   stage.onHush = () => {};                            // the hero goes: stop everything that still sounds
//   stage.onChange = ({ hero, id }) => {};              // light up the button that is on. id fits press()
//   stage.onWords = ({ title, text }) => {};            // the line under the stage
//   stage.soundFiles;                                   // the sound files of this hero, to fetch as soon as the hero is there. smooth-sounds.js can play them
//   stage.berserk(true);                                // berserk on or off, with the change, or at once: stage.berserk(true, { now: true }). Each hero keeps their form until close()
//   stage.form;  stage.turning;                         // is the hero in berserk, and is the change playing now
//   stage.animations = false;                           // berserk without the change: on and off at once
//   stage.onForm = ({ hero, on }) => {};                // the form is another one now: change the picture, the colour of the buttons, the switch
//     a button with "only": true in smooth-buttons.json is a move of berserk. Pressed in the normal form, the hero goes berserk first and plays it then
//   stage.speed = .3;  stage.again = true;              // Slow (1 = normal, 0 = pause) and Repeat, as on the page
//   stage.close();                                      // when the screen is left: gives the memory back
//
// It has a scene and a camera of its own. 1 unit = 1 metre, not scaled and not mirrored. It needs nothing from the page and nothing from the game.
import { smoothKit } from './smooth-kit.js';
import { smoothFalconEX } from './smooth-falcon-ex.js';
import { smoothPixie } from './smooth-pixie.js';
import { smoothJune } from './smooth-june.js';
import { smoothIvy } from './smooth-ivy.js';
import { smoothSelene } from './smooth-selene.js';
import { smoothEmber } from './smooth-ember.js';

export const SMOOTH_MODELS = { 'falcon-ex': 'smooth-falcon-ex.glb', 'mirror-jester': 'smooth-pixie.glb', 'june-ranger': 'smooth-june.glb', ivy: 'smooth-ivy.glb', selene: 'smooth-selene.glb', ember: 'smooth-ember.glb' }; // what load() is asked for: the light models, the same files that the matches use. And once in berserk smooth-golden-falcon.glb or smooth-broken-sky.glb
const MAKE = { 'falcon-ex': smoothFalconEX, 'mirror-jester': smoothPixie, 'june-ranger': smoothJune, ivy: smoothIvy, selene: smoothSelene, ember: smoothEmber }, WHOLE = { at: [0, .9, 0], h: 2.1, w: 1.74 }, used = new WeakSet();

export class SmoothStage {
  constructor(THREE, { load, lists, buttons, light = false, still = false, films = null }) {
    this.T = THREE; this.load = load; this.lists = lists; this.info = buttons; this.light = light; this.still = still; this.kit = smoothKit(THREE, { light }); this.kit.films = films; this.kit.light = light;
    this.buttons = new Set(buttons.casts.flatMap(c => c.groups.flatMap(g => g.buttons.map(b => `${c.id}.${b.id}`)))); this.camera = new THREE.PerspectiveCamera(26, 1, .05, 60);
    this.hero = null; this.room = null; this.coming = null; this.turns = 0; this.keep = {}; this.clock = 0; this.speed = 1; this.again = false; this.lastKey = null; this.rested = 0; this.pressed = null; this.free = { w: 1, h: 1 }; this.last = {}; this.bed = null;
    this.eye = { t: new THREE.Vector3(0, .9, 0), yaw: 0, up: 0, far: 6 }; this.goal = this.wide = this.lit = this.now = null; this.push = new THREE.Vector3(); this.onSound = this.onBed = this.onHush = this.onChange = this.onWords = this.onForm = null;
    this.rages = new Set(); this.animations = true; this.after = null; // who is in berserk; with the change or without; the move that waits until the change is over
  }
  /** true once the hero that was asked for can be seen. */
  get ready() { return !!this.room; }
  get scene() { return this.room?.scene ?? null; }
  get views() { return Object.keys(this.room?.views ?? {}); }
  /** true when no move is going on. */
  get resting() { return !!this.room?.resting() && !this.turning && !this.after; }
  /** The button that is on, or null. */
  get playing() { return this.room && !this.turning ? `${this.hero}.${this.room.key()}` : null; }
  /** true while the hero is in berserk. */
  get form() { return !!this.room && this.rages.has(this.hero); }
  /** true while the change plays. */
  get turning() { return !!this.room?.turning(); }

  /** The sound files that this hero's moves play. */
  get soundFiles() { const l = this.lists[this.hero]; if (!l) return []; const n = new Set(Object.values(l.moves).flatMap(m => [...(m.sounds ?? []).map(s => s.play), ...(m.bed ? [m.bed.play] : [])])); if (l.sounds.impact) n.add('impact'); return [...new Set([...n].flatMap(k => l.sounds[k]))]; }

  // ---- who is on the stage
  /** Brings a hero on. The one before goes at once. */
  open(hero) {
    if (!MAKE[hero]) return Promise.reject(new Error('no smooth hero called ' + hero)); if (this.hero === hero && this.room) return Promise.resolve(true); if (this.coming?.hero === hero) return this.coming.done;
    this.#leave(); const mine = ++this.turns, done = this.#bring(hero, mine); this.coming = { hero, done }; return done;
  }
  async #bring(hero, mine) {
    try {
      const gltf = await this.load(SMOOTH_MODELS[hero]); if (used.has(gltf.scene)) throw new Error('load() gave the same model a second time. It has to be a fresh one each time'); used.add(gltf.scene); if (mine !== this.turns) { this.kit.clean(gltf.scene); return false; }
      const T = this.T, list = this.lists[hero], bones = {}, near = []; gltf.scene.traverse(o => { if (o.isBone) bones[o.name] = o; if (o.isSkinnedMesh) o.frustumCulled = false; });
      const make = MAKE[hero](T, this.kit); if (make.first) { await make.first(this.keep[hero] ??= new Map()).catch(() => {}); if (mine !== this.turns) { this.kit.clean(gltf.scene); return false; } } // Ember isn't shown before her fire is here
      const room = make({ gltf, bones, moves: list, sound: this.#sound(list), camera: this.camera, still: this.still, keep: this.keep[hero] ??= new Map(), more: f => this.load(f), look: n => this.look(n), widen: on => this.#widen(on), tell: (title, text) => this.onWords?.({ title, text: text ?? '' }), changed: () => this.#tell() });
      this.room = { near, bones, ...room }; this.hero = hero; this.coming = null; this.now = this.views[0]; this.room.step(1e-4, 0, 0); this.look(this.now, true); this.room.start?.(); if (this.rages.has(hero)) { this.room.turn(true, { now: true }); if (this.room.views[this.now]?.rage) this.look(this.now, true); } this.#tell(); return true;
    } catch (e) { if (mine === this.turns) { this.coming = null; this.#leave(); } throw e; }
  }
  #leave() { this.lastKey = this.after = null; this.rested = 0; this.goal = this.wide = null; if (!this.room) return; const r = this.room; this.room = null; this.hero = null; if (this.bed) { this.bed = null; this.onBed?.(null); } this.onHush?.(); r.leave?.(); this.kit.clean(r.scene); }
  /** Takes the hero off and gives the memory back. The stage can be opened again afterwards. */
  close() { this.turns++; this.coming = null; this.pressed = null; this.#leave(); this.keep = {}; this.rages.clear(); }

  // ---- buttons
  /** Does what a button says. */
  async press(id) {
    if (id.endsWith('.Berserk') && MAKE[id.slice(0, -8)]) { const h = id.slice(0, -8); this.pressed = id; if (this.hero !== h && !await this.open(h) || this.pressed !== id || !this.room) return false; return this.berserk(); }
    if (!this.buttons.has(id)) throw new Error('no button called ' + id); this.pressed = id; const [hero, k] = id.split('.'); if (this.hero !== hero && !await this.open(hero) || this.pressed !== id || !this.room) return false;
    this.after = null; if (this.turning || this.room.only.includes(k) && !(this.form && (this.room.ready?.() ?? true))) { if (this.room.only.includes(k) && !this.rages.has(hero)) this.berserk(true); this.after = k; this.#late(); return true; } this.#do(k); return true;
  }
  #do(k) {
    this.lastKey = k; this.rested = 0; if (typeof this.room.views[this.now]?.at === 'string' && !this.room.near.includes(k)) this.look(this.views[0]); // a close view is too close for a big move
    this.room.press(k); this.#tell();
  }
  // a move that had to wait: the change is over, and what comes with the move is there
  #late() { const r = this.room, k = this.after; if (!k || !r || r.turning() || !(r.ready?.() ?? true)) return; this.after = null; if (r.only.includes(k) && !r.form()) { this.berserk(true); this.after = k; return; } this.#do(k); }
  /** Berserk on or off. Without a word: the other way round. now = without the change. */
  berserk(on = !this.form, { now = !this.animations } = {}) {
    const r = this.room; if (!r || r.turning()) return false; if (on === r.form()) return true; this.after = null; this.lastKey = null; this.rested = 0; on ? this.rages.add(this.hero) : this.rages.delete(this.hero); this.onHush?.(); if (typeof r.views[this.now]?.at === 'string' && !now) this.look(this.views[0]);
    r.turn(on, now ? { now: true } : {}); this.onForm?.({ hero: this.hero, on }); this.#tell(); return true;
  }
  /** The move that is this hero's own hello. */
  hello() { const c = this.info.casts.find(c => c.id === this.hero); return c ? this.press(`${c.id}.${c.hello}`) : Promise.resolve(false); }
  #tell() { if (this.room) this.onChange?.({ hero: this.hero, id: this.playing }); }

  // ---- every frame
  update(dt) {
    dt = Math.min(dt, .25); for (let left = dt; this.room && left > 1e-6; left -= .05) this.#step(Math.min(.05, left)); // on a slow device in small steps, so that no moment of a move is left out
  }
  #step(dt) {
    const r = this.room, d = dt * this.speed, k = 1 - Math.exp(-dt * 7), e = this.eye; this.clock += dt; r.step(d, dt, this.clock * 1000); if (this.room !== r) return; if (this.after) this.#late();
    if (this.again && d && this.lastKey && r.key() !== this.lastKey && r.resting()) { this.rested += d; if (this.rested > .3) { this.rested = 0; r.press(this.lastKey); this.#tell(); } } else this.rested = 0;
    const g = this.goal; if (g) { if (g.follow) g.t.lerp(this.#spot(g.follow), 1 - Math.exp(-dt * 4)); e.t.lerp(g.t, k); e.yaw += (g.yaw - e.yaw) * k; e.up += (g.up - e.up) * k; e.far += (g.far - e.far) * k; if (!g.follow && e.t.distanceTo(g.t) < .002 && Math.abs(g.yaw - e.yaw) < .001 && Math.abs(g.far - e.far) < .004) this.goal = null; }
    this.#place(); r.before?.(); const shake = this.still ? 0 : r.shake?.() ?? 0, ms = this.clock * 1000; this.push.set(Math.sin(ms * .09), Math.sin(ms * .11 + 1), 0).multiplyScalar(.022 * shake);
  }
  /** Draws the stage. The renderer's own settings are put back afterwards. */
  draw(renderer) {
    const s = this.scene, T = this.T, m = renderer.shadowMap; if (!s) return false; const was = [renderer.toneMapping, renderer.toneMappingExposure, renderer.outputColorSpace, renderer.autoClear, m.enabled, m.type, m.autoUpdate];
    renderer.toneMapping = T.NoToneMapping; renderer.outputColorSpace = T.SRGBColorSpace; renderer.autoClear = true; m.enabled = !this.light; m.type = T.PCFShadowMap; m.autoUpdate = true;
    this.camera.position.add(this.push); try { renderer.render(s, this.camera); } finally { this.camera.position.sub(this.push); [renderer.toneMapping, renderer.toneMappingExposure, renderer.outputColorSpace, renderer.autoClear, m.enabled, m.type, m.autoUpdate] = was; } return true;
  }

  // ---- the camera. A view is { yaw, up, at: [x, y, z] or a bone, off, h, w }: degrees round and up, what to look at, the height and width that must fit
  size(width, height, { left = 0, right = 0, top = 0, bottom = 0 } = {}) {
    if (!width || !height) return; const c = this.camera; c.aspect = width / height; this.free = { w: Math.max(.3, (width - left - right) / width), h: Math.max(.3, (height - top - bottom) / height) }; c.setViewOffset(width, height, (right - left) / 2, (bottom - top) / 2, width, height); if (this.room && this.lit) this.look(this.lit, true);
  }
  look(name, atOnce) {
    const v0 = this.room?.views[name]; if (!v0) return; const v = v0.rage && this.room.form?.() ? { ...v0, ...v0.rage } : v0; const D = this.T.MathUtils.degToRad, e = this.eye, yaw = D(v.yaw), turn = Math.round((e.yaw - yaw) / (Math.PI * 2)) * Math.PI * 2; this.now = this.lit = name; this.wide = null;
    this.#glide({ t: this.#spot(v), yaw: yaw + turn, up: D(v.up), far: this.#distance(v.h ?? WHOLE.h, v.w ?? WHOLE.w), follow: typeof v.at === 'string' ? v : null }, atOnce);
  }
  turn(dx, dy = 0) { if (!this.room) return; const e = this.eye; this.goal = this.wide = this.lit = null; e.yaw += dx; e.up = Math.min(1.5, Math.max(-.03, e.up + dy)); this.#place(); }
  zoom(by) { if (!this.room) return; this.goal = this.wide = this.lit = null; this.eye.far = Math.min((this.room.form?.() && this.room.farRage) || (this.room.far ?? 11), Math.max(1, this.eye.far * by)); this.#place(); }
  #widen(on) { // big moves need more room: step back from the same side, and come in again afterwards
    if (!this.room) return; if (on && this.wide?.on !== on) { const g = this.goal ?? this.eye, home = this.wide?.home ?? { t: g.t.clone(), yaw: g.yaw, up: g.up, far: g.far, follow: g.follow ?? null }; this.wide = { home, on }; this.#glide({ ...home, t: new this.T.Vector3(0, on.y, on.z ?? 0), far: this.#distance(on.h, on.w, on.far), follow: null }); }
    else if (!on && this.wide) { if (this.lit && this.room.views[this.lit]?.rage) return this.look(this.lit); const h = this.wide.home; this.wide = null; this.#glide(h); }
  }
  #glide(g, atOnce) { if (atOnce || this.still) { const e = this.eye; e.t.copy(g.t); e.yaw = g.yaw; e.up = g.up; e.far = g.far; this.goal = g.follow ? g : null; this.#place(); } else this.goal = g; }
  #distance(h, w, far = (this.room.form?.() && this.room.farRage) || (this.room.far ?? 11)) { const t = Math.tan(this.T.MathUtils.degToRad(this.camera.fov / 2)); return Math.min(far, Math.max(h / 2 / t / this.free.h, w / 2 / t / this.camera.aspect / this.free.w)); }
  #spot(v) { const V = this.T.Vector3, at = v.at ?? WHOLE.at; return Array.isArray(at) ? new V(...at) : (this.room.bones[at]?.getWorldPosition(new V()) ?? new V(0, 1, 0)).add(new V(...(v.off ?? [0, 0, 0]))); }
  #place() { const e = this.eye, c = this.camera; c.position.set(e.t.x + Math.sin(e.yaw) * Math.cos(e.up) * e.far, e.t.y + Math.sin(e.up) * e.far, e.t.z + Math.cos(e.yaw) * Math.cos(e.up) * e.far); c.lookAt(e.t); c.updateMatrixWorld(); }

  // ---- sounds: which file of several, how loud, how fast. Playing them is the game's part
  #sound(list) {
    const { sounds, loopParts = {} } = list, file = n => { const f = sounds[n], i = f.length > 1 ? ((this.last[n] ?? -1) + 1 + Math.floor(Math.random() * (f.length - 1))) % f.length : 0; this.last[n] = i; return f[i]; };
    return {
      play: ({ play, gain = 1, for: secs }, skip = 0) => { const voice = play.startsWith('voice'); this.onSound?.({ file: file(play), gain, rate: voice || secs ? 1 : .96 + .08 * Math.random(), skip, seconds: secs ?? null, part: secs ? loopParts[play] ?? null : null, voice }); },
      setBed: b => { if (b?.play === this.bed?.play && b?.gain === this.bed?.gain) return; const f = !b ? null : b.play === this.bed?.play ? this.bed.file : file(b.play); this.bed = b ? { ...b, file: f } : null; this.onBed?.(b ? { file: f, gain: b.gain, part: loopParts[b.play] ?? null } : null); },
    };
  }
}
