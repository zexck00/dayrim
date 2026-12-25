// node simplify.mjs in.bin out.bin target_triangles  (in: uint32 nv, uint32 ni, float32 xyz*nv, uint32 index*ni)
import { readFileSync, writeFileSync } from 'node:fs';
import { MeshoptSimplifier as S } from 'meshoptimizer';
await S.ready;
const [, , fi, fo, n] = process.argv, b = readFileSync(fi), ab = b.buffer.slice(b.byteOffset, b.byteOffset + b.length);
const [nv, ni] = new Uint32Array(ab, 0, 2), P = new Float32Array(ab, 8, nv * 3), I = new Uint32Array(ab, 8 + nv * 12, ni);
const [r, e] = S.simplify(I, P, 3, n * 3, 0.02);
writeFileSync(fo, Buffer.from(r.buffer, r.byteOffset, r.byteLength)); console.log('simplified', ni / 3, '->', r.length / 3, 'error', e);
