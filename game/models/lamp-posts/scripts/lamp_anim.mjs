// Adds the TurnOn and TurnOff clips to the lamp post GLBs: the flame socket nodes grow from nothing
// to full size (and overshoot a little), or shrink away. A flame parented to a socket follows it.
// Usage: node lamp_anim.mjs <dir with lamp GLBs + lamps3d.json> <out dir>
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import fs from 'fs';
globalThis.FileReader = class {
  readAsArrayBuffer(b) { b.arrayBuffer().then(r => { this.result = r; this.onloadend && this.onloadend(); }); }
  readAsDataURL(b) { b.arrayBuffer().then(r => { this.result = 'data:application/octet-stream;base64,' + Buffer.from(r).toString('base64'); this.onloadend && this.onloadend(); }); }
};
const [SRC, OUT] = process.argv.slice(2); fs.mkdirSync(OUT, { recursive: true });
const meta = JSON.parse(fs.readFileSync(SRC + '/lamps3d.json'));
const ease = (keys, n = 4) => { const o = []; for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; for (let k = 0; k < n; k++) { const u = k / n, w = u * u * (3 - 2 * u); o.push([t0 + (t1 - t0) * u, a + (b - a) * w]); } } o.push(keys.at(-1)); return o; };
const track = (name, keys) => { const k = ease(keys); return new THREE.VectorKeyframeTrack(name + '.scale', k.map(x => x[0]), k.flatMap(x => [x[1], x[1], x[1]])); };
const L = new GLTFLoader();
for (const lamp of meta.lamps) {
  const b = fs.readFileSync(`${SRC}/${lamp.file}`);
  const g = await new Promise((ok, no) => L.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), '', ok, no));
  const on = [], off = [];
  lamp.sockets.forEach((s, i) => {
    const d = i * 0.2;   // a second lantern lights a moment later
    on.push(track(s.name, [[0, 0.001], ...(d ? [[d, 0.001]] : []), [d + 0.35, 1.25], [d + 0.6, 1]]));
    off.push(track(s.name, [[0, 1], [0.12, 1.1], [0.55, 0.001]]));
  });
  const clips = [new THREE.AnimationClip('TurnOn', -1, on), new THREE.AnimationClip('TurnOff', -1, off)];
  const glb = await new GLTFExporter().parseAsync(g.scene, { binary: true, animations: clips });
  fs.writeFileSync(`${OUT}/${lamp.file}`, Buffer.from(glb));
  lamp.animations = [{ name: 'TurnOn', seconds: +clips[0].duration.toFixed(2), loop: false }, { name: 'TurnOff', seconds: +clips[1].duration.toFixed(2), loop: false }];
  console.log(lamp.id, fs.statSync(`${OUT}/${lamp.file}`).size);
}
meta.animations_note = 'TurnOn / TurnOff scale the flame_socket nodes: a flame added as a child of a socket grows in or dies down with it. Rest pose is on (scale 1).';
fs.writeFileSync(`${OUT}/lamps3d.json`, JSON.stringify(meta, null, 1));
