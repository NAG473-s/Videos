"""Edit and mix existing Sound recordings. No synthesis or model calls."""
import numpy as np
from pathlib import Path
import soundfile as sf
from scipy.signal import butter,sosfilt
import json
from functools import lru_cache

R=24000
@lru_cache
def recording(key):
    a,r=sf.read('build/audio/'+key+'.wav',dtype='float32')
    assert r==2*R
    return a.reshape(-1,2,2).mean(axis=1)
def fade(a,t):
    n=min(len(a)//2,max(1,int(t*R)))
    ramp=np.linspace(0,1,n,dtype=np.float32)[:,None]
    a[:n]*=ramp
    a[-n:]*=ramp[::-1]
def mix(name):
    folder=Path('build')/name
    dialogue,sr=sf.read(folder/'dialogue.wav',dtype='float32')
    assert sr==R
    duration=len(dialogue)//R
    music=np.zeros((len(dialogue),2),np.float32)
    effects=np.zeros_like(music)
    def clip(key,start,offset,dur,target,edge=.08):
        x=recording(key)[round(offset*R):round((offset+dur)*R)].copy()
        i=round(start*R)
        x=x[:len(music)-i]
        x*=10**(target/20)/max(np.sqrt(np.mean(x*x)),1e-5)
        fade(x,edge)
        bus=effects if key=='fx' else music
        bus[i:i+len(x)]+=x
    if name=='Ferry':
        cues=[('dark',0,0,45,-28),('pulse',43,6,47,-28),('run',88,13,70,-26),
              ('dawn',157,8,24,-30),('dark',179,18,26,-29),('pulse',203,55,47,-26),
              ('dark',248,0,55,-28),('run',300,46,41,-26),('dawn',339,55,24,-29),
              ('pulse',361,22,44,-27),('dark',403,42,33,-29),('run',434,55,34,-26),
              ('dawn',465,18,75,-28)]
    else:
        cues={'Gate':[('run',0,46,30,-26)],'Split':[('pulse',0,70,30,-26)],
              'Signal':[('dark',0,58,21,-27),('dawn',20,29,10,-26)]}[name]
    for key,s,x,d,g in cues:clip(key,s,x,d,g,1.5 if s and d>15 else .38)
    # Independent radio takes, rolled off slightly to sound closer to a headset.
    for s,r,a,b in json.loads((folder/'timings.json').read_text()):
        if r=='C':
            clip('fx',s,37,.19,-30,.01)
            clip('fx',s+min(4.68,b+.025),38.21,.31,-36,.02)
            sl=slice(s*R,(s+5)*R)
            dialogue[sl]=sosfilt(butter(2,[156,5900],fs=R,btype='bandpass',output='sos'),dialogue[sl])
    def fx(seq,o,d,g):
        for s in seq:clip('fx',s,o,d,g,.13)
    if name=='Ferry':
        fx([0,5.75,35,155,161,256,348,405,465,518,524,533],.1,6.1,-36)
        fx([3.62,161,466.4,527.8],31,4.65,-33)
        fx([22,59,65.6,111.7,148,214,238,270,314,381,430,531],19,3.8,-33)
        fx([41,46,80,89,94,105,120,125,140,183,190,208,225,230,282,290,328,366,372,389,420,426,443,454],8,5.1,-34)
        fx([74.9,300,305,365,435],25,4.55,-41)
        fx([88.7,137.7,150,178,204,241.7,263.4,338.7,395,464],16.52,1.57,-29)
    elif name=='Signal':
        fx([1.2],.1,5.5,-35);fx([5.2,21.5],25,3.3,-40)
        fx([11.4],19,3,-32);fx([15.3],8,4.4,-32);fx([27.1],31,2.88,-33)
    else:
        fx([.1,19],19,3,-32);fx([5.1,14.7],8,5,-31);fx([13.5,23.5],16.51,1.5,-28)
    # Music ducking based on the measured dialogue envelope.
    rms=np.sqrt((dialogue.reshape(-1,600)**2).mean(axis=1))
    gain=np.convolve(np.minimum(1,rms*22),np.ones(17)/17,mode='same')
    music*=np.interp(np.arange(len(music)),np.arange(len(gain))*600,1-.48*gain)[:,None]
    dialogue=sosfilt(butter(2,76,fs=R,btype='highpass',output='sos'),dialogue)
    total=dialogue[:,None]+music+effects
    total=(.833*np.tanh(total*1.52)).astype('float32')
    fade(total,.065)
    sf.write(folder/'mix.wav',total,R,subtype='PCM_24')
    print(name,len(total)/R,round(float(20*np.log10(np.sqrt(np.mean(total**2)))),2),flush=True)

for name in ['Gate','Split','Signal','Ferry']:mix(name)
