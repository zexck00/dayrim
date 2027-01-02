// real-fire.js: real-looking fire for Three.js. Each fire is a small looping film of simulated burning gas, in 3D.
// The drawing code follows every line of sight through the film and turns the mix of fuel and air into thin glowing sheets.
// One Fire = one kind of flame, any number of copies, one draw call.
//
//   const film = await loadFilm('medium.flame');              // or parseFilm(arrayBuffer)
//   const fire = new Fire(THREE, film, { max: 32, steps: 40 }); scene.add(fire.mesh);
//   const f = fire.add({ x, y, z, high: 1.2 });               // high: how tall it usually is, in the units of your scene
//   fire.update(seconds, camera.position);                    // every frame. The eye must be the real one
//   fire.light(f, seconds)                                    // how bright it is right now, about 0.5 to 1.4, for a lamp beside it
//   act(f, 'flare', secondsSinceItBegan)                      // idle, sway, flare, dance, relight, as the first flames had them
//   const shine = new Shine(THREE); scene.add(shine.mesh); shine.add(f, { sparks: 7 }); shine.update(seconds, camera.position);  // sparks and a soft shine
//
// A fire f can be changed at any time: x, y, z, high, wide, turn, leanX and leanZ (wind), power (0 is out), colour, speed, top (nothing above it).
// Round a body: fire.add({ high: bodyHeight, half: 1, near: .1 }) draws only what is behind the middle, on an upright wall just behind the body.
//
// It never reads cameraPosition, so it also works where the camera is folded into the projection.

export const COLOURS = { // thin: the colour of a thin veil. hot: what the thick heart turns to. cap: below 1 the heart is dark and only the edges shine
  inferno: { thin: [1, .04, .004], hot: [1, .18, .014] },
  frost: { thin: [.005, .07, 1], hot: [.06, .38, 1] },
  venom: { thin: [.012, .55, .03], hot: [.17, 1, .045] },
  arcane: { thin: [.17, .008, 1], hot: [.36, .07, 1] },
  blossom: { thin: [1, .012, .22], hot: [1, .13, .46] },
  spirit: { thin: [.10, .125, .19], hot: [.30, .345, .46] },
  shadow: { thin: [.34, .22, .62], hot: [.012, .010, .018], cap: .5 },
  tide: { thin: [.004, .30, .46], hot: [.07, .78, 1] },
};

// any other colour: give the colour its bright middle should have, like '#6bff2e'
export function colourFrom(hex) {
  const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4), m = Math.max(...v, .002), k = Math.min(1, Math.sqrt(m) + .15), h = v.map(x => Math.max(x / m, .004)), grey = Math.min(...h) > .55 ? .5 : 1;
  return { thin: h.map(x => x ** 1.7 * k * grey * (grey < 1 ? .4 : 1)), hot: h.map(x => x * k * grey) };
}

