import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

{
const FLAMES = [
  ['inferno', 'Inferno', ['#fd0301', '#ff5600', '#ffa800', '#fefc64']],
  ['frost', 'Frost', ['#1234d0', '#0a77fa', '#19c4ff', '#c1f7fe']],
  ['venom', 'Venom', ['#089140', '#40c241', '#9de94c', '#e0fca4']],
  ['arcane', 'Arcane', ['#560fa9', '#882be9', '#b45cfd', '#e2c1ff']],
  ['blossom', 'Blossom', ['#d92d6a', '#fb4f9b', '#ff82c8', '#ffc8ea']],
  ['spirit', 'Spirit', ['#b2b9c3', '#dadde2', '#f0f0f2', '#ffffff']],
  ['shadow', 'Shadow', ['#18171d', '#31303c', '#5b5a67', '#9999a7']],
  ['tide', 'Tide', ['#0997b2', '#16d0db', '#52f3f4', '#c0fbfd']],
];
// same loop lengths as the pixel flames: frames / fps
const MOVES = [['idle', 'Idle', 8 / 8], ['sway', 'Sway', 12 / 10], ['flare', 'Flare', 12 / 14], ['dance', 'Dance', 10 / 12], ['relight', 'Relight', 18 / 12], ['off', 'Unlit', 1]];
const SPACING = 2.4;
const FRAMES = { idle: [8, 8], sway: [12, 10], flare: [12, 14], dance: [10, 12], relight: [18, 12] };

const stage = document.getElementById('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
stage.prepend(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 200);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; controls.maxPolarAngle = Math.PI * 0.495; controls.minDistance = 1.2; controls.maxDistance = 40;

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.7, 0.5, 0.82);
composer.addPass(bloom);
composer.addPass(new OutputPass());

// ground and street
const hemi = new THREE.HemisphereLight(0xbfd4ff, 0x3a4a2e, 1);
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(6, 12, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 8, bottom: -8, far: 40 });
scene.add(hemi, sun, sun.target);
const grass = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), new THREE.MeshStandardMaterial({ color: 0x4f6e3a, roughness: 1 }));
grass.rotation.x = -Math.PI / 2; grass.receiveShadow = true; scene.add(grass);
const path = new THREE.Mesh(new THREE.PlaneGeometry(SPACING * 11, 1.6), new THREE.MeshStandardMaterial({ color: 0x8b8378, roughness: 0.95 }));
path.rotation.x = -Math.PI / 2; path.position.set(0, 0.005, 1.4); path.receiveShadow = true; scene.add(path);
{ // cobbles
  const g = new THREE.BoxGeometry(0.34, 0.03, 0.24), m = new THREE.MeshStandardMaterial({ color: 0x9d968a, roughness: 0.9 });
  const n = 66 * 5, inst = new THREE.InstancedMesh(g, m, n), o = new THREE.Object3D(); let k = 0;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 66; c++) {
    o.position.set(-SPACING * 5.4 + c * 0.4 + (r % 2) * 0.2, 0.012, 0.85 + r * 0.28); o.rotation.y = (Math.sin(c * 12.9 + r * 7.1) * 0.08); o.updateMatrix(); inst.setMatrixAt(k++, o.matrix);
  }
  inst.receiveShadow = true; scene.add(inst);
}

