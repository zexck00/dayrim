/* Grass and flowers for third person (GRAPHIC_UP_PLAN Phase 9, 2026-12-17). A field of blades that goes with the camera: rings of
   cells laid out ahead of it, a clump of blades in each, placed, bent and coloured on the graphics card from two small pictures of the
   stage made here once (no list of blades is kept). Dense, short blades near the camera; fewer, broader ones farther off that sink
   into the painted ground (land.js groundPicture) before they end, so the meadow far away is the picture and near is blades.
   data (half floats, on the hill grid of land.js landMass, T/5): r the height where the grass stands, g how thick it grows (thinning
   onto paths, gone on stone, water, the castle's floor and in the cave; thick up the hills where they are grassy), b flower patches,
   a how much of it is dry and gold. colour: the ground's own colour there (the ground picture, or the hill's), so blades match what
   lies under them. Wind and the hero's push bend them as they do the other plants (weather.js landMaterial).
   Third person only: the other views keep the scattered tufts (vegetation.js), which third person leaves out while this is up. */
import {InstancedBufferGeometry,Float32BufferAttribute,Uint32BufferAttribute,Mesh,Group,MeshLambertMaterial,DataTexture,RGBAFormat,HalfFloatType,UnsignedByteType,LinearFilter,MirroredRepeatWrapping,DataUtils,DoubleSide,Vector4,Color} from '../vendor/three.module.js';
import {landMaterial,WXU,NOISE_GLSL,GUST_GLSL} from './weather.js';
import {caveZone} from './waterfall.js';
import {greenBank} from './banks.js';

/* Each stage's grass (by its tree kind, like WALL_LOOK): h blade height, dry the share of dry gold blades, fl how many flowers, d how thick */
export const GRASS_LOOK={oak:{h:6.5,dry:.12,fl:1,d:1},pine:{h:6,dry:.3,fl:.35,d:.9},willow:{h:8,dry:.08,fl:.5,d:1},dead:{h:5,dry:.5,fl:.12,d:.75},
  shroom:{h:5.5,dry:.06,fl:.3,d:.9},cypress:{h:6,dry:.3,fl:.55,d:.9},maple:{h:6,dry:.45,fl:.45,d:.95},root:{h:5.5,dry:.08,fl:.2,d:.8},thorn:{h:5.5,dry:.35,fl:.1,d:.7},spire:{h:5,dry:.55,fl:0,d:.5}};
/* The rings, in world units from the camera: cell size, half the square's side, how far ahead of the camera its middle is, blades in a
   cell and the pieces up each, where they come in and go out (each blade by chance, so rings hand over without a seam), size factors */
// root: how dark a blade's foot is beside the ground's own colour; up: how much it is lit as if it lay flat (lit as it stands, the blades
// that face the camera turn from the sun and show as dark spikes; nearly flat, they match the ground they grow from)
// Soft grass (owner, 2026-12-17: "looks like spikes emerge from land, soften it up, natural, soft and airy"): tufts of thinner blades
// that lean out from their middle and arch over, swaying in rolling waves of wind and laid down round anyone walking through
// rows: where the rows of points stand up each blade (0 foot, 1 tip), closer near the top where the heads and round leaves are
export const GRASS={rings:[{cell:5,half:180,ahead:70,blades:6,rows:[0,.22,.45,.62,.76,.88,1],detail:1,fin:[0,0],fout:[150,200],h:1,w:.88,root:1,up:.93},
    {cell:10,half:560,ahead:420,blades:4,rows:[0,.5,1],detail:0,fin:[150,200],fout:[560,700],h:1,w:2.3,root:1,up:.97}],
  flower:{cell:8,half:240,ahead:110,fout:[230,290],h:1.15,head:1.5},white:'#f4efe4'};