// unpacks the film. The browser does it beside the page; where it can't, the few lines below do
async function unpack(bytes) {
  if (typeof DecompressionStream === 'function') try { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()); } catch { /* an older browser */ }
  return inflate(bytes);
}
export function inflate(src) {
  let out = new Uint8Array(1 << 22), n = 0, at = 0, hold = 0, have = 0; const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  const bits = k => { while (have < k) { hold |= src[at++] << have; have += 8; } const v = hold & ((1 << k) - 1); hold >>>= k; have -= k; return v; };
  const tree = len => { const count = new Uint16Array(16), first = new Uint16Array(16), sym = new Uint16Array(len.length); for (const l of len) count[l]++; count[0] = 0; for (let i = 1; i < 16; i++) first[i] = first[i - 1] + count[i - 1]; const next = first.slice(); len.forEach((l, i) => { if (l) sym[next[l]++] = i; }); return { count, sym }; };
  const read = t => { let code = 0, first = 0, i = 0; for (let l = 1; l < 16; l++) { code |= bits(1); const c = t.count[l]; if (code - c < first) return t.sym[i + code - first]; i += c; first = (first + c) << 1; code <<= 1; } throw Error('the film is damaged'); };
  const room = k => { if (n + k > out.length) { const o = new Uint8Array(Math.max(out.length * 2, n + k)); o.set(out); out = o; } };
  const L0 = tree([...Array(288)].map((_, i) => i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8)), D0 = tree(Array(30).fill(5));
  for (let last = 0; !last;) { last = bits(1); const kind = bits(2);
    if (kind === 0) { hold = have = 0; const k = src[at] | src[at + 1] << 8; at += 4; room(k); out.set(src.subarray(at, at + k), n); n += k; at += k; continue; }
    let L = L0, D = D0; if (kind === 2) { const a = bits(5) + 257, b = bits(5) + 1, c = bits(4) + 4, cl = Array(19).fill(0); for (let i = 0; i < c; i++) cl[[16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15][i]] = bits(3); const t = tree(cl), len = []; while (len.length < a + b) { const s = read(t); if (s < 16) len.push(s); else { const v = s === 16 ? len.at(-1) : 0; for (let k = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); k--;) len.push(v); } } L = tree(len.slice(0, a)); D = tree(len.slice(a)); }
    for (;;) { const s = read(L); if (s === 256) break; if (s < 256) { room(1); out[n++] = s; continue; } const k = LB[s - 257] + bits(LX[s - 257]), d = read(D), back = DB[d] + bits(d < 4 ? 0 : (d >> 1) - 1); room(k); for (let i = 0; i < k; i++, n++) out[n] = out[n - back]; } }
  return out.subarray(0, n);
}
export async function parseFilm(buf) {
  const b = new Uint8Array(buf); if (String.fromCharCode(...b.subarray(0, 4)) !== 'FLM1') throw Error('not a flame film');
  const n = new DataView(b.buffer, b.byteOffset).getUint32(4, true), m = JSON.parse(new TextDecoder().decode(b.subarray(8, 8 + n))), all = await unpack(b.subarray(8 + n)), cells = m.n[0] * m.n[1] * m.n[2] * m.frames, more = m.vn[0] * m.vn[1] * m.vn[2] * m.frames * 3;
  if (all.length !== cells + more) throw Error('the film is not whole'); m.mix = all.subarray(0, cells); m.vel = all.subarray(cells); return m;
}
export async function loadFilm(url) { const r = await fetch(url); if (!r.ok) throw Error(url + ' ' + r.status); return parseFilm(await r.arrayBuffer()); }

