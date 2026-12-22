"""Original score, foley, stereo positioning and the final surround of the bridge."""
from functools import lru_cache
import numpy as np
import sys
extra="--story" in sys.argv
from scipy import signal
import soundfile as sf
S=24000
rng=np.random.default_rng(81412)
pi=np.pi
def seconds(d): return np.arange(round(S*d),dtype=np.float32)/S
def note(m):return 440*2**((m-69)/12)
def wave(t,f):return np.sin(2*pi*f*t)
def taper(t,a,r):return np.minimum(1,t/a)*np.minimum(1,np.maximum(0,(t[-1]-t)/r))
def wind(t,lo,hi):
 noise=rng.standard_normal(len(t),dtype=np.float32)
 w=signal.sosfilt(signal.butter(2,[lo,hi],fs=S,btype='bandpass',output='sos'),noise)
 return w/w.std()
def track():return np.zeros((S*300,2),dtype=np.float32)
def add(layer,at,sample,level,pan=0):
 i=round(at*S)
 if i>=len(layer):return
 n=min(len(sample),len(layer)-i)
 for ch,g in enumerate([1-pan,1+pan]):layer[i:i+n,ch]+=sample[:n]*(level*np.sqrt(g))
music,fx=track(),track()
@lru_cache(maxsize=256)
def play(m,d,part):
 t=seconds(d);f=note(m)
 if part=='strings':
  a=0
  for delta in [-.0032,0,.0027]:
   u=f*t*(1+delta)+.018*wave(t,4.35+delta*23)+.014*wave(t,.8)
   for k in range(1,8):a+=np.sin(2*pi*u*k+delta*k*134)/(k**1.5)
  return a*taper(t,.44,.49)*(.42+.09*wave(t,.61))
 if part=='brass':
  v=2*pi*f*t-.11*np.exp(-22*t)
  return np.tanh((1.6*np.sin(v)+.83*np.sin(2*v)+.45*np.sin(3*v)+.24*np.sin(5*v))*(.8+.24*wave(t,.71)))*taper(t,.13,.29)
 if part=='flute':
  z=2*pi*t*f+.1*wave(t,4.51)
  return (.86*np.sin(z)+.24*np.sin(2*z)+.045*wind(t,760,2700))*taper(t,.09,.19)
 if part=='pluck':
  return sum(wave(t,f*k)*np.exp(-t*(1.9+k*.6))/k for k in (1,2.008,3.015,4.027,6.03))*taper(t,.008,.12)
 if part=='glass':
  return sum(wave(t,f*k)*np.exp(-t*(1.35+k*.09))/k**1.15 for k in [1,2.71,4.01,5.7])*taper(t,.003,.15)
 if part=='pulse':
  return (wave(t,f)+.42*wave(t,f*2)+.32*wave(t,f*3)+.19*wave(t,f*4))*np.exp(-t*8)*taper(t,.022,.09)
def tone(at,m,d,p,l,pan=0):add(music,at,play(m,d,p),l,pan)
def drum(at,level=1,pan=0,base=49):
 t=seconds(1.6)
 p=base*t-1.6*np.exp(-t*36)
 a=(wave(p,1)+.46*wave(p,1.56))*np.exp(-t*4.8)
 a+=.29*wind(t,85,720)*np.exp(-t*12)+.14*wind(t,450,7300)*np.exp(-t*48)
 add(fx,at,a*taper(t,.001,.1),.18*level,pan)
def bell(at,f,power,pan=0,long=False):
 t=seconds(6 if long else 2.45)
 a=0
 for k,l in [(1,.94),(1.004,.32),(1.506,.33),(2.003,.46),(2.76,.36),(4.1,.19),(5.38,.22),(6.86,.19)]:
  a+=l*wave(t,k*f)*np.exp(-t*(.55+.18*k)*(1 if long else 2))
 add(fx,at,a*taper(t,.004,.26),.11*power,pan)
def whoosh(at,power=1,pan=0,d=.72):
 t=seconds(d);x=t/d
 a=(wind(t,105,1170)*.62+wind(t,1500,7200)*.18+wind(t,40,130)*.73)
 add(fx,at-.58*d,a*np.exp(-((x-.58)/.187)**2)*taper(t,.025,.08),.09*power,pan)