/* Ten kinds of grass (owner, 2026-12-17: "make 10 different draw for the grass, now it just look like common spikes"). A tuft is one kind;
   tufts mostly take the kind of the patch they stand in, so kinds grow in drifts, with others mixed through. In order: soft (fine
   arching blades), long (long, flowing, drooping), broad (wide straps with round ends), curl (blades that curl aside), fan (sedge, its
   blades spread in a fan), cushion (a low soft mound), clover (round leaves on short stalks), plume (feathery heads over a few leaves),
   seed (oval seed heads) and foxtail (soft round-ended heads). How much of each a stage has, by its tree kind: */
export const GRASS_KINDS=['soft','long','broad','curl','fan','cushion','clover','plume','seed','foxtail'];
export const GRASS_MIX={oak:[3,1,1,.6,.6,.5,1.2,.5,.6,.7],pine:[2,1.2,.6,.4,1,1.2,.4,.3,.8,.5],willow:[2,2,1.5,.5,1.4,.4,.8,.8,.3,.5],
  dead:[1.5,.8,.3,1,.5,.6,.1,.4,1.2,.8],shroom:[2,.6,1.2,1,.6,1.5,.8,.6,.2,.3],cypress:[2,1,.8,.5,.8,.6,.6,.8,1,.8],maple:[2,1.2,.6,.8,.6,.5,.5,1.2,1,.8],
  root:[1.8,.8,1.3,.7,.8,1.4,.7,.3,.3,.4],thorn:[1.4,.8,.3,1.2,.6,.4,.1,.3,1.2,.7],spire:[1,.5,.2,1,.4,.3,0,.2,1,.5]};

/* one clump: per vertex (blade, up 0..1, side -1/0/1); a pair of points at each row up the blade, the tip a single point */
function clumpGeo(n,rows){const seg=rows.length-1,pos=[],idx=[];for(let b=0;b<n;b++){const o=pos.length/3;for(let s=0;s<seg;s++)pos.push(b,rows[s],-1,b,rows[s],1);pos.push(b,1,0);
    for(let s=0;s<seg;s++){const a=o+s*2;if(s<seg-1)idx.push(a,a+1,a+2,a+1,a+3,a+2);else idx.push(a,a+1,a+2)}}return geo(pos,idx)}
/* one flower: a stem (part 0), a star of twelve points (part 1) round a middle (part 2) */
const PETAL_PTS=20;
function flowerGeo(){const pos=[0,0,-1,0,0,1,0,1,-1,0,1,1],idx=[0,1,2,1,3,2],c=4;pos.push(2,0,0);for(let j=0;j<PETAL_PTS;j++)pos.push(1,j,0);for(let j=0;j<PETAL_PTS;j++)idx.push(c,c+1+j,c+1+(j+1)%PETAL_PTS);return geo(pos,idx)}
function geo(pos,idx){const g=new InstancedBufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setIndex(new Uint32BufferAttribute(idx,1));return g}

