#!/usr/bin/env python3
"""Builds the playable page: dayrim.html.

By default pictures and sounds are written as separate files in assets/, each named with a short
content hash, and the page only links to them. The page stays small, the menu appears as soon as the
code arrives, and browsers cache the assets for good (a changed file gets a new name).

    python3 tools/build.py            page + assets/ (what the server and Docker image use)
    python3 tools/build.py --inline   one self-contained file, dayrim-inline.html, everything embedded
"""
import base64,hashlib,json,re,sys
from pathlib import Path
root=Path(__file__).resolve().parent.parent
INLINE='--inline' in sys.argv
out_dir=root/'assets'
MIME={'.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.mp4':'video/mp4','.m4a':'audio/mp4','.mp3':'audio/mpeg','.wav':'audio/wav','.js':'text/javascript','.glb':'model/gltf-binary','.webmanifest':'application/manifest+json','.snd':'application/octet-stream','.f3d':'application/octet-stream','.flame':'application/octet-stream'}
used=set()

def asset(path,name=None):
    """A URL for one file: a data URL when inlining, otherwise a hashed copy in assets/."""
    b=path.read_bytes()
    if INLINE:return f'data:{MIME[path.suffix]};base64,'+base64.b64encode(b).decode()
    safe=''.join(c if c.isalnum() or c in '-_' else '-' for c in (name or path.stem))
    fn=f'{safe}.{hashlib.sha1(b).hexdigest()[:10]}{path.suffix}'
    used.add(fn);t=out_dir/fn
    if not t.exists():t.write_bytes(b)
    return 'assets/'+fn

