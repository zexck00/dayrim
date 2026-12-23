/* Moves the owner's models do not come with (owner 2026-12-22: "make both"): C1's Jump, and C2's ClimbOn and ClimbOff, for her right (R)
   and left (L) side of the bike. Each is a few key poses, made into an ordinary clip when the model loads, so it splits and blends like the rest.
   A key: [u 0..1, {channels}]; a channel left out keeps its rest value. In metres and radians, in the model's own axes (x its left, y up, z ahead):
     h: the hips' place · hr: their turn (x forward) · s, n: the back's and the neck's bend on top · fl, fr: the ankles · pl, pr: the feet's pitch
     (above 0: toes down) · al, ar: the wrists. The knees and elbows are worked out from those (two-bone reach, knees ahead, elbows out and behind).
   from, to: the model's own clips it grows out of and settles into: [clip, how much of the move that takes]. */
import {Object3D,AnimationMixer,AnimationClip,VectorKeyframeTrack,QuaternionKeyframeTrack,Vector3,Quaternion,Euler} from '../vendor/three.module.js';

/* where C2 stands beside the child seat before she climbs on and after she climbs off (the rules use the same place: RELAX.mate.side and behind) */
const SX=.3,SZ=-.47;
const at=(x,y,z)=>[x,y,z];
const soft=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
const MOVES={
  boy:{Jump:{n:36,from:['Idle',.06],to:['Idle',.14],keys:[
    [0,{}],
    // crouch, arms back
    [.15,{h:at(0,.375,-.03),hr:at(.18,0,0),s:at(.3,0,0),n:at(-.35,0,0),al:at(.17,.44,-.15),ar:at(-.17,.44,-.15)}],
    // the push: long body, toes down, arms swinging up
    [.25,{h:at(0,.48,0),s:at(-.05,0,0),n:at(-.12,0,0),fl:at(.06,.09,-.03),fr:at(-.06,.085,-.07),pl:.55,pr:.7,al:at(.25,.74,.11),ar:at(-.25,.74,.11)}],
    // the top: knees up, one a little more than the other, arms out wide
    [.45,{h:at(0,.47,0),hr:at(.05,0,0),s:at(.12,0,0),n:at(-.1,0,0),fl:at(.07,.235,.04),fr:at(-.07,.2,-.09),pl:.15,pr:.6,al:at(.27,.81,.04),ar:at(-.27,.81,.04)}],
    // coming down: the legs reach for the ground
    [.72,{h:at(0,.47,0),s:at(.08,0,0),n:at(.1,0,0),fl:at(.07,.085,.05),fr:at(-.07,.085,.02),pl:.12,pr:.2,al:at(.28,.72,.03),ar:at(-.28,.72,.03)}],
    // landed: the knees take it, arms forward for balance
    [.82,{h:at(0,.36,-.04),hr:at(.2,0,0),s:at(.25,0,0),n:at(-.3,0,0),fl:at(.07,.07,.02),fr:at(-.07,.07,.02),al:at(.19,.5,.12),ar:at(-.19,.5,.12)}],
    [1,{}]]}},
  girl:{
    // from her left side of the bike (the right side is the mirror of it): the near hand on C1's back, the far leg over in front of the seat, a push, and down
    ClimbOnL:{n:40,from:['Idle',.12],to:['Ride',.26],keys:[
      [0,{h:at(SX,.4,SZ),fl:at(SX+.05,.07,SZ),fr:at(SX-.05,.07,SZ),al:at(SX+.12,.39,SZ),ar:at(SX-.12,.39,SZ)}],
      [.2,{h:at(SX-.05,.355,SZ-.01),hr:at(.12,0,.06),s:at(.16,.1,.05),n:at(-.12,-.1,0),fl:at(SX+.03,.07,SZ),fr:at(SX-.07,.07,SZ+.02),al:at(SX,.56,SZ+.2),ar:at(.1,.6,SZ+.2)}],
      [.42,{h:at(SX-.11,.46,SZ-.02),hr:at(-.05,0,-.1),s:at(.1,.08,-.05),n:at(-.05,-.05,.05),fl:at(SX+.01,.115,SZ),pl:.55,fr:at(.08,.5,SZ+.15),pr:-.1,al:at(.2,.62,SZ+.21),ar:at(.02,.64,SZ+.22)}],
      [.6,{h:at(.06,.545,SZ-.01),hr:at(-.05,0,-.06),s:at(.08,0,0),fl:at(.22,.25,SZ+.02),pl:.6,fr:at(-.14,.46,SZ+.15),pr:.1,al:at(.12,.64,SZ+.21),ar:at(-.07,.64,SZ+.21)}],
      [.78,{h:at(0,.5,SZ),hr:at(-.06,0,0),s:at(.05,0,0),n:at(.05,0,0),fl:at(.19,.22,SZ+.1),pl:.2,fr:at(-.19,.24,SZ+.1),pr:.2,al:at(.1,.58,SZ+.15),ar:at(-.1,.58,SZ+.15)}],
      [1,{h:at(0,.48,SZ),hr:at(-.06,0,0),fl:at(.19,.22,SZ+.1),fr:at(-.19,.22,SZ+.1),al:at(.09,.5,SZ+.01),ar:at(-.09,.5,SZ+.01)}]]},
    // down again on her left: a hand on his back, the far leg comes over, she slides off, lands softly and stands up
    ClimbOffL:{n:40,from:['Ride',.18],to:['Idle',.16],keys:[
      [0,{h:at(0,.48,SZ),hr:at(-.06,0,0),fl:at(.19,.22,SZ+.1),fr:at(-.19,.22,SZ+.1),al:at(.09,.5,SZ+.01),ar:at(-.09,.5,SZ+.01)}],
      [.22,{h:at(.03,.52,SZ),hr:at(0,0,-.05),s:at(.12,0,0),fl:at(.21,.2,SZ+.05),pl:.4,fr:at(-.14,.45,SZ+.15),pr:.1,al:at(.12,.62,SZ+.2),ar:at(-.07,.63,SZ+.2)}],
      [.42,{h:at(.15,.5,SZ-.01),hr:at(0,0,-.1),s:at(.12,.05,0),fl:at(SX+.02,.16,SZ),pl:.6,fr:at(.08,.5,SZ+.15),pr:0,al:at(.2,.6,SZ+.2),ar:at(.03,.62,SZ+.2)}],
      [.62,{h:at(SX-.02,.41,SZ),hr:at(.04,0,0),s:at(.12,.05,0),fl:at(SX+.06,.075,SZ+.01),pl:.1,fr:at(SX-.07,.13,SZ+.05),pr:.4,al:at(SX+.15,.52,SZ+.08),ar:at(.13,.56,SZ+.17)}],
      [.76,{h:at(SX,.335,SZ-.03),hr:at(.16,0,0),s:at(.18,0,0),n:at(-.22,0,0),fl:at(SX+.06,.07,SZ),fr:at(SX-.05,.07,SZ),al:at(SX+.17,.44,SZ+.07),ar:at(SX-.16,.45,SZ+.08)}],
      [1,{h:at(SX,.4,SZ),fl:at(SX+.05,.07,SZ),fr:at(SX-.05,.07,SZ),al:at(SX+.12,.39,SZ),ar:at(SX-.12,.39,SZ)}]]}}};
