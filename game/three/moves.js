/* How the 20 villains fight and walk (VOXEL_VILLAINS_PLAN Phases 2 and 3). Each one has its own wind-up, hit and follow-through
   with the weapon on its card, and some have their own walk. Drawing only: when a hit lands is decided by the rules, and the
   record says how far along it is (h.act and h.u).
   A pose: R and L point an arm [turn, up, roll] (turn 0 is straight ahead and + is to the left arm's side, up 0 is level and 1.57 is
   over the head), W points the weapon the same way (left out: it runs along its arm), two puts the left hand on the shaft that far
   from the right hand, tw turns the body, ln leans it forward, dz lifts it, fx steps it forward, rx and lx push an arm out,
   hy bows the head and sp sets the feet apart. */
import {Quaternion,Vector3} from '../vendor/three.module.js';
const HP=Math.PI/2,Y=new Vector3(0,1,0),Z=new Vector3(0,0,1),QT=new Quaternion();
/* an arm (or a weapon that runs down it) pointing one way */
export const pointTo=(q,yaw,up,roll)=>q.setFromAxisAngle(Z,yaw).multiply(QT.setFromAxisAngle(Y,-(HP+up))).multiply(QT.setFromAxisAngle(Z,roll));
const KEY=['tw','ln','dz','fx','rx','lx','hy','sp','kl','kr','ol','or','rl','hz','ht','up'];
/* where each number of a pose is in its row: R0 to R2 (turn, up, roll), L0 to L2, W0 to W2, then the keys. hz, ht and up are for idle.js */
export const KEY_AT={};['R','L','W'].forEach((a,i)=>{for(let k=0;k<3;k++)KEY_AT[a+k]=i*3+k});KEY.forEach((k,i)=>{KEY_AT[k]=9+i});
/* a pose as a row of numbers, so two of them can be mixed: R, L, W, then KEY */
export const row=p=>[...(p.R||[-.2,-1.2,0]),...(p.L||[.2,-1.2,0]),...(p.W||p.R||[0,0,0]),...KEY.map(k=>p[k]||0)].map(v=>v||0);
const move=(gait,wind,hit,end,o={})=>({gait,wind:row(wind),hit:row(hit),end:row(end),cast:row(o.cast||{R:[-.45,1.05,0],L:[.45,1.05,0],ln:-.1,dz:1}),hold:o.hold?row(o.hold):null,
  two:[wind.two,hit.two,end.two],twoCast:(o.cast||{}).two,twoHold:o.hold?o.hold.two:wind.two,aim:!!(wind.W||hit.W),spin:o.spin||0,flip:o.flip||0,roll:o.roll||0,hop:o.hop||0,swap:!!o.swap,throws:!!o.throws});
const STAFF={R:[-.2,1.15,0],W:[0,HP,0],L:[.55,1.05,0],ln:-.1,dz:1};
export const MOVES={
  // the staff rises and its skull is pointed at you, the current leaving it, while the open hand pushes (a cast, not a thrust: owner, 2026-12-16)
  Necromancer:move('glide',{R:[-.55,.6,0],W:[-.1,1.95,0],L:[.75,.2,0],ln:-.1},{R:[.05,.55,0],W:[0,.95,0],L:[.5,.45,0],lx:1,ln:-.02},{R:[.05,-.05,0],W:[0,.95,0],L:[.35,.1,0],ln:.08},{cast:STAFF}),
  // a level sweep with the whole scythe, from behind his right side to his left
  'Blood Reaper':move('prowl',{R:[-1.05,-.1,0],W:[-1.3,.1,-HP],two:-9,tw:-.4,ln:.04,dz:-1.4,sp:.3},{R:[-.05,-.2,0],W:[.25,-.04,-HP],two:-9,tw:.35,ln:.14,fx:4,dz:-1.4,sp:.35},{R:[.75,-.2,0],W:[1.6,.04,-HP],two:-9,tw:.75,ln:.1,fx:3,dz:-1,sp:.3}),
  // an overarm throw; the flask leaves the hand
  'Toxin Alchemist':move('walk',{R:[-1.15,1.05,0],L:[.35,.25,0],tw:-.25,ln:-.12},{R:[.1,.35,0],L:[.8,-.7,0],tw:.3,ln:.2,fx:2},{R:[.35,-.75,0],L:[.9,-.9,0],tw:.35,ln:.2},{throws:1}),
  // the lantern is swung out at arm's length and the souls leave it
  'Soul Stealer':move('prowl',{R:[-.5,-.75,0],L:[.5,.15,0],tw:-.3,ln:-.08},{R:[0,.5,0],L:[.4,.35,0],rx:3,tw:.2,ln:.14,fx:2},{R:[0,.3,0],L:[.55,.1,0],rx:1,ln:.06}),
  // a slash from his right shoulder down across you
  'Shadow Monarch':move('stride',{R:[-1.1,.75,0],W:[-1.35,1.1,.8],L:[.7,-.35,0],tw:-.3,ln:-.1,sp:.2},{R:[.1,.05,0],W:[.45,-.12,.8],L:[1,-.6,0],tw:.4,ln:.18,fx:5,sp:.35},{R:[.85,-.55,0],W:[1.45,-.35,.8],L:[1.1,-.8,0],tw:.6,ln:.14,fx:4,sp:.3}),
  // both hands lift the strings, then jerk them down and the puppets leap at you
  Puppeteer:move('walk',{R:[-.55,.95,0],L:[.55,.95,0],ln:-.14},{R:[-.1,-.15,0],L:[.1,-.15,0],rx:2,lx:2,ln:.22,fx:2},{R:[-.45,-.1,0],L:[.45,-.1,0],ln:.1}),
  // her arms open, the black holes gather in front of her and her hands close on them
  'Void Empress':move('stately',{R:[-1.25,.5,0],L:[1.25,.5,0],ln:-.14,dz:1},{R:[-.06,.2,0],L:[.06,.2,0],ln:.14,fx:1},{R:[-.45,.1,0],L:[.45,.1,0],ln:.04}),
  // a jab with the syringe in his left hand; he heals with the flask held high
  'Plague Doctor':move('walk',{R:[-.35,-.5,0],L:[1.1,-.05,0],lx:-3,tw:.55,ln:-.04,sp:-.2},{R:[-.6,-.6,0],L:[-.12,-.02,0],lx:6,tw:-.35,ln:.22,fx:5,sp:-.35},{R:[-.5,-.7,0],L:[-.05,-.25,0],lx:3,tw:-.2,ln:.12,fx:3,sp:-.2},{cast:{R:[-.1,1.15,0],L:[.6,.5,0],ln:-.1}}),
  // he crouches behind the blaster with both hands on it, and it kicks up and throws him back when it fires
  'Mad Scientist':move('walk',{R:[-.3,-.3,0],W:[.14,.02,0],two:11,rx:3,tw:-.14,ln:.2,dz:-2,sp:.4},{R:[-.35,.12,0],W:[.1,.62,0],two:11,rx:-4,ln:-.28,fx:-4,sp:.5},{R:[-.2,-.35,0],W:[.06,.2,0],two:11,rx:-1,ln:-.06,fx:-2,sp:.35}),
  // the burning sword goes up in both hands and comes straight down
  'Demon Knight':move('stomp',{R:[-.75,.95,HP],W:[-1.1,1.3,HP],two:-4,tw:-.15,ln:-.14,dz:1,sp:.2},{R:[0,-.05,HP],W:[0,-.18,HP],two:-4,ln:.32,fx:5,dz:-2,sp:.4},{R:[0,-.4,HP],W:[.05,-.36,HP],two:-4,ln:.3,fx:5,dz:-2,sp:.4}),
  // the stones rise over the raised hands and are pushed at you
  'Gravity Weaver':move('hover',{R:[-.6,1.1,0],L:[.6,1.1,0],ln:-.12,dz:3},{R:[-.08,.1,0],L:[.08,.1,0],rx:2,lx:2,ln:.2,fx:2},{R:[-.4,-.05,0],L:[.4,-.05,0],ln:.08}),
  // a straight punch from the shoulder, right and left in turn
  'Mecha Tyrant':move('stomp',{R:[-.6,-.1,0],L:[.35,.1,0],rx:-7,tw:-.5,ln:-.02,sp:.25},{R:[.2,.02,0],L:[1,-.5,0],rx:9,tw:.45,ln:.22,fx:7,sp:.45},{R:[.15,-.15,0],L:[.8,-.5,0],rx:5,tw:.3,ln:.16,fx:5,sp:.35},{swap:1}),
  // the hourglass is held out, turns over, and time is let go
  'Chrono Thief':move('prowl',{R:[-.1,.35,0],L:[.9,-.5,0],ln:-.06,tw:-.15},{R:[.02,.15,0],L:[.1,.3,0],rx:3,lx:2,ln:.14,fx:3,tw:.1},{R:[0,0,0],L:[.5,-.1,0],rx:1,ln:.06}),
  // all four arms up, then down at you, and the swarm goes
  'Swarm Queen':move('fly',{R:[-.9,1,0],L:[.9,1,0],ln:-.16,dz:2},{R:[-.1,.02,0],L:[.1,.02,0],ln:.28,fx:3},{R:[-.5,-.2,0],L:[.5,-.2,0],ln:.12}),
  // the crystal staff swings up and points, and the current follows it
  'Ice Archmage':move('glide',{R:[-.6,.65,0],W:[-.15,1.95,0],L:[.7,.35,0],ln:-.12},{R:[.06,.55,0],W:[0,.9,0],L:[.45,.4,0],lx:1,ln:-.02},{R:[.05,0,0],W:[0,.85,0],L:[.4,.1,0],ln:.08},{cast:STAFF}),
  // the trident is drawn back level in both hands and driven forward
  'Deep Siren':move('swim',{R:[-1.1,-.85,0],W:[.45,.03,0],two:15,rx:-6,tw:-.45,ln:-.06},{R:[-.12,-.35,0],W:[-.25,-.02,0],two:9,rx:8,tw:.25,ln:.18,fx:7},{R:[-.2,-.5,0],W:[-.1,-.04,0],two:10,rx:4,tw:.1,ln:.12,fx:5}),
  // the burning staff comes down in front of him; he heals with it held upright over his head
  'Ash Shaman':move('walk',{R:[-.35,1.2,0],W:[-.15,2,0],two:-9,ln:-.14},{R:[0,.02,0],W:[0,.04,0],two:-9,ln:.26,fx:4,sp:.3},{R:[0,-.25,0],W:[0,-.12,0],two:-9,ln:.22,fx:4,sp:.3},{cast:STAFF}),
  // the hammer goes up beside his head, where you can see it, and lands in front of him
  'Soul Forger':move('stomp',{R:[-.8,.75,HP],W:[-1.25,1.2,HP],two:-11,tw:-.25,ln:-.1,dz:1,sp:.25},{R:[0,-.3,HP],W:[0,-.48,HP],two:-11,ln:.36,fx:5,dz:-3,sp:.45},{R:[0,-.3,HP],W:[0,-.4,HP],two:-11,ln:.32,fx:5,dz:-3,sp:.45}),
  // a crouch with the knife behind him, then one quick turn on his toes
  'Mirror Jester':move('skip',{R:[-1.5,.05,0],L:[1.1,.5,0],tw:-.6,ln:.1,dz:-3,sp:.35},{R:[-.35,.02,0],L:[1.3,.3,0],rx:3,ln:.12,fx:5},{R:[.5,-.1,0],L:[1.3,.4,0],tw:.3,ln:.06,fx:4},{spin:1}),
  // the hologram cross is drawn in and thrown forward; he heals with both arms open and the screens wide
  'Cyber Priest':move('glide',{R:[-.35,.75,0],L:[.6,.3,0],ln:-.1},{R:[.02,.1,0],L:[.35,.25,0],rx:4,ln:.18,fx:3},{R:[-.05,-.05,0],L:[.5,0,0],rx:1,ln:.08},{cast:{R:[-.95,.5,0],L:[.95,.5,0],ln:-.12,dz:1}})
};
/* The 20 heroes (Phase 5.1, owner request 2026-12-07): the same kind of moves, read from their cards and the weapon each one
   starts with. hold is the held (charged) attack, cast the ability. The weapon arm is R, as in the game's own drawing. */