if not INLINE:out_dir.mkdir(exist_ok=True)
cast=json.load(open(root/'sprites/cast.json'))
atlas_p=root/'sprites/dayrim-cast.webp';atlas=atlas_p.read_bytes()
w=int.from_bytes(atlas[24:27],'little')+1 if atlas[12:16]==b'VP8X' else None
h=int.from_bytes(atlas[27:30],'little')+1 if w else None
assert w and h,'expected an extended WebP atlas'
J=lambda o:json.dumps(o,separators=(',',':'))
data=f'const ATLAS_URL={J(asset(atlas_p,"cast"))};\nconst CAST={J(cast)},AW={w},AH={h};\n'
# A PNG copy of the character art, fetched only if the WebP fails to load (see ATLAS in game.js)
png_p=root/'sprites/dayrim-cast.png'
data+='const ATLAS_PNG_URL='+(J(asset(png_p,'cast-png')) if png_p.exists() and not INLINE else '""')+';\n'
vo=root/'sprites'/'voice'
data+='const VOICE_CLIPS='+J({f.stem:asset(f,'voice-'+f.stem) for f in sorted(vo.glob('*.wav'))})+';\n'
sx=root/'sprites'/'sfx'
clips=[('menu','menu.m4a'),('titleSong','title-song.m4a'),('tm1','title-menu-1.m4a'),('tm2','title-menu-2.m4a'),('tm3','title-menu-3.m4a'),('heroBrowse','hero-browse.m4a'),('villainBrowse','villain-browse.mp3'),('ambA','ambience-a.m4a'),('ambB','ambience-b.m4a')]+[(f.stem.replace('-','_'),f.name) for p in ('step-','an-','sfx-','mus-','wx-') for f in sorted(sx.glob(p+'*.m4a'))]
data+='const SOUND_CLIPS='+J({k:asset(sx/f) for k,f in clips})+';\n'
ti=root/'sprites'/'title'
# the DAYRIM letters and the stone cut from them. The old wallpapers and the Warzone clip that were beside them were deleted on 2026-12-24 (Z-271); git has them (d7d8a45)
data+='const TITLE_URLS='+J({k:asset(ti/f,'title-'+k) for k,f in [('words','words.webp'),('stone','stone.webp')]})+';\n'
# the land behind the title and the modes: two wide pictures of each stage, taken from the game by tools/landscapes.py
data+='const LAND_PICS='+J([asset(root/'sprites'/'landscapes'/('land-%d-%s.webp'%(n,v)),'land-%d-%s'%(n,v)) for n in range(1,11) for v in 'ab'])+';\n'
# the women's cards are repainted by tools/lady-cards.html
data+='const CARD_ART='+J({**{n:asset(root/'sprites'/'cards-f'/(n.lower().replace(' ','-')+'.webp'),'card-'+n.lower().replace(' ','-')) for n in ('Ranger','Druid','Exorcist','Sage','Prodigy','Gravity Mage','Illusionist','Pyromancer','Phantom','Necromancer','Soul Stealer','Gravity Weaver','Mirror Jester','Toxin Alchemist','Chrono Thief','Void Empress','Swarm Queen','Deep Siren')},**{n:asset(root/'sprites'/'cards-m'/(n.lower().replace(' ','-')+'.webp'),'card-'+n.lower().replace(' ','-')) for n in ('Detective','Vigilante','Guardian','Inventor','Firefighter','Gunslinger','Patriot','Chronomancer','Beastmaster','Voidwalker','Cyborg','Blood Reaper','Shadow Monarch','Puppeteer','Plague Doctor','Mad Scientist','Demon Knight','Mecha Tyrant','Ice Archmage','Ash Shaman','Soul Forger','Cyber Priest')}})+';\n'
# the bosses, pictured from their 3D bodies for the flat views by tools/body-pictures.html
data+='const BOSS_PICS='+J({n:asset(root/'sprites'/'bosses'/(n.lower().replace(' ','-')+'.webp'),'boss-'+n.lower().replace(' ','-')) for n in ('Crystal Scurrier','Gloom Eye','Banshee Phantasm','Chitin Horror','Spore Brute','Flesh Amalgam','Rusted Ghoul','Cyber Dread','Void Weaver','Nameless King')})+';\n'
# villagers and minions drawn anew: all frames of each for the flat views, made from its 3D body by tools/body-pictures.html
data+='const PEOPLE_PICS='+J({n:asset(root/'sprites'/'people'/(n.lower().replace(' ','-')+'.webp'),'people-'+n.lower().replace(' ','-')) for n in ('Skeleton','Clerk','Bone Goliath','Toxin Grunt','Toxin Enforcer','Voidling','Void Goliath')})+';\n'
# the castle, the barracks and the watchtowers for the flat views, made from Voxel's own buildings by tools/houses.py
hs=root/'sprites'/'houses'
data+='const HOUSE_PICS='+J({k:dict(u=asset(hs/(k+'.webp'),'house-'+k),**v) for k,v in json.loads((hs/'houses.json').read_text()).items()})+';\n'
# Pictures of the ten stages for the stage select, taken from the game itself in third person
data+='const STAGE_PICS='+J([asset(root/'sprites'/'stages'/('stage-%d.webp'%i),'stage-%d'%i) for i in range(1,11)])+';\n'
# crosshairs: the owner's art packed by tools/crosshairs.py (mask, solid and translucent rows)
data+='const CROSSHAIR_URL='+J(asset(root/'sprites'/'crosshair'/'crosshairs.png','crosshairs'))+';\n'
# Dayrim as an app on the home screen (src/homeapp.js): its icons, cut from the title art, and the manifest that names them.
# The manifest lives in assets/ beside the icons, so it works wherever the page is served. The single-file build has none
APP={'icon':'','manifest':''}
if not INLINE:
    icon=lambda f:asset(root/'sprites'/'app'/(f+'.png'),'app-'+f)
    man=J({'name':'Dayrim','short_name':'Dayrim','description':'Heroes against villains, with your friends.','start_url':'../','scope':'../','display':'fullscreen','display_override':['fullscreen','standalone'],'orientation':'landscape','background_color':'#060709','theme_color':'#060709','categories':['games'],
        'icons':[{'src':icon(f)[7:],'sizes':z,'type':'image/png','purpose':p} for f,z,p in [('icon-192','192x192','any'),('icon-512','512x512','any'),('icon-maskable-512','512x512','maskable')]]}).encode()
    fn='dayrim.'+hashlib.sha1(man).hexdigest()[:10]+'.webmanifest';used.add(fn);(out_dir/fn).write_bytes(man)
    APP={'icon':icon('icon-180'),'manifest':'assets/'+fn}
