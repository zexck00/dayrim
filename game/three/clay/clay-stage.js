// clay-stage.js: one stage for Falcon EX, Pixie, June, C1, C2 and C3. It loads whoever is asked for, does what a button says, and brings everybody back to rest.
//
//   import * as THREE from 'three';  import { ClayStage } from './clay-stage.js';
//   const stage = new ClayStage(THREE, { load: name => loader.loadAsync(MODELS + name), lists: { falcon, pixie, scenes, kids, june }, buttons });   // the five move lists and buttons.json, already parsed
//   scene.add(stage.root);                                   // a scene of its own: 1 unit = 1 metre, not scaled, not mirrored
//   await stage.press('falcon.TakeOff');                     // the ids are in buttons.json. A press also opens the right cast and loads it the first time
//   stage.onSound = ({ file, gain, seconds, part, voice }) => {};   // one file name to play now. seconds and part [from, to]: go round that part for so long. voice: one at a time
//   stage.onBed = bed => {};                                 // the sound that goes on under a move: { file, gain, part }, or null for silence
//   stage.onChange = ({ cast, id, clip }) => {};             // light up the button that is on
//   stage.update(dt);  const v = stage.view;                 // every frame. v = { at: Vector3, height, width, yaw }: what the camera has to see, and from which side it looks best
//   stage.pointAt({ x, y, z });                              // Pixie opens a door there: call it when somebody taps the stage while she is on it
//
// Everybody really moves over the ground, so let the camera and the floor go with stage.view.at.
import { ClayFalconEX } from './clay-falcon-ex.js';
import { ClayPixie } from './clay-mirror-jester.js';
import { ClayScenes } from './clay-scenes.js';
import { ClayKids } from './clay-kids.js';
import { JuneRanger } from './june-ranger.js';

const FILES = { falcon: 'clay-falcon-ex-play.glb', pixie: 'clay-mirror-jester-play.glb', things: 'clay-pixie-props.glb', falconScenes: 'falcon-scenes.glb', pixieScenes: 'pixie-scenes.glb', june: 'june-ranger.glb', boy: 'clay-boy-play.glb', girl: 'clay-girl-play.glb', bike: 'clay-bike-wings-play.glb' };
const KID = { c1: 'boy', c2: 'girl', c3: 'bike' }, FRONT = -22, SIDE = -56, HERO = [0, .95, 2.4, 2.4]; // how the camera stands, in degrees round the figure, and what it sees: middle x, middle y, height, width