/* The Detective's Wolf Form: the right claw rises high behind and rakes down across you, the left follows; a held charge is a low
   crouch with both claws out, ready to pounce; the Howl throws the head back with the arms spread */
export const FORM_MOVES={
  'Wolf Form':move('prowl',{R:[-.9,1.1,0],L:[.5,-.2,0],tw:-.45,ln:-.08,sp:.3},{R:[.35,-.5,0],L:[.6,-.6,0],tw:.5,ln:.28,fx:7,sp:.4},{R:[.5,-.8,0],L:[.7,-.8,0],tw:.35,ln:.2,fx:5,sp:.35},{hold:{R:[-.35,-.2,0],L:[.35,-.2,0],ln:.38,dz:-4,sp:.5},cast:{R:[-.7,.9,0],L:[.7,.9,0],ln:-.32,hy:-.6,dz:1}})
};
/* the watcher's bow in a hand that is not June's (bow.js; the women move as she does): straight arms, so the bow is pushed out in front of the middle and the
   other hand, which bow.js lays on the string, pulls it to the chest */
export const WATCH_BOW=move('walk',{R:[.24,.04,0],L:[-.9,0,0],rx:4,tw:.12,ln:-.02,sp:.22},{R:[.24,.1,0],L:[-.25,-.3,0],rx:4,tw:.2,ln:-.07,sp:.22},{R:[.1,-.25,0],L:[.15,-.6,0],rx:1,tw:.1,sp:.16},{hold:{R:[.24,.04,0],L:[-.9,0,0],rx:4,tw:.12,ln:-.04,dz:-1,sp:.28}});
export const HERO_MOVES={
  // the pistol comes up level and kicks; the badge stays in the other hand. Held: both hands steady the aim
  Detective:move('stride',{R:[0,.06,0],L:[.55,-.5,0],tw:-.22,ln:-.02},{R:[0,.62,0],L:[.55,-.62,0],tw:-.3,ln:-.14,fx:-2},{R:[0,.14,0],L:[.5,-.6,0],tw:-.16},{hold:{R:[-.02,.05,0],L:[-.3,.02,0],lx:4,tw:-.1,ln:.08,sp:.25},cast:{R:[-.3,-.6,0],L:[.25,.85,0],ln:-.1,hy:-.1}}),
  // a wide sweep of the grappling hook, low and fast
  Vigilante:move('prowl',{R:[-1.2,.45,0],L:[.6,-.2,0],tw:-.45,ln:.06,dz:-1.4,sp:.3},{R:[.55,-.02,0],L:[.9,-.4,0],tw:.45,ln:.18,fx:4,dz:-1.4,sp:.35},{R:[1,-.3,0],L:[.9,-.6,0],tw:.5,ln:.12,fx:3,dz:-1},{hold:{R:[-.4,1.25,0],L:[.5,.1,0],tw:-.2,ln:-.04,dz:-1},cast:{R:[-.2,1.35,0],L:[.6,.2,0],ln:-.08}}),
  // the gold sword comes down from over the helm while the shield stays up in front
  Guardian:move('stomp',{R:[-.75,1.15,0],W:[-1,1.75,0],L:[.3,.12,0],tw:-.3,ln:-.1,dz:1,sp:.2},{R:[.12,-.05,0],W:[.4,-.2,0],L:[.3,.1,0],tw:.3,ln:.22,fx:5,dz:-1,sp:.4},{R:[.6,-.4,0],W:[.95,-.45,0],L:[.3,.08,0],tw:.35,ln:.16,fx:4,sp:.35},{hold:{R:[-1.25,.25,0],W:[-1.6,.35,0],L:[.15,.2,0],tw:-.35,ln:.06,dz:-1.5,sp:.4},cast:{R:[-.35,1.25,0],W:[-.2,1.9,0],L:[.15,.95,0],ln:-.12,dz:1}}),
  // the bow is raised in front and the string is drawn to the cheek, side on
  Ranger:move('light',{R:[.05,.08,0],L:[-.25,.1,0],lx:-2,tw:.55,ln:-.02,sp:.25},{R:[.05,.32,0],L:[-.8,-.12,0],lx:-6,tw:.62,ln:-.08,sp:.25},{R:[.1,0,0],L:[-.3,-.35,0],tw:.35,sp:.2},{hold:{R:[.04,.1,0],L:[-.35,.12,0],lx:-7,tw:.6,ln:-.04,dz:-1,sp:.3},cast:{R:[-.45,-.75,0],L:[.45,-.75,0],ln:.2,dz:-3,hy:.3,sp:.3}}),
  // the ray gun is raised and fires; the metal arm braces
  Inventor:move('walk',{R:[0,.1,0],L:[.45,-.25,0],tw:-.25,ln:-.02},{R:[0,.66,0],L:[.5,-.4,0],tw:-.3,ln:-.14,fx:-2},{R:[0,.18,0],L:[.45,-.45,0],tw:-.18},{hold:{R:[-.02,.08,0],L:[-.25,.05,0],lx:4,tw:-.12,ln:.06,sp:.25},cast:{R:[-.25,.3,0],L:[.4,.55,0],ln:.08,fx:2}}),
  // the axe goes up in both hands and chops down
  Firefighter:move('stomp',{R:[-.6,1.15,HP],W:[-.95,1.6,HP],two:-6,tw:-.2,ln:-.12,dz:1,sp:.2},{R:[0,-.08,HP],W:[0,-.25,HP],two:-6,ln:.3,fx:5,dz:-2,sp:.4},{R:[0,-.4,HP],W:[.05,-.4,HP],two:-6,ln:.28,fx:5,dz:-2,sp:.4},{hold:{R:[-1,.9,HP],W:[-1.5,1.05,HP],two:-6,tw:-.4,ln:-.05,sp:.35},cast:{R:[-.3,.4,HP],W:[-.1,1.4,HP],two:-6,ln:-.08}}),
  // the shotgun at the hip in both hands; it kicks up
  Gunslinger:move('stride',{R:[-.3,-.12,0],W:[.02,.02,0],two:9,rx:2,tw:-.3,ln:.06,sp:.3},{R:[-.32,.12,0],W:[.02,.5,0],two:9,rx:-3,tw:-.3,ln:-.16,fx:-3,sp:.35},{R:[-.3,-.08,0],W:[.02,.15,0],two:9,tw:-.25,sp:.3},{hold:{R:[-.2,.02,0],W:[0,.06,0],two:9,rx:4,tw:-.2,ln:.1,dz:-1,sp:.35},cast:{R:[-.35,.2,0],L:[.35,.2,0],ln:.06}}),
  // a full swing of the bat from over his right shoulder
  Prodigy:move('stride',{R:[-1.3,.55,0],W:[-1.75,.95,-HP],two:-4,tw:-.6,dz:-1,sp:.35},{R:[-.1,.05,0],W:[.4,0,-HP],two:-4,tw:.5,ln:.12,fx:3,sp:.4},{R:[.95,.3,0],W:[1.45,.55,-HP],two:-4,tw:.85,ln:.06,sp:.35},{hold:{R:[-1.4,.7,0],W:[-1.9,1.1,-HP],two:-4,tw:-.75,dz:-2,sp:.45},cast:{R:[-.4,1.3,0],W:[-.2,1.95,0],two:-4,ln:-.12}}),
  // the open book is pushed forward and the spell leaves it
  Sage:move('upright',{R:[-.15,.25,0],L:[.5,.3,0],ln:-.06},{R:[-.02,.12,0],L:[.2,.2,0],rx:4,lx:2,ln:.14,fx:2},{R:[-.08,.05,0],L:[.4,-.1,0],rx:1,ln:.06},{hold:{R:[-.08,.3,0],L:[.2,.35,0],rx:2,lx:2,ln:-.04},cast:{R:[-.3,1.05,0],L:[.6,1.2,0],ln:-.14,dz:1}}),
  // a boxer's straight punches, right and left in turn, with the wind round the fist
  Patriot:move('stride',{R:[-.5,-.05,0],L:[.35,.15,0],rx:-6,tw:-.5,sp:.3},{R:[.15,.05,0],L:[.9,-.3,0],rx:9,tw:.45,ln:.22,fx:6,sp:.45},{R:[.1,-.1,0],L:[.8,-.4,0],rx:5,tw:.3,ln:.16,fx:4,sp:.35},{swap:1,hold:{R:[-.6,-.1,0],L:[.3,.2,0],rx:-7,tw:-.6,dz:-1.5,sp:.4},cast:{R:[-.2,1.4,0],L:[.2,1.4,0],ln:-.18,dz:3}}),
  // both glowing hands are pushed out from the sleeves
  Phantom:move('drift',{R:[-.45,.8,0],L:[.45,.6,0],ln:-.1,dz:1},{R:[-.05,.2,0],L:[.1,.15,0],rx:3,lx:3,ln:.22,fx:4},{R:[-.3,0,0],L:[.35,0,0],ln:.08},{hold:{R:[-.1,.3,0],L:[.1,.3,0],rx:2,lx:2,ln:.06},cast:{R:[-.6,-.6,0],L:[.6,-.6,0],ln:.35,fx:3}}),
  // a ball of fire is thrown overarm from the burning hand
  Pyromancer:move('walk',{R:[-1.05,.95,0],L:[.6,.3,0],tw:-.3,ln:-.1},{R:[.1,.2,0],L:[.7,-.3,0],tw:.3,ln:.2,fx:3},{R:[.25,-.2,0],L:[.7,-.4,0],tw:.3,ln:.14},{hold:{R:[-.12,.25,0],L:[.12,.25,0],rx:2,lx:2,ln:.05},cast:{R:[-.5,1.35,0],L:[.5,1.35,0],ln:-.16,dz:1}}),
  // the pocket watch is held out and its time let go
  Chronomancer:move('walk',{R:[-.2,.6,0],L:[.5,.3,0],ln:-.06},{R:[0,.2,0],L:[.45,.15,0],rx:4,ln:.15,fx:2},{R:[0,.05,0],L:[.5,-.1,0],rx:1,ln:.06},{hold:{R:[-.05,.45,0],L:[.35,.45,0],ln:-.04},cast:{R:[-.1,1.3,0],L:[.75,.6,0],ln:-.12,dz:1}}),
  // the spear is drawn back in both hands and driven forward
  Beastmaster:move('prowl',{R:[-1.1,-.8,0],W:[.45,.04,0],two:14,rx:-6,tw:-.45,ln:-.04},{R:[-.12,-.35,0],W:[-.2,-.02,0],two:9,rx:8,tw:.25,ln:.2,fx:7},{R:[-.2,-.5,0],W:[-.1,-.04,0],two:10,rx:4,tw:.1,ln:.12,fx:5},{hold:{R:[-1.2,-.7,0],W:[.4,.08,0],two:14,rx:-8,tw:-.55,dz:-2.4,sp:.4},cast:{R:[-.3,-.5,0],W:[0,.3,0],two:12,ln:.32,dz:-4,sp:.4}}),
  // the black hole in the open hand is thrown, then pulled back
  Voidwalker:move('drift',{R:[-.35,.75,0],L:[.5,.2,0],ln:-.1,dz:1},{R:[-.02,.2,0],L:[.55,0,0],rx:4,ln:.2,fx:3},{R:[-.2,0,0],L:[.5,-.2,0],rx:1,ln:.08},{hold:{R:[-.1,.55,0],L:[.25,.4,0],ln:-.06,dz:1},cast:{R:[-.6,1.2,0],L:[.6,1.2,0],ln:-.16,dz:2}}),
  // the censer is swung out on its chain; the bible stays up
  Exorcist:move('walk',{R:[-.65,-.35,0],L:[.35,.25,0],tw:-.3},{R:[.1,.4,0],L:[.35,.25,0],tw:.25,ln:.12,fx:2},{R:[.2,.15,0],L:[.35,.15,0],tw:.2,ln:.06},{hold:{R:[-.15,.7,0],L:[.35,.3,0],ln:-.04},cast:{R:[-.4,.4,0],L:[.15,1.2,0],ln:-.12,dz:1}}),
  // stones rise over the raised hands and are pushed at you
  'Gravity Mage':move('drift',{R:[-.6,1.05,0],L:[.6,1.05,0],ln:-.12,dz:2},{R:[-.08,.12,0],L:[.08,.12,0],rx:3,lx:3,ln:.2,fx:2},{R:[-.4,-.05,0],L:[.4,-.05,0],ln:.08},{hold:{R:[-.5,.6,0],L:[.5,.6,0],ln:-.06,dz:2},cast:{R:[-.3,1.4,0],L:[.3,1.4,0],ln:-.2,dz:3}}),
  // both burning green hands are thrust forward
  Druid:move('walk',{R:[-.7,.5,0],L:[.7,.5,0],ln:-.08},{R:[-.1,.12,0],L:[.1,.12,0],rx:3,lx:3,ln:.18,fx:2},{R:[-.35,-.05,0],L:[.35,-.05,0],ln:.08},{hold:{R:[-.25,.35,0],L:[.25,.35,0],ln:-.02},cast:{R:[-.55,-.35,0],L:[.55,-.35,0],ln:.25,dz:-2,hy:.2}}),
  // heavy straight punches, right and left in turn
  Cyborg:move('stomp',{R:[-.6,-.1,0],L:[.35,.1,0],rx:-7,tw:-.5,ln:-.02,sp:.25},{R:[.2,.02,0],L:[1,-.5,0],rx:9,tw:.45,ln:.22,fx:7,sp:.45},{R:[.15,-.15,0],L:[.8,-.5,0],rx:5,tw:.3,ln:.16,fx:5,sp:.35},{swap:1,hold:{R:[-.7,-.05,0],L:[.4,.5,0],rx:-8,tw:-.6,dz:-2,sp:.4},cast:{R:[-.9,.6,0],L:[.9,.6,0],ln:-.1,dz:1,sp:.3}}),
  // a card is flicked from the fan with a turn of the wrist
  Illusionist:move('stride',{R:[-1.1,.5,0],L:[.5,.4,0],tw:-.35},{R:[.2,.15,0],L:[.5,.3,0],tw:.3,ln:.12,fx:2},{R:[.3,0,0],L:[.5,.1,0],tw:.25,ln:.06},{hold:{R:[-.2,.5,0],L:[.4,.5,0],ln:-.04},cast:{R:[-1.1,.6,0],L:[1.1,.6,0],ln:-.1,dz:1}})
};
/* ---- Third person: the second and third click (owner request 2026-12-12) ----
   The first click is the character's own move above. The second brings in another limb (a kick, the other hand, a shoulder), the
   third is the strong one: a leap, a full turn or a flip. COMBO_MOVES are the moves, COMBOS says which two each character
   uses (no two characters have the same pair), COMBO_KIND does it for somebody holding a weapon that is not their own.
   More than in the poses above: kl and kr lift the left and right leg forward (from straight down, in the world, so a body that
   leans back still stands on its other leg), ol and or swing them out to the side, rl leans the body to its right.
   hop: how high it jumps, spin: full turns about itself, flip: front flips, roll: cartwheels; all done when the blow lands. */