data+='const APP_LINKS='+J(APP)+';\n'
# Relax mode's riders: the owner's models of C1 (boy), C2 (girl) and C3 (bike), loaded when the mode starts (three/riders.js)
data+='const RELAX_MODELS='+J({k:asset(root/'models'/'relax'/(k+'.glb'),'relax-'+k) for k in ('bike','boy','girl')})+';\n'
# the owner's flames and lamp posts, packed by tools/fires.mjs: one picture of each, and the posts in 3D (one kind a stage, loaded with its stage)
fires=root/'sprites'/'fires'
# the posts he has mended since (2026-12-23) come from models/lamp-posts, on every stage since 2026-12-24
NEW_POSTS={f.stem:f for f in (root/'models'/'lamp-posts'/'3d').glob('*.glb')}
data+='const FIRE_ART='+J({'flames':asset(fires/'flames.png','fire-flames'),'flame3d':asset(fires/'flame3d.png','fire-flame3d'),'solid':asset(root/'models'/'fires'/'inferno.f3d','fire-solid'),'lamps':asset(fires/'lamps.png','fire-lamps'),# his real fires (three/realfires.js); the inline page goes without them and shows the old flames
 'real':{} if INLINE else {f.stem:asset(f,'realfire-'+f.stem) for f in sorted((root/'models'/'fires').glob('*.flame'))},
 # the same fires as flat films for Pixel 3D (drawReal in src/render.js), one file for each kind and colour, fetched when it first burns
 'flat':{} if INLINE else {f.stem:asset(f,'flatfire-'+f.stem) for k in ('small','medium','large','aura') for f in sorted(fires.glob(k+'-*.webp'))},'posts':{f.stem:asset(f,'lamp-'+f.stem) for f in [NEW_POSTS.get(f.stem,f) for f in sorted((root/'models'/'lamps').glob('*.glb'))]}})+';\n'
# The owner's 3D pieces (2026-12-23): only the ones src/pieces.js places, and the lit copies of its lamps and candles. Each is a file of its own, fetched when
# the hero comes near (three/pieces.js). The inline page has none of them: there the barracks keeps its own furniture
def piece_files():
    if INLINE:return {}
    src=(root/'src'/'pieces.js').read_text();ids=set()
    for k in ('PC_ROOM','PC_LAND','PC_BUGS','PC_CAMP'):ids|=set(re.findall(r"\['([A-Z]\w+)',",re.search('const '+k+r'=\[(.*?)\];\n',src,re.S)[1]))
    ids|=set(re.findall(r"'([A-Z]\w+)'",re.search(r'const PC_ROOMS=\{(.*?)\};\n',src,re.S)[1]))
    for k in ('PC_LANDS','PC_BUGS_AT'):ids|=set(re.findall(r"['\",]([A-Z]\w+) ",re.search('const '+k+r'=\{(.*?)\};\n',src,re.S)[1]))
    where={f.stem:f for q in ('props/*/3d/*.glb','nature/*/3d/*.glb','lit/candles/*.glb') for f in sorted((root/'models').glob(q))}
    # each stage's lamp post with its own flame built in (FIRE_LOOK and OLD_FIRE in src/game.js): the ones the nearest posts have
    for lamp,fl in set(re.findall(r"\{lamp:'(\w+)',fl:'(\w+)'",(root/'src'/'game.js').read_text())):
        d=root/'models'/'lit'/'lamp-posts';where[lamp+'_'+fl]=d/(lamp+'_lit.glb') if fl=='inferno' else d/fl/(lamp+'_lit_'+fl+'.glb');ids.add(lamp+'_'+fl)
    ids|={i+'_lit' for i in ids if i+'_lit' in where};miss=sorted(i for i in ids if i not in where)
    if miss:sys.exit('src/pieces.js places pieces that are not in models/: '+', '.join(miss))
    return {i:asset(where[i],'piece-'+i) for i in sorted(ids)}
