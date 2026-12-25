import fs from 'node:fs'
import {deserialize} from 'node:v8'
import {c,pi,sin,cos,abs,min,max,path,loc,end,oval,line,poly,rect,star,grad,glow,P,stroke,dark,ivory,gold,cyan,fire,step,alpha,label,rand,clamp,mix,dust,vignette,pt,cameraAt,vec,sizeAt} from './ink.js'
import {acid,red,blue,yellow,txt,block,paper,runner,closeActor} from './actors.js'
import {ferry} from './harbor.js'
const water='#058098',ocean='#033857',ink='#092440',sky='#88e4e6',cream='#ffefb9',leaf='#0c7167',sand='#e69e4b',orange='#fa582c'
export function coast(t){
 rect(0,-88,1280,810,grad(0,0,0,390,'#082b70','#348bc1','#8ceae4','#fff4ba'))
 oval(922,156,73,73,ivory);glow(922,156,202,'#ffb74b',.72)
 for(let i=0;i<8;i++){
   let x=(i*297+12*t)%1770-285,y=90+177*rand(i)
   loc(x,y,0,.7+rand(7+i))
   P('M-100 0Q-69 -20 -46 -13Q-40 -41 -23 -33Q5 -85 23 -35Q65 -48 68 -17Q102 -29 148 2Z','#fcffecce',null)
   P('M-110 2Q-22 -8 19 -8L74 -4 150 1Z','#fffced',null);end()
 }
 for(let i=0;i<15;i++){
   let x=(i*89)%1450,y=384-89*rand(i)
   poly([[x-180,413],[x-85,y+33],[x-24,y-5],[x,y+13],[x+31,y+4],[x+105,415]],'#368096')
   poly([[x-24,y-5],[x-61,y+66],[x,y+13]],'#73b9b1')
 }
 rect(0,390,1280,382,grad(0,390,0,720,'#1186ac','#25bec0','#035384'))
 for(let i=0;i<133;i++){
  let y=394+rand(i+77)*348,x=(rand(i)*1460+31*t)%1460-156
  rect(x,y,22+rand(34*i)*104,1+y/500,abs(x-890)<130?'#fffca4b0':'#bafcff80')
 }
 for(let i=0;i<8;i++){
  let x=(i*83+34*t)%1680-85,y=100+18*sin(i+t)+i*13
  line([[x-14,y+sin(i+5*t)*11],[x,y+4],[x+15,y+sin(i+5*t)*11]],ink,2.4)
 }
}
export function cliff(x,y,s){
 loc(x,y,0,s)
 P('M-321 21L-253 -26 -192 -39 -171 -91 -111 -127 -19 -158 157 -128 177 -66 249 -46 283 6 325 18Z','#214459',ink,4)
 P('M-238 1L-166 -78 -160 -28 -117 -65 -138 4ZM-51 -12L-17 -111 12 -92 -14 -26ZM139 -95L218 -35 231 -16 143 -32Z','#55827c',null)
 P('M-245 -32Q-239 -66 -206 -60Q-218 -108 -164 -111Q-171 -147 -109 -142Q-68 -170 -11 -161Q90 -166 152 -143Q184 -133 182 -108Q235 -110 229 -68L190 -62 154 -93 82 -105 20 -94 -15 -122 -91 -98 -167 -99 -168 -74Z',leaf,ink,3)
 P('M-203 -74Q-205 -102 -156 -102Q-108 -169 -36 -148L14 -149 72 -142 28 -119 -45 -136 -83 -116 -131 -116 -153 -89Z','#8fbf57',null)
 end()
}
export function palm(t,x,y,s){
 loc(x,y,.13*sin(t*.61),s)
 P('M-11 0Q15 -76 -11 -159L-7 -164Q31 -89 11 0Z','#794a41',ink,3)
 loc(-7,-159,.08*sin(t*3.1))
 for(let i=0;i<6;i++){
   loc(0,0,-.8+(i%3)*.65,i<3?1:-1,1)
   P('M-4 0Q71 -40 129 35L90 19 75 -1 76 16 48 6 33 -5 33 8Z',i%2?'#208b64':'#07535a',ink,2)
   stroke('M3 0Q55 -15 104 18','#8aba5e',2);end()
 }end();end()
}
export function wave(t,l=0){
 for(let j=0;j<3;j++){
   let pts=[],u=t*1.9+j*2
   for(let i=-1;i<=86;i++)pts.push([16*i,569+j*85+23*cos(i*.16+u)+8*sin(i*.5+u*.9)-l*200])
   poly([...pts,[1390,778],[-130,778]],['#55dacf','#057ba3','#064e80'][j])
   line(pts,j?sky:ivory,9-j*2)
   for(let i=0;i<22;i++){let [x,y]=pts[i*4];oval(x+11*sin(u+i),y-6-10*abs(sin(u*2+i)),10,3,j?sky:ivory)}
 }
}
export function raft(t,x,y,s,full=true,kit=true){
 loc(x,y+6*sin(3*t),.047*cos(3*t),s)
 oval(0,29,220,15,'#06334d88')
 P('M-192 -37Q-239 -10 -157 22L142 22Q215 2 202 -42L147 -64 -147 -64Z','#c84426',ink,5)
 oval(3,-46,184,30,ink)
 if(full)for(let i=0;i<12;i++){
  runner(kit&&i===5?99:i,-130+51*(i%6)+8*Math.floor(i/6),-27+18*Math.floor(i/6),99+i%3*8,t,1,false)
 }
 P('M-205 -37Q-195 -51 -146 -38Q38 -16 187 -52Q224 -41 187 -3L132 21 -143 20Q-190 16 -205 -37Z',orange,ink,5)
 stroke('M-180 -25Q-13 9 178 -30','#ffe785',6)
 for(let i of [-118,-53,43,105]){rect(i,-29,12,43,ink);rect(i+2,-25,7,17,ivory)}
 for(let i of [-1,1]){loc(92*i,-47,.76*sin(3*t)+.25*i);rect(-4,-53,8,147,cream);rect(-13,63,26,54,yellow);end()}
 oval(-105,27,105,4,cyan);oval(96,26,70,3,paper)
 end()
}
export function jetty(f,t,rock,close){
 const gone=f.t>=(rock?47.5:41)
 let left=rock?64:32,px=close?5:12+8*cos(t*.33),pz=close?15:31
 cameraAt(px-6,close?4:9,pz,px,1,1,0,37)
 let band=(x,z,w,h,col)=>poly([pt(x,0,z),pt(x+w,0,z),pt(x+w,0,z+h),pt(x,0,z+h)],col)
 band(-52,-6,51,13,cream)
 band(-1,-3,left+1,6,rock?'#394f61':'#703b2c')
 for(let i=-1;i<left;i++){
   let b=pt(i,0,3),e=pt(i+1,0,3)
   poly([b,e,[e[0],e[1]+24],[b[0],b[1]+24]],rock?'#173447':'#673539')
   band(i,-2.91,.939,5.82,rock?i%2?'#7b9b99':'#87aaa0':i%2?'#ffbf6d':'#ed9e50')
   if(i%4===0){
    let d=pt(i,0,3),a=pt(i,-3,3);line([d,a],ink,10)
    line([pt(i,0,-3),pt(i,1,-3)],ink,5)
   }
 }
 for(let s of [-1,1]){
  let x=pt(0,0,s*2.7),g=pt(0,3,s*2.7);line([x,g],ink,13);line([x,g],yellow,6)
 }
 let ps=f.actors.filter(a=>a.road===Number(rock)&&!a.state),q=0
 let sprites=[]
 for(let a of ps){
   let x=a.start===null?min(-.55,(f.t-a.delay/10)*a.v-(rock?32:38)):(f.t-a.start/10)*a.v
   if(a.start===null&&a.arrive!==null)x=-1-.62*(q++%15)
   let z=rand(a.id)*4-2,m=sizeAt(vec(x,0,z)),[dx,dy]=pt(x,0,z)
   if(m>0&&dx>-101&&dx<1380)sprites.push({m,dx,dy,a})
 }
 for(let {m,dx,dy,a} of sprites.sort((a,b)=>a.m-b.m)){
   oval(dx,dy,m*.69,m*.13,'#192e4966');runner(a.id,dx,dy,m*1.82,t,1,a.arrive===null||a.start!==null)
 }
 wave(t,gone?1.52:step(f.t,rock?40:32,rock?47.5:41)*.46)
}
let bank=[]
export function tide(p,t){
 if(!bank[p])bank[p]=deserialize(fs.readFileSync('build/tide'+p))
 return bank[p][Math.round(10*min(48,t))]
}
export function atlas(f,p,t){
 rect(0,0,1280,720,grad(0,0,1280,720,'#06456d','#042541'))
 for(let i=0;i<155;i++)rect((i*61+8*t)%1355-70,rand(i)*720,18+rand(55+i)*40,2,'#79ffed36')
 oval(116,360,196,230,'#f3bf75',ink,9);oval(1100,349,184,217,leaf,ink,9)
 for(let g of [0,1,2]){
  if(g===2&&p<3)continue
  let y=[197,364,526][g],col=[yellow,cyan,orange][g],gone=f.t>=[41,47.5,65][g]
  if(!gone)rect(196,y-24,848,48,g===2?'#2a608b':'#1c344b')
  rect(196,y-25,848,3,gone?red:col)
  txt(['WOOD  /  70 m','ROCK  /  96 m','RAFT  /  12 SEATS'][g],585,y-62,24,gone?red:col)
  if(gone)txt('UNDERWATER',606,y,22,red)
  if(g<2){let x=g?463:645;rect(x-5,y-37,10,75,gone?red:col)}
  let count=0,safe=0
  for(let a of f.actors.filter(x=>x.road===g)){
   if(a.state===1){safe++;continue}
   if(a.state===2)continue
   let s=a.start===null?min(1,max(0,(f.t-a.delay/10)*a.v/(g?32:38))):1
   let join=g?463:645
   let x=g===2?196+848*clamp((f.t-14)/25):196+(join-196)*s+(a.start!==null?(f.t-a.start/10)*a.v*(1044-join)/(g?64:32):0)
   if(s===1&&a.start===null)x-=count++%18*7
   oval(x+rand(a.id)*12-6,y+rand(a.id+99)*40-20,a.id===99?9:5,a.id===99?9:5,a.id===99?yellow:paper,ink,1)
  }
  txt(String(safe),1101,y,35,paper)
 }
}