const cm=(wind,hit,end,o)=>move('walk',wind,hit,end,o);
export const COMBO_MOVES={
  // --- another limb ---
  boot:cm({R:[-.55,-.5,0],L:[.45,.3,0],tw:-.2,ln:.1,dz:-1,kr:-.5},{R:[-.95,-.7,0],L:[.55,.15,0],tw:.3,ln:-.42,fx:7,kr:1.62},{R:[-.8,-.7,0],L:[.5,-.2,0],tw:.15,ln:-.12,fx:5,kr:.75}),
  side:cm({R:[-.3,.1,0],L:[.5,-.2,0],tw:.5,dz:-1,kr:.7,or:.35},{R:[-.5,-.5,0],L:[.5,.2,0],tw:1.4,ln:-.42,ol:.42,or:1.2,dz:1,fx:8},{R:[-.5,-.6,0],L:[.5,-.2,0],tw:1,ln:-.2,ol:.15,or:.8,fx:6}),
  round:cm({R:[-.4,.3,0],L:[.9,-.3,0],tw:.55,kl:-.3,ol:.5,ln:.05},{R:[-.8,-.2,0],L:[1.2,-.5,0],tw:-.75,kl:1.15,ol:.95,rl:.4,ln:-.2,dz:1,fx:6},{R:[-.6,-.4,0],L:[1,-.6,0],tw:-1.35,kl:.8,ol:.8,rl:.25,ln:-.08,fx:5}),
  sweep:cm({R:[-.9,-.4,0],L:[.5,-.9,0],tw:.3,ln:.3,dz:-4,kl:-.7,ol:.3,kr:.5,or:.8},{R:[-1.1,-.2,0],L:[.6,-1,0],tw:.9,ln:.34,dz:-5,kl:-.8,ol:.4,kr:.8,or:1.2,fx:3},{R:[-.9,-.4,0],L:[.6,-.9,0],tw:.5,ln:.28,dz:-4,kl:-.7,ol:.3,kr:.5,or:.8},{spin:1}),
  stamp:cm({R:[-.9,.35,0],L:[.9,.35,0],ln:-.2,dz:3,kr:1.45},{R:[-1,-.7,0],L:[1,-.7,0],ln:.3,dz:-2,kr:.5,kl:-.3,fx:4},{R:[-1,-.8,0],L:[1,-.8,0],ln:.24,dz:-1.5,kr:.42,kl:-.25,fx:3}),
  jab:cm({R:[-.45,.25,0],L:[.5,-.1,0],lx:-6,tw:.5,sp:-.2},{R:[-1,-.5,0],L:[-.12,.04,0],lx:9,tw:-.45,ln:.22,fx:6,sp:-.4},{R:[-.9,-.5,0],L:[-.05,-.15,0],lx:4,tw:-.3,ln:.14,fx:4,sp:-.3}),
  back:cm({R:[-.6,-.4,0],L:[-1.1,.15,0],tw:-.6,ln:.05},{R:[-.9,-.6,0],L:[.15,.12,0],lx:4,tw:.25,ln:.12,fx:5,sp:-.3},{R:[-.8,-.6,0],L:[1.15,0,0],tw:.6,ln:.06,fx:4,sp:-.25}),
  ram:cm({R:[-.8,-.8,0],L:[.3,-.9,0],tw:.35,ln:.2,dz:-2,fx:-4,sp:-.3},{R:[-1.3,-.8,0],L:[-.4,-.8,0],tw:-1,ln:.48,fx:13,dz:-1.4,sp:-.6},{R:[-1.1,-.9,0],L:[-.2,-.9,0],tw:-.7,ln:.28,fx:10,sp:-.4}),
  butt:cm({R:[-.9,-.7,0],L:[.9,-.7,0],ln:-.36,hy:-.35,fx:-2},{R:[-1.4,-.9,0],L:[1.4,-.9,0],ln:.6,hy:.3,fx:8,sp:.45,dz:-1},{R:[-1.1,-.9,0],L:[1.1,-.9,0],ln:.3,hy:.1,fx:6,sp:.35}),
  bash:cm({R:[-1.1,-.3,0],L:[.55,-.05,0],lx:-5,tw:.35,ln:-.05},{R:[-1.3,-.6,0],L:[.1,.08,0],lx:9,tw:-.45,ln:.32,fx:11,sp:-.5},{R:[-1.1,-.6,0],L:[.15,0,0],lx:5,tw:-.3,ln:.2,fx:8,sp:-.4}),
  vault:cm({R:[0,-.2,0],W:[0,1.35,0],two:-9,ln:.12},{R:[-.1,.15,0],W:[0,1.5,0],two:-9,ln:-.8,dz:9,fx:7,kl:1.6,kr:1.45},{R:[-.1,0,0],W:[0,1.3,0],two:-9,ln:-.25,dz:3,fx:8,kl:.7,kr:.5}),
  cart:cm({R:[-.4,1.3,0],L:[.4,1.3,0],tw:.5,rl:.2,ol:.4,or:.4},{R:[-.7,1.2,0],L:[.7,1.2,0],ol:.75,or:.75,fx:8},{R:[-.8,.4,0],L:[.8,.4,0],ol:.3,or:.3,dz:-2,fx:7},{roll:1,hop:9}),
  palm:cm({R:[-.7,-.5,0],L:[.6,.5,0],lx:-4,tw:.35,ln:-.06},{R:[-.9,-.7,0],L:[-.02,.2,0],lx:8,tw:-.35,ln:.2,fx:7,sp:-.45},{R:[-.8,-.7,0],L:[.1,.05,0],lx:4,tw:-.2,ln:.1,fx:5,sp:-.3}),
  haft:cm({R:[-.9,-.2,0],W:[1.2,.4,0],two:-8,tw:-.35},{R:[-.15,.05,0],W:[2.9,-.05,0],two:-8,tw:.35,ln:.2,fx:7,sp:.4},{R:[-.2,-.1,0],W:[2.7,.1,0],two:-8,tw:.2,ln:.12,fx:5,sp:.3}),
  knee:cm({R:[-.2,.7,0],L:[.2,.7,0],ln:-.05,dz:-1,kl:-.4},{R:[-.3,-.5,0],L:[.3,-.5,0],ln:.16,dz:6,kl:1.25,kr:-.35,fx:8},{R:[-.4,-.6,0],L:[.4,-.6,0],ln:.05,dz:2,kl:.6,fx:7},{hop:5}),
  clawL:cm({L:[.95,1.05,0],R:[-.5,-.2,0],tw:.45,ln:-.06,sp:-.3},{L:[-.3,-.45,0],R:[-.6,-.6,0],tw:-.5,ln:.28,fx:7,sp:-.4},{L:[-.5,-.8,0],R:[-.7,-.8,0],tw:-.35,ln:.2,fx:5,sp:-.35}),
  // --- the strong one ---
  whirl:cm({R:[-1,-.05,0],W:[-1.3,.05,-HP],two:-6,tw:-.5,dz:-1,sp:.35},{R:[-.05,.05,0],W:[.25,0,-HP],two:-6,tw:.4,ln:.14,fx:7,sp:.45},{R:[.7,0,0],W:[1.4,.1,-HP],two:-6,tw:.75,ln:.08,fx:5,sp:.3},{spin:1,hop:4}),
  reap:cm({R:[-1.1,-.3,0],W:[-1.4,-.2,-HP],two:-9,tw:-.5,ln:.2,dz:-3,sp:.45},{R:[0,-.3,0],W:[.2,-.12,-HP],two:-9,tw:.4,ln:.26,dz:-3,fx:7,sp:.5},{R:[.8,-.1,0],W:[1.6,.3,-HP],two:-9,tw:.8,ln:.1,fx:5,sp:.35},{spin:2}),
  lash:cm({R:[-1.2,.5,0],L:[.8,.2,0],tw:-.5,sp:.3},{R:[.1,.1,0],L:[1.1,-.3,0],rx:5,tw:.4,ln:.18,fx:6,sp:.45},{R:[.9,-.1,0],L:[1.1,-.5,0],tw:.7,ln:.1,fx:4,sp:.3},{spin:1,hop:6}),
  smash:cm({R:[-.35,1.35,HP],W:[-.3,2.1,HP],two:-5,ln:-.28,kl:.9,kr:.35},{R:[0,-.3,HP],W:[0,-.5,HP],two:-5,ln:.45,fx:9,dz:-3,sp:.55},{R:[0,-.38,HP],W:[0,-.45,HP],two:-5,ln:.4,fx:9,dz:-3,sp:.5},{hop:20}),
  leap:cm({R:[-.5,1.4,0],W:[-.6,2,0],L:[.5,.5,0],ln:-.2,kl:1,kr:.2},{R:[.1,-.35,0],W:[.15,-.5,0],L:[.9,-.6,0],ln:.42,fx:9,dz:-3,sp:.55},{R:[.2,-.5,0],W:[.3,-.55,0],L:[.9,-.8,0],ln:.34,fx:9,dz:-3,sp:.5},{hop:18}),
  flip:cm({R:[-.35,1.2,HP],W:[-.3,1.9,HP],two:-5,ln:-.1,kl:1.2,kr:1.1},{R:[0,-.3,HP],W:[0,-.5,HP],two:-5,ln:.48,fx:10,dz:-3.5,sp:.6},{R:[0,-.4,HP],W:[0,-.45,HP],two:-5,ln:.42,fx:10,dz:-3.5,sp:.55},{flip:1,hop:26}),
  rise:cm({R:[-1,-.95,0],W:[-1.5,-.5,.8],L:[.6,-.4,0],tw:-.6,ln:.3,dz:-3,sp:.45},{R:[0,.5,0],W:[.2,.8,.8],L:[1,-.5,0],tw:.3,ln:-.1,fx:7,dz:5,kr:-.35},{R:[.5,1.2,0],W:[.8,1.7,.8],L:[1.1,-.7,0],tw:.6,ln:-.2,fx:6,dz:8,kl:.4,kr:-.4},{hop:8}),
  upper:cm({R:[-.5,-1.15,0],L:[.4,.2,0],tw:-.55,ln:.3,dz:-4,sp:.45},{R:[.1,.75,0],L:[.8,-.6,0],rx:4,tw:.5,ln:-.12,fx:7,dz:7,kr:-.4,kl:.5},{R:[.15,1.35,0],L:[.9,-.8,0],rx:3,tw:.6,ln:-.28,fx:6,dz:10,kl:.8,kr:-.3},{hop:8}),
  heel:cm({R:[-.5,.2,0],L:[.5,-.2,0],tw:.5,kr:.5,or:.5},{R:[-.5,-.4,0],L:[.6,.4,0],tw:1.4,rl:-.45,or:1.12,kl:-.2,dz:5,fx:8},{R:[-.5,-.5,0],L:[.6,0,0],tw:1,rl:-.2,or:.5,dz:1,fx:7},{spin:1,hop:13}),
  axe:cm({R:[-.7,-.3,0],L:[.7,-.3,0],ln:-.34,kl:2.45,dz:2},{R:[-.9,-.6,0],L:[.9,-.6,0],ln:.22,kl:.75,fx:9,kr:-.4},{R:[-.9,-.7,0],L:[.9,-.7,0],ln:.16,kl:.4,kr:-.3,fx:8,dz:-1},{hop:9}),
  drop:cm({R:[-.5,-.4,0],L:[.5,-.4,0],ln:.2,dz:-2,sp:.4},{R:[-1.2,-.2,0],L:[1.2,-.2,0],ln:-1.1,kl:1.62,kr:1.5,dz:8,fx:13},{R:[-1.1,-.6,0],L:[1.1,-.6,0],ln:-.3,kl:.8,kr:.6,fx:11},{hop:12}),
  pound:cm({R:[-.25,1.4,0],L:[.25,1.4,0],ln:-.3,kl:.8,kr:.6},{R:[-.12,-.7,0],L:[.12,-.7,0],ln:.58,fx:9,dz:-4,sp:.6},{R:[-.15,-.8,0],L:[.15,-.8,0],ln:.5,fx:9,dz:-4,sp:.55},{hop:22}),
  plunge:cm({R:[-.2,1.15,0],W:[0,-1.1,0],two:-8,ln:-.12,kl:1.1,kr:.8},{R:[-.12,-.1,0],W:[0,-1.2,0],two:-8,ln:.5,fx:9,dz:-4,sp:.6},{R:[-.12,-.2,0],W:[0,-1.1,0],two:-8,ln:.42,fx:9,dz:-4,sp:.55},{hop:28}),
  drill:cm({R:[-1.1,-.6,0],W:[.2,.05,0],two:13,rx:-7,tw:-.6,dz:-2,sp:.45},{R:[-.05,-.1,0],W:[0,0,0],two:8,rx:10,tw:.35,ln:.42,fx:15,dz:2,kl:-.5,kr:-.8},{R:[-.1,-.3,0],W:[0,-.02,0],two:9,rx:6,tw:.2,ln:.24,fx:14,sp:.5},{spin:1,hop:5}),
  pounce:cm({R:[-.6,1.2,0],L:[.6,1.2,0],ln:.15,dz:-3,sp:.5},{R:[.1,-.2,0],L:[-.1,-.2,0],ln:.62,fx:12,dz:-2,sp:.55},{R:[.4,-.8,0],L:[-.4,-.8,0],ln:.45,fx:11,dz:-3,sp:.5},{hop:24}),
  // --- shooters ---
  hip:cm({R:[-.1,-.35,0],L:[.8,-.4,0],tw:.5,ln:.06,dz:-1,sp:-.3},{R:[-.45,.34,0],L:[.9,-.6,0],rx:-3,tw:.45,ln:-.12,fx:-3,dz:-1,sp:-.35},{R:[-.45,.04,0],L:[.8,-.6,0],tw:.4,fx:-2,sp:-.3}),
  kneel:cm({R:[0,.05,0],L:[-.3,.02,0],lx:4,dz:-5.5,kl:.95,kr:-1.05,ln:.06},{R:[0,.5,0],L:[-.25,.4,0],lx:3,dz:-5.5,kl:.95,kr:-1.05,ln:-.14,fx:-2},{R:[0,.12,0],L:[-.3,.08,0],lx:4,dz:-5.5,kl:.95,kr:-1.05}),
  hopshot:cm({R:[0,.1,0],L:[.7,.2,0],kl:.7,kr:-.3,ln:-.05},{R:[0,.55,0],L:[.9,-.2,0],ln:-.25,fx:-6,kl:.4,kr:.6},{R:[0,.2,0],L:[.8,-.5,0],ln:-.1,fx:-6,sp:.3},{hop:13}),
  turnshot:cm({R:[-.2,1,0],L:[.4,-.5,0],tw:-.3},{R:[0,.5,0],L:[.9,-.1,0],tw:-.2,ln:-.12,fx:-1,sp:.35},{R:[0,.12,0],L:[.8,-.4,0],tw:-.15,sp:.3},{spin:1}),
  leftgun:cm({L:[0,.02,0],R:[-.5,-.4,0],tw:.3,ln:.04,sp:-.3},{L:[0,.52,0],R:[-.6,-.3,0],lx:-3,tw:.35,ln:-.12,fx:-3,sp:-.35},{L:[0,.12,0],R:[-.5,-.4,0],tw:.25,sp:-.3}),
  bothguns:cm({R:[.05,.02,0],L:[-.05,.02,0],ln:.1,kl:.5,kr:-.3},{R:[0,.6,0],L:[0,.6,0],rx:-3,lx:-3,ln:-.28,fx:-7,kl:.5,kr:.4},{R:[0,.15,0],L:[0,.15,0],ln:-.08,fx:-7,sp:.35},{hop:11}),
  lowdraw:cm({R:[.05,.16,0],L:[-.25,.16,0],lx:-2,tw:.55,dz:-5.5,kl:.95,kr:-1.05},{R:[.05,.36,0],L:[-.8,-.1,0],lx:-6,tw:.6,dz:-5.5,kl:.95,kr:-1.05,ln:-.06},{R:[.08,.05,0],L:[-.4,-.3,0],tw:.45,dz:-5.5,kl:.95,kr:-1.05}),
  leapdraw:cm({R:[.05,.02,0],L:[-.25,.08,0],lx:-2,tw:.55,ln:-.08,kl:1.1,kr:-.5},{R:[.05,.2,0],L:[-.8,-.12,0],lx:-7,tw:.62,ln:-.22,kl:.8,kr:-.7,dz:6},{R:[.1,-.1,0],L:[-.4,-.4,0],tw:.4,ln:.05,sp:.4},{hop:18}),
  gust:cm({R:[-.5,-.5,0],L:[.5,-.5,0],ln:.12,dz:-2,kr:-.6},{R:[-1.1,.1,0],L:[1.1,.1,0],ln:-.4,kr:1.6,fx:4,dz:3},{R:[-.9,-.2,0],L:[.9,-.2,0],ln:-.1,kr:.7,fx:3},{hop:5}),
  clap:cm({R:[-1.35,.15,0],L:[1.35,.15,0],ln:-.16,dz:1},{R:[.06,.12,0],L:[-.06,.12,0],rx:4,lx:4,ln:.26,fx:5,sp:.45},{R:[-.2,0,0],L:[.2,0,0],rx:1,lx:1,ln:.12,fx:4,sp:.35},{hop:5}),
  // --- casters ---
  left:cm({R:[-.5,-.5,0],L:[1,.7,0],tw:.4,ln:-.06},{R:[-.8,-.6,0],L:[-.05,.16,0],lx:5,tw:-.35,ln:.18,fx:4,sp:-.35},{R:[-.6,-.6,0],L:[.1,0,0],lx:2,tw:-.2,ln:.08,fx:3,sp:-.2}),
  lift:cm({R:[-.3,-1,0],L:[.3,-1,0],ln:.32,dz:-3,sp:.35},{R:[-.1,.5,0],L:[.1,.5,0],rx:2,lx:2,ln:-.08,dz:3,fx:2},{R:[-.35,1.05,0],L:[.35,1.05,0],ln:-.2,dz:3},{hop:5}),
  slam:cm({R:[-.35,1.4,0],L:[.35,1.4,0],ln:-.22,kl:.4},{R:[-.1,-.42,0],L:[.1,-.42,0],rx:2,lx:2,ln:.44,dz:-3,fx:4,sp:.5},{R:[-.2,-.6,0],L:[.2,-.6,0],ln:.34,dz:-3,fx:4,sp:.45},{hop:12}),
  whip:cm({R:[-1.2,.1,0],L:[1.2,.1,0],tw:-.3},{R:[-.05,.15,0],L:[.1,.2,0],rx:4,lx:2,ln:.18,fx:3,sp:.3},{R:[-.3,0,0],L:[.4,0,0],ln:.08,fx:2},{spin:1,hop:5}),
  kickcast:cm({R:[-.8,.2,0],L:[.8,.2,0],ln:.06,kr:-.6,tw:-.2},{R:[-1.2,.15,0],L:[1.2,.15,0],ln:-.36,kr:1.5,tw:.2,fx:4},{R:[-.9,-.2,0],L:[.9,-.2,0],ln:-.1,kr:.6,fx:3}),
  float:cm({R:[-1.2,.5,0],L:[1.2,.5,0],ln:-.2,kl:-.2,kr:-.4},{R:[-.1,.05,0],L:[.1,.05,0],rx:3,lx:3,ln:.36,kl:-.4,kr:-.65,dz:9,fx:4},{R:[-.4,-.1,0],L:[.4,-.1,0],ln:.2,kl:-.3,kr:-.5,dz:7,fx:3},{hop:14}),
  across:cm({R:[.9,.3,0],L:[.6,-.4,0],tw:.5},{R:[-.05,.15,0],L:[.7,-.5,0],rx:3,tw:-.1,ln:.14,fx:3},{R:[-1.2,0,0],L:[.7,-.6,0],tw:-.5,ln:.06,fx:2}),
  open:cm({R:[.75,.1,0],L:[-.75,.1,0],ln:.2,dz:-1.5},{R:[-.9,.3,0],L:[.9,.3,0],ln:-.14,dz:3,fx:2},{R:[-1.3,.1,0],L:[1.3,.1,0],ln:-.1,dz:1},{hop:5}),
  plant:cm({R:[-.2,1,0],W:[0,1.55,0],L:[.5,.8,0],ln:-.1,dz:2},{R:[-.12,-.3,0],W:[0,1.55,0],L:[.1,.4,0],lx:3,ln:.16,dz:-2,sp:.35},{R:[-.12,-.2,0],W:[0,1.5,0],L:[.3,.3,0],ln:.1,dz:-2,sp:.3},{hop:9}),
  scythe:cm({R:[.8,.1,0],W:[1.4,.2,0],L:[.9,-.3,0],tw:.5},{R:[-.1,.1,0],W:[-.2,.15,0],L:[.9,-.5,0],tw:-.1,ln:.14,fx:4},{R:[-.9,0,0],W:[-1.5,.1,0],L:[.8,-.6,0],tw:-.5,ln:.06,fx:3}),
  under:cm({R:[-2.7,-.6,0],L:[.4,.2,0],tw:-.3,ln:.12,dz:-1,sp:-.3},{R:[0,0,0],L:[.8,-.6,0],tw:.2,ln:.16,fx:4,sp:-.4},{R:[.1,.9,0],L:[.8,-.7,0],tw:.25,ln:.04,fx:4,sp:-.3},{throws:1}),
  heave:cm({R:[-.2,1.9,0],L:[.2,1.9,0],ln:-.34,fx:-2,sp:.3},{R:[-.05,.35,0],L:[.05,.35,0],rx:2,lx:2,ln:.36,fx:6,sp:.5},{R:[-.1,-.5,0],L:[.1,-.5,0],ln:.34,fx:6,sp:.5},{throws:1,hop:7})
};
/* The first click of the characters whose proper weapon is drawn only in third person (pv in heroes.js and villains.js): the arc blade
   and the bone saw slash, the cog maul, the thorn club and the cross mace come down from over the shoulder */
