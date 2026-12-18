/* Far cards (GRAPHIC_UP_PLAN Phase 2, 2026-12-17). A tree far away in third person is a flat picture of itself, standing on its spot and turned to
   face the camera, so a thousand far trees cost one draw each kind and a few triangles each. The pictures are made once per kind, the first
   time that kind is far away: the full shape drawn from SIDES directions round it, side by side in one strip, under a fixed light. When the
   card is drawn it shows the side the camera is on, lit by the light of the moment (CARD_U.light, against the light the picture was made in).
   Drawing only. vegetation.js asks for a card through CARD.make. */
import {WebGLRenderTarget,OrthographicCamera,Scene,Mesh,HemisphereLight,DirectionalLight,MeshLambertMaterial,MeshBasicMaterial,ShaderMaterial,
  BufferGeometry,BufferAttribute,InstancedMesh,Vector3,Color,LinearFilter,LinearMipmapLinearFilter,NoColorSpace} from '../vendor/three.module.js';
export const SIDES=8,CELL=128;
/* shared by every card: eye, the camera's spot; light, the light now over the light the pictures were made in */
export const CARD_U={eye:{value:new Vector3(0,0,1e5)},light:{value:new Vector3(1,1,1)}};
const VS=`uniform vec3 eye,box;varying vec2 vUv;varying vec3 vCol;
void main(){vec3 P=instanceMatrix[3].xyz;float sc=length(instanceMatrix[0].xyz),yaw=atan(instanceMatrix[0].y,instanceMatrix[0].x);
  vec2 d=eye.xy-P.xy;d/=max(length(d),1.);float k=floor(mod((atan(d.y,d.x)-yaw)/6.2831853*${SIDES}.+.5,${SIDES}.));
  vec3 w=P+vec3(vec2(-d.y,d.x)*position.x*box.x*sc,(box.y+position.z*box.x)*sc);vUv=vec2((k+position.x+.5)/${SIDES}.,position.z);
  #ifdef USE_INSTANCING_COLOR
  vCol=instanceColor;
  #else
  vCol=vec3(1.);
  #endif
  gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(w,1.);}`;
// the picture's edges are mixed with the clear background in its smaller copies (mipmaps): dividing by alpha gives the colour back
const FS=`uniform sampler2D atlas;uniform vec3 light;varying vec2 vUv;varying vec3 vCol;
void main(){vec4 t=texture2D(atlas,vUv);if(t.a<.5)discard;gl_FragColor=vec4(t.rgb/t.a*vCol*light,1.);}`;
/* the light the pictures are made in; world.js compares the light of the moment with it */
export const BAKE_LIGHT={sky:0xdfe8ff,ground:0x4a4030,hemi:1.15,sun:1.6};
export function createCardMaker(renderer){
  const scene=new Scene(),cam=new OrthographicCamera(-1,1,1,-1,1,4000),solid=new MeshLambertMaterial({vertexColors:true}),glow=new MeshBasicMaterial({vertexColors:true});
  scene.add(new HemisphereLight(BAKE_LIGHT.sky,BAKE_LIGHT.ground,BAKE_LIGHT.hemi));const sun=new DirectionalLight(0xffffff,BAKE_LIGHT.sun);scene.add(sun,sun.target);cam.up.set(0,0,1);
  const quad=new BufferGeometry();quad.setAttribute('position',new BufferAttribute(new Float32Array([-.5,0,0, .5,0,0, .5,0,1, -.5,0,1]),3));quad.setIndex([0,1,2,0,2,3]);
  const keep=new Color();
  return{
    /* b: a scatter kind (vegetation.js), its full shapes in b.ims; n: how many copies it has */
    make(b,n){const parts=b.ims.map(im=>new Mesh(im.geometry,im.material&&im.material.isMeshBasicMaterial?glow:solid));let R=0,z0=Infinity,z1=-Infinity;
      for(const p of parts){const a=p.geometry.attributes.position;for(let i=0;i<a.count;i++){R=Math.max(R,Math.hypot(a.getX(i),a.getY(i)));z0=Math.min(z0,a.getZ(i));z1=Math.max(z1,a.getZ(i))}}
      if(!(R>0)||!(z1>z0))return null;const S=Math.max(2*R,z1-z0)*1.04,lo=z0-S*.02,zc=lo+S/2;
      const rt=new WebGLRenderTarget(CELL*SIDES,CELL,{minFilter:LinearMipmapLinearFilter,magFilter:LinearFilter,generateMipmaps:true,depthBuffer:true});rt.texture.colorSpace=NoColorSpace;
      const was=renderer.getRenderTarget(),wasA=renderer.getClearAlpha();renderer.getClearColor(keep);
      try{for(const p of parts)scene.add(p);cam.left=-S/2;cam.right=S/2;cam.top=S/2;cam.bottom=-S/2;cam.updateProjectionMatrix();renderer.setClearColor(0,0);
        for(let k=0;k<SIDES;k++){const a=k/SIDES*Math.PI*2,cx=Math.cos(a),cy=Math.sin(a);cam.position.set(cx*2000,cy*2000,zc);cam.lookAt(0,0,zc);
          // the sun stands above and to the left of the camera, the same for every side
          sun.position.set(cx*900-cy*500,cy*900+cx*500,zc+1200);rt.viewport.set(k*CELL,0,CELL,CELL);rt.scissor.set(k*CELL,0,CELL,CELL);rt.scissorTest=true;renderer.setRenderTarget(rt);renderer.render(scene,cam)}}
      finally{for(const p of parts)scene.remove(p);renderer.setRenderTarget(was);renderer.setClearColor(keep,wasA)}
      const mat=new ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{atlas:{value:rt.texture},box:{value:new Vector3(S,lo,0)},eye:CARD_U.eye,light:CARD_U.light}});
      const im=new InstancedMesh(quad,mat,n);im.castShadow=false;im.receiveShadow=false;im.userData.dispose=()=>{rt.dispose();mat.dispose()};return im},
    dispose(){solid.dispose();glow.dispose();quad.dispose()}};
}
