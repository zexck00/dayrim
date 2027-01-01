// smooth-model.js: reads one of the smooth-….glb files and hands out bodies. One mesh, one material, the colours are in the points, no pictures.
//
//   const model = smoothModel(THREE, arrayBuffer);
//   model.body(material)   a new body: { root, mesh, bones }. All bodies of one model share its shape, so a second one costs next to nothing
//   model.gltf()           a copy that belongs to whoever asks, in the form GLTFLoader gives ({ scene, animations }): what smooth-stage.js takes apart
//   model.clips            name -> { seconds, tracks: [{ bone, path, times, values, step }] }
//   model.coats            true when the file also holds the berserk colours (COLOR_1, here the attribute color_1). Their fourth number says when a point turns, 0 first and 1 last
//   model.dress            June's parts that are there in one form only: { off: { bone: [from, to] }, on: { … } }, null for the others
//
// The files are ordinary glTF, so GLTFLoader reads them too. This reader only saves the game from needing it.
const KIND = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, SIZE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };

export function smoothModel(THREE, buffer) {
  const head = new DataView(buffer); if (head.getUint32(0, true) !== 0x46546C67) throw new Error('this is not a .glb file');
  const n = head.getUint32(12, true), json = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 20, n))), start = 28 + n;
  const read = i => { const a = json.accessors[i], view = json.bufferViews[a.bufferView], Kind = KIND[a.componentType], at = start + (view.byteOffset ?? 0) + (a.byteOffset ?? 0), len = a.count * SIZE[a.type]; return at % Kind.BYTES_PER_ELEMENT ? new Kind(buffer.slice(at, at + len * Kind.BYTES_PER_ELEMENT)) : new Kind(buffer, at, len); };
  const mesh0 = json.meshes[0], prim = mesh0.primitives[0], skin = json.skins[0], bones = skin.joints.map(i => json.nodes[i]), number = new Map(skin.joints.map((node, i) => [node, i])), parent = bones.map(() => -1);
  bones.forEach((b, i) => b.children?.forEach(c => { parent[number.get(c)] = i; })); const names = bones.map(b => b.name), dressing = mesh0.extras?.dress ?? null, parts = mesh0.extras?.parts ?? { armour: [0, json.accessors[prim.indices].count] };
  const turns = read(skin.inverseBindMatrices), inverse = () => bones.map((_, i) => new THREE.Matrix4().fromArray(turns, i * 16));

  const shape = () => { const g = new THREE.BufferGeometry(), P = prim.attributes, put = (name, i, z, small) => g.setAttribute(name, new THREE.BufferAttribute(read(i).slice(), z, small));
    put('position', P.POSITION, 3); put('normal', P.NORMAL, 3); put('color', P.COLOR_0, 4, true); if (P.COLOR_1 !== undefined) put('color_1', P.COLOR_1, 4, true); put('skinIndex', P.JOINTS_0, 4); put('skinWeight', P.WEIGHTS_0, 4, true); g.setIndex(new THREE.BufferAttribute(read(prim.indices).slice(), 1)); return g; };
  const skeleton = () => { const list = bones.map(b => { const o = new THREE.Bone(); o.name = b.name; if (b.translation) o.position.fromArray(b.translation); if (b.rotation) o.quaternion.fromArray(b.rotation); if (b.scale) o.scale.fromArray(b.scale); return o; }); list.forEach((o, i) => { if (parent[i] >= 0) list[parent[i]].add(o); }); return { list, roots: list.filter((_, i) => parent[i] < 0) }; };

  let clips = null; const allClips = () => { if (clips) return clips; clips = new Map(); for (const a of json.animations ?? []) { let seconds = 0; const tracks = a.channels.map(c => { const s = a.samplers[c.sampler], times = read(s.input), path = c.target.path; let values = read(s.output); if (values instanceof Int16Array) values = Float32Array.from(values, x => Math.max(-1, x / 32767)); seconds = Math.max(seconds, times[times.length - 1]); return { bone: number.get(c.target.node), path, times, values, step: s.interpolation === 'STEP' }; }); clips.set(a.name, { seconds: a.extras?.seconds ?? seconds, tracks }); } return clips; };

  let shared = null; const reach = new THREE.Sphere(new THREE.Vector3(0, .9, 0), 2.2);
  const dress = (geometry, material, sk, inv) => { const m = new THREE.SkinnedMesh(geometry, material); m.bind(sk, new THREE.Matrix4()); if (dressing) m.userData.dress = dressing; m.boundingSphere = reach.clone(); m.boundingBox = new THREE.Box3(new THREE.Vector3(-1.6, -.4, -1.6), new THREE.Vector3(1.6, 2.6, 1.6)); void inv; return m; };
  return { names, parent, parts, coats: prim.attributes.COLOR_1 !== undefined, dress: dressing, height: 1.8, triangles: json.accessors[prim.indices].count / 3, get clips() { return allClips(); }, get geometry() { return shared ??= shape(); }, rest: bones.map(b => [...(b.translation ?? [0, 0, 0]), ...(b.rotation ?? [0, 0, 0, 1]), ...(b.scale ?? [1, 1, 1])]),
    body(material) { const { list, roots } = skeleton(), root = new THREE.Group(), mesh = dress(shared ??= shape(), material, new THREE.Skeleton(list, inverse())); root.add(...roots, mesh); return { root, mesh, bones: Object.fromEntries(list.map(b => [b.name, b])), list }; },
    gltf() { const { list, roots } = skeleton(), scene = new THREE.Group(), sk = new THREE.Skeleton(list, inverse()), whole = shape(); scene.add(...roots);
      for (const [name, [from, count]] of Object.entries(parts)) { const g = new THREE.BufferGeometry(); for (const k in whole.attributes) g.setAttribute(k, whole.attributes[k]); g.setIndex(new THREE.BufferAttribute(whole.index.array.slice(from, from + count), 1)); const set = { name, vertexColors: true }, material = name === 'armour' ? new THREE.MeshStandardMaterial({ ...set, roughness: .8, metalness: 0 }) : new THREE.MeshBasicMaterial(name === 'wind' ? { ...set, transparent: true, opacity: .6, depthWrite: false } : set); scene.add(dress(g, material, sk)); }
      const animations = [...allClips()].map(([name, c]) => new THREE.AnimationClip(name, c.seconds, c.tracks.map(t => { const where = `${names[t.bone]}.${{ translation: 'position', rotation: 'quaternion', scale: 'scale' }[t.path]}`; return t.path === 'rotation' ? new THREE.QuaternionKeyframeTrack(where, t.times, t.values) : new THREE.VectorKeyframeTrack(where, t.times, t.values, t.step ? THREE.InterpolateDiscrete : THREE.InterpolateLinear); }))); return { scene, animations }; },
    free() { shared?.dispose(); shared = null; } };
}
