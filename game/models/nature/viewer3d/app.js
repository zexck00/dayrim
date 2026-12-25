import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

{
// key, name, light it opens with, sprite size on the page (CSS pixels per sprite pixel), large sprites?, camera direction for one piece
const SETS = [
  { key: 'land', name: 'River valley', light: 0 },
  { key: 'trees', name: 'Trees', light: 0, high: 0.38, zoom: 1 / 4, dir: [0.4, 0.22, 1] },
  { key: 'hills', name: 'Hills', light: 0, zoom: 1 / 3, dir: [0.5, 0.55, 1] },
  { key: 'waterfalls', name: 'Waterfalls', light: 0, high: 0.6, zoom: 1 / 3, dir: [0.55, 0.5, 1] },
  { key: 'rivers', name: 'Rivers', light: 0, zoom: 1 / 3, dir: [0.4, 0.8, 1] },
  { key: 'plants', name: 'Grass and bushes', light: 0, high: 0.5, zoom: 1, dir: [0.4, 0.35, 1] },
  { key: 'pebbles', name: 'Pebbles', light: 0, zoom: 1 / 2, large: true, dir: [0.4, 0.75, 1] },
  { key: 'rocks', name: 'Rocks', light: 0, high: 0.5, zoom: 1 / 2, dir: [0.45, 0.3, 1] },
  { key: 'cutwood', name: 'Cut wood', light: 0, zoom: 1, dir: [0.5, 0.45, 1] },
  { key: 'branches', name: 'Branches', light: 0, zoom: 1 / 2, large: true, dir: [0.4, 0.7, 1] },
  { key: 'insects', name: 'Insects', light: 0, zoom: 1, large: true, dir: [0.5, 0.65, 1] },
  { key: 'moons', name: 'Moon', light: 2, zoom: 1 / 2, sky: true },
  { key: 'suns', name: 'Sun', light: 0, zoom: 1 / 2, sky: true },
  { key: 'planets', name: 'Planets', light: 2, zoom: 1 / 2, sky: true },
  { key: 'stars', name: 'Stars', light: 2, zoom: 1 / 2, sky: true },
  { key: 'clouds', name: 'Clouds', light: 0, zoom: 1 / 2, sky: true },
];
// the valley: a chain of water pieces joined at their connectors, and everything around it [set, piece, x, z, turn, scale, y, only day (1) or night (2)]
const CHAIN = [['waterfalls', 'ThunderFall'], ['rivers', 'Winding'], ['rivers', 'LakeEnd']];
const LAND = [
  ['hills', 'SpiralHill', -46, 32, 0.4], ['hills', 'SaddleHill', 47, 30, 1.1], ['hills', 'LookoutPeak', -62, -42, 0.6], ['hills', 'MeadowKnoll', 40, 72, 0.5],
  ['trees', 'GreatOak', -33, 78, 0], ['trees', 'WeepingWillow', 27, 60, 1], ['trees', 'CherryBlossom', -18, 58, 0], ['trees', 'CherryBlossom', 27, 88, 2], ['trees', 'AutumnMaple', -21, 27, 2], ['trees', 'AutumnMaple', 22, 36, 1],
  ['trees', 'MountainSpruce', -27, 8, 0], ['trees', 'MountainSpruce', -32, 14, 2], ['trees', 'MountainSpruce', 27, 8, 1], ['trees', 'MountainSpruce', 33, 2, 3], ['trees', 'MountainSpruce', 29, -6, 2], ['trees', 'GiantRedwood', 45, -8, 0], ['trees', 'GiantRedwood', 58, -18, 1, 0.85], ['trees', 'GiantRedwood', 74, 0, 2, 0.9],
  ['trees', 'SilverBirch', -20, 45, 0], ['trees', 'SilverBirch', 23, 46, 1], ['trees', 'AppleTree', -36, 95, 0], ['trees', 'AppleTree', -41, 89, 2],
  ['plants', 'RoundBush', -15.5, 51, 0], ['plants', 'RoseBush', 21, 70, 0], ['plants', 'BerryBush', -25, 67, 1], ['plants', 'TallGrass', 17, 59, 0], ['plants', 'TallGrass', -14, 62, 1], ['rocks', 'MossyBoulder', -26, 100, 0.5], ['rocks', 'BalancedRocks', 25, 79, 0], ['cutwood', 'LogPile', -27, 86, 0.6],
  ['clouds', 'LongCloud', 34, -90, 0, 2.2, 47], ['clouds', 'PuffCloud', -8, -80, 0, 2.6, 50], ['clouds', 'TowerCloud', 92, -90, 0, 2.2, 36],
  ['suns', 'GoldenSun', -52, -120, 0, 1.3, 52, 1], ['moons', 'CrescentMoon', -52, -120, 0.3, 2.2, 50, 2],
];
const LIGHTS = [
  { name: 'Day', top: 0x4fb0ee, low: 0xcdeefd, sun: 0xfff4dc, k: 2.6, hemi: 1.15, hs: 0xdff2ff, hg: 0x7c9a5a, dir: [0.55, 1, 0.65], grass: 0x8bc766, bloom: 0 },
  { name: 'Sunset', top: 0x5667b8, low: 0xffb98a, sun: 0xffa562, k: 2.4, hemi: 0.75, hs: 0xffd3c0, hg: 0x6b6a58, dir: [-0.9, 0.55, 0.6], grass: 0x9ab35c, bloom: 0.25 },
  { name: 'Night', top: 0x0b1036, low: 0x2c3a78, sun: 0x9db4ff, k: 0.9, hemi: 0.5, hs: 0x8fa2ff, hg: 0x26304a, dir: [-0.5, 1, 0.6], grass: 0x4f7a5c, bloom: 0.55 },
];

const $ = id => document.getElementById(id), rad = THREE.MathUtils.degToRad, V3 = THREE.Vector3;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const stage = $('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.5 : 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.domElement.setAttribute('aria-label', '3D view');
stage.prepend(renderer.domElement);

const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, 0.1, 4000);
const controls = new OrbitControls(camera, renderer.domElement); controls.enableDamping = true;
let composer = null, bloom = null;
const hemi = new THREE.HemisphereLight(0xffffff, 0x88aa66, 1), sun = new THREE.DirectionalLight(0xffffff, 2);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004;
scene.add(hemi, sun, sun.target); scene.fog = new THREE.Fog(0xffffff, 100, 1000);

// sky dome, small background stars for the night, and the ground
const domeGeo = new THREE.SphereGeometry(1, 32, 24), dome = new THREE.Mesh(domeGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false }));
domeGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(domeGeo.attributes.position.count * 3), 3)); dome.renderOrder = -2; dome.frustumCulled = false; scene.add(dome);
const dots = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: 0xcfd8ff, size: 2, sizeAttenuation: false, fog: false, depthWrite: false, transparent: true, opacity: 0.75 }));
{ const p = []; for (let i = 0; i < 420; i++) { const a = i * 2.39996, y = 0.02 + 0.97 * ((i * 0.618) % 1), r = Math.sqrt(1 - y * y); p.push(Math.cos(a) * r, i % 3 ? y : -y, Math.sin(a) * r); } dots.geometry.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); dots.renderOrder = -1; dots.frustumCulled = false; scene.add(dots); }
const ground = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshStandardMaterial({ roughness: 1 }));
ground.rotation.x = -Math.PI / 2; ground.position.y = -0.012; ground.receiveShadow = true; scene.add(ground);

