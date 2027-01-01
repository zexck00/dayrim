/* Threads of air behind whoever flies fast round a bend, and the chain of bright diamonds in a boost's jet (Z-354 step 3, owner's landscape prompt, codes 11 and 12).
   The game says who and where (vlyFlight in src/effects3d.js): f.air={t:[who,x,y,z,force,unit, ...], j:[who,x,y,z,dx,dy,dz,power,colour,unit, ...]}, unit = units of the world in a metre of that body.
   One mesh for all threads and one for all jets: two drawing calls, and none while nobody flies or boosts. Drawing only */
import {BufferGeometry,BufferAttribute,InstancedBufferGeometry,InstancedBufferAttribute,Mesh,ShaderMaterial,Vector3,DoubleSide,DynamicDrawUsage,CustomBlending,AddEquation,SrcAlphaFactor,OneFactor,ZeroFactor,OneMinusSrcAlphaFactor} from '../vendor/three.module.js';

export const VLY_FLIGHT={threads:16,long:32,life:.9,every:.028,/* farther than this between two pictures is a jump through a door, not a flight (metres) */gap:3.2,jets:8,rise:.15,/* the jet: metres long and wide */jet:[1.9,.42]};
const MIX={transparent:true,depthWrite:false,side:DoubleSide,blending:CustomBlending,blendEquation:AddEquation,blendSrc:SrcAlphaFactor,blendSrcAlpha:ZeroFactor,blendDstAlpha:OneFactor};
/* data: side -1 or 1, age 0 to 1, where round the thread's own winding it is, units in a metre */
const TV=`attribute vec3 way;attribute vec4 data;uniform vec3 uEye;varying vec2 v;void main(){float age=data.y,u=data.w,on=length(way);vec3 w=normalize(way+vec3(1e-5)),a=normalize(cross(w,abs(w.z)<.9?vec3(0.,0.,1.):vec3(1.,0.,0.))),b=cross(w,a);
  vec3 p=position+(a*cos(data.z)+b*sin(data.z))*u*(.01+.09*age);p+=normalize(cross(w,uEye-p))*data.x*u*(.02+.055*age);v=vec2(data.x,on*(1.-age)*(1.-age));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const TF=`uniform float uDim;varying vec2 v;void main(){float a=(1.-v.x*v.x)*v.y*.8*uDim;if(a<.01)discard;gl_FragColor=vec4(.94,.98,1.,a);}`;
const JV=`attribute vec4 aP,aD,aC;uniform vec3 uEye;varying vec2 vJ;varying vec4 vC;void main(){vec3 p=aP.xyz+aD.xyz*position.x*aP.w;vec3 s=cross(aD.xyz,normalize(uEye-p));s/=max(length(s),.05);vJ=position.xy;vC=aC;gl_Position=projectionMatrix*viewMatrix*vec4(p+s*position.y*aD.w*.5,1.);}`;
const JF=`uniform float uT;varying vec2 vJ;varying vec4 vC;float vlyH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float vlyN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vlyH(i),vlyH(i+vec2(1.,0.)),f.x),mix(vlyH(i+vec2(0.,1.)),vlyH(i+vec2(1.)),f.x),f.y);}
vec3 vlyDiamonds(vec2 jet,float power,float t,vec3 own){float x=jet.x*7./max(power,.2),cell=floor(x),k=abs(fract(x)-.5)*2.,y=abs(jet.y)/(.75-.5*jet.x);
  float gem=(1.-smoothstep(.55,1.,k+y*1.5))*exp(-cell*.42)*(.88+.12*sin(t*47.+cell*2.1)),flame=exp(-y*y*3.)*pow(max(0.,1.-jet.x),1.6)*(.8+.2*vlyN(vec2(jet.x*9.-t*14.,jet.y*3.)));
  return(own*flame*.55+(own*.35+.75)*gem*1.5)*power*(1.-smoothstep(.8,1.,jet.x))*(1.-smoothstep(.8,1.,abs(jet.y)));}
