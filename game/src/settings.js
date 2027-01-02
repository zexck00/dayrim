/* ---- Z-290: Settings on the first menu, below Warzone (owner 2026-12-24: "to set graphics quality, sound and all, not related to skills, gym etc").
   The same rows are at the top of the Settings tab while you play and in Relax mode's menu. Every choice shows all its options, the one in use lit; a
   row is [name, what it does, options], an option [key, label, in use, off]. setPick does what a key says.
   Quality is not a setting of its own: a level sets the finer ones together (QUAL), and is lit while they are all as it sets them.
     lvl: the voxel picture's level (VOX_LVLS), auto = lighter by itself when the device is too slow. hd: third person smooth or in blocks, '' = by device.
     fx: the ray effects (a mouse only), off or one of VXFX_Q. phone: the whole picture of a touch screen ---- */
const QUAL={auto:{n:'Auto',lvl:'auto',hd:'',fx:'',phone:''},low:{n:'Low',lvl:'low',hd:'off',fx:'',phone:''},medium:{n:'Medium',lvl:'light',hd:'on',fx:'',phone:''},high:{n:'High',lvl:'full',hd:'on',fx:'',phone:'full'},max:{n:'Max',lvl:'full',hd:'on',fx:'high',phone:'full',pc:1}};
const QUAL_D={auto:'The game picks for this device, and makes the picture lighter when it runs slowly',low:'The fastest, and saves battery',medium:'A lighter picture that still looks good',high:'The full picture',max:'Everything, with sun shadows and reflections. Needs a strong graphics card','':'Your own mix'};
const qualFx=()=>voxFx()==='enhanced'?voxQ():'',qualKeys=()=>Object.keys(QUAL).filter(k=>!QUAL[k].pc||!coarsePointer());
/* a phone keeps blocks in third person unless its own setting says otherwise */
const qualIs=k=>{const q=QUAL[k],pc=!coarsePointer();return voxLvl()===q.lvl&&(!pc||(tpHdSaved||'')===q.hd&&qualFx()===q.fx)&&(!touchMode||phoneLow()===(q.phone!=='full'))};
const qualNow=()=>qualKeys().find(qualIs)||'';
function setQual(k){const q=QUAL[k];if(!q)return;if(!coarsePointer()){setTpHd(q.hd?q.hd==='on':null);setVoxFx(q.fx?'enhanced':'standard');if(q.fx)setVoxQ(q.fx)}setVoxLvl(q.lvl);if(touchMode)setPhoneQ(q.phone);resize()}
/* how many dots of a sharp screen the picture uses, in every style: a level below High takes fewer */
const picDots=()=>phoneLow()?PHONE.dpr:touchMode?2:voxLvl()==='low'?1:voxLvl()==='light'?1.5:2;
/* ---- sound: everything, and the music and ambience apart, each 0 to 1 of what the game was mixed at (game.js SND) ---- */
const SND_KEY={all:'dayrim-vol',mus:'dayrim-volm'};
function setVol(k,v){SND[k]=clamp(+v||0,0,1);store.set(SND_KEY[k],String(Math.round(SND[k]*100)));if(mainBus)mainBus.gain.value=MASTER_VOL*SND.all;if(bgBus)bgBus.gain.value=MUSIC_VOL*SND.mus}
for(const k in SND_KEY){const v=store.get(SND_KEY[k]);if(v!==null&&v!==undefined&&v!==''&&isFinite(+v))SND[k]=clamp(+v/100,0,1)}
if(store.get('dayrim-mute')==='1'){muted=true;$('sound').textContent='Sound off'}
/* ---- the rows ---- */
const setUp=q=>q[0].toUpperCase()+q.slice(1);
function setRows(part){const pc=!coarsePointer(),on=FX3.enabled&&!FX3.failed?gfxMode():'classic',q=qualNow();
  if(part==='quality')return[['Quality',QUAL_D[q]+(q==='auto'&&voxLvlNow()!=='full'?'. Now: '+voxLvlNow():''),qualKeys().map(k=>['qual:'+k,QUAL[k].n,q===k])],...(touchMode?[ppRow()]:[]),...(packHave()&&!(G&&G.relax)&&modesOn()?[packRow()]:[])];
  if(part==='style')return[['Style',FX3.loading?'Loading':FX3.failed?rxBroken()?'The 3D files did not load. Reload the page to get them':'3D is not available on this device right now':'Classic is the fastest, Voxel shows the most',[['gfx:classic','Classic 2D',on==='classic'],['gfx:pixel3d','Pixel 3D',on==='pixel3d'],['gfx:voxel','Voxel',on==='voxel']]],
    ...(pc?[['Extra effects','Voxel only: finer shade, sun shadows and reflections',[['fxq:','Off',!qualFx()],...VXFX_Q.map(k=>['fxq:'+k,setUp(k),qualFx()===k])]]]:[]),
    ...(smHave()?[['New bodies','Falcon EX, Pixie, June, Ivy, Selene and Ember as smooth 3D figures where you choose a character and in matches',[['smooth:1','On',SMOOTH_BODIES.on],['smooth:','Off',!SMOOTH_BODIES.on]]],...(SMOOTH_BODIES.on?[['Berserk animations','Off: the new look is there at once',[['smanim:1','On',SMOOTH_BODIES.anim],['smanim:','Off',!SMOOTH_BODIES.anim]]]]:[])]:[]),
    ['New land','In Voxel: cliffs of layered rock, mixed woods, a new river, mist and far mountains. In the other styles: new ground colours. Off is the land as it was',[['land:1','On',newLand],['land:','Off',!newLand]]],
    ['Real fire','Fire that looks real, in every graphics style. Off is the flames as they were',[['fire:1','On',realFire],['fire:','Off',!realFire]]],
    ['Third person','HD is smooth, with soft shadows. Voxel keeps the block look and runs faster',[['hd:1','HD',tpHd()],['hd:','Voxel',!tpHd()]]]];
  if(part==='sound')return[['Sound',touchMode?'Music, voices and effects':'Music, voices and effects. M does the same while you play',[['sound:1','On',!muted],['sound:','Off',muted]]]];
  if(part==='screen')return[...(canFullscreen?[['Fullscreen','',[['full:1','On',!!fsEl()],['full:','Off',!fsEl()]]]]:[]),...(pc?[['Picture','Widescreen has black above and below on a taller screen',[['shape:1','16:9',wideOn],['shape:','Fill the screen',!wideOn]]]]:[]),
    ['Camera motion','How much the camera moves by itself',CAM_MOTIONS.map(k=>['motion:'+k,setUp(k),camMotion===k])],['Ability shake','The picture shakes with strong abilities',[['shake:1','On',abilShake],['shake:','Off',!abilShake]]],['Speed meter','Shows how many pictures a second the game draws',[['fps:1','On',fpsOn()],['fps:','Off',!fpsOn()]]]];
  return[]}
