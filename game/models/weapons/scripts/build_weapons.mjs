// Builds the Dayrim weapons as GLB files for Three.js.
// Usage (npm packages three 0.170, meshoptimizer): node build_weapons.mjs <out dir> [id,id...]
// Writes <out>/3d/<id>.glb (one weapon per file), <out>/sets/<group>.glb (the weapons of one group of the list in a row) and <out>/weapons.json.
import { THREE, Weapon, loadSimplifier } from './weapon_common.mjs';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import fs from 'fs';
globalThis.FileReader = class { readAsArrayBuffer(b) { b.arrayBuffer().then(r => { this.result = r; this.onloadend && this.onloadend(); }); } };
await loadSimplifier();
const OUT = process.argv[2] || 'out', IDS = process.argv[3] ? process.argv[3].split(',') : null, REST = process.env.REST; fs.mkdirSync(OUT + '/3d', { recursive: true }); if (REST) fs.mkdirSync(REST + '/3d', { recursive: true });
const holders = JSON.parse(fs.readFileSync(new URL('./who-holds-what.json', import.meta.url)));
// the grip node: put it on the hand node of a character (y past the thumb, z forward). It always sits at the origin.
function addGrip(L) { const h = L.extra.hold ?? 'fist', turn = { palm: Math.PI / 2, handle: -Math.PI / 2 }[h] ?? 0, q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), turn), keep = L.cur;
  if (L.extra.pair) for (const s of ['R', 'L']) { L.cur = 'move_' + s; const p = L.groups.get('move_' + s).pivot; L.sockets.push({ name: 'grip_' + s, p: p.clone(), q: new THREE.Quaternion(), group: L.cur, data: {} }); } else { L.cur = 'move'; L.socket('grip', new THREE.Vector3(), q); } L.cur = keep; }
