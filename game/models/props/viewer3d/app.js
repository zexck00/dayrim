import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

{
const SETS = [['furniture', 'Furniture'], ['books', 'Books'], ['wall', 'Wall decorations'], ['beds', 'Beds']];
const GAP = { furniture: 0.6, books: 0.35, wall: 0.35, beds: 0.7 };
const WALLZ = -1.2;

const $ = id => document.getElementById(id);
const stage = $('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
stage.prepend(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.03, 200);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; controls.maxPolarAngle = Math.PI * 0.49; controls.minDistance = 0.4; controls.maxDistance = 30;
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.6, 0.5, 0.85);
composer.addPass(bloom); composer.addPass(new OutputPass());

// the room: plank floor, plaster wall, skirting
const hemi = new THREE.HemisphereLight(0xfff1dc, 0x5a4030, 1);
const sun = new THREE.DirectionalLight(0xfff2dc, 2.2);
sun.position.set(5, 9, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 8, bottom: -6, far: 40 });
sun.shadow.bias = -0.0004;
scene.add(hemi, sun, sun.target);
{
  const n = 70, g = new THREE.BoxGeometry(40, 0.04, 0.24), inst = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: 0.85 }), n);
  const o = new THREE.Object3D(), c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    o.position.set(Math.sin(i * 7.7) * 3, -0.02, WALLZ + 0.12 + i * 0.245); o.updateMatrix(); inst.setMatrixAt(i, o.matrix);
    inst.setColorAt(i, c.setHSL(0.075, 0.45, 0.33 + 0.05 * Math.sin(i * 12.9)));
  }
  inst.receiveShadow = true; scene.add(inst);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 6), new THREE.MeshStandardMaterial({ color: 0xd9c7a8, roughness: 0.95 }));
  wall.position.set(0, 3, WALLZ); wall.receiveShadow = true; scene.add(wall);
  const sk = new THREE.Mesh(new THREE.BoxGeometry(40, 0.14, 0.03), new THREE.MeshStandardMaterial({ color: 0x5a3820, roughness: 0.8 }));
  sk.position.set(0, 0.07, WALLZ + 0.015); scene.add(sk);
}

// candle flames: the Dayrim 3D voxel flame (inferno), idle clip, one per socket
const loader = new GLTFLoader();
let flameGltf = null;
const flames = [];
class Flame {
  constructor(h) {
    this.g = new THREE.Group(); this.h = h;
    this.light = new THREE.PointLight(0xffa04a, 1, 3, 1.6); this.light.position.y = h * 0.5; this.g.add(this.light);
    const m = SkeletonUtils.clone(flameGltf.scene);
    m.traverse(o => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = false; } });
    m.scale.setScalar(h * 1.5); this.g.add(m);
    this.mixer = new THREE.AnimationMixer(m);
    const clip = THREE.AnimationClip.findByName(flameGltf.animations, 'idle');
    if (clip) this.mixer.clipAction(clip).play();
  }
  update(t, dt, night) {
    this.mixer.update(dt);
    const k = this.g.parent ? this.g.parent.scale.x : 1;   // the socket shrinks when the candle is snuffed
    this.g.visible = k > 0.02;
    this.light.intensity = k * (night ? 1.6 : 0.3) * (0.9 + 0.1 * Math.sin(t * 23) * Math.sin(t * 7.3));
  }
}

const st = { set: 0, piece: -1, night: false, turned: true };
const DATA = {}, groups = {}, models = {}, mixers = [];

function chips(rowId, items, label, onPick) {
  const row = $(rowId);
  row.querySelectorAll('button').forEach(b => b.remove());
  row.insertAdjacentHTML('beforeend', items.map((it, i) => `<button type="button" data-i="${i}" aria-pressed="false"></button>`).join(''));
  row.querySelectorAll('button').forEach((b, i) => { b.textContent = label(items[i]); });
  row.onclick = e => { const b = e.target.closest('button'); if (b) onPick(+b.dataset.i); };
}
const press = (rowId, idx) => $(rowId).querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.i === idx)));

function apply(reframe = true) {
  const key = SETS[st.set][0], d = DATA[key];
  for (const k in groups) groups[k].visible = k === key;
  press('sets', st.set); press('pieces', st.piece + 1); press('light', st.night ? 1 : 0);
  scene.background = new THREE.Color(st.night ? 0x0c0a12 : 0xe9dcc6);
  hemi.intensity = st.night ? 0.12 : 1.05; sun.intensity = st.night ? 0.12 : 2.3;
  sun.color.set(st.night ? 0x8090d0 : 0xfff2dc);
  bloom.strength = st.night ? 0.7 : 0.15;
  const P = d && st.piece >= 0 ? d.pieces[st.piece] : null;
  $('iname').textContent = P ? P.name : SETS[st.set][1];
  $('idesc').textContent = P ? P.description + '.' : 'Pick a piece below to look at it closely.';
  $('imeta').textContent = P ? `${P.size.width} × ${P.size.height} × ${P.size.depth} m · ${P.triangles.toLocaleString()} triangles · ${P.file}` + (P.mount === 'wall' ? ` · hang ${P.hangHeight} m up` : '') : d ? `${d.pieces.length} pieces · ${key}.glb holds the whole set` : '';
  if (reframe) frame();
  drawSprites(true);
}
let camGoal = null;
function frame() {
  const key = SETS[st.set][0], g = groups[key]; if (!g) return;
  const target = st.piece >= 0 ? models[key][st.piece] : g;
  const bb = new THREE.Box3().setFromObject(target), c = bb.getCenter(new THREE.Vector3()), s = bb.getSize(new THREE.Vector3());
  const wide = camera.aspect || 1.6, fit = Math.max(s.y, s.x / wide) * 1.25 + 0.3;
  const dist = fit / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  const dir = st.piece >= 0 ? new THREE.Vector3(0.38, 0.32, 1).normalize() : new THREE.Vector3(0, 0.22, 1).normalize();
  camGoal = { t: c, p: c.clone().addScaledVector(dir, dist) };
}
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false); composer.setSize(w, h); camera.aspect = w / h;
  camera.fov = w < h ? 58 : 40; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(stage);