data+='const PIECE_ART='+J(piece_files())+';\n'
# The owner's weapons and sounds (2026-12-25, models/weapons and sounds): one file for each weapon's model, one for each weapon's or creature's sounds and one for
# each voice, fetched when somebody who has them is in the picture (three/weapons.js, src/armory.js). A .snd file is its list (JSON, after its length in four bytes)
# and then the MP3s, one after the other, so one request brings a whole weapon. The single-file page has none of them: there everything looks and sounds as before.
# Everybody on the lists has theirs. OWN_LOOK: those who keep the thing they are drawn with (the owner's pick, 2026-12-25) and take only the sounds.
# PICK: what is picked up or in a villager's hand, by its name in game.js (WEAPONS). June and whoever takes the watchtower's bow hold the Longbow (owner 2026-12-25: "Use the Longbow"); the game draws the arrow that flies, so the pack's Arrow stays out
OWN_LOOK=['Vigilante','Soul Stealer','Puppeteer','Void Empress','Plague Doctor','Ash Shaman','Cyber Priest']
PICK={'knife':'Knife','cane':'Cane','baton':'Baton','pin':'RollingPin','wrench':'Wrench','torch':'Flashlight','money':'MoneyBag','gavel':'Gavel','shovel':'Shovel','cleaver':'Cleaver','tommy':'TommyGun','camera':'FlashCamera','hellfire':'HellfireGun',
 'hook':'Crowbar','bat':'BaseballBat','axe':'FireAxe','pistol':'SnubRevolver','blaster':'CoilBlaster','candle':'CursedCandle','book':'SpellBook','flask':'VenomFlask','orb':'RiftOrb','sword':'ShadowBlade','scythe':'BloodScythe','hammer':'SoulHammer','trident':'TideTrident',
 'staff':'BoneStaff','spear':'FangSpear','cards':'TrickCards','medkit':'CyberMedkit','censer':'HolyCenser','herb':'LivingHerb','bow':'Longbow'}