const all = new Map(), P = (id, name, desc, kind, element, fn, extra = {}) => { if (IDS && !IDS.includes(id)) return; const L = new Weapon(id, name, desc, { kind, element, ...extra }); try { fn(L); addGrip(L); } catch (e) { e.message = id + ': ' + e.message; throw e; } all.set(id, L); };
for (const f of ['guns', 'blades', 'heavy', 'orbs', 'casters', 'fists', 'pickups']) if (fs.existsSync(new URL(`./${f}.mjs`, import.meta.url))) (await import(`./${f}.mjs`)).default(P);
const glb = async (o, a = []) => Buffer.from(await new GLTFExporter().parseAsync(o, { binary: true, animations: a })), r3 = v => [+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3)];
const info = new Map();
// the sounds of each weapon: every clip names the sounds in dayrim/sounds/<folder>/ that belong to it
const SND = JSON.parse(fs.readFileSync(process.env.SOUNDS ?? new URL('../../sounds/sounds.json', import.meta.url))), FOLDER = { 'sawed-off shotgun': 'shotgun', 'hellfire heavy gun': 'hellfire', 'sword and shield': 'sword_shield' };
const folderOf = L => FOLDER[L.extra.kind] ?? L.extra.kind.replace(/[ -]/g, '_');
function soundsOf(L, words) { const f = folderOf(L), w = SND[f]; if (!w) throw new Error(L.id + ': no sound folder ' + f); return [...new Set(words.map(x => { let k = x.replace(/ *\(.*\)/, '').replace(/ /g, '_'); if (f === 'tommy_gun' && x === 'attack') k = 'shot'; k = w.base[k] ?? k; if (!w.sounds[k]) throw new Error(`${L.id}: ${f} has no sound ${k}`); return k; }))]; }
for (const [id, L] of all) {
  const { root, clips } = L.object(), sc = new THREE.Scene(); sc.add(root); fs.writeFileSync(`${OUT}/3d/${id}.glb`, await glb(sc, clips)); if (REST) fs.writeFileSync(`${REST}/3d/${id}.glb`, await glb(sc));
  const bb = new THREE.Box3(), v = new THREE.Vector3(); root.updateMatrixWorld(true); let tris = 0, meshes = 0;
  root.traverse(o => { if (!o.isMesh) return; const n = o.geometry.index.count / 3; tris += n; meshes++; if (o.matrixWorld.getMaxScaleOnAxis() < 0.02) return; const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) bb.expandByPoint(v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld)); });
  const socks = L.sockets.map(s => ({ name: s.name, position: r3(s.p), direction: r3(new THREE.Vector3(0, 0, 1).applyQuaternion(s.q)) }));
  info.set(id, { id, name: L.name, description: L.desc, kind: L.extra.kind, soundFolder: folderOf(L), element: L.extra.element ?? undefined, hold: L.extra.hold ?? 'fist', file: `3d/${id}.glb`, ...(L.extra.pair ? { pair: true } : {}), ...(L.extra.twoHands ? { twoHands: true } : {}), ...(L.extra.secret ? { secret: true } : {}), size: { width: +(bb.max.x - bb.min.x).toFixed(3), height: +(bb.max.y - bb.min.y).toFixed(3), length: +(bb.max.z - bb.min.z).toFixed(3) }, bboxMin: r3(bb.min), bboxMax: r3(bb.max), triangles: tris, meshes, sockets: socks, ...(L.extra.view ? { view: L.extra.view } : {}), parts: [...L.groups.keys()].filter(k => k && !/^(move(_[RL])?|R|L)$/.test(k)).map(k => `${id}_${k}`),
    animations: clips.map((c, i) => ({ name: L.clips[i].name, seconds: +c.duration.toFixed(2), ...(L.clips[i].loop ? { loop: true, ...(/^(Fly|ChargeHum|Swing|Roll|BurstFire|RoarLoop)$/.test(L.clips[i].name) ? {} : { idle: true }) } : {}), ...(L.clips[i].hold ? { holdsLastPose: true } : {}), sounds: soundsOf(L, L.clips[i].sounds) })) });
  console.log(id.padEnd(18), `${info.get(id).size.width} x ${info.get(id).size.height} x ${info.get(id).size.length}`.padEnd(24), String(tris).padStart(6), 'tris', String(meshes).padStart(3), 'meshes', String(Math.round(fs.statSync(`${OUT}/3d/${id}.glb`).size / 1024)).padStart(5), 'KB ', L.clips.length, 'clips');
}
const order = [...new Set(['heroes', 'villains', 'minions', 'pickups_and_townsfolk'].flatMap(g => Array.isArray(holders[g]) ? holders[g] : Object.values(holders[g]).flat()))];
if (!IDS) {
  fs.mkdirSync(OUT + '/sets', { recursive: true });
  for (const g of ['heroes', 'villains', 'minions', 'pickups_and_townsfolk']) {
    const ids = [...new Set(Array.isArray(holders[g]) ? holders[g] : Object.values(holders[g]).flat())], set = new THREE.Group(), clips = []; set.name = 'Dayrim_weapons_' + g; let cur = 0;
    for (const id of ids) { const L = all.get(id); if (!L) { console.log('MISSING', id); continue; } const { root, clips: c } = L.object(true), i = info.get(id); clips.push(...c); root.position.set(cur - i.bboxMin[0], 0, 0); cur += i.size.width + 0.25; set.add(root); }
    for (const c of set.children) { c.position.x -= cur / 2; c.userData.rowOffset = +c.position.x.toFixed(3); } const sc = new THREE.Scene(); sc.add(set); fs.writeFileSync(`${OUT}/sets/${g}.glb`, await glb(sc, clips)); console.log('set', g, ids.length, Math.round(fs.statSync(`${OUT}/sets/${g}.glb`).size / 1024), 'KB');
  }
}
fs.writeFileSync(`${OUT}/weapons.json`, JSON.stringify({ units: 'metres', frame: 'origin = middle of the grip; the fist closes round the y axis, thumb towards +y; +z points forward, away from the holder; the outer side of the right hand is -x', weapons: [...info.values()].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)) }, null, 1));
const extra = [...all.keys()].filter(k => !order.includes(k)); if (extra.length) console.log('not in the list:', extra.join(' '));