void main(){vec3 c=vlyDiamonds(vJ,vC.a,uT,vC.rgb);if(max(c.r,max(c.g,c.b))<.01)discard;gl_FragColor=vec4(c,1.);}`;

export function createFlight(scene){
  const K=VLY_FLIGHT,N=K.threads,L=K.long,n=N*L*2,dyn=(k,s)=>new k(new Float32Array(s[0]*s[1]),s[1]).setUsage(DynamicDrawUsage),eye={value:new Vector3()},time={value:0},dim={value:1};
  const g=new BufferGeometry(),ix=[];g.setAttribute('position',dyn(BufferAttribute,[n,3]));g.setAttribute('way',dyn(BufferAttribute,[n,3]));g.setAttribute('data',dyn(BufferAttribute,[n,4]));
  for(let t=0;t<N;t++)for(let i=0;i<L-1;i++){const a=(t*L+i)*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(ix);
  const tm=new Mesh(g,new ShaderMaterial(Object.assign({vertexShader:TV,fragmentShader:TF,uniforms:{uEye:eye,uDim:dim},blendDst:OneMinusSrcAlphaFactor},MIX)));
  const q=new InstancedBufferGeometry();q.setAttribute('position',new BufferAttribute(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3));q.setIndex([0,1,2,0,2,3]);for(const k of['aP','aD','aC'])q.setAttribute(k,dyn(InstancedBufferAttribute,[K.jets,4]));q.instanceCount=0;
  const jm=new Mesh(q,new ShaderMaterial(Object.assign({vertexShader:JV,fragmentShader:JF,uniforms:{uEye:eye,uT:time},blendDst:OneFactor},MIX)));
  for(const m of[tm,jm]){m.frustumCulled=false;m.visible=false;m.castShadow=m.receiveShadow=false;m.userData.nomark=m.material.userData.nomark=1;m.material.userData.solid=false;m.renderOrder=6;scene.add(m)}
  const T=new Map(),J=new Map();let last=null;
  const line=(who,now)=>{let t=T.get(who);if(t)return t;const used=new Set([...T.values()].map(o=>o.i));let i=0;while(i<N&&used.has(i))i++;if(i===N){/* all in use: the one that was silent longest makes room */let old=null;for(const[k,o]of T)if(!old||o.at<old[1].at)old=[k,o];i=old[1].i;T.delete(old[0])}T.set(who,t={i,p:[],at:now});return t};
  return{
    /* f: the frame; eyeAt: where the camera is; on: voxel; threads: false on phones */
    update(f,now,eyeAt,{on=true,threads=true,night=0,still=false}={}){
      if(last===null||now<last||now-last>1){T.clear();J.clear()}const dt=last===null?0:Math.max(0,Math.min(.1,now-last));last=now;const A=on&&f||{},t=threads&&on&&A.t||[],j=on&&A.j||[];if(!on||!threads)T.clear();if(!on)J.clear();
      eye.value.set(eyeAt[0],eyeAt[1],eyeAt[2]);time.value=still?0:now%100;dim.value=1-.55*night;
      for(let i=0;i<t.length;i+=6){const[who,x,y,z,k,u]=t.slice(i,i+6),force=Math.max(0,Math.min(1,k));if(!T.has(who)&&force<=0)continue;const o=line(who,now),p=o.p,h=p[0],live=[x,y,z,force,now,u];o.at=now;
        if(h&&Math.hypot(x-h[0],y-h[1],z-h[2])>K.gap*u*Math.max(1,dt*60))p.length=0;
        /* the newest point rides on the tip; every so often it stays behind */if(p.length>1&&p[0][4]-p[1][4]<K.every)p[0]=live;else{p.unshift(live);if(p.length>L)p.length=L}}
      let any=false;for(const[who,o]of T){const p=o.p;while(p.length&&now-p[p.length-1][4]>K.life)p.pop();if(!p.length){T.delete(who);continue}if(p.some(a=>a[3]>.01))any=true}
      if(any){const P=g.attributes.position,W=g.attributes.way,D=g.attributes.data;D.array.fill(0);W.array.fill(0);for(const o of T.values()){const p=o.p,m=p.length;for(let i=0;i<L;i++){const a=p[Math.min(i,m-1)],F=p[Math.max(0,Math.min(i,m-1)-1)],B=p[Math.min(i+1,m-1)],k=i<m?a[3]:0;let X=F[0]-B[0],Y=F[1]-B[1],Z=F[2]-B[2];const l=Math.hypot(X,Y,Z);X*=k/(l||1);Y*=k/(l||1);Z*=k/(l||1);
          for(let s=0;s<2;s++){const v=(o.i*L+i)*2+s;P.setXYZ(v,a[0],a[1],a[2]);W.setXYZ(v,X,Y,Z);D.setXYZW(v,s*2-1,Math.min(1,(now-a[4])/K.life),a[4]*9%6.28319+(o.i%2)*3.14159,a[5])}}}P.needsUpdate=W.needsUpdate=D.needsUpdate=true}
      tm.visible=any;
      for(const o of J.values())o.to=0;for(let i=0;i<j.length;i+=10){const a=j.slice(i,i+10);let o=J.get(a[0]);if(!o){if(a[7]<=0||J.size>=K.jets)continue;J.set(a[0],o={k:0})}o.a=a;o.to=Math.max(0,Math.min(1.6,a[7]))}
      let c=0;const P=q.attributes.aP,D=q.attributes.aD,C=q.attributes.aC;for(const[who,o]of J){const s=dt/K.rise;o.k+=Math.max(-s,Math.min(s,o.to-o.k));if(o.k<=.01&&!o.to){J.delete(who);continue}const[,x,y,z,dx,dy,dz,,col,u]=o.a,l=Math.hypot(dx,dy,dz)||1,big=.6+.4*Math.max(1,o.k);
        P.setXYZW(c,x,y,z,K.jet[0]*u*o.k**.5);D.setXYZW(c,dx/l,dy/l,dz/l,K.jet[1]*u*big);C.setXYZW(c,(col>>16&255)/255,(col>>8&255)/255,(col&255)/255,Math.min(1,o.k));c++}
      if(c)P.needsUpdate=D.needsUpdate=C.needsUpdate=true;q.instanceCount=c;jm.visible=c>0},
    info:()=>({threads:tm.visible?T.size:0,jets:q.instanceCount,calls:(tm.visible?1:0)+(jm.visible?1:0),points:[...T.values()].map(o=>o.p.length)}),
    clear(){T.clear();J.clear();tm.visible=jm.visible=false},
    dispose(){for(const m of[tm,jm]){scene.remove(m);m.geometry.dispose();m.material.dispose()}}}}