// puts the pictures of the film beside each other in one 3D texture: tiles across, rows up, depth stays
function tile(data, n, frames, tiles, ch, from = ch) {
  const [nx, ny, nz] = n, rows = Math.ceil(frames / tiles), W = nx * tiles, H = ny * rows, o = new Uint8Array(W * H * nz * ch);
  for (let f = 0; f < frames; f++) { const tx = (f % tiles) * nx, ty = Math.floor(f / tiles) * ny; for (let z = 0; z < nz; z++) for (let y = 0; y < ny; y++) { const s = (((f * nz + z) * ny + y) * nx) * from, d = ((z * H + ty + y) * W + tx) * ch; if (ch === from) o.set(data.subarray(s, s + nx * ch), d); else for (let x = 0; x < nx; x++) { for (let c = 0; c < from; c++) o[d + x * ch + c] = data[s + x * from + c]; o[d + x * ch + 3] = 255; } } }
  return { o, W, H, D: nz, rows };
}
function cloud(n) { // smooth noise that repeats, three numbers a point
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, o = new Uint8Array(n * n * n * 4), G = [8, 16].map(m => { const a = new Float32Array(m * m * m * 3); for (let i = 0; i < a.length; i++) a[i] = rnd() * 2 - 1; return [m, a]; }), sm = t => t * t * (3 - 2 * t);
  for (let z = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (let c = 0; c < 4; c++) { let v = 0; if (c < 3) G.forEach(([m, a], k) => { const q = [x, y, z].map(w => w / n * m), i = q.map(Math.floor), u = q.map((w, j) => sm(w - i[j])); let s = 0; for (let b = 0; b < 8; b++) { const e = [b & 1, b >> 1 & 1, b >> 2], id = e.map((w, j) => (i[j] + w) % m); s += a[((id[2] * m + id[1]) * m + id[0]) * 3 + c] * e.reduce((r, w, j) => r * (w ? u[j] : 1 - u[j]), 1); } v += s * (k ? .5 : 1); }); o[((z * n + y) * n + x) * 4 + c] = Math.max(0, Math.min(255, 128 + v * 95)); }
  return { o, W: n, H: n, D: n };
}
let CLOUD;
const step = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const glow = (x, c) => c.haze * step(c.h0, c.h1, x) + step(c.e0, c.e0 + c.e1, x) * (c.core + (1 - c.core) * Math.exp(-Math.pow(Math.max(0, x - 1.4), 1.3) / c.fall));

// the eye in the fires' own space, so they may hang in a group that is turned, scaled or mirrored
function here(o, eye) { o.mesh.updateWorldMatrix(true, false); o.back ||= new o.T.Matrix4(); o.material.uniforms.uEye.value.copy(eye).applyMatrix4(o.back.copy(o.mesh.matrixWorld).invert()); }

export class Fire {
  constructor(T, film, o = {}) {
    this.T = T; this.film = film; const max = this.max = o.max || 16; this.count = 0; this.items = [];
    const look = this.look = { e0: .8, e1: .45, core: .1, fall: 1.1, bright: 54, solid: .25, cool: 1, veil: 2, fine: .1, often: 1.8, rise: 1.5, haze: 0, h0: .08, h1: .8, aura: 0, around: .3, ...film.look, ...o.look };
    const tex = (t, fmt) => { const x = new T.Data3DTexture(t.o, t.W, t.H, t.D); x.format = fmt; x.type = T.UnsignedByteType; x.minFilter = x.magFilter = T.LinearFilter; x.unpackAlignment = 1; x.generateMipmaps = false; x.needsUpdate = true; return x; };
    const a = tile(film.mix, film.n, film.frames, film.tiles, 1), b = tile(film.vel, film.vn, film.frames, film.tiles, 4, 3); film.rows = a.rows;
    this.mix = tex(a, T.RedFormat); this.vel = tex(b, T.RGBAFormat);
    CLOUD ||= cloud(32); this.cloud = tex(CLOUD, T.RGBAFormat); this.cloud.wrapS = this.cloud.wrapT = this.cloud.wrapR = T.RepeatWrapping;
    const N = 256, lut = new Float32Array(N + 1); let sum = 0; for (let i = 0; i <= N; i++) { const s = (i - .5) / N * film.mx, x = film.lo + film.K * s / (1 - s); if (i) sum += glow(x, look) / N; lut[i] = sum; }
    this.table = new T.DataTexture(lut, N + 1, 1, T.RedFormat, T.FloatType); this.table.minFilter = this.table.magFilter = T.NearestFilter; this.table.needsUpdate = true;
    const g = this.geometry = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = 0;
    const at = (n, s) => { const x = new T.InstancedBufferAttribute(new Float32Array(max * s), s); x.setUsage(T.DynamicDrawUsage); g.setAttribute(n, x); return x; };
    this.a = { iPos: at('iPos', 4), iTime: at('iTime', 4), iHow: at('iHow', 4), iThin: at('iThin', 4), iHot: at('iHot', 4) };
    const steps = o.steps || 40, B = film.box, S = film.stretch || 1, H = film.high * S; // stretch: drawn a little taller than it was simulated, so the tongues are more pointed
    this.material = new T.ShaderMaterial({ glslVersion: T.GLSL3, transparent: true, forceSinglePass: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendEquation: T.AddEquation, premultipliedAlpha: true, toneMapped: false,
      defines: { STEPS: steps, VEIL: look.veil.toFixed(3), JITTER: (o.jitter ?? 0).toFixed(2), SMOOTH: o.smooth === false ? 0 : 1, FINE: o.fine === false ? 0 : 1, AURA: look.aura > 0 ? 1 : 0, LINEAR: o.linear ? 1 : 0 },
      uniforms: { uMix: { value: this.mix }, uVel: { value: this.vel }, uTable: { value: this.table }, uEye: { value: new T.Vector3() }, uBox: { value: new T.Vector3(B[0] / H, B[1] * S / H, B[0] / H) }, uTiles: { value: new T.Vector2(film.tiles, film.rows) }, uCells: { value: new T.Vector3(...film.n) }, uVelCells: { value: new T.Vector3(...film.vn) }, uMove: { value: new T.Vector3(1, S, 1).multiplyScalar(film.vmax / film.fps / H) }, uFrames: { value: film.frames }, uLook: { value: new T.Vector4(look.bright, look.solid, look.cool, 0) }, uAura: { value: new T.Vector4(look.aura, look.around, 0, 0) }, uCloud: { value: this.cloud }, uFine: { value: new T.Vector3(look.fine, look.often, 0) } },
      vertexShader: `
        in vec4 iPos, iTime, iHow; in vec4 iThin, iHot; // iPos: place, height. iTime: film place, turn, lean x, lean z. iHow: power, near, half, wide
        uniform vec3 uEye, uBox; out vec3 vRay; flat out vec3 vEye; flat out vec4 vTime, vHow; flat out vec4 vThin, vHot; flat out vec3 vAxis;
        void main(){
          float high = iPos.w; vec3 b = uBox * vec3(iHow.w, 1., iHow.w) * high; vec3 mid = iPos.xyz + vec3(0., .5*b.y, 0.);
          vec3 d = mid - uEye; float far = max(length(d), 1e-4); d /= far; vec3 up = abs(d.y) > .999 ? vec3(0., 0., 1.) : vec3(0., 1., 0.); vec3 r = normalize(cross(d, up)), u = cross(r, d);
          float bx = .5*b.x*1.05; vec2 lean = iTime.zw * high; float reach = bx*length(d.xz) + .5*b.y*abs(d.y); float w = bx*length(r.xz) + .5*length(lean); float h = bx*length(u.xz) + .5*b.y*abs(u.y) + .5*length(lean);
          float grow = far / max(far - reach, .18*far); vec3 p = mid + vec3(.5*lean.x, 0., .5*lean.y) + (r*position.x*w + u*position.y*h)*grow;
          if (abs(iHow.z) > .5) { vec2 dh = normalize(d.xz + 1e-5); vec3 q = p - uEye; float k = dot(iPos.xz + dh*iHow.y*high - uEye.xz, dh)/max(dot(q.xz, dh), .05*far); p = uEye + q*clamp(k, .4, 2.5); } // round a body: on an upright wall through its middle, so it stays behind it
          vEye = (uEye - iPos.xyz) / high; vRay = (p - uEye) / high; vTime = iTime; vHow = iHow; vThin = iThin; vHot = iHot; vAxis = d;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
          if (iHow.y > 0. && abs(iHow.z) < .5) { vec4 q = projectionMatrix * modelViewMatrix * vec4(p - normalize(p - uEye)*iHow.y*high, 1.); gl_Position.z = q.z/q.w*gl_Position.w; } // pulled towards the eye, so the ground does not cut off the foot
        }`,
      fragmentShader: `
        precision highp float; precision highp sampler3D; in vec3 vRay; flat in vec3 vEye; flat in vec4 vTime, vHow; flat in vec4 vThin, vHot; flat in vec3 vAxis; out vec4 oCol;
        uniform sampler3D uMix, uVel; uniform sampler2D uTable; uniform vec3 uBox, uCells, uVelCells; uniform vec2 uTiles; uniform vec4 uLook; uniform vec3 uMove; uniform float uFrames; uniform sampler3D uCloud; uniform vec3 uFine; uniform vec4 uAura;
        float table(float s){ float x = s*256., i = floor(x); return mix(texelFetch(uTable, ivec2(int(i), 0), 0).r, texelFetch(uTable, ivec2(min(int(i) + 1, 256), 0), 0).r, x - i); }
        vec3 cell(vec3 p, float f, vec3 n){ p = clamp(p, .5/n, 1. - .5/n); return vec3((vec2(mod(f, uTiles.x), floor(f/uTiles.x)) + p.xy)/uTiles, p.z); }
        float mixAt(vec3 p, float f0, float f1, float t){
          #if FINE
          vec3 q = p*uBox; p += (texture(uCloud, vec3(q.x, (q.y - uFine.z)*.5, q.z)*uFine.y + vTime.y).xyz - .5)*uFine.x*smoothstep(.02, .5, q.y)*vec3(1., .6, 1.)/uBox; // wrinkles finer than the film holds
          #endif
          #if SMOOTH
          vec3 v = (texture(uVel, cell(p, f0, uVelCells)).xyz*255. - 128.)/127.*uMove/uBox; // the gas moves on between two pictures
          return mix(texture(uMix, cell(p - v*t, f0, uCells)).r, texture(uMix, cell(p + v*(1. - t), f1, uCells)).r, t);
          #else
          return texture(uMix, cell(p, t < .5 ? f0 : f1, uCells)).r;
          #endif
        }
        float noise(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); }
        void main(){
          vec3 box = uBox*vec3(vHow.w, 1., vHow.w); vec3 e = vEye, d = normalize(vRay); float cs = cos(vTime.y), sn = sin(vTime.y);
          // lean: higher gas stands further downwind, so the line of sight is sheared the other way
          vec2 lean = vTime.zw; e.xz -= lean*e.y; vec3 dl = d; dl.xz -= lean*d.y;
          e.xz = vec2(cs*e.x - sn*e.z, sn*e.x + cs*e.z); dl.xz = vec2(cs*dl.x - sn*dl.z, sn*dl.x + cs*dl.z);
          vec3 lo = vec3(-.5*box.x, 0., -.5*box.z), hi = vec3(.5*box.x, box.y, .5*box.z), iv = 1./(dl + vec3(equal(dl, vec3(0.)))*1e-6), a = (lo - e)*iv, b = (hi - e)*iv, mn = min(a, b), mx = max(a, b);
          float t0 = max(max(mn.x, mn.y), max(mn.z, 0.)), t1 = min(min(mx.x, mx.y), mx.z);
          float qa = dot(dl.xz, dl.xz), qb = dot(e.xz, dl.xz), qr = .5*box.x, qd = qb*qb - qa*(dot(e.xz, e.xz) - qr*qr); if (qd <= 0.) discard; qd = sqrt(qd); t0 = max(t0, (-qb - qd)/max(qa, 1e-6)); t1 = min(t1, (-qb + qd)/max(qa, 1e-6)); // the film is round
          float axis = -dot(e.xz, dl.xz)/max(dot(dl.xz, dl.xz), 1e-5); if (vHow.z > .5) t0 = max(t0, axis); else if (vHow.z < -.5) t1 = min(t1, axis); // only the half behind, or in front of, what it burns round
          if (t1 <= t0) discard;
          float F = uTiles.x*uTiles.y; float f0 = floor(vTime.x), tt = vTime.x - f0, f1 = f0 + 1.; if (f1 >= uFrames) f1 = 0.;
          float ds = (t1 - t0)/float(STEPS), t = t0 + ds*(.5 + JITTER*(noise(gl_FragCoord.xy) - .5)); vec3 p = (e + dl*t - lo)/box, dp = dl*ds/box; float s = mixAt(p, f0, f1, tt), c = table(s), hot = 0., red = 0.;
          for (int i = 1; i < STEPS; i++) { p += dp; float s2 = mixAt(p, f0, f1, tt), c2 = table(s2);
            if (s + s2 > .004) { float g = abs(s2 - s) > .004 ? (c2 - c)/(s2 - s) : (table(min(1., s + .004)) - table(s))/.004; float y = p.y*box.y;
              float foot = smoothstep(-.02, .12, y); float cool = smoothstep(.35, 1.15, y)*uLook.z; float w = g*foot*(1. - .5*min(1., cool))*(1. - smoothstep(vThin.w*.55, vThin.w, y)); hot += w*max(0., 1. - .75*cool); red += w*(.35 + cool); }
            s = s2; c = c2; }
          float k = ds*uLook.x*vHow.x; hot *= k; red *= k*.35; float all = hot + red; if (abs(vHow.z) > .5) { float soft = smoothstep(.002, .09, vEye.y + vRay.y); hot *= soft; red *= soft; all *= soft; } float veil = all/(all + VEIL); // round a body: no hard line where its wall meets the ground // very thin veils all but vanish
          vec3 L = (hot*vHot.rgb + red*vThin.rgb)*veil*1.25;
          #if AURA
          { float tc = max(0., -dot(e.xz, dl.xz)/max(dot(dl.xz, dl.xz), 1e-4)); tc = min(tc, t1); vec3 c = e + dl*tc; float yb = clamp(c.y, .1, .86), out_ = length(vec2(length(c.xz), (c.y - yb)*.85)); // how far the line of sight passes from the body
            float n1 = texture(uCloud, vec3(c.x*.8, c.y*.22 - uAura.z, c.z*.8) + vTime.y).x, n2 = texture(uCloud, vec3(c.x*2.1, c.y*.5 - uAura.w, c.z*2.1) + vTime.y).y, n = n1*.65 + n2*.35; // slow veils that rise
            float top = smoothstep(.75, 1.15, c.y); float wide = uAura.y*(.35 + 1.1*smoothstep(.2, .8, n))*mix(1.1, .75, c.y); float g = exp(-pow(out_/wide, 1.5))*smoothstep(-.03, .1, c.y)*(.5 + n)*(1. - .6*top)*(1. - smoothstep(vThin.w*.4, vThin.w, c.y));
            g = pow(g*uAura.x, 2.2)*vHow.x*smoothstep(.002, .09, vEye.y + vRay.y)*(1. - smoothstep(.55, .98, length(c.xz)/qr)); all += g*.6; L += g*mix(vThin.rgb, vHot.rgb, clamp(.1 + g*.6, 0., 1.)); veil = 1.; }
          #endif
          vec3 col = (1. - exp(-L))*vHot.w;
          if (vHot.w < 1.) col = vHot.rgb*(1. - exp(-all*veil)) + vThin.rgb*vThin.rgb*vHot.w*exp(-all*.8)*smoothstep(0., .5, all); // the black flame: a dark heart, a faint shine along the edges
          float al = 1. - exp(-all*veil*(vHot.w < 1. ? max(1.1, uLook.y) : uLook.y)); if (al < .002 && max(col.r, max(col.g, col.b)) < .00015) discard;
          
          #if LINEAR
          oCol = vec4(col, al);
          #else
          oCol = vec4(pow(col, vec3(1./2.2)), al);
          #endif

        }` });
    const m = this.mesh = new T.Mesh(g, this.material); m.frustumCulled = false; m.renderOrder = o.order ?? 10; m.matrixAutoUpdate = false;
  }
  add(o) { if (this.count >= this.max) throw Error('no room for another flame'); const f = { x: 0, y: 0, z: 0, high: 1, turn: Math.random() * 6.283, start: Math.random(), speed: this.film.speed ?? .8, power: 1, near: 0, half: 0, wide: 1, top: 99, leanX: 0, leanZ: 0, colour: COLOURS.inferno, ...o }; this.items.push(f); this.count = this.items.length; return f; }
  remove(f) { const i = this.items.indexOf(f); if (i >= 0) this.items.splice(i, 1); this.count = this.items.length; }
  place(f, now) { const n = this.film.frames; return ((f.start * n + now * this.film.fps * f.speed) % n + n) % n; }
  light(f, now) { const p = this.place(f, now), i = Math.floor(p), L = this.film.light, a = L[i % L.length], b = L[(i + 1) % L.length]; return (a + (b - a) * (p - i)) * f.power; }
  update(now, eye) {
    const { iPos, iTime, iHow, iThin, iHot } = this.a; const u = this.material.uniforms; here(this, eye); u.uFine.value.z = (now * this.look.rise) % (2 / this.look.often); u.uAura.value.z = (now * .13) % 1; u.uAura.value.w = (now * .42) % 1;
    this.items.forEach((f, i) => { iPos.setXYZW(i, f.x, f.y, f.z, f.high); iTime.setXYZW(i, this.place(f, now), f.turn, f.leanX, f.leanZ); iHow.setXYZW(i, f.power, f.near, f.half, f.wide); const c = f.colour; iThin.setXYZW(i, ...c.thin, f.top); iHot.setXYZW(i, ...c.hot, c.cap ?? 1); });
    for (const k in this.a) this.a[k].needsUpdate = true; this.geometry.instanceCount = this.count;
  }
  dispose() { this.mix.dispose(); this.vel.dispose(); this.cloud.dispose(); this.table.dispose(); this.geometry.dispose(); this.material.dispose(); }
}

// The five movements of the first Dayrim flames, for the same words. f: a fire from add(). s: seconds since the movement began. Call it every frame before update()
export const ACTS = { idle: 0, sway: 2.4, flare: .86, dance: 3.33, relight: 1.5 }; // how long each one lasts
export function act(f, name, s) {
  const r = f.rest ||= { high: f.high, power: f.power, leanX: f.leanX, leanZ: f.leanZ }, L = ACTS[name] || 1, u = (s / L) % 1, a = u * Math.PI * 2, sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }; f.high = r.high; f.power = r.power; f.leanX = r.leanX; f.leanZ = r.leanZ;
  if (name === 'sway') f.leanX += .26 * Math.sin(a) + .08 * Math.sin(a * 2 + 1);
  else if (name === 'dance') { f.leanX += .2 * Math.cos(a * 2); f.leanZ += .2 * Math.sin(a * 2); f.high *= 1 + .08 * Math.sin(a * 4); }
  else if (name === 'flare') { const k = sm(0, .22, u) * (1 - sm(.35, 1, u)); f.high *= 1 + .5 * k; f.power *= 1 + .7 * k; }
  else if (name === 'relight') { const k = (1 - sm(0, .42, u)) + sm(.5, .78, u), over = sm(.5, .78, u) * (1 - sm(.8, 1, u)); f.high *= .22 + .78 * k + .22 * over; f.power *= .3 + .7 * k + .4 * over; }
}

