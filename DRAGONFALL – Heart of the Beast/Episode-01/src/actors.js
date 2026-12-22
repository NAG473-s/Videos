import {T,c,step,sin,cos,abs,min,max,sqrt,mix,clamp,beat,grad,rect,oval,poly,line,loc,alpha,glow,end,star,P,stroke,path,pt,plane,vec,project,sizeAt,camera,pi,ivory,dark,gold,cyan,fire,scene,bone,world} from './ink.js'
import {portrait,helm} from './portraits.js'
import fs from 'node:fs'
const speech=JSON.parse(fs.readFileSync('build/talk.json','utf8'))
export const mouth=(r,t)=>speech[r][Math.round(24*t)]||0
const rigs={}
for(let r of ['K','M','O']){
 const root=bone(scene),hips=bone(root),spine=bone(hips),head=bone(spine)
 const limbs=[-1,1].map(s=>({s,foot:bone(root),knee:bone(hips),shoulder:bone(spine),elbow:bone(spine),hand:bone(spine)}))
 const pinion=[-1,1].map(s=>Array.from({length:5},()=>bone(spine)))
 rigs[r]={root,hips,spine,head,limbs,pinion}
}
export function crystal(t,r=1,blue=false){
 loc(0,0,0,r*(1+.07*beat(t)))
 const light=blue?cyan:'#ffb636',lava=blue?'#247ae7':'#ce1831'
 P('M0 -21L13 -10 12 4 0 23 -14 5 -11 -11Z',lava,dark,1.8)
 P('M-11 -9L0 -16 0 19 -9 3Z',light,null)
 P('M0 -17L9 -8 3 1 -2 -5Z',ivory,null)
 P('M-10 2L5 -3 8 3 0 17Z',blue?'#25afee':'#ff5513',null)
 star(0,-2,10,ivory)
 glow(0,0,45,blue?cyan:fire,.58+.36*beat(t));end()
}
export function sword(t,energy=1){
 P('M-3 -38L-4 26 4 26 3 -38Z','#9a5945',dark,2)
 for(let y=-22;y<24;y+=6)stroke('M-3 '+y+'l6 3',gold,1.1)
 P('M0 21L6 26 0 36 -6 26Z',gold,dark,1.8)
 P('M-8 -32L-9 -103 -6 -144 0 -171 7 -142 11 -92 8 -32Z','#728cb1',dark,2)
 P('M0 -168L0 -45 -8 -37 -7 -115Z','#d4e4ee',null)
 P('M0 -145L4 -121 3 -68 0 -58 -4 -68 -3 -117Z','#341e43',null)
 stroke('M-9 -55L-6 -143 0 -169',ivory,1.5)
 stroke('M0 -68V-123',energy>.48?fire:cyan,1.25)
 for(let s of [-1,1]){
  loc(0,0,0,s,1)
  P('M1 -22L11 -48 32 -59 47 -78 38 -50 24 -34 39 -36 32 -26 10 -16Z','#7f483a',dark,2)
  P('M7 -24L16 -42 35 -57 45 -72 37 -53 20 -35 36 -34Z','#ffde83',null)
  stroke('M9 -23L28 -33 15 -31','#fff6ae',1.8);end()
 }
 loc(0,-33);crystal(t,.86,energy<.48);end()
}
function fabric(t,hero,o,wind){
 let palette=o?['#17214b','#316ba8']:hero?['#941938','#e33a32']:['#045667','#149f9b']
 let A=[],B=[]
 for(let i=0;i<27;i++){
  let h=i/26,y=sin(h*5-t*4)*h*20
  A.push([-17-125*h*wind,6+y+h*49]);B.unshift([-17-125*h*wind,19+y+h*43+sin(h*pi)*6])
 }
 poly([...A,...B],palette[0],dark,1.8);line(A,palette[1],3)
 let f=sin(t*3)*11
 poly([[-8,10],[-48,48],[-99+f,115],[-162+f,144],[-97+f,141],[-113+f,162],[-67,149],[-82,167],[4,145],[22,76]],o?'#142746':hero?'#3b1a31':'#093748',dark,2.2)
 poly([[-28,38],[-83+f,117],[-139+f,139],[-87,129],[-104,139],[-56,125]],palette[0])
 line([[-119+f,136],[-64,123],[-39,88]],palette[1],3)
}
function segment(a,b,w,h,col,lit,guard=false){
 const A=project(a),B=project(b),dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)
 let W=w*sizeAt(a)*.01,H=h*sizeAt(b)*.01
 loc(...A,Math.atan2(-dx,dy))
 poly([[-W,-.4*W],[W,-.52*W],[W*.88,L*.37],[H*1.1,L*.54],[H,L+.1*H],[-H,L],[-1.03*W,L*.58]],col,dark,.19*W)
 poly([[-W,.03*W],[-.41*W,-.15*W],[-.17*W,L*.39],[-.65*H,L],[-H,L],[-.93*W,L*.56]],lit)
 poly([[-W,.13*L],[W,.26*L],[.37*W,.34*L],[-.91*W,.17*L]],guard?gold:'#121529')
 if(guard){
  poly([[-W,.39*L],[0,.49*L],[H,.36*L],[.8*H,.59*L],[0,.84*L],[-H,.72*L]],lit,dark,W*.1)
  line([[-W,.43*L],[0,.55*L],[H,.4*L]],ivory,W*.09)
 }
 end()
}
function scales(a,b,f,t){
 const p=project(a),q=project(b),l=Math.hypot(q[0]-p[0],q[1]-p[1]),w=sizeAt(b)*.1
 loc(...p,Math.atan2(p[0]-q[0],q[1]-p[1]))
 for(let j=5;j>=0;j--){
  let v=step(f*8,j,j+2)
  if(v<.01)continue
  for(let side of [-1,1]){
   loc(w*.59*side,j*l*.164,-side*(1-v)*1.1,side*w*.078,w*.085*v)
   P('M-8 12L-9 -4 0 -11 17 -16 7 -6 9 8 1 16Z','#372035',dark,2.4)
   P('M-7 11L-8 -1 0 -8 12 -12 3 5Z','#be2740',null)
   stroke('M-6 7L-4 0 8 -8',gold,1.8);end()
  }
 }
 glow(0,l*.75,w*4,fire,.5*f);end()
}
function armor(hero,mage,hunter,light,emb,t){
 const shade=hunter?'#18223c':hero?'#232239':'#156772'
 const base=hunter?'#465875':hero?'#e1c898':'#efe4b6'
 // Tapered layered coat and straps
 P('M-28 1L-14 -12 12 -10 30 3 21 51 35 89 9 107 -3 89 -14 111 -41 99 -25 52Z',shade,dark,2.1)
 P('M-24 4L-8 8 -14 48 -22 52 -33 93 -14 78 -11 102 -30 105 -41 99 -25 47Z',base,null)
 P('M27 8L18 47 28 90 18 98 7 78 3 48 10 5Z',hero?'#854c49':base,null)
 stroke('M-23 61L-33 96 -20 100M12 60L21 94',gold,1.6)
 P('M-29 -6L-6 -14 16 -10 31 2 17 20 2 40 -17 22Z',hero?'#312037':shade,dark,1.8)
 P('M-27 -2L-15 -4 3 30 18 -4 28 0 4 39Z',base,dark,1.3)
 P('M-22 8L14 56 22 48 -17 1Z','#773d3f',dark,1.4)
 stroke('M-18 7L15 51',gold,.83)
 P('M-23 46L24 42 23 54 -25 60Z',hero?'#b8233a':'#5f333f',dark,1.8)
 stroke('M-20 50L18 46','#ffc57a',1)
 P('M-7 43L9 42 12 55 -5 57Z',gold,dark,1.4)
 rect(-3,46,9,7,dark)
 if(mage){
  P('M-25 -22L10 -6 28 -12 26 2 8 23 -21 3Z','#247a82',dark,1.8)
  P('M-21 -12L5 -3 25 -9 8 9Z','#6effd8',null)
  loc(4,17);crystal(t,.4,true);end()
 }else if(hero){
  P('M-29 -26L-4 -9 23 -16 29 -15 21 3 5 15 -21 3Z','#9a1834',dark,1.7)
  P('M-22 -15L4 -4 21 -10 7 5 -9 0Z','#f84a2a',null)
  stroke('M-19 -5L0 6 19 1','#ffab54',1.2)
  if(emb>.01){alpha(emb);loc(3,22);crystal(t,.65);end();end()}
 }else{
  P('M-45 -8L-31 -6 -44 -23 -25 -17 -31 -35 -10 -24 -2 -31 17 -16 35 -20 26 -6 47 -10 18 14 -11 21Z','#9398b1',dark,2.25)
  P('M-40 -20L-20 -9 -28 -29 -9 -17 9 -20 5 -12 22 -13 9 3 -8 11Z',ivory,null)
  P('M-29 1L2 17 32 2 16 31 2 44 -15 29Z','#203657',dark,1.7)
  stroke('M-23 7L1 24 22 10',gold,2.1)
  star(2,31,9,gold)
 }
}
export function wingSurface(wing,t,amount,flap,near=false){
 let points=wing.map(j=>project(world(j))),[base,wrist,tip,lower,back]=points
 const panels=[tip,lower,back]
 const k=near?'#93233a':'#581f39'
 for(let i=0;i<3;i++){
  let a=panels[i],b=panels[i+1]||base
  let hollow=a.map((u,j)=>mix((u+b[j])*.5,wrist[j],.24))
  poly([wrist,a,hollow,b],k,dark,2.4)
  poly([wrist,a,hollow],near?'#e63a2b':'#a32a41')
  line([a,hollow,b],'#fd9e50',1.7)
 }
 let q=world(wing[1])
 for(let i of [2,3,4,0]){
  segment(q,world(wing[i]),6*amount,(i?1.6:11)*amount,'#27172e','#cf3838')
 }
 glow(...wrist,35,fire,.76);star(...wrist,10,gold)
}
export function player(t,r,o){
 const K=r==='K',M=r==='M',O=r==='O'
 const {root,hips,spine,head,limbs,pinion}=rigs[r]
 const {x=0,y=0,z=0,dir=1,scale=O?1.21:M?.935:1,lean=0,fall=0,tilt=0,run=0,phase=t*13,kneel=0,lift=0,reach=0,gesture=0,swing=2,spread=0,ember=0,draw=false,grip=false,flap=sin(t*3.1),twist=0,book=false}=o
 const amp=o.silent?0:mouth(r,t),air=O?1.09:1,breath=2.2*sin(3.2*t+r.charCodeAt(0))+amp
 root.scale.set(.01*dir*scale,.01*scale,.01*scale);root.rotation.set(0,twist,-dir*fall,'YXZ');root.position.set(x,y,z)
 let bend=112-60*kneel+9*run*abs(cos(phase))
 hips.position.set(0,bend,0)
 spine.rotation.z=-lean-.27*run-.184*kneel+.019*sin(t*3.2)
 head.position.set(5,104+breath,0)
 for(let {s,knee,foot,shoulder,elbow,hand} of limbs){
   let a=run*s*sin(phase),u=s<0?lift:gesture,v=s<0?reach:.43*gesture
   foot.position.set(s*31+52*a+4,run*43*max(0,s*cos(phase)),s*-9)
   knee.position.set(s*18+30*a+38*kneel+10,-bend*.47+19*a,s*-10)
   shoulder.position.set(s*24*air,69+breath,-10*s)
   // Bend the two-link arm toward the hand target, keeping both bones at length.
   let start=shoulder.position
   let dx=(s<0?31:13)+55*v-37*a+13*u,dy=-59+75*u+12*v+16*abs(a)
   let len=Math.hypot(dx,dy)
   if(len>78){dx*=78/len;dy*=78/len;len=78}
   let perp=sqrt(max(0,40*40-len*len))/len
   elbow.position.set(start.x+dx*.5+dy*perp,start.y+dy*.5-dx*perp,start.z+5)
   hand.position.set(start.x+dx,start.y+dy,start.z+12)
 }
 for(let i=0;i<2;i++){
  let h=pinion[i],s=i?1:-1
  const mx=i?-.56:-1.35
  const a=spread*(1+.07*sin(3*t))
  h[0].position.set(-6,71,s*10)
  h[1].position.set(-13+mx*86*a,71+(123+flap*64)*a,s*127*a)
  h[2].position.set(-18+mx*259*a,71+(186+flap*175)*a,s*295*a)
  h[3].position.set(-22+mx*212*a,71+(15+flap*97)*a,s*208*a)
  h[4].position.set(-16+mx*145*a,71+(-37+flap*24)*a,s*120*a)
 }
 root.updateMatrixWorld(true)
 const at=(joint,fn,size=1,ang=0)=>{
  let p=world(joint),a=project(p),b=project(world(joint,0,1))
  let rot=Math.atan2(b[0]-a[0],a[1]-b[1])
  let s=scale*.01*size*sizeAt(p)
  loc(...a,rot+ang*dir,s*dir,s);fn();end()
 }
 const col=M?'#1b4755':O?'#252d48':'#26233c',lit=M?'#449ca4':O?'#9aabc1':'#574463'
 if(spread>.02){wingSurface(pinion[0],t,spread,flap);wingSurface(pinion[1],t,spread,flap,true)}
 at(spine,()=>{loc(0,-81-breath);fabric(t,K,O,o.wind||1);end()})
 for(let {s,knee,foot} of limbs.slice().reverse()){
  let u=world(hips,s*14,0,-s*6),v=world(knee),g=world(foot,0,6)
  segment(u,v,13,10,col,lit);segment(v,g,11,7.3,'#20192d',O?lit:'#794447',true)
  at(foot,()=>{
   P('M-12 0L-10 -21 6 -16 11 -11 26 -6 27 0Z',col,dark,2.8)
   stroke('M-12 -4L24 -4M-6 -13L5 -10','#cd9561',2)
  },.96)
 }
 function arm({s,shoulder,elbow,hand}){
  let a=world(shoulder),b=world(elbow),d=world(hand)
  segment(a,b,11,8.6,col,lit)
  segment(b,d,10.5,6.6,M?'#f2c391':col,M?ivory:lit,true)
  if(s<0&&K&&ember>.015)scales(b,d,ember,t)
  if(s<0&&grip)at(hand,()=>{loc(0,0,swing);sword(t,K?1:o.flame);end()},O?1:1.04)
  at(hand,()=>{
   let burning=K&&ember>.5&&s===-1
   P('M-7 -4L-2 -10 8 -7 11 -3 8 8 1 10 -8 5Z',burning?'#602339':O?lit:'#e19862',dark,2.3)
   stroke('M2 -1L8 1M1 3L7 5',dark,1)
   if(burning){
    for(let i=0;i<3;i++){loc(3,4*i-6,-.22+i*.2);P('M1 -2L12 -3 22 4 10 1 1 3Z',gold,dark,1.2);end()}
    glow(2,1,29,fire,.64)
   }
  },1.15)
  at(shoulder,()=>{
   P('M-21 7L-20 -6 -10 -15 5 -16 17 -11 20 5 0 17Z',O?'#263557':K?'#bd835f':'#156672',dark,2.6)
   P('M-20 1L-16 -8 -6 -14 7 -14 17 -9 -2 -7Z',O?'#bac5d9':K?'#ffe9ae':'#62c6b7',null)
   stroke('M-19 4L0 14 18 3',gold,2.5)
   if(O)P('M-20 -2L-38 -32 -9 -14 -5 -23 10 -10Z',lit,dark,2.8)
   star(0,1,9,O?gold:K?'#783138':cyan)
  },O?1.23:.87)
 }
 arm(limbs[1])
 at(spine,()=>{loc(0,-69-breath);armor(K,M,O,lit,ember,t);end()})
 at(head,()=>O?helm(t,amp):portrait(r,t,amp,o),O?.665:.544,tilt+.026*sin(2*t)+amp*.041)
 arm(limbs[0])
 if(book)at(limbs[0].hand,()=>{
  loc(8,-16,.13)
  P('M-12 -14L18 -20 26 12 -4 18Z','#5a2c39',dark,2)
  stroke('M-10 -11L17 -16 21 8 -4 14Z',gold,1.4)
  star(5,0,9,gold);end()
 })
 return {head:world(head),heart:world(spine,3,49+breath,.2),hand:world(limbs[0].hand),other:world(limbs[1].hand)}
}