const PRE=`uniform vec4 uPush[16];uniform vec2 uWDir;uniform sampler2D uGD,uGC;uniform vec4 uGB,uGrid,uGEye,uRing,uGSz;uniform vec3 uFl[4],uGTint;uniform float uMixC[10];
${NOISE_GLSL}
${GUST_GLSL}float gNz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wxh(i),wxh(i+vec2(1.,0.)),f.x),mix(wxh(i+vec2(0.,1.)),wxh(i+1.),f.x),f.y);}
// the ten kinds, per kind: height, width, lean from and to, droop, and shape (0 point, 1 strap, 2 round leaf, 3 plume, 4 seed head, 5 foxtail)
const float KH[10]=float[10](1.,1.6,.9,1.,1.2,.42,.55,1.5,1.35,1.25),KW[10]=float[10](1.,.75,1.9,.9,1.1,1.4,1.3,.8,.8,.8);
const float KL0[10]=float[10](.16,.45,.2,.2,.08,.5,.72,.12,.15,.12),KL1[10]=float[10](.56,.85,.5,.5,.32,.8,.9,.35,.42,.35),KD[10]=float[10](.9,1.6,.6,.8,.7,.5,.15,.6,.9,.7);
const int KS[10]=int[10](0,0,1,0,0,1,2,3,4,5);
// a tuft's kind: most take their patch's (patches about 75 across, their edges wavy), the rest any, by the stage's mix
int gKind(vec2 mid,float c){vec2 q=mid+(vec2(gNz(mid*.02+7.),gNz(mid*.02+19.))-.5)*50.;float x=wxh(floor(q/75.)*1.7+3.1);if(c>.62)x=fract(c*7.31+x*.37);
  for(int i=0;i<10;i++)if(x<=uMixC[i])return i;return 0;}
vec3 gP,gN,gC;
// the wind at the top of a blade h tall: the gusts that cross the land in patches (GUST in weather.js), a ripple inside them (g2) and each
// blade's own sway; between gusts the field is nearly still
float gGu;vec2 gWave(vec2 wp,float h,float r){vec2 wd=uWDir;float wl=length(wd);vec2 wn=wl>.001?wd/wl:vec2(.7071,-.7071),pp=vec2(-wn.y,wn.x);
  vec2 ga=gustAt(wp);float gu=gGu=ga.x,ph=dot(wp,wn)*.03,g2=.5+.5*sin(uT*1.6+uGust.z*1.1-ph+ga.y);
  float sw=sin(uT*2.+uGust.z*2.2+r*3.5+ga.y)*(.25+1.15*gu),lean=(.08+.42*uWind)*(.25+1.6*gu+.8*g2*gu);
  return (wn*(lean+sw*(.06+.1*uWind))+pp*sw*(.05+.07*uWind))*h;}
// anyone walking through lays the blades down away from them: strongest under their feet, none past about two thirds of their reach
vec2 gPush(vec2 wp,float h){vec2 pw=vec2(0.);for(int i=0;i<16;i++){vec4 p=uPush[i];if(p.w<=0.)continue;vec2 d=wp-p.xy;float l=length(d),R=p.z*.62;if(l<R&&l>.001)pw+=d/l*smoothstep(R,R*.2,l)*p.w;}
  return pw*h*1.2;}`;
