#!/usr/bin/env python3
"""Grava os temas de temas.js en musica/*.mp3. Precisa node, fluidsynth, ffmpeg, numpy, scipy e o banco FluidR3_GM (licenza MIT).
   Uso: python3 tools/musica/gravar.py [tema ...]"""
import json,os,struct,subprocess,sys,tempfile,random
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';SR=44100
T=json.loads(subprocess.check_output(['node',os.path.join(R,'tools/musica/temas.js')]))
# instrumento: (programa GM, volume, oitavas)
IN=dict(vibra=(11,112,0),frauta=(73,96,0),nylon=(24,74,0),acordeon=(21,92,0),pan=(114,104,0),marimba=(12,118,0),uke=(24,66,12),twang=(27,124,0),jazz=(26,124,0),celesta=(8,127,0),piano=(0,92,0),harpa=(46,92,0),
 harmonica=(22,70,0),asubio=(78,70,0),banxo=(105,72,0),saxo=(66,100,-1),clarinete=(71,92,-1),taberna=(3,76,0),corno=(60,100,0),caixam=(10,120,0),gaita=(109,84,-1),ronco=(109,24,0),fagot=(70,100,0),shaku=(77,92,0),koto=(107,92,0),
 oboe=(68,92,0),doce=(74,100,0),trompeta=(56,84,0),metais=(61,52,0),cadrada=(80,58,0),serra=(81,46,0),cadr2=(80,34,0),baixo8=(38,62,0),
 clave=(6,96,0),coro=(52,62,0),corda=(48,78,0),pizz=(45,92,0),contra=(32,108,0),almofada=(89,54,0))
MEL={'vibra','frauta','acordeon','pan','twang','celesta','piano','clave','coro','corda','oboe','doce','trompeta','cadrada','serra','harmonica','asubio','saxo','clarinete','corno','caixam','gaita','fagot','shaku'}
BAT=dict(kik=(36,62),shk=(82,58),esc=(42,40),rim=(37,58),cog=(75,46),oso=(75,40),bon=(60,64),con=(64,70),cas=(83,54),caixa=(38,46),pand=(54,50),tam=(41,58),pal=(39,46),zafra=(56,20),lata=(67,40),prato=(49,40),bloco=(76,48),bloco2=(77,48),tri=(81,40),bombo=(41,44),taiko=(41,84))
def var(n):
    b=[n&127];n>>=7
    while n:b.append(n&127|128);n>>=7
    return bytes(reversed(b))
def midi(ev,f):
    # 1 tic = 1 ms
    E=[];can={};N3=len(ev)//3
    for j,(t,i,m,d,v,x) in enumerate(ev):
        r=random.Random(j%N3) # o mesmo desaxuste humano en cada volta
        if i in('theremin','onda'):continue
        if i in BAT:
            n,q=BAT[i];t+=r.uniform(-.004,.006);E+=[(t,1,bytes([0x99,n,min(127,int(q*v*r.uniform(.86,1.08)))])),(t+.1,0,bytes([0x89,n,0]))];continue
        k=(i,round(x,2))
        if k not in can:
            c=[a for a in range(16) if a!=9][len(can)];can[k]=c;p,vol,_=IN[i]
            if abs(x)>.15:vol*=.8
            E+=[(-1,1,bytes([0xC0|c,p])),(-1,1,bytes([0xB0|c,7,int(vol)])),(-1,1,bytes([0xB0|c,10,int(64+x*60)])),(-1,1,bytes([0xB0|c,91,46]))]
        c=can[k];m+=IN[i][2];lead=abs(x)<.1
        t+=r.uniform(-.004,.005);E+=[(t,1,bytes([0x90|c,m,max(1,min(127,int((98 if lead else 78)*v**.75*r.uniform(.94,1.05))))])),(t+max(.06,d-.012),0,bytes([0x80|c,m,0]))]
    E=[(max(0,int((t+1)*1000)),o,b) for t,o,b in E];E.sort(key=lambda e:e[:2]);tr=b'\0\xff\x51\x03'+struct.pack('>I',1000000)[1:];a=0
    for t,_,b in E:tr+=var(t-a)+b;a=t
    tr+=var(3000)+b'\xff\x2f\0';open(f,'wb').write(b'MThd'+struct.pack('>IHHH',6,0,1,1000)+b'MTrk'+struct.pack('>I',len(tr))+tr)
