import {c,createCanvas,use,W,H,step,sin,cos,abs,min,max,rand,grad,rect,oval,poly,line,loc,alpha,glow,end,star,P,stroke,path,pt,plane,vec,project,sizeAt,camera,cameraAt,pi,ivory,dark,gold,cyan,fire,clamp,mix} from './ink.js'
import {fly,pos,rounds,RADIUS,GOAL} from './battle.js'
import {head,ribbon} from './wind.js'
import {sky,lawn,gate} from './pass.js'
const ink='#152033',mist='#cddcde'
const cache=new Map()
function sprite(id,fn){
 if(!cache.has(id)){
  let cv=createCanvas(180,168),old=c;use(cv.getContext('2d'));loc(107,155,0,1.21);fn();end();use(old);cache.set(id,cv)
 }
 return cache.get(id)
}
export function trooper(t,archer,banner){
 let f=Math.floor(t*13)%10
 return sprite((archer?10:0)+(banner?20:0)+f,()=>{
  let a=f*2*pi/10,u=sin(a),v=cos(a),red=banner?'#f55c36':archer?'#498f90':'#a13631'
  loc(0,-39-6*abs(v),.15)
  for(let i of [1,-1]){
   let x=i*u*18,y=33+min(0,i*v)*13
   line([[i*6,0],[x*.5+7,17-abs(u)*6],[x,y],[x+5,y+1]],ink,11)
   line([[i*6,0],[x*.5+7,17-abs(u)*6],[x,y-2]],'#8697aa',7.4)
   line([[x*.5+6,16-abs(u)*6],[x,y-5]],mist,4)
  }
  let w=cos(a*.9)*6
  P('M-3 -37Q-40 -35 -63 '+(-9+w)+'L-33 '+(-12+w)+'L-53 2L-15 -4L-24 7L-4 3Z',red,ink,1.6)
  P('M-14 -36L12 -37L11 -5L18 10L0 15L-21 7L-13 -6Z','#596c80',ink,2.4)
  P('M-9 -32L12 -34L11 -21L-9 -15Z',mist,ink,1.5)
  P('M-15 -40L17 -38L12 -28L-14 -33Z',red,ink)
  if(archer){
   stroke('M9 -29L32 -21L39 -42L34 -5L31 -20L2 -23','#432e28',4)
   stroke('M32 -46Q53 -28 30 -1','#d2a668',3)
   line([[7,-20],[48,-31]],mist,1.45)
  }else{
   loc(19,-17,u*.4+.26)
   stroke('M0 10V-60M-8 -9H7',ink,4)
   P('M-3 -13L-3 -49L1 -63L4 -48L3 -12Z','#f0ead4',ink,1.3);end()
  }
  oval(-8,-28,11,10,mist,ink,2)
  P('M-18 -14Q1 -22 14 -14L13 3L-2 17L-16 7Z','#455c79',ink,1.9)
  stroke('M-16 -13L-1 -16L12 -13L10 3L-2 14L-14 6Z',mist,1.8)
  star(-2,-3,10,gold)
  P('M-15 -43L-14 -55Q-13 -70 4 -70Q19 -68 17 -54L15 -40L6 -34Z','#93acbd',ink,2)
  P('M-11 -56Q-4 -73 12 -64L16 -57Z','#d4e4e9',null)
  stroke('M0 -51L18 -54M8 -52L9 -39',ink,3.8)
  P('M-2 -67Q-6 -86 -23 -74L-35 -60Q-21 -69 -15 -67L-12 -70L-7 -67Z',red,ink,1.5)
  end()
 })
}
function pathPoint(from,to,u,duration){
 let p=from.map((v,i)=>mix(v,to[i],u))
 p[1]+=4.905*duration*duration*u*(1-u)
 return pt(...p)
}
function projectile(a,t,arrow){
 const u=(t-a.t)/(a.at-a.t),to=arrow?[a.tx,a.ty,a.tz]:[a.x,.13,a.z],d=a.at-a.t
 if(u<0)return
 let p=v=>pathPoint(a.from,to,v,d),[x,y]=p(min(1,u))
 if(arrow){
  if(u>1)return
  line([p(u-.16),[x,y]],'#fffac5b9',1.45)
  if(a.hit&&u>.78)star(x,y,5,'#ffffdf')
  return
 }
 const scale=sizeAt(vec(a.x,0,a.z))
 if(scale<0||scale>700)return
 let [cx,cy]=pt(a.x,.04,a.z)
 if(u<1){
  alpha(u*.83)
  let ring=[]
  for(let j=0;j<=32;j++)ring.push(pt(a.x+RADIUS*sin(j*pi/16),.09,a.z+RADIUS*cos(j*pi/16)))
  poly(ring,'#ffb83d33','#ffcd81',2)
  end()
  for(let j=0;j<14;j++){
   let f=j/14,pa=p(u-.24*f)
   oval(...pa,(1-f)*scale*.78,(1-f)*scale*.68,j<4?'#fff5b4':'#ff7934b4')
  }
  glow(x,y,3.4*scale,fire,.95)
 }else{
  let age=t-a.at
  if(age>2.65)return
  let r=RADIUS*scale
  alpha(1-step(age,.17,2.65))
  oval(cx,cy,r,.26*r,'#802c2163')
  for(let k=0;k<8;k++){
   let f=rand(k+55),h=r*(.6+.64*sin(k+age*7))*.37
   let x=cx+(.5-f)*r*1.6,y=cy+h*.21-age*r*.47
   oval(x,y,r*(.27+.11*age),r*(.36+f*.23),age<.27?'#ff8b38c7':'#575460ba')
  }
  if(age<1.6){
   for(let j=0;j<15;j++){
    let f=(j*.125+age*1.1)%1,x=cx+cos(j*3.873)*r*f
    let y=cy-r*(.03+.86*f)*(.45+.58*rand(j))
    loc(x,y,.23*sin(t*16+j),r*.014*(1-f))
    P('M-14 6Q-27 -12 -13 -27L-16 -12Q-3 -17 4 -49Q8 -21 19 -23Q11 -18 13 -9Q25 16 -14 6Z',j%3?'#f97829':'#ffca50',null)
    oval(0,0,8,11,'#ffea94');end()
   }
   glow(cx,cy-r*.31,r*1.8,fire,(1-age/1.61))
  }
  if(age<.54){oval(cx,cy,r*(.24+age*2),r*(.24+age*2)*.37,null,'#ffdf95',3);glow(cx,cy,r*1.4,ivory,1-age/.54)}
  end()
 }
}
function dragon(d,t,near){
 let j=d.i,now=min(t,d.out)
 if(t>now+2.35)return
 let p=vec(...fly(j,now)),k=sizeAt(p)
 if(k<=0||k>330)return
 let f=t-now
 let [x,y]=project(p)
 if(x<-23*k||x>W+k*6)return
 let scale=k*.0185
 let nodes=[]
 for(let n=0;n<40;n++){
  let u=n/39,v=now+j*2.71,off=u*18.6
  let b=vec(p.x+off,p.y+.28+u*3.3+2.29*sin(10*u-v*2.35)*sin(u*pi),p.z+u*4*sin(u*6+v*1.6))
  nodes.push([...project(b),sizeAt(b)*(.97-.81*u*u)])
 }
 alpha(1-step(f,0,2.14));loc(0,f*f*k*2.88)
 ribbon(nodes,t,j,near)
 loc(x,y,.19+.21*sin(j+t*2.2),scale)
 if(near||scale>.29)head(t,j,.27+.21*sin(t*4))
 else{
  P('M-148 45L-62 1L-14 -61L24 -44L96 -89L63 -12L98 21L23 38L-129 66Z','#41887d',ink,5)
  P('M-39 -33L-19 -128L-16 -61L62 -158L15 -31Z','#dbc896',ink,4)
  stroke('M-60 14L-27 4',ink,8)
 }
 end()
 if(f>0)glow(x,y,k*5,gold,.77)
 end();end()
}
export function cameraView(x,y,h,dx,dy,dz,roll=0,z=0){
 cameraAt(x+dx,y+dy,z+dz,x,y,z,roll,Math.atan(h*.5/Math.hypot(dx,dy,dz))*360/pi)
}
export function field(b,t,style,u,sec){
 let i=b.trial-1
 const alive=b.knights.filter(k=>k.out>t),centre=20+t*2.31
 let wide=style==='wide',high=style==='high',impact=style==='fire',rush=style==='rush',goal=style==='line',air=style==='air',focus=style==='aim'
 let who=alive[0]||b.knights[182]
 if(goal||t>42&&b.trial===1)who=b.runner||b.knights[182]
 const [xx,zz]=pos(who,t)
 let q=impact?b.attacks.reduce((a,v)=>abs(v.at-t)<abs(a.at-t)?v:a):null
 if(impact){
  // Track a fixed blast for the whole cut.
  q=b.attacks.reduce((a,v)=>abs(v.at-(t-u*1.8+.84))<abs(a.at-(t-u*1.8+.84))?v:a)
  if(t>9&&t<12.5&&i===0)q=b.attacks.find(a=>a.j===4)
 }
 let cx=wide?centre+11:impact?q.x:goal?xx+3:focus?centre+5:rush?xx:centre
 let z=impact?q.z:goal||rush?zz:0
 let cy=air?13:wide?6:high?2:impact?2.45:goal?2.1:rush?1.43:5
 let h=wide?48:high?i===0?54:95:impact?15:goal?8:rush?5:air?22:focus?34:27
 const near=rush||goal||impact
 let dx=wide?21*sin(.55*sec):high?1:near?3.2*cos(sec*.5):-14+18*u
 let dy=high?135:wide?28:impact?20:near?1.47:air?1:8
 let dz=high?37:wide?118:near?impact?23:12:air?83:85
 cameraView(cx,cy,h*(1.07-.14*u),dx,dy,dz,0,z)
 sky(sec,i,-100+31*sin(sec*.13),dx/27)
 let floor=pt(cx,0,z-48)[1]
 if(high||wide||impact)floor=high?-22:pt(cx,0,z-110)[1]
 floor=max(-145,min(floor,475))
 lawn(sec,i,floor)
 // Measured roadside lanterns, the river and the crossing line.
 if(high||wide){
  for(let k of [-1,1]){
   let at=(x,d)=>pt(x,0,k*d)
   if(k<0){
    poly([at(-100,46),at(280,46),at(280,77),at(-100,77)],'#2b6776')
    for(let n=0;n<54;n++)line([at(n*4,47+sin(n)*3),at(n*4+8,47+cos(n+sec)*3)],'#81bbbc78',1.7)
   }
  }
 }
 if(cx>82){
  let [x,y]=pt(150,0,-12)
  line([pt(150,.02,-43),pt(150,.02,high?42:Math.min(42,z+dz-4))],gold,3)
  if(!high){plane(vec(151,0,z-3),0,1.8);gate(sec,t>=b.end-.15?1:0);end()}
 }
 for(let n=0;n<=16;n++){
  let p=vec(n*10,0,z-24),s=sizeAt(p)
  if(s<0)continue
  let [x,y]=project(p)
  if(x<-10||x>1300)continue
  line([[x,y],[x,y-3*s]],ink,s*.15);oval(x,y-3*s,s*.27,s*.39,gold);glow(x,y-3*s,s*1.7,'#ff9b40',.64)
 }
 let queue=[]
 for(let k of b.knights){
  if(k.out<t-.73)continue
  let [x,z0]=pos(k,min(t,k.out)),p=vec(x,0,z0),a=sizeAt(p)
  if(a<=0||a>430)continue
  let [px,py]=project(p)
  if(px< -2*a||px>1280+3*a||py< -a||py>720+3.4*a)continue
  queue.push([py,px,a,k])
 }
 queue.sort((a,b)=>a[0]-b[0])
 for(let [py,px,s,k] of queue){
  if(k.out<=t){
    let u=(t-k.out)/.73
    star(px,py-(1+u*2)*s,(1-u)*s,ivory,t*3);continue
  }
  if(high||s<5){
   oval(px,py,max(1.4,s*.5),max(1.4,s*.51),k.archer?'#74ffdc':'#ffe6b4',ink,.8)
  }else{
   let a=s*2.41/168
   oval(px,py,s*.74,s*.15,'#15223777')
   c.drawImage(trooper(t+k.i*.16,k.archer,k.i%19===0),px-a*107,py-a*155,180*a,168*a)
   if(k.i%19===0&&s>8){
    line([[px,py],[px,py-3.03*s]],'#45282a',.087*s)
    poly([[px,py-3*s],[px-1.42*s,py-(2.73+.26*sin(t*8+k.i))*s],[px,py-2.33*s]],'#ed4e37')
   }
  }
 }
 for(let d of b.sky)dragon(d,t,near||air)
 for(let a of b.arrows)if(a.t<=t&&t<a.at)projectile(a,t,true)
 for(let a of b.attacks)if(a.t<=t&&t<a.at+2.65)projectile(a,t,false)
}