// a 1.7 m person, to show the size of things
const person = new THREE.Group();
{ const part = (g, c, y) => { const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 })); m.position.y = y; m.castShadow = true; person.add(m); };
  part(new THREE.CylinderGeometry(0.17, 0.2, 0.8, 16), 0x2f4a8a, 0.4); part(new THREE.CylinderGeometry(0.2, 0.19, 0.6, 16), 0xe8663c, 1.1); part(new THREE.SphereGeometry(0.16, 20, 14), 0xf2c49a, 1.54); scene.add(person); }

// ---------------------------------------------------------------- loading
const loader = new GLTFLoader(), files = new Map(), lists = new Map();
const json = u => fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); });
const once = (map, k, make) => { if (!map.has(k)) map.set(k, make().catch(e => { map.delete(k); throw e; })); return map.get(k); };
const list = key => once(lists, 'all', () => json('models/sets.json')).then(d => d[key]);
const model = (key, id) => once(files, `${key}/${id}`, () => loader.loadAsync(`models/${key}/${id}.glb`));
const sides = /water|foam|ripple|spray|streak|ring|glow|corona|ray/i;
async function piece(key, id) {   // a copy of a model with its own animation player
  const P = (await list(key)).pieces.find(p => p.id === id), g = await model(key, id), root = g.scene.clone(true);
  root.traverse(o => { if (o.isMesh) { o.castShadow = P.mount !== 'sky' && !sides.test(o.name); o.receiveShadow = P.mount !== 'sky'; o.frustumCulled = !o.morphTargetInfluences; } });
  const u = { P, mixer: new THREE.AnimationMixer(root), clips: g.animations, on: new Map(), held: new Map(), resting: new Set() }; root.userData.play = u;
  u.mixer.addEventListener('finished', e => ended(root, e.action));
  if (!still) for (const a of P.animations) if (a.loop && ![...u.on.values()].some(x => shares(x.getClip(), clipOf(u, a.name)))) startLoop(u, a.name, 0);
  return root;
}