// the cell this copy stands in (the square's corner is a whole number of cells, so a cell keeps its blades as the camera moves)
const CELL=`float N=uGrid.w,cs=uGrid.z,fid=float(gl_InstanceID);vec2 cell=floor(uGrid.xy/cs+.5)+vec2(mod(fid,N),floor(fid/N));`;
/* the blades of one ring; detail 0 (far off): every blade a plain point, the kinds still differing in size, lean and colour */
const BLADE=(detail,nb)=>`{${CELL}
  float bk=position.x,u=position.y,sd=position.z;
  float r1=wxh(cell*1.31+bk*7.17+.5),r2=wxh(cell.yx*.83+bk*3.71+11.3),r3=wxh(cell*2.17+bk*1.93+5.1),r4=wxh(cell*.57+bk*9.13+17.9),r5=wxh(cell.yx*1.77+bk*5.3+2.9),r6=wxh(cell*3.1+bk*.71+8.3);
  // a tuft: its blades stand round one middle in the cell and lean out from it, each its own way (a fan spreads them in one plane)
  float c=wxh(cell*.91+4.7);vec2 mid=(cell+.15+.7*vec2(wxh(cell+.3),wxh(cell.yx+21.7)))*cs;int K=gKind(mid,c),S=KS[K];
  bool head=S>=3&&bk<1.5;if(S>=3&&!head||${detail}==0)S=0;
  float a=K==4?c*6.2832+(bk/${nb-1}.-.5)*1.9:r4*6.2832;vec2 fd=vec2(cos(a),sin(a)),ac=vec2(-fd.y,fd.x);
  vec2 wp=mid+fd*cs*(K==6?.36:K==5?.12:K==4?.04:.2)*(.15+r3),tuv=(wp/uGB.x+.5)*uGB.zw;vec4 D=texture(uGD,tuv),bq=texture(uGC,tuv);vec3 bc=bq.rgb;
  // a head turns to face the camera, so it reads from every side
  if(head){vec2 te=uGEye.xy-wp;te/=max(length(te),1e-3);ac=vec2(-te.y,te.x);}
  vec2 dv=wp-uGEye.xy;float dist=length(dv),fade=(uRing.y>0.?smoothstep(uRing.x,uRing.y,dist):1.)*(1.-smoothstep(uRing.z,uRing.w,dist));
  float keep=step(r1,D.g)*step(r5,fade)*step(9.,length(vec3(dv,D.r-uGEye.z)));
  float h=uGSz.x*KH[K]*(KS[K]>=3&&!head?.45:1.)*(.5+.75*r2)*(.65+.45*D.g)*mix(.55,1.,fade)*keep,w=uGSz.y*(KS[K]>=3&&!head?1.:KW[K])*(.7+.6*r3)*keep;
  // the blade arches out and its tip droops (dr); the wind and anyone walking through bend it further
  vec2 bend=fd*h*mix(KL0[K],KL1[K],r1)+gWave(wp,h,r6)*(head?.8:1.)+gPush(wp,h);float bl=length(bend);if(bl>h*.93){bend*=h*.93/bl;bl=h*.93;}
  float up=sqrt(max(h*h-bl*bl,0.)),dr=KD[K]*r1*(.4+bl/h);
  // the tip flutters across the blade; a curl blade turns aside toward its tip
  float fl=sin(uT*(3.1+2.3*r5)+r6*6.2832+dot(wp,vec2(.05,.037)))*h*(.03+.05*uWind)*(.3+1.1*gGu)+(K==3?h*.5*(r5<.5?-1.:1.):0.);
  float prof;if(S==0)prof=sin(3.14159*(.16+.84*u))*(1.-.2*u);else if(S==1)prof=u<.8?.7+.3*min(1.,u*3.):sqrt(max(0.,1.-(u-.8)/.2));
  else if(S==2)prof=u<.45?.1:max(.1,1.5*pow(max(sin(3.14159*(u-.45)/.55),0.),.7));else if(S==3)prof=u<.5?.12:max(.12,1.7*pow(max(sin(3.14159*(u-.5)/.5),0.),.6));
  else if(S==4)prof=u<.6?.1:max(.1,.9*pow(max(sin(3.14159*(u-.6)/.4),0.),.5));else prof=u<.55?.1:max(.1,1.05*pow(min(1.,max(sin(3.14159*(u-.55)/.45),0.)*1.8),.5));
  gP=vec3(wp,D.r-.7)+vec3(bend*u*u+ac*fl*u*u*u,up*(u+dr*(u-u*u)))+vec3(ac*sd*w*.5*prof,0.);
  vec3 tg=normalize(vec3(bend*2.*u+ac*fl*3.*u*u,up*(1.+dr*(1.-2.*u)))+vec3(0.,0.,1e-3)),n=normalize(cross(vec3(ac,0.),tg));if(dot(n,uGEye.xyz-gP)<0.)n=-n;gN=normalize(mix(n,vec3(0.,0.,1.),uGSz.w));
  float dry=step(r6,D.a);vec3 tip=mix(bc*1.2+vec3(.03,.045,.01),uGTint,.22*bq.a);
  if(K==1)tip*=vec3(.9,1.02,1.03);else if(K==2)tip*=1.08;else if(K==3)tip*=vec3(1.04,1.03,.92);else if(K==4)tip*=vec3(.86,.97,.9);else if(K==5)tip=mix(tip,bc*vec3(.9,1.05,.9),.55);else if(K==6)tip=bc*vec3(.82,1.08,.8);
  tip=mix(tip,vec3(.82,.72,.44)*(.55+.6*dot(bc,vec3(.333))),dry*(K==5||K==6?.25:.85));
  gC=mix(bc*uGSz.z*(K==4?.88:1.),tip,smoothstep(0.,1.,u))*(.95+.1*r1);
  // Z-230: on the green banks the blades are fresh and light against the dark land, their tips most (bq.a is 0 there, 1 elsewhere)
  gC*=1.+(1.-bq.a)*(.7+.9*u);
  if(head){int s3=KS[K];float hs=s3==3?.5:s3==4?.6:.55;vec3 hc=s3==3?vec3(.93,.85,.8):s3==4?vec3(.86,.72,.42):vec3(.8,.82,.52);gC=mix(gC,hc*(.9+.2*r2),smoothstep(hs-.04,hs+.06,u));}}`;
