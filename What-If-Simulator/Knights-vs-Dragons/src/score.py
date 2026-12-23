"""The River Bell. Synthesized instruments, orchestration, foley and dialogue."""
import sys
cut = sys.argv[1]
length = 540 if cut == "Crossing" else 30
folder = "build/" + cut + "/"
from functools import lru_cache
import numpy as np
from scipy import signal
import soundfile as sf
S=24000
rng=np.random.default_rng(13816)
pi=np.pi
def seconds(d): return np.arange(round(S*d),dtype=np.float32)/S
def note(m):return 440*2**((m-69)/12)
def wave(t,f):return np.sin(2*pi*f*t)
def taper(t,a,r):return np.minimum(1,t/a)*np.minimum(1,np.maximum(0,(t[-1]-t)/r))
def wind(t,lo,hi):
 noise=rng.standard_normal(len(t),dtype=np.float32)
 w=signal.sosfilt(signal.butter(2,[lo,hi],fs=S,btype='bandpass',output='sos'),noise)
 return w/w.std()
def track():return np.zeros((S*length,2),dtype=np.float32)
def add(layer,at,sample,level,pan=0):
 i=round(at*S)
 if i<0:sample=sample[-i:];i=0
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
# The crossing motif sounds first as a flute call. An answer in the
# upper octave only appears when the runners actually reach the bell.
call=[(62,1),(65,1),(69,2),(67,1),(65,1),(62,2)]
answer=[(69,1),(72,1),(74,3),(72,1),(69,2)]
def flare(at,pan=0,level=1):
 t=seconds(2.15)
 roar=(wind(t,42,132)*.89+wind(t,320,1310)*.39+wind(t,2700,6800)*.105)
 add(fx,at-.14,roar*taper(t,.15,.4)*np.exp(-1.6*t),.142*level,pan)
 drum(at,1.05*level,pan,44)
def wing(at,power=1):
 t=seconds(2.7)
 f=82*t+11*np.sin(t*5)+.09*np.sin(t*53)
 voice=sum(wave(f,k)*1/k for k in (1,1.97,3.04,4.05,5.02,6.2))
 add(fx,at,(np.tanh(voice*2)+.55*wind(t,156,650))*taper(t,.52,1.74),power*.055,-.26)
 whoosh(at+.55,.62*power,.5,1.76)
def bolts(at,power=1):
 for j in range(9):
  whoosh(at+j*.091,.37*power,(-1)**j*.48,.46)
  bell(at+.058*j,1130+91*j,.083*power,(-1)**j*.55)
def water():
 for at in range(0,length,8):
  t=seconds(11)
  for pan in [-.76,.76]:
   river=.48*wind(t,940,2800)+wind(t,85,315)
   add(fx,at,river*taper(t,1.4,2.9)*(.78+.14*wave(t,.3)),.008,pan)
