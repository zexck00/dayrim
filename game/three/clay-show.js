/* The clay stage as a picture on the page: the screen "Clay" on the title and the choosing window of explore mode (owner 2027-01-01). three/clay/ holds the owner's scripts as they came;
   clay-stage.js plays whatever a button asks for. This file gives it a place to stand: a floor with a pattern, the light his notes ask for, and a camera that glides after it.
   A stage of its own, in metres, not mirrored, with Three's colour handling on for as long as one of its steps takes (the rest of Dayrim has it off). */
import {ClayStage} from './clay/clay-stage.js';
import {ClaySmoothAll} from './clay-smooth.js';
import {clayModel} from './clay-model.js';
export const CLAY_VIEW={fov:24,down:6,ease:3.2,far:5.5,room:1.12};
let deep=0,base=false;
/* bytes(file): a promise of the file. casts: how many stages stand side by side (one on the clay screen, two in the choosing window), each with a cast of its own */
export function createClayShow(T,{bytes,lists,buttons,light=false,wide=1,back='#efe3d0',floor=true,clear=false}){
  const colours=fn=>{if(!deep++)base=T.ColorManagement.enabled;T.ColorManagement.enabled=true;try{return fn()}finally{if(!--deep)T.ColorManagement.enabled=base}};
  const canvas=document.createElement('canvas'),r=new T.WebGLRenderer({canvas,antialias:true,alpha:clear,powerPreference:'low-power',stencil:false});r.setPixelRatio(1);
  colours(()=>{r.toneMapping=T.NeutralToneMapping;r.outputColorSpace=T.SRGBColorSpace;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.setClearColor(new T.Color(back),clear?0:1)});
  const got=new Map(),raw=f=>{if(!got.has(f)){const p=bytes(f);p.catch(()=>got.delete(f));got.set(f,p)}return got.get(f)};
  const slots=Array.from({length:wide},()=>colours(()=>{
    const scene=new T.Scene();if(!clear){scene.background=new T.Color(back);scene.fog=new T.Fog(new T.Color(back),9,30)}
    const load=async f=>{const b=await raw(f);deep++;const was=T.ColorManagement.enabled;if(deep===1)base=was;T.ColorManagement.enabled=true;let p;try{p=clayModel(T,b)}finally{if(!--deep)T.ColorManagement.enabled=base}
      const g=await p;g.scene.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;const m=o.material;if(m.normalMap)m.normalScale.multiplyScalar(1.5/Math.max(.001,Math.abs(m.normalScale.x)));for(const t of [m.normalMap,m.roughnessMap])if(t)t.anisotropy=light?1:4});return g};
    const stage=new ClayStage(T,{load,lists,buttons,boil:false});scene.add(stage.root);
    scene.add(new T.HemisphereLight('#fbfbff','#d8b67c',1.6));const rig=new T.Group();scene.add(rig);const sun=new T.DirectionalLight('#fff4e6',2.7);sun.position.set(-2.6,4.2,3.2);sun.castShadow=true;sun.shadow.mapSize.set(light?1024:2048,light?1024:2048);sun.shadow.radius=4;sun.shadow.normalBias=.02;sun.shadow.bias=-.0004;const c=sun.shadow.camera;c.near=.5;c.far=14;c.left=c.bottom=-3.4;c.right=c.top=3.4;rig.add(sun,sun.target);
    for(const [k,i,p] of [['#dfe9ff',.75,[3.6,1.8,2.4]],['#ffffff',1.5,[1.9,2.6,-2.8]]]){const l=new T.DirectionalLight(k,i);l.position.set(...p);rig.add(l,l.target)}
    let ground=null;if(floor){const n=128,d=new Uint8Array(n*n*4),A=new T.Color(clear?'#ffffff':back),B=new T.Color('#dcc7a6');for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4,u=(x/n*2)%1-.5,v=(y/n*2)%1-.5,dot=Math.hypot(u,v)<.1?1:0,line=x<1||y<1?.35:0,k=Math.max(dot,line);for(let q=0;q<3;q++){const a=[A.r,A.g,A.b][q],b=[B.r,B.g,B.b][q],l=a+(b-a)*k;d[i+q]=Math.round(255*(l<=.0031308?l*12.92:1.055*Math.pow(l,1/2.4)-.055))}d[i+3]=255}
      const x=new T.DataTexture(d,n,n);x.colorSpace=T.SRGBColorSpace;x.wrapS=x.wrapT=T.RepeatWrapping;x.magFilter=T.LinearFilter;x.minFilter=T.LinearMipmapLinearFilter;x.generateMipmaps=true;x.anisotropy=8;x.repeat.set(80,80);x.needsUpdate=true;ground=new T.Mesh(new T.PlaneGeometry(80,80),new T.MeshStandardMaterial({map:x,roughness:1,metalness:0}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground)}
    const cam=new T.PerspectiveCamera(CLAY_VIEW.fov,1,.1,80);return{scene,stage,rig,ground,sun,cam,smooth:new ClaySmoothAll(T),turn:0,at:new T.Vector3(0,.95,0),h:2.4,w:2.4,yaw:-22,first:true,ready:false,failed:false,asked:null,plane:new T.Vector3()}}));
  const S=slots[0];let W=0,Hh=0;
  const api={canvas,slots,get stage(){return S.stage},renderer:r,
    /* a cast, or a button: true once it is there */
    async open(cast,i=0){const s=slots[i],id=s.asked={};s.ready=false;s.failed=false;try{const ok=await s.stage.open(cast);if(s.asked!==id)return false;s.ready=!!ok;s.first=true;return!!ok}catch(e){if(s.asked===id)s.failed=true;throw e}},
    async press(id,i=0){const s=slots[i];try{const ok=await colours(()=>s.stage.press(id));s.ready=true;return ok}catch(e){s.failed=true;throw e}},
    turn(dx,i=0){slots[i].turn+=dx},home(i=0){slots[i].turn=0},
    set smooth(on){for(const s of slots)s.smooth.set(on);for(const s of slots)for(const h of [s.stage.falcon,s.stage.pixie,...(s.stage.kids?s.stage.kids.all:[])])if(h)h.boil=!on;for(const s of slots)s.stage.boil=!on},get smooth(){return S.smooth.on},
    /* where a tap on the picture is, on the stage: on the floor, or up in the air beside her */
    pick(x,y,i=0){const s=slots[i],v=s.view=new T.Vector3(x*2-1,1-y*2,.5).unproject(s.cam).sub(s.cam.position).normalize(),p=s.cam.position,h=s.stage.pixie;if(!h)return null;const o=h.root.position;
      if(v.y<-.02){const t=-p.y/v.y,q=p.clone().addScaledVector(v,t);if(Math.hypot(q.x-o.x,q.z-o.z)<9)return{x:q.x,y:0,z:q.z}}
      const n=new T.Vector3(p.x-o.x,0,p.z-o.z).normalize(),t=(n.x*(o.x-p.x)+n.z*(o.z-p.z))/(n.x*v.x+n.z*v.z),q=p.clone().addScaledVector(v,t);return{x:q.x,y:Math.max(0,Math.min(14,q.y-1)),z:q.z}},
    /* one picture of the page: w by h points, free: what is covered at its right and bottom, in points */
    frame(dt,w,h,free={}){return colours(()=>{const k=Math.min(light?1.25:2,window.devicePixelRatio||1),a=Math.max(2,Math.round(w*k)),b=Math.max(2,Math.round(h*k));if(a!==W||b!==Hh){W=a;Hh=b;r.setSize(a,b,false)}
      r.setScissorTest(wide>1);let seen=false;slots.forEach((s,i)=>{const vw=a/wide,vh=b;if(wide>1){r.setViewport(i*vw,0,vw,vh);r.setScissor(i*vw,0,vw,vh)}
        if(s.stage.cast){s.smooth.before();s.stage.update(dt);s.smooth.after(s.stage.root.children.filter(c=>c.visible),dt)}
        const v=s.stage.view;if(v){seen=true;const e=s.first?1:1-Math.exp(-dt*CLAY_VIEW.ease),fast=s.first?1:1-Math.exp(-dt*9);if(v.at.distanceTo(s.at)>CLAY_VIEW.far)s.at.copy(v.at);s.at.x+=(v.at.x-s.at.x)*fast;s.at.z+=(v.at.z-s.at.z)*fast;s.at.y+=(v.at.y-s.at.y)*e;s.h+=(v.height-s.h)*e;s.w+=(v.width-s.w)*e;s.yaw+=(v.yaw-s.yaw)*e;s.first=false}
        const R=(free.right||0)*k,B=(free.bottom||0)*k,uw=Math.max(40,vw-R),uh=Math.max(40,vh-B),t=Math.tan(CLAY_VIEW.fov*Math.PI/360),d=Math.max(s.h*CLAY_VIEW.room/2/t*(vh/uh),s.w*CLAY_VIEW.room/2/t*(vh/uw)),y=s.yaw*Math.PI/180+s.turn,q=CLAY_VIEW.down*Math.PI/180,c=s.cam;
        c.aspect=vw/vh;c.setViewOffset(vw,vh,R/2,B/2,vw,vh);c.position.set(s.at.x+Math.sin(y)*Math.cos(q)*d,s.at.y+Math.sin(q)*d,s.at.z+Math.cos(y)*Math.cos(q)*d);c.lookAt(s.at);c.updateProjectionMatrix();if(s.scene.fog){s.scene.fog.near=d+3;s.scene.fog.far=d+24}
        const g=s.at.y>4?s.at.y-1:0;s.rig.position.set(s.at.x,g,s.at.z);if(s.ground)s.ground.position.set(Math.round(s.at.x),0,Math.round(s.at.z));r.render(s.scene,c)});return seen})},
    info:()=>({triangles:r.info.render.triangles,calls:r.info.render.calls}),
    close(){for(const s of slots){s.asked=null;s.ready=false;s.smooth.by.clear();s.stage.close()}got.clear()},
    dispose(){api.close();for(const s of slots){if(s.ground){s.ground.material.map.dispose();s.ground.material.dispose();s.ground.geometry.dispose()}s.sun.shadow.map&&s.sun.shadow.map.dispose()}r.dispose();r.forceContextLoss();canvas.remove()}};
  return api}
