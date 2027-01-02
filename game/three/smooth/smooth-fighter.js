// smooth-fighter.js: the bodies of Falcon EX, Pixie, June, Ivy, Selene and Ember in a match. The game says what happens, this moves the body. It plays no sounds and draws no shots, light or numbers: the game does those already.
//
//   const heroes = new SmoothFighters(THREE, { match });            // match = smooth-match.json, already parsed
//   await heroes.load('june-ranger', file => fetch(...).then(r => r.arrayBuffer()));   // both sizes of one hero, once
//   const june = heroes.make('june-ranger');                        // one for each player. { small: true } for a weak phone, { mirror: true } in a world whose x is turned round, { hide: /^shard/ } leaves out Pixie's floating splinters
//   scene.add(june.root);                                           // 1 unit = 1 metre, feet at 0, facing +z. Place, turn and scale root like any body
//   june.step(dt, now);                                             // every frame, see below
//   june.small = true;                                              // the far one, at any moment
//   june.look({ flash, dark, fade, tint, shine });                  // white flash 0..1, darker 0..1, see-through 1..0, colour of the weapon (a number or null), how much it shines
//   june.hand, june.barrel                                          // two empty places in the right hand for somebody else's weapon. hand: y runs along a blade or a staff. barrel: z looks where a gun looks, y is up
//   june.arms                                                       // empty places on the hero's own weapon, for the ornament of a weapon level: one on June's bow and Pixie's knife, two on Falcon EX's gauntlets
//   june.tip(new THREE.Vector3())                                   // where a shot starts now, in the world
//   june.top, june.seat                                             // how high the hero reaches (for the name), and how high the seat is in Ride and Sit
//   june.free();
//
// Berserk. The models hold both forms of each hero, and `rage` says which one it is:
//   june.step(dt, { move: 'berserk', rage: true });                 // the change, once. After it (or when it is cut short) just { rage: true } for as long as it lasts
//   june.step(dt, { move: 'calm' });                                // the way back, with rage off. Without this move the form fades back by itself in a third of a second, and the other way too
//   june.step(dt, { rage: true, move: 'maxultimate', hitAt });      // the ultimate of berserk: Storm at full power, Shattered dimension, Echo hunt, Toxic Tide, Sudden Death, Blue Hour
//   june.step(dt, { rage: true, speed, ultra: true });              // Pixie's ultra run; 'ultrastart' and 'ultrastop' are the moves before and after it
//   await heroes.beside('falcon-ex', get);                          // once, when Falcon EX or Pixie first goes berserk: the golden falcon, the broken sky. They come and go with the ultimate by themselves. Without them the ultimate plays alone
//   june.withOthers = false                                         // leaves them out for this body, for a weak phone
//   june.form                                                       // 0 = as always, 1 = berserk, between the two during the change
//   june.reach                                                      // [width, height] in metres of what has to fit in a picture now, for the flat styles: more during a big ultimate
//   ember.fires                                                     // where her fires are, for the body that is shown now: new Burn(…) in smooth-burn.js takes it. null for everybody else. body.bones[name] gives the bones
//   selene.floats                                                   // how many metres Selene is off the ground now: in berserk she doesn't walk. The body does it by itself, root stays on the ground. 0 for everybody else
//   filmAt(june, seconds)                                           // for the game's five-second film: how far the change is at that second. Give it as `at` with move: 'berserk'
//   huntPath(from, to, i, u)                                        // Echo hunt: where arrow i (0 to 8) is at u = 0..1 on its way. from and to are [x, y, z], and so is the answer
//
// now = {
//   speed, way      how fast the feet go over the ground in the body's own metres a second, and where to: 0 = ahead, a quarter turn = to the left
//   move, at, turn  what the body does: a word from match (blow1, blow2, blow3, wind, charge, blue, green, red, gold, ability, ultimate, dodge, swing, heavy, point, cast, ...) or the name of a move.
//                   at = how far it is, 0..1, where the game keeps the time; without it the move runs by itself. turn = any number that changes when the same move starts again
//   hitAt, fit      for a move that runs by itself: seconds until the game lets it work (it then lands at that moment and goes on at its own pace), or seconds for the whole of it
//   guard, stunned, scared, carry        true while it lasts
//   down, up        true while the hero lies there; up = 0..1 while they are being helped up, where the game keeps the time
//   air, jump       off the ground; jump = 0..1 through a jump, where the game keeps the time
//   water, climb, ride, sit, lie         swimming, metres a second up a ladder, on a wolf, on a seat, asleep
//   hold            'own' (from the start), 'other' (somebody else's weapon) or 'none' (put away)
//   hurt            any number that changes with a blow taken
//   talk, frozen                         true while it lasts
//   rage                                 true while the hero is in berserk: the other look, and the quicker run
//   ultra                                true while Pixie is in her ultra run
//   trick           'fire', 'ice' or 'poison': June's arrowhead stays lit
// }
import { smoothModel } from './smooth-model.js';
const LEGS = /^(hips|leg|shin|knee|foot|toe|hem|gown|wisp|on_wisps|off_feet|coat\d|pan\d|off_skirt|off_belt_hips|on_dress|on_bodice_hips|on_greaves)/, HANDFUL = /^(fingers|tips|thumb)R$/, WORLDLY = /^(arrow|fly|shard\d|hole\d|gun|ghost|fire[LRC]|stick)$/, { min, max, abs, sin, cos, PI } = Math, soft = x => (x = min(1, max(0, x)), x * x * (3 - 2 * x)), mix = (a, b, t) => a + (b - a) * t, Z = 10; // ten numbers for each bone: place, turn, size
const along = (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [a, p] = keys[i - 1], [b, q] = keys[i]; return p + (q - p) * (t - a) / (b - a || 1); } return keys[keys.length - 1][1]; };   // a value over time, in straight lines
/** How far the change into berserk is at this second of the game's film, 0..1. */
export const filmAt = (body, seconds) => { const b = body.info.berserk; return along(b.film, seconds) / body.info.moves[b.change].seconds; };
/** One of June's nine arrows on its way: they leave as a fan, go up and round, and come in from all sides at the same moment. */
export function huntPath(from, to, i, u, out = [0, 0, 0]) {
  const x = to[0] - from[0], z = to[2] - from[2], far = Math.hypot(x, z) || 1, fx = x / far, fz = z / far, fan = (i - 4) / 4, turn = Math.floor(i / 3) * 2.094 + i * .5 + .4, wide = min(1.9, .5 + far * .35), high = 1.3 + .3 * (i % 3) + min(1.2, far * .08), a = 1 - u, k = [a * a * a, 3 * a * a * u, 3 * a * u * u, u * u * u];
  const p = [[from[0], from[1], from[2]], [from[0] + fx * far * .3 - fz * fan * wide, from[1] + high, from[2] + fz * far * .3 + fx * fan * wide], [to[0] + sin(turn) * 1.5, to[1] + .6 + .5 * Math.floor(i / 3), to[2] + cos(turn) * 1.5], [to[0], to[1], to[2]]];
  for (let j = 0; j < 3; j++) out[j] = k[0] * p[0][j] + k[1] * p[1][j] + k[2] * p[2][j] + k[3] * p[3][j]; return out;
}