export const POV_FIRST={
  Cyborg:cm({R:[-1.15,.55,0],L:[.5,-.1,0],tw:-.45,ln:-.04,sp:.25},{R:[.05,0,0],L:[.9,-.5,0],rx:6,tw:.4,ln:.2,fx:6,sp:.45},{R:[.95,-.35,0],L:[1,-.6,0],rx:3,tw:.6,ln:.14,fx:5,sp:.35}),
  'Mecha Tyrant':cm({R:[-.9,1,0],W:[-1.1,1.5,0],L:[.5,.1,0],tw:-.35,ln:-.1,dz:1,sp:.25},{R:[.05,-.1,0],W:[.1,-.25,0],L:[.8,-.3,0],tw:.3,ln:.34,fx:6,dz:-2,sp:.45},{R:[.3,-.45,0],W:[.4,-.42,0],L:[.8,-.5,0],tw:.3,ln:.3,fx:6,dz:-2,sp:.4}),
  Druid:cm({R:[-.8,1,0],W:[-1.05,1.6,0],L:[.4,.2,0],tw:-.35,ln:-.1,dz:1,sp:.2},{R:[.1,-.05,0],W:[.35,-.2,0],L:[.5,.1,0],tw:.3,ln:.24,fx:4,sp:.35},{R:[.6,-.45,0],W:[.95,-.45,0],L:[.6,-.1,0],tw:.4,ln:.18,fx:3,sp:.3}),
  'Plague Doctor':cm({R:[-1.2,.5,0],L:[.5,.1,0],tw:-.5,ln:-.04,sp:.2},{R:[0,.02,0],L:[.8,-.4,0],rx:4,tw:.35,ln:.2,fx:5,sp:.35},{R:[.9,-.3,0],L:[.9,-.6,0],tw:.55,ln:.12,fx:4,sp:.3}),
  'Cyber Priest':cm({R:[-.5,1.15,HP],W:[-.7,1.75,HP],L:[.5,.2,0],tw:-.25,ln:-.12,dz:1},{R:[.1,-.05,HP],W:[.2,-.15,HP],L:[.5,.1,0],tw:.25,ln:.26,fx:5},{R:[.35,-.45,HP],W:[.55,-.42,HP],L:[.5,0,0],tw:.25,ln:.2,fx:4})
};
export const COMBOS={
  // heroes
  Detective:['hip','kneel'],Vigilante:['side','lash'],Guardian:['bash','leap'],Ranger:['lowdraw','leapdraw'],Inventor:['hip','hopshot'],Firefighter:['boot','smash'],Gunslinger:['leftgun','bothguns'],Prodigy:['sweep','whirl'],
  Sage:['left','heave'],Patriot:['gust','clap'],Phantom:['across','float'],Pyromancer:['kickcast','slam'],Chronomancer:['across','whip'],Beastmaster:['vault','plunge'],Voidwalker:['left','open'],Exorcist:['palm','lash'],
  'Gravity Mage':['lift','slam'],Druid:['stamp','pound'],Cyborg:['round','upper'],Illusionist:['across','turnshot'],
  // villains
  Necromancer:['lift','plant'],'Blood Reaper':['haft','reap'],'Toxin Alchemist':['under','heave'],'Soul Stealer':['under','whip'],'Shadow Monarch':['back','rise'],Puppeteer:['left','whip'],'Void Empress':['open','float'],'Plague Doctor':['knee','drill'],
  'Mad Scientist':['kneel','hopshot'],'Demon Knight':['ram','flip'],'Gravity Weaver':['across','lift'],'Mecha Tyrant':['stamp','drop'],'Chrono Thief':['turnshot','kneel'],'Swarm Queen':['lift','float'],'Ice Archmage':['left','plant'],'Deep Siren':['sweep','drill'],
  'Ash Shaman':['haft','whirl'],'Soul Forger':['butt','smash'],'Mirror Jester':['cart','heel'],'Cyber Priest':['palm','axe'],'Wolf Form':['clawL','pounce']
};
/* holding a weapon that is not their own: by how it is used (vxMotionKind in effects3d.js) */
const COMBO_KIND={punch:['jab','axe'],shoot:['hip','kneel'],swing:['round','leap'],heavy:['boot','smash'],thrust:['knee','leap'],throw:['left','heave'],cast:['left','slam'],bow:['lowdraw','leapdraw'],bash:['bash','drop'],guardsword:['bash','leap']};
export const comboOf=(name,h)=>COMBO_MOVES[((h.act0?COMBO_KIND[h.mk]:COMBOS[name])||COMBO_KIND.punch)[h.cs-1]];
/* what every villain does when it is stunned, and when it is scared */
const STUN=row({R:[-.25,-1.35,0],L:[.25,-1.35,0],ln:.1,hy:.4,dz:-1}),SCARED=row({R:[-.45,1.25,0],L:[.45,1.25,0],ln:-.16,hy:.2,dz:-4,sp:.2});
export const mix=(o,a,b,k)=>{for(let i=0;i<o.length;i++)o[i]=a[i]+(b[i]-a[i])*k},soft=k=>k*k*(3-2*k);const cl=v=>v<0?0:v>1?1:v;
/* Parts of a hit (of h.u): the weapon arrives, follows through, rests, and the arms go back */
export const HIT={land:.14,end:.42,rest:.62};
/* The pose asked for now: fills o and returns how much of it to show (0 to 1), or 0 when the villain only stands or walks */
export function movePose(m,act,u,t,o){
  if(act==='wind'){const k=cl((u-.5)*2);mix(o,m.wind,m.wind,0);o[10]-=.05*k;o[9]+=Math.sin(t*41)*.025*k;return 1}
  if(act==='hit'){if(u<HIT.land)mix(o,m.wind,m.hit,soft(cl(u/HIT.land)));else mix(o,m.hit,m.end,soft(cl((u-HIT.land)/(HIT.end-HIT.land))));return u<HIT.rest?1:0}
  if(act==='cast'){mix(o,m.cast,m.cast,0);o[11]+=Math.sin(t*5)*.6;return 1}
  // a held (charged) attack: the hero's own hold pose, shaking more as it fills; a villain without one holds its wind-up
  if(act==='hold'){if(!m.hold)return movePose(m,'wind',u,t,o);mix(o,m.hold,m.hold,0);const k=cl(u);o[9]+=Math.sin(t*43)*.03*k;o[11]-=k*.6;return 1}
  if(act==='stun'){mix(o,STUN,STUN,0);o[9]=Math.sin(t*2.6)*.22;o[10]+=Math.cos(t*2.1)*.07;return 1}
  if(act==='scared'){mix(o,SCARED,SCARED,0);o[9]=Math.sin(t*34)*.05;return 1}
  return 0}