WHERE={}  # where each sound file ended up: its .snd file, where it starts after the list, and how long it is
def armory():
    if INLINE:return {}
    wd,sd=root/'models'/'weapons',root/'sounds';load=lambda p:json.loads(p.read_text())
    info={w['id']:w for w in load(wd/'weapons.json')['weapons']};snd=load(sd/'sounds.json');voi=load(sd/'voices.json');holds=load(wd/'who-holds-what.json');beats=load(sd/'who-holds-what.json');says=load(sd/'who-speaks.json')
    code=holds['names_on_the_list'];groups=('heroes','villains','minions');flat=lambda d,g:{code.get(n,n):v for k in g for n,v in d.get(k,{}).items()}
    hold,sound,voice=flat(holds,groups),flat(beats,groups),{n:v['voice'] if isinstance(v,dict) else v for n,v in flat(says,groups+('stage_enemies','bosses')).items()}
    # both lists of who holds what have to say the same
    for n,ids in hold.items():
        got=sorted({info[i]['soundFolder'] for i in ids if i!='Arrow'});want=[sound[n]] if isinstance(sound[n],str) else sorted(sound[n])
        if got!=want:sys.exit(f'who-holds-what.json: {n} holds {ids} in models/weapons but sounds like {want} in sounds')
    def pack(name,files,head):
        out,at,parts={},0,[]
        for f in files:b=(sd/f).read_bytes();out[f]=[at,len(b)];at+=len(b);parts.append(b)
        h=J(head(out)).encode();b=len(h).to_bytes(4,'little')+h+b''.join(parts);fn=f'snd-{name}.{hashlib.sha1(b).hexdigest()[:10]}.snd';used.add(fn);t=out_dir/fn
        if not t.exists():t.write_bytes(b)
        for f in files:WHERE[f]=['assets/'+fn,*out[f]]
        return 'assets/'+fn
    def sounds(k):
        S=snd[k];return pack(k.replace('_','-'),[f for s in S['sounds'].values() for f in s['files']],lambda at:{'base':S.get('base',{}),'s':{n:dict(f=[at[f] for f in s['files']],**({'loop':s['loop']} if s.get('loop') else {})) for n,s in S['sounds'].items()}})
    def words(k):
        S=voi[k];q=S['syllables'];return pack('voice-'+k.replace('_','-'),[q['file']]+[f for c in S['clips'].values() for f in c['files']],lambda at:{'range':S['range'],'syllables':dict(f=at[q['file']],**{x:q[x] for x in ('slot','lengths','alone','begins')}),'clips':{n:[at[f] for f in c['files']] for n,c in S['clips'].items()}})
    pd=sd/'perks';perks=load(pd/'sounds.json');built=[k for k in perks if (pd/k).is_dir()]
    def perk(k):
        S=perks[k];return pack('perk-'+k.replace('_','-'),['perks/'+f for s in S['sounds'].values() for f in s['files']],lambda at:{'base':{},'s':{n:dict(f=[at['perks/'+f] for f in s['files']],**({'loop':s['loop']} if s.get('loop') else {})) for n,s in S['sounds'].items()}})
    relax={k:v['voice'] if isinstance(v,dict) else v for k,v in says['relax_mode'].items()};hold={n:[i for i in v if i!='Arrow'] for n,v in hold.items() if n not in OWN_LOOK}
    ids={i for v in hold.values() for i in v}|set(PICK.values());creature={n:k for n in voice if (k:=n.lower().replace(' ','_')) in snd}
    return {'weapons':{i:asset(wd/info[i]['file'],'weapon-'+i) for i in sorted(ids)},'hold':hold,'pick':PICK,'sound':sound,'psound':{w:info[i]['soundFolder'] for w,i in PICK.items()}|{'fists':'fists','shield':'sword_shield','wind':'gale_gauntlets','shotgun':'shotgun'},
        'snd':{k:sounds(k) for k in sorted(snd)}|{'perk_'+k:perk(k) for k in built},'creature':creature,'voice':voice,'relax':relax,'say':{k:words(k) for k in sorted(set(voice.values())|set(relax.values())|set(says['townsfolk'].values()))},'town':says['townsfolk']}
data+='const ARMORY='+J(armory())+';\n'
# The owner's perks (2026-12-26, models/perks, sounds/perks and sprites/perks): the item's picture for all ten, and for those that are built the 3D item and effect, the pictures
# of the effect for the flat views (tools/perks3d.py) and how long the start takes. Their sounds are packed with the weapons' (armory), as perk_ and their folder's name
def perk_art():
    out={}
    for q in json.loads((root/'models'/'perks'/'perks.json').read_text())['perks']:
        i=q['id'];a=out[i]={'pic':asset(root/'sprites'/'perks'/(i+'.png'),'perk-'+i)};fx=root/'models'/'perks'/q['effect']['file']
        if INLINE or not fx.exists():continue
        a|={'item':asset(root/'models'/'perks'/q['item']['file'],'perk-item-'+i),'fx':asset(fx,'perk-fx-'+i),'snd':q['soundFolder'],'start':min(q['seconds'],next(c['seconds'] for c in q['effect']['clips'] if c['name']=='Start'))}
        s=root/'sprites'/'perks'/'fx'/(i+'.json')
        if s.exists():a|={'sheet':asset(s.with_suffix('.png'),'perk-sheet-'+i),'fx2':json.loads(s.read_text())}
    return out
