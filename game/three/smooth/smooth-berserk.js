// smooth-berserk.js: what the three smooth heroes share when they go berserk on the character screen: the second coat of colour, the parts that come and go, the flames at their feet and trails of light.
// In matches smooth-fighter.js does the colours and the parts by itself, and the game draws its own flames.
export function smoothBerserk(THREE) {
const V3 = THREE.Vector3, ease = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), TAU = Math.PI * 2;
// a value over time, in straight lines between [second, value]
const along = (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [a, p] = keys[i - 1], [b, q] = keys[i]; return p + (q - p) * (t - a) / (b - a || 1); } return keys.at(-1)[1]; };

// when a sound starts. Most have a time of their own; one with a hit has to start `lead` seconds before it, however quickly the clip plays. -> [second in the clip, seconds of the file to leave out]
const cue = (s, pace = 1) => { if (s.hit === undefined) return [s.t, 0]; return [Math.max(0, s.hit - s.lead * pace), Math.max(0, s.lead - s.hit / pace)]; };

// The model holds two colours for every point: COLOR_0 is the hero as always, COLOR_1 (color_1 here) the hero in berserk. Its fourth number says when that point changes, 0 first and 1 last.
// form.value goes from 0 to 1, and the second coat runs over the body, with a bright edge where it has just arrived.
function coats(material, form, glow = '#ffffff') {
  const hot = { value: new THREE.Color(glow) }, before = material.onBeforeCompile, key = material.customProgramCacheKey();
  material.onBeforeCompile = (s, r) => { before.call(material, s, r); s.uniforms.form = form; s.uniforms.hot = hot; s.vertexShader = 'attribute vec4 color_1; uniform float form; uniform vec3 hot;\n' + s.vertexShader.replace('#include <color_vertex>', `#include <color_vertex>
	{ float on = smoothstep(0., .1, form * 1.1 - color_1.a), turns = min(1., 9. * distance(vColor.rgb, color_1.rgb)); vColor.rgb = mix(vColor.rgb, color_1.rgb, on) + hot * 3. * turns * on * (1. - on); }`); };
  material.customProgramCacheKey = () => key + 'coats'; material.needsUpdate = true; return material;
}
// Some parts are there in one form only (June's hood, her loose hair). They hang on bones of their own, which shrink to nothing. table = mesh.userData.dress: bone -> [from, to] of form
function dresser(bones, { off, on }) {
  const part = ([a, b], f) => clamp((f - a) / (b - a)); let last = -1;
  return f => { if (f === last) return; last = f; for (const n in off) bones[n].scale.setScalar(Math.max(.001, 1 - ease(part(off[n], f)))); for (const n in on) { const r = on[n], u = part(r, f); if (r[2]) bones[n].scale.set(Math.max(.001, u), u > 0 ? 1 : .001, u > 0 ? 1 : .001); else bones[n].scale.setScalar(u <= 0 ? .001 : u >= 1 ? 1 : ease(u) + .12 * Math.sin(Math.PI * u)); } };
}