// ---------------------------------------------------------------- animations
const clipOf = (u, n) => THREE.AnimationClip.findByName(u.clips, n);
const shares = (a, b) => a.tracks.some(t => b.tracks.some(x => x.name === t.name));
const comesBack = c => c.tracks.every(t => { const n = t.getValueSize(), v = t.values; for (let i = 0; i < n; i++) if (Math.abs(v[i] - v[v.length - n + i]) > 1e-3) return false; return true; });
function startLoop(u, n, fade = 0.25) { const a = u.mixer.clipAction(clipOf(u, n)); a.reset().setLoop(THREE.LoopRepeat, Infinity).setEffectiveWeight(1); if (fade) a.fadeIn(fade); else a.time = Math.random() * a.getClip().duration; a.play(); u.on.set(n, a); }
function stopLoop(u, n) { u.on.get(n).fadeOut(0.25); u.on.delete(n); }
function ended(root, act) {   // a one-time clip is over: go back to the loop it interrupted, unless it ends in a new pose
  const u = root.userData.play, c = act.getClip(); if (!comesBack(c)) return;
  act.fadeOut(0.3); u.held.delete(c.name);
  for (const n of [...u.resting]) if (shares(clipOf(u, n), c)) { u.resting.delete(n); startLoop(u, n, 0.3); }
  buildActs();
}
function press(root, name, loop) {
  const u = root.userData.play, clip = clipOf(u, name); if (!clip) return;
  if (loop && u.on.has(name)) { stopLoop(u, name); return; }
  for (const [n, a] of [...u.held]) if (shares(a.getClip(), clip)) { a.stop(); u.held.delete(n); }
  for (const n of [...u.on.keys()]) if (n !== name && shares(clipOf(u, n), clip)) { stopLoop(u, n); if (!loop) u.resting.add(n); }
  if (loop) { u.resting.clear(); startLoop(u, name); return; }
  const a = u.mixer.clipAction(clip); a.reset().setLoop(THREE.LoopOnce, 1).setEffectiveWeight(1); a.clampWhenFinished = true; if (u.resting.size) a.fadeIn(0.15); a.play(); u.held.set(name, a);
}

