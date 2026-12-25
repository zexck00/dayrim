// Builds the Dayrim nature sets as GLB files for Three.js.
// Usage (npm packages three 0.170, meshoptimizer): node build_nature.mjs <out dir> [set,set...] [id,id...]
// For each set: <out>/<set>/3d/<id>.glb (one piece per file, at the origin), <out>/<set>/<set>.glb (the whole set,
// one node per piece, in a row) and <out>/<set>/3d/<set>3d.json.
import { THREE, loadSimplifier } from './nature_common.mjs';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import fs from 'fs';
globalThis.FileReader = class { readAsArrayBuffer(b) { b.arrayBuffer().then(r => { this.result = r; this.onloadend && this.onloadend(); }); } };
await loadSimplifier();
const REST = process.env.REST, OUT = process.argv[2] || 'out', ONLY = process.argv[3] ? process.argv[3].split(',') : null, IDS = process.argv[4] ? process.argv[4].split(',') : null;
const SETS = {
  trees: { title: 'Trees', from: './trees.mjs', gap: 1.5 }, hills: { title: 'Hills', from: './hills.mjs', gap: 6 },
  plants: { title: 'Grass and bushes', from: './plants.mjs', gap: 0.6 }, pebbles: { title: 'Pebbles', from: './stones.mjs', gap: 0.4 }, rocks: { title: 'Rocks', from: './stones.mjs', gap: 1 },
  cutwood: { title: 'Cut wood', from: './wood.mjs', gap: 0.6 }, branches: { title: 'Branches', from: './wood.mjs', gap: 0.5 }, insects: { title: 'Insects', from: './insects.mjs', gap: 0.12 },
  moons: { title: 'Moon', from: './sky.mjs', gap: 3 }, suns: { title: 'Sun', from: './sky.mjs', gap: 4 }, planets: { title: 'Planets', from: './sky.mjs', gap: 3 }, stars: { title: 'Stars', from: './sky.mjs', gap: 1.5 }, clouds: { title: 'Clouds', from: './sky.mjs', gap: 4 },
  waterfalls: { title: 'Waterfalls', from: './waterfalls.mjs', gap: 6 }, rivers: { title: 'Rivers', from: './rivers.mjs', gap: 5 },
};
const glb = async (o, a = []) => Buffer.from(await new GLTFExporter().parseAsync(o, { binary: true, animations: a })), r3 = v => [+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3)];
let bad = 0;
for (const [key, def] of Object.entries(SETS)) {
  if (ONLY && !ONLY.includes(key)) continue;
  const dir = `${OUT}/${key}/3d`; fs.mkdirSync(dir, { recursive: true });
  const pieces = (await import(def.from))[key](IDS), index = [], setRoot = new THREE.Group(), setClips = []; setRoot.name = 'Dayrim_' + key; let cur = 0;
  for (const P of pieces) {
    if (IDS && !IDS.includes(P.id)) continue;
    const { root, clips } = P.object(), sc = new THREE.Scene(); sc.add(root); fs.writeFileSync(`${dir}/${P.id}.glb`, await glb(sc, clips));
    if (REST) { fs.mkdirSync(`${REST}/${key}/3d`, { recursive: true }); fs.writeFileSync(`${REST}/${key}/3d/${P.id}.glb`, await glb(sc)); }   // without clips, for pictures
    const bb = new THREE.Box3(); root.updateMatrixWorld(true); let tris = 0, meshes = 0;
    root.traverse(o => { if (!o.isMesh) return; tris += o.geometry.index.count / 3; meshes++; const p = o.geometry.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) bb.expandByPoint(v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld)); });
    const holes = P.solids.map(([n, s]) => [n, s.openEdges()]).filter(x => x[1]); if (holes.length) { bad++; console.log('  OPEN EDGES', P.id, holes); }
    index.push({ id: P.id, name: P.name, description: P.desc, file: `${P.id}.glb`, size: { width: +(bb.max.x - bb.min.x).toFixed(2), height: +(P.mount === 'sky' ? bb.max.y - bb.min.y : bb.max.y).toFixed(2), depth: +(bb.max.z - bb.min.z).toFixed(2) }, bboxMin: r3(bb.min), bboxMax: r3(bb.max), triangles: tris, meshes, ...P.extra,
      animations: P.clips.map(c => ({ name: c.name, seconds: +Math.max(0, ...c.tracks.map(t => t.times.at(-1))).toFixed(2), loop: c.loop })) });
    const { root: copy, clips: cc } = P.object(true); setClips.push(...cc); copy.position.x = cur - bb.min.x; cur += bb.max.x - bb.min.x + def.gap; setRoot.add(copy);
    console.log(key.padEnd(10), P.id.padEnd(18), JSON.stringify(index.at(-1).size), tris, 'tris', meshes, 'meshes', Math.round(fs.statSync(`${dir}/${P.id}.glb`).size / 1024), 'KB');
  }
  for (const c of setRoot.children) { c.position.x -= cur / 2; c.userData.rowOffset = +c.position.x.toFixed(3); }
  const ss = new THREE.Scene(); ss.add(setRoot); fs.writeFileSync(`${OUT}/${key}/${key}.glb`, await glb(ss, setClips));
  if (REST) fs.writeFileSync(`${REST}/${key}/3d/${key}3d.json`, JSON.stringify({ set: key, pieces: index }));
  fs.writeFileSync(`${dir}/${key}3d.json`, JSON.stringify({ set: key, title: def.title, units: 'metres, y up, front faces +Z', origin: pieces[0]?.mount === 'sky' ? 'centre of the piece' : 'centre of the footprint on the ground (y = 0)', pieces: index }, null, 1));
  console.log('set', key, index.length, 'pieces', Math.round(fs.statSync(`${OUT}/${key}/${key}.glb`).size / 1024), 'KB', bad ? 'WITH HOLES' : '');
}
