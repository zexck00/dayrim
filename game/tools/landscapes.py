#!/usr/bin/env python3
"""Takes the wide pictures behind the title and the modes screen (Z-263): two views of each stage, from the game itself, with nobody in them.

    python3 game/tools/landscapes.py [stage ...]      writes game/sprites/landscapes/land-<stage>-<a|b>.webp, then run build.py

It starts its own server on a spare port and a hidden Chrome (CHROME names another one), stands a level camera at one point, turns it a few degrees
at a time and joins the middle of each picture into one strip on a cylinder: sliding the strip sideways is then exactly a camera that turns.
"""
import base64,json,math,os,shutil,socket,struct,subprocess,sys,tempfile,threading,time,urllib.request
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent;OUT=ROOT/'sprites'/'landscapes'
CHROME=os.environ.get('CHROME','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
H,FOV,STEP,LAP=1080,52,10,2.5# height, the lens (degrees up and down), degrees a picture, degrees the pictures share
F=H/2/math.tan(math.radians(FOV/2))
# stage: the hour, then two views (what it stands by, to the east and south of it, where the middle looks in radians (0 east, -1.57 north), how far round in degrees)
VIEWS={1:(9,('fall',60,520,-1.45,230),('home',-420,420,-.55,230)),2:(10,('fall',60,520,-1.4,230),('safe',520,640,-1.9,215)),3:(17,('fall',430,1180,-1.8,220),('safe',-700,420,-.6,220)),
 4:(18.9,('safe',-560,500,-.35,215),('home',-420,420,-.5,215)),5:(6,('fall',60,520,-1.1,230),('safe',-700,420,-.6,220)),6:(11,('fall',60,520,-1.2,230),('home',-250,480,-1.0,230)),
 7:(17.4,('fall',60,520,-1.3,230),('home',-420,420,-.7,230)),8:(17.7,('fall',60,520,-1.4,220),('safe',-700,420,-.8,215)),9:(19.2,('home',-420,420,-.9,220),('safe',-700,420,-.7,215)),10:(17.5,('fall',60,520,-1.1,230),('safe',520,640,-1.8,220))}
class Page:
    """a hidden Chrome over its devtools socket"""
    def __init__(s,port,w,h,tmp):
        s.p=subprocess.Popen([CHROME,'--headless=new','--user-data-dir='+tmp,'--no-first-run','--hide-scrollbars','--remote-debugging-port=%d'%port,'--window-size=%d,%d'%(w,h),'about:blank'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        for _ in range(80):
            try:t=[x for x in json.load(urllib.request.urlopen('http://127.0.0.1:%d/json'%port)) if x['type']=='page'][0];break
            except Exception:time.sleep(.25)
        s.s=socket.create_connection(('127.0.0.1',port),120);s.s.sendall(('GET %s HTTP/1.1\r\nHost: 127.0.0.1:%d\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\nSec-WebSocket-Version: 13\r\n\r\n'%(t['webSocketDebuggerUrl'].split(str(port),1)[1],port)).encode())
        s.f=s.s.makefile('rb');s.n=0
        while s.f.readline().strip():pass
        s.call('Emulation.setDeviceMetricsOverride',width=w,height=h,deviceScaleFactor=1,mobile=False)
    def call(s,m,**a):
        s.n+=1;b=json.dumps({'id':s.n,'method':m,'params':a}).encode();k=b'land';L=len(b)
        s.s.sendall(b'\x81'+(bytes([128|L]) if L<126 else bytes([254])+struct.pack('>H',L) if L<65536 else bytes([255])+struct.pack('>Q',L))+k+bytes(c^k[i%4] for i,c in enumerate(b)))
        while 1:
            buf=b''
            while 1:
                a0,b0=s.f.read(2);l=b0&127;l=struct.unpack('>H',s.f.read(2))[0] if l==126 else struct.unpack('>Q',s.f.read(8))[0] if l==127 else l;buf+=s.f.read(l)
                if a0&128:break
            r=json.loads(buf)
            if r.get('id')==s.n:return r.get('result',r)
    def ev(s,e):r=s.call('Runtime.evaluate',expression=e,awaitPromise=True,returnByValue=True);return r['result'].get('value',r.get('exceptionDetails',{}).get('exception',{}).get('description'))
# nobody in the world, nothing over the picture, and the third-person camera standing where the hidden hero stands
SETUP="""(()=>{const D=__dayrim;window.DAYRIM_GFX=Object.assign(window.DAYRIM_GFX||{},{vxRes:1,noBugs:1});const sp=document.getElementById('splash');if(sp)sp.classList.add('gone');document.querySelectorAll('#modes,#ov').forEach(e=>e.hidden=true);D.newRun('Detective');if(%d>1)D.enterStage(%d);D.setMode('play');
document.querySelectorAll('.screen>*').forEach(e=>{if(e.id!=='fx3')e.style.visibility='hidden'});const K=D.tpK;K.zL.fill(3);K.zPz.fill(110);K.zTop.fill(0);K.duck=0;K.zFov.fill(%f);window.SP=null;
const f=()=>{const g=D.state;if(g.p){g.enemies=[];g.enemies.push=()=>0;/* one who comes in the very frame would be in the picture */g.npcs=[];g.side=[];g.fauna=[];g.spawnT=g.villT=1e9;g.p.inv=9;g.p.hp=g.p.s.maxHp;g.p.respawnT=9;g.banner=null;g.texts.length=0;g.drops&&(g.drops.length=0);g.hour=%f;if(g.wx)g.wx.k='sun';if(window.SP){g.p.x=SP[0];g.p.y=SP[1];D.tp.yaw=SP[2];D.tp.pitch=D.tp.el=0}}requestAnimationFrame(f)};f();return 0})()"""
AT="JSON.stringify((()=>{const g=__dayrim.state,f=g.w.fall;return{fall:f?[(f.x+.5)*40,(f.face+.5)*40]:[g.safe.x,g.safe.y],safe:[g.safe.x,g.safe.y],home:[g.bk.x,g.bk.y]}})())"
# one picture into the strip: every column of the strip looks one way, so it takes the column of the flat picture that looks there, stretched by 1/cos
ADD="""new Promise(ok=>requestAnimationFrame(()=>{/* in the frame it was drawn in: the canvas is empty afterwards */const c=document.getElementById('fx3'),S=window.STRIP,F=%f,H=%d,lap=%f,at=%f,wide=%f,first=%d,k=c.height/H,t=document.createElement('canvas'),n=Math.round((wide+lap)*F),X=Math.round((at-(wide+lap)/2)*F);t.width=n;t.height=H;const g=t.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,n,H);
for(let i=0;i<n;i++){const a=(i+.5)/F-(wide+lap)/2,h=H/Math.cos(a);g.drawImage(c,c.width/2+Math.tan(a)*F*k-.5,(c.height-c.height)/2,1,c.height,i,(H-h)/2,1,h)}
if(!first){const m=g.createLinearGradient(0,0,lap*F,0);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(1,'#000');g.globalCompositeOperation='destination-in';g.fillStyle=m;g.fillRect(0,0,n,H)}
S.getContext('2d').drawImage(t,X+S.width/2,0);ok([c.width,c.height].join())}))"""
def stage(n,at,err):
    hour,*views=VIEWS[n];tmp=tempfile.mkdtemp(prefix='dayrim-land-');port=18900+n
    srv=subprocess.Popen(['node',str(ROOT/'server'/'index.js')],env=dict(os.environ,PORT=str(port),HOST='127.0.0.1',DATA_DIR=tmp+'/data'),stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);p=None
    try:
        time.sleep(1.5);p=Page(9500+n,560,H,tmp+'/chrome');p.call('Page.navigate',url='http://127.0.0.1:%d/'%port);time.sleep(1.5);p.ev("localStorage.setItem('dayrim-gfx','voxel');localStorage.setItem('dayrim-cam','3');0")
        p.call('Page.navigate',url='http://127.0.0.1:%d/'%port);time.sleep(2.5);p.ev(SETUP%(n,n,math.radians(FOV),hour));time.sleep(2.5);A=json.loads(p.ev(AT))
        for tag,(what,dx,dy,mid,wide) in zip('ab',views):
            x,y=A[what][0]+dx,A[what][1]+dy;N=math.ceil(wide/STEP);W=round(math.radians(wide)*F)
            p.ev("window.SP=[%f,%f,%f];window.STRIP=document.createElement('canvas');STRIP.width=%d;STRIP.height=%d;0"%(x,y,mid,W,H));time.sleep(2)
            for i in range(-1,N):# the first turn only loads what stands there
                off=math.radians((max(0,i)-(N-1)/2)*STEP);p.ev("SP[2]=%f;0"%(mid+off))
                for _ in range(30):
                    time.sleep(.2 if i>=0 else .7)
                    if p.ev("(()=>{const l=__dayrim.fx3.layer;return l&&l.pieceInfo?l.pieceInfo().waiting:9})()")==0:break
                time.sleep(.25)
                if i>=0:size=p.ev(ADD%(F,H,math.radians(LAP),off,math.radians(STEP),i==0))
            b=p.ev("STRIP.toDataURL('image/webp',.8)");(OUT/('land-%d-%s.webp'%(n,tag))).write_bytes(base64.b64decode(b.split(',',1)[1]));print(n,tag,what,size,W,'x',H,len(b)*3//4//1024,'KB',flush=True)
    except Exception as e:err.append('stage %d: %r'%(n,e))
    finally:
        if p:p.p.terminate();p.p.wait()
        srv.terminate();srv.wait();shutil.rmtree(tmp,ignore_errors=True)
if __name__=='__main__':
    OUT.mkdir(exist_ok=True);todo=[int(a) for a in sys.argv[1:]] or list(VIEWS);err=[]
    while todo:
        T=[threading.Thread(target=stage,args=(n,i,err)) for i,n in enumerate(todo[:4])];todo=todo[4:];[t.start() for t in T];[t.join() for t in T]
    if err:sys.exit('\n'.join(err))
