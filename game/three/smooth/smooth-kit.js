// smooth-kit.js: what the three smooth heroes share: the cartoon look, their lights, small helpers and cleaning up. light = without the ink line and without shadows.
export function smoothKit(THREE, { light = false } = {}) {
const V3 = THREE.Vector3, rad = THREE.MathUtils.degToRad;
const ease = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

// Three flat tones and an ink outline. The outline is the same shape, a little fatter, seen from inside.
// keep = a Map that remembers the outline of a hero, so that picking the hero again is quicker.
function toon(mesh, { line = .007, ink = '#0b0d1c', keep, fog = true } = {}) {
  const g = mesh.geometry, ramp = new THREE.DataTexture(new Uint8Array([110, 200, 255]), 3, 1, THREE.RedFormat); ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
  mesh.material.dispose(); mesh.material = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: ramp, fog }); mesh.castShadow = mesh.receiveShadow = !light; if (light) return;
  let out = keep?.get('outline');
  if (!out) { // one direction per place, or the line would tear at hard edges
    const P = g.attributes.position, M = g.attributes.normal, at = new Map(), of = new Uint32Array(P.count), sum = []; out = new Float32Array(P.count * 3);
    for (let i = 0; i < P.count; i++) { const k = `${Math.round(P.getX(i) * 2e4)},${Math.round(P.getY(i) * 2e4)},${Math.round(P.getZ(i) * 2e4)}`; let n = at.get(k); if (n === undefined) { at.set(k, n = sum.length); sum.push(0, 0, 0); } of[i] = n; sum[n] += M.getX(i); sum[n + 1] += M.getY(i); sum[n + 2] += M.getZ(i); }
    for (let i = 0; i < P.count; i++) { const n = of[i], l = Math.hypot(sum[n], sum[n + 1], sum[n + 2]) || 1; for (let j = 0; j < 3; j++) out[i * 3 + j] = sum[n + j] / l; } keep?.set('outline', out);
  }
  g.setAttribute('outline', new THREE.BufferAttribute(out, 3));
  const m = new THREE.MeshBasicMaterial({ color: ink, side: THREE.BackSide, fog }); m.onBeforeCompile = s => { s.vertexShader = 'attribute vec3 outline;\n' + s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + outline * ${line.toFixed(5)};`); }; m.customProgramCacheKey = () => 'ink' + line;
  const o = new THREE.SkinnedMesh(g, m); o.bind(mesh.skeleton, mesh.bindMatrix); o.frustumCulled = false; mesh.add(o);
}

// a warm light from the front that throws the shadow, a coloured one from behind, and light from above
function lights(scene, { back = '#7fb8ff', power = 1.4, ground = '#5b2a3a', box = 2.4, top = 3.6 }) {
  const sun = new THREE.DirectionalLight('#fff4e6', 2.6), rim = new THREE.DirectionalLight(back, power); sun.position.set(-2, 4, 4); rim.position.set(2, 2, -4); sun.castShadow = !light; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = .02;
  Object.assign(sun.shadow.camera, { left: -box, right: box, top, bottom: -1.6 }); scene.add(sun, rim, new THREE.HemisphereLight('#ffffff', ground, 1.1));
}

// takes a hero and the hero's stage off the graphics card
function clean(scene) {
  scene.traverse(o => { o.geometry?.dispose(); for (const m of [o.material ?? []].flat()) { for (const v of Object.values(m)) if (v?.isTexture) v.dispose(); m.dispose(); } o.skeleton?.dispose(); if (o.isLight || o.isInstancedMesh) o.dispose(); }); scene.clear();
}
return { V3, rad, ease, toon, lights, clean, light };
}