def shatter(at,l=1):
 t=seconds(2.2)
 a=.52*wind(t,43,123)*np.exp(-t*1.6)+.33*wind(t,164,960)*np.exp(-t*4)+.24*wind(t,1460,6300)*np.exp(-t*11)
 add(fx,at,a*taper(t,.003,.16),.32*l)
 for i in range(22):
  f=rng.uniform(193,1300);s=seconds(.19)
  a=(wave(s,f)+.74*wind(s,240,2400))*np.exp(-s*36)*taper(s,.001,.04)
  add(fx,at+rng.exponential(.43),a,.062*l,rng.uniform(-.75,.75))
def march(at,n,space,energy,pan=0):
 for j in range(n):
  drum(at+j*space,energy,pan+(-1)**j*.11,83+6*(j%2))
  bell(at+.054+j*space,738+44*(j%2),energy*.32,pan)
# Each cue is harmonized separately. The six-note bridge motif reappears in Vale's memory.
chords={'d':[38,45,53,60,64],'g':[31,43,50,58,65],'a':[33,45,52,61,64],'b':[34,41,53,57,62],'c':[36,43,52,55,62],'f':[41,48,57,60,67],'x':[37,44,55,58,64],'e':[40,47,55,58,62]}
def cue(at,length,seq,kind,gain=1):
 bar=length/len(seq)
 for i,k in enumerate(seq):
  q=at+bar*i
  ns=chords[k]
  action=kind=='battle'
  soft=kind in ['memory','light']
  for j,m in enumerate(ns):
   level=[.043,.022,.016,.018,.009][j]
   tone(q+.018*j,m,round(bar+.43,3),'strings',gain*level,[0,-.24,.31,-.42,.51][j])
  if kind in ['doom','battle','title']:
   tone(q,ns[0],round(bar,3),'brass',gain*.047)
   drum(q,.56*gain)
  if action or kind=='title':
   for j in range(8):
    tone(q+j*bar/8,ns[[1,2,1,3,1,2,4,2][j]],.43,'pulse',gain*(.057 if j%2==0 else .03),(-1)**j*.25)
   for j in ([3,4,6.5] if i%2 else [4,7]):drum(q+bar*j/8,.37*gain,(-1)**i*.26,68)
  if soft:
   for j in range(6):
    m=ns[[1,2,4,3,2,3][j]]
    tone(q+bar*j/6,m+12*(j==2),1.85,'pluck',gain*(.045 if j in [0,2] else .027),.3*sinpan(j))
  if kind=='doom':
   tone(q+bar*.48,ns[2],.54,'pulse',.033*gain,.29)
def sinpan(n):return np.sin(n*2)
def phrase(at,beat,mel,p='flute',level=.036):
 time=at
 for m,n in mel:
  if m:tone(time,m,round(n*beat+.16 if p=='flute' else 2.4,3),p,level,-.16)
  time+=beat*n
theme=[(69,1.5),(72,.5),(74,2),(76,1),(77,2),(72,1),(69,2),(67,1),(65,2),(64,1),(62,2)]
for i in range(2):
 for j in range(30):
  t=seconds(12)
  a=(wind(t,135,540)*.67+wind(t,580,1720)*.18)*taper(t,1.4,2)
  add(fx,10*j,a,.0055,(i-.5)*1.6)
if extra:
 from story_score import arrange
 arrange(cue,phrase,theme,tone,bell,whoosh,shatter,drum,march,sinpan)