// Sparks that fly up, and the soft shine round a fire: one draw call for all fires of a scene
export class Shine {
  constructor(T, o = {}) {
    this.T = T; const max = this.max = o.max || 256; this.items = []; const g = this.geometry = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = 0;
    const at = (n, s) => { const x = new T.InstancedBufferAttribute(new Float32Array(max * s), s); x.setUsage(T.DynamicDrawUsage); g.setAttribute(n, x); return x; }; this.a = { iPos: at('iPos', 4), iSeed: at('iSeed', 4), iCol: at('iCol', 4) };
    this.material = new T.ShaderMaterial({ glslVersion: T.GLSL3, transparent: true, forceSinglePass: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendEquation: T.AddEquation, toneMapped: false, uniforms: { uEye: { value: new T.Vector3() }, uTime: { value: 0 }, uDot: { value: o.dot || .0011 } },
      vertexShader: `
        in vec4 iPos, iSeed, iCol; uniform vec3 uEye; uniform float uTime, uDot; out vec2 vAt; flat out vec4 vCol; flat out float vKind; // iSeed: chance, 0 shine or 1 spark, seconds it lives, how far apart they start
        vec3 path(float u, float k){ float a = k*40. + u*(2. + 3.*fract(k*7.)), r = iSeed.w*(.25 + .9*fract(k*13.))*(1. - .35*u) + .16*u*sin(u*9. + k*50.); return vec3(cos(a)*r, .12 + (1.1 + .9*fract(k*5.))*u*(1.3 - .3*u), sin(a)*r)*iPos.w; }
        void main(){ vAt = position.xy; vCol = iCol; vKind = iSeed.y; vec3 c, r, u;
          if (iSeed.y < .5) { c = iPos.xyz + vec3(0., .42*iPos.w, 0.); vec3 d = normalize(c - uEye); r = normalize(cross(d, abs(d.y) > .999 ? vec3(0., 0., 1.) : vec3(0., 1., 0.))); u = cross(r, d); float s = iSeed.w*iPos.w; r *= s; u *= s; }
          else { float n = uTime/iSeed.z + iSeed.x*17., l = fract(n), k = fract(iSeed.x*3.7 + floor(n)*.618); vec3 a = path(l, k), b = path(l + .03, k); c = iPos.xyz + a; vec3 d = c - uEye; float far = length(d); u = normalize(b - a); r = normalize(cross(d, u)); float s = max(.0055*iPos.w*(.6 + .8*fract(k*9.)), far*uDot); r *= s; u *= s*2.6; vCol.a *= smoothstep(0., .08, l)*(1. - smoothstep(.35, 1., l))*(.55 + .45*sin(uTime*(20. + 30.*k) + k*60.)); }
          vec3 p = c + r*position.x + u*position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
          if (iSeed.y < .5) { vec4 q = projectionMatrix * modelViewMatrix * vec4(p - normalize(p - uEye)*iPos.w*.7, 1.); gl_Position.z = q.z/q.w*gl_Position.w; } }`,
      fragmentShader: `precision highp float; in vec2 vAt; flat in vec4 vCol; flat in float vKind; out vec4 oCol; void main(){ float d = length(vAt); if (d >= 1.) discard; float g = vKind < .5 ? pow(1. - d, 2.6) : pow(1. - d, 1.5)*1.6; oCol = vec4(vCol.rgb*vCol.a*g, 0.); }` });
    const m = this.mesh = new T.Mesh(g, this.material); m.frustumCulled = false; m.renderOrder = o.order ?? 11; m.matrixAutoUpdate = false;
  }
  add(f, o = {}) { const e = { f, shine: .16, wide: 1.5, sparks: 0, life: 1.6, apart: .22, ...o }; if (this.items.reduce((n, i) => n + 1 + i.sparks, 1 + e.sparks) > this.max) throw Error('no room for more sparks'); this.items.push(e); return e; }
  remove(f) { this.items = this.items.filter(e => e.f !== f); }
  update(now, eye, light = () => 1) {
    const u = this.material.uniforms; here(this, eye); u.uTime.value = now % 3600; let n = 0; const { iPos, iSeed, iCol } = this.a;
    for (const e of this.items) { const f = e.f, c = f.colour, k = light(f), dark = c.cap ? .25 : 1, sh = c.thin.map((v, i) => Math.pow((v * .6 + c.hot[i] * .4), 1 / 2.2));
      iPos.setXYZW(n, f.x, f.y, f.z, f.high); iSeed.setXYZW(n, 0, 0, 1, e.wide); iCol.setXYZW(n++, ...sh, e.shine * k * dark * f.power);
      for (let i = 0; i < e.sparks; i++) { iPos.setXYZW(n, f.x, f.y, f.z, f.high); iSeed.setXYZW(n, (i * .618034 + f.start) % 1, 1, e.life * (.7 + .6 * ((i * .377) % 1)), e.apart); iCol.setXYZW(n++, ...sh.map(v => .35 + .65 * v).map((v, j) => v * (sh[j] + .25)), f.power * dark); } }
    for (const k in this.a) this.a[k].needsUpdate = true; this.geometry.instanceCount = n;
  }
  dispose() { this.geometry.dispose(); this.material.dispose(); }
}
