// QA: writes each piece posed at the end of each clip (and mid-way for loops) as GLBs, for rendering.
// Usage: node pose_check.mjs <set dir> <out dir>
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import fs from 'fs';
globalThis.FileReader = class { readAsArrayBuffer(b) { b.arrayBuffer().then(r => { this.result = r; this.onloadend && this.onloadend(); }); } };
const [SRC, OUT] = process.argv.slice(2); fs.mkdirSync(OUT + '/3d', { recursive: true });
const meta = JSON.parse(fs.readFileSync(fs.readdirSync(SRC + '/3d').filter(f => f.endsWith('3d.json')).map(f => SRC + '/3d/' + f)[0]));
const L = new GLTFLoader(), pieces = [];
for (const p of meta.pieces) {
  const b = fs.readFileSync(`${SRC}/3d/${p.file}`);
  const g = await new Promise((ok, no) => L.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), '', ok, no));
  const names = g.animations.map(a => a.name);
  for (const clip of g.animations) {
    if (/^(Close|PushIn|Return|StandUp|GetUp|Reset|Snuff|PutDown|TurnOff|Roll)/.test(clip.name) && !/Unroll/.test(clip.name)) continue;
    const scene = (await new Promise((ok, no) => L.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), '', ok, no))).scene;
    const mixer = new THREE.AnimationMixer(scene); const act = mixer.clipAction(clip); act.play();
    const loop = p.animations.find(a => a.name === clip.name)?.loop;
    const peak = /^(Knock|Wobble|Swing|Flutter|Bump|Awaken)/.test(clip.name);
    mixer.setTime(loop ? clip.duration * 0.25 : peak ? 0.2 : clip.duration - 1e-4);
    scene.updateMatrixWorld(true);
    const glb = await new GLTFExporter().parseAsync(scene, { binary: true });
    const f = `${p.id}__${clip.name}.glb`; fs.writeFileSync(`${OUT}/3d/${f}`, Buffer.from(glb));
    const bb = new THREE.Box3().setFromObject(scene);
    pieces.push({ ...p, id: `${p.id}__${clip.name}`, name: `${p.name}: ${clip.name}`, file: f, bboxMin: bb.min.toArray(), bboxMax: bb.max.toArray(), sockets: [] });
  }
  console.log(p.id, names.join(' '));
}
fs.writeFileSync(`${OUT}/3d/${meta.set}3d.json`, JSON.stringify({ ...meta, pieces }));
