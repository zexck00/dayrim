// Smaller copies of the per-piece models for the web page (whole-number coordinates, same shapes and clips).
// Usage: node light_copies.mjs <out dir with set folders> <page models dir>
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { quantize, dedup } from '@gltf-transform/functions';
import fs from 'fs';
const [SRC, OUT, ONLY] = process.argv.slice(2), io = new NodeIO().registerExtensions(ALL_EXTENSIONS); let a = 0, b = 0;
for (const s of ONLY ? ONLY.split(',') : fs.readdirSync(SRC)) {
  const d = `${SRC}/${s}/3d`; if (!fs.existsSync(d)) continue; fs.mkdirSync(`${OUT}/${s}`, { recursive: true }); fs.copyFileSync(`${d}/${s}3d.json`, `${OUT}/${s}/${s}3d.json`); let x = 0, y = 0;
  for (const f of fs.readdirSync(d).filter(f => f.endsWith('.glb'))) { const doc = await io.read(`${d}/${f}`); await doc.transform(dedup(), quantize({ quantizePosition: 16, quantizeNormal: 8, quantizationVolume: 'scene', pattern: /^(POSITION|NORMAL)$/, patternTargets: /^(POSITION|NORMAL)$/ })); let u = 0; for (const n of doc.getRoot().listNodes()) if (!n.getName()) n.setName('shape_' + u++); await io.write(`${OUT}/${s}/${f}`, doc); x += fs.statSync(`${d}/${f}`).size; y += fs.statSync(`${OUT}/${s}/${f}`).size; }
  console.log(s, (x / 1e6).toFixed(1), '->', (y / 1e6).toFixed(1), 'MB'); a += x; b += y;
}
console.log('all', (a / 1e6).toFixed(1), '->', (b / 1e6).toFixed(1), 'MB');