// a soft round light behind a flame, so it glows without the glow washing out its shape
const softGlow = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (let i = 0; i <= 8; i++) r.addColorStop(i / 8, `rgba(255,255,255,${(1 - i / 8) ** 2})`);
  g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
})();
const glowSprite = (colour, h) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softGlow, color: colour, transparent: true, opacity: 0.25, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.scale.set(h * 2.4, h * 2.6, 1); s.position.y = h * 0.5; return s; };
// the flames are a little below the glow filter's limit, so their bright parts keep their shading
const calm = g => { g.scene.traverse(o => { if (o.isMesh) o.material.color.setScalar(0.88); }); return g; };
// flames: the Dayrim 3D flames (smooth GLBs with idle/sway/flare/dance/relight clips), one copy per socket
const flameCache = new Map();
const gltfLoader = new GLTFLoader();
function flameModel(id) {
  if (!flameCache.has(id)) flameCache.set(id, gltfLoader.loadAsync(`flames/${id}.glb`).then(calm));
  return flameCache.get(id);
}
class Flame {
  constructor(height) {
    this.g = new THREE.Group(); this.h = height; this.model = null; this.mixer = null; this.token = 0;
    this.light = new THREE.PointLight(0xffaa55, 3, 6, 1.6); this.light.position.y = height * 0.45;
    this.halo = glowSprite(0xff5600, height);
    this.g.add(this.light, this.halo);
  }
  async set(flameId, move) {
    const token = ++this.token;
    const g = await flameModel(flameId);
    if (token !== this.token) return;
    if (this.model) { this.g.remove(this.model); this.mixer.stopAllAction(); }
    const m = SkeletonUtils.clone(g.scene);
    m.traverse(o => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = false; } });
    m.scale.setScalar(this.h);
    this.g.add(m); this.model = m;
    this.mixer = new THREE.AnimationMixer(m); this.clips = g.animations;
    this.play(move);
  }
  play(move) {
    if (!this.mixer) return;
    this.mixer.stopAllAction();
    const clip = THREE.AnimationClip.findByName(this.clips, move[0] === 'off' ? 'idle' : move[0]);
    if (clip) this.mixer.clipAction(clip).play();
  }
  colour(pal, dark) { this.light.color.set(pal[2]); this.halo.material.color.set(pal[1]); this.dark = dark; }
  update(move, time, dt, night) {
    const off = move[0] === 'off';
    const k = this.g.parent ? this.g.parent.scale.x : 1;   // the socket shrinks when the lamp is turned off
    this.g.visible = !off && k > 0.02;
    if (this.mixer && !off) this.mixer.update(dt);
    const u = (time / move[2]) % 1;
    let glow = 1;
    if (move[0] === 'flare') glow = 1 + 0.8 * (u < 0.22 ? smooth(u / 0.22) : 1 - smooth((u - 0.22) / 0.6));
    if (move[0] === 'relight') glow = u < 0.42 ? 1 - 0.85 * smooth(u / 0.42) : u < 0.58 ? 0.15 : u < 0.78 ? 0.15 + 1.1 * smooth((u - 0.58) / 0.2) : 1.25 - 0.25 * smooth((u - 0.78) / 0.22);
    this.light.intensity = Math.min(k, 1) * (night ? 4.5 : 1.2) * glow * (this.dark ? 0.35 : 1) * (0.9 + 0.1 * Math.sin(time * 23) * Math.sin(time * 7.3));
    this.light.distance = night ? 7 : 3;
    this.halo.material.opacity = (night ? 0.26 : 0.1) * Math.min(glow, 1.5) * (this.dark ? 0.5 : 1);
  }
}
// the Bamboo's paper lantern takes the colour of the flame inside it (red with Inferno), like the lit GLBs
const PAPER = { frost: '#2468d8', venom: '#3c9e34', arcane: '#7a34cf', blossom: '#e2529c', spirit: '#e8e5da', shadow: '#3a3a44', tide: '#1fb0c0' };
const papers = [];
function tintPaper(id) {
  for (const p of papers) {
    if (PAPER[id]) { p.m.color.set(PAPER[id]); if (p.rib) p.m.color.multiplyScalar(0.27); } else p.m.color.copy(p.own);
  }
}
const smooth = a => { a = Math.min(Math.max(a, 0), 1); return a * a * (3 - 2 * a); };

// state
const st = { lamp: -1, flame: 0, move: 0, night: true };
let LAMPS = [], flames = [], models = [];
const shown = { flame: -1, move: -1 };

const $ = id => document.getElementById(id);
function chips(rowId, items, key, label, extra) {
  const row = $(rowId);
  row.insertAdjacentHTML('beforeend', items.map((it, i) => `<button type="button" data-i="${i}" aria-pressed="false">${extra ? extra(it) : ''}${label(it)}</button>`).join(''));
  row.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st[key] = +b.dataset.i; apply(); });
}
function press(rowId, idx) { $(rowId).querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.i === idx))); }

