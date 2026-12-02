#!/usr/bin/env python3
"""Turns the owner's weather recordings in ../ASSETS/audio into small, seamless loops the game embeds (macOS afconvert).
Each loop is cut to a useful length, its end is cross-faded into its start, and it is brought to one loudness, so the
game's mix (AMB_LEVEL in src/ui.js) is the only place that decides how loud each weather is. The originals are never
changed. Run from the game folder: python3 tools/make_weather_sfx.py"""
import array,math,os,subprocess,tempfile,wave
A='../ASSETS/audio/';O='sprites/sfx/';RATE=44100
# output name: (source, start second, length in seconds or None for all of it, cross-fade, loudness in dB, bitrate)
JOBS={'wx-wind':('soudn windy.ogg',20,44,3,-24,56000),'wx-night':('sound night.mp3',0,None,1.2,-26,64000),
 'wx-rain-low':('sound rain low.ogg',0,None,2,-27,56000),'wx-rain-medium':('sound rain medium.ogg',0,None,2,-25,64000),
 'wx-rain-high':('sound rain high.ogg',0,32,2,-23,64000),'wx-snow':('sound snow.mp3',30,40,3,-28,56000),'wx-thunder':('sound thunder.wav',0,None,0,-20,64000)}
def samples(path):
    # afconvert writes stereo as an 'extensible' WAV, which the wave module of older Pythons will not open
    b=open(path,'rb').read();p=12
    while b[p:p+4]!=b'data':p+=8+int.from_bytes(b[p+4:p+8],'little')+(b[p+4]&1)
    n=int.from_bytes(b[p+4:p+8],'little');return array.array('h',b[p+8:p+8+n//4*4])
for name,(src,start,length,fade,db,rate) in JOBS.items():
    with tempfile.TemporaryDirectory() as d:
        w=d+'/a.wav';subprocess.run(['afconvert','-f','WAVE','-d',f'LEI16@{RATE}','-c','2',A+src,w],check=True)
        s=samples(w)
        n=len(s)//2;thr=40
        # leave out the silence at both ends
        i=0
        while i<n-1 and abs(s[2*i])<thr and abs(s[2*i+1])<thr:i+=1
        j=n-1
        while j>i and abs(s[2*j])<thr and abs(s[2*j+1])<thr:j-=1
        i=max(i,int(start*RATE));j=min(j,i+int(length*RATE)) if length else j
        x=[v/32768 for v in s[2*i:2*j]];m=len(x)//2
        if fade:
            k=int(fade*RATE)
            for q in range(k):
                a=q/k;up,dn=math.sin(a*math.pi/2),math.cos(a*math.pi/2)
                for c in (0,1):x[2*q+c]=x[2*q+c]*up+x[2*(m-k+q)+c]*dn
            x=x[:2*(m-k)]
        rms=math.sqrt(sum(v*v for v in x)/len(x));peak=max(map(abs,x));g=min(10**(db/20)/rms,.89/peak)
        out=array.array('h',(int(max(-1,min(1,v*g))*32767) for v in x))
        with wave.open(d+'/b.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(RATE);f.writeframes(out.tobytes())
        subprocess.run(['afconvert','-f','m4af','-d','aac','-b',str(rate),d+'/b.wav',O+name+'.m4a'],check=True)
        print(f'{name}: {len(out)/2/RATE:.1f} s, was {20*math.log10(rms):.1f} dB, gain {20*math.log10(g):+.1f} dB, {os.path.getsize(O+name+".m4a")//1024} kB')
