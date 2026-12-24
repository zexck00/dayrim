#!/usr/bin/env python3
"""Pictures of the castle, the barracks and the watchtower for Classic 2D and Pixel 3D (Z-295), made from Voxel's own buildings by tools/house-pictures.html.

    python3 game/tools/houses.py [name ...]      writes game/sprites/houses/<name>.webp and houses.json, then run build.py

Run it again after a change to three/castle.js or to the barracks' furniture (PC_ROOMS in src/pieces.js). It needs a built dayrim.html (for the furniture's
files), serves game/ to a hidden Chrome (CHROME names another one) and stops both when it is done.
"""
import base64,functools,http.server,json,shutil,sys,tempfile,threading,time
from landscapes import Page,ROOT
OUT=ROOT/'sprites'/'houses'
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
if __name__=='__main__':
    OUT.mkdir(exist_ok=True);srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=srv.serve_forever,daemon=True).start()
    tmp=tempfile.mkdtemp(prefix='dayrim-houses-');p=Page(9470,900,700,tmp);err=[]
    try:
        p.call('Page.navigate',url='http://127.0.0.1:%d/tools/house-pictures.html'%srv.server_port)
        for _ in range(60):
            time.sleep(.5)
            if p.ev('window.READY')==1:break
        else:sys.exit('the page did not start: '+str(p.ev('document.body.innerText')))
        f=OUT/'houses.json';all_=json.loads(p.ev('JSON.stringify(window.JOBS)'));meta=json.loads(f.read_text()) if f.exists() else {}
        for n in sys.argv[1:] or all_:
            r=json.loads(p.ev('make(%s)'%json.dumps(n)))
            if 'err' in r:err.append(n+': '+r['err']);continue
            b=base64.b64decode(r['url'].split(',',1)[1]);(OUT/(n+'.webp')).write_bytes(b);meta[n]=r['meta'];print(n,r['size'],len(b)//1024,'KB',len(r['meta'].get('in',[])),len(r['meta'].get('out',[])),flush=True)
        f.write_text(json.dumps({k:meta[k] for k in all_ if k in meta},separators=(',',':'))+'\n')
    finally:p.p.terminate();p.p.wait();srv.shutdown();shutil.rmtree(tmp,ignore_errors=True)
    if err:sys.exit('\n'.join(err))