else:
 cue(.15,11.8,'dbca','light',.79)
 cue(16.36,11,'dgca','light',.61)
 cue(30.16,6.45,'dbca','title',1.22)
 phrase(30.17,.392,theme,'flute',.062)
 cue(37,13.4,'dbfc','light',.71)
 cue(50.36,10,'exad','battle',.95)
 cue(61,14.4,'bgca','light',.62)
 cue(75,7.3,'ex','doom',.59)
 cue(82.36,13.34,'dxea','doom',1.03)
 cue(96.5,12,'bgca','light',.55)
 cue(109.53,9.12,'dexad','battle',1.08)
 cue(119.1,17.1,'dgbxe','doom',.74)
 cue(136.14,10.43,'axb','doom',.84)
 cue(147,17,'gfdcb','memory',.56)
 cue(164.63,7.05,'ga','memory',.74)
 phrase(165,.72,theme,'glass',.027)
 cue(171.72,26.5,'bfcdgbca','memory',.92)
 phrase(172.83,.77,theme,'flute',.029)
 phrase(191.2,.53,theme,'glass',.041)
 cue(203.98,19.84,'dgexdbca','doom',.74)
 cue(223.86,16.56,'dgexdbca','battle',.93)
 cue(240.44,10.6,'dbfgca','battle',1.09)
 cue(251.1,5.05,'dx','doom',.8)
 cue(256.2,10.25,'dgbxea','battle',1)
 cue(268.4,16,'bfcdbg','memory',.79)
 phrase(271,.81,theme,'flute',.035)
 cue(284.67,7.3,'ex','doom',.64)
 cue(293.8,5.66,'dbcd','title',.96)
 phrase(293.8,.335,theme,'glass',.055)
 # Bells, wind and combat
 for at,p in [(12.45,.75),(14.07,.6),(30.18,1.5),(54.2,.62),(59.7,1),(83.5,1.25),(86,1.55),(113.6,.9),(115.9,1.48),(117.2,.93),(136.12,1),(186.9,.7),(190.4,.74),(204,.72),(230.3,1.2),(232,1.2),(233.5,1.32),(238,.93),(245.4,1),(248,1.14),(251.1,1.21),(253.4,.9),(256.2,1.55),(257.4,1.4),(260,1),(263.2,.9),(266.4,.88),(277.1,.82),(289,1),(293.8,1.38)]:drum(at,p)
 for a in [12.4,13.64,29.88,36.57,52.92,55.25,58.4,59.7,82.83,85.86,109.53,113.32,115.76,116.75,139.9,171.61,186.72,190.42,191.31,200.8,204,229.9,237.8,238.7,243.15,245.4,247.94,250.9,253.38,256,257.24,262.87,265.88,266.47,268.43,287.9,293.79]:
  whoosh(a,.86 if a>112 else .64,.32*sinpan(a),.8 if a not in [29.88,82.83,171.61,191.31,200.8,257.24] else 2.1)
 for at in [12.45,14.05,16.47,30.18,42.23,44.82,59.74,110.26,113.6,117.16,141.59,168.61,171.73,186.9,190.37,193.66,204.24,238.24,245.4,248,251.12,263.26,266.4,276.75,277.1,278.1]:
  bell(at,110*2**(rng.choice([12,17,19,24,29,31])/12),.51,.21*sinpan(at))
 for at in [83.5,86.05,114.65,136.12,253.4,289,293.8]:bell(at,110 if at==114.65 or at==253.4 else 82.4,1.14,0,True)
 for at in [59.73,113.66,115.92,186.9,251.1,256.2,257.3,260,263.1]:shatter(at,1.21 if at==256.2 else .67)
 march(53.22,17,.266,.39,.2)
 march(230.3,5,.78,.62,.22)
 march(242.91,8,.31,.52,-.23)
 march(263.79,9,.267,.42,-.22)
 for j in range(6):
  t=seconds(.23);add(fx,12.46+j*.14,wave(t,780-62*j)*np.exp(-28*t)*taper(t,.003,.05),.09,-.25)
# Dialogue and room tone
speech=sf.read('build/story.wav' if extra else 'build/dialogue.wav',dtype='float32')[0]
def room(x,decay,mix):
 t=seconds(decay)
 y=track()
 for j in range(2):
  ir=rng.standard_normal(len(t)).astype('f')*np.exp(-5.4*t/decay)
  ir[:round(S*(.027+j*.007))]=0
  ir=signal.sosfilt(signal.butter(2,4400,fs=S,output='sos'),ir).astype('f')
  ir=ir/np.linalg.norm(ir)
  a=x[:,j] if x.ndim==2 else x
  y[:,j]=a+mix*signal.oaconvolve(a,ir)[:len(a)]
 return y
for start,stop in ([(116.68,120.7),(153.64,157.58)] if extra else [(87,92.9),(137,140),(235,237.9)]):
 i,j=round(S*start),round(S*stop)
 a=speech[i:j].copy()
 for delay,g in [(.031,.28),(.093,.21),(.16,.11),(.331,.09)]:
  n=round(S*delay)
  speech[i+n:j+n]+=g*a
duck=signal.fftconvolve(abs(speech),np.ones(10000,dtype='f')/10000,mode='same')
duck=1-.56*np.clip(duck/.045,0,1)
a=room(speech,1.47,.125)+room(music,2.65,.36)*duck[:,None]+room(fx,1.65,.24)*(.55+.45*duck[:,None])
a=np.tanh(a*1.28)*.88
a[-S:]*=np.linspace(1,0,S)[:,None]
sf.write('build/story_mix.wav' if extra else 'build/mix.wav',a,S,subtype='PCM_24')
