/* The owner's real fire (2027-01-02, incoming/real-fire): films of simulated gas, drawn by three/real-fire.js, which is his script as it came. One Fire per kind for the whole
   world. update() needs the real eye; from above, where the picture has none, a point far away on that side stands for it. The old flames stay as the fallback: with the
   switch off, a film missing or damaged, nothing here is drawn and ok(kind) says no.
   For the fires y is up, in the world z is: they hang in a group that is turned. The picture's alpha holds marks (post.js), so a fire leaves it alone, and a second, much
   lighter draw writes a flame's own mark (.976, fires.js) where it is bright: no outline there, and the night does not dim it. */
import * as THREE from '../vendor/three.module.js';
import {Fire,Shine,COLOURS,colourFrom,inflate} from './real-fire.js';
import {GROUND} from './weather.js';
export const REAL={/* how many of a kind */max:{small:96,medium:96,large:12,aura:24},/* steps through the film: full, light, and for the mark */steps:{small:[40,16],medium:[40,16],large:[48,18],aura:[36,16]},mark:12,/* by day a flame shines less and covers more of what is behind it, or it is white before bright land */day:{bright:.6,solid:.9},
  /* sparks and soft glow for each kind; the sizes are in heights of the fire */shine:{small:{shine:.16,wide:1.7},medium:{shine:.15,wide:1.5,sparks:7,life:1.5,apart:.2},large:{shine:.17,wide:1.5,sparks:34,life:2.2,apart:.3},aura:{shine:.05,wide:1,sparks:9,life:2.4,apart:.28}},far:2e4};
const KEEP='if (al < .002 && max(col.r, max(col.g, col.b)) < .00015) discard;';
/* a film, unpacked by the browser beside the page. Not with the script's own parseFilm: where that is given a file cut short, it falls back to its own unpacker, which then never ends */
export async function readFilm(buf){const b=new Uint8Array(buf);if(b.length<12||String.fromCharCode(...b.subarray(0,4))!=='FLM1')throw new Error('not a flame film');const n=new DataView(b.buffer,b.byteOffset).getUint32(4,true),m=JSON.parse(new TextDecoder().decode(b.subarray(8,8+n))),z=b.subarray(8+n);
  const all=typeof DecompressionStream==='function'?new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()):inflate(z),cells=m.n[0]*m.n[1]*m.n[2]*m.frames,more=m.vn[0]*m.vn[1]*m.vn[2]*m.frames*3;if(all.length!==cells+more)throw new Error('the film is not whole');m.mix=all.subarray(0,cells);m.vel=all.subarray(cells);return m}
const loadFilm=async u=>{const r=await fetch(u);if(!r.ok)throw new Error(String(r.status));return readFilm(await r.arrayBuffer())};
/* the mark of a fire: the same film, fewer steps, no wrinkles; only alpha is written */
function markOf(fire){const a=fire.material;if(!a.fragmentShader.includes(KEEP))throw new Error('real-fire.js has changed: the mark does not fit');
  const m=new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,transparent:true,forceSinglePass:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,defines:{...a.defines,STEPS:Math.min(REAL.mark,a.defines.STEPS),FINE:0,SMOOTH:0},uniforms:a.uniforms,vertexShader:a.vertexShader,
    fragmentShader:a.fragmentShader.replace(KEEP,'if(al<.06&&max(col.r,max(col.g,col.b))<.05)discard;oCol=vec4(0.,0.,0.,.976);return;'),
    blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.ZeroFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.ZeroFactor});
  m.userData={nomark:1,solid:false,smoked:1};const o=new THREE.Mesh(fire.geometry,m);o.frustumCulled=false;o.matrixAutoUpdate=false;o.renderOrder=fire.mesh.renderOrder+1;return o}