// ---- the aura: small flames on the ground, beside and behind the feet, never in front of the hero, with a soft light under them and a few sparks
class Flames {
  power = 0; lean = 0;
  constructor(scene, { outer, inner, spark = inner, light = outer, n = 15, size = 1, aura = inner }) {
    this.real = THREE.realAura ? THREE.realAura(scene, aura) : null; // the owner's real fire in place of the small flames (smooth.js)
    const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(.62, .02, .56, .46, .2, .66); s.bezierCurveTo(.1, .76, .12, .88, .02, 1); s.bezierCurveTo(-.06, .8, -.24, .72, -.34, .54); s.bezierCurveTo(-.58, .2, -.42, .0, 0, 0);
    const geo = new THREE.ShapeGeometry(s, 9), flat = (color, o) => new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, fog: false, toneMapped: false, ...o }), make = (c, m, order) => { const q = new THREE.InstancedMesh(geo, flat(c), m); q.frustumCulled = false; q.renderOrder = order; scene.add(q); return q; };
    const d = new Uint8Array(64 * 64 * 4); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) d.set([255, 255, 255, 255 * (1 - Math.min(1, Math.hypot(x - 31.5, y - 31.5) / 31.5)) ** 1.7], (y * 64 + x) * 4); const t = new THREE.DataTexture(d, 64, 64); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
    this.disc = new THREE.Mesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), flat(light, { map: t, transparent: true, depthWrite: false })); this.disc.position.y = .008; this.disc.renderOrder = 1; scene.add(this.disc);
    this.size = size; this.back = make(outer, n, 1); this.core = make(inner, n, 1); this.sparks = make(spark, 10, 1); this.n = n; this.clock = 0; this.o = new THREE.Object3D(); this.show(0);
  }
  show(p) { const real = !!this.real && this.real.on; for (const m of [this.disc, this.back, this.core, this.sparks]) m.visible = p > .01 && (m === this.disc || !real); }
  // feet: the middle between them on the ground; camera: the flames turn to it and keep to the far side
  update(dt, feet, camera) {
    this.clock += dt; const p = this.power; if (this.real) this.real.update(this.clock, p, this.lean, feet, camera); this.show(p); if (p <= .01) return; const { o } = this, t = this.clock, yaw = Math.atan2(camera.position.x - feet.x, camera.position.z - feet.z), up = clamp(camera.position.y / 9);
    for (let i = 0; i < this.n; i++) { const q = (i + .5) / this.n * 2 - 1, a = yaw + Math.PI + q * 1.72, beat = .78 + .22 * Math.sin(t * (9 + i % 4 * 1.7) + i * 2.1), age = (t * (.9 + .13 * (i % 5)) + i * .382) % 1, h = (.17 + .13 * (i * 7 % 5) / 4) * (1 - .25 * Math.abs(q)) * beat * Math.sin(Math.PI * Math.min(1, .25 + age * .75)) ** .6 * p * this.size, r = .34 + .07 * (i % 3) + .04 * Math.sin(t * 2 + i);
      o.position.set(feet.x + Math.sin(a) * r, .004, feet.z + Math.cos(a) * r - this.lean * (.12 + age * .3)); o.rotation.set(0, yaw, (i % 2 ? .1 : -.1) * Math.sin(t * 7 + i)); o.scale.set(h * (i % 2 ? .5 : -.5) * (1 + .25 * (1 - beat)), h, 1); o.updateMatrix(); this.back.setMatrixAt(i, o.matrix);
      o.position.x += Math.sin(yaw) * .012; o.position.z += Math.cos(yaw) * .012; o.scale.multiplyScalar(.56); o.updateMatrix(); this.core.setMatrixAt(i, o.matrix); }
    for (let i = 0; i < 10; i++) { const u = (t * (.55 + .07 * (i % 4)) + i * .271) % 1, a = yaw + Math.PI + ((i * .618) % 1 * 2 - 1) * 1.6, r = .36 + .16 * (i * 3 % 5) / 4; o.position.set(feet.x + Math.sin(a) * r + .03 * Math.sin(t * 5 + i), .05 + u * (.34 + .24 * Math.min(1.6, p)), feet.z + Math.cos(a) * r - this.lean * u * .6); o.rotation.set(0, yaw, Math.PI / 4); o.scale.setScalar(.022 * (1 - u) * Math.min(1, u * 9) * Math.min(1.3, p) + 1e-5); o.updateMatrix(); this.sparks.setMatrixAt(i, o.matrix); }
    for (const m of [this.back, this.core, this.sparks]) m.instanceMatrix.needsUpdate = true; this.disc.position.x = feet.x; this.disc.position.z = feet.z; this.disc.scale.setScalar(.62 + .16 * Math.min(1.8, p) + .02 * Math.sin(t * 8)); this.disc.material.opacity = clamp(.34 * p) * (1 - .3 * up);
  }
}

// ---- a trail of light behind something that flies: give it a new place every frame
class Trail {
  constructor(scene, color, { n = 26, width = .05, opacity = .85 } = {}) {
    const I = [], c = new THREE.Color(color), C = new Float32Array(n * 8); for (let i = 0; i < n - 1; i++) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3); for (let i = 0; i < n; i++) for (const k of [0, 1]) C.set([c.r, c.g, c.b, opacity * (1 - i / (n - 1)) ** 1.3], (i * 2 + k) * 4);
    const g = new THREE.BufferGeometry(); g.setIndex(I); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 4));
    this.m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false })); this.m.frustumCulled = false; this.m.visible = false; this.m.renderOrder = 3; scene.add(this.m); this.n = n; this.width = width; this.pts = [];
  }
  clear() { this.pts = []; this.m.visible = false; }
  step(p, dt, camera, life = .3) { // p = where it is now, or null once it is gone
    for (const q of this.pts) q.t += dt; if (p) this.pts.unshift({ p: p.clone(), t: 0 }); this.pts = this.pts.filter(q => q.t < life); const l = this.pts.length; this.m.visible = l > 2; if (l < 3) return;
    const P = this.m.geometry.attributes.position, a = new V3(), d = new V3(), s = new V3(), e = new V3(); for (let i = 0; i < this.n; i++) { const u = i / (this.n - 1) * (l - 1), k = Math.min(l - 2, Math.floor(u)); a.lerpVectors(this.pts[k].p, this.pts[k + 1].p, u - k); d.subVectors(this.pts[k].p, this.pts[k + 1].p); e.subVectors(camera.position, a); s.crossVectors(d, e).normalize().multiplyScalar(this.width * (1 - .75 * i / (this.n - 1))); P.setXYZ(i * 2, a.x + s.x, a.y + s.y, a.z + s.z); P.setXYZ(i * 2 + 1, a.x - s.x, a.y - s.y, a.z - s.z); } P.needsUpdate = true;
  }
}
return { along, coats, cue, dresser, Flames, Trail };
}
