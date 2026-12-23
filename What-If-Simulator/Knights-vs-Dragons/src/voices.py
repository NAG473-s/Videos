"""Generate the English performances locally from KittenTTS Mini 0.8."""
from pathlib import Path

import numpy as np, soundfile as sf, json, hashlib, textwrap
from scipy import signal
from kittenml import KittenTTSOnnx
out=Path('build')
out.mkdir(exist_ok=True)
import sys
nameplate=sys.argv[1]
reel='script' if nameplate=='Crossing' else nameplate
out=Path('build')/nameplate
out.mkdir(exist_ok=True)
sr=24000
length=540 if reel=='script' else 30
voices={'C':('Jasper',1.06,1.008),'N':('Luna',1.075,.976)}
model=None
env={r:np.zeros(length*24+1) for r in voices}
dialogue=np.zeros(length*sr,dtype='f')
captions=[]
def stamp(t):
    x=round(1000*t)
    return '00:%02d:%02d,%03d'%(x//60000,(x//1000)%60,x%1000)
lines=[l.split('|') for l in Path('src/'+reel+'.txt').read_text().splitlines() if l and not l.startswith('#')]
for k,(t,r,line,*alt) in enumerate(lines):
    t=float(t)
    gap=(float(lines[k+1][0]) if k+1<len(lines) else length)-t
    name,speed,pitch=voices[r]
    text=alt[0] if alt else line
    cache=out/(hashlib.sha256(str((name,speed,text)).encode()).hexdigest()[:16]+'.wav')
    if not cache.exists():
        if not model:
            import onnxruntime as ort
            model=KittenTTSOnnx('./build',backend='cpu')
            cfg=ort.SessionOptions()
            cfg.inter_op_num_threads=1
            cfg.intra_op_num_threads=1
            model.model.session=ort.InferenceSession('build/kitten_tts_mini_v0_8.onnx',sess_options=cfg,providers=['CPUExecutionProvider'])
        a=model.generate(text,voice=name,speed=speed)
        sf.write(cache,a,sr,subtype='FLOAT')
    a=sf.read(cache)[0]
    voiced=np.where(abs(a)>.007)[0]
    a=a[max(0,voiced[0]-1550):voiced[-1]+2600]
    if pitch!=1: a=signal.resample_poly(a,100,round(100*pitch))
    a=signal.sosfilt(signal.butter(2,80,fs=sr,btype='high',output='sos'),a)
    a=np.tanh(.148*a/(np.sqrt(np.mean(a*a))+1e-6))*.8
    a[:240]*=np.linspace(0,1,240)
    a[-480:]*=np.linspace(1,0,480)
    sec=len(a)/sr
    if sec>gap-.18:
        print('TIGHT',t,r,round(sec,2),gap)
        a=signal.resample(a,round(sr*(gap-.19)))
        sec=len(a)/sr
    assert sec>0.22 and sec<gap
    print('OVERLAP' if sec>gap-.18 else 'ok',t,r,round(sec,2),round(gap-sec,2),line)
    cut=round(t*sr)
    dialogue[cut:cut+len(a)]+=a
    for j in range(len(a)//1000):
        env[r][round(t*24)+j]=min(1,np.linalg.norm(a[j*1000:(j+1)*1000])/4)
    captions.append(f'{k+1}\n{stamp(t)} --> {stamp(t+min(gap-.08,max(1.05,sec+.18)))}\n'+textwrap.fill(line,38,break_on_hyphens=False)+'\n')
Path('film/'+nameplate+'.en.srt').write_text('\n'.join(captions))
(out/'talk.json').write_text(json.dumps({r:np.round(a,2).tolist() for r,a in env.items()}))
sf.write(out/'dialogue.wav',dialogue,sr,subtype='FLOAT')
