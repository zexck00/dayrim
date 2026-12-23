/* ---------- Dayrim on the phone's home screen (owner request 2026-12-23) ----------
   The icon and the app's settings come from tools/build.py (APP_LINKS). Android and desktop Chrome hand over their own install question; the
   iPhone has none, so there the button shows the two steps. Nothing shows when the game already runs as an app, or from a file. */
const HOME_APP={ask:null},appRunning=()=>navigator.standalone===true||['fullscreen','standalone'].some(m=>!!window.matchMedia&&matchMedia('(display-mode:'+m+')').matches&&!fsEl());
const appIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
if(APP_LINKS.manifest&&/^https?:$/.test(location.protocol))for(const [rel,href] of [['manifest',APP_LINKS.manifest],['apple-touch-icon',APP_LINKS.icon],['icon',APP_LINKS.icon]]){const l=document.createElement('link');l.rel=rel;l.href=href;document.head.appendChild(l)}
addEventListener('beforeinstallprompt',ev=>{ev.preventDefault();HOME_APP.ask=ev;homeAppMark()});addEventListener('appinstalled',()=>{HOME_APP.ask=null;homeAppMark()});
/* the button is there when pressing it can do something */
function homeAppMark(){const b=$('mdapp');if(b)b.hidden=!APP_LINKS.manifest||!/^https?:$/.test(location.protocol)||appRunning()||!(HOME_APP.ask||appIOS())}
function homeAppOpen(){if(HOME_APP.ask){const q=HOME_APP.ask;HOME_APP.ask=null;const r=q.prompt();if(r&&r.catch)r.catch(()=>{});if(q.userChoice)q.userChoice.then(homeAppMark,homeAppMark);return}
  const h=$('homeapp');h.innerHTML='<div class="ha-c"><img src="'+APP_LINKS.icon+'" alt=""><h2>Dayrim on your home screen</h2><p>It opens like an app, with the whole screen for the game.</p><ol><li>Press Share <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m-4 4 4-4 4 4M7 11H5v10h14V11h-2"/></svg> in the browser</li><li>Choose Add to Home Screen, then Add</li></ol><button type="button">Close</button></div>';h.hidden=false;const x=h.querySelector('button'),off=()=>{h.hidden=true;$('mdapp').focus({preventScroll:true})};x.onclick=off;h.onclick=ev=>{if(ev.target===h)off()};x.focus({preventScroll:true})}
function initHomeApp(){$('mdapp').onclick=homeAppOpen;homeAppMark()}
