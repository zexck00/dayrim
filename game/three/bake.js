/* Stage bake for Voxel: Enhanced (D-69): the voxel land is drawn once from straight above into a depth texture, which is
   then a height map of every block (ground, walls, trees, houses, props). Rays are traced through that height map on the
   GPU: sky shade (how much open sky each spot sees, 10 directions) once per stage, and the sun's shadow height (the
   height below which a spot is in shade) whenever the sun has moved. The post pass reads them for sky shade, shadows
   from lights and light beams. Drawing only; nothing here changes what the rules see. */
import {WebGLRenderTarget,DepthTexture,UnsignedIntType,NearestFilter,LinearFilter,ShaderMaterial,MeshBasicMaterial,Mesh,PlaneGeometry,
  Scene,Camera,OrthographicCamera,DoubleSide,Matrix4,Vector2,Vector3,Vector4} from '../vendor/three.module.js';

// the heights the map can hold, in world units (z is up)
export const BAKE_Z0=-200,BAKE_Z1=800;
const VERT=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const HEAD=`precision highp float;uniform sampler2D hm;uniform vec4 box;uniform vec2 zr;varying vec2 vUv;
float H(vec2 uv){if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return zr.x;return zr.x+(1.-textureLod(hm,uv,0.).x)*(zr.y-zr.x);}
`;
// open sky: in 10 directions, the steepest rise seen within about 600 units sets the horizon; 1 is open ground
const SKY=HEAD+`void main(){float h0=H(vUv),vis=0.;
  for(int i=0;i<10;i++){float a=float(i)*.6283+.31,mt=0.;vec2 d=vec2(cos(a),sin(a))/box.zw;
    for(int k=1;k<=9;k++){float t=6.*pow(1.7,float(k));mt=max(mt,(H(vUv+d*t)-h0)/t);}
    vis+=1.-mt/sqrt(1.+mt*mt);}
  gl_FragColor=vec4(vis/10.,0.,0.,1.);}`;
// the sun's shadow height: the highest point of anything between this spot and the sun, less the drop of the sun's ray,
// kept in two bytes (red and green) so it holds a height to a hundredth of a unit
const SUN=HEAD+`uniform vec3 sunW;void main(){float l=max(length(sunW.xy),1e-3),tanE=max(sunW.z,.02)/l,S=zr.x;vec2 d=sunW.xy/l/box.zw;
  for(int k=1;k<=22;k++){float t=4.*pow(1.3,float(k));S=max(S,H(vUv+d*t)-t*tanE);}
  float n=clamp((S-zr.x)/(zr.y-zr.x),0.,1.)*255.;gl_FragColor=vec4(floor(n)/255.,fract(n),0.,1.);}`;

export function createBake(renderer){
  const depthRT=new WebGLRenderTarget(4,4,{minFilter:NearestFilter,magFilter:NearestFilter,depthBuffer:true});
  depthRT.depthTexture=new DepthTexture(4,4);depthRT.depthTexture.type=UnsignedIntType;depthRT.depthTexture.minFilter=depthRT.depthTexture.magFilter=NearestFilter;
  const skyRT=new WebGLRenderTarget(4,4,{minFilter:LinearFilter,magFilter:LinearFilter,depthBuffer:false});
  const sunRT=new WebGLRenderTarget(4,4,{minFilter:NearestFilter,magFilter:NearestFilter,depthBuffer:false});
  const box=new Vector4(0,0,1,1),zr=new Vector2(BAKE_Z0,BAKE_Z1),sunW=new Vector3(0,0,1);
  const uni=()=>({hm:{value:depthRT.depthTexture},box:{value:box},zr:{value:zr}});
  const skyMat=new ShaderMaterial({vertexShader:VERT,fragmentShader:SKY,uniforms:uni(),depthTest:false,depthWrite:false});
  const sunMat=new ShaderMaterial({vertexShader:VERT,fragmentShader:SUN,uniforms:Object.assign(uni(),{sunW:{value:sunW}}),depthTest:false,depthWrite:false});
  const quad=new Mesh(new PlaneGeometry(2,2),skyMat);quad.frustumCulled=false;const qScene=new Scene();qScene.add(quad);const qCam=new OrthographicCamera(-1,1,1,-1,0,1);
  const top=new Camera();top.matrixAutoUpdate=false;top.matrixWorldAutoUpdate=false;const onlyDepth=new MeshBasicMaterial({side:DoubleSide,colorWrite:false});
  const S={of:null,ready:false,sunAt:null,box,zr,hm:depthRT.depthTexture,sky:skyRT.texture,sun:sunRT.texture};
  const pass=(mat,rt)=>{quad.material=mat;renderer.setRenderTarget(rt);renderer.render(qScene,qCam)};
  /* land: the voxel stage group (land.js buildLand); W,H: the map's size in world units. Every scenery piece is shown for
     the bake (only those near the view are drawn in play), so the caller refreshes its view list afterwards. */
  S.build=(land,W,H)=>{
    const tx=Math.round(Math.min(1024,Math.max(128,W/4))),ty=Math.round(Math.min(1024,Math.max(128,H/4)));// a texel is 4 units or more
    depthRT.setSize(tx,ty);skyRT.setSize(tx,ty);sunRT.setSize(tx,ty);box.set(0,0,W,H);
    // straight down: x and y across the map, z from BAKE_Z1 (near) to BAKE_Z0 (far)
    const k=2/(BAKE_Z1-BAKE_Z0);top.projectionMatrix.copy(new Matrix4().set(2/W,0,0,-1,0,2/H,0,-1,0,0,-k,1+BAKE_Z0*k,0,0,0,1));top.projectionMatrixInverse.copy(top.projectionMatrix).invert();
    if(land.userData.update)land.userData.update(()=>true);
    const parent=land.parent,scene=new Scene();scene.add(land);scene.overrideMaterial=onlyDepth;
    const prevRT=renderer.getRenderTarget(),prevAuto=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;
    renderer.setRenderTarget(depthRT);renderer.setClearColor(0,1);renderer.clear();renderer.render(scene,top);
    renderer.shadowMap.autoUpdate=prevAuto;if(parent)parent.add(land);else scene.remove(land);
    pass(skyMat,skyRT);renderer.setRenderTarget(prevRT);S.of=land;S.ready=true;S.sunAt=null};
  /* d: the direction toward the sun; the shadow heights are traced again only when it has moved a little */
  S.sunTo=d=>{if(!S.ready)return;const L=Math.hypot(d[0],d[1],d[2])||1,x=d[0]/L,y=d[1]/L,z=d[2]/L;
    if(S.sunAt&&Math.abs(S.sunAt[0]-x)+Math.abs(S.sunAt[1]-y)+Math.abs(S.sunAt[2]-z)<.01)return;S.sunAt=[x,y,z];sunW.set(x,y,z);
    const prevRT=renderer.getRenderTarget();pass(sunMat,sunRT);renderer.setRenderTarget(prevRT)};
  S.forget=()=>{S.of=null;S.ready=false;S.sunAt=null};
  S.dispose=()=>{depthRT.dispose();depthRT.depthTexture.dispose();skyRT.dispose();sunRT.dispose();skyMat.dispose();sunMat.dispose();onlyDepth.dispose();quad.geometry.dispose()};
  return S;
}
