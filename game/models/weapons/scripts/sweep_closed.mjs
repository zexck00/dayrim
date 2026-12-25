import * as THREE from 'three';
const V = (x, y, z) => new THREE.Vector3(x, y, z), TAU = Math.PI * 2;
// closed tube through a ring of points
export function sweepClosed(pts, r, rs) {
  const n = pts.length, pos = [], idx = []; const c = pts.reduce((a, p) => a.add(p), V(0, 0, 0)).multiplyScalar(1 / n);
  for (let i = 0; i < n; i++) { const t = pts[(i + 1) % n].clone().sub(pts[(i + n - 1) % n]).normalize(), o = pts[i].clone().sub(c), N = o.sub(t.clone().multiplyScalar(o.dot(t))).normalize(), B = new THREE.Vector3().crossVectors(t, N); for (let j = 0; j < rs; j++) { const a = j / rs * TAU, q = pts[i].clone().addScaledVector(N, Math.cos(a) * r).addScaledVector(B, Math.sin(a) * r); pos.push(q.x, q.y, q.z); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < rs; j++) { const a = i * rs + j, b = i * rs + (j + 1) % rs, d = ((i + 1) % n) * rs + j, e = ((i + 1) % n) * rs + (j + 1) % rs; idx.push(a, b, d, b, e, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g;
}

