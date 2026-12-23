/* The bike's stand (owner 2026-12-22: "have stand and bike appear slanted"): the model has none, so it is built here and hung on its frame.
   It turns on a hinge behind the cranks, on the left, where C1 gets on and off: folded back along the frame while riding, down and out when
   parked, its foot just reaching the ground when the bike leans PARK.lean over onto it. Metres, in the model's axes (x its left, y up, z ahead).
   Two clips come with it: Stand (0 folded, 1 down) and Parked:b (the body as in Idle, the handlebar dropped to the stand's side). */
import {Group,Mesh,MeshLambertMaterial,BufferGeometry,BufferAttribute,CylinderGeometry,BoxGeometry,SphereGeometry,TorusGeometry,AnimationClip,QuaternionKeyframeTrack,Quaternion,Vector3} from '../vendor/three.module.js';

export const PARK={lean:.21,hinge:[.047,.15,-.165],foot:[.178,-.215],fold:[.05,.1,-1],steer:.42};
const FOOT=new Vector3(PARK.foot[0],PARK.foot[0]*Math.tan(PARK.lean)+.006,PARK.foot[1]),HINGE=new Vector3(...PARK.hinge),LEG=FOOT.clone().sub(HINGE),LEN=LEG.length(),DOWN=new Vector3(0,-1,0);
const STEEL=[.68,.71,.74],DARK=[.2,.2,.23];
/* small shapes as one, each in its own colour */
function join(list){const P=[],N=[],C=[];for(const [g0,col,m] of list){const g=g0.toNonIndexed();if(m)m(g);P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);for(let i=0;i<g.attributes.position.count;i++)C.push(...col)}
  const g=new BufferGeometry();for(const [n,a] of [['position',P],['normal',N],['color',C]])g.setAttribute(n,new BufferAttribute(new Float32Array(a),3));g.computeBoundingSphere();return g}
export function makeStand(own){
  const down=new Quaternion().setFromUnitVectors(DOWN,LEG.clone().normalize()),back=new Quaternion().setFromUnitVectors(DOWN,new Vector3(...PARK.fold).normalize());
  // the foot lies flat on the ground when the bike leans: turned back by the leg's own turn and the lean
  const flat=down.clone().invert().multiply(new Quaternion().setFromAxisAngle(new Vector3(0,0,1),PARK.lean));
  const leg=join([[new SphereGeometry(.017,10,8),DARK],[new CylinderGeometry(.012,.0095,LEN*.97,10),STEEL,g=>g.translate(0,-LEN*.485,0)],[new TorusGeometry(.0145,.0035,6,12),DARK,g=>{g.rotateX(Math.PI/2);g.translate(0,-LEN*.2,0)}],
    [new CylinderGeometry(.02,.024,.011,12),DARK,g=>{g.applyQuaternion(flat);g.translate(0,-LEN+.002,0)}]]);
  const plate=join([[new BoxGeometry(.012,.04,.05),DARK],[new CylinderGeometry(.008,.008,.05,8),STEEL,g=>{g.rotateZ(Math.PI/2);g.translate(-.02,0,0)}]]),mat=new MeshLambertMaterial({vertexColors:true});mat.name='stand';
  const clips=[],T=[0,.25,.5,.75,1];clips.push(new AnimationClip('Stand',1,[new QuaternionKeyframeTrack('stand.quaternion',T,T.flatMap(t=>back.clone().slerp(down,t).toArray()))]));
  const idle=own.get('Idle:b');if(idle){const turn=new Quaternion().setFromAxisAngle(new Vector3(0,1,0),PARK.steer);clips.push(new AnimationClip('Parked:b',idle.duration,idle.tracks.map(t=>{if(t.name!=='steer.quaternion')return t.clone();const c=t.clone(),q=new Quaternion();for(let i=0;i<c.values.length;i+=4)q.fromArray(c.values,i).multiply(turn).toArray(c.values,i);return c})))}
  return{clips,tris:(leg.attributes.position.count+plate.attributes.position.count)/3,
    /* hang one on a copy's frame bone (which stands at the middle of the bike, so its own place is taken off) */
    hang(root){let f=null;root.traverse(q=>{if(q.isBone&&q.name==='frame')f=q});if(!f)return;root.updateMatrixWorld(true);const at=f.worldToLocal(root.localToWorld(HINGE.clone())),h=new Group();h.name='stand';h.position.copy(at);h.quaternion.copy(back);
      const a=new Mesh(leg,mat),b=new Mesh(plate,mat);for(const m of [a,b]){m.castShadow=true;m.frustumCulled=false}h.add(a);b.position.copy(at).x-=.006;f.add(h,b)},
    dispose(){leg.dispose();plate.dispose();mat.dispose()}}}
