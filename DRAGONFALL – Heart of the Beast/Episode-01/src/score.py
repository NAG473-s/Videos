"""Dragonfall. Instrument bank, arrangement, foley and final stereo mix."""
from functools import lru_cache
import numpy as np
from scipy import signal
import soundfile as sf
S=24000
rng=np.random.default_rng(7104)
pi=np.pi
def seconds(d): return np.arange(round(S*d),dtype=np.float32)/S
def note(m):return 440*2**((m-69)/12)
def wave(t,f):return np.sin(2*pi*f*t)
def taper(t,a,r):return np.minimum(1,t/a)*np.minimum(1,np.maximum(0,(t[-1]-t)/r))
def wind(t,lo,hi):
 noise=rng.standard_normal(len(t),dtype=np.float32)
 w=signal.sosfilt(signal.butter(2,[lo,hi],fs=S,btype='bandpass',output='sos'),noise)
 return w/w.std()
def track():return np.zeros((S*600,2),dtype=np.float32)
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
# The first three notes follow the west bell. The rising line returns inverted under the last page.
home=[(69,1),(69,1),(76,3),(0,1),(74,1),(72,1.5),(71,.5),(69,1),(64,2),(67,1),(69,3)]
embers=[(64,2),(67,1),(69,1),(71,1),(72,2),(76,1),(74,3),(69,1),(67,2),(64,2)]
chords.update({'h':[33,45,52,60,67],'i':[40,47,55,59,64],'n':[41,48,52,57,60],'j':[31,43,50,59,62],'k':[37,44,55,60,64],'l':[29,41,48,58,65]})
for start,duration,progression,style,g in [
 (.1,13.7,'hnj','memory',.71),(14.6,11.1,'lkd','doom',.86),
 (30,7.36,'hnja','title',1.17),(38,24,'cnjchj','light',.71),
 (63,15,'nhic','air',.62),(79,12,'cjhn','light',.65),(91,18.3,'nijd','memory',.67),
 (114,16,'hdij','air',.48),(131,23,'khlkek','doom',.75),
 (155,21,'hdnki','air',.71),(177,15,'lijk','doom',.83),
 (192,15,'hiak','air',.89),(208.2,14,'hkikik','battle',.83),
 (223,17.4,'lnh','air',.68),(247,18,'hnji','air',.58),
 (265,22,'chjnhi','memory',.53),(288,13,'dni','air',.57),
 (302,16,'jhik','air',.68),(320,10,'hkij','doom',.83),
 (331,16,'hnijhd','battle',.82),(347,14.4,'idni','air',.59),
 (363,12,'ijh','doom',.64),(375,11,'hnj','memory',.49),
 (390,8,'id','air',.48),(399,25,'lkiikd','doom',.94),
 (424,16,'khnaik','battle',.72),(440,10,'hkil','battle',1.03),
 (452.7,12,'nhj','air',.66),(466,20,'chjnc','light',.49),
 (487,11,'nij','air',.71),(498,12,'hnja','title',1.07),
 (510,24,'hnjahinjhjek','battle',1.11),(535.6,6,'lhi','title',1.19),
 (544,12,'nci','air',.63),(557,16,'nhjc','memory',.53),
 (582.9,10,'nci','air',.54),(593.6,6,'nh','memory',.85)]:
 cue(start,duration,progression,style,g)
for start,speed,motif,instrument,g in [
 (.8,.71,home,'glass',.039),(30.15,.42,home,'flute',.061),(41,.83,home,'pluck',.057),
 (65,.66,embers,'flute',.026),(81,.56,home,'pluck',.041),(95,.79,home,'glass',.042),
 (154,1.1,embers,'glass',.033),(193,.81,embers,'pluck',.046),(250,.85,home,'glass',.039),
 (271,1,home,'flute',.03),(303,.81,embers,'glass',.049),(333,.72,embers,'flute',.031),
 (377,.71,home[:3],'glass',.05),(424,.7,embers,'flute',.033),(469,.79,home,'pluck',.057),
 (498,.68,home,'flute',.048),(510,.63,embers,'flute',.052),(522,.61,home,'flute',.064),
 (550,.71,embers,'glass',.037),(561,.89,home,'pluck',.05),
 (583,.88,[(76,1),(76,1),(69,3),(67,1),(64,3)],'flute',.031),(593.7,.64,home[:3],'glass',.062)]:
 phrase(start,speed,motif,instrument,g)
# Salt wind, long surf, wing strokes, a scratching pencil and bubbles.
for near in [-.71,.71]:
 for j in range(60):
  a=j*10;t=seconds(12)
  deep=229<=a<331
  v=(.72*wind(t,68,290)+.34*wind(t,350,770 if deep else 1300))*taper(t,1.88,2.1)
  add(fx,a,v,.0059 if a<400 or a>542 else .011,near)