function apply() {
  press('lamps', st.lamp); press('flames', st.flame); press('moves', st.move); press('light', st.night ? 0 : 1);
  const [, , pal] = FLAMES[st.flame];
  flames.forEach(f => f.colour(pal, FLAMES[st.flame][0] === 'shadow'));
  tintPaper(FLAMES[st.flame][0]);
  if (shown.flame !== st.flame) { shown.flame = st.flame; flames.forEach(f => f.set(FLAMES[st.flame][0], MOVES[st.move]).catch(err => console.error(err))); shown.move = st.move; }
  else if (shown.move !== st.move) { shown.move = st.move; flames.forEach(f => f.play(MOVES[st.move])); }
  drawSprites(true);
  scene.background = new THREE.Color(st.night ? 0x070a18 : 0xa9cbea);
  scene.fog = new THREE.Fog(scene.background, 18, 45);
  hemi.intensity = st.night ? 0.16 : 1.1; hemi.color.set(st.night ? 0x6070b0 : 0xcfe0ff);
  sun.intensity = st.night ? 0.25 : 2.4; sun.color.set(st.night ? 0x8aa0ff : 0xfff4e0);
  renderer.toneMappingExposure = st.night ? 1.15 : 1.0;
  bloom.strength = st.night ? 0.75 : 0.25;
  const L = LAMPS[st.lamp];
  $('iname').textContent = L ? L.name : 'All lamp posts';
  $('idesc').textContent = L ? `${L.post}. ${L.lamp}.` : 'Pick one below to look at it closely.';
  $('imeta').textContent = L ? `${L.height} m tall · ${L.triangles.toLocaleString()} triangles · ${L.file}` : `${LAMPS.length} models · ${FLAMES[st.flame][1]} flame`;
  frame();
}
let camGoal = null;
function frame() {
  if (st.lamp < 0) { camGoal = { t: new THREE.Vector3(0, 1.5, 0), p: new THREE.Vector3(0, 3.4, 15.5) }; }
  else { const x = models[st.lamp].position.x, h = LAMPS[st.lamp].height; camGoal = { t: new THREE.Vector3(x, h * 0.55, 0), p: new THREE.Vector3(x + 1.6, h * 0.75, h * 1.55 + 1.2) }; }
}

function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false); composer.setSize(w, h); camera.aspect = w / h;
  camera.fov = w < h ? 58 : 40; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(stage);

async function load() {
  const data = await (await fetch('lamps3d.json')).json();
  LAMPS = data.lamps;
  const loader = new GLTFLoader();
  let done = 0;
  const gltfs = await Promise.all(LAMPS.map(L => loader.loadAsync('lamps/' + L.file).then(g => { $('loading').textContent = `Loading the lamp posts… ${++done} of ${LAMPS.length}`; return g; })));
  gltfs.forEach((g, i) => {
    const root = g.scene; root.position.x = (i - (LAMPS.length - 1) / 2) * SPACING;
    root.traverse(o => {
      if (o.isMesh) { o.castShadow = !o.material.transparent; o.receiveShadow = true; }
      if (o.isMesh && /^paper(_rib)?$/.test(o.material.name)) papers.push({ m: o.material, own: o.material.color.clone(), rib: o.material.name === 'paper_rib' });
    });
    scene.add(root); models.push(root);
    root.userData.mixer = new THREE.AnimationMixer(root); root.userData.clips = g.animations;
    LAMPS[i].sockets.forEach(s => {
      const node = root.getObjectByName(s.name);
      const f = new Flame(s.flameHeight); (node || root).add(f.g); flames.push(f);
    });
  });
  $('loading').remove();
  chips('lamps', [{ name: 'All' }, ...LAMPS], 'lamp', L => L.name);
  $('lamps').querySelectorAll('button').forEach(b => b.dataset.i = +b.dataset.i - 1);
  chips('flames', FLAMES, 'flame', f => f[1], f => `<span class="sw" style="background:${f[2][2]}"></span>`);
  chips('moves', MOVES, 'move', m => m[1]);
  const lr = $('light');
  lr.insertAdjacentHTML('beforeend', '<button type="button" data-i="0">Night</button><button type="button" data-i="1">Day</button>');
  lr.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.night = b.dataset.i === '0'; apply(); });
  // Turn on / Turn off: plays the lamp's own clip (the flame sockets grow or shrink); all lamps, or the one picked
  $('switch').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const which = st.lamp < 0 ? models : [models[st.lamp]];
    for (const root of which) {
      const { mixer, clips } = root.userData, clip = THREE.AnimationClip.findByName(clips, b.dataset.c);
      if (!clip) continue;
      mixer.stopAllAction();
      const act = mixer.clipAction(clip); act.reset(); act.setLoop(THREE.LoopOnce, 1); act.clampWhenFinished = true; act.play();
    }
  });
  apply();
  camera.position.copy(camGoal.p); controls.target.copy(camGoal.t);
  resize();
}

