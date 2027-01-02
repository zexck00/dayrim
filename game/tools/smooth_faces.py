#!/usr/bin/env python3
"""The faces of the smooth heroes for the hero selection, taken from their 3D bodies by tools/smooth-faces.html.

    python3 game/tools/smooth_faces.py [falcon-ex ...]     writes game/sprites/smooth/<hero>-face.webp, then run build.py

It serves game/ to a hidden Chrome (CHROME names another one) and stops both when it is done."""
import base64,functools,http.server,shutil,sys,tempfile,threading,time
from landscapes import Page,ROOT
from perks3d import Quiet
if __name__=='__main__':
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=srv.serve_forever,daemon=True).start()
    tmp=tempfile.mkdtemp(prefix='dayrim-faces-');p=Page(9474,600,300,tmp)
    try:
        p.call('Page.navigate',url='http://127.0.0.1:%d/tools/smooth-faces.html'%srv.server_port)
        for _ in range(60):
            time.sleep(.5)
            if p.ev('window.READY')==1:break
        else:sys.exit('the page did not start: '+str(p.ev('document.body.innerText')))
        for i in sys.argv[1:] or ('falcon-ex','mirror-jester','june-ranger','ivy','selene','ember'):
            p.ev("window.OUT=0;make('%s').then(v=>{OUT=v},e=>{OUT='x'+e.stack});0"%i)
            for _ in range(80):
                time.sleep(.25);u=p.ev('window.OUT')
                if u:break
            if not str(u).startswith('data:image/webp'):sys.exit(str(u))
            b=base64.b64decode(u.split(',',1)[1]);(ROOT/'sprites'/'smooth'/(i+'-face.webp')).write_bytes(b);print(i,round(len(b)/1024,1),'KB')
    finally:p.p.terminate();p.p.wait();srv.shutdown();shutil.rmtree(tmp,ignore_errors=True)