/* swimming (owner 2026-12-22), made from each model's own lengths (B: leg, arm, the shoulders over the hips and to the side), loops of one turn:
   Swim: flat on the water, one arm after the other over the top and down through it, the legs kicking, a roll with each stroke, the head up.
   Tread: upright, the arms sculling out to the sides and the legs treading. el: which way the elbows point */
const SWIMS={
  Swim:{n:32,loop:true,el:[.7,.8,0],pose(u,B){const t=u*Math.PI*2,F=.3,z=-.14,roll=.24*Math.sin(t),sz=z+B.up,k=Math.sin(t*3)*.07,
    arm=(q,x)=>[x*(B.out+.03),F+.04-Math.sin(q)*B.arm*.86,sz+Math.cos(q)*B.arm*.92];
    return{h:[0,F,z],hr:[1.32,roll,0],s:[.06,0,0],n:[-1.02,-roll*.8,0],fl:[.06,F+.01+k,z-B.leg*.93],fr:[-.06,F+.01-k,z-B.leg*.93],pl:2.5,pr:2.5,al:arm(t,1),ar:arm(t+Math.PI,-1)}}},
  Tread:{n:32,loop:true,pose(u,B){const t=u*Math.PI*2,s=Math.sin(t),c=Math.cos(t),y=B.hip-.02,a=y+B.up-.1;
    return{h:[0,y,0],hr:[.12,0,.03*s],s:[.04,0,-.03*s],n:[-.12,0,0],fl:[.08,y-B.leg*.86+.05*c,.09*s],fr:[-.08,y-B.leg*.86-.05*c,-.09*s],pl:.5,pr:.5,al:[B.out+B.arm*(.62+.16*c),a,.1+.07*s],ar:[-B.out-B.arm*(.62+.16*c),a,.1+.07*s]}}}};