const setRowHtml=([n,d,o])=>'<div class="mrow rxrow"><div><strong>'+n+'</strong>'+(d?'<span>'+d+'</span>':'')+'</div><div class="rxopt" role="group" aria-label="'+n+'">'+o.map(q=>'<button class="tab" type="button" data-set="'+q[0]+'" aria-pressed="'+!!q[2]+'"'+(q[3]?' disabled':'')+'>'+q[1]+'</button>').join('')+'</div></div>';
const setRange=(k,n,v,a,b,hint)=>'<label class="set-range"><span>'+n+': <b>'+v+'%</b></span><input type="range" data-vol="'+k+'" min="'+a+'" max="'+b+'" step="5" value="'+v+'">'+(hint?'<em>'+hint+'</em>':'')+'</label>';
const setVols=()=>setRange('all','Volume',Math.round(SND.all*100),0,100)+setRange('mus','Music and ambience',Math.round(SND.mus*100),0,100);
const setSens=()=>coarsePointer()&&!touchMode?'':setRange('sens',touchMode?'Look sensitivity, third and first person':'Mouse sensitivity, third person',Math.round(POV_SENS.k*100),POV_SENS.min*100,POV_SENS.max*100,touchMode?'':'[ and ] change it while you play');
/* true when the key was one of these */
async function setPick(v){const i=v.indexOf(':'),k=v.slice(0,i),x=v.slice(i+1);
  if(k==='qual')setQual(x);else if(k==='pack')await packPick(x);else if(k==='phone')await ppUse(PP.sets[ppDevice()]);else if(k==='gfx')await setGfx(x);else if(k==='fxq'){setVoxFx(x?'enhanced':'standard');if(x)setVoxQ(x)}else if(k==='hd')setTpHd(!!x);else if(k==='land')setNewLand(!!x);else if(k==='fire'){setRealFire(!!x);smFire()}
  else if(k==='sound'){audioOn();if(muted===!!x)toggleSound()}else if(k==='full'){if(!!fsEl()!==!!x)toggleFullscreen()}else if(k==='shape')setWide(!!x);else if(k==='fps')store.set('dayrim-fps',x?'1':'');
  else if(k==='motion'){if(CAM_MOTIONS.includes(x)){camMotion=x;store.set('dayrim-cammotion',x)}}else if(k==='smooth')smSwitch(!!x);else if(k==='smanim')smAnim(!!x);else if(k==='shake'){abilShake=!!x;store.set('dayrim-shake',x?'1':'')}else return false;return true}