async function loadSet(key) {
  const d = await (await fetch(`props/${key}/${key}3d.json`)).json();
  DATA[key] = d;
  const g = new THREE.Group(); groups[key] = g; scene.add(g); models[key] = [];
  const total = d.pieces.reduce((s, p) => s + p.size.width, 0) + GAP[key] * (d.pieces.length - 1);
  let x = -total / 2;
  const gl = await Promise.all(d.pieces.map(p => loader.loadAsync(`props/${key}/${p.file}`).then(r => { loaded++; $('loading') && ($('loading').textContent = `Loading the props… ${loaded} of 40`); return r; })));
  gl.forEach((r, i) => {
    const p = d.pieces[i], root = r.scene;
    root.position.x = x - p.bboxMin[0]; x += p.size.width + GAP[key];
    if (p.mount === 'wall') { root.position.y = p.hangHeight; root.position.z = WALLZ + 0.002; }
    else root.position.z = WALLZ + 0.25 - p.bboxMin[2];
    root.traverse(o => { if (o.isMesh) { o.castShadow = !o.material.transparent; o.receiveShadow = true; } });
    for (const s of p.sockets || []) { const node = root.getObjectByName(s.name), f = new Flame(s.flameHeight); (node || root).add(f.g); flames.push(f); }
    g.add(root); models[key].push(root);
    const mixer = new THREE.AnimationMixer(root); mixers.push(mixer);
    root.userData.mixer = mixer; root.userData.clips = r.animations; root.userData.playing = new Map();
  });
}
let loaded = 0;
async function load() {
  flameGltf = await loader.loadAsync('flames/inferno.glb');
  for (const [k] of SETS) await loadSet(k);
  $('loading').remove();
  chips('sets', SETS, s => s[1], i => { st.set = i; st.piece = -1; buildPieces(); apply(); loadSprites(); });
  const lr = $('light');
  lr.insertAdjacentHTML('beforeend', '<button type="button" data-i="0">Day</button><button type="button" data-i="1">Evening</button>');
  lr.onclick = e => { const b = e.target.closest('button'); if (!b) return; st.night = b.dataset.i === '1'; apply(false); };
  buildPieces(); resize(); apply();
  camera.position.copy(camGoal.p); controls.target.copy(camGoal.t);
}
function buildPieces() {
  const d = DATA[SETS[st.set][0]];
  chips('pieces', [{ name: 'All' }, ...d.pieces], p => p.name, i => { st.piece = i - 1; apply(); buildActs(); });
  buildActs();
}
// readable button names for the clip names
const LABEL = n => n.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, c => c.toUpperCase()).replace(/ ([A-Z])/g, (m, c) => ' ' + c.toLowerCase());
function buildActs() {
  const key = SETS[st.set][0], row = $('acts');
  row.querySelectorAll('button').forEach(b => b.remove());
  $('acthint').hidden = st.piece >= 0;
  if (st.piece < 0) return;
  const P = DATA[key].pieces[st.piece], root = models[key][st.piece];
  row.insertAdjacentHTML('beforeend', P.animations.map((a, i) => `<button type="button" data-i="${i}" aria-pressed="${root.userData.playing.has(a.name) && a.loop}"></button>`).join(''));
  row.querySelectorAll('button').forEach((b, i) => { const a = P.animations[i]; b.textContent = LABEL(a.name) + (a.loop ? ' (loop)' : ''); });
  row.onclick = e => { const b = e.target.closest('button'); if (b) { play(root, P.animations[+b.dataset.i]); buildActs(); } };
}
function play(root, a) {
  const { mixer, clips, playing } = root.userData;
  const clip = THREE.AnimationClip.findByName(clips, a.name); if (!clip) return;
  if (a.loop) {
    if (playing.has(a.name)) { playing.get(a.name).fadeOut(0.3); setTimeout(() => mixer.clipAction(clip).stop(), 320); playing.delete(a.name); return; }
    const act = mixer.clipAction(clip); act.reset().setLoop(THREE.LoopRepeat).fadeIn(0.2).play(); playing.set(a.name, act); return;
  }
  // one-shot clips: stop the other one-shots on the same parts, then play and hold the last frame
  for (const [n, act] of playing) if (!act.loop || act.loop === THREE.LoopOnce) { if (shares(clip, act.getClip())) { act.stop(); playing.delete(n); } }
  const act = mixer.clipAction(clip); act.reset(); act.setLoop(THREE.LoopOnce, 1); act.clampWhenFinished = true; act.play();
  playing.set(a.name, act);
}
const shares = (c1, c2) => c1.tracks.some(t => c2.tracks.some(u => u.name === t.name));

