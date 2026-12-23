import {c,createCanvas,use,W,H,step,sin,cos,abs,min,max,rand,grad,rect,oval,poly,line,loc,alpha,glow,end,star,P,stroke,path,pt,plane,vec,project,sizeAt,camera,pi,ivory,dark,gold,cyan,fire} from './ink.js'
const cache=new Map()
function layer(id,w,h,fn){
 if(!cache.has(id)){
  let cv=createCanvas(w,h),old=c;use(cv.getContext('2d'));fn();use(old);cache.set(id,cv)
 }
 return cache.get(id)
}
const palettes=[
 ['#071f39','#095177','#267b94','#80b0b0','#255671','#224865','#153952','#142e45','#0d263b','#335d62','#173c42'],
 ['#112940','#245280','#6f8caf','#fcae80','#625878','#455470','#29465b','#263750','#1d2c40','#67655c','#333d49'],
 ['#1d365a','#446b88','#f59483','#ffe1a3','#885c62','#805263','#503951','#353550','#202a42','#88745c','#484c53']]
function treetop(x,y,r,col,lit,seed){
 oval(x,y+r*.53,r,r,col)
 for(let j=0;j<20;j++){
  const a=pi*(.4+rand(j+seed)*1.76),s=r*(.28+rand(j+seed*3)*.26)
  let u=x+sin(a)*.78*r,v=y+.5*r+cos(a)*r*.77
  oval(u,v,s,s,col)
  if(v<y)for(let k=0;k<8;k++)oval(u+s*(rand(k+seed*j)-.5)*1.55,v-s*(.88+.27*rand(k+seed)),s*.26,s*.25,lit)
 }
}
function towers(x,y,s){
 loc(x,y,0,s)
 for(let k=0;k<4;k++){
  const w=59-k*9,h=44
  rect(-w*.7,-h,w*1.4,h,'#233348')
  rect(-w*.68,-h,w*.52,h,'#486172')
  for(let n=-2;n<=2;n++){
   rect(n*w*.23-2,-30,6,16,n%2?'#ffcd79':'#182737')
   if(n%2)glow(n*w*.23,-19,18,'#ffb647',.53)
  }
  loc(0,-h,0,w/61,1)
  P('M-80 2Q-22 -3 0 -33Q33 -1 85 1Q36 12 0 7Q-44 12 -80 2Z','#18293e','#132539',2)
  stroke('M-77 2Q-22 -2 0 -32Q35 0 83 1','#6b7b82',1.8);end()
  c.translate(0,-h-9)
 }
 stroke('M0 0V-66','#1a2636',5);oval(0,-52,5,6,gold);end()
}
function far(i){
 return layer('sky'+i,2100,1400,()=>{
  let p=palettes[i]
  rect(0,0,2100,1400,grad(0,90,0,831,...p.slice(0,4)))
  for(let n=0;n<750;n++){
   let x=2100*rand(n),y=760*rand(241+n)
   oval(x,y,.5+rand(n+349)**5*1.48,.5+rand(n+349)**5*1.48,i?'#ffe9d28a':'#ffeeadcb')
   if(n%97===0)star(x,y,4,'#ffefd9')
  }
  let y=[479,604,708][i]
  glow(1326,y,322,i?'#ffc270':'#bbfffd',.43)
  oval(1326,y,74,74,i?'#fff5b9':'#f6edd0')
  for(let n=0;n<72;n++){
   let x=rand(n*9)*2130,y=338+rand(n+55)*432,u=rand(n+154)*221+27
   const color=i?'#ffdfb345':'#73b5c53b'
   oval(x,y,u,2.4+u*.026,color)
   for(let j=0;j<9;j++)oval(x+u*(rand(n*18+j)-.5)*1.5,y-1-u*.063*rand(j+n),u*.31*rand(n+j+98),u*.074*rand(n+9*j),color)
  }
  for(let k=0;k<4;k++){
   let points=[]
   for(let x=-6;x<=2112;x+=4){
    let h=675+54*k+(49+21*cos(k))*sin(x*.012+k*3)+26*cos(x*.021+k)+6*sin(x*.085+k)+7*rand(x+k)
    points.push([x,h])
   }
   poly([...points,[2112,1401],[-6,1401]],p[4+k])
   for(let j=0;j<76;j++){
    let u=Math.floor(rand(j+k*76)*points.length),[x,y]=points[u]
    oval(x,y+21,69,8,'#94beb918')
   }
  }
  towers(1512,821,.93);towers(1430,849,.47);towers(1577,834,.59);towers(419,798,.64)
  for(let x=0;x<2170;x+=23){
   let y=821+24*sin(x*.024)+12*cos(.067*x)
   treetop(x,y,20+rand(x)*41,p[7],i?'#435575':'#28536a',x)
   rect(x-16,y+18,36,320,p[7])
  }
  for(let n=0;n<136;n++){
   let x=rand(n)*2160,y=823+rand(n+332)*101
   oval(x,y,2,2,ivory);glow(x,y,11,'#ff973d',.54)
  }
  for(let x=0;x<2140;x+=49){
   let y=929+65*cos(x*.01)+44*sin(x*.017)
   treetop(x,y,49+rand(x)*35,p[8],i?'#354159':'#16364c',x+745)
   rect(x-31,y+46,75,378,p[8])
  }
 })
}
export function sky(t,i=0,h=0,pan=0){
 const img=far(i)
 c.drawImage(img,-413-140*pan+22*sin(t*.097),-414+h)
}
export function lawn(t,i,h){
 const p=palettes[i]
 const img=layer('grass'+i,1600,970,()=>{
  rect(0,0,1600,970,grad(0,0,0,700,p[9],p[10],p[8]))
  for(let k=0;k<10;k++){
   let y=k*21
   oval(740,y,1084,1.3+rand(k+4)*8,'#b4d7ce17')
  }
  for(let k=0;k<5600;k++){
   let x=rand(k)*1610,y=rand(k*31)*954,u=y/200+1
   let f=k%3===2?'#a1ca9f38':k%3===1?'#152c4842':'#9de2d52e'
   line([[x,y],[x+rand(30+k)*16*u,y-rand(k*5)*u]],f,.4+rand(22+k)*2.1)
   if(k%2===0)poly([[x,y],[x-(k%7)*u*.65,y-4*u],[x-3*u,y+u],[x-5*u,y-2*u]],f)
  }
 })
 c.drawImage(img,-162+34*sin(t*.25),h)
}
export function dust(t,red=false,n=46){
 for(let k=0;k<n;k++){
  let x=(rand(k*9)*1480+t*(14+rand(k)*55))%1480-90,y=804-(rand(k+31)*891+t*(5+rand(k+91)*27))%898+7*sin(t*3+k)
  let r=(.71+.56*cos(k+t*2))*rand(k+70)*2.3
  if(k%4===0)glow(x,y,13*r,red?'#ff632b':'#c5ed97',.34)
  oval(x,y,r,.74*r,red?'#ffd27d':'#fff4bf')
 }
}
export function gate(t,angle=0){
 for(let s of [-1,1]){
  loc(218*s,0,0,s,1)
  P('M-17 63L-14 -460L10 -460L24 63Z','#974739','#182839',3)
  rect(-15,-430,11,490,'#673736')
  for(let y of [-365,-69,-38,-14])rect(-18,y,40,12,'#233246')
  P('M-34 2L-32 -36L27 -36L39 1Z','#4a5560','#253342',3)
  loc(0,-280);rect(-31,0,61,65,'#1f2834')
  rect(-20,5,41,51,'#f9b359');rect(-3,4,6,55,'#743d32');glow(0,19,104,'#ffa53c',.76);end()
  end()
 }
 rect(-268,-376,536,19,'#863934');rect(-288,-456,576,31,'#632e31')
 P('M-327 -484Q-188 -445 0 -470Q202 -444 334 -484L291 -441Q142 -417 0 -431Q-176 -422 -296 -443Z','#253347','#182433',4)
 stroke('M-326 -483Q-175 -443 0 -469Q198 -444 332 -483','#7a8993',5)
 loc(0,-431,.22*angle*sin(5*t))
 stroke('M0 0V54','#47332a',12);oval(0,54,23,26,null,'#d7a45e',11)
 P('M-91 206L-73 180Q-71 53 0 68Q78 64 73 180L93 206Z',grad(-75,112,76,151,'#765340','#e0ac63','#ba7334','#5a433a'),'#26353d',4)
 rect(-88,195,178,11,'#fdc976')
 oval(0,208,91,9,'#362d30','#f0b660',4)
 for(let k=-2;k<=2;k++)oval(k*22,121+abs(k)*2,5,5,'#5d4034')
 star(0,158,29,'#694631');star(0,157,22,'#ffcd71')
 loc(0,207,-.46*angle*sin(5*t))
 oval(0,13,16,19,'#995832','#211c27',2)
 stroke('M0 24V165','#a56344',6)
 P('M-4 160L-11 210L0 199L8 222L6 171Z','#d93232');end();end()
}