/* sitting on a bench (owner 2026-12-23: "moving both feet naturally, or do nothing"), a loop of RX_CLIP.sit seconds: they swing their feet one after the
   other, let them hang still for a while, cross them at the ankles and lean back, and look about a little, breathing all the time. seat: the bench's top
   (three/bench.js) in metres of the models. C1 holds the seat's edge, C2 has her hands in her lap */
const SEAT=14.5/54,part=(u,a,b,f=.05)=>soft((u-a)/f)*(1-soft((u-b)/f));
const SIT=girl=>({n:120,loop:true,pose(u,B){const t=u*Math.PI*2,th=B.leg/2,H=SEAT+.05,z=-.015,sw=part(u,.02,.4,.07)+.8*part(u,.72,.93,.06),x=part(u,.5,.68,.05),br=Math.sin(t*4),look=part(u,.22,.36,.06)-part(u,.56,.66,.05),
    q=t*(girl?8:7),l=.1+sw*(.42*Math.sin(q)+.06),r=.1+sw*(.42*Math.sin(q+Math.PI*.93)+.06),kx=.055,ky=H-.005,kz=z+th*.94,foot=(s,a)=>[s*(kx+.006)*(1-x)+s*x*-.022,ky-th*.95*Math.cos(a+x*.3),kz+th*.95*Math.sin(a+x*.3)+(s>0?x*.03:0)];
    const lap=[.045,SEAT+.1,.105],edge=[B.out+.035,SEAT+.035,.05],back=[B.out+.05,SEAT+.04,-.05],hand=girl?lap:edge.map((v,i)=>v+(back[i]-v)*x);
    return{h:[.004*Math.sin(t),H,z],hr:[-.05-.05*x,0,.012*Math.sin(t*2)],s:[.05+.014*br-.03*x,look*.08,0],n:[.03+.05*Math.sin(t*2)-.1*x,look*.42,.05*Math.sin(t)],fl:foot(1,l),fr:foot(-1,r),pl:.18-l*.5,pr:.18-r*.5,
      al:hand,ar:[-hand[0],hand[1]+(girl?.012:0),hand[2]]}}});
/* the same move on the other side */
const flip=(v,k)=>Array.isArray(v)?(k==='hr'||k==='s'||k==='n'?[v[0],-v[1],-v[2]]:[-v[0],v[1],v[2]]):v,OTHER={fl:'fr',fr:'fl',pl:'pr',pr:'pl',al:'ar',ar:'al'};
const mirror=M=>({...M,keys:M.keys.map(([u,k])=>[u,Object.fromEntries(Object.entries(k).map(([c,v])=>[OTHER[c]||c,flip(v,c)]))])});
MOVES.girl.ClimbOnR=mirror(MOVES.girl.ClimbOnL);MOVES.girl.ClimbOffR=mirror(MOVES.girl.ClimbOffL);

