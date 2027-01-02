// smooth-falcon-ex.js: Falcon EX with his dark red stage, his 22 buttons, the wind he throws, and his golden berserk form.
// Made from the page's own file by build/scripts.mjs. The stage uses it; nothing here needs to be called by hand.
import { smoothBerserk } from './smooth-berserk.js';
import { smoothWind } from './smooth-wind.js';
export function smoothFalconEX(THREE, { V3, ease, toon, lights, light }) {
const { along, coats, cue, Flames } = smoothBerserk(THREE);
const { Wind, BLUE, GREEN, RED, gold } = smoothWind(THREE);
// berserk: attack speed +2 is twice as fast, movement speed +1 half as fast again; his run is another one then
const FAST = /^(Attack\w*|Charge|Held\w+|Dive\w*|Ultimate)$/, QUICK = /^(Walk|Dodge|Jump)$/, TURN = { ToBerserk: [[.475, 0], [.738, .05], [1.107, .13], [1.4, .16], [1.45, .34], [1.768, 1]], FromBerserk: [[.345, 1], [.582, .9], [1.079, .12], [1.225, .05], [1.5, 0]] };

return function room({ more, gltf, bones, moves: list, sound, camera, still, keep, look, widen, tell, changed }) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#5f1424'); scene.fog = new THREE.Fog('#5f1424', 9, 16); lights(scene, { back: '#7fb8ff', power: 1.4, ground: '#5b2a3a' });
  // the floor: tiles drawn in code, which slide under him when he walks or runs
  const R = 1.9, tile = (() => { const n = 128, d = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const e = Math.min(x, y, n - 1 - x, n - 1 - y), c = e < 2 ? [98, 18, 36] : e < 4 ? [160, 46, 66] : (x >> 6) === (y >> 6) ? [140, 34, 52] : [134, 30, 47]; d.set([...c, 255], (y * n + x) * 4); } const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(R * 2, R * 2); t.offset.set(.5 - R, .5 - R); t.needsUpdate = true; return t; })();
  const floor = new THREE.Mesh(new THREE.CircleGeometry(R, 72).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: tile })), rim = new THREE.Mesh(new THREE.RingGeometry(R, R + .04, 72).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffdf87' })); floor.receiveShadow = true; scene.add(floor, rim);
  // embers, square like the ones on the card
  const N = 72, seed = Array.from({ length: N }, (_, i) => [Math.sin(i * 12.99) * 43758.5 % 1, Math.sin(i * 78.23) * 12543.1 % 1, Math.abs(Math.sin(i * 37.7) * 9631.7 % 1)]), embers = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: '#ff9a3c', size: .05, transparent: true, opacity: .85 }));
  embers.geometry.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(N * 3), 3)); embers.frustumCulled = false; scene.add(embers);
  const drift = t => { const p = embers.geometry.attributes.position; seed.forEach(([x, z, y], i) => { const a = x * Math.PI * 3, r = 1.5 + Math.abs(z) * 1.7; p.setXYZ(i, Math.sin(a) * r + Math.sin(t * .5 + i) * .08, (y * 3.4 + t * (.05 + y * .07)) % 3.4, Math.cos(a) * r); }); p.needsUpdate = true; };
  const halo = (() => { const n = 64, d = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const r = Math.min(1, Math.hypot(x - 31.5, y - 31.5) / 31.5), v = (1 - r) ** 2; d.set([255 * v, 255 * v, 255 * v, 255], (y * n + x) * 4); } const t = new THREE.DataTexture(d, n, n); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
  const glowAt = (bone, x, y, z, w, h, k) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, fog: false, color: '#1cafff', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: k })); s.position.set(x, y, z); s.scale.set(w, h, 1); bone.add(s); return s; };

  // ---- him
  const root = new THREE.Group(), wind = new Wind(scene), act = {}, mixer = new THREE.AnimationMixer(gltf.scene); let windMat = null; scene.add(root); root.add(gltf.scene);
  const form = { value: 0 }, coatOf = [], flames = new Flames(scene, { outer: '#ffa51f', inner: '#fff3b0', spark: '#ffe27a', light: '#ffc14a', aura: '#ffa51f' }); let raging = false, bump = 0, pace1 = 1;
  const parts = []; gltf.scene.traverse(o => { if (o.isSkinnedMesh) parts.push(o); }); for (const p of parts) { coatOf.push(p); if (p.material.name === 'armour') { toon(p, { keep, fog: false }); coats(p.material, form, '#ffcf5a'); continue; } p.material.toneMapped = p.material.fog = false; coats(p.material, form, '#ffcf5a'); if (p.material.name === 'wind') { p.renderOrder = 2; p.material.side = THREE.DoubleSide; windMat = p.material; } }
  for (const c of gltf.animations) act[c.name] = mixer.clipAction(c);
  const glows = [glowAt(bones.handL, .07, -.1, 0, .66, .66, .8), glowAt(bones.handR, -.07, -.1, 0, .66, .66, .8), glowAt(bones.head, 0, .16, .34, .8, .42, .5)];

  // ---- playing a move: a row of clips, one after the other, then back to what he was doing
  const part = (t, [a, b]) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  let live = [], cur = null, queue = [], base = 'FightStance', doing = null, next = null, combo = 0, comboAt = -9, held = 0, clock = 0, rushT = 0, go = 0; const FEET = new V3();
  const HOVER = [0, 1.15, -.75], PLACES = [[-1, .55], [1, .5], [0, 0]], LEVEL = [['#ff5d4a', RED, 4], ['#35e07c', GREEN, 2], ['#3d8bff', BLUE, 1.2], ['#1cafff', '#8df1ff', 0]], tint = new THREE.Color('#ffffff'), glowTint = new THREE.Color('#1cafff');
  const charge = secs => [{ clip: 'Charge' }, { clip: 'ChargeHold', secs, fade: .04 }], big = { y: 1.45, h: 3.9, w: 3.9 }, tall = { y: 1.25, h: 3.3, w: 3.3 }, far = { y: .95, z: .6, h: 2.7, w: 3.1 }, high = { y: 1.15, h: 2.9, w: 2.2 }, huge = { y: 2.25, h: 5.2, w: 5.2, far: 15 };
  let left = true, soon = false; const COMBO = ['Attack', 'AttackKick', 'AttackClap'], BLOW = /^Attack/; // first click a straight punch, right and left in turn; then a kick; then the clap
  // button -> [group, words on the button, the clips, what the line at the bottom says]. The words in quotes are what he says in the game while he waits
  const swap = c => raging && c === 'Run' ? 'RunFast' : c, pace = c => c in TURN ? pace1 : !raging ? 1 : FAST.test(c) ? 2 : QUICK.test(c) ? 1.5 : 1;
  const MOVES = {
    Stance: ['Move', 'Stance', null, 'Both gauntlets on, turbines spinning.'], Idle: ['Move', 'Idle', null, 'Gauntlets off, standing by.'], Walk: ['Move', 'Walk', null, 'At ease, the cape behind him.'], Run: ['Move', 'Run', null, 'Flat out, with the wind streaming past.'], Dodge: ['Move', 'Dash', () => [{ clip: 'Dodge' }], 'A dash on a burst of wind.'], Jump: ['Move', 'Jump', () => [{ clip: 'Jump' }], 'Up and down on the spot.'],
    Punch: ['Fight', 'Punch', () => { if (!combo) left = !left; return [{ clip: combo ? COMBO[combo] : left ? 'AttackLeft' : 'Attack', fade: .05 }]; }, () => ['Wind punch. Press again for the kick.', 'Wind kick. Press again for the clap.', 'Wind clap, the last of the three.'][combo]],
    Feathers: ['Fight', 'Hold blue', () => [...charge(.3), { clip: 'HeldBlue', fade: .03 }], 'Three gusts of wind.'], Blade: ['Fight', 'Hold green', () => [...charge(1.15), { clip: 'HeldGreen', fade: .03 }], 'Three stronger gusts.'], Tornado: ['Fight', 'Hold red', () => [...charge(3.2), { clip: 'HeldRed', fade: .03 }], 'The three strongest gusts.'],
    Dive: ['Ability', 'Falcon Dive', () => [{ clip: 'DiveUp' }, { clip: 'DiveHover', secs: .5, fade: .08 }, { clip: 'Dive', place: 0, fade: .08 }, { clip: 'Dive', place: 1, fade: 0 }, { clip: 'DiveLast', place: 2, fade: 0 }], 'Up, then three dives, one after the other.'], Storm: ['Ability', 'Falcon storm', () => [{ clip: 'Ultimate' }], 'His ultimate: a storm all round him.'],
    MaxStorm: ['Berserk', 'Storm at full power', () => [{ clip: 'MaxStorm', fade: .12 }], 'The golden falcon rises out of the storm and flies.'],
    Hit: ['React', 'Take a hit', () => [{ clip: 'Hit', fade: .04 }], 'He rocks back and stays up.'], Fall: ['React', 'Go down', () => [{ clip: 'Downed', fade: .05 }, { clip: 'DownedHold', fade: .08 }], 'Down on one knee, waiting for help.'], GetUp: ['React', 'Get up', () => [{ clip: 'GetUp', fade: .1 }], 'Back on his feet.'], Cheer: ['React', 'Cheer', () => [{ clip: 'Cheer', fade: .15 }], 'One gauntlet in the air.'],
    Show: ['Waiting', 'Show off', () => [{ clip: 'IdleShow', fade: .2 }], '“The left one is Liberty. So is the right one.”'], March: ['Waiting', 'March', () => [{ clip: 'IdleMarch', fade: .15 }], '“I salute this tree. It stands tall.”'], Jacks: ['Waiting', 'Star jumps', () => [{ clip: 'IdleJacks', fade: .15 }], '“At ease. That is an order. To me.”'], Box: ['Waiting', 'Shadow box', () => [{ clip: 'IdleBox', fade: .15 }], 'He boxes with the air and wins.'], Gauntlets: ['Waiting', 'Check gauntlets', () => [{ clip: 'IdleGauntlets', fade: .2 }], 'A look at both turbines.'],
  };
  const BASE = { Stance: 'FightStance', Idle: 'Idle', Walk: 'Walk', Run: 'Run' }, isDown = () => cur?.clip === 'Downed' || cur?.clip === 'DownedHold', inAir = () => (/^Dive/.test(cur?.clip ?? '') || cur?.clip === 'Jump') && cur.t < cur.dur, groups = {}; for (const [k, [g, words]] of Object.entries(MOVES)) (groups[g] ??= []).push([k, words]);
  function press(k) {
    if (k === 'Punch' && BLOW.test(cur.clip) && cur.t < .4) { soon = true; return; } soon = false; // the next blow starts when this one has landed
    if (inAir()) { next = k; return; } // he lands first
    if (isDown() && k !== 'GetUp') { if (k === 'Fall') return; next = k; k = 'GetUp'; } else next = null;
    if (k in BASE) { tell(MOVES[k][1], MOVES[k][3]); const to = BASE[k], from = cur?.clip, stood = ['Idle', 'Walk', 'Run'].includes(base); if (to === base && !doing) return; queue = to === 'Idle' && !stood ? [{ clip: 'Holster', fade: .1 }] : to === 'FightStance' && stood && from !== 'FightStance' ? [{ clip: 'Draw', fade: .12 }] : []; base = to; doing = null; widen(null); return step(); }
    if (k === 'Punch') { combo = clock - comboAt < 1.3 ? (combo + 1) % 3 : 0; comboAt = clock; }
    const [group, words, clips, say] = MOVES[k]; queue = k === 'GetUp' && !isDown() ? [{ clip: 'Downed', fade: .05 }, { clip: 'DownedHold', secs: 1.1, fade: .08 }, ...clips()] : clips(); doing = { k }; tell(words, typeof say === 'function' ? say() : say);
    base = k === 'Cheer' || group === 'Waiting' ? 'Idle' : 'FightStance'; widen(k === 'Dive' ? big : k === 'Storm' ? tall : k === 'MaxStorm' ? huge : group === 'Fight' ? far : ['Jump', 'Jacks'].includes(k) ? high : null); if (k === 'Dive') PLACES.forEach(([x, z], i) => later(.35 + i * .06, () => wind.mark([x, 0, z], 1.3 + i * .8))); step();
  }
  let waits = []; const later = (s, f) => waits.push([s, f]);
  function step(over = 0) { // on to the next clip in the row
    let q = queue.shift(); if (!q) { if (next) { const k = next; next = null; doing = null; return press(k); } if (doing) { doing = null; later(1, () => { if (!doing) widen(null); }); } q = { clip: swap(base), fade: cur && list.moves[cur.clip].to === base ? .1 : .22 }; }
    if (q.clip in TURN) { raging = q.clip === 'ToBerserk'; gold.on = raging; } const m = list.moves[q.clip], a = act[q.clip]; if (q.clip === 'MaxStorm') letFly(); let e = live.find(l => l.a === a); a.reset(); a.setLoop(m.loop ? THREE.LoopRepeat : THREE.LoopOnce); a.clampWhenFinished = true; a.play(); if (!e) live.push(e = { a, w: 0 });
    const fade = q.fade ?? .1; if (!fade || live.length === 1 || !cur) { for (const l of live) if (l !== e) l.a.stop(); live = [e]; e.w = 1; } for (const l of live) l.a.setEffectiveWeight(l.w);
    if (!/^Charge/.test(q.clip) && !/^Held/.test(q.clip)) held = 0; cur = { ...q, m, e, fade: fade || 1e-3, t: 0, dur: q.secs ?? (m.loop ? Infinity : m.seconds), at: root.position.toArray() }; if (q.clip === 'FightStance' || q.clip === 'Idle') root.rotation.y = 0;
    sound.setBed(m.bed); a.time = over; changed();
  }
  // ---- berserk. on = gold, or blue again; how.now: at once, without the change; how.pace: how quickly the change plays (the film asks for five seconds)
  function turn(on, how = {}) {
    if (how.now) { raging = gold.on = on; form.value = on ? 1 : 0; flames.power = on ? 1 : 0; const half = cur.clip in TURN || queue.some(q => q.clip in TURN); if (half || cur.clip === (on ? 'Run' : 'RunFast') || (!on && cur.clip === 'MaxStorm')) { queue = []; doing = next = null; if (half || cur.clip === 'MaxStorm') { root.position.set(0, 0, 0); widen(null); } step(); } return changed(); }
    pace1 = how.pace ?? 1; const stood = ['Idle', 'Walk', 'Run'].includes(base); soon = false; next = null; queue = how.pace ? [] : isDown() ? [{ clip: 'GetUp', fade: .1 }] : stood && !doing ? [{ clip: 'Draw', fade: .12 }] : []; queue.push({ clip: on ? 'ToBerserk' : 'FromBerserk', fade: how.pace ? 0 : .12 }); base = 'FightStance'; doing = { k: 'Turn' }; root.position.set(0, 0, 0); tell(...(on ? ['Berserk', 'All the way to gold.'] : ['Calm again', 'He shakes the gold off.'])); widen(tall); step();
  }
  // the golden falcon: a second model with a clip of the same length, fetched the first time he turns gold
  let falcon = null, falconAct = null, falconMix = null, gone = false;
  let here = false; async function fetchFalcon() { if (falcon) return; falcon = new THREE.Group(); falcon.visible = false; try { const g = await more('smooth-golden-falcon.glb'); if (gone) return; const parts = []; g.scene.traverse(o => parts.push(o)); parts.forEach(o => { if (o.isMesh) { o.frustumCulled = false; if (o.isSkinnedMesh) toon(o, { fog: false, line: .012, ink: '#5a2c05' }); o.material.emissive?.set('#8a5200'); } }); falcon.add(g.scene); scene.add(falcon); falconMix = new THREE.AnimationMixer(g.scene); falconAct = falconMix.clipAction(g.animations[0]); falconAct.setLoop(THREE.LoopOnce); falconAct.clampWhenFinished = true; if (cur?.clip === 'MaxStorm') letFly(); } catch (e) { console.warn('the golden falcon stays away', e); } here = true; }
  function letFly() { if (!falconAct) return; falconAct.reset().play(); falconAct.time = cur?.clip === 'MaxStorm' ? cur.t : 0; falcon.visible = true; }
  const stormSize = s => along([[0, 0], [.4, .45], [1.25, .62], [1.6, .4], [1.75, .95], [3.9, 1.02], [4.2, 1.35], [4.75, 1.6]], s);
  const hand = n => bones['hand' + n].localToWorld(new V3(n === 'L' ? .08 : -.08, -.12, 0)).toArray(), ahead = (n, z = .12) => { const p = hand(n); p[2] += z; return p; };
  // Gale Burst, his held attack in the game (Z-344): three gusts side by side
  const burst = reach => { for (const s of [-.3, 0, .3]) wind.gust([s * .8, .92, .5], s, reach); };
  // what is seen at which moment of a clip
  const SEEN = {
    Attack: [[.12, () => wind.gust(ahead('R'))]], AttackLeft: [[.12, () => wind.gust(ahead('L'))]], AttackKick: [[.13, () => { const p = bones.footR.getWorldPosition(new V3()); wind.gust([p.x, p.y + .05, p.z + .2], 0, 2.6); }]],
    AttackClap: [[.14, () => { const p = ahead('R', .1); p[0] = 0; wind.star(p, camera, .34, '#8df1ff'); wind.gust(p, 0, 3); wind.gust([-.12, p[1], p[2]], -.2, 2.6); wind.gust([.12, p[1], p[2]], .2, 2.6); wind.ring([0, 0, .3], 1.1); }]],
    IdleShow: [[2.05, () => wind.hearts([-.42, 1.35, .25])], [3.3, () => wind.hearts([.42, 1.35, .25])]], IdleBox: [[.4, () => wind.gust(ahead('L'), 0, .8)], [.7, () => wind.gust(ahead('L'), 0, .8)], [1.02, () => wind.gust(ahead('R'), 0, 1.2)], [2.01, () => wind.star(hand('R'), camera, .26)]],
    HeldBlue: [[.1, () => burst(2.3)]], HeldGreen: [[.22, () => burst(2.8)]], HeldRed: [[.54, () => burst(3.4)], [.54, () => wind.ring([0, 0, .7], .7, RED)]],
    Dodge: [[.1, () => { for (let i = 0; i < 6; i++) wind.rush([(i % 3 - 1) * .42, .35 + i * .2, .9 - i * .1], .9); }]], Jump: [[.24, () => wind.ring([0, 0, 0], .7)], [.89, () => wind.ring([0, 0, 0], .55)]],
    DiveUp: [[.3, () => { wind.ring([0, 0, 0], 1); wind.chips([0, 0, 0], 8, .7); }], [.32, () => wind.fall([0, 1.6, -.4], [0, .1, 0])]],
    Dive: [[.1, () => { const [x, z] = PLACES[cur.place]; wind.fall([HOVER[0], HOVER[1] + .8, HOVER[2]], [x, .3, z]); }], [.36, () => { const [x, z] = PLACES[cur.place], p = [x, 0, z]; wind.ring(p, .85); wind.chips(p); wind.star([x, .22, z + .35], camera, .42); }]],
    DiveLast: [[.12, () => wind.fall([HOVER[0], HOVER[1] + .8, HOVER[2]], [0, .3, 0])], [.4, () => { const p = [0, 0, 0]; wind.ring(p, 1.1, '#8df1ff', .6); wind.chips(p, 22, 1.4); wind.star([0, .25, .4], camera, .62); }]],
    Ultimate: [[.05, () => wind.gather([0, .85, .35], '#8df1ff')], [.3, () => wind.gather([0, .85, .35], BLUE)], [.74, () => { wind.storm([0, 0, 0], 1.15); wind.ring([0, 0, 0], 1.8); wind.chips([0, 0, 0], 20, 1.5); }], [1.0, () => wind.ring([0, 0, 0], 1.8, BLUE)], [1.25, () => wind.ring([0, 0, 0], 1.8)]],
    ToBerserk: [[.5, () => wind.gather([0, .9, .3], BLUE)], [.95, () => wind.gather([0, .9, .3], BLUE)], [.6, () => wind.chips([0, 0, 0], 5, .5)], [1.1, () => wind.chips([0, 0, 0], 7, .7)], [1.45, () => { wind.ring([0, 0, 0], 2.2, '#ffdf6b', .7); wind.ring([0, 0, 0], 1.7, '#ffab2e', .7, .1); wind.ring([0, .85, 0], 1.3, '#fff8dc', .5, .05); wind.chips([0, 0, 0], 24, 1.6); wind.star([0, 1.0, -.6], camera, 1.25, '#ffdf6b', true); bump = .9; }], [2.75, () => wind.ring([0, 0, 0], .9, '#ffdf6b')]],
    FromBerserk: [[.66, () => wind.chips([0, .5, 0], 8, .8)], [.9, () => wind.chips([0, .5, 0], 8, .9)], [1.15, () => { wind.ring([0, 0, 0], .9, '#8df1ff'); }]],
    MaxStorm: [[.4, () => wind.gather([0, .9, .35], '#8df1ff')], [.7, () => { wind.bigStorm(4.85, stormSize); wind.ring([0, 0, 0], 1.4); wind.chips([0, 0, 0], 12, 1); }], [2.1, () => { wind.ring([0, 0, 0], 2.8, BLUE, .7); wind.ring([0, 1.9, 0], 2, '#dffcff', .6, .06); wind.star([0, 2, -.9], camera, 1.7, '#ffdf6b', true); wind.chips([0, 0, 0], 26, 1.9); bump = 1; }], [2.85, () => { wind.ring([0, 0, 0], 2.9, BLUE, .7); bump = .5; }], [3.56, () => { wind.ring([0, 0, 0], 2.9, BLUE, .7); bump = .5; }], [4.27, () => { wind.star([0, 1.9, -.9], camera, 1.5, '#ffdf6b', true); for (let i = 0; i < 7; i++) wind.rush([(i % 4 - 1.5) * .6, 1 + i * .32, 3.4 - i * .1], 1.6); wind.wall([0, 0, 0], 2.6); bump = 1; }], [5.56, () => { wind.ring([0, 0, 0], .9); wind.chips([0, 0, 0], 6, .6); }]],
    RunFast: [[0, () => wind.chips([.1, 0, -.1], 4, .6)], [.28, () => wind.chips([-.1, 0, -.1], 4, .6)]],
    Hit: [[.02, () => wind.star([.05, .95, .32], camera, .4)]], Downed: [[.02, () => wind.star([.05, .95, .32], camera, .42)]], Draw: [[.3, () => wind.ring([0, 0, 0], .6)]], Cheer: [[.3, () => wind.gather(hand('R'), '#8df1ff')]],
    Run: [[0, () => wind.chips([.1, 0, -.1], 3, .4)], [.325, () => wind.chips([-.1, 0, -.1], 3, .4)]],
  };
  const between = (t, a, b, secs, loop) => { if (!loop) return a <= t && t < b; for (let n = Math.floor(a / secs); n * secs + t < b; n++) if (n * secs + t >= a) return n + 1; return 0; };
  function place() { // the clips stay on the spot, so the page lifts him, drops him and brings him back
    const { clip, t, m, at } = cur, p = root.position, go = (a, b, k) => p.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k); let yaw = 0;
    if (clip === 'Jump') { const k = part(t, m.air); go(at, [0, 0, 0], ease(k)); p.y = 4 * m.rise * k * (1 - k); }
    else if (clip === 'DiveUp') go(at, HOVER, 1 - (1 - part(t, m.air)) ** 2.4); else if (clip === 'DiveHover') { go(at, HOVER, 1); p.y += .03 * Math.sin(t * 5); }
    else if (/^Dive/.test(clip)) { const [x, z] = PLACES[cur.place], k = part(t, m.down), u = m.up ? part(t, m.up) : 0; go(HOVER, [x, 0, z], k ** 1.7); if (u) go([x, 0, z], HOVER, 1 - (1 - u) ** 2); yaw = Math.atan2(x - HOVER[0], z - HOVER[2]) * ease(t / .1) * (m.up ? 1 - ease((t - .5) / .25) : 1); }
    else go(p.toArray(), [0, 0, 0], .15); root.rotation.y = yaw;
  }
  function run(raw) {
    const dt = raw * pace(cur.clip); clock += raw; for (const w of waits) w[0] -= raw; for (const w of waits.filter(w => w[0] <= 0)) w[1](); waits = waits.filter(w => w[0] > 0);
    const c = cur, a = c.t, b = Math.min(c.t + dt, c.dur); c.t = b; const e = c.e; if (e.w < 1) { const w = Math.min(1, e.w + raw / c.fade), f = e.w < 1 ? (1 - w) / (1 - e.w) : 0; for (const l of live) if (l !== e) { l.w *= f; l.a.setEffectiveWeight(l.w); } e.w = w; e.a.setEffectiveWeight(w); if (w === 1) { for (const l of live) if (l !== e) l.a.stop(); live = [e]; } }
    mixer.update(dt); place(); root.updateMatrixWorld(true);
    for (const s of c.m.sounds) { const [at, skip] = cue(s, pace(c.clip)), n = between(at, a, b, c.m.seconds, c.m.loop); if (n && !(s.once && n > 1) && Math.random() < (s.chance ?? 1)) sound.play(s, skip); } for (const [t, f] of SEEN[c.clip] ?? []) if (between(t, a, b, c.m.seconds, c.m.loop)) f();
    if (/^Charge/.test(c.clip)) { const was = LEVEL.findIndex(l => held >= l[2]); held += dt; const is = LEVEL.findIndex(l => held >= l[2]); if (is !== was) wind.star(hand('R'), camera, .24, LEVEL[is][0]); if (Math.floor(held / .22) !== Math.floor((held - dt) / .22)) wind.gather(hand('R'), LEVEL[is][1]); }
    const lv = LEVEL[held ? LEVEL.findIndex(l => held >= l[2]) : 3], k = 1 - Math.exp(-raw * 14); glowTint.lerp(new THREE.Color(raging && lv[2] === 0 ? '#ffb52e' : lv[0]), k); tint.lerp(new THREE.Color(held >= 1.2 ? lv[1] : '#ffffff'), k); windMat?.color.copy(tint);
    const v = c.clip === 'Dodge' ? (b > c.m.dash[0] && b < c.m.dash[1] ? 3.2 : 0) : c.m.speed ?? 0; if (v) tile.offset.y -= v * dt * e.w; go += (v - go) * Math.min(1, raw * 10);
    if (c.clip in TURN) form.value = along(TURN[c.clip], b); else form.value = raging ? 1 : 0; const fire = c.clip === 'ToBerserk' ? along([[.5, 0], [1.1, .5], [1.4, .2], [1.45, 2.2], [2.2, 1.7], [2.9, 1]], b) : c.clip === 'FromBerserk' ? along([[0, 1], [.1, 1], [.2, .5], [.3, .9], [.4, .3], [.55, 0]], b) : raging ? (c.clip === 'MaxStorm' ? 1.4 : 1) : 0; flames.power += (fire - flames.power) * Math.min(1, raw * 14); flames.lean = Math.min(3, go * .35); bones.hips.getWorldPosition(FEET); flames.update(raw, FEET.setY(0), camera); if (raging && !falcon) fetchFalcon(); bump = Math.max(0, bump - raw * 1.8);
    if (falcon?.visible && falconMix) { falconMix.update(dt); if (c.clip !== 'MaxStorm') falcon.visible = false; }
    if (/^Run/.test(c.clip) && (rushT += dt) > (raging ? .07 : .13)) { rushT = 0; const q = Math.random(); wind.rush([(q > .5 ? 1 : -1) * (.45 + q * .5), .3 + Math.random() * 1.3, 1], .8); }
    if (soon && b >= .42) { soon = false; press('Punch'); } else if (b >= c.dur && c === cur) step(a + dt - c.dur);
  }
  step(); drift(0);
  return {
    scene, groups, press, turn, hero: root, only: ['MaxStorm'], form: () => raging, ready: () => !raging || here, turning: () => cur.clip in TURN || queue.some(q => q.clip in TURN), pace: on => list.moves[on ? 'ToBerserk' : 'FromBerserk'].seconds, shake: () => bump, near: ['Stance', 'Idle', 'Gauntlets'],
    views: { Turned: { yaw: -32, up: 7 }, Front: { yaw: 0, up: 7 }, Side: { yaw: -90, up: 5 }, Back: { yaw: 172, up: 9 }, Helmet: { yaw: -34, up: 4, at: 'head', off: [0, .16, .06], h: 1.16, w: 1.12 }, Gauntlet: { yaw: 66, up: 10, at: 'handL', off: [.02, .02, .06], h: .8, w: .84 } },
    start: () => tell('Stance', MOVES.Stance[3]), key: () => doing?.k ?? Object.keys(BASE).find(k => BASE[k] === base), resting: () => !doing && !queue.length,
    step(d, dt, ms) {
      if (d) { wind.update(d); run(d); } if (!still) drift(ms / 1000);
      glows[2].material.color.set(form.value > .5 ? '#ffd27a' : '#1cafff'); glows.forEach((s, i) => { const w = i < 2 ? Math.min(1.5, bones[i ? 'windR' : 'windL'].scale.x) : 1; s.material.opacity = Math.min(1, (i < 2 ? .2 + .6 * w : .42) * (1 + .14 * Math.sin(clock * 7.85 + i * 2))); if (i < 2) { s.material.color.copy(glowTint); s.scale.setScalar(.56 + .1 * w + Math.min(.35, held * .12)); } });
    },
    before() { const d = camera.position.length(); scene.fog.near = Math.max(9, d + 4); scene.fog.far = scene.fog.near + 7; }, // the dark begins behind him, however far back the camera is
    leave: () => { gone = true; gold.on = false; mixer.stopAllAction(); falconMix?.stopAllAction(); wind.clear(); },
  };
}
}
