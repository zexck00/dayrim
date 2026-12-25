#!/usr/bin/env python3
"""Pictures of the owner's smooth 3D flame for the castles, watchtowers and barracks in Classic 2D and Pixel 3D (Z-318), made by tools/flame-pictures.html.

    python3 game/tools/flames3d.py      writes game/sprites/fires/flame3d.png, then run build.py

It serves game/ to a hidden Chrome (CHROME names another one) and stops both when it is done."""
import base64,functools,http.server,shutil,sys,tempfile,threading,time
from landscapes import Page,ROOT
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
if __name__=='__main__':
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=srv.serve_forever,daemon=True).start()
    tmp=tempfile.mkdtemp(prefix='dayrim-flame-');p=Page(9471,900,300,tmp)
    try:
        p.call('Page.navigate',url='http://127.0.0.1:%d/tools/flame-pictures.html'%srv.server_port)
        for _ in range(60):
            time.sleep(.5)
            if p.ev('window.READY')==1:break
        else:sys.exit('the page did not start: '+str(p.ev('document.body.innerText')))
        u=p.ev('make()')
        if not str(u).startswith('data:image/png'):sys.exit(str(u))
        b=base64.b64decode(u.split(',',1)[1]);(ROOT/'sprites'/'fires'/'flame3d.png').write_bytes(b);print(len(b)//1024,'KB')
    finally:p.p.terminate();p.p.wait();srv.shutdown();shutil.rmtree(tmp,ignore_errors=True)
