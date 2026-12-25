// Poses every piece part-way through each of its clips and writes the poses as GLBs, for the animation sheets.
// Usage: node pose_nature.mjs <out dir with set folders> <pose dir> [set,set...]
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import fs from 'fs';
globalThis.self = globalThis; globalThis.FileReader = class { readAsArrayBuffer(b) { b.arrayBuffer().then(r => { this.result = r; this.onloadend && this.onloadend(); }); } };
const [SRC, OUT, S] = process.argv.slice(2), L = new GLTFLoader(), load = f => { const b = fs.readFileSync(f); return new Promise((ok, no) => L.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), '', ok, no)); };
for (const st of S ? S.split(',') : fs.readdirSync(SRC)) {
  const meta = JSON.parse(fs.readFileSync(`${SRC}/${st}/3d/${st}3d.json`)), pieces = []; fs.mkdirSync(`${OUT}/${st}/3d`, { recursive: true });
  for (const p of meta.pieces) for (const a of p.animations) {
    if (/^(RollBack|PutBack|Return|Gather|Rebuild|PutDown|StandUp|CloseShell|PickLeaf|Regrow|Grow|Drop$|MoonCovers)/.test(a.name)) continue;   // the way back
    const { scene, animations } = await load(`${SRC}/${st}/3d/${p.file}`), clip = animations.find(c => c.name === a.name); if (!clip) throw new Error(p.id + ' has no clip ' + a.name);
    const mx = new THREE.AnimationMixer(scene); mx.clipAction(clip).play(); mx.setTime(clip.duration * (a.loop ? 0.29 : a.name === 'Snap' ? 0.5 : /Rumble|Rustle/.test(a.name) ? 0.35 : /Jump|Gust|Teeter|Wobble|LookUp|Shoot/.test(a.name) ? 0.42 : 0.8)); scene.updateMatrixWorld(true);
    let bad = 0; scene.traverse(o => { if (o.morphTargetInfluences) for (const w of o.morphTargetInfluences) if (!Number.isFinite(w)) bad++; for (const v of [...o.position.toArray(), ...o.quaternion.toArray(), ...o.scale.toArray()]) if (!Number.isFinite(v)) bad++; }); if (bad) console.log('BAD NUMBERS', p.id, a.name);
    const f = `${p.id}__${a.name}.glb`; fs.writeFileSync(`${OUT}/${st}/3d/${f}`, Buffer.from(await new GLTFExporter().parseAsync(scene, { binary: true })));
    pieces.push({ ...p, id: `${p.id}__${a.name}`, name: `${p.name}: ${a.name}`, file: f });
  }
  fs.writeFileSync(`${OUT}/${st}/3d/${st}3d.json`, JSON.stringify({ ...meta, pieces })); console.log(st, pieces.length, 'poses');
}