/* Ways to walk, on top of the stride in voxel.js. w: how much it is walking (0 to 1), ph: where it is in the stride */
export const GAITS={
  walk(){},
  // upright and light on the feet (the hips, knees and arms are in women.js)
  light(M,w){M.body.rotation.y-=.02*w;M.head.rotation.y+=.02*w},
  // an older woman: her back straight, her head level, her arms nearly still (calm in women.js keeps her hips quiet)
  upright(M,w){const d=M.body.rotation.y*.72*w;M.body.rotation.y-=d;M.head.rotation.y+=d;M.armL.rotation.y*=1-.5*w;M.armR.rotation.y*=1-.5*w},
  // long, upright steps
  stride(M,w){M.body.rotation.y-=.03*w;M.inner.rotation.x*=1.5},
  // low and forward, hardly bobbing
  prowl(M,w){M.inner.position.z-=1.6*w;M.body.rotation.y+=.13*w;M.head.rotation.y-=.1*w},
  // a robe that slides over the ground
  glide(M,w,ph,t){const k=.72*w;M.legL.rotation.y*=1-k;M.legR.rotation.y*=1-k;M.inner.position.z+=(-Math.abs(Math.sin(ph))*1.3+Math.sin(t*2.2)*.7)*w;M.inner.rotation.x*=1-.8*w;M.inner.rotation.z*=1-.7*w;M.body.rotation.y+=.1*w},
  // an empress: she glides too, but with her back straight and her head high
  stately(M,w,ph,t){GAITS.glide(M,w,ph,t);const d=M.body.rotation.y*.75*w;M.body.rotation.y-=d;M.head.rotation.y+=d-.1*w},
  // heavy steps: the knee comes up, the body rolls over the standing leg and drops as the foot lands
  stomp(M,w,ph){const s=Math.sin(ph),a=Math.abs(s),drop=Math.pow(1-a,5);M.legL.position.z+=Math.max(0,s)*2.6*w;M.legR.position.z+=Math.max(0,-s)*2.6*w;M.inner.position.z+=(a*1.5-drop*1.8)*w;M.inner.rotation.x+=s*.075*w;M.body.rotation.y+=(.05+drop*.06)*w},
  // a hop on every step, knees high and arms out
  skip(M,w,ph){const s=Math.sin(ph),a=Math.abs(s);M.inner.position.z+=a*5*w;M.legL.rotation.y-=Math.max(0,s)*.75*w;M.legR.rotation.y-=Math.max(0,-s)*.75*w;M.inner.rotation.x+=Math.cos(ph)*.1*w;M.armL.rotation.x+=.45*w*a;M.armR.rotation.x-=.45*w*a},
  // the whole body waves behind the head
  swim(M,w,ph,t){const s=Math.sin(ph*.8);M.inner.rotation.z+=s*.2*w;M.inner.rotation.x+=Math.cos(ph*.8)*.09*w;M.inner.position.z+=(2.2+Math.sin(t*3)*1.2)*(.4+.6*w);M.body.rotation.y+=.2*w;M.head.rotation.z-=s*.16*w;M.head.rotation.y-=.14*w},
  // off the ground, legs trailing
  fly(M,w,ph,t){M.inner.position.z+=4.5+Math.sin(t*5.2)*1.3;M.legL.rotation.y=.28+.4*w+Math.sin(t*2.3)*.06;M.legR.rotation.y=.4+.4*w-Math.sin(t*2.1)*.06;M.body.rotation.y+=.2*w;M.head.rotation.y-=.14*w;M.inner.rotation.x*=1-w;M.inner.rotation.z*=1-.6*w},
  // off the ground and drifting, a ghost or a mage: the legs hang still under the robe, the body bobs and leans into the way it goes
  drift(M,w,ph,t){const k=1-.9*w;M.legL.rotation.y*=k*.3;M.legR.rotation.y*=k*.3;M.legL.position.z=M.legR.position.z=M.legZ||M.legL.position.z;M.body.position.z+=4+Math.sin(t*2.6)*1.2;M.inner.rotation.x*=1-w;M.inner.rotation.z*=1-.7*w;M.body.rotation.y+=.14*w;M.head.rotation.y-=.08*w},
  hover(M,w,ph,t){M.legL.rotation.y*=1-.8*w;M.legR.rotation.y*=1-.8*w;M.inner.position.z-=Math.abs(Math.sin(ph))*1.3*w;M.inner.rotation.x*=1-w;M.inner.rotation.z*=1-.8*w;M.body.rotation.y+=.16*w;M.head.rotation.y-=.1*w}
};
export const MOVE_ROW=25;
