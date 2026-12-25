// node posed.mjs flame.glb out.bin clip:frac clip:frac ...   -> what Three.js has on screen: triangles (xyz rgb) for every moment
import { readFileSync, writeFileSync } from 'node:fs'; import * as THREE from 'three'; import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
globalThis.self = globalThis; const [, , f, o, ...ms] = process.argv, b = readFileSync(f);
const g = await new Promise((r, j) => new GLTFLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), '', r, j)), out = [], v = new THREE.Vector3();
for (const m of ms) {
  const [c, u] = m.split(':'), mx = new THREE.AnimationMixer(g.scene); const cl = THREE.AnimationClip.findByName(g.animations, c); if (cl) { mx.clipAction(cl).play(); mx.setTime(cl.duration * +u); }
  g.scene.updateMatrixWorld(true); const tri = [];
  g.scene.traverse(k => { if (!k.isMesh) return; const p = k.geometry.attributes.position, c = k.geometry.attributes.color, I = k.geometry.index, P = [], mc = k.material.color, C = (i, q) => (c ? c.getComponent(i, q) : 1) * [mc.r, mc.g, mc.b][q];
    if (k.isSkinnedMesh) k.skeleton.update();
    for (let i = 0; i < p.count; i++) { k.getVertexPosition(i, v); v.applyMatrix4(k.matrixWorld); P.push(v.x, v.y, v.z, C(i, 0), C(i, 1), C(i, 2)); }
    for (let i = 0; i < I.count; i++) { const j = I.getX(i) * 6; for (let q = 0; q < 6; q++) tri.push(P[j + q]); } });
  out.push(tri); mx.stopAllAction();
}
const h = new Uint32Array([out.length, ...out.map(t => t.length)]); writeFileSync(o, Buffer.concat([Buffer.from(h.buffer), ...out.map(t => Buffer.from(new Float32Array(t).buffer))]));