const colourOf=c=>typeof c==='string'?COLOURS[c]||(COLOURS[c]=colourFrom(c)):c||COLOURS.inferno;
export function createRealFires(scene){
  const root=new THREE.Group();root.rotation.x=Math.PI/2;root.updateMatrix();root.matrixAutoUpdate=false;scene.add(root);const kinds=new Map(),eye=new THREE.Vector3(),had=new Map();let urls=null,shine=null,light=false,seen=0,dead=false;
  const gone=(k,q)=>{if(q.fire){root.remove(q.fire.mesh,q.mark);q.mark.material.dispose();q.fire.dispose()}kinds.delete(k)},
    /* a kind is fetched when the first fire wants it */
    need=kind=>{const id=kind+(light?'-light':'');let q=kinds.get(id);if(q)return q;const q0=q={id,kind,fire:null,mark:null,bad:false};kinds.set(id,q);if(!urls||!urls[id]){q.bad=true;return q}
      loadFilm(urls[id]).then(film=>{if(dead||kinds.get(id)!==q0)return;const l=id!==kind,fire=new Fire(THREE,film,{max:REAL.max[kind],steps:REAL.steps[kind][l?1:0],fine:!l,order:10});Object.assign(fire.material,{blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor});fire.material.userData={nomark:1,solid:false,smoked:1};
        q0.mark=markOf(fire);root.add(fire.mesh,q0.mark);q0.fire=fire}).catch(e=>{q0.bad=true;console.warn('The real fire is unavailable',id,e.message)});return q},
    drop=(key,h)=>{h.q.fire&&h.q.fire.remove(h.f);if(shine)shine.remove(h.f);had.delete(key)};
  return{
    load(u){urls=u||{}},
    /* is this kind there to be drawn? until then, and if it never comes, today's flame burns */
    ok(kind){return!!need(kind).fire},
    /* L: the fires that burn now: {id, kind, x, y, z (over the ground), high, colour (a name or '#rrggbb'), and what real-fire.js knows: power, leanX, leanY, near, half, top, wide}. ey: the eye [x,y,z] */
    update(L,t,ey,{on=true,lite=false,night=1}={}){if(lite!==light){for(const [k,h] of [...had])drop(k,h);light=lite;for(const [k,q] of [...kinds])gone(k,q)}root.visible=!!on&&!!L&&L.length>0;if(!root.visible){if(had.size)for(const [k,h] of [...had])drop(k,h);seen=0;return}
      seen++;for(const o of L){const q=need(o.kind);if(!q.fire)continue;let h=had.get(o.id);if(h&&h.q!==q){drop(o.id,h);h=null}if(!h){if(q.fire.count>=q.fire.max)continue;h={q,f:q.fire.add({high:o.high}),n:0};had.set(o.id,h);if(!light){if(!shine){shine=new Shine(THREE,{max:512});shine.material.userData={nomark:1,solid:false,smoked:1};root.add(shine.mesh)}try{shine.add(h.f,REAL.shine[o.kind])}catch(e){/* no room: it burns without sparks */}}}
        const f=h.f;h.n=seen;f.x=o.x;f.y=(o.up===undefined?GROUND.stand(o.x,o.y):o.up)+(o.z||0);f.z=-o.y;f.high=o.high;f.colour=colourOf(o.colour);f.power=o.power===undefined?1:o.power;f.leanX=o.leanX||0;f.leanZ=-(o.leanY||0);f.near=o.near||0;f.half=o.half||0;f.top=o.top===undefined?99:o.top;f.wide=o.wide||1}
      for(const [k,h] of [...had])if(h.n!==seen)drop(k,h);eye.set(ey[0],ey[1],ey[2]);
      for(const q of kinds.values())if(q.fire){const on=q.fire.count>0;q.fire.mesh.visible=q.mark.visible=on;if(on){const k=REAL.day,d=1-Math.min(1,Math.max(0,night)),u=q.fire.material.uniforms.uLook.value;u.x=q.fire.look.bright*(1+(k.bright-1)*d);u.y=q.fire.look.solid+(k.solid-q.fire.look.solid)*d;q.fire.update(t,eye)}}
      if(shine){shine.mesh.visible=shine.items.length>0;if(shine.mesh.visible)shine.update(t,eye,f=>{const h=[...had.values()].find(h=>h.f===f);return h?h.q.fire.light(f,t):1})}},
    info:()=>({fires:had.size,kinds:[...kinds.values()].map(q=>q.id+(q.fire?'':q.bad?' (none)':' (loading)')),sparks:shine?shine.geometry.instanceCount:0}),
    dispose(){dead=true;had.clear();for(const [k,q] of [...kinds])gone(k,q);if(shine){root.remove(shine.mesh);shine.dispose();shine=null}scene.remove(root)}}}