// ---------------------------------------------------------------- building the views
const st = { set: 0, piece: -1, light: 0, picked: false, turned: true }, views = new Map();
let view = null;   // the group on show: { g, roots, box, sky }
const S = () => SETS[st.set], boxOf = p => new THREE.Box3(new V3(...p.bboxMin), new V3(...p.bboxMax));
const status = t => { $('loading').hidden = !t; $('loading').textContent = t || ''; };

function rowsOf(pieces, sky) {   // small ones in front, large ones behind; returns a place for each piece
  const wide = Math.sqrt(pieces.reduce((s, p) => s + p.size.width * (sky ? p.size.height : p.size.depth) * 1.5, 0)) * (stage.clientWidth < stage.clientHeight ? 1 : 1.9);
  const gap = 0.12 * Math.max(...pieces.map(p => p.size.width)), rows = [[]]; let w = 0;
  pieces.forEach((p, i) => { if (w && w + p.size.width > wide) { rows.push([]); w = 0; } rows.at(-1).push(i); w += p.size.width + gap; });
  const at = []; let far = 0;
  for (const r of rows) {
    const deep = Math.max(...r.map(i => sky ? pieces[i].size.height : pieces[i].size.depth)), tot = r.reduce((s, i) => s + pieces[i].size.width, 0) + gap * (r.length - 1); let x = -tot / 2;
    for (const i of r) { const p = pieces[i], b = p.bboxMin, c = p.bboxMax; at[i] = sky ? new V3(x - b[0], -far - deep / 2 - (b[1] + c[1]) / 2, 0) : new V3(x - b[0], 0, -far - deep / 2 - (b[2] + c[2]) / 2); x += p.size.width + gap; }
    far += deep + gap;
  }
  return at;
}
async function showSet(key) {
  let v = views.get(key);
  if (!v) {
    const { pieces } = await list(key), at = rowsOf(pieces, S().sky), g = new THREE.Group(); let n = 0;
    v = { g, roots: [], pieces, at, sky: S().sky, box: new THREE.Box3() }; views.set(key, v);
    pieces.forEach((p, i) => v.box.union(boxOf(p).translate(at[i])));
    v.ready = Promise.all(pieces.map(async (p, i) => { const r = await piece(key, p.id); r.position.copy(at[i]); v.roots[i] = r; r.visible = st.piece < 0 || st.piece === i || view !== v; g.add(r); n++; v.note = n < pieces.length ? `Loading ${n} of ${pieces.length}` : ''; if (view === v) { status(v.note); if (i === st.piece) buildActs(); } }))
      .catch(e => { views.delete(key); if (view === v) status('Some models did not load. Tap the set to try again.'); console.error(e); });
    v.note = `Loading 0 of ${pieces.length}`;
  }
  if (S().key !== key) return;
  use(v);
}
async function showLand() {
  let v = views.get('land');
  if (!v) {
    const g = new THREE.Group(); v = { g, roots: [], land: true, box: new THREE.Box3(new V3(-52, 0, 0), new V3(52, 22, 104)), note: 'Loading the valley…' }; views.set('land', v); use(v);
    const all = CHAIN.length + LAND.length; let n = 0; const tick = () => { n++; v.note = n < all ? `Loading the valley, ${n} of ${all}` : ''; if (view === v) status(v.note); };
    try {
      const turn = d => Math.atan2(d[0], d[2]), up = new V3(0, 1, 0); let last = null;
      const water = Promise.all(CHAIN.map(([s, id]) => piece(s, id).then(r => { tick(); return r; }))).then(rs => rs.forEach(r => {   // join each piece to the one before, end to end
        const c = r.userData.play.P.connectors;
        if (last) { const a = last.userData.play.P.connectors.out; r.rotation.y = last.rotation.y + turn(a.direction) - turn(c.in.direction); r.position.copy(new V3(...a.position).applyAxisAngle(up, last.rotation.y)).add(last.position).sub(new V3(...c.in.position).applyAxisAngle(up, r.rotation.y)); }
        last = r; v.roots.push(r); g.add(r);
      }));
      await Promise.all([water, ...LAND.map(async ([s, id, x, z, a = 0, k = 1, y = 0, when = 0]) => { const r = await piece(s, id); r.position.set(x, y, z); r.rotation.y = a; r.scale.setScalar(k); r.userData.when = when; r.visible = !when || (when === 2) === (st.light === 2); v.roots.push(r); g.add(r); tick(); })]);
    } catch (e) { views.delete('land'); if (view === v) status('The valley did not load. Tap River valley to try again.'); console.error(e); }
    if (view === v) buildActs();
    return;
  }
  use(v);
}
function use(v) {
  if (view && view !== v) scene.remove(view.g);
  view = v; scene.add(v.g); status(v.note); pick(st.piece);
}
function pick(i) {
  st.piece = i; const P = i >= 0 ? view.pieces[i] : null;
  if (view.pieces) view.roots.forEach((r, k) => { r.visible = i < 0 || k === i; });
  const box = P ? boxOf(P).translate(view.at[i]) : view.box.clone();
  if (!view.sky) box.min.y = Math.max(0, box.min.y);
  const size = box.getSize(new V3()), big = Math.max(size.x, size.y, size.z);
  person.visible = !view.sky && !S().large && big > 1;
  if (view.land) person.position.set(20, 0, 93);
  else person.position.set(box.min.x - 0.35 - 0.03 * size.x, 0, P ? box.min.z + size.z * 0.62 : box.max.z);
  if (person.visible && !view.land) box.expandByPoint(person.position.clone().add(new V3(-0.3, 1.8, 0)));
  frame(box, view.land ? [0.3, 0.16, 1] : view.sky ? (P ? [0.22, 0.06, 1] : [0, 0, 1]) : P ? S().dir : [0, S().high ?? 0.75, 1]);
  text(P); chipsOn('pieces', i + 1); buildActs();
}
let goal = null;
function frame(box, d) {   // moves the camera so that the whole box fits
  const c = box.getCenter(new V3()), dir = new V3(...d).normalize(), right = new V3().crossVectors(new V3(0, 1, 0), dir).normalize(), up = new V3().crossVectors(dir, right);
  const ty = Math.tan(rad(camera.fov / 2)) * 0.96, tx = ty * camera.aspect; let far = 0;
  for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) { const p = new V3(x, y, z).sub(c), t = p.dot(dir); far = Math.max(far, t + Math.abs(p.dot(right)) / tx, t + Math.abs(p.dot(up)) / ty); }
  const r = box.getSize(new V3()).length() / 2;
  if (st.piece >= 0) far *= 0.9;
  if (view.land) { c.set(0, 8, 34); far = camera.aspect < 1 ? 118 : 100; }
  goal = { t: c, p: c.clone().addScaledVector(dir, far) };
  if (!camera.userData.set) { camera.position.copy(goal.p); controls.target.copy(goal.t); camera.userData.set = true; }
  camera.near = Math.max(0.005, far / 400); camera.far = Math.max(3000, far * 30); camera.updateProjectionMatrix();
  controls.minDistance = far * 0.12; controls.maxDistance = view.land ? 320 : far * 4; controls.maxPolarAngle = view.sky ? Math.PI : Math.PI * 0.49;
  const R = r * (view.land ? 1.35 : 1.25), sh = sun.shadow.camera; Object.assign(sh, { left: -R, right: R, top: R, bottom: -R, near: R * 0.1, far: R * 7 }); sh.updateProjectionMatrix();
  sun.userData = { c: view.land ? new V3(0, 0, 30) : c, R }; sun.shadow.normalBias = R * 0.0016; ground.visible = !view.sky; ground.scale.setScalar(Math.max(900, far * 12)); scene.fog.near = Math.max(120, far * 1.6); scene.fog.far = Math.max(800, far * 7);
  lights();
}
function lights() {
  const L = LIGHTS[st.light], top = new THREE.Color(L.top), low = new THREE.Color(L.low), c = new THREE.Color(), pos = domeGeo.attributes.position, col = domeGeo.attributes.color;
  for (let i = 0; i < pos.count; i++) { c.copy(low).lerp(top, Math.pow(Math.max(0, pos.getY(i)), 0.6)); col.setXYZ(i, c.r, c.g, c.b); } col.needsUpdate = true;
  scene.fog.color.copy(low); dots.visible = st.light === 2; hemi.color.set(L.hs); hemi.groundColor.set(L.hg); hemi.intensity = L.hemi * (S().sky && st.light === 2 ? 3 : 1.4); sun.color.set(S().sky ? 0xffffff : L.sun); sun.intensity = S().sky && st.light === 2 ? 2.2 : L.k; ground.material.color.set(L.grass);
  if (sun.userData.c) { sun.target.position.copy(sun.userData.c); sun.position.copy(sun.userData.c).addScaledVector(new V3(...L.dir).normalize(), sun.userData.R * 3); }
  if (view?.land) view.roots.forEach(r => { if (r.userData.when) r.visible = (r.userData.when === 2) === (st.light === 2); });
  chipsOn('light', st.light); $('grid').dataset.night = String(!!S().sky && st.light === 2);
}