export class SmoothFighters {
  constructor(THREE, { match, material } = {}) { this.T = THREE; this.match = match; this.models = {}; this.material = material ?? (() => new THREE.MeshLambertMaterial({ vertexColors: true })); }
  /** Reads both sizes of one hero. get(file) gives the bytes. */
  async load(hero, get) { const m = this.match[hero]; if (!m) throw new Error('no smooth hero called ' + hero); return this.models[hero] ??= Promise.all([get(m.model), get(m.small)]).then(([a, b]) => { const big = smoothModel(this.T, a), small = smoothModel(this.T, b), at = new Map(big.names.map((n, i) => [n, i])); return this.models[hero] = { big, small, toBig: small.names.map(n => at.get(n)) }; }).catch(e => { delete this.models[hero]; throw e; }); }
  has(hero) { return !!this.models[hero]?.big; }
  /** What comes with the ultimate of berserk: the golden falcon, the broken sky. June needs nothing. */
  async beside(hero, get) { const b = this.match[hero]?.berserk?.beside; if (!b) return null; this.others ??= {}; return this.others[hero] ??= Promise.resolve(get(b.file)).then(x => this.others[hero] = smoothModel(this.T, x)).catch(e => { delete this.others[hero]; throw e; }); }
  make(hero, o = {}) { if (!this.has(hero)) throw new Error('load ' + hero + ' first'); return new SmoothFighter(this, hero, o); }
}

