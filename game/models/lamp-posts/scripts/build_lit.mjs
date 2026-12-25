// Makes lit copies of the lamp posts or candles: a Dayrim 3D flame is built into each flame_socket.
// Usage: node build_lit.mjs <lamps3d.json | books3d.json | wall3d.json> <flame.glb> <out dir>
// Files are named <id>_lit.glb with the orange flame (inferno) and <id>_lit_<flame>.glb with any other.
// The lamp's own clips stay (TurnOn / TurnOff, Light / Snuff, Wobble); the flame's clips (idle, sway, flare, dance, relight)
// are added and drive every flame in the piece. The second flame of a pair runs half a loop behind, so they don't move in step.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { mergeDocuments, dedup, prune, unpartition } from '@gltf-transform/functions';
import fs from 'fs'; import path from 'path';
const [META, FLAME, OUT] = process.argv.slice(2); fs.mkdirSync(OUT, { recursive: true });
const meta = JSON.parse(fs.readFileSync(META)), dir = path.dirname(META);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const LOOPS = ['idle', 'sway', 'flare', 'dance'];           // relight is played once, so both flames of a pair catch together
function half(arr, n, e) {                                  // start a loop halfway through (even key steps, last key = first key)
  const m = n - 1, s = Math.floor(m / 2), out = new Float32Array(arr.length);
  let dot = 0; for (let k = 0; k < e; k++) dot += arr[k] * arr[m * e + k];
  const flip = e === 4 && dot < 0 ? -1 : 1;                 // a full turn ends on the same pose with the opposite sign
  for (let i = 0; i < n; i++) { const j = i + s, w = j >= m ? j - m : j, g = j >= m ? flip : 1; for (let k = 0; k < e; k++) out[i * e + k] = arr[w * e + k] * g; }
  return out;
}
// the Bamboo's paper lantern matches the flame inside it (sRGB); with the orange flame it keeps its own red paper
const PAPER = { frost: '#2468d8', venom: '#3c9e34', arcane: '#7a34cf', blossom: '#e2529c', spirit: '#e8e5da', shadow: '#3a3a44', tide: '#1fb0c0' };
const lin = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const fid = path.basename(FLAME, '.glb'), rows = [];
for (const p of meta.lamps || meta.pieces || meta.props) {
  const file = p.file, socks = p.sockets || []; if (!socks.length) continue;
  const doc = await io.read(path.join(dir, file)), R = doc.getRoot(), own = R.listScenes()[0];
  const clips = new Map();
  for (const [i, s] of socks.entries()) {
    const sock = R.listNodes().find(n => n.getName() === s.name); if (!sock) throw new Error(p.id + ' has no ' + s.name);
    const tag = s.name.replace('flame_socket', '');         // '', '_L' or '_R'
    const fl = await io.read(FLAME), before = new Set(R.listAnimations()), sc = new Set(R.listScenes()), nodes = new Set(R.listNodes());
    mergeDocuments(doc, fl);
    const scene = R.listScenes().find(x => !sc.has(x)), root = scene.listChildren()[0];
    for (const n of R.listNodes()) if (!nodes.has(n)) n.setName(n.getName() + tag);
    scene.removeChild(root); scene.dispose();
    const hold = doc.createNode('flame' + tag).setScale([s.flameHeight, s.flameHeight, s.flameHeight]).setRotation([0, Math.sin(i * 1.1), 0, Math.cos(i * 1.1)]);
    hold.addChild(root); sock.addChild(hold);
    for (const a of R.listAnimations().filter(a => !before.has(a))) {
      if (i && LOOPS.includes(a.getName())) for (const sm of a.listSamplers()) { const o = sm.getOutput(), n = sm.getInput().getCount(); o.setArray(half(o.getArray(), n, o.getElementSize())); }
      const have = clips.get(a.getName());
      if (!have) clips.set(a.getName(), a);
      else { for (const sm of a.listSamplers()) { a.removeSampler(sm); have.addSampler(sm); } for (const c of a.listChannels()) { a.removeChannel(c); have.addChannel(c); } a.dispose(); }
    }
  }
  if (PAPER[fid]) for (const m of R.listMaterials()) {
    const c = lin(PAPER[fid]), a = m.getBaseColorFactor()[3];
    if (m.getName() === 'paper') m.setBaseColorFactor([...c, a]);
    if (m.getName() === 'paper_rib') m.setBaseColorFactor([...c.map(v => v * 0.27), a]);
  }
  R.setDefaultScene(own);
  await doc.transform(dedup(), prune({ keepLeaves: true, keepExtras: true, keepAttributes: true, keepSolidTextures: true }), unpartition());
  const name = file.replace('.glb', fid === 'inferno' ? '_lit.glb' : `_lit_${fid}.glb`); await io.write(path.join(OUT, name), doc);
  const tri = own => { let t = 0; own.traverse(n => { const m = n.getMesh(); if (m) for (const q of m.listPrimitives()) t += (q.getIndices() || q.getAttribute('POSITION')).getCount() / 3; }); return t; };
  rows.push({ id: p.id, file: name, flames: socks.length, flame: fid, triangles: tri(own), clips: R.listAnimations().map(a => a.getName()), kilobytes: Math.round(fs.statSync(path.join(OUT, name)).size / 1024) });
}
console.log(rows.map(r => JSON.stringify(r)).join('\n'));