// ---------------------------------------------------------------- words and buttons
const nice = n => n.replace(/([a-z])([A-Z])/g, (m, a, b) => a + ' ' + b.toLowerCase()).replace(/^./, c => c.toUpperCase());
const chips = (id, names, go) => { const row = $(id); row.replaceChildren(...names.map((t, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-pressed', 'false'); b.onclick = () => go(i); return b; })); };
const chipsOn = (id, on) => [...$(id).children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === on)));
function text(P) {
  const m = n => (n < 1 ? n.toFixed(2) : n < 10 ? n.toFixed(1) : Math.round(n));
  $('iname').textContent = P ? P.name : S().name;
  $('idesc').textContent = P ? P.description + '.' : view.land ? 'Built only from pieces in these sets. Pick a set to look at each piece.' : `${view.pieces.length} pieces. Pick one to look at it closely.`;
  $('imeta').textContent = P ? `${m(P.size.width)} m wide, ${m(P.size.height)} m high, ${m(P.size.depth)} m deep, ${P.triangles.toLocaleString('en')} triangles` + (P.lifeSizeScale ? `. Drawn larger than life so it can be seen in the game` : '') : '';
}
function buildActs() {
  if (!view) return;
  const root = st.piece >= 0 ? view.roots[st.piece] : null; $('racts').hidden = !root && !view.land;
  if (view.land) { chips('acts', ['Gust of wind'], () => view.roots.forEach(r => { for (const n of ['Gust', 'Rustle']) if (r.userData.play.P.animations.some(a => a.name === n)) press(r, n, false); })); return; }
  if (!root) { $('acts').replaceChildren(); return; }
  const u = root.userData.play; chips('acts', u.P.animations.map(a => nice(a.name) + (a.loop ? ' (loop)' : '')), i => { const a = u.P.animations[i]; press(root, a.name, a.loop); buildActs(); });
  [...$('acts').children].forEach((b, i) => b.setAttribute('aria-pressed', String(u.on.has(u.P.animations[i].name))));
}
async function choose(i) {
  st.set = i; st.piece = -1; if (location.hash.slice(1) !== S().key && (i || location.hash)) location.hash = S().key; if (!st.picked) st.light = S().light;
  chipsOn('sets', i); const land = S().key === 'land'; $('rpieces').hidden = land; $('rview').hidden = land || !!S().sky; $('pix').hidden = land;
  try {
    if (land) { await showLand(); return; }
    const key = S().key; status('Loading…'); const d = await list(key); if (S().key !== key) return;
    sprites(); await showSet(key); if (S().key !== key) return;
    chips('pieces', ['All', ...d.pieces.map(p => p.name)], k => pick(k - 1)); chipsOn('pieces', st.piece + 1);
  } catch (e) { status('This set did not load. Tap it to try again.'); console.error(e); }
}
let turnNo = 0;
async function sprites() {
  const s = S(), my = ++turnNo, file = `sprites/${s.key}${s.sky || !st.turned ? '' : '-30'}.json`;
  $('ptitle').textContent = `Pixel-art sprites: ${s.name.toLowerCase()}`; const grid = $('grid');
  try {
    const d = await json(file); if (my !== turnNo) return;
    $('pnote').textContent = s.large ? 'The larger copies, for item icons. Game-size copies are in the files too.' : `Drawn from the 3D models with a black outline, at ${d.pixels_per_metre} pixels per metre${s.key === 'hills' || s.key === 'waterfalls' || s.key === 'rivers' ? ', half the lamp posts\' scale because they are so large' : s.sky ? '' : ', the same scale as your lamp posts'}.`;
    grid.replaceChildren(...d.pieces.map(p => { const f = document.createElement('figure'), im = new Image(), c = document.createElement('figcaption'); im.loading = 'lazy'; im.width = Math.round(p.width * s.zoom); im.height = Math.round(p.height * s.zoom); im.alt = p.name + ' pixel sprite'; im.src = p.src; c.textContent = p.name; f.append(im, c); return f; }));
  } catch (e) { if (my === turnNo) grid.textContent = 'The sprites did not load.'; console.error(e); }
}

function resize() {
  const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
  const before = camera.aspect; renderer.setSize(w, h, false); composer?.setSize(w, h); camera.aspect = w / h; camera.fov = w < h ? 52 : 38; camera.updateProjectionMatrix();
  if (view && Math.abs(before - camera.aspect) > 0.15) pick(st.piece);
}
function draw() {
  if (LIGHTS[st.light].bloom) {
    if (!composer) {
      const t = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }); composer = new EffectComposer(renderer, t); composer.setPixelRatio(renderer.getPixelRatio());
      bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.5, 0.9); composer.addPass(new RenderPass(scene, camera)); composer.addPass(bloom); composer.addPass(new OutputPass()); composer.setSize(stage.clientWidth, stage.clientHeight);
    }
    bloom.strength = LIGHTS[st.light].bloom; composer.render();
  } else renderer.render(scene, camera);
}
const clock = new THREE.Clock(); let count = 0;
function tick() {
  const dt = Math.min(clock.getDelta(), 0.1);
  if (view) for (const r of view.roots) if (r?.visible) r.userData.play.mixer.update(dt);
  if (goal) { const k = still ? 1 : 1 - Math.pow(0.002, dt); camera.position.lerp(goal.p, k); controls.target.lerp(goal.t, k); if (camera.position.distanceTo(goal.p) < 0.002 * goal.p.distanceTo(goal.t)) goal = null; }
  controls.update();
  dome.position.copy(camera.position); dome.scale.setScalar(camera.far * 0.9); dots.position.copy(camera.position); dots.scale.setScalar(camera.far * 0.85);
  if (count++ % 3 === 0) renderer.shadowMap.needsUpdate = true;
  draw();
}
for (const e of ['pointerdown', 'wheel']) renderer.domElement.addEventListener(e, () => { goal = null; }, { passive: true });

chips('sets', SETS.map(s => s.name), choose);
chips('light', LIGHTS.map(l => l.name), i => { st.light = i; st.picked = true; lights(); });
chips('view', ['Turned 30°', 'Straight on'], i => { st.turned = !i; chipsOn('view', i); sprites(); }); chipsOn('view', 0);
resize(); new ResizeObserver(resize).observe(stage);
const fromHash = () => Math.max(0, SETS.findIndex(s => s.key === location.hash.slice(1)));
window.addEventListener('hashchange', () => { const i = fromHash(); if (i !== st.set) choose(i); });
choose(fromHash()); renderer.setAnimationLoop(tick);
if (globalThis.DAYRIM_TEST) Object.assign(globalThis.DAYRIM_TEST, { scene, camera, controls, st, choose, pick, tick, views, get view() { return view; }, get goal() { return goal; }, lights, LIGHTS });
}
