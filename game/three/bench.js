/* The bench beside some of the Old Town lamp posts (owner 2026-12-23: "design a 3D bench suitable for Old Post Lamp"): three cast iron frames of the posts'
   own dark iron, with a scrolled arm at each end and brass where the posts have it, worn oak slats, and a small brass lantern plate in the middle of the
   back. In units at full body size, z up, facing +x, its middle over 0,0; its seats are BENCH.seat to either side (src/game.js), BENCH_TOP is how high
   the seat is. One shape with its colours in it, drawn once for every bench in the picture (fires.js). */
import {BufferGeometry,BufferAttribute,BoxGeometry,SphereGeometry,CylinderGeometry,TubeGeometry,CatmullRomCurve3,Vector3,Color,Matrix4,Euler,Quaternion} from '../vendor/three.module.js';

export const BENCH_TOP=14.5,BENCH_HALF=38;
const IRON=0x33343c,IRON2=0x454752,BRASS=0xc89a48,OAK=[0x9a6a3c,0x8a5c32,0xa5754a,0x7e522c,0x93643a];
export function benchGeo(){const P=[],N=[],C=[],I=[],M=new Matrix4(),Q=new Quaternion(),V=new Vector3(),c=new Color(),one=new Vector3(1,1,1);
  const add=(g,col,x=0,y=0,z=0,e=null)=>{Q.setFromEuler(e||new Euler(0,0,0));M.compose(V.set(x,y,z),Q,one);g.applyMatrix4(M);const o=P.length/3,p=g.attributes.position,n=g.attributes.normal;c.setHex(col);for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));C.push(c.r,c.g,c.b)}for(const i of g.index.array)I.push(i+o);g.dispose()},
    bar=(pts,y,r,col,seg=14)=>add(new TubeGeometry(new CatmullRomCurve3(pts.map(([x,z])=>new Vector3(x,y,z))),seg,r,6,false),col),ball=(x,y,z,r,col)=>add(new SphereGeometry(r,8,6),col,x,y,z);
  for(const y of [-34,0,34]){const end=y!==0;
    // the back leg runs up into the back, which leans away and ends in a small curl
    bar([[-14,0],[-11,7],[-9.5,14],[-11,24],[-14.5,34],[-17.4,36.4],[-18.6,34]],y,1.15,IRON,18);
    // the front leg: an S on a curled foot, up to the seat's edge
    bar([[12.5,2.6],[13,.9],[10.5,.9],[8.2,5],[9.8,10],[8,13]],y,1.15,IRON,16);
    bar([[8,13],[0,12.2],[-9.4,13]],y,1.05,IRON,8);
    // the arch between the legs with a ring in it, as under the lamp
    bar([[8.4,5.4],[3,9.6],[-4,9.6],[-11.4,5.4]],y,.8,IRON2,12);
    if(end){// the arm: from the back, over, and down in a scroll
      bar([[-11.4,25.6],[-3,27],[6,26],[10.4,22.8],[9,19.6],[6.2,20.6],[6.8,22.8]],y,1.15,IRON,20);bar([[7.6,13.4],[5.2,18],[7.2,25]],y,.9,IRON2,8);
      ball(6.9,y,22.2,1.5,BRASS);ball(-14.2,y,38.4,1.9,BRASS);add(new CylinderGeometry(1.7,1.7,1.4,8),BRASS,-14.4,y,35.8,new Euler(Math.PI/2,0,0))}
    ball(-14,y,.9,1.5,IRON2)}
  // a rod ties the frames together under the seat
  add(new CylinderGeometry(.7,.7,68,6),IRON2,-2,0,8.6);
  // the seat: five slats, dipping a little in the middle; the back: four, leaning with the frames
  [[8.4,-.1,.12],[4.4,-.5,.05],[.4,-.7,0],[-3.6,-.6,-.05],[-7.6,-.2,-.12]].forEach(([x,z,t],i)=>add(new BoxGeometry(3.5,BENCH_HALF*2,1.5),OAK[i],x,0,BENCH_TOP-.75+z,new Euler(0,t,0)));
  [[-9.1,18.6],[-9.9,23],[-11.2,27.4],[-12.9,31.8]].forEach(([x,z],i)=>add(new BoxGeometry(1.4,BENCH_HALF*2,3.7),OAK[(i*2+1)%5],x+.6,0,z,new Euler(0,-.2-.05*i,0)));
  // the plate: a little lantern of brass on the back
  add(new BoxGeometry(.8,6.4,6.4),IRON,-9.4,0,25.2,new Euler(0,-.26,0));add(new BoxGeometry(.9,3.2,4),BRASS,-9.1,0,25,new Euler(0,-.26,0));add(new BoxGeometry(.9,4.4,.9),BRASS,-9.6,0,27.5,new Euler(0,-.26,0));
  // the slats' brass bolts on the end frames
  for(const y of [-34,34])for(const x of [7,-6])ball(x,y,BENCH_TOP+.1,.75,BRASS);
  const g=new BufferGeometry();for(const [k,a] of [['position',P],['normal',N],['color',C]])g.setAttribute(k,new BufferAttribute(new Float32Array(a),3));g.setIndex(I);return g}