const FLOWER=`{${CELL}
  float part=position.x;
  float r1=wxh(cell*1.31+.5),r2=wxh(cell.yx*.83+11.3),r3=wxh(cell*2.17+5.1),r4=wxh(cell*.57+17.9),r5=wxh(cell.yx*1.77+2.9);
  vec2 wp=(cell+vec2(wxh(cell+.3),wxh(cell.yx+21.7)))*cs,tuv=(wp/uGB.x+.5)*uGB.zw;vec4 D=texture(uGD,tuv);vec3 bc=texture(uGC,tuv).rgb;
  vec2 dv=wp-uGEye.xy;float dist=length(dv),fade=1.-smoothstep(uRing.z,uRing.w,dist);
  float keep=step(r1,D.b*.7)*step(.3,D.g)*step(r5,fade)*step(9.,length(vec3(dv,D.r-uGEye.z)));
  float hs=uGSz.x*(.75+.5*r2)*keep,hr=uGSz.z*(.75+.5*r3)*keep,z0=D.r-.7;vec2 bend=gWave(wp,hs,r4)*.8+gPush(wp,hs);float bl=length(bend);if(bl>hs*.8){bend*=hs*.8/max(bl,1e-4);bl=hs*.8;}
  vec3 top=vec3(wp+bend,z0+sqrt(max(hs*hs-bl*bl,hs*hs*.2)));vec2 te=uGEye.xy-top.xy;te=te/max(length(te),1e-3);
  vec3 hn=normalize(vec3(te*.75,1.)),e1=normalize(cross(hn,vec3(0.,0.,1.))),e2=cross(hn,e1);
  if(part<.5){float u=position.y;gP=vec3(wp,z0)+vec3(bend*u*u,(top.z-z0)*u)+vec3(vec2(-te.y,te.x)*position.z*.32*keep,0.);gN=normalize(vec3(te*.4,1.));gC=bc*mix(.55,1.05,u);}
  else if(part<1.5){float j=position.y,an=j/20.*6.2832+r4*6.2832,rad=hr*(.38+.62*sqrt(abs(cos(an*2.5))));gP=top+(e1*cos(an)+e2*sin(an))*rad-hn*.12*rad;gN=hn;gC=min(uFl[int(floor(r2*3.999))]*(1.05+.2*r1),vec3(1.));}
  else{gP=top+hn*.25*hr;gN=hn;gC=vec3(.98,.82,.3);}}`;