// ---------------------------------------------------------------- pixel-art sprites
const img = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('could not load ' + src)); i.src = src; });
const sheetCache = new Map();
function sheet(flame, move, full) {
  const k = `${flame}/${move}/${full}`;
  if (!sheetCache.has(k)) sheetCache.set(k, img(full ? `flames/full/${flame}_${move}.png` : `flames/small/${flame}_${move}.png`));
  return sheetCache.get(k);
}
let SPR = null, cards = [], lastFrame = -1;
let turned = true, spriteToken = 0;
async function loadSprites() {
  const token = ++spriteToken, dir = turned ? 'sprites-30/' : 'sprites/';
  const spr = await (await fetch(dir + 'lamps_sprites.json')).json();
  if (token !== spriteToken) return;
  SPR = spr;
  const grid = $('grid');
  grid.innerHTML = SPR.lamps.map((L, i) => `<figure><canvas width="${L.width}" height="${L.height}" id="sp${i}" aria-label="${L.name} pixel sprite"></canvas><figcaption>${L.name}</figcaption></figure>`).join('');
  const c2 = await Promise.all(SPR.lamps.map(async (L, i) => ({
    L, cv: $('sp' + i), back: await img(dir + L.back), front: await img(dir + L.front), mask: await img(dir + L.mask),
  })));
  if (token !== spriteToken) return;
  cards = c2;
  const tmp = document.createElement('canvas'); tmp.width = cards[0].L.width; tmp.height = cards[0].L.height;
  cards.tmp = tmp;
  drawSprites(true);
}
async function drawSprites(force) {
  if (!cards.length) return;
  const mv = MOVES[st.move][0], off = mv === 'off';
  const [n, fps] = off ? [1, 1] : FRAMES[mv];
  const f = Math.floor(clock.elapsedTime * fps) % n;
  if (!force && f === lastFrame) return;
  lastFrame = f;
  const fid = FLAMES[st.flame][0];
  const [small, full] = off ? [null, null] : await Promise.all([sheet(fid, mv, false), sheet(fid, mv, true)]).catch(() => [null, null]);
  const tmp = cards.tmp, tc = tmp.getContext('2d');
  for (const c of cards) {
    const x = c.cv.getContext('2d'), L = c.L; x.imageSmoothingEnabled = false;
    x.clearRect(0, 0, L.width, L.height);
    x.drawImage(c.back, 0, 0);
    const sh = L.flame_size === 'full' ? full : small;
    if (sh) {
      const fw = sh.width / n, fh = sh.height, base = L.flame_size === 'full' ? 76 : 38;
      tc.globalCompositeOperation = 'source-over'; tc.clearRect(0, 0, tmp.width, tmp.height);
      for (const s of L.sockets) tc.drawImage(sh, f * fw, 0, fw, fh, s.x - fw / 2, s.y - base, fw, fh);
      tc.globalCompositeOperation = 'destination-in'; tc.drawImage(c.mask, 0, 0);
      x.drawImage(tmp, 0, 0);
    }
    x.drawImage(c.front, 0, 0);
  }
  $('grid').dataset.night = st.night;
}

const clock = new THREE.Clock();
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
renderer.setAnimationLoop(() => {
  const dt = still ? 0 : Math.min(clock.getDelta(), 0.1);
  const t = still ? 0.3 : clock.elapsedTime;
  models.forEach(m => m.userData.mixer && m.userData.mixer.update(dt));
  flames.forEach(f => f.update(MOVES[st.move], t, dt, st.night));
  drawSprites(false);
  if (camGoal) {
    camera.position.lerp(camGoal.p, 0.08); controls.target.lerp(camGoal.t, 0.08);
    if (camera.position.distanceTo(camGoal.p) < 0.02) camGoal = null;
  }
  controls.update();
  composer.render();
});
renderer.domElement.addEventListener('pointerdown', () => { camGoal = null; });
renderer.domElement.addEventListener('wheel', () => { camGoal = null; }, { passive: true });

$('view').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  turned = b.dataset.v === '30';
  $('view').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  loadSprites().catch(err => { $('grid').textContent = 'The sprites could not load: ' + err.message; });
});
loadSprites().catch(err => { $('grid').textContent = 'The sprites could not load: ' + err.message; });
load().catch(err => { const l = $('loading'); if (l) l.textContent = 'The models could not load: ' + err.message; console.error(err); });
}
