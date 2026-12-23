import {c,createCanvas,use,W,H,step,sin,cos,abs,min,max,rand,grad,rect,oval,poly,line,loc,alpha,glow,end,star,P,stroke,path,pt,plane,vec,project,sizeAt,camera,cameraAt,pi,ivory,dark,gold,cyan,fire,clamp,mix,vignette,label,pulse} from './ink.js'
import {rounds,fly,pos,GOAL} from './battle.js'
import {spirit,head} from './wind.js'
import {sky,lawn,gate,dust} from './pass.js'
import {guard} from './guard.js'
import {trooper,field,cameraView} from './field.js'
import {shot} from './direction.js'
import fs from 'node:fs'
const score=JSON.parse(fs.readFileSync('results.json')),sounds={}
const navy='#101f30',ink='#101a27',mint='#acedd7',paper='#faedce',rust='#d55336',serif='Noto Serif Display',sans='Noto Sans'
function fill(col,a=1){alpha(a);rect(-10,-10,1300,740,col);end()}
function card(s,x,y,size,color=paper,font=serif,spacing=0){
 label(s,x,y,size,color,font,'center',spacing,navy)
}
function troopers(t,count=9,running=true){
 for(let layer=0;layer<3;layer++){
  let h=230+83*layer
  for(let n=0;n<count;n++){
   let x=(n*(154+layer*34)+layer*91+((running?110:3)*t)%1840)%1840-280
   c.drawImage(trooper(n*.56+t*(running?.83:.09),n%3===0,n%4===0),x,584+layer*76-h,h*180/168,h)
  }
 }
}
function lines(t,amount){
 alpha(amount)
 for(let n=0;n<37;n++){
  let y=720*rand(n),x=(t*(89+664*rand(n))%2032)-330+76*sin(n)
  line([[x,y],[x-276*rand(n),y+22]],'#ffefbb73',1.8)
 }
 end()
}
function filmArt(a){
 const {mode:m,t,u,time,trial,index,short}=a,i=trial-1,j=a.j
 let voice=sounds[a.name].C[Math.floor(t*24)]||0
 let shake=sin(3*t)
 let pan=(index%2?u:1-u)*.72-.33
 let zoom=1+.07*u
 sky(t,i,0,pan)
 if(m==='captain'||m==='march'||m==='last'){
  let march=m==='march'||m==='last'
  const z=short?2.45: (m==='last'?1.86:march?2.65:index%2?4.7:3.4)
  lawn(t,i,513)
  if(m==='last'){
   loc(1086,591,.02,.95);gate(t);end()
   loc(594,163,-.14,.93);spirit(t,4,.34);end()
  }else{
   if(march||index%2===1)troopers(t,13,march)
   fill(grad(0,0,0,720,'#1831471f','#14203088'))
  }
  let x=short?616:m==='last'?363+166*u: m==='march'?593+88*pan:index%2?492:724
  loc(x,(m==='last'?712:305+298*z*zoom)+7*shake,march?-.035:-.029,z*zoom)
  guard(t,{run:march?.89:0,amp:voice,tilt:-.14+.15*u+.064*shake,strong:.91,wind:march?1.18:.91,swing:.38+(march?.34*sin(t*4):.25*sin(t*1.35))});end()
  if(march)lines(t,.48)
 }else if(m==='poster'){
  loc(short?519:381,short?168:259,-.13,short?.97:1.55);spirit(t,0,.12);end()
  loc(short?713:840,short?705:773,0,short?1.31:1.77);guard(t,{swing:.3,wind:.91});end()
  if(t<24&&!short){
   rect(0,392,1280,328,grad(0,392,0,720,'#06182a00','#07192bfe'))
   card('1,000 KNIGHTS',389,504,79)
   card('vs  10 DRAGONS',393,598,74,gold)
   card('W H A T   I F   S I M U L A T O R',394,672,18,mint,sans)
  }
  if(t>533){rect(0,532,1280,200,grad(0,532,0,720,'#06182a00','#06182af5'));card('WHAT IF SIMULATOR',640,626,41,paper,serif,4);card('NAG   /   THE RIVER BELL',640,677,18,gold,sans,5)}
 }else if(m==='serpent'||m==='wyrm'||m==='pack'){
  if(m==='pack'){
   for(let n=0;n<10;n++){
    let f=(n%2)*.54+.33,ang=t*.78+n
    loc((n%4)*346+36+104*cos(ang),108+n*48+48*sin(ang),-.24+.08*sin(n),f*.46);spirit(t,n,.4,0);end()
   }
   fill('#0b2649',.23)
  }
  let h=m==='wyrm'?short?1.74:2.84:m==='pack'?1.27:1.75
  loc(short?749:535+166*pan,292+79*sin(t*.71),-.25+.11*cos(t*.81),h*zoom)
  spirit(t,j,.3+max(0,sin(t*2.7))*.65);end()
  if(m==='wyrm'&&(t>100||short)){glow(325,542,237,'#ff912a',.51+.27*cos(t*4))}
 }else if(m==='army'){
  lawn(t,i,490)
  loc(752-272*u,155+14*shake,.02,.68);spirit(t,0);end()
  troopers(t,14)
  if(!short&&t>85&&t<235){
   let title=i===0?'THE SHIELD WALL':'FIVE COMPANIES'
   card(title,640,235,66)
   card('TRIAL    0'+trial,640,169,23,gold,sans,6)
  }
 }else if(m==='bell'){
  lawn(t,i,537)
  loc(647,748,.013*sin(t),1.57+.14*u);gate(t,t>300||short?1:0);end()
  if(t>300||short)glow(646,306,400,'#ffd658',.73*abs(cos(t*4)))
 }else if(m==='volley'){
  lawn(t,i,510);loc(923-232*u,171,.13,.61);spirit(t,4,.22);end()
  for(let n=0;n<6;n++)c.drawImage(trooper(n*1.34+t*.12,true,false),-232+n*245,312+31*sin(n),564,527)
  for(let n=0;n<40;n++){
   let f=(t*1.46+rand(n)*.66)%1
   let x=1262*rand(n*18)+f*475-305,y=572-657*f-152*sin(f*pi)
   loc(x,y,-1.06+.41*f);line([[-94,0],[2,0]],ink,5);line([[-81,-1],[0,-1]],gold,2.2);poly([[14,0],[-10,-5],[-5,0],[-10,5]],ivory);end()
  }
 }else return false
 return true
}
function overlay({t,short,trial,time,mode:m,u}){
 let b=rounds[trial-1],s=b.count(time)
 if(!short){
  loc(40,39)
  for(let n=0;n<2;n++){
   loc(n*159,0);rect(0,0,152,52,'#0e2033da');rect(0,0,4,52,n?mint:gold)
   label(n?'DRAGONS':'KNIGHTS',17,12,12,n?mint:gold,sans,'left',1.65)
   label(s[n].toLocaleString('en-US'),16,34,26,ivory,sans,'left');end()
  }
  end()
  rect(1015,39,223,52,'#0e2033d9')
  card('0'+trial+'    /    '+time.toFixed(1)+' s',1128,65,21,paper,sans,2)
  rect(1015,89,223*clamp(time/50),2,gold)
 }
 if(m==='rewind'){
  alpha(.7);for(let n=0;n<163;n++){rect(0,rand(t+n)*721,1280,rand(n)*3,'#daefe924')}end()
  card('◀◀',640,365,136,ivory,sans)
 }
}
function chart(a){
 const {mode:m,t,u,time,trial,short,name}=a
 fill('#11253d',.82)
 for(let y=42;y<=672;y+=42)line([[0,y],[1280,y]],'#8bece011',1)
 for(let x=10;x<1280;x+=42)line([[x,0],[x,720]],'#8bece011',1)
 const title=s=>card(s,640,short?123:94,short?31:50,paper,serif,1)
 if(m==='map'||m==='wall'||m==='lanes'){
  let single=m==='wall'||trial===1&&m==='map',r=short?4.3:6.4
  title(m==='map'?(single?'THE CROSSING':'PICK YOUR LANE'):single?'40  ×  25':'5  ×  200')
  let b=rounds[single?0:1],x0=short?478:m==='map'?154:436
  if(m==='map'&&!short){
   for(let j=0;j<=6;j++){
    const x=x0+j*158
    line([[x,165],[x,608]],j===6?gold:'#a6ceb24c',j===6?4:1)
    card(j*25+' m',x,640,20,j===6?gold:paper,sans)
   }
   for(let j=0;j<10;j++){let v=fly(j,time),x=x0+v[0]*6.32;star(x,378+v[2]*5,20,mint);glow(x,378+v[2]*5,42,cyan,.36)}
  }
  for(let k of b.knights){
   let [x,z]=pos(k,time*.33)
   let px=x0+(x+12*u)*r,py=383+z*(single?9.5:5.7)
   oval(px,py,r*.42,r*.44,k.archer?mint:gold)
  }
  if(m!=='map'||short)card(single?'ONE WALL':'FIVE LANES',640,625,29,gold,sans,4)
  if(!single)for(let j=0;j<5;j++)card(String(j+1),x0-39,383+(j-2)*102.6,26,mint,sans)
 }else if(m==='radius'||m==='strike'||m==='target'||m==='trajectory'){
  if(m==='radius'||m==='strike'&&name!=='Aim'&&t<300){
   let b=rounds[0],effect=b.attacks.find(a=>a.j===4),blast=m==='strike'
   let g=short?31:37
   for(let k of b.knights){
    if(k.out<11.5)continue
    let [x,z]=pos(k,11.5),p=640+(x-effect.x)*g,q=378+(z-effect.z)*g
    if(p<30||p>1250||q<175||q>621)continue
    let hit=k.out===11.5
    oval(p,q,7,7,hit&&blast?'#f56933':k.archer?mint:'#e3dbc0')
   }
   let r=g*5*(.95+.05*step(u,0,.4))
   oval(640,378,r,r,'#ec642b61','#ffbf6a',3)
   glow(640,378,243,fire,.14+.14*sin(t*4))
   title(blast?'ONE STRIKE':'BLAST RADIUS')
   if(blast)card('−66',640,386,87,ivory)
   else {line([[640,378],[640+r,378]],gold,3);card('5 m',640+r*.5,345,31,ivory,sans)}
  }else if(m==='target'||m==='strike'){
   let isDouble=t>300||short
   title(isDouble?'FOCUS FIRE':'HITS TO GROUND')
   let z=short?.65:1
   for(let j=0;j<(isDouble?2:1);j++){
    let x=isDouble?640+(j?1:-1)*254*z:640
    loc(x-9,300,-.12,1.08*z);head(t,j*4);end()
    for(let n=0;n<16;n++){rect(x+((n%8)-4)*36*z,438+Math.floor(n/8)*29,31*z,21,n<16*u?gold:'#394962')}
    card(m==='strike'?(j?'14.25 s':'14.00 s'):isDouble?(j?'RIGHT':'LEFT'):'16 HITS',x,566,33*z,gold,sans)
   }
  }else{
   title(t<381?'LEAD THE TARGET':'THE DRAGON TURNS')
   let q=t>381?1:0
   let x=236+815*u,y=541-294*u-110*sin(pi*u)
   for(let k=0;k<32;k++){
    let v=k/32;oval(236+815*v,541-294*v-110*sin(pi*v),3,3,gold)
   }
   loc(783+272*u,248+174*q*u,-.15,.79);head(t,0);end()
   star(1051,247,32,gold);line([[x-61,y+23],[x,y]],ivory,5)
  }
 }else if(m==='fail'||m==='victory'){
  let b=rounds[trial-1]
  title(m==='fail'?'THE BELL STAYS SILENT':'THE BELL RINGS')
  loc(640,583,0,.87);gate(t,m==='fail'?0:.95);end()
  card(b.count(b.end)[0]+' STILL STANDING',640,623,45,gold,sans)
 }else{
  let compare=m==='compare',grid=m==='grid'
  let names=['SHIELD WALL','FIVE LANES','FOCUS FIRE']
  let nums=score.map(s=>s.survivors[0])
  let top='STILL STANDING',cap=170
  if(compare){
   let k=Math.round(time)
   if(trial===3){k=15;names=names.slice(1);nums=[700,700];cap=1000;top='DRAGONS AT 15 s';nums=[10,8];cap=10}
   else{names=names.slice(0,2);k=k>16?30:10;nums=rounds.slice(0,2).map(b=>b.count(k)[0]);top='AFTER '+k+' SECONDS';cap=1000}
  }
  if(grid){nums=score.map(s=>s.wins);top='30 REMATCHES EACH';cap=30}
  if(m==='aimstats'){top='BOLTS THAT HIT';nums=[148,117];names=names.slice(1)}
  if(m==='means'){top='AVERAGE SURVIVORS';nums=score.map(s=>Math.round(s.mean));cap=240}
  if(m==='survivors'&&t<334){top='SURVIVORS BY LANE';nums=[6,1,2,3,93];names=nums.map((_,j)=>'LANE  '+(j+1));cap=100}
  title(top)
  const width=short?360:830
  for(let n=0;n<nums.length;n++){
   let x=640-width/2,y=183+(n+.42)*432/nums.length
   let f=step(u,0,.28)
   let col=n?mint:gold
   label(names[n],x,y-32,short?20:24,col,sans,'left',2)
   label(''+nums[n]+(grid?'  /  30':''),x+width,y-33,short?29:37,paper,sans,'right')
   if(!grid){
    rect(x,y,width,21,'#293f55')
    rect(x,y,width*nums[n]/cap*(.71+.29*f),21,col)
   }else for(let j=0;j<30;j++)rect(x+j*width/30,y,22,25,j>=nums[n]?rust:j<30*f?col:'#3e5366')
  }
 }
}
function compose(a){
 const {mode:m,t,u,trial,time,short}=a
 loc();rect(0,0,W,H,navy)
 const art=filmArt(a)
 if(!art){
  if(['air','rush','line','high','wide','aim','fire','rewind'].includes(m)){
   field(rounds[trial-1],time,m==='rewind'?'wide':m,u,t)
   overlay(a)
  }else chart(a)
 }
 dust(t,t>98&&t<443,art?41:22);vignette(.38)
 if(!short&&t>538.98)fill(navy,step(t,538.98,540))
 end()
}
export function picture(name,t){
 if(!sounds[name])sounds[name]=JSON.parse(fs.readFileSync('build/'+name+'/talk.json'))
 let a=shot(name,t)
 if(!a.short)compose(a)
 else vertical(a)
}
const subtitles={},slogans={
 Blast:['ONE DRAGON','How many knights?'],
 Bet:['WALL OR LANES?','Pick your formation'],
 Aim:['FEWER HITS','More survivors?']
}
function subtitle(name,t){
 if(!subtitles[name]){
  const stamp=s=>s.split(':').reduce((n,k)=>60*n+Number(k.replace(',','.')),0)
  subtitles[name]=fs.readFileSync('film/'+name+'.en.srt','utf8').trim().split(/\n\s*\n/).map(entry=>{
   let [,range,...text]=entry.split('\n'),[a,b]=range.split(' --> ').map(stamp)
   let words=text.join(' ').split(' '),best=[],cost=1e6
   c.font='bold 31px "Noto Sans"'
   for(let i=1;i<=words.length;i++){
    let lines=[words.slice(0,i).join(' '),words.slice(i).join(' ')].filter(Boolean)
    let w=Math.max(...lines.map(s=>c.measureText(s).width))
    if(w<=557&&lines.length===1){cost=w;best=lines;break}
    if(w<cost){cost=w;best=lines}
   }
   return {a,b,lines:best,size:Math.min(31,Math.floor(31*546/cost))}
  })
 }
 return subtitles[name].find(s=>s.a<=t&&t<=s.b)
}
export function vertical(a,cover=false){
 const {t,name}=a
 loc()
 rect(0,0,720,1280,grad(0,0,0,1280,'#0f2239','#25485b','#071525'))
 let [headline,hook]=slogans[name]
 const top=238,bottom=1008
 loc()
 c.beginPath();c.rect(0,top,720,bottom-top);c.clip()
 loc(360,(top+bottom)/2,0,1.08);c.translate(-640,-360)
 compose(a);end();end()
 rect(0,bottom-110,720,270,grad(0,bottom-110,0,bottom+130,'#09192c00','#0a1a2e','#0f223900'))
 for(let x of [70,650])star(x,71,10,gold,t*.3)
 card('WHAT IF SIMULATOR',360,69,18,mint,sans,5)
 card(headline,360,134,name==='Bet'?61:70,paper,serif)
 card(hook,360,198,33,gold,sans,1)
 rect(0,top-3,720,3,gold)
 rect(0,bottom,720,2,'#345466')
 rect(0,bottom,720*(cover?1:t/30),2,gold)
 let sub=subtitle(name,t)
 if(sub&&!cover){
  let y=1066-20*(sub.lines.length-1)
  sub.lines.forEach((s,i)=>card(s,329,y+42*i,sub.size||30,ivory,sans))
 }else if(cover)card('1,000 KNIGHTS  vs  10 DRAGONS',353,1071,26,gold,sans)
 end()
}
