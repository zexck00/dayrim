// Example: joins pieces by their connectors into one small stage, and checks that the joints fit.
// Usage: node stage.mjs <out dir with set folders> <stage.glb> [time in the Flow clip]
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import fs from 'fs';
globalThis.self = globalThis; globalThis.FileReader = class { readAsArrayBuffer(b) { b.arrayBuffer().then(r => { this.result = r; this.onloadend && this.onloadend(); }); } };
const [SRC, OUT, TIME = '1.13'] = process.argv.slice(2), L = new GLTFLoader(), load = f => { const b = fs.readFileSync(f); return new Promise((ok, no) => L.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), '', ok, no)); };
const V = (a) => new THREE.Vector3(...a), con = o => (o.userData.connectors ?? o.children[0].userData.connectors);
// puts `next` so that its inflow meets the outflow of `prev`
export function attach(prev, next) {
  const a = con(prev).out, b = con(next).in, da = V(a.direction).applyQuaternion(prev.quaternion), db = V(b.direction);
  next.rotation.y = Math.atan2(da.x, da.z) - Math.atan2(db.x, db.z); next.updateMatrixWorld(true);
  next.position.copy(V(a.position).applyMatrix4(prev.matrixWorld)).sub(V(b.position).applyQuaternion(next.quaternion)); next.updateMatrixWorld(true);
}
const root = new THREE.Group(), get = async (st, id, clip) => { const g = await load(`${SRC}/${st}/3d/${id}.glb`), o = g.scene.children.length === 1 ? g.scene.children[0] : g.scene; const c = g.animations.find(x => x.name === clip); if (c) { const m = new THREE.AnimationMixer(o); m.clipAction(c).play(); m.setTime(+TIME); } o.removeFromParent(); root.add(o); o.updateMatrixWorld(true); return o; };
// corner points of the named meshes at a joint, with morphs applied, in the joint's own frame
const rim = (o, which, re) => { const c = con(o)[which], p0 = V(c.position).applyMatrix4(o.matrixWorld), d = V(c.direction).applyQuaternion(o.quaternion).normalize(), n = new THREE.Vector3(-d.z, 0, d.x), out = []; o.traverse(m => { if (!m.isMesh || !re.test(m.name)) return; const p = m.geometry.attributes.position, mo = m.geometry.morphAttributes.position; for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i); if (mo) mo.forEach((a, k) => { const w = m.morphTargetInfluences[k]; if (w) v.addScaledVector(new THREE.Vector3().fromBufferAttribute(a, i), w); }); v.applyMatrix4(m.matrixWorld).sub(p0); if (Math.abs(v.dot(d)) < 0.004) out.push([v.dot(n), v.y]); } }); return out.sort((a, b) => a[0] - b[0]); };
const at = (l, x) => { let i = l.findIndex(p => p[0] >= x); if (i < 0) return l.at(-1)[1]; if (!i) return l[0][1]; const [a, b] = [l[i - 1], l[i]]; return b[0] - a[0] < 1e-6 ? b[1] : a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };
const gap = (a, b, re, lim) => { const A = rim(a, 'out', re).filter(p => Math.abs(p[0]) < lim), B = rim(b, 'in', re).filter(p => Math.abs(p[0]) < lim); if (!A.length || !B.length) return NaN; return Math.max(...A.map(p => Math.abs(p[1] - at(B, p[0]))), ...B.map(p => Math.abs(p[1] - at(A, p[0])))); };
const chain = [['waterfalls', 'LeapingFall'], ['rivers', 'ShortReach'], ['rivers', 'LeftBend'], ['rivers', 'SteppingStones'], ['rivers', 'RightBend'], ['rivers', 'RiverIsland'], ['rivers', 'LakeEnd']], pl = []; let worst = 0;
for (const [s, i] of chain) { const o = await get(s, i, 'Flow'); if (pl.length) { attach(pl.at(-1), o); const g = gap(pl.at(-1), o, /ground|body_(grass|sand|river)/, 9.05), w = gap(pl.at(-1), o, /_(water|water_deep|pool_water|pool_water_deep)$/, 4.6); worst = Math.max(worst, g, w); console.log(`${pl.at(-1).name} -> ${o.name}: ground step ${(g * 100).toFixed(2)} cm, water step ${(w * 100).toFixed(2)} cm`); } pl.push(o); }
// all pairs
const all = JSON.parse(fs.readFileSync(`${SRC}/rivers/3d/rivers3d.json`)).pieces, falls = JSON.parse(fs.readFileSync(`${SRC}/waterfalls/3d/waterfalls3d.json`)).pieces; let n = 0;
const ends = async (st, l) => { const o = []; for (const p of l) { const a = await get(st, p.id, 'Flow'); a.removeFromParent(); o.push(a); } return o; }, R = await ends('rivers', all), F = await ends('waterfalls', falls);
for (const a of [...R, ...F]) for (const b of [...R, ...F]) { if (!con(a).out || !con(b).in || a === b) continue; const bk = [b.position.clone(), b.quaternion.clone()]; a.updateMatrixWorld(true); attach(a, b); const g = gap(a, b, /body_(grass|sand|river)/, 9.05), w = gap(a, b, /_(water|water_deep|pool_water|pool_water_deep|top_water|top_water_deep)$/, 4.6); n++; worst = Math.max(worst, g || 0, w || 0); if (!(g < 0.02) || !(w < 0.02)) console.log('  MISFIT', a.name, b.name, g, w); b.position.copy(bk[0]); b.quaternion.copy(bk[1]); b.updateMatrixWorld(true); }
console.log(`${n} joints checked at ${TIME} s, biggest step ${(worst * 100).toFixed(2)} cm`);
const put = async (s, i, x, z, r = 0, k = 1, y = 0, c) => { const o = await get(s, i, c ?? 'Sway'); o.position.set(x, y, z); o.rotation.y = r; o.scale.setScalar(k); return o; };
if (OUT !== '-') {
  await put('hills', 'SpiralHill', -36, 14, 0.4); await put('hills', 'SaddleHill', 40, 34, 1.2); await put('hills', 'MeadowKnoll', -22, 52, 0);
  for (const [i, x, z, r] of [['GreatOak', -20, 34, 0], ['WeepingWillow', 20, 44, 1], ['CherryBlossom', 14.5, 30, 0], ['AutumnMaple', -14, 30, 2], ['MountainSpruce', -20, -4, 0], ['MountainSpruce', 21, 2, 2], ['MountainSpruce', 25, -6, 1], ['SilverBirch', 17, 14, 0], ['AppleTree', -13, 40, 0], ['GiantRedwood', 34, 4, 0], ['SilverBirch', -17, 10, 1]]) await put('trees', i, x, z, r);
  for (const [i, x, z] of [['TallGrass', 12, 24], ['RoseBush', 12.5, 22], ['BerryBush', -12.5, 25]]) await put('plants', i, x, z, 0, 1, 0, 'Breeze'); await put('rocks', 'MossyBoulder', 16, 20); await put('rocks', 'BalancedRocks', -16, 22);
  await put('clouds', 'PuffCloud', -30, -40, 0, 2.2, 38, 'Drift'); await put('clouds', 'LongCloud', 28, -50, 0, 2, 44, 'Drift');
  const s = new THREE.Scene(); s.add(root); fs.writeFileSync(OUT, Buffer.from(await new GLTFExporter().parseAsync(s, { binary: true })));
}