/* a smooth line through the keys that never swings past one */
function curve(us,vs){const n=us.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((vs[i+1]-vs[i])/(us[i+1]-us[i]));for(let i=0;i<n;i++)m.push(i===0||i===n-1||d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
  return u=>{let i=0;while(i<n-2&&u>us[i+1])i++;const h=us[i+1]-us[i],t=Math.max(0,Math.min(1,(u-us[i])/h)),a=t*t,b=a*t;return(2*b-3*a+1)*vs[i]+(b-2*a+t)*h*m[i]+(3*a-2*b)*vs[i+1]+(b-a)*h*m[i+1]}}

/* the clips for one model: nodes are its glTF nodes, own its clips (by name), clean how its bone names are written. Seconds: the length given to each */
Object.assign(MOVES.boy,SWIMS,{Sit:SIT(false)});Object.assign(MOVES.girl,SWIMS,{Sit:SIT(true)});

export function makeMoves(kind,nodes,own,clean,seconds=1){
  const list=MOVES[kind],out=new Map();if(!list||!own.get('Idle'))return out;
  const N=nodes.map(n=>{const q=new Object3D();q.name=clean(n.name);if(n.translation)q.position.fromArray(n.translation);if(n.rotation)q.quaternion.fromArray(n.rotation);if(n.scale)q.scale.fromArray(n.scale);return q}),root=new Object3D(),by={};
  nodes.forEach((n,i)=>(n.children||[]).forEach(c=>N[i].add(N[c])));N.forEach(q=>{if(!q.parent)root.add(q);by[q.name]=q});
  const names=['hips','spine','neck','head',...['L','R'].flatMap(s=>['thigh','shin','foot','upper_arm','forearm','hand'].map(b=>b+s))];if(names.some(n=>!by[n]))return out;
  const local=()=>Object.fromEntries(N.map(q=>[q.name,{p:q.position.clone(),q:q.quaternion.clone(),s:q.scale.clone()}])),wq=b=>b.getWorldQuaternion(new Quaternion()),wp=b=>b.getWorldPosition(new Vector3());
  const mixer=new AnimationMixer(root),sample=n=>{const a=mixer.clipAction(own.get(n));a.play();a.time=0;mixer.update(0);root.updateMatrixWorld(true);const l=local();a.stop();return l};
  const poses={},pose0=n=>poses[n]||(poses[n]=sample(n)),idle=pose0('Idle'),put=l=>{for(const q of N){const o=l[q.name];q.position.copy(o.p);q.quaternion.copy(o.q);q.scale.copy(o.s)}root.updateMatrixWorld(true)};
  put(idle);const W={},P={};for(const n of names){W[n]=wq(by[n]);P[n]=wp(by[n])}
  const rest={h:P.hips.toArray(),hr:[0,0,0],s:[0,0,0],n:[0,0,0],fl:P.footL.toArray(),fr:P.footR.toArray(),pl:0,pr:0,al:P.handL.toArray(),ar:P.handR.toArray()},eul=v=>new Quaternion().setFromEuler(new Euler(...v));
  const turn=(n,q)=>{const b=by[n];b.quaternion.copy(wq(b.parent).invert().multiply(q));b.updateMatrixWorld(true)};
  // reach: bones a then b (with c at the end) put c at the target, bending toward way(its direction); body is how far the bone they hang from has turned
  const reach=(a,b,c,target,way,body)=>{const A=wp(by[a]),l1=P[a].distanceTo(P[b]),l2=P[b].distanceTo(P[c]),v=new Vector3().fromArray(target).sub(A),d=Math.max(Math.abs(l1-l2)+.01,Math.min((l1+l2)*.997,v.length())),dir=v.normalize(),pole=way(dir),x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x));
    const side=pole.clone().addScaledVector(dir,-pole.dot(dir)).normalize(),d1=dir.clone().multiplyScalar(x).addScaledVector(side,h).normalize(),d2=dir.clone().multiplyScalar(d-x).addScaledVector(side,-h).normalize();
    const q1=new Quaternion().setFromUnitVectors(P[b].clone().sub(P[a]).normalize().applyQuaternion(body),d1).multiply(body),q2=new Quaternion().setFromUnitVectors(P[c].clone().sub(P[b]).normalize().applyQuaternion(q1),d2).multiply(q1);
    turn(a,q1.clone().multiply(W[a]));turn(b,q2.clone().multiply(W[b]));return q2};
  const B={hip:P.hips.y,leg:P.hips.y-P.footL.y,arm:P.upper_armL.distanceTo(P.forearmL)+P.forearmL.distanceTo(P.handL),up:P.upper_armL.y-P.hips.y,out:Math.abs(P.upper_armL.x)};
  for(const [name,M] of Object.entries(list)){
    const us=M.loop?[]:M.keys.map(k=>k[0]),ch={};if(!M.loop)for(const c in rest){const r=rest[c];ch[c]=Array.isArray(r)?r.map((v,i)=>curve(us,M.keys.map(([,k])=>k[c]?k[c][i]:v))):curve(us,M.keys.map(([,k])=>k[c]===undefined?r:k[c]))}
    const A=M.from&&pose0(M.from[0]),Z=M.to&&pose0(M.to[0]),times=[],rows=[];
    for(let i=0;i<=M.n;i++){const u=i/M.n,at=M.loop&&M.pose(u,B),g=c=>at?at[c]===undefined?rest[c]:at[c]:Array.isArray(ch[c])?ch[c].map(f=>f(u)):ch[c](u);put(idle);
      const H=eul(g('hr')),S=H.clone().multiply(eul(g('s'))),K=S.clone().multiply(eul(g('n')));
      by.hips.position.copy(by.hips.parent.worldToLocal(new Vector3().fromArray(g('h'))));turn('hips',H.clone().multiply(W.hips));turn('spine',S.clone().multiply(W.spine));turn('neck',K.clone().multiply(W.neck));
      for(const [s,x,f,p,a] of [['L',1,'fl','pl','al'],['R',-1,'fr','pr','ar']]){reach('thigh'+s,'shin'+s,'foot'+s,g(f),/* a knee bends ahead of the leg, whichever way the leg points */d=>new Vector3(x*.25,d.z,.1-d.y),H);turn('foot'+s,eul([g(p),0,0]).multiply(W['foot'+s]));
        const q=reach('upper_arm'+s,'forearm'+s,'hand'+s,g(a),()=>M.el?new Vector3(x*M.el[0],M.el[1],M.el[2]):new Vector3(x*.7,-.5,-.6),S);turn('hand'+s,q.multiply(W['hand'+s]))}
      const l=local(),mix=(o,w)=>{if(w>0)for(const n in l){/* the hips keep their own way: the model's clips stand in the middle, hers start beside the bike */if(n!=='hips')l[n].p.lerp(o[n].p,w);l[n].q.slerp(o[n].q,w)}};if(A)mix(A,1-soft(u/M.from[1]));if(Z)mix(Z,soft((u-1+M.to[1])/M.to[1]));times.push(u*seconds);rows.push(l)}
    // the same tracks as Idle has, so nothing it moves is left behind
    const tracks=own.get('Idle').tracks.map(t=>{const i=t.name.lastIndexOf('.'),n=t.name.slice(0,i),k={position:'p',quaternion:'q',scale:'s'}[t.name.slice(i+1)],v=rows.flatMap(l=>l[n][k].toArray());return new (k==='q'?QuaternionKeyframeTrack:VectorKeyframeTrack)(t.name,times,v)});
    out.set(name,new AnimationClip(name,seconds,tracks))}
  return out}
