/* Reads one of the owner's clay files (game/models/clay/*.glb) and gives { scene, animations } the way GLTFLoader does, so the game needs no loader of three's own.
   The scripts in three/clay/ take it from there. T: Three's classes, handed in. srgb: the colours of the points as the game's own world wants them, where Three's colour
   handling is off (ColorManagement); without it they stay as they are in the file, for a stage with colour handling on. */
const KIND={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},SIZE={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
const NAMES={POSITION:'position',NORMAL:'normal',TANGENT:'tangent',TEXCOORD_0:'uv',TEXCOORD_1:'uv1',JOINTS_0:'skinIndex',WEIGHTS_0:'skinWeight'};
export const clean=s=>String(s||'').replace(/\s/g,'_').replace(/[\[\]\.:\/]/g,'');
export const toSrgb=c=>c<=.0031308?c*12.92:1.055*Math.pow(c,1/2.4)-.055;
/* the two halves of a .glb file, and a reader of its lists of numbers: padded ones come out packed */
export function glbParts(buf){const dv=new DataView(buf);if(dv.getUint32(0,true)!==0x46546C67)throw new Error('not a .glb file');let o=12,J=null,at=-1;
  while(o+8<=dv.byteLength){const n=dv.getUint32(o,true),t=dv.getUint32(o+4,true);if(t===0x4E4F534A)J=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,o+8,n)));else if(t===0x004E4942)at=o+8;o+=8+n}
  if(!J||at<0)throw new Error('a .glb file without its parts');
  const read=i=>{const a=J.accessors[i],v=J.bufferViews[a.bufferView],K=KIND[a.componentType],k=SIZE[a.type],b=K.BYTES_PER_ELEMENT,s=at+(v.byteOffset||0)+(a.byteOffset||0),st=v.byteStride||0;
    if(!st||st===b*k)return new K(buf.slice(s,s+a.count*k*b));const out=new K(a.count*k),src=new K(buf.slice(s,s+(a.count-1)*st+k*b)),e=st/b;for(let q=0;q<a.count;q++)for(let j=0;j<k;j++)out[q*k+j]=src[q*e+j];return out};
  return{J,read,bytes:i=>{const v=J.bufferViews[i],s=at+(v.byteOffset||0);return buf.slice(s,s+v.byteLength)}}}
/* the numbers of a turn may be packed into whole ones */
export const turnOver=ix=>{for(let i=0;i+2<ix.length;i+=3){const a=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=a}return ix};
/* the same body with fewer triangles: points that lie close together, hang on the same joint and have about the same colour become one. The points stay in the same lists,
   only the list of triangles is new. n: how many such places along the longest side */
export function thin(T,g,n){const P=g.attributes.position,C=g.attributes.color,J=g.attributes.skinIndex,W=g.attributes.skinWeight,ix=g.index;if(!ix)return g;const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9],c=P.count,v=new Float32Array(c*3);
  for(let i=0;i<c;i++){const q=[P.getX(i),P.getY(i),P.getZ(i)];for(let k=0;k<3;k++){v[i*3+k]=q[k];lo[k]=Math.min(lo[k],q[k]);hi[k]=Math.max(hi[k],q[k])}}
  const s=Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/n||1,at=new Map(),to=new Uint32Array(c);for(let i=0;i<c;i++){let j=0;if(J&&W){const w=[W.getX(i),W.getY(i),W.getZ(i),W.getW(i)],k=w.indexOf(Math.max(...w));j=[J.getX(i),J.getY(i),J.getZ(i),J.getW(i)][k]}
    const h=C?[C.getX(i),C.getY(i),C.getZ(i)].map(q=>Math.round(q*2)).join(''):'',k=[0,1,2].map(k=>Math.floor((v[i*3+k]-lo[k])/s)).join()+'|'+h+'|'+j;if(!at.has(k))at.set(k,i);to[i]=at.get(k)}
  const out=[],had=new Set();for(let i=0;i+2<ix.count;i+=3){const a=to[ix.getX(i)],b=to[ix.getX(i+1)],d=to[ix.getX(i+2)];if(a===b||b===d||a===d)continue;const k=[a,b,d].sort((x,y)=>x-y).join();if(had.has(k))continue;had.add(k);out.push(a,b,d)}
  const o=new T.BufferGeometry();for(const k in g.attributes)o.setAttribute(k,g.attributes[k]);for(const k in g.morphAttributes)o.morphAttributes[k]=g.morphAttributes[k];o.morphTargetsRelative=g.morphTargetsRelative;o.setIndex(new T.BufferAttribute(new Uint32Array(out),1));o.boundingBox=g.boundingBox;o.boundingSphere=g.boundingSphere;return o}