// ---------------------------------------------------------------- pixel-art sprites
const img = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('could not load ' + src)); i.src = src; });
let cards = [], SPR = null, tiny = null, lastFrame = -1, spriteToken = 0;
async function loadSprites() {
  const token = ++spriteToken, key = SETS[st.set][0];
  const dir = (key === 'books' ? 'sprites-large' : 'sprites') + (st.turned ? '-30' : '');
  const spr = await (await fetch(`props/${key}/${dir}/${key}_sprites.json`)).json();
  if (token !== spriteToken) return;
  tiny = tiny || await img('flames/inferno_idle_tiny.png');
  const grid = $('grid');
  const zoom = key === 'books' ? 1 : key === 'wall' ? 2 : key === 'beds' ? 1 : 1.5;
  grid.style.setProperty('--cell', Math.round(spr.width * zoom) + 'px');
  $('ptitle').textContent = `Pixel-art sprites: ${SETS[st.set][1].toLowerCase()}`;
  $('pnote').textContent = key === 'books'
    ? 'Shown here at 240 pixels per metre for item icons. The game-scale copies (80 pixels per metre, like the lamp posts) are in the books folder too.'
    : `Drawn from the 3D models at the lamp posts' scale (80 pixels per metre), ${st.turned ? 'turned 30 degrees so the depth shows' : 'straight on'}, with the same black outline.`;
  grid.innerHTML = spr.pieces.map((L, i) => `<figure><canvas width="${L.width}" height="${L.height}" id="sp${i}"></canvas><figcaption></figcaption></figure>`).join('');
  grid.querySelectorAll('figcaption').forEach((f, i) => { f.textContent = spr.pieces[i].name; grid.querySelectorAll('canvas')[i].setAttribute('aria-label', spr.pieces[i].name + ' pixel sprite'); });
  const c2 = await Promise.all(spr.pieces.map(async (L, i) => ({
    L, cv: $('sp' + i), whole: await img(`props/${key}/${dir}/${L.image}`),
    back: L.sockets ? await img(`props/${key}/${dir}/${L.back}`) : null, front: L.sockets ? await img(`props/${key}/${dir}/${L.front}`) : null,
  })));
  if (token !== spriteToken) return;
  SPR = spr; cards = c2;
  const tmp = document.createElement('canvas'); tmp.width = spr.width; tmp.height = spr.height; cards.tmp = tmp;
  drawSprites(true);
}
function drawSprites(force) {
  if (!cards.length) return;
  const f = Math.floor(clock.elapsedTime * 8) % 8;
  if (!force && f === lastFrame) return;
  lastFrame = f;
  const big = SPR.pixels_per_metre > 120;
  for (const c of cards) {
    const x = c.cv.getContext('2d'), L = c.L; x.imageSmoothingEnabled = false;
    x.clearRect(0, 0, L.width, L.height);
    if (!L.sockets) { x.drawImage(c.whole, 0, 0); continue; }
    x.drawImage(c.back, 0, 0);
    const fw = tiny.width / 8, fh = tiny.height, k = big ? 3 : 1;
    for (const s of L.sockets) x.drawImage(tiny, f * fw, 0, fw, fh, s.x - fw * k / 2, s.y - 19 * k, fw * k, fh * k);
    x.drawImage(c.front, 0, 0);
  }
  $('grid').dataset.night = st.night;
}

const clock = new THREE.Clock();
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
renderer.setAnimationLoop(() => {
  const dt = still ? 0 : Math.min(clock.getDelta(), 0.1), t = clock.elapsedTime;
  mixers.forEach(m => m.update(dt));
  flames.forEach(f => f.update(t, dt, st.night));
  if (!still) drawSprites(false);
  if (camGoal) {
    camera.position.lerp(camGoal.p, 0.08); controls.target.lerp(camGoal.t, 0.08);
    if (camera.position.distanceTo(camGoal.p) < 0.01) camGoal = null;
  }
  controls.update(); composer.render();
});
renderer.domElement.addEventListener('pointerdown', () => { camGoal = null; });
renderer.domElement.addEventListener('wheel', () => { camGoal = null; }, { passive: true });

$('view').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  st.turned = b.dataset.v === '30';
  $('view').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  loadSprites().catch(err => { $('grid').textContent = 'The sprites could not load: ' + err.message; });
};
loadSprites().catch(err => { $('grid').textContent = 'The sprites could not load: ' + err.message; });
load().catch(err => { const l = $('loading'); if (l) l.textContent = 'The props could not load: ' + err.message; console.error(err); });
}