for a in [39,51.3,88,122.5,160.2,185,187,190,224.4,229,401,404,411,417.3,432,448,535.6,540,545,554,571,583.8,591.2]:
 t=seconds(6);z=(.86*wind(t,55,190)+.48*wind(t,250,2650))*(.79+.16*wave(t,.81))*taper(t,1.6,3)
 add(fx,a,z,.029 if a in [187,229,401,404,417.3,535.6] else .011,sinpan(a)*.59)
for a in [0.35,3.98,10.38,57.4,64.13,91.08,92.63,103.11,561.3,563.2,571.36]:
 for j in range(3):
  t=seconds(.11+.04*j)
  add(fx,a+j*.215,wind(t,1250,4950)*taper(t,.03,.095),.017,-.25)
for a in rng.uniform(229,330,127):
 t=seconds(.18)
 add(fx,a,wave(t,rng.uniform(490,1100)*(1+t*.47))*taper(t,.023,.15),.009,rng.uniform(-.88,.88))
for a in [111,112,112.52,113.1,121,121.44,122.4,131.7,135,369,372.1,372.6,373.8,461,522.4,541.35]:
 long=a in [113.1,122.4,131.7,373.8,541.35]
 bell(a,329.63 if long else 220,.85 if long else .59,-.34,long)
def heart(a,g):
 for lag,pitch,level in [(0,56,1),(.26,68,.65)]:
  t=seconds(.48)
  add(fx,a+lag,(wave(t,pitch*(1.1-.39*t))+.29*wind(t,40,130))*np.exp(-10*t)*taper(t,.019,.1),.264*g*level,.11)
for a,b in [(24.64,29.3),(193,196.8),(208,220),(232,242),(280,286),(332,364),(494,501),(530,534)]:
 for j in range(int((b-a)*.86)):
  heart(a+j/.86,1.07 if a in [208,232,332] else .86)
for a in [26.8,28.2,30,135.37,188,222.31,224.13,247.66,331.1,332.81,396.44,401,418,446.6,505.1,513.2,522.4,536.69,537.91,541.25]:
 drum(a,1.26)
for a in [4.78,7.3,14.4,16.3,17.6,18.54,22.17,30,50.34,52.4,62.7,134.88,148,185,193.5,209.6,221.34,222.24,227.74,230.3,249.1,299.6,317.21,330.8,332.5,343.9,366.1,398.43,404,411,418,431,433,434.32,435.06,441,444.81,446.66,502.44,504.18,505.55,507.4,509.23,511.25,512.84,514.85,516.6,520,522,526,528,531.32,535.6,536.7,540.94]:
 whoosh(a,1.06 if a>500 or a in [222.24,330.8] else .56,.39*sinpan(a),1.81 if a in [7.3,30,134.88,227.74,330.8,431,505.55,528,535.6,540.94] else .73)
march(135.77,6,.45,.32,.49)
march(220.89,3,.35,.47,.35)
for a in [18.62,222.34,331.09,446.71,536.78,541.36]:shatter(a,.67)
for a in [21.58,23.3,148,192.34,194.1,221.21,222.31,331.11,332.26,347.4,355.87,356.37,357.26,365.83,440.95,445.16,511.12,513.28,536.65]:
 bell(a,659 if a!=357.26 else 988,.51,.28,a in [222.31,331.11,357.26,536.65])
# Dialogue and room tone
speech=sf.read('build/dialogue.wav',dtype='float32')[0]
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
# A short low resonant echo follows the dragon. Keep the clean voice centered.
for raw in open('src/script.txt'):
 if not raw.strip() or raw.startswith('#'):continue
 a,r,*_=raw.split('|')
 if r!='D':continue
 i=int(float(a)*S)
 v=speech[i:i+S*4].copy()
 for delay,g in [(.041,.19),(.114,.16),(.27,.12),(.45,.065)]:
  n=round(S*delay)
  speech[i+n:i+n+len(v)]+=g*v
duck=signal.fftconvolve(abs(speech),np.ones(10000,dtype='f')/10000,mode='same')
duck=1-.56*np.clip(duck/.045,0,1)
a=room(speech,1.53,.125)+room(music,2.65,.34)*duck[:,None]+room(fx,1.65,.25)*(.55+.45*duck[:,None])
a=np.tanh(a*1.28)*.88
a[-S:]*=np.linspace(1,0,S)[:,None]
sf.write('build/mix.wav',a,S,subtype='PCM_24')
