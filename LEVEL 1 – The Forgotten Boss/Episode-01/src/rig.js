import {T,c,pi,sin,cos,abs,min,max,path,loc,end,oval,line,poly,rect,star,grad,glow,ink,cream,gold,hot,mint,scene,bone,world,vec,plane,project,pt,sizeAt,step,rand} from './ink.js'
import {face,mask,skull,pipFace} from './faces.js'
import {readFileSync} from 'node:fs'
let envelopes=JSON.parse(readFileSync('build/talk.json','utf8'))
export function setPerformance(file){envelopes=JSON.parse(readFileSync(file,'utf8'))}
const profiles={P:[81,126,165,11,24,9,.93],R:[88,146,183,12,30,10.5,.83],V:[118,191,232,11,26,9,.795],W:[148,250,333,27,64,27,1]}
const rigs={}
for(let r in profiles){
 const root=bone(scene),hip=bone(root),chest=bone(hip),head=bone(chest),limbs=[]
 for(let side of [-1,1]){
  let knee=bone(hip),foot=bone(root),shoulder=bone(chest),elbow=bone(shoulder),hand=bone(elbow)
  limbs.push({side,knee,foot,shoulder,elbow,hand})
 }
 rigs[r]={root,hip,chest,head,limbs}
}
function strip(a,b,w,h,col,highlight){
 let A=project(a),B=project(b),x=B[0]-A[0],y=B[1]-A[1],l=Math.hypot(x,y)
 w*=.01*sizeAt(a);h*=.01*sizeAt(b)
 loc(...A,Math.atan2(-x,y))
 poly([[-w,-w*.4],[w,-w*.4],[w*1.14,l*.25],[h,l],[-h,l],[-w*1.1,l*.65]],col,ink,w*.23)
 poly([[-w,0],[-w*.38,0],[-h*.05,l*.38],[-h*.46,l],[-h,l]],highlight)
 line([[-w*.86,l*.25],[0,l*.33],[w*.93,l*.25]],gold,w*.14)
 end()
}
export function sword(col,rust){
 path('M-3 15L-3 -18 3 -18 3 15Z','#622e3e',ink,2)
 oval(0,14,4,4,gold,ink,1.3)
 path('M-6 -19L-5 -90 0 -107 6 -90 6 -70 4 -67 6 -65 7 -19Z',rust?'#c08864':col,ink,2)
 path('M0 -105L1 -24 -5 -20 -5 -88Z',cream)
 path('M0 -96L0 -29',null,rust?'#96675d':'#fff',1.2)
 path('M-22 -13L-16 -23 -9 -18 0 -22 9 -18 17 -24 22 -13 14 -16 0 -11 -17 -16Z',gold,ink,2)
 oval(0,-17,4.6,4.6,col,ink,1.4)
 star(0,-17,3,cream)
 if(!rust)glow(0,-69,28,col,.28)
}
function wing(t){
 for(let side of [-1,1]){
  loc(0,0,0,side,1)
  for(let j=0;j<4;j++){
   loc(56,-1,-.95+j*.46+.07*sin(2*t+j))
   path('M5 0L42 -22 171 -13 248 -40 193 2 80 22Z','#211531',ink,5)
   path('M38 -21L170 -13 242 -38 180 -4 73 1Z','#944960')
   path('M20 -2L157 -6 106 5 65 9Z','#ff3156')
   path('M35 0L80 -15 114 -1 75 13Z','#3c2342',gold,1.4)
   star(74,-1,9,hot);end()
  }end()
 }
}
function clock(t){
 let k=t*.105
 glow(0,0,235,'#ff154e',.57)
 for(let r of [109,117,131,146,153])oval(0,0,r,r,null,r==131?'#ff365f':'#ffb167',r==131?5:1.55)
 for(let i=0;i<60;i++){
  loc(0,0,pi*i/30+k);rect(-1.3,112,2.6,i%5?7:31,'#ffd991')
  if(i%5==0)path('M0 128L10 146 0 174 -10 146Z','#481332','#ffab66',2)
  end()
 }
}
export function scarf(t,len=1,teal=false){
 for(let j=0;j<2;j++){
  const upper=[],lower=[]
  for(let i=0;i<=24;i++){
   let x=i/24,k=sin(x*5-t*4+j*.7)
   let y=x*(j?28:-12)+k*(4+9*x)
   upper.push([-x*137*len-8,y])
   lower.unshift([-x*137*len-8,y+(12+j*4)*(1-x*x)+2])
  }
  poly([...upper,...lower],teal?'#0c737d':j?'#991b46':'#e52d44',ink,1.5)
  line(upper,teal?mint:'#ff8053',1.55)
 }
}
export function shadow(p){
 if(p.y<-.3)return
 let [x,y]=project(p),s=sizeAt(p)
 oval(x,y,s*.7,s*.075,'#0e102879',null,1,.02)
 oval(x,y,s*.42,s*.04,'#0e092d99')
}
export function actor(r,t,opt){
 const {x,y=0,z=0,dir=1,lean=0,tilt=0,run=0,phase=t*13,swing=1.98,lift=0,crouch=0,angry=0,fall=0,nod=0,gesture=0,scale=1,wind=1,drop=0,twist=0,reach=0}=opt
 const [L,S,H,w,B,A,hsize]=profiles[r],P=r==='P',R=r==='R',V=r==='V',W=r==='W'
 const {root,hip,chest,head,limbs}=rigs[r]
 const amp=envelopes[r][Math.round(t*24)]||0
 const breath=2.1*sin(t*3+S)+.7*sin(t*5)+1.4*amp
 const bend=(1-.39*crouch)*L,bob=abs(cos(phase))*run*L*.12
 root.position.set(x,y,z);root.rotation.set(0,twist,-dir*fall,'YXZ');root.scale.set(dir*.01*scale,.01*scale,.01*scale)
 hip.position.set(0,bend+bob,0)
 chest.position.set(0,0,0);chest.rotation.z=-lean-.27*run-.17*crouch-.023*sin(3*t)
 head.position.set(6,H-L+breath,0)
 for(let {side,knee,foot,shoulder,elbow,hand} of limbs){
   let i=side,a=sin(phase)*i*run
   foot.position.set(i*L*(V?.315:.37)+a*L*.59,max(0,cos(phase)*i)*run*L*.57,i*-9)
   knee.position.set(i*L*.23+L*(.37*crouch+.5*a),-bend*.46+L*.1*run,-i*6)
   shoulder.position.set(i*B*.86,S-L+breath, -i*8)
   let u=i<0?lift:gesture, dl=W?2.6:V?1.57:1.42
   elbow.position.set((i*6+9*u-15*a+13*reach)*dl,(-21+12*u+6*reach)*dl,3)
   hand.position.set(((i<0?17:8)+8*u-12*a+18*reach)*dl,((-10+38*u+6*reach)+(i>0?5:0))*dl,11)
 }
 root.updateMatrixWorld(true)
 const char=(b,fn,s=1,ang=0)=>{
  const p=world(b),[x,y]=project(p),[x2,y2]=project(world(b,0,1))
  const rot=Math.atan2(x2-x,y-y2)
  loc(x,y,rot+ang*dir,dir*sizeAt(p)*scale*.01*s,sizeAt(p)*scale*.01*s)
  fn();end()
 }
 const steel=P?'#226055':V?'#225371':W?'#4c2146':'#333452',rim=P?'#bdd995':V?'#8ae5e2':W?'#bd5360':'#7c92ae'
 const col=P?'#f2993a':V?mint:W?hot:'#ff4f39'
 if(W){char(head,()=>clock(t));char(chest,()=>{loc(0,-106);wing(t);end()})}
 if(V||W||R)char(chest,()=>{
  loc(0,-(S-L),0,W?2.4:R?.82:1)
  let a=sin(t*4)*12
  poly([[17,-11],[-28,-12],[-74+a,90],[-131+a,117],[-94,114],[-110,136],[-64,123],[-70,142],[-39,136],[9,96]],V?'#07415d':'#6c1536',ink,2.6)
  poly([[-31,-8],[-70+a,89],[-112+a,109],[-65,99]],V?'#138b9a':'#a81b3d')
  line([[-114+a,112],[-65,101],[-39,73]],gold,2)
  end()
 })
 for(let {side,knee,foot} of limbs.slice().reverse()){
  let u=world(hip,side*B*.42,0,-side*7),v=world(knee),g=world(foot,0,7,0)
  strip(u,v,w*.9,w*.81,ink,steel);strip(v,g,w,w*.73,steel,rim)
  char(knee,()=>{
   path('M-12 -4L1 -14 12 -5 9 10 2 19 -11 8Z',steel,ink,1.8)
   path('M-10 -4L1 -12 2 13 -2 1Z',rim)
   path('M-10 3L1 10 10 2 1 14Z',gold)
  },w*.083)
  char(foot,()=>{path('M-13 0L-11 -17 7 -12 23 -6 25 0Z',steel,ink,2.3);rect(-12,-5,35,3,'#151326');path('M2 -14L14 -9 3 -6Z',gold)},w*.084)
 }
 function arm({side,shoulder,elbow,hand}){
  strip(world(shoulder),world(elbow),A*.9,A*.68,'#161931',steel)
  strip(world(elbow),world(hand),A*1.12,A*.72,steel,rim)
  if(side<0&&drop<.95)char(hand,()=>{loc(0,0,swing);sword(col,R);end()},W?2.35:V?1.35:1.11)
  char(hand,()=>{path('M-9 -4L-4 -9 6 -9 10 -4 8 7 0 10 -8 6Z',steel,ink,2.2);path('M-7 -4L-3 -8 6 -7 0 -4 -4 1Z',rim)
   path('M3 0L9 -1 M3 4L9 3',null,ink,1.35)},A*.11)
  char(shoulder,()=>{
   path('M-22 4L-30 -25 -11 -10 3 -6 21 3 2 20 -25 14 -14 11Z',steel,ink,2)
   path('M-24 -16L-15 -11 0 11 -18 13Z',rim)
   path('M-20 1Q-10 -25 6 -17L24 -3 13 7 -1 14Z',steel,ink,2.3)
   path('M-18 2Q-8 -24 6 -16L18 -5 1 -11Z',rim)
   path('M-19 0L-1 10 23 -4 16 3 0 15Z',gold,ink,1)
   path('M-18 -4L-11 -16 -12 -11 3 -16Z',cream)
   path('M-17 1L0 10 22 -4M-23 -17L-13 3',null,cream,.8)
   star(0,-2,7,col)},A*.111)
 }
 arm(limbs[1])
 char(chest,()=>{
  loc(0,-(S-L),0,B/25,(S-L)/35)
  path('M-31 -5L0 -17 30 -3 19 23 25 48 1 57 -28 48 -21 19Z',steel,ink,2.1)
  path('M-27 -3L-9 13 1 34 8 14 29 -2 19 24 2 37 -21 19Z','#181632')
  path('M-27 -1L0 14 29 -2 16 12 0 22Z',rim)
  path('M-24 13L-7 21 -3 25 -15 21 -22 18ZM23 10L7 22 3 25 14 21Z',rim)
  path('M0 5L8 13 0 20 -8 13Z',gold,ink,1)
  path('M0 7L5 13 0 18 -5 13Z',col)
  path('M-22 32L-34 51 -17 47 -8 32M21 31L31 49 16 46 7 30',steel,ink,1)
  path('M-23 27L21 23 22 31 -21 36Z','#754141',ink,1.7)
  rect(-5,25,13,9,gold);rect(-2,27,7,4,ink)
  path('M-7 36L8 35 13 58 1 63 -11 56Z',V?'#0a9590':W?'#931138':'#be2849',ink,1.25)
  path('M-23 35L-30 47 -18 44M22 33L27 45 14 42',null,gold,1)
  star(0,46,6,gold)
  if(P){
   path('M-16 0L16 0 21 52 -22 52Z','#ffe3ae',ink,1.4)
   path('M-12 22L13 22 12 35 1 39 -12 34Z','#df9f66',ink,1.2)
   star(1,28,5,cream)
  }
  if(W){star(0,7,16,hot);glow(0,7,25,hot)}
  end()
 })
 if(!W)char(chest,()=>{
  loc(0,-(S-L)-5-breath)
  path('M-31 -26L-8 -15 19 -18 29 -24 22 -3 8 6 -21 3Z',V?'#0c5974':'#c01d38',ink,2)
  end()
 })
 if(!W&&!P)char(chest,()=>{loc(-10,-(S-L)-12-breath);scarf(t,wind,V);end()})
 if(!W)char(chest,()=>{
  loc(0,-(S-L)-9-breath,0,1.04)
  path('M-36 -14Q1 1 33 -12L36 0 25 14 5 23 -30 11 -39 1Z',V?'#0b7e89':'#af1641',ink,2)
  path('M-35 -13L19 0 33 -11 32 -1 11 8 -22 1 3 12 -23 10Z',V?'#44e3ce':'#ff533d')
  path('M-31 6L2 15 31 5 7 20Z',V?'#0c475f':'#701433')
  oval(-25,1,7,7,gold,ink,1);star(-25,1,5,ink);end()
 })
 char(head,()=>{
  const bl=1-step(abs((t+S*.01)%3.73-1.6),.14,.02)
  if(W)mask(t,amp)
  else (P?pipFace:R?skull:face)(t,amp,bl,angry)
 },hsize,tilt+nod+.045*sin(t*2.6)+amp*.056)
 arm(limbs[0])
 return {head:world(head),hand:world(limbs[0].hand)}
}
