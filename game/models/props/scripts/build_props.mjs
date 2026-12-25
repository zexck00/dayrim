// Builds the Dayrim prop sets as GLB files for Three.js.
// Usage (needs npm package "three" 0.170): node build_props.mjs <out dir> [set,set...]
// For each set it writes <out>/<set>/3d/<id>.glb (one piece per file),
// <out>/<set>/<set>.glb (the whole set in one file, one node per piece, laid out in a row)
// and <out>/<set>/3d/<set>3d.json.
import { THREE } from './common.mjs';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import fs from 'fs';
import { furniture } from './furniture.mjs';
import { books } from './books.mjs';
import { wall } from './wall.mjs';
import { beds } from './beds.mjs';

globalThis.FileReader = class {
  readAsArrayBuffer(b) { b.arrayBuffer().then(r => { this.result = r; this.onloadend && this.onloadend(); }); }
  readAsDataURL(b) { b.arrayBuffer().then(r => { this.result = 'data:application/octet-stream;base64,' + Buffer.from(r).toString('base64'); this.onloadend && this.onloadend(); }); }
};

const OUT = process.argv[2] || 'out';
const ONLY = process.argv[3] ? process.argv[3].split(',') : null;
const SETS = {
  furniture: { title: 'Furniture', make: furniture, gap: 0.5 },
  books: { title: 'Books', make: books, gap: 0.25 },
  wall: { title: 'Wall decorations', make: wall, gap: 0.3 },
  beds: { title: 'Beds', make: beds, gap: 0.6 },
};
const YAW = 0;   // the sprites' view: straight on, like the lamp post sprites

const exportGLB = async (obj, animations = []) => Buffer.from(await new GLTFExporter().parseAsync(obj, { binary: true, animations }));
const r3 = v => [+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3)];

for (const [key, def] of Object.entries(SETS)) {
  if (ONLY && !ONLY.includes(key)) continue;
  const dir = `${OUT}/${key}/3d`; fs.mkdirSync(dir, { recursive: true });
  const props = def.make();
  const index = [];
  const setRoot = new THREE.Group(); setRoot.name = 'Dayrim_' + key;
  let cursor = 0; const setClips = [];
  for (const P of props) {
    if (P.mount === 'wall') P.normalizeWall();
    const { root: obj, clips } = P.object();
    const scene = new THREE.Scene(); scene.add(obj);
    fs.writeFileSync(`${dir}/${P.id}.glb`, await exportGLB(scene, clips));
    const bb = new THREE.Box3().setFromObject(obj);
    let tris = 0, sx0 = 1e9, sx1 = -1e9;
    obj.updateMatrixWorld(true);
    obj.traverse(o => {
      if (!o.isMesh) return;
      tris += o.geometry.index.count / 3;
      const p = o.geometry.attributes.position, v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); const x = v.x * Math.cos(YAW) + v.z * Math.sin(YAW); sx0 = Math.min(sx0, x); sx1 = Math.max(sx1, x); }
    });
    index.push({
      id: P.id, name: P.name, description: P.desc, mount: P.mount, file: `${P.id}.glb`,
      size: { width: +(bb.max.x - bb.min.x).toFixed(2), height: +(bb.max.y - bb.min.y).toFixed(2), depth: +(bb.max.z - bb.min.z).toFixed(2) },
      bboxMin: r3(bb.min), bboxMax: r3(bb.max), spriteSpan: [+sx0.toFixed(3), +sx1.toFixed(3)], triangles: tris, ...P.extra,
      sockets: P.sockets.map(s => ({ name: s.name, position: r3(s.p), flameHeight: s.h })),
      animations: P.clips.map(c => ({ name: c.name, seconds: +Math.max(0, ...c.tracks.map(t => t.times.at(-1))).toFixed(2), loop: c.loop })),
    });
    // whole-set file: each piece is its own node, placed in a row (set position to 0,0,0 when you use one)
    const { root: copy, clips: setC } = P.object(true); setClips.push(...setC);
    copy.position.x = cursor - bb.min.x; copy.userData.rowOffset = +copy.position.x.toFixed(3);
    cursor += (bb.max.x - bb.min.x) + def.gap;
    setRoot.add(copy);
    console.log(key, P.id, tris, 'tris', fs.statSync(`${dir}/${P.id}.glb`).size, 'bytes');
  }
  for (const c of setRoot.children) c.position.x -= cursor / 2;
  const ss = new THREE.Scene(); ss.add(setRoot);
  fs.writeFileSync(`${OUT}/${key}/${key}.glb`, await exportGLB(ss, setClips));
  fs.writeFileSync(`${dir}/${key}3d.json`, JSON.stringify({
    set: key, title: def.title,
    units: 'metres, y up, front faces +Z',
    origin: key === 'wall' ? 'bottom centre of the back, which sits flat on the wall (z = 0)' : 'centre of the footprint on the floor (y = 0)',
    pieces: index,
  }, null, 1));
  console.log('set', key, props.length, 'pieces', fs.statSync(`${OUT}/${key}/${key}.glb`).size, 'bytes');
}