function grassMat(code,U,key){const m=landMaterial(new MeshLambertMaterial({vertexColors:true,side:DoubleSide}),{fade:true}),base=m.onBeforeCompile;
  m.onBeforeCompile=sh=>{base(sh);Object.assign(sh.uniforms,U);
    sh.vertexShader=sh.vertexShader.replace('void main() {',PRE+'\nvoid main() {').replace('#include <color_vertex>',code+'\n#ifdef USE_COLOR\nvColor=vec4(gC,1.);\n#endif')
      .replace('#include <beginnormal_vertex>','vec3 objectNormal=gN;').replace('#include <begin_vertex>','vec3 transformed=gP;');
    // a blade is lit by the side it shows, never from underneath: the normal above already faces the camera
    sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n#ifdef DOUBLE_SIDED\nnormal*=faceDirection;\n#endif')};
  m.customProgramCacheKey=()=>'grass-'+key;return m}

/* st: the stage as buildLand has it; shape: landShape with its field; grid: landMass's hill grid {S,nx,ny,H,M,GK,CK}; pic: the ground
   picture (a canvas); h: land.js's helpers {noise,maskSmooth,smooth}. Returns a group; userData.update(C) each frame, C the
   third-person camera (else null: hidden) */
export function buildGrass(st,th,shape,grid,pic,h){
  const {MW,MH,T,map}=st,gnd=st.ground||[],bld=st.bld,L=GRASS_LOOK[th.tree]||GRASS_LOOK.oak,{S,nx,ny}=grid,W=nx+1,HT=ny+1,f=shape.field,WZ=f.water,CZ=caveZone(st),{noise,maskSmooth,smooth,meadowPatch}=h;
  // no grass on the floors of buildings, nor under the owner's pieces (a pebble would be lost in it): the st.avoid entries with w, h
  const AV=new Uint8Array(W*HT);for(const a of st.avoid||[])if(a.w)for(let j=Math.max(0,Math.ceil((a.y-a.h)/S));j<HT&&j*S<a.y+a.h;j++)for(let i=Math.max(0,Math.ceil((a.x-a.w)/S));i<W&&i*S<a.x+a.w;i++)if(Math.abs(i*S-a.x)<a.w&&Math.abs(j*S-a.y)<a.h)AV[j*W+i]=1;
  const meadow=(i,j)=>i<0||j<0||i>=MW||j>=MH||map[j*MW+i]||bld&&bld[j*MW+i]||gnd[j*MW+i]?0:1;
  const pw=pic.width,ph=pic.height,PX=pic.getContext('2d').getImageData(0,0,pw,ph).data,P=pw/MW;
  // Z-230: along the dark stages' river the grass is green, thick, higher and hardly dry; the colour picture's alpha is how much a blade takes
  // the stage's own tint (none there)
  const GB=greenBank(st,th,noise);
  const D=new Uint16Array(W*HT*4),C8=new Uint8Array(W*HT*4),toH=DataUtils.toHalfFloat;
  for(let j=0;j<HT;j++)for(let i=0;i<W;i++){const x=i*S,y=j*S,k=j*W+i,zg=f.z(x,y),hz=grid.H[k],hill=grid.M[k]>=.3&&hz>zg+.4,ck=k*3;let d,r,g,b;
    if(hill&&grid.CK[ck]+grid.CK[ck+1]+grid.CK[ck+2]>0){d=grid.GK[k];r=grid.CK[ck]*255;g=grid.CK[ck+1]*255;b=grid.CK[ck+2]*255}
    else{d=hill?grid.GK[k]:smooth(.4,.78,maskSmooth(meadow,x/T-.5,y/T-.5))*smooth(WZ+.4,WZ+2,zg);const q=(Math.min(ph-1,y/T*P|0)*pw+Math.min(pw-1,x/T*P|0))*4;r=PX[q];g=PX[q+1];b=PX[q+2]}
    // in patches with open ground and bare earth between (land.js meadowPatch), the edges thinning and shortening
    const d0=d,mp=meadowPatch(x,y);d*=L.d*Math.min(1.15,.03*(1-mp.dirt)+1.15*mp.grass);const gb=GB?GB(x,y):0;if(gb>0)d=Math.max(d,d0*Math.min(1,gb*1.5)*GB.look.h*(.72+.28*mp.grass));
    // Z-354: thin among the stones under the rock and on the needles, thick and in flower on the banks that face the sun
    let sunny=0;if(shape.vm&&!hill){const q=shape.vm.at(x,y);d*=1-.85*Math.max(q[0],q[2]*.7);d*=1-.55*q[1];const m=shape.mass(x,y);if(m>.004&&m<.2){const gx=shape.mass(x+24,y)-shape.mass(x-24,y),gy=shape.mass(x,y+24)-shape.mass(x,y-24),l=Math.hypot(gx,gy)||1;sunny=Math.max(0,(gx*.63-gy*.77)/l)*(1-q[0])}}
    if(CZ&&CZ.in(x,y)||AV[k])d=0;
    const fl=Math.max(L.fl,gb*(GB?GB.look.fl:0))*Math.max(smooth(.6,.74,noise(x/75+13,y/75+5)),sunny)*smooth(.35,.6,d),dry=(1-gb*.85)*Math.min(1,L.dry*(.4+1.2*smooth(.45,.8,noise(x/110+3,y/110+40))));
    D[k*4]=toH(hill?hz:zg);D[k*4+1]=toH(d);D[k*4+2]=toH(fl);D[k*4+3]=toH(dry);C8[k*4]=r;C8[k*4+1]=g;C8[k*4+2]=b;C8[k*4+3]=255*(1-gb)}
  const dt=new DataTexture(D,W,HT,RGBAFormat,HalfFloatType),ct=new DataTexture(C8,W,HT,RGBAFormat,UnsignedByteType);
  for(const t of [dt,ct]){t.magFilter=t.minFilter=LinearFilter;t.wrapS=t.wrapT=MirroredRepeatWrapping;t.generateMipmaps=false;t.needsUpdate=true}
  const c3=s=>new Color(s),fl=[...(GB?GB.look.flower:th.flower).slice(0,3).map(c3),c3(GRASS.white)];while(fl.length<4)fl.unshift(c3(GRASS.white));
  const tint=c3(th.grass[1]||th.grass[0]);
  const mix=GRASS_MIX[th.tree]||GRASS_MIX.oak,tot=mix.reduce((a,b)=>a+b,0),mc=new Float32Array(10);let acc=0;mix.forEach((v,i)=>{acc+=v/tot;mc[i]=i===9?1.01:acc});
  const U={uPush:WXU.push,uWDir:WXU.wdir,uMixC:{value:mc},uGD:{value:dt},uGC:{value:ct},uGB:{value:new Vector4(S,0,1/W,1/HT)},uGEye:{value:new Vector4()},uGTint:{value:tint},uFl:{value:fl}};
  const g=new Group(),rings=[];
  const ring=(r,geo,code,key,sz,fin,fout)=>{const N=Math.ceil(r.half*2/r.cell)+1,u=Object.assign({},U,{uGrid:{value:new Vector4(0,0,r.cell,N)},uRing:{value:new Vector4(fin[0],fin[1],fout[0],fout[1])},uGSz:{value:sz}});
    geo.instanceCount=N*N;const m=new Mesh(geo,grassMat(code,u,key));m.frustumCulled=false;m.receiveShadow=true;m.renderOrder=6;g.add(m);rings.push({r,u,N,m})};
  for(const [n,r] of GRASS.rings.entries())ring(r,clumpGeo(r.blades,r.rows),BLADE(r.detail,r.blades),'b'+n,new Vector4(L.h*r.h,r.w,r.root,r.up),r.fin,r.fout);
  if(L.fl>0||GB&&GB.look.fl>0){const F=GRASS.flower;ring(F,flowerGeo(),FLOWER,'f',new Vector4(L.h*F.h,0,F.head,0),[0,0],F.fout)}
  g.visible=false;
  g.userData.update=C=>{if(!C||!C.E||!C.FU){g.visible=false;return}g.visible=true;const ex=C.E[0],ey=C.E[1];U.uGEye.value.set(ex,ey,C.E[2],0);
    for(const {r,u} of rings){const cx=ex+C.FU[0]*r.ahead,cy=ey+C.FU[1]*r.ahead;u.uGrid.value.x=Math.floor((cx-r.half)/r.cell)*r.cell;u.uGrid.value.y=Math.floor((cy-r.half)/r.cell)*r.cell}};
  g.userData.info=()=>({rings:rings.map(o=>o.N*o.N),texels:W*HT});
  g.userData.dispose=()=>{dt.dispose();ct.dispose();for(const {m} of rings){m.geometry.dispose();m.material.dispose()}};
  return g}