class SmoothFighter {
  constructor(set, hero, { small = false, mirror = false, hide } = {}) {
    const T = this.T = set.T, M = set.models[hero]; this.set = set; this.hero = hero; this.info = set.match[hero]; this.M = M; this.root = new T.Group(); this.inner = new T.Group(); this.root.add(this.inner); this.mirror = mirror; if (mirror) this.inner.scale.x = -1; this.names = M.big.names; this.i = Object.fromEntries(this.names.map((n, i) => [n, i])); this.n = this.names.length;
    this.legs = Uint8Array.from(this.names, n => LEGS.test(n) ? 1 : 0); this.fist = this.names.map((n, i) => HANDFUL.test(n) ? i : -1).filter(i => i >= 0); this.free3 = this.names.map((n, i) => WORLDLY.test(n) ? i : -1).filter(i => i >= 0); this.own = this.info.own.map(n => this.i[n]).filter(i => i !== undefined); this.never = hide ? this.names.map((n, i) => hide.test(n) ? i : -1).filter(i => i >= 0) : [];
    this.rest = new Float32Array(M.big.rest.flat()); this.pose = this.rest.slice(); this.was = this.rest.slice(); this.a = this.rest.slice(); this.b = this.rest.slice(); this.c = this.rest.slice(); this.hands = null;
    this.phase = 0; this.clock = 0; this.fade = 1; this.fadeFor = .14; this.label = ''; this.act = null; this.said = ''; this.wasDown = this.wasAir = false; this.rising = this.landing = null; this.airT = 0; this.hurtT = 9; this.hurtN = undefined; this.back = false; this.lean = 0; this.about = 0; this.floats = 0;
    const D = M.big.dress; this.parts = D ? [...Object.entries(D.off).map(([n, [a, b]]) => ({ i: this.i[n], a, b, on: false })), ...Object.entries(D.on).map(([n, [a, b, x]]) => ({ i: this.i[n], a, b, x, on: true }))] : []; this.skip = new Uint8Array(this.n); this.only = { on: this.kin(this.parts.filter(p => p.on)), off: this.kin(this.parts.filter(p => !p.on)) };
    this.uniforms = { sfFlash: { value: 0 }, sfDark: { value: 0 }, sfFade: { value: 1 }, sfTint: { value: new T.Color(1, 1, 1) }, sfTinted: { value: 0 }, sfShine: { value: 0 }, sfForm: { value: 0 }, sfHot: { value: new T.Color(this.info.berserk?.hot ?? '#ffffff') } }; this.form = 0; this.hand = new T.Group(); this.barrel = new T.Group(); this.arms = this.info.arms.map(() => new T.Group()); this.bodies = {}; this.q = [new T.Quaternion(), new T.Quaternion(), new T.Quaternion(), new T.Quaternion()]; this.v = [new T.Vector3(), new T.Vector3()]; this.small = small; this.write();
  }
  // ---- the two forms. The second colour runs over the body, and June's hood, hair and bandana come and go on bones of their own
  get form() { return this.isForm; }
  set form(f) { if (f === this.isForm) return; const { on, off } = this.only; for (const i of on) this.skip[i] = f === 0 ? 1 : 0; for (const i of off) this.skip[i] = f === 1 ? 1 : 0; this.isForm = f; this.uniforms.sfForm.value = f; }
  kin(parts) { const P = this.M.big.parent, top = new Set(parts.map(p => p.i)), all = []; for (let i = 0; i < this.n; i++) for (let p = i; p >= 0; p = P[p]) if (top.has(p)) { all.push(i); break; } return all; }
  clothe(pose) { const f = this.isForm; for (const { i, a, b, x, on } of this.parts) { const u = min(1, max(0, (f - a) / (b - a))), o = i * Z + 7; if (!on) { pose[o] = pose[o + 1] = pose[o + 2] = max(.001, 1 - soft(u)); } else if (x) { pose[o] = max(.001, u); pose[o + 1] = pose[o + 2] = u > 0 ? 1 : .001; } else pose[o] = pose[o + 1] = pose[o + 2] = u <= 0 ? .001 : u >= 1 ? 1 : soft(u) + .12 * sin(PI * u); } }
  // ---- the two sizes
  get small() { return this.isSmall; }
  set small(on) { on = !!on; if (this.isSmall === on) return; this.isSmall = on; const key = on ? 'small' : 'big', model = this.M[key]; if (!this.bodies[key]) { const m = this.dress(this.set.material(this.hero), model), b = model.body(m); this.bodies[key] = { ...b, model, from: on ? this.M.toBig : model.names.map((_, i) => i), via: on ? this.between(model) : null }; this.inner.add(b.root); } for (const k in this.bodies) this.bodies[k].root.visible = k === key; this.body = this.bodies[key];
    for (const k of ['hand', 'barrel']) { const g = this.info[k], h = this[k]; this.body.bones[g.bone].add(h); h.position.fromArray(g.at); h.quaternion.fromArray(g.turn); } this.info.arms.forEach((g, i) => { this.body.bones[g.bone].add(this.arms[i]); this.arms[i].position.fromArray(g.at); }); if (this.pose) this.write(); }
  get mesh() { return this.body.mesh; }
  get fires() { return this.info.fires?.[this.isSmall ? 'small' : 'big'] ?? null; }
  get bones() { return this.body.bones; }
  // the small body has fewer bones: where one in the middle of a cape or a braid is missing, the next one also makes that one's turn
  between(model) { const P = this.M.big.parent; return model.names.map((n, i) => { const up = model.parent[i] < 0 ? -1 : this.M.toBig[model.parent[i]], row = []; for (let p = P[this.M.toBig[i]]; p !== up && p >= 0; p = P[p]) row.unshift(p); return row.length ? [...row, this.M.toBig[i]] : null; }); }
  // the weapon, the parts that shine and the rest are told apart by a number in every point; colour, flash and shadow are then a matter of a few numbers
  dress(m, model) {
    const g = model.geometry; if (!g.attributes.sfPart) { const J = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array, n = J.length / 4, part = new Uint8Array(n), arms = new Set(model.names.map((x, i) => this.info.weapon.includes(x) ? i : -1)); for (let i = 0; i < n; i++) { let b = 0; for (let k = 1; k < 4; k++) if (W[i * 4 + k] > W[i * 4 + b]) b = k; if (arms.has(J[i * 4 + b])) part[i] = 1; } const [from, count] = model.parts.glow ?? [0, 0]; for (let i = from; i < from + count; i++) part[g.index.array[i]] = 2; g.setAttribute('sfPart', new this.T.BufferAttribute(part, 1)); }
    const before = m.onBeforeCompile, key = m.customProgramCacheKey?.bind(m); m.onBeforeCompile = (s, r) => { before?.call(m, s, r); Object.assign(s.uniforms, this.uniforms); s.vertexShader = 'attribute float sfPart; varying float vSfPart;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSfPart = sfPart;');
      if (model.coats) s.vertexShader = 'attribute vec4 color_1; uniform float sfForm; uniform vec3 sfHot;\n' + s.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n{ float on = smoothstep(0., .1, sfForm * 1.1 - color_1.a), turns = min(1., 9. * distance(vColor.rgb, color_1.rgb)); vColor.rgb = mix(vColor.rgb, color_1.rgb, on) + sfHot * 3. * turns * on * (1. - on); }');
      s.fragmentShader = 'uniform float sfFlash, sfDark, sfFade, sfTinted, sfShine; uniform vec3 sfTint; varying float vSfPart;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nfloat sfArm = step(.5, vSfPart) * step(vSfPart, 1.5), sfLit = step(1.5, vSfPart); { float l = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(diffuseColor.rgb, sfTint * (.35 + 1.1 * l), sfArm * sfTinted * .75); } diffuseColor.rgb *= 1. - .65 * sfDark; diffuseColor.a *= sfFade;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * sfLit * .7 * (1. - sfDark) + sfTint * sfArm * sfShine;').replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.), sfFlash);'); }; m.customProgramCacheKey = () => 'smooth-fighter' + (model.coats ? '-two' : '') + (key?.() ?? ''); return m;
  }
  look({ flash = 0, dark = 0, fade = 1, tint = null, shine = 0 } = {}) { const u = this.uniforms; u.sfFlash.value = flash; u.sfDark.value = dark; u.sfFade.value = fade; u.sfTinted.value = tint === null ? 0 : 1; if (tint !== null) u.sfTint.value.set(tint); u.sfShine.value = tint === null ? 0 : shine; for (const k in this.bodies) { const m = this.bodies[k].mesh.material, thin = fade < .999; if (m.transparent !== thin) { m.transparent = thin; m.needsUpdate = true; } } }

  // ---- reading a move at a moment
  sample(name, t, out) { const c = this.M.big.clips.get(name); out.set(this.rest); if (!c) return out; for (const k of c.tracks) { if (this.skip[k.bone]) continue; const T = k.times, V = k.values, n = T.length, z = k.path === 'rotation' ? 4 : 3, o = k.bone * Z + (z === 4 ? 3 : k.path === 'scale' ? 7 : 0); let i = k.at ?? 0; if (!(T[i] <= t && (i === n - 1 || t < T[i + 1]))) { let lo = 0, hi = n - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (T[m] <= t) lo = m; else hi = m - 1; } i = lo; k.at = i; }
      if (i === n - 1 || k.step || t <= T[0]) { for (let j = 0; j < z; j++) out[o + j] = V[i * z + j]; continue; } const f = (t - T[i]) / (T[i + 1] - T[i]), p = i * z; if (z === 3) { for (let j = 0; j < 3; j++) out[o + j] = V[p + j] + (V[p + 3 + j] - V[p + j]) * f; continue; } turnBetween(out, o, V, p, V, p + 4, f); } return out; }
  blend(A, B, f, out) { for (let i = 0; i < this.n; i++) { const o = i * Z; for (let j = 0; j < 3; j++) { out[o + j] = A[o + j] + (B[o + j] - A[o + j]) * f; out[o + 7 + j] = A[o + 7 + j] + (B[o + 7 + j] - A[o + 7 + j]) * f; } turnBetween(out, o + 3, A, o + 3, B, o + 3, f); } return out; }

  // ---- one frame
  step(dt, now = {}) {
    if (now.frozen) return; dt = min(dt, .1); this.clock += dt; const I = this.info, C = I.moves, v = max(0, now.speed ?? 0), other = now.hold === 'other'; let bare = now.hold === 'none'; let way = now.way ?? 0; if (this.mirror) way = -way; way = Math.atan2(sin(way), cos(way));
    // -- things that last
    if (now.hurt !== this.hurtN) { if (this.hurtN !== undefined && now.hurt !== undefined) this.hurtT = 0; this.hurtN = now.hurt; } else this.hurtT += dt;
    if (now.down) { this.rising = null; this.wasDown = true; } else if (this.wasDown) { this.wasDown = false; this.rising = { t: 0 }; }
    if (now.air && !this.wasAir) { this.airT = 0; this.landing = null; } if (!now.air && this.wasAir) this.landing = { t: C[I.jump].air?.[1] ?? 0 }; this.wasAir = !!now.air; if (now.air) this.airT += dt;
    // -- the move that was asked for
    let act = null; const word = now.move ? `${now.move}|${now.turn ?? ''}|${other}` : ''; if (word !== this.said) { this.said = word; this.act = now.move ? this.begin(now.move, other) : null; }
    if (this.act) { const a = this.act, m = C[a.clip]; if (now.at !== undefined && a.timed !== false) a.t = this.timed(a, m, now.at); else { a.t += dt * (now.hitAt && m.hit && a.t < m.hit ? min(3, max(.4, m.hit / now.hitAt)) : now.fit ? a.sec / now.fit : 1); if (a.t >= m.seconds) { if (m.then) { a.t = 0; a.clip = m.then; } else if (m.loop) a.t %= m.seconds; else a.over = true; } } if (a.over && now.move === 'holster') bare = true; if (!a.over) act = { clip: a.clip, t: min(a.t, C[a.clip].seconds), whole: C[a.clip].whole || a.kind === 'dodge', quick: a.kind === 'blow' ? .05 : a.kind === 'dodge' ? .06 : .12, back: a.kind === 'dodge' && C[a.clip].dashBack }; }
    if (!act && this.hurtT < (C[I.hurt].seconds * .75) && !now.down && !now.lie) act = { clip: I.hurt, t: this.hurtT, quick: .04 };
    // -- where the body is
    let base, moving = false; const loop = (clip, rate = 1) => { const s = C[clip].seconds; this.loops ??= {}; const t = this.loops[clip] = ((this.loops[clip] ?? 0) + dt * rate) % s; return { clip, t: t < 0 ? t + s : t }; };
    if (now.down) { if (this.downKey !== 1) { this.downKey = 1; this.downT = 0; } this.downT += dt; const s = C[I.down].seconds; base = this.downT < s ? { clip: I.down, t: this.downT } : loop(C[I.down].then); act = null; }
    else { this.downKey = 0;
      if (this.rising) { const m = C[I.getUp]; if (now.up !== undefined) this.rising.t = now.up * m.seconds; else this.rising.t += dt; if (this.rising.t >= m.seconds || v > .4 && now.up === undefined || act) this.rising = null; else base = { clip: I.getUp, t: this.rising.t }; }
      if (base) ; else if (now.lie) { base = loop('Lie'); act = null; } else if (now.sit) base = loop('Sit'), moving = true; else if (now.ride) base = loop('Ride'), moving = true;
      else if (now.climb !== undefined && now.climb !== null && now.climb !== false) { base = loop('Climb', now.climb / C.Climb.climb); act = act?.whole ? null : act; moving = true; }
      else if (now.water) { base = v > .25 ? loop('Swim', min(1.6, max(.7, v / C.Swim.speed))) : loop('Tread'); moving = v <= .25; if (act && v > .25) act.whole = true; }
      else if (now.air) { const [a0, a1] = C[I.jump].air; if (now.jump !== undefined) base = { clip: I.jump, t: mix(a0, a1, now.jump) }; else { const t = a0 + this.airT; base = t < a0 + (a1 - a0) * .6 ? { clip: I.jump, t } : loop('Fall'); } moving = true; }
      else if (v > .12) { base = this.walk(dt, v, !!now.rage, now.ultra); moving = true; this.landing = null; }
      else if (this.landing && !act) { this.landing.t += dt; if (this.landing.t >= C[I.jump].seconds) this.landing = null; else base = { clip: I.jump, t: this.landing.t }; }
      if (!act) { const lasting = now.stunned ? 'Stunned' : now.guard ? 'Guard' : now.scared ? 'Scared' : now.carry ? 'Carry' : null; if (lasting) act = { ...loop(lasting), quick: lasting === 'Guard' ? .09 : .16, whole: lasting === 'Stunned' }; }
      base ??= loop(other ? 'Armed' : bare ? I.rest : I.stand); }
    if (act) act.whole ||= !moving; const alone = act?.whole, A = this.a;
    // -- the pose
    if (alone) this.sample(act.clip, act.t, A); else { if (base.with) { this.sample(base.clip, base.t, this.b); this.sample(base.with, base.withT, this.c); this.blend(this.b, this.c, base.f, A); } else this.sample(base.clip, base.t, A);
      if (base.gait) this.sideways(A, way, dt); if (act) this.above(A, this.sample(act.clip, act.t, this.b)); }
    // somebody else's weapon needs a closed hand, whatever the arm does
    const top = act ?? base; if (other && !I.closed.includes(top.clip)) { this.hands ??= this.sample('Armed', 0, new Float32Array(this.rest.length)); for (const i of this.fist) A.copyWithin(i * Z + 3, i * Z + 3, i * Z + 3), A.set(this.hands.subarray(i * Z + 3, i * Z + 7), i * Z + 3); }
    if (other || bare && !C[top.clip].shows || C[top.clip].hides) for (const i of this.own) A.fill(.001, i * Z + 7, i * Z + 10);
    for (const i of this.never) A.fill(.001, i * Z + 7, i * Z + 10);
    if (now.talk && I.mouths.length) { const open = sin(this.clock * 23) + sin(this.clock * 14.3) > .2; for (const m of I.mouths) A.fill((open ? m === I.says : m === I.mouths[0]) ? 1 : .001, this.i[m] * Z + 7, this.i[m] * Z + 10); }
    if (now.trick && I.tricks[now.trick]) A.fill(1, this.i[I.tricks[now.trick]] * Z + 7, this.i[I.tricks[now.trick]] * Z + 10);
    if (now.rage) for (const k of I.rage) A.fill(1, this.i[k] * Z + 7, this.i[k] * Z + 10);
    // -- from the last pose into this one
    const label = alone ? act.clip : `${base.with ? 'gait' + (base.quick ?? '') : base.clip}+${act?.clip ?? ''}`; if (label !== this.label) { const quick = this.label ? act?.quick ?? (now.down ? .1 : .15) : 0; this.was.set(this.pose); this.fade = 0; this.fadeFor = this.seamless(this.label, label) ? 0 : quick; this.label = label; }
    this.fade += dt; const f = this.fadeFor > 0 ? soft(this.fade / this.fadeFor) : 1; if (f < 1) this.blend(this.was, A, f, this.pose); else this.pose.set(A);
    // a back flip goes away from the danger: the body turns its back to where it goes
    const about = act?.back ? PI : 0; this.about += (about - this.about) * min(1, dt * 30); this.inner.rotation.y = this.about; this.now = top.clip; this.hover(dt, now, top.clip); this.turns(dt, act, !!now.rage); this.write(); this.company(act);
  }
  // the form of this moment: during the change it follows the move, otherwise it goes where rage says, quickly
  turns(dt, act, rage) { const B = this.info.berserk; if (!B) return; const keys = act && B.turn[act.clip]; if (keys) this.form = along(keys, act.t); else { const to = rage ? 1 : 0, f = this.isForm; if (f !== to) this.form = abs(to - f) < dt * 3 ? to : f + Math.sign(to - f) * dt * 3; } }
  // Selene in berserk: off the ground, but not where she lies, sits, rides, climbs, swims or kneels
  hover(dt, now, clip) { const h = this.info.berserk?.float; if (!h) return; const low = now.down || now.lie || now.sit || now.ride || now.water || now.air || now.climb !== undefined && now.climb !== null && now.climb !== false || clip === this.info.getUp, to = low ? 0 : h * soft(this.isForm * 1.6 - .6); this.floats += (to - this.floats) * (1 - Math.exp(-dt * 7)); if (abs(to - this.floats) < .001) this.floats = to; this.inner.position.y = this.floats; }
  // the golden falcon or the broken sky, in time with the move
  company(act) { const b = this.info.berserk?.beside, m = b && this.set.others?.[this.hero], on = !!(m?.clips && act?.clip === b.with && this.withOthers !== false); if (this.other) this.other.root.visible = on; if (!on) return; this.other ??= this.bring(m, b); this.other.root.visible = true; const c = m.clips.get(b.with); for (const k of c.tracks) { const T = k.times, V = k.values, n = T.length, z = k.path === 'rotation' ? 4 : 3, o = this.other.list[k.bone]; let i = 0; while (i < n - 1 && T[i + 1] <= act.t) i++; const j = min(n - 1, i + 1), f = k.step || j === i || act.t <= T[i] ? 0 : (act.t - T[i]) / (T[j] - T[i]); if (z === 4) { turnBetween(this.four ??= [0, 0, 0, 1], 0, V, i * 4, V, j * 4, f); o.quaternion.fromArray(this.four); } else (k.path === 'scale' ? o.scale : o.position).set(mix(V[i * 3], V[j * 3], f), mix(V[i * 3 + 1], V[j * 3 + 1], f), mix(V[i * 3 + 2], V[j * 3 + 2], f)); } }
  bring(m, b) { const T = this.T, set = { vertexColors: true }, material = b.lit ? new T.MeshLambertMaterial({ ...set, emissive: b.lit }) : new T.MeshBasicMaterial(set), o = m.body(material); o.mesh.boundingSphere.radius = 5; o.mesh.boundingBox = null; o.mesh.frustumCulled = false; this.inner.add(o.root); return o; }
  // a hold follows its own beginning without a seam
  seamless(a, b) { const m = this.info.moves; return m[a]?.then === b; }
  begin(word, other) { const I = this.info; let clip = I.words[word] ?? word, kind = /^(blow|swing|heavy|point|cast)/.test(word) ? 'blow' : word === 'dodge' ? 'dodge' : word === 'wind' ? 'wind' : ''; if (other && I.others[word]) { clip = I.others[word]; } if (Array.isArray(clip)) { this.rounds ??= {}; const k = this.rounds[word] = ((this.rounds[word] ?? -1) + 1) % clip.length; clip = clip[k]; } if (!I.moves[clip]) { console.warn('smooth heroes: no move called ' + word); return null; } return { clip, t: 0, kind, sec: I.moves[clip].seconds }; }
  // the game's own time, 0..1, to the time of the move: a blow lands when the game says so
  timed(a, m, at) { at = min(1, max(0, at)); if (a.kind === 'wind') return .055 * at; if (a.kind === 'dodge') { const [x, y] = m.dash; return mix(x * .6, y, at); } if (a.kind === 'blow' && m.hit) { const land = this.info.land; return at < land ? m.hit * at / land : mix(m.hit, m.seconds, (at - land) / (1 - land)); } return at * m.seconds; }
  walk(dt, v, rage, ultra) { const B = this.info.berserk; if (rage && B) { const r = this.info.run, q = ultra && B.ultra ? B.ultra : B.run, from = r.speed * 1.05; if (ultra && B.ultra || v > from) { const g = ultra && B.ultra ? 1 : soft((v - from) / (q.speed * .85 - from)), stride = mix(r.speed * r.seconds, q.speed * q.seconds, g); this.phase = (this.phase + dt * min(3.6, v / stride) * (this.back ? -1 : 1) + 1) % 1; return { clip: r.clip, t: this.phase * r.seconds, with: q.clip, withT: this.phase * q.seconds, f: g, gait: true, quick: ultra && B.ultra ? '!!' : '!' }; } }
    const { walk: w, run: r } = this.info, hi = r.speed * .62, lo = w.speed * 1.6 < hi ? w.speed * 1.6 : hi * .7, f = soft((v - lo) / (hi - lo)), stride = mix(w.speed * w.seconds, r.speed * r.seconds, f), beat = min(3.4, v / stride); this.phase = (this.phase + dt * beat * (this.back ? -1 : 1) + 1) % 1; return { clip: w.clip, t: this.phase * w.seconds, with: r.clip, withT: this.phase * r.seconds, f, gait: true }; }
  // legs that go another way than the chest looks: the hips turn part of the way, the legs the rest, the chest stays. Backwards is the same step, played the other way round
  sideways(A, way, dt) { const far = abs(way); if (this.back ? far < 1.45 : far > 1.75) this.back = !this.back; let to = this.back ? way - Math.sign(way || 1) * PI : way; this.lean += (to - this.lean) * min(1, dt * 14); const y = this.lean; if (abs(y) < .01) return; const [H, S, q, up] = this.q, h = this.i.hips * Z, s = this.i.spine * Z, part = max(-.8, min(.8, y * .55)), left = y - part; up.set(0, sin(part / 2), 0, cos(part / 2)); H.fromArray(A, h + 3); S.fromArray(A, s + 3).premultiply(H); H.premultiply(up); H.toArray(A, h + 3); S.premultiply(q.copy(H).invert()).toArray(A, s + 3); const c = cos(part), d = sin(part), x = A[h], z = A[h + 2]; A[h] = c * x + d * z; A[h + 2] = c * z - d * x;
    up.set(0, sin(left / 2), 0, cos(left / 2)); q.copy(H).invert().multiply(up).multiply(H); for (const k of ['legL', 'legR']) { const o = this.i[k] * Z; S.fromArray(A, o + 3).premultiply(q).toArray(A, o + 3); } }
  // the upper body of one move on the legs of another: the chest looks where the move wants it, the hips go on walking
  above(A, B) { const [H, S, q, r] = this.q, [p, o] = this.v, h = this.i.hips * Z, s = this.i.spine * Z; H.fromArray(A, h + 3); q.fromArray(B, h + 3); S.fromArray(B, s + 3).premultiply(q); const chest = r.copy(S), turn = q.copy(H).invert(); S.premultiply(turn); for (let i = 0; i < this.n; i++) if (!this.legs[i]) { const k = i * Z; for (let j = 0; j < Z; j++) A[k + j] = B[k + j]; } S.toArray(A, s + 3);
    // what floats beside the body hangs on the hips in the file: keep it beside the chest
    if (this.free3.length) { const Hb = this.q[0].fromArray(B, h + 3), T = this.T; this.m ??= [new T.Matrix4(), new T.Matrix4(), new T.Matrix4(), new T.Vector3(1, 1, 1)]; const [m1, m2, m3, one] = this.m; void chest; m1.compose(p.fromArray(B, s), S.fromArray(B, s + 3), one); m2.compose(p.fromArray(A, s), S.fromArray(A, s + 3), one).multiply(m1.invert()); void Hb; for (const i of this.free3) { const k = i * Z; m3.compose(p.fromArray(A, k), S.fromArray(A, k + 3), one).premultiply(m2); m3.decompose(p, S, o); p.toArray(A, k); S.toArray(A, k + 3); } } }
  write() { if (!this.body) return; const { list, from, via } = this.body, P = this.pose; if (this.parts.length) this.clothe(P); for (let i = 0; i < list.length; i++) { const o = from[i] * Z, b = list[i]; b.position.set(P[o], P[o + 1], P[o + 2]); b.quaternion.set(P[o + 3], P[o + 4], P[o + 5], P[o + 6]); b.scale.set(P[o + 7], P[o + 8], P[o + 9]); if (via?.[i]) this.join(via[i], b); } }
  join(row, b) { const P = this.pose, T = this.T, [p, s] = this.v, q = this.q[3]; this.j ??= [new T.Matrix4(), new T.Matrix4()]; const [A, B] = this.j; row.forEach((k, n) => { const o = k * Z; B.compose(p.fromArray(P, o), q.fromArray(P, o + 3), s.fromArray(P, o + 7)); n ? A.multiply(B) : A.copy(B); }); A.decompose(b.position, b.quaternion, b.scale); }

  // ---- what the game wants to know
  tip(out) { const t = this.info.tips[this.now] ?? this.info.tips.any, b = this.body.bones[t.bone] ?? this.body.bones.handR; b.updateWorldMatrix(true, false); return out.fromArray(t.at).applyMatrix4(b.matrixWorld); }
  /** How high the seat is over the feet in metres, for a wolf or a chair: put root so much lower than the seat. */
  get seat() { return this.info.seats[this.now] ?? 0; }
  get top() { const b = this.info.berserk; return mix(this.info.top, b?.top ?? this.info.top, this.isForm) + this.floats; }
  get reach() { const B = this.info.berserk?.reach, R = this.info.reach; return (R && this.isForm < .01 ? R[this.now] : B?.[this.now] ?? B?.any) ?? [2.6, 2.3]; }
  free() { this.root.removeFromParent(); for (const k in this.bodies) { this.bodies[k].mesh.material.dispose(); this.bodies[k].mesh.skeleton.dispose(); } this.other?.mesh.material.dispose(); this.other?.mesh.skeleton.dispose(); this.other = null; this.bodies = {}; this.body = null; }
}

// the short way round from one turn to another, all numbers in long lists
function turnBetween(out, o, A, a, B, b, f) { const d = A[a] * B[b] + A[a + 1] * B[b + 1] + A[a + 2] * B[b + 2] + A[a + 3] * B[b + 3], s = d < 0 ? -1 : 1; let g = 1 - f, h = f * s; if (d * s < .95) { const w = Math.acos(Math.min(1, d * s)), k = 1 / Math.sin(w); g = Math.sin((1 - f) * w) * k; h = Math.sin(f * w) * k * s; } let x = A[a] * g + B[b] * h, y = A[a + 1] * g + B[b + 1] * h, z = A[a + 2] * g + B[b + 2] * h, w = A[a + 3] * g + B[b + 3] * h; const l = 1 / Math.hypot(x, y, z, w); out[o] = x * l; out[o + 1] = y * l; out[o + 2] = z * l; out[o + 3] = w * l; }
