#!/usr/bin/env python3
"""Pictures of the owner's 3D perk effects for Classic 2D and Pixel 3D, made by tools/perk-pictures.html.

    python3 game/tools/perks3d.py [HexShield ...]     writes game/sprites/perks/fx/<perk>.png and .json, then run build.py

It serves game/ to a hidden Chrome (CHROME names another one) and stops both when it is done."""
import base64,functools,http.server,json,shutil,sys,tempfile,threading,time
from landscapes import Page,ROOT
# how much of the ground round the feet each needs, in units: how wide, how tall, how far down the feet are, and, where it isn't the middle, how far to the right. The well's last
# number is units a metre: its ring lies 98 units from the middle in the rules and 1.7 m in the model
SIZE={'HexShield':(104,124,98),'ZoomWheel':(140,124,92),'CloverWell':(232,266,146,116,57.6),'LaneSpring':(170,124,92),'SlipKey':(170,124,92),'DizzyStar':(110,134,108),
      'BlitzMetronome':(108,112,82),'PrismLens':(300,76,74,20),'TurtleGuard':(80,96,72),'FrostGlobe':(196,156,110)}
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
if __name__=='__main__':
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=srv.serve_forever,daemon=True).start()
    tmp=tempfile.mkdtemp(prefix='dayrim-perks-');p=Page(9473,900,300,tmp);out=ROOT/'sprites'/'perks'/'fx';out.mkdir(parents=True,exist_ok=True)
    try:
        p.call('Page.navigate',url='http://127.0.0.1:%d/tools/perk-pictures.html'%srv.server_port)
        for _ in range(60):
            time.sleep(.5)
            if p.ev('window.READY')==1:break
        else:sys.exit('the page did not start: '+str(p.ev('document.body.innerText')))
        for i in sys.argv[1:] or SIZE:
            p.ev("window.OUT=0;make('%s',%s).then(v=>{OUT=v},e=>{OUT='x'+e.stack});0"%(i,','.join(map(str,SIZE[i]))))
            for _ in range(120):
                time.sleep(.25);u=p.ev('window.OUT')
                if u:break
            if not str(u).startswith('{'):sys.exit(str(u))
            d=json.loads(u);b=base64.b64decode(d['png'].split(',',1)[1]);(out/(i+'.png')).write_bytes(b);(out/(i+'.json')).write_text(json.dumps(d['info'],separators=(',',':')))
            print(i,len(b)//1024,'KB',d['info'],'reaches',d['box'],'of',d['info']['w'],d['info']['h'])
    finally:p.p.terminate();p.p.wait();srv.shutdown();shutil.rmtree(tmp,ignore_errors=True)