data+='const PERK_ART='+J(perk_art())+';\n'
# The smooth Falcon EX, Pixie, June, Ivy, Selene and Ember (2026-12-31 and 2027-01-02, models/smooth, sprites/smooth, three/smooth and src/smooth.js): a picture, a model, the list of moves and the buttons of
# each. Their sounds are mostly the game's own, taken out of the .snd files above; the ones only they have (sounds/smooth) get a .snd file a hero. The inline page has none of it
def smooth_art():
    if INLINE:return {}
    d=root/'models'/'smooth';load=lambda f:json.loads((d/f).read_text());at=load('sounds.json');buttons=load('smooth-buttons.json')
    # Pixie's ultra run is for Relax mode only (owner 2027-01-01): no button for it here, and in berserk her Ability stays the Mirror Copy
    for c in buttons['casts']:
        for g in c['groups']:g['buttons']=[b for b in g['buttons'] if b['id']!='Ultra']
        if c['berserk']['main']['Ability']=='Ultra':c['berserk']['main']['Ability']=c['main']['Ability']
    buttons.pop('about',None)
    out={'buttons':buttons,'moves':{},'pic':{},'face':{},'model':{},'snd':{},'match':{}}
    # the bodies for a match (three/fighter.js), for those whose small model is here
    for k,m in load('smooth-match.json').items():
        if k=='about' or not (d/m['small']).exists():continue
        for v in m['moves'].values():v.pop('say',None);v.pop('isNew',None)
        out['match'][k]=m;out['model'][m['small']]=asset(d/m['small'],m['small'][:-4])
    for k,f in (('falcon-ex','smooth-falcon-ex'),('mirror-jester','smooth-pixie'),('june-ranger','smooth-june'),('ivy','smooth-ivy'),('selene','smooth-selene'),('ember','smooth-ember')):
        m=out['moves'][k]=load(f+'.moves.json');out['pic'][k]=asset(root/'sprites'/'smooth'/(k+'.jpg'),'smooth-'+k);out['pic'][k+'-berserk']=asset(root/'sprites'/'smooth'/(k+'-berserk.jpg'),'smooth-'+k+'-berserk');face=root/'sprites'/'smooth'/(k+'-face.webp');out['face'].update({k:asset(face,'smooth-face-'+k)} if face.exists() else {});out['model'][f+'.glb']=asset(d/(f+'.glb'),f)
        # notes from whoever made the figures, which nothing in the game reads: left out, or the page grows past a megabyte
        for x in ('about','soundsFrom','facing','hero','name','file'):m.pop(x,None)
        for v in m['moves'].values():
            for x in ('say','game'):v.pop(x,None)
        files=sorted({x for l in m['sounds'].values() for x in l if x in at});own=[x for x in files if at[x].startswith(('sounds/smooth/','sounds/clay/'))];body=b''
        for x in own:b=(root/at[x]).read_bytes();out['snd'][x]=[k,len(body),len(b)];body+=b
        fn=f'snd-smooth-{k}.{hashlib.sha1(body).hexdigest()[:10]}.snd';used.add(fn);t=out_dir/fn
        if not t.exists():t.write_bytes((0).to_bytes(4,'little')+body)
        for x in own:out['snd'][x][0]='assets/'+fn
        for x in files:
            if x in own:continue
            p=at[x]
            if p.startswith('sounds/') and p[7:] in WHERE:out['snd'][x]=WHERE[p[7:]]
            elif p.startswith('sprites/voice/'):out['snd'][x]=[asset(root/p,'voice-'+Path(p).stem)]
            else:sys.exit(f'models/smooth: the sound {x} is in {p}, and no .snd file has it')
    # what comes with the big ultimates of berserk (2027-01-01): fetched when somebody first needs it
    for f in ('smooth-golden-falcon','smooth-broken-sky'):out['model'][f+'.glb']=asset(d/(f+'.glb'),f)
    return out
