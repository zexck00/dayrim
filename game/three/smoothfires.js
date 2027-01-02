/* What burns on Ember in a match (Z-369, owner 2027-01-02). Her fires are not in her model: three/smooth/smooth-burn.js, the owner's script as it came, says where each is, how high and how it leans. Here it is
   given a list to write into in place of a Fire, and the list goes into the game's one real fire with all the others (realfires.js), so the light films, the distances and the switch count for her too.
   The same list, as places in the picture, is for Classic 2D and Pixel 3D (createSmoothPainter). With the switch off or without the film nothing burns on her. */
import {Object3D} from '../vendor/three.module.js';
import {SMOOTH_THREE} from './smooth.js';
import {Burn,mixFire} from './smooth/smooth-burn.js';
/* out: farther from the player than this she has none; max: so many flames at most; few: so many of her have the wisps in the hair too, the others only the hands, and on a phone all of them */
export const EMB={out:1500,max:60,few:2,metre:40/1.55};
class Deck{constructor(mesh){this.mesh=mesh;this.items=[]}add(o){const f={x:0,y:0,z:0,leanX:0,leanZ:0,up:[0,1,0],power:1,...o};this.items.push(f);return f}remove(f){const i=this.items.indexOf(f);if(i>=0)this.items.splice(i,1)}}
/* the flames of one body now: {x,y,up,high,power,leanX,leanY,wide,near,colour,heart}, in the units of the world its root stands in */
export function burnsOf(M,t,few){const f=M.f,info=f&&f.fires;if(!info)return[];let b=M.burning;if(!b||b.info!==info){if(b)b.burn.dispose();const at=new Object3D();at.rotation.x=Math.PI/2;const fire=new Deck(at),hearts=new Deck(at);
    b=M.burning={info,at,fire,hearts,t,few:-1,burn:new Burn(SMOOTH_THREE,null,n=>f.body.bones[n],info,null,{fire,hearts,lamps:0})}}
  const S=Math.abs(M.root.scale.x)*EMB.metre,dt=Math.max(0,Math.min(.1,t-b.t));b.t=t;b.at.scale.setScalar(S);if(b.few!==few){b.few=few;b.burn.most(few)}M.root.updateMatrixWorld(true);b.burn.heat=f.form;b.burn.colour=b.burn.hair=mixFire(f.form);b.burn.update(t,null,dt);
  const h=new Map();for(const q of Object.values(b.burn.f))h.set(q,q.heart);for(const w of [...b.burn.w,...b.burn.hot])if(w.h)h.set(w.f,w.h);const fade=f.uniforms.sfFade.value,L=[];
  b.fire.items.forEach((q,i)=>{if(!(q.power>.02)||q.high<.03)return;const e=h.get(q);L.push({n:i,x:q.x*S,y:-q.z*S,up:q.y*S,high:q.high*S,power:q.power*fade,leanX:q.leanX,leanY:-q.leanZ,wide:q.wide,near:q.near,colour:q.colour,heart:e&&e.power>0&&e.size>.004?{x:e.x*S,y:-e.z*S,up:e.y*S,size:e.size*S,power:e.power*fade,seed:e.seed}:null})});return L}
/* for the world: every body that burns and is seen, the nearest first. Not the afterimages of a dodge */
export function smoothFires(Ms,t,at=null,lite=false){const C=[],L=[];for(const M of Ms){if(!M.smooth||M.echo||!M.f.fires)continue;let on=true;for(let o=M.root;o;o=o.parent)if(!o.visible){on=false;break}if(!on)continue;const e=M.root.position,d=at?Math.hypot(e.x-at[0],e.y-at[1]):0;if(d<=EMB.out)C.push([d,M])}
  C.sort((a,b)=>a[0]-b[0]);C.forEach(([,M],i)=>{const B=burnsOf(M,t,lite||i>=EMB.few?0:26);if(L.length+B.length>EMB.max)return;for(const q of B)L.push({...q,id:'e'+M.root.id+'.'+q.n,kind:'medium'})});return L}