export class ClayStage {
  constructor(THREE, { load, lists, buttons, boil = true }) {
    this.T = THREE; this.load = load; this.lists = lists; this.boil = boil; this.root = new THREE.Group(); this.info = buttons;
    this.buttons = Object.fromEntries(buttons.casts.flatMap(c => c.groups.flatMap(g => g.buttons.map(b => [`${c.id}.${b.id}`, { ...b, cast: c.id }]))));
    this.files = {}; this.cast = null; this.asked = null; this.wish = null; this.steady = 0; this.pace = 0; this.wings = false; this.last = {}; this.clock = 0; this.onSound = this.onBed = this.onChange = this.onMoment = null;
  }
  // ---- who is on the stage
  #file(k) { return this.files[k] ??= this.load(FILES[k]).catch(e => { delete this.files[k]; throw e; }); }
  async #make(cast) {
    const T = this.T, L = this.lists, o = { boil: this.boil };
    if (cast === 'falcon' || cast === 'duo') { const g = await this.#file('falcon'); if (!this.falcon) { const h = this.falcon = new ClayFalconEX(T, g, L.falcon, o); h.trail = 'green'; this.#wire(h, L.falcon); } }
    if (cast === 'pixie' || cast === 'duo') { const [g, props] = await Promise.all([this.#file('pixie'), this.#file('things')]); if (!this.pixie) { const h = this.pixie = new ClayPixie(T, g, L.pixie, { ...o, props }); this.#wire(h, L.pixie); this.#doors(h); this.#dummy(props); } }
    if (cast === 'duo') { const [f, p] = await Promise.all([this.#file('falconScenes'), this.#file('pixieScenes')]); if (!this.duo) { this.duo = new ClayScenes(T, { falcon: this.falcon, pixie: this.pixie, info: L.scenes, falconClips: f.animations, pixieClips: p.animations }); this.duo.onSound = s => this.#sound(L.scenes, s); } }
    if (cast === 'june') { const g = await this.#file('june'); if (!this.june) { const h = this.june = new JuneRanger(T, g, L.june); this.#wire(h, L.june); h.onMoment = (what, at) => this.onMoment?.(what, at); } }
    if (cast === 'kids' || cast in KID) { const [boy, girl, bike] = await Promise.all(['boy', 'girl', 'bike'].map(k => this.#file(k))); if (!this.kids) { const k = this.kids = new ClayKids(T, { boy, girl, bike }, L.kids, o); for (const f of k.all) this.#wire(f, L.kids.figures[f.name], L.kids); k.onScene = n => { this.#fold(n); this.#tell(); }; } }
  }
  /** Brings a cast on: falcon, pixie, duo, june, c1, c2, c3 or kids. Everybody else goes off. */
  async open(cast) {
    this.wanted = cast; await this.#make(cast); if (this.wanted !== cast) return false; if (this.cast === cast) return true; const was = this.cast, kids = cast === 'kids' || cast in KID, stay = kids && (was === 'kids' || was in KID);
    this.#clear(!stay); this.cast = cast; this.asked = null; const on = { falcon: [this.falcon], pixie: [this.pixie], duo: [this.falcon, this.pixie], june: [this.june] }[cast] ?? [];
    for (const h of on) { this.root.add(h.root); h.root.position.set(0, 0, 0); h.root.rotation.set(0, 0, 0); } if (this.pixie && on.includes(this.pixie)) this.root.add(this.pixie.things.root, this.target);
    if (cast === 'falcon') this.falcon.play('Stance', { between: 0 }); if (cast === 'pixie') this.pixie.play('JesterStance', { between: 0 }); if (cast === 'june') { this.june.queue = []; this.june.play('Idle'); }
    if (cast === 'duo') { this.root.add(this.duo.root); const m = this.duo.marks('Friends'); for (const [h, k, base] of [[this.falcon, 'falcon', 'Stance'], [this.pixie, 'pixie', 'JesterStance']]) { h.root.position.copy(m[k].position); h.root.rotation.y = m[k].yaw; h.play(base, { between: 0 }); } }
    if (kids) { this.root.add(this.kids.root); if (!stay) this.#alone(KID[cast] ?? 'boy', true); if (cast === 'kids') this.#together('Idle'); else this.#alone(KID[cast], true); } this.#tell(); return true;
  }
  #clear(hush) { if (this.duo?.now) this.duo.stop(); this.wish = null; if (this.pixie) { const p = this.pixie; p.trip = p.shot = p.rider = null; p.queue = []; p.things.hide(); this.target.visible = false; } if (this.falcon) this.falcon.queue = []; if (hush) this.onBed?.(null); this.root.clear(); }
  /** Takes everybody off and gives their memory back. */
  close() { this.#clear(true); this.wanted = this.cast = null; const seen = new Set(); for (const f of Object.values(this.files)) f.then(g => g.scene.traverse(o => { if (!o.isMesh) return; for (const x of [o.geometry, o.material, ...Object.values(o.material)]) if (x?.dispose && !seen.has(x)) { seen.add(x); x.dispose(); } })).catch(() => {}); this.files = {}; this.falcon = this.pixie = this.duo = this.june = this.kids = this.target = null; }

  // ---- buttons
  /** Does what a button says. Pressed again while they are still on the way to it, they go straight there. */
  async press(id) {
    const b = this.buttons[id]; if (!b) throw new Error('no button called ' + id); this.pressed = id; if (this.cast !== b.cast && !await this.open(b.cast) || this.pressed !== id) return false; const d = b.does, again = this.asked === id; this.asked = id;
    if (d.trail) { this.falcon.trail = d.trail; if (!this.falcon.move.colours) this.#hero(this.falcon, 'FlyFast', false); }
    else if (d.form) this.#form(this.falcon && b.cast === 'falcon' ? this.falcon : this.pixie, d.form);
    else if (d.wings !== undefined) { this.wings = d.wings; if (this.cast === 'c3' && this.kids.bike.over?.m.wings) this.kids.bike.top(null); this.#fold(this.kids.doing?.name); }
    else if (d.scene) this.cast === 'duo' ? this.#duo(d.scene) : this.#together(d.scene, d.girl);
    else if (d.door) this.#door(d.door, d.from, again); else if (d.blade) this.#blade(again); else if (d.pair) this.#pair(d.pair);
    else if (b.cast in KID) this.#alone(KID[b.cast], false, b.clip); else if (b.cast === 'june') this.june.go(b.clip); else this.#hero(b.cast === 'falcon' ? this.falcon : this.pixie, b.clip, again); this.#tell(); return true;
  }
  /** Pixie opens a door at this place, given in the space of the stage. y = how high its foot is. */
  pointAt({ x, y, z }) { if (this.cast !== 'pixie') return false; return this.#go({ x, y: y < .3 ? 0 : y, z, yaw: 0 }); }

  // Falcon EX and Pixie. now -> name, by way of what comes between. A move that begins in a run or a flight gets that run first
  #hero(h, name, again) {
    const m = h.moves[name]; this.wish = null; if (h === this.pixie && !again && this.#busy(name, m)) return; if (h.trip || h.shot) { h.trip = h.shot = null; h.things.hide(); this.target.visible = false; } if (m.only && h.form !== m.only) h.setForm(m.only, .6);
    if (again && h.queue.length || !m.loop && h.now === name) { h.queue = []; h.play(name, name === 'PuddleBack' ? { between: 0 } : {}); return; }
    const from = h.moves[m.from], fits = m.from === h.now || h.info.joins.some(j => j.from === h.now && j.by === name); if (!m.loop && (from?.suits || m.from === 'DownedHold') && !fits && !again) { h.go(m.from); this.wish = { name, loop: m.from, after: from.suits ? .8 : 1.2 }; } else if (m.from === 'gone' || name === 'PuddleBack') { h.queue = []; h.play(name, { between: 0 }); } else h.go(name);
  }
  #busy(name, m) { // Pixie finishes a door or a throw first, and from high up she comes down by a door
    const p = this.pixie; if (p.trip || p.shot || p.now === 'BladeAppear' && p.y > 1) { this.wish = { name, free: true }; return true; } if (p.y > 5 && (!m.air && m.from !== 'Glide' || name === 'GlideDown')) { if (name !== 'GlideDown') this.wish = { name, free: true }; this.#go(this.#place('ground')); return true; } return false; }
  #form(h, form) { if (h.form === form && !h.move.form) return; const only = form === 'normal' && h.move.only; h.setForm(form, .6); if (only) { h.queue = []; h.play(h === this.falcon ? h.move.air ? 'FlyFast' : 'Stance' : h.now === 'UltraRun' ? 'RunFast' : 'JesterStance'); } }

  // her doors: on the ground, a little up, or in the sky, always ahead of her
  #place(kind) { const p = this.pixie, r = p.root.position, h = r.y + p.y; return { x: r.x, y: kind === 'ground' ? 0 : kind === 'low' ? 1.25 : Math.max(5.5, Math.round(h) + 6), z: r.z + (p.move.air ? 5.4 : 4.6), yaw: 0 }; }
  #door(kind, from, again) { const p = this.pixie; this.wish = null; if (p.trip || p.shot || p.move.white) { this.wish = { door: kind, from, free: true }; return; } if (from && p.now !== from && !again) { p.y > 5 && !p.moves[from].air ? this.#go(this.#place('ground')) : p.go(from); this.wish = { door: kind, from, loop: from, after: p.moves[from].suits ? .8 : .1 }; return; } this.#go(this.#place(kind)); }
  #go(to) { const p = this.pixie, r = p.root.position, h = r.y + p.y, dz = to.z - r.z; if (p.trip || p.shot || p.move.white) { this.wish = { to, free: true }; return false; } if (Math.abs(to.y - (h < .5 ? 0 : h)) < 2.4 && Math.abs(to.x - r.x) < 1.3 && dz > .4 && dz < 3.4) to.z = r.z + 3.6; return p.door(to); } // not into the door she goes in by
  #doors(p) { const say = (play, gain, secs) => this.#sound(this.lists.pixie, { play, gain, for: secs }); p.things.onShut = () => say('door_shut', .6); p.onDoor = what => { const q = { open: ['door_open', .8], in: ['door_in', .9], out: ['door_out', .8], guest: ['door_out', .8] }[what]; if (q) say(...q); }; p.onBlade = what => { if (what === 'hit') { say('blade_hit', 1); say('stars', .5, 2.2); } if (what === 'there') this.leave = this.clock + 2.6; }; }
  // her blade, and somebody to throw it at: a dummy of clay when she is alone, Falcon EX when he is there
  #dummy(props) { const T = this.T, g = this.target = new T.Group(), d = props.scene.getObjectByName('Dummy').clone(), c = props.scene.getObjectByName('CloudA').clone(); d.position.set(0, 0, 0); d.rotation.y = Math.PI; c.position.set(0, -.62, 0); c.scale.set(1.1, .8, 1.1); g.spot = new T.Object3D(); g.spot.position.y = .82; g.cloud = c; g.add(d, c, g.spot); g.visible = false; }
  #blade(again) { const p = this.pixie; this.wish = null; if (p.trip || p.shot || p.move.white || !p.move.loop && !again) { this.wish = { blade: true, free: true }; return; } if (p.form !== 'berserk') p.setForm('berserk', .4); const r = p.root.position, h = r.y + p.y, high = h > 2.2, t = this.target; p.things.dizzy = []; t.position.set(r.x, high ? h : 0, r.z + 4.4); t.cloud.visible = high; t.visible = true; this.leave = Infinity; p.queue = []; p.throwBlade(t.spot, { up: .78, stun: 2.5 }); }

  // Falcon EX and Pixie together
  #duo(name) { const p = this.pixie; p.trip = p.shot = p.rider = null; p.things.hide(); this.wish = null; this.onBed?.(null); this.duo.play(name, { then: () => this.#tell() }); }
  #pair(what) { // two more things that they do live, without a scene
    if (this.duo.now) this.duo.stop(); const p = this.pixie, f = this.falcon, m = this.duo.marks('Friends'); p.trip = p.shot = p.rider = null; p.things.hide(); for (const [h, k, base] of [[f, 'falcon', 'Stance'], [p, 'pixie', 'JesterStance']]) { h.queue = []; h.root.position.copy(m[k].position); h.root.rotation.set(0, m[k].yaw, 0); h.play(base, { between: 0 }); }
    if (what === 'blade') { p.setForm('berserk'); f.spot ??= (() => { const o = new this.T.Object3D(); o.position.y = 1.05; f.root.add(o); return o; })(); p.throwBlade(f.spot, { up: .95, stun: 2.5 }); }
    else p.door({ x: 2.9, y: 0, z: -.3, yaw: -82 * Math.PI / 180 }, { bring: { root: f.root, model: f.model, lift: () => f.y } }); }

  // C1, C2 and C3. Alone, or in a scene that starts all of them at the same moment
  #alone(who, fresh, name = 'Idle') {
    const k = this.kids, f = k[who]; fresh ||= this.scenic || !f.root.visible; this.scenic = false; k.doing = null; k.height = 0; for (const o of k.all) { o.root.visible = o === f; o.root.position.y = 0; } if (fresh) { f.queue = []; f.top(null); f.play('Idle', { between: 0 }); }
    const m = f.moves[name]; if (who === 'bike') { this.#bike(name, m); return; } if (!m.loop && f.now === name) { f.queue = []; f.play(name); return; } const c = f.move, stand = x => !x.holds && (x.from ?? 'Idle') === 'Idle' && (x.to ?? 'Idle') === 'Idle';
    if (!c.loop && !f.last && stand(c) && stand(m) && !/^(Make|Splat|RollUp)/.test(f.now)) { f.queue = []; f.play(name); } else f.go(name); } // from one thing he does standing to another: at once
  #bike(name, m) { const k = this.kids, f = k.bike; this.air = /^Pedal/.test(name) ? (name === 'PedalFast' ? 'FlyFast' : 'FlySlow') : m.wings ? name : null; f.queue = []; f.top(null); f.play(this.air && m.wings ? 'Idle' : name); if (this.air) { k.wings = true; f.top(this.air); if (name === 'WingsGrow' || name === 'WingsOpen') this.wings = true; if (name === 'WingsGone') this.wings = false; } this.#fold(); }
  #together(name, girl) {
    const k = this.kids, S = k.scenes[name]; if (!S) { for (const f of k.all) f.root.visible = f !== k.bike; k.scene('HighFive', { between: 0 }); k.doing = null; for (const f of [k.boy, k.girl]) f.play('Idle', { between: 0 }); this.scenic = true; return; } // both stand there, ready
    const lead = S.bike ? k.bike : k.boy, other = S.bike ? k.boy : k.bike, fresh = !this.scenic || !lead.root.visible; if (fresh && other.root.visible) { lead.root.position.copy(other.root.position); lead.root.quaternion.copy(other.root.quaternion); } this.scenic = true; for (const f of k.all) { f.root.visible = !!S[f.name]; f.root.position.y = k.height; }
    if (S.kind === 'together' || name === 'GetOn') { k.height = 0; for (const f of k.all) f.root.position.y = 0; } if (S.air && !k.height && k.doing?.name !== 'WingsGrow') k.height = k.fly_height; if (name === 'Land' && k.height < .3) k.height = k.fly_height; if (name === 'WingsGone' || name === 'WingsGrow') k.height = 0; if (name === 'WingsGrow') this.wings = true; if (name === 'WingsGone') this.wings = true; this.air = null;
    if (k.doing?.name === name && !S.loop) k.doing = null; if (S.kind === 'riding') k.wings = this.wings; k.scene(name, fresh ? { between: 0 } : {}); if (girl) k.girl.play(girl, { between: fresh ? 0 : 2 }); }
  #fold(scene) { // C3's wings: there or not, and folded whenever no move of theirs is on
    const k = this.kids, b = k.bike, own = b.over?.m.wings, S = k.scenes[scene]; if (scene === 'Ride' && this.scene0 === 'WingsGone') this.wings = false; this.scene0 = scene; const on = !!own || this.wings || S?.kind === 'flying'; if (!on && k.wings) { k.wings = false; } else if (on && !k.wings) { k.wings = true; } const w = b.meshes.find(o => o.name === 'Wings'); w.visible = on;
    const f = this.folded ??= b.mixer.clipAction(b.clips.WingsFolded.clone()); if (on && !b.over?.m.wings) { f.reset().play(); f.time = .04; } else f.stop(); b.mixer.update(0); }

  // ---- every frame
  update(dt) {
    dt = Math.min(dt, .1); this.clock += dt; const c = this.cast; if (!c) return; if (c === 'duo' && this.duo.now) { this.duo.update(dt); return; }
    if (c === 'falcon' || c === 'duo') { const h = this.falcon; if (h.update(dt)) h.root.translateZ(h.stride(this.#speed(h))); }
    if (c === 'pixie' || c === 'duo') { const p = this.pixie; if (p.update(dt)) p.root.translateZ(p.stride(this.#speed(p))); if (this.target.visible && this.clock > this.leave) this.target.visible = false; }
    if (c === 'june') { this.june.update(dt); this.june.root.translateZ(this.june.stride()); }
    if (c === 'kids' || c in KID) { const k = this.kids; if (k.update(dt)) k.travel(k.stride(this.#ride())); }
    const w = this.wish, h = c === 'falcon' ? this.falcon : this.pixie; if (!w) return; if (w.free) { if (h.move.loop && !h.trip && !h.shot) this.#again(w); } else if (h.now === w.loop) { this.steady += dt; if (this.steady >= w.after) this.#again(w); } else { this.steady = 0; if (h.move.loop && !h.queue.length && !h.trip && !h.shot) h.go(w.loop); }
  }
  #again(w) { this.wish = null; this.steady = 0; if (w.to) this.#go({ ...w.to }); else if (w.blade) this.#blade(); else if (w.door) this.#door(w.door, w.loop ? null : w.from); else this.#hero(this.cast === 'falcon' ? this.falcon : this.pixie, w.name, !!w.loop); this.#tell(); }
  #speed(h) { const m = h.move, M = h.moves; if (m.loop) this.pace = m.suits ?? 0; if (h === this.pixie) return m.suits ? m.suits * (h.form === 'berserk' ? 2 : 1) : /^(Run|Glide)Point$/.test(h.now) ? h.speed || 3 : 0; return m.loop ? this.pace : m.go ? m.go.at(-1)[1] > .5 ? M[m.to].suits : this.pace : h.now === 'FlySpin' ? this.pace || 5 : 0; } // metres a second. The scripts take their share of it while somebody brakes or speeds up
  #ride() { const k = this.kids, d = k.doing; if (this.scenic) return !d ? 0 : d.s.air ? d.name === 'FlyFast' ? 5 : 2.6 : d.s.speed ?? 0; const f = k[KID[this.cast]]; return this.air === 'FlyFast' ? 5 : this.air === 'FlySlow' ? 2.5 : f.move.speed ?? 0; }

  /** What the camera has to see just now: at = the middle, in the space of the stage, height and width in metres, yaw = the side it looks best from, in degrees (0 = from the front, negative = from their right). */
  get view() {
    const c = this.cast, V = (o, [x, y, h, w], up = 0, yaw = FRONT) => ({ at: new this.T.Vector3(o.position.x + x, o.position.y + y + up, o.position.z), height: h, width: w, yaw }); if (!c) return null;
    if (c === 'duo') { const v = this.duo.now ? this.duo.view : this.asked === 'duo.door' ? [.4, 1.35, 3.4, 6.2] : [0, 1.2, 3, 5.4]; return V(this.duo.root, v, 0, 0); }
    if (c === 'falcon') { const h = this.falcon, m = h.move, t = h.picture / m.pictures_a_second; let f = m.frame; for (const [at, g] of m.frames ?? []) if (t >= at) f = g; return V(h.root, f, m.lift && Math.max(...m.lift) > 1 ? 0 : h.height, m.loop && m.suits || m.go ? SIDE : FRONT); }
    if (c === 'pixie') { const h = this.pixie, m = h.move, up = m.lift && !m.loop ? Math.max(0, h.y - m.lift[h.picture]) : h.height, q = h.trip?.to.y, f = h.trip ? q > .25 && q < 2.4 ? [0, (q + 2.95) / 2, q + 3.3, 4.4] : [0, 1.45, 3.5, 3.5] : h.shot || this.target.visible ? [0, 1.12, 2.7, 3.8] : m.frame; return V(h.root, f, q > .25 && q < 2.4 && h.trip.stage !== 'out' ? 0 : up, m.loop && m.suits || m.travel || h.trip || h.shot || m.air ? SIDE : FRONT); }
    const F = this.info.frames, id = (this.asked ?? '').split('.')[1]; if (c === 'june') return V(this.june.root, F.june[this.june.now] ?? HERO, 0, this.june.move.speed ? SIDE : FRONT);
    const k = this.kids, n = this.scenic ? k.doing?.name : k[KID[c]].queue.length ? null : id, kind = this.scenic ? k.scenes[n]?.kind ?? 'together' : KID[c], f = F[kind][n] ?? F[kind][kind === 'bike' && k.wings ? 'WingsFolded' : 'rest'], lead = this.scenic ? k.scenes[n]?.bike ? k.bike : k.boy : k[KID[c]]; return V({ position: { x: lead.root.position.x, y: 0, z: lead.root.position.z + (f[4] ?? 0) } }, f, k.height, F.yaw[kind + '.' + n] ?? F.yaw[kind]);
  }
  // ---- sounds and news
  #wire(h, list, parts = list) { h.onSound = s => this.#sound(list, s, parts); h.onBed = b => this.onBed?.(b && { file: list.sounds[b.play][0], gain: b.gain, part: parts.loopParts?.[b.play] ?? null }); const old = h.onMove; h.onMove = (...a) => { old?.(...a); this.#tell(); }; }
  #sound(list, s, parts = list) { const files = list.sounds[s.play]; if (!files) return; const i = files.length > 1 ? ((this.last[s.play] ?? -1) + 1 + Math.floor(Math.random() * (files.length - 1))) % files.length : 0; this.last[s.play] = i; this.onSound?.({ file: files[i], gain: s.gain ?? 1, seconds: s.for ?? null, part: s.for ? parts.loopParts?.[s.play] ?? null : null, voice: s.play.startsWith('voice') }); }
  /** What is on: the clip or scene that plays now. */
  get playing() { const c = this.cast; return !c ? null : c === 'duo' ? this.duo.now ?? this.pixie.now : c === 'kids' || this.scenic && c in KID ? this.kids.doing?.name ?? this.kids.boy.now : c in KID ? this.kids[KID[c]].now : this[c].now; }
  #tell() { if (this.cast) this.onChange?.({ cast: this.cast, id: this.asked, clip: this.playing }); }
}