data+='const SMOOTH_ART='+J(smooth_art())+';\n'
# Clay mode (owner 2027-01-01): the owner's clay Falcon EX, Pixie, C1, C2 and C3 (models/clay, sounds/clay, three/clay). Only the addresses are in the page: the scripts, the lists
# and the sounds each come when somebody opens the clay screen, Relax mode or explore mode. June isn't in it
def clay_art():
    if INLINE:return {}
    d=root/'models'/'clay';load=lambda f:json.loads((d/f).read_text());buttons=load('buttons.json');buttons['casts']=[c for c in buttons['casts'] if c['id']!='june'];buttons['frames']={k:v for k,v in buttons['frames'].items() if k!='june'};buttons.pop('about',None)
    lists={'falcon':load('clay-falcon-ex.moves.json'),'pixie':load('clay-mirror-jester.moves.json'),'scenes':load('clay-scenes.json'),'kids':load('clay-kids.moves.json')};snd={}
    said=lambda o:{x for q in o['sounds'].values() for x in q};kids={x for f in lists['kids']['figures'].values() for x in said(f)};heroes=(said(lists['falcon'])|said(lists['pixie'])|said(lists['scenes']))-kids;out={'model':{},'snd':{}}
    for k,files in (('kids',kids),('heroes',heroes)):
        body=b''
        for f in sorted(files):b=(root/'sounds'/'clay'/f).read_bytes();snd[f]=[k,len(body),len(b)];body+=b
        fn=f'snd-clay-{k}.{hashlib.sha1(body).hexdigest()[:10]}.snd';used.add(fn);out['snd'][k]='assets/'+fn
        if not (out_dir/fn).exists():(out_dir/fn).write_bytes((0).to_bytes(4,'little')+body)
    for f in sorted(d.glob('*.glb')):out['model'][f.name]=asset(f,f.stem)
    for q in lists.values():q.pop('about',None)
    b=J({'buttons':buttons,'lists':lists,'snd':snd}).encode();fn=f'clay-lists.{hashlib.sha1(b).hexdigest()[:10]}.json';used.add(fn);out['lists']='assets/'+fn
    if not (out_dir/fn).exists():(out_dir/fn).write_bytes(b)
    out['js']=asset(root/'vendor'/'clay.js','clay');return out
data+='const CLAY_ART='+J(clay_art())+';\n'
# The owner's animal looks, saved by tools/animal-editor.html: only what differs from the built-in ones (LOOKS in three/animals.js, which checks it again)
def animal_looks():
    p=root/'models'/'animals'/'animals.json'
    if not p.exists():return {}
    bad=lambda why:sys.exit(f'game/models/animals/animals.json: {why}. Save it again from the animal editor, or take the file away')
    try:d=json.loads(p.read_text())
    except ValueError as e:bad(f'it is not valid JSON ({e})')
    if not isinstance(d,dict):bad('it should hold one list of looks for each animal')
    colour=lambda v:isinstance(v,str) and len(v)==7 and v[0]=='#' and all(c in '0123456789abcdefABCDEF' for c in v[1:])
    size=lambda v:isinstance(v,(int,float)) and not isinstance(v,bool) and .5<=v<=2
    for k,looks in d.items():
        if k not in ('bird','cat','dog','rabbit','cow','goat','fox','butterfly','fish'):bad(f'there is no animal called {k!r}')
        if not isinstance(looks,list) or not 3<=len(looks)<=8:bad(f'the {k} needs 3 to 8 looks')
        for i,e in enumerate(looks):
            at=f'{k}, look {i+1}'
            if not isinstance(e,dict):bad(f'{at} is not a look')
            for q,v in e.items():
                if q=='from':ok=v in (0,1,2) and not isinstance(v,bool)
                elif q=='name':ok=isinstance(v,str) and len(v)<=24
                elif q=='size':ok=isinstance(v,dict) and all(size(n) for n in v.values())
                else:ok=len(q)==1 and colour(v)
                if not ok:bad(f'{at}: {q!r} is not right')
    return d
