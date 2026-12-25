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
        bus=effects if key in ('fx','sea') else music
        bus[i:i+len(x)]+=x
    if name=='Blackout':
        cues=[('night',0,13,39,-27),('dark',37,11,54,-28),('run',89,17,70,-26),
              ('dawn',157,8,24,-30),('pulse',179,8,66,-28),('dark',243,0,31,-28),
              ('night',272,25,61,-27),('dark',331,38,29,-27),('pulse',358,56,52,-26),
              ('run',408,37,44,-26),('dawn',450,1,90,-28)]
    elif name=='Island':
        cues=[('reef',0,0,66,-27),('storm',64,7,90,-27),('dark',152,6,26,-29),
              ('pulse',176,23,76,-27),('reef',250,34,72,-26),('run',320,49,32,-27),
              ('dawn',350,4,36,-28),('storm',384,29,81,-26),('reef',463,31,77,-28)]
    else:
        cues={'Start':[('night',0,44,30,-27)],'Middle':[('dark',0,27,30,-27)],
              'Pass':[('run',0,46,30,-26)],'Wave':[('storm',0,57,30,-27)],
              'Bridge':[('reef',0,40,30,-26)],'Raft':[('dawn',0,24,30,-27)]}[name]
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
    def waves(seq,o,d,g):
        for s in seq:clip('sea',s,o,d,g,.26)
    if name=='Blackout':
        fx([1,35,135,240,450,518,524,533],.1,6.1,-36)
        fx([4,134,446,527],31,4.65,-33)
        fx([25,49,105,117,148,190,228,301,378,429,462],19,3.8,-33)
        fx([40,65,70,94,99,115,140,165,170,182,193,213,220,280,300,315,375,385,390,425,430],8,5.1,-34)
        fx([20],25,4.55,-41)
        fx([9,61,92,155,232,311,337,354,405,441],16.52,1.57,-29)
        waves([532],34,7,-33)
    elif name=='Island':
        waves([.1,533],34,6.5,-35)
        waves([5,12,24,38,65,85,134,165,202,235,255,345,395,428,505,521],.3,7,-33)
        waves([45,52,93,105,117,130,157,191,219,272,307,331,385,450,515],10,5.8,-33)
        waves([142,230,242,326,411,452],18.3,4.75,-31)
        waves([18,352,376,392,436,445],26,5,-33)
    elif name in ['Wave','Bridge','Raft']:
        waves([0,5,21],.1,5.5,-32)
        waves([15 if name!='Raft' else 9],18 if name!='Raft' else 26,5,-32)
        waves([25],34,5,-34)
    else:
        fx([1.2,19],19,3,-32);fx([5.1,14.7],8,5,-31);fx([13.5,23.5],16.51,1.5,-28)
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

for name in ['Start','Middle','Pass','Blackout','Wave','Bridge','Raft','Island']:mix(name)