def theremin(ev,n):
    # seno con portamento e vibrato: un theremin de verdade é case iso
    o=np.zeros(n);f0=None
    for t,i,m,d,v,x in sorted(e for e in ev if e[1]=='theremin'):
        f=440*2**((m-69)/12);N=int((d+.16)*SR);k=np.arange(N)/SR;g=f0 if f0 and v>.5 else f;fr=g*(f/g)**np.clip(k/.13,0,1)*2**(np.sin(2*np.pi*5.7*k)*np.clip((k-.12)/.3,0,1)*28/1200)
        ph=2*np.pi*np.cumsum(fr)/SR;w=np.sin(ph)+.16*np.sin(2*ph)+.05*np.sin(3*ph);e=np.clip(k/.07,0,1)*np.clip((d+.16-k)/.16,0,1);a=int((t+1)*SR);o[a:a+N]+=(w*e*v)[:max(0,n-a)]
        if v>.5:f0=f
    return o
def ondas(ev,n):
    r=np.random.default_rng(4);o=np.zeros(n)
    for t,i,*_ in ev:
        if i!='onda':continue
        N=int(3.8*SR);k=np.arange(N)/SR;w=sosfilt(butter(2,[300,1500],'band',fs=SR,output='sos'),r.standard_normal(N))*np.sin(np.pi*np.clip(k/3.8,0,1))**2;a=int((t+1)*SR);o[a:a+N]+=w[:max(0,n-a)]
    return o
DUR={}
fd=os.path.join(R,'data/musica.json')
if os.path.exists(fd):DUR=json.load(open(fd))
for k in sys.argv[1:] or T:
    q=T[k];dur=q['dur'];ev=q['ev']+[[t,'marimba',*x] for t,i,*x in q['ev'] if i=='pan']+[[t,'jazz',*x] for t,i,*x in q['ev'] if i=='twang']+[[t,'oboe',x[0]-12,*x[1:]] for t,i,*x in q['ev'] if i=='gaita'];tmp=tempfile.mkdtemp()
    # tócase tres veces seguidas e quédase a segunda: así o bucle xa leva a cola do final e non ten costura
    E=[[t+n*dur,*x] for n in range(3) for t,*x in ev];midi(E,tmp+'/a.mid')
    subprocess.run(['fluidsynth','-ni','-q','-g','.5','-r',str(SR),'-o','synth.reverb.room-size=0.55','-o','synth.reverb.level=0.5','-o','synth.chorus.active=0','-F',tmp+'/a.wav',SF,tmp+'/a.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    _,x=wavfile.read(tmp+'/a.wav');x=x.astype(float)/32768;n=len(x);ref=np.sqrt((x**2).mean())
    for f,g in((theremin,.9),(ondas,.42)):
        y=f(E,n);s=np.sqrt((y**2).mean())
        if s>0:
            y=y*(ref*g/s);z=np.stack([y,y],1)
            if f is theremin:
                for dl,gg in((.031,.22),(.067,.18),(.113,.14),(.19,.1),(.29,.07)):
                    a=int(dl*SR);z[a:,0]+=y[:-a]*gg;a+=int(.009*SR);z[a:,1]+=y[:-a]*gg
            x+=z
    x=sosfilt(butter(2,45,'high',fs=SR,output='sos'),x,axis=0);N=round(dur*SR);a=round((1+dur)*SR);y=x[a:a+N].copy()
    # o final fúndese co que soa xusto antes do principio, e o ficheiro leva un anaco de máis por cada lado: calquera corte de N mostras encaixa
    F=int(.05*SR);w=np.linspace(0,1,F)[:,None];y[-F:]=y[-F:]*(1-w)+x[a-F:a]*w;y=np.vstack([y[-int(.12*SR):],y,y[:int(.4*SR)]])
    y*=.1/np.sqrt((y**2).mean());y=np.where(abs(y)>.6,np.sign(y)*(.6+.35*np.tanh((abs(y)-.6)/.35)),y)
    wavfile.write(tmp+'/b.wav',SR,(y*32767).astype(np.int16));os.makedirs(R+'/musica',exist_ok=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp+'/b.wav','-c:a','libmp3lame','-b:a','80k','-joint_stereo','1',f'{R}/musica/{k}.mp3'],check=True)
    DUR[k]=round(dur,5);print(k,f'{dur:.1f}s',os.path.getsize(f'{R}/musica/{k}.mp3')//1024,'KB pico %.2f'%abs(y).max())
json.dump(DUR,open(fd,'w'))