data+='const BEAST_LOOKS='+J(animal_looks()).replace('<','\\u003c')+';\n'
data+='const THREE_WORLD_URL='+J(asset(root/'vendor'/'three-world.js','three-world'))+';\n'
# The modes screen shows the version and the changelog, both read from the repository root. The changelog is a script of its own, fetched when its screen is opened
# (renderChangelog): it grows with every task, and the page has to stay under a megabyte. A script, because a page opened as a file may not fetch
repo=root.parent
data+='const GAME_VERSION='+J((repo/'VERSION').read_text().strip())+';\n'
def changelog_js():
    b=('window.DAYRIM_CHANGELOG='+J((repo/'CHANGELOG.md').read_text()).replace('<','\\u003c')+';\n').encode()
    if INLINE:return 'data:text/javascript;base64,'+base64.b64encode(b).decode()
    fn=f'changelog.{hashlib.sha1(b).hexdigest()[:10]}.js';used.add(fn)
    if not (out_dir/fn).exists():(out_dir/fn).write_bytes(b)
    return 'assets/'+fn
# The downloads (src/pack.js): every file, its bytes and the size it belongs to: a Low, b Medium, c High, x explore mode and the clay screen
def pack_list():
    if INLINE:return ''
    first={'cast','card','people','stage','boss','title','menu','mus','sfx','step','hero','villain','an'};second={'three','land','house','lamp','weapon','perk','relax','wx','ambience','fire','smooth','falcon','pixie'};rows=[]
    for f in sorted(used):
        k=re.split(r'[-.]',f)[0];x=(f.startswith('clay') or f.startswith('snd-clay') or 'scenes' in f) and 'boy' not in f and 'girl' not in f and 'bike' not in f and 'kids' not in f
        g='x' if x else 'b' if 'clay' in f else 'a' if k in first and f.startswith('cast') is False or f.startswith('cast') and f.endswith('.webp') else 'b' if k in second else 'c'
        rows.append(['assets/'+f,(out_dir/f).stat().st_size,g])
    b=J(rows).encode();fn=f'pack.{hashlib.sha1(b).hexdigest()[:10]}.json';used.add(fn)
    if not (out_dir/fn).exists():(out_dir/fn).write_bytes(b)
    return 'assets/'+fn
data+='const PACK_URL='+J(pack_list())+';\n'
# after the list: a new line in the changelog must not make everybody's download count as old
data+='const CHANGELOG_URL='+J(changelog_js())+';\n'
js=data+(root/'sounds'/'dayrim-voices.js').read_text()+'\n'+''.join((root/'src'/f).read_text()+'\n' for f in ['rig.js','kits.js','game.js','versus.js','pieces.js','perks.js','render.js','weather.js','guide.js','bigmap.js','monsters.js','story-map.js','story-data.js','story.js','net.js','effects3d.js','houses.js','pov.js','povhud.js','abguide.js','select.js','smooth.js','relax.js','clay.js','claymoves.js','explore.js','pack.js','settings.js','phonepick.js','views.js','arena.js','vslobby.js','homeapp.js','armory.js','perkshow.js','kitshow.js','ui.js'])
page=(root/'src/page.html').read_text()
assert '/*GAME*/' in page
out=page.replace('/*GAME*/','(()=>{\n"use strict";\n'+js+'})();')
target=root/('dayrim-inline.html' if INLINE else 'dayrim.html')
target.write_text(out)
if not INLINE:
    # Remove assets the page no longer links to, so old versions don't pile up
    for f in out_dir.iterdir():
        if f.name not in used:f.unlink()
    size=sum((out_dir/f).stat().st_size for f in used)
    print(f'built {target.name} {len(out)//1024} KB, plus {len(used)} files in assets/ ({size//1024} KB, loaded as needed)')
else:print(f'built {target.name} {len(out)//1024} KB (everything inline)')
