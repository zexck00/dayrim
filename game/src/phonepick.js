/* ---------- Graphics for this phone (Z-339, owner 2026-12-31: "auto detect phone graphic, and prompt a confirmation, if a player dont want to follow the
   recommended graphics, its ok") ----------
   Browser only. On a touch screen the game looks at the phone once (its graphics chip, its memory and its cores), and on the first page after the title it
   suggests one of three settings and asks. Nothing changes without a yes, and Settings has the same suggestion for later. While playing it watches how
   fast the picture really is; when that is too slow it asks once more, on a small card that does not stop the game.
   PP.sets: what each kind of phone gets. gfx: the style, qual: the quality (QUAL in settings.js), above: a match starts in the view from above.
   dayrim-phonepick: '1' once they have answered; dayrim-phoneslow: the settings that they want to keep although they are slow */
const PP={sets:{weak:{gfx:'classic',qual:'low',above:1,n:'Classic 2D, Low',d:'the fastest picture, and it saves battery'},middle:{gfx:'pixel3d',qual:'low',n:'Pixel 3D, Low',d:'a smooth picture that saves battery'},strong:{gfx:'pixel3d',qual:'high',n:'Pixel 3D, High',d:'a sharp picture that this phone can keep up with'}},
  slow:{ms:45,warm:180,cap:250},asked:false,sum:0,cnt:0,last:0,kind:null};
/* how strong a graphics chip is, by its name: 0 weak, 1 middle, 2 strong, null when the name says nothing (every iPhone only says "Apple GPU") */
function ppChip(s){s=String(s||'');let m;if(/swiftshader|llvmpipe|software|basic render/i.test(s))return 0;
  if(m=s.match(/adreno[^0-9]*(\d{3})/i)){const n=+m[1];return n>=730||n>=650&&n<700?2:n>=618?1:0}
  if(/immortalis|xclipse/i.test(s))return 2;if(m=s.match(/mali-g(\d+)(?:[^0-9]+mc(\d+))?/i)){const n=+m[1],c=+(m[2]||0);return n>=700?2:n===78||n===77?c>=9||!c?2:1:n>=600||n>=68&&n<100||n===57&&c>=3?1:0}
  if(/mali-t|mali-4|powervr|adreno/i.test(s))return 0;if(/apple m\d|apple a1[4-9]|nvidia|geforce|radeon/i.test(s))return 2;return null}
/* chip: its name, mem: gigabytes (0: unknown), cores (0: unknown), gl: WebGL 2 works. Little memory or few cores pull a phone down, never up */
function ppKind({chip,mem,cores,gl}){if(!gl)return'weak';let k=ppChip(chip);if(k===null)k=cores&&cores<=4||mem&&mem<=3?0:1;if(mem&&mem<=2)k=0;else if(mem&&mem<=4||cores&&cores<=4)k=Math.min(k,1);return['weak','middle','strong'][k]}
function ppDevice(){if(PP.kind)return PP.kind;let chip='',gl=false;try{const c=document.createElement('canvas'),g=c.getContext('webgl2');if(g){gl=true;const e=g.getExtension('WEBGL_debug_renderer_info');chip=g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER);const l=g.getExtension('WEBGL_lose_context');if(l)l.loseContext()}}catch(e){}
  return PP.kind=ppKind({chip,mem:navigator.deviceMemory||0,cores:navigator.hardwareConcurrency||0,gl})}
const ppHas=S=>(FX3.enabled&&!FX3.failed?gfxMode():'classic')===S.gfx&&(S.gfx==='classic'||phoneLow()===(S.qual!=='high'));
const ppNow=()=>{const g=FX3.enabled&&!FX3.failed?gfxMode():'classic';return{classic:'Classic 2D',pixel3d:'Pixel 3D',voxel:'Voxel'}[g]+', '+(phoneLow()?'Low':'High')};
async function ppUse(S){setQual(S.qual);await setGfx(S.gfx);store.set('dayrim-vsslow',S.above?'1':'');PP.sum=PP.cnt=0}
function ppCard(cls,title,text,yes,no,done){const o=$('ppick');if(o)o.remove();const d=document.createElement('div');d.id='ppick';d.className='ppick '+cls;d.setAttribute('role','dialog');d.setAttribute('aria-label',title);
  d.innerHTML='<div><b>'+title+'</b><p>'+text+'</p><div class="pp-b"><button class="go" type="button" data-y="1">'+yes+'</button><button class="ghost" type="button">'+no+'</button></div></div>';
  d.querySelectorAll('button').forEach(b=>b.onclick=()=>{d.remove();done(!!b.dataset.y)});$('screen').appendChild(d);return d}
/* the question on the first page (story.js showModes) */
function ppAsk(again){if(!touchMode||!again&&(store.get('dayrim-phonepick')||PP.asked))return;PP.asked=true;const S=PP.sets[ppDevice()],same=ppHas(S);
  ppCard('ask','Graphics for this phone','We suggest <b>'+S.n+'</b>: '+S.d+'.'+(same?' You have it already.':' You have '+ppNow()+' now.')+' You can change it at any time in Settings.',same?'Keep it':'Use it',same?'Choose myself':'Keep mine',y=>{store.set('dayrim-phonepick','1');
    if(y&&!same)ppUse(S).then(()=>{if(modeOpen==='set')renderSettings()});else if(!y&&same&&modesOn())renderSettings();packAsk()})}
/* the row in Settings, on a phone only */
const ppRow=()=>{const S=PP.sets[ppDevice()];return['For this phone','We suggest '+S.n+': '+S.d,[['phone:1',S.n,ppHas(S)]]]};
/* the next lighter settings, null when there are none */
const ppLighter=()=>{const g=FX3.enabled&&!FX3.failed?gfxMode():'classic';return g==='voxel'||g==='pixel3d'&&!phoneLow()?PP.sets.middle:g==='pixel3d'?PP.sets.weak:null};
/* the picture is too slow: ask, once in a visit. Always true, so nobody changes the picture of a phone behind the player's back (effects3d.js) */
function ppSlow(){const S=ppLighter(),now=ppNow();if(!S||PP.slowAsked||store.get('dayrim-phoneslow')===now||!G||G.mode!=='play')return true;PP.slowAsked=true;
  const d=ppCard('slow','The picture is slow','Change to '+S.n+'?','Yes','No, keep it',y=>{if(y)ppUse(S);else store.set('dayrim-phoneslow',now)});setTimeout(()=>d.remove(),15000);return true}
/* once a frame: how long the pictures of the last seconds took (Voxel has its own watch, vxSpeed) */
function ppTick(now){const d=PP.last?now-PP.last:0;PP.last=now;if(!touchMode||!G||G.mode!=='play'||G.t<4||vxOn()||document.hidden||!d||d>PP.slow.cap)return;PP.cnt++;PP.sum=PP.cnt<2?d:PP.sum*.98+d*.02;if(PP.cnt>PP.slow.warm&&PP.sum>PP.slow.ms){PP.cnt=0;ppSlow()}}