/* wires the rows and sliders inside a box; draw() draws the page again after a choice */
function setWire(box,draw){const again=v=>{draw();const b=box.querySelector('[data-set="'+v+'"]');if(b)b.focus({preventScroll:true})};
  box.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{const v=b.dataset.set,p=setPick(v);again(v);p.then(()=>{if(v.startsWith('gfx:')&&b.ownerDocument.contains(box))again(v)})});
  box.querySelectorAll('[data-vol]').forEach(r=>{const k=r.dataset.vol;r.oninput=()=>{if(k==='sens')povSens(+r.value/100);else{audioOn();setVol(k,+r.value/100)}r.parentNode.querySelector('b').textContent=Math.round(+r.value)+'%'};if(k==='all')r.onchange=()=>sfx('loot')})}
/* Save, at the bottom of that page (owner 2026-12-26). Every choice is written down the moment it is made, so this one makes sure that the browser really keeps them, says so and goes back to the menu */
function setSave(){const b=$('setsave'),say=b.parentNode.querySelector('span'),v=String(Date.now());for(const k in SND_KEY)store.set(SND_KEY[k],String(Math.round(SND[k]*100)));store.set('dayrim-setok',v);audioOn();if(store.get('dayrim-setok')!==v){say.textContent='This browser does not keep settings. They last until you close the page.';return}
  b.textContent='Saved';b.disabled=true;sfx('buy');setTimeout(()=>{const k=$('mdpanel').querySelector('.mp-back');if(modeOpen==='set'&&k)k.click()},700)}
/* the page on the first menu */
function renderSettings(){const p=$('mdpanel'),top=modeOpen==='set'?p.scrollTop:0;modePanel('<div class="mp-head"><button class="ghost mp-back" type="button">‹ Back</button><h2>Settings</h2></div><div class="set-page"><h3 class="mp-h">Graphics</h3>'+setRows('quality').concat(setRows('style')).map(setRowHtml).join('')+
    '<h3 class="mp-h">Sound</h3>'+setRows('sound').map(setRowHtml).join('')+setVols()+'<h3 class="mp-h">Screen and camera</h3>'+setRows('screen').map(setRowHtml).join('')+setSens()+'</div><div class="set-save"><button class="go" id="setsave" type="button">Save</button><span role="status"></span></div>');modeOpen='set';p.scrollTop=top;$('setsave').onclick=setSave;setWire(p,()=>{if(modeOpen==='set'&&!$('modes').hidden)renderSettings()})}
