"""Measure word-group envelopes from the two recorded Sound performances."""
from pathlib import Path
import numpy as np
import soundfile as sf
import json,textwrap
R=24000
def data(n):
    v,sr=sf.read('build/audio/'+n+'.wav',dtype='float32')
    assert sr==48000
    return v.mean(1).reshape(-1,2).mean(1)
def fmt(t):
    m=round(1000*t)
    return f'{m//3600000:02}:{m//60000%60:02}:{m//1000%60:02},{m%1000:03}'
def rows(name):
    for line in Path('src/'+name+'.txt').read_text().splitlines():
        s,r,t=line.split('|')
        yield int(s),r,t
def make(title,names):
    chief=data(title+'C')
    chief_lines=[t for s,r,t in rows(title) if r=='C']
    narr=np.concatenate([data(title+str(j)) for j in range(6)])
    shorts=data(title+'Short');i=0
    lips={}
    for name in names:
        cues=[];amps=[];voice=[];stats=[]
        for s,r,t in rows(name):
            if r=='C':audio=chief;pos=5*chief_lines.index(t)
            elif name==title:audio=narr;pos=s
            else:audio=shorts;pos=i*5;i+=1
            q=audio[pos*R:(pos+5)*R].copy()
            e=np.sqrt(np.mean(q.reshape(500,-1)**2,axis=1))
            idx=np.where(e>max(e.max()*.028,.00075))[0]
            a,b=max(0,idx[0]*.01-.075),min(4.96,idx[-1]*.01+.16)
            if a==0 or b>=4.96 or b-a<1: print('Inspect',name,s,a,b)
            txt='\n'.join(textwrap.wrap(t,width=max(36,(len(t)+1)//2+4),break_on_hyphens=False))
            cues.append(f'{len(cues)+1}\n{fmt(s+a)} --> {fmt(s+b)}\n{txt}\n\n')
            q[:300]*=np.linspace(0,1,300); q[-300:]*=np.linspace(1,0,300)
            q*=.12/max(.001,np.sqrt(np.mean(q[int(a*R):int(b*R)]**2)))
            voice.append(q)
            strength=np.sqrt(np.mean(q.reshape(60,-1)**2,axis=1))
            amps.extend(np.minimum(strength*5.7,1).round(2).tolist() if r=='C' else [0]*60)
            stats.append([s,r,round(float(a),2),round(float(b),2)])
        lips[name]=[round(v,2) for v in amps]
        base=Path('build')/name
        base.mkdir(exist_ok=True)
        sf.write(base/'dialogue.wav',np.concatenate(voice),R,subtype='FLOAT')
        (base/'timings.json').write_text(json.dumps(stats))
        Path('film/'+name+'.en.srt').write_text(''.join(cues)[:-1])
    Path('src/'+title+'-lips.json').write_text(json.dumps(lips,separators=(',',':'))+'\n')
if __name__=='__main__':
    import sys
    for team in [['Blackout','Start','Middle','Pass'],['Island','Wave','Bridge','Raft']]:
        if len(sys.argv)==1 or team[0] in sys.argv:make(team[0],team)