water()
if cut=='Crossing':
 for when,span,bars,kind,vol in [
  (0,10,'ddgx','doom',.95),(12,5,'xa','air',.86),
  (17.45,16,'dbgd','title',1.18),(33.5,26,'dfcgbad','light',.9),
  (59.5,18,'dgxa','doom',.85),(77.5,10,'gab','air',.96),
  (90,28,'ddbgddca','battle',.95),(118,10,'gxa','doom',.92),
  (130,50,'ddbgddcaddbgfgxa','battle',1.08),
  (180,18,'dgxbaa','title',1.03),(199,12.5,'dxga','doom',.86),
  (216.5,16,'dbgd','memory',1.08),(232.5,20,'gbfcad','light',.99),
  (252.5,32,'ddbgdcfagbad','battle',.95),(284.5,15,'dfga','title',.96),
  (299.5,20,'bdgdcgaa','battle',1.12),(322,12,'dfc','light',1.06),
  (334,19,'dfbcga','memory',.91),(353,15,'ddga','doom',.92),
  (368,25,'ddgaddxa','battle',1.08),(394,13,'bfgd','title',.98),
  (407,31.8,'dgacdbgfdbg a'.replace(' ',''),'battle',1.07),
  (442.2,12,'dfcg','title',1.01),(454.4,27,'dfgfgbad','memory',.92),
  (482.1,28,'dfgdcgfa','light',.92),(510.1,16,'gbcd','air',.96),
  (529.4,9.9,'dbcd','title',1.2)]:cue(when,span,bars,kind,vol)
 for at,beat in [(17.51,.49),(43,.71),(90,.431),(216.9,.72),(242,.52),(301,.32),(322,.46),(336,.64),(368,.394),(442,.38),(492,.54),(529.6,.32)]:
  phrase(at,beat,call,'flute',.046)
 for at in [326,445.3,532.3]:phrase(at,.43,answer,'flute',.043)
 for at in [2.77,25.3,39,63.41,117,141,187.1,210,223,269,342,381,432.8,471.36,529.57]:wing(at)
 for at in [9.47,61.65,129.95,137.61,146.63,151.45,164.6,176.1,193,201.7,214.36,257.06,259.2,280.6,285.2,309.5,395,395.82,418.66,419.91,422.11,430.6,439.1]:flare(at,.43*sinpan(at),1.04 if at in (129.95,214.36) else .68)
 for at in [14.4,17.42,22.58,47.41,81.89,90.13,126.1,132,203,233.3,249.4,314,333.54,382.53,400.18,455,485.17,510.5,533.72]:whoosh(at,.68,.34,1.24)
 for at in [72.72,106,253,349,368.68,388.7,392.43,462]:bolts(at)
 for at in [1,22.6,35.59,90.31,99.54,125.77,159.83,168.52,195.55,204.23,207.45,228,249.68,298.9,315.85,363,404.7,413.12,435.95,476.5,492]:march(at,10,.286,.28)
 for at in [321.65,441.79,537.61]:
  bell(at,146.83,1.41,.03,True);bell(at+.04,293.66,.47,-.21,True)
 for at in [5.53,28.42,88.36,102.44,127.6,212.1,230.1,255.05,391,428,526.3]:bell(at,586,.46,.39)
else:
 if cut=='Blast':
  cue(0,7,'dga','doom');cue(7,15,'dgdbga','battle');cue(24,5.3,'bd','title')
  wing(.1);march(9.07,9,.31,.36);flare(18,.22,.46);flare(22.8,.1,1.12);wing(27)
 elif cut=='Bet':
  cue(0,12,'dfcg','light');cue(12,13,'ddbgad','battle');cue(25,4.5,'gd','title')
  march(.22,12,.31,.33);wing(8.35);flare(13.71,.05,.92);flare(22.42,.51,.61)
  for at in [3.84,6.12,14.4,17.7,25.6]:whoosh(at,.58,-.34)
 else:
  cue(0,8,'dga','title');cue(8,9,'bca','light');cue(17,9,'ddgb','battle');cue(26.5,3,'d','air')
  wing(4.21);bolts(4.63);bolts(17.65);flare(22.07,.42,.78);flare(22.46,-.45,.76)
  bell(26.37,146.83,1.34,.1,True)
 phrase(.14,.35,call,'pluck',.054);phrase(26.55,.37,answer,'flute',.043)
# Dialogue and room tone
speech=sf.read(folder+'dialogue.wav',dtype='float32')[0]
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
duck=signal.fftconvolve(abs(speech),np.ones(10000,dtype='f')/10000,mode='same')
duck=1-.56*np.clip(duck/.045,0,1)
a=room(speech,1.53,.125)+room(music,2.65,.34)*duck[:,None]+room(fx,1.65,.25)*(.55+.45*duck[:,None])
a=np.tanh(a*1.28)*.88
a[-S:]*=np.linspace(1,0,S)[:,None]
sf.write(folder+'mix.wav',a,S,subtype='PCM_24')