export const unpack=v=>v instanceof Int16Array?Float32Array.from(v,x=>Math.max(-1,x/32767)):v instanceof Int8Array?Float32Array.from(v,x=>Math.max(-1,x/127)):v;
/* a picture out of the file. Without a page (the tests) there is none, and the clay is smooth there */
async function image(blob){if(typeof createImageBitmap!=='function'||typeof document==='undefined')return null;try{return await createImageBitmap(blob,{premultiplyAlpha:'none',colorSpaceConversion:'none'})}catch(e){return createImageBitmap(blob)}}
export async function clayModel(T,buf,{srgb=false}={}){
  const {J,read,bytes}=glbParts(buf),pics=await Promise.all((J.images||[]).map(m=>image(new Blob([bytes(m.bufferView)],{type:m.mimeType}))));
  const tex=(J.textures||[]).map(t=>{const img=pics[t.source];if(!img)return null;const x=new T.Texture(img);x.flipY=false;x.wrapS=x.wrapT=T.RepeatWrapping;x.magFilter=T.LinearFilter;x.minFilter=T.LinearMipmapLinearFilter;x.generateMipmaps=true;x.needsUpdate=true;return x});
  const map=t=>t&&tex[t.index]||null,mats=(J.materials||[]).map(m=>{const p=m.pbrMetallicRoughness||{},c=p.baseColorFactor||[1,1,1,1],q=new T.MeshStandardMaterial({name:m.name||'',roughness:p.roughnessFactor??1,metalness:p.metallicFactor??1,side:m.doubleSided?T.DoubleSide:T.FrontSide??0}),n=map(m.normalTexture),r=map(p.metallicRoughnessTexture),b=map(p.baseColorTexture),e=m.emissiveFactor,f=srgb?toSrgb:x=>x;
    q.color.r=f(c[0]);q.color.g=f(c[1]);q.color.b=f(c[2]);if(n){q.normalMap=n;const s=m.normalTexture.scale??1;q.normalScale.set(s,-s)}if(r)q.roughnessMap=q.metalnessMap=r;if(b)q.map=b;if(e)q.emissive.setRGB(f(e[0]),f(e[1]),f(e[2]));
    if(m.alphaMode==='BLEND'){q.transparent=true;q.opacity=c[3];q.depthWrite=false}return q}),plain=new T.MeshStandardMaterial({color:0xcccccc});
  const colour=(i,A)=>{const a=J.accessors[i],k=SIZE[a.type],v=read(i);if(!srgb)return new T.BufferAttribute(v,k,!!a.normalized);const most=v instanceof Uint16Array?65535:v instanceof Uint8Array?255:1,o=new Uint8Array(v.length);for(let q=0;q<v.length;q++)o[q]=Math.round(255*(k===4&&q%4===3?v[q]/most:toSrgb(v[q]/most)));void A;return new T.BufferAttribute(o,k,true)};
  const geos=(J.meshes||[]).map(me=>me.primitives.map(p=>{const g=new T.BufferGeometry();for(const [k,i] of Object.entries(p.attributes)){const a=J.accessors[i],c=/^COLOR_(\d+)$/.exec(k);if(c)g.setAttribute(c[1]==='0'?'color':'color_'+c[1],colour(i));else if(NAMES[k])g.setAttribute(NAMES[k],new T.BufferAttribute(read(i),SIZE[a.type],!!a.normalized))}
    if(p.indices!==undefined)g.setIndex(new T.BufferAttribute(read(p.indices),1));if(!g.attributes.normal)g.computeVertexNormals();
    if(p.targets&&p.targets.length){g.morphTargetsRelative=true;for(const [k,n] of [['POSITION','position'],['NORMAL','normal']]){const l=p.targets.filter(t=>t[k]!==undefined).map(t=>new T.BufferAttribute(read(t[k]),3,!!J.accessors[t[k]].normalized));if(l.length)g.morphAttributes[n]=l}}
    return{g,m:mats[p.material]||plain,morph:!!p.targets}}));
  const joint=new Set();for(const s of J.skins||[])for(const i of s.joints)joint.add(i);
  const N=J.nodes.map((n,i)=>{const parts=n.mesh===undefined?[]:geos[n.mesh],one=p=>{const m=n.skin!==undefined?new T.SkinnedMesh(p.g,p.m):new T.Mesh(p.g,p.m);if(p.g.attributes.color)p.m.vertexColors=true;m.name=clean(n.name||J.meshes[n.mesh].name);return m};
    const q=joint.has(i)?new T.Bone():parts.length===1?one(parts[0]):new T.Group();if(parts.length>1||parts.length&&joint.has(i))for(const p of parts)q.add(one(p));q.name=clean(n.name);if(n.translation)q.position.fromArray(n.translation);if(n.rotation)q.quaternion.fromArray(n.rotation);if(n.scale)q.scale.fromArray(n.scale);return q});
  J.nodes.forEach((n,i)=>(n.children||[]).forEach(c=>N[i].add(N[c])));const scene=new T.Group();for(const i of J.scenes[J.scene||0].nodes)scene.add(N[i]);scene.updateMatrixWorld(true);
  J.nodes.forEach((n,i)=>{if(n.skin===undefined||n.mesh===undefined)return;const s=J.skins[n.skin],a=read(s.inverseBindMatrices),sk=new T.Skeleton(s.joints.map(j=>N[j]),s.joints.map((_,q)=>new T.Matrix4().fromArray(a,q*16)));N[i].traverse(o=>{if(o.isSkinnedMesh)o.bind(sk,o.matrixWorld)})});
  const animations=(J.animations||[]).map(an=>new T.AnimationClip(an.name,-1,an.channels.filter(ch=>ch.target.path!=='weights'/* the glow's own size: the scripts set it */).map(ch=>{const s=an.samplers[ch.sampler],P=ch.target.path,name=clean(J.nodes[ch.target.node].name)+'.'+{translation:'position',rotation:'quaternion',scale:'scale'}[P],tr=new (P==='rotation'?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack)(name,read(s.input),unpack(read(s.output)));
    if(s.interpolation==='STEP')tr.setInterpolation(T.InterpolateDiscrete);return tr})));
  return{scene,animations}}
