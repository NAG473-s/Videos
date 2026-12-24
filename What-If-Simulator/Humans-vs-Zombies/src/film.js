import fs from 'node:fs'
import {c,pi,sin,cos,abs,min,max,path,loc,end,oval,line,poly,rect,star,grad,glow,P,stroke,dark,ivory,gold,cyan,fire,step,alpha,label,rand,clamp,mix,dust,vignette} from './ink.js'
import {acid,red,blue,yellow,txt,block,paper,runner,closeActor} from './actors.js'
import {sky,car,ferry,streak} from './harbor.js'
import {frame,map,race} from './quay.js'
import {shot} from './direction.js'
const results=JSON.parse(fs.readFileSync('src/results.json')), bg='#07152a',sea='#122d49'
const speaker=fs.existsSync('src/lips.json')?JSON.parse(fs.readFileSync('src/lips.json')):{}
const labels=['ONE GATE','THREE GATES','ALARM  +18s','ALARM  +5s','ALARM  +15s']
const names=['One gate','Three gates','Alarm at 18s','Alarm at 5s','Alarm at 15s']
const hints={0:'LAST FERRY',5:'ONE EMPTY SEAT',15:'KIT   /   100',20:'THREE SECONDS',25:'REWIND',35:'60 SECONDS',50:'2.16 m/s',60:'120 ZOMBIES',65:'ONE TAG = OUT',70:'ONE CHARGE',75:'12 SECONDS',80:'NO ALARM',115:'FIRST TAG',125:'23.7s',130:'0.5s   /   TICKET',135:'2 EVERY SECOND',160:'24s LEFT',165:'NO ONE LEFT',180:'30   /   40   /   30',195:'6 EVERY SECOND',200:'75 SAVED?',220:'SAME FIRST TAG',230:'21 vs 9',235:'45 ABOARD',250:'HALF A SECOND',255:'23.4s',270:'MAKE NOISE?',280:'WAIT FOR IT',295:'HOLD',300:'ALARM ON',305:'U-TURN',310:'12 SECONDS',315:'ONE TARGET',320:'SILENCE',330:'90 ABOARD',335:'ONE SEAT LEFT',345:'1.7s TOO LATE',350:'99 ABOARD',355:'KIT   /   100',365:'ALARM ON',370:'CLEAR',380:'WRONG WAY',390:'GATES A + B',410:'16.3s',420:'FINAL RUN',430:'ALMOST',435:'NOW',440:'CLEAR',450:'SILENCE',455:'69 ABOARD',465:'100 ABOARD',470:'LUCK?',480:'30 NEW CROWDS',485:'SAME RUNNER',520:'KIT   /   100',530:'WHAT IF...'}
export function hero(role,t,u,voice=0,lucky=false){
 let dead=role==='Z',chief=role==='C',s=dead?6.55:chief?5.5:5.07
 sky(t,120*sin(t*.4))
 if(dead){rect(0,0,1280,720,'#183d42bd');glow(650,330,680,'#8dc426',.69)}
 else if(chief){ferry(t,440);rect(0,0,1280,720,'#07142650')}
 else{
  rect(0,468,1280,252,'#535568')
  for(let i=0;i<18;i++)runner((lucky?1:101)+i,1330-((i*102+95*t)%1450),492+i%4*58,123+i%4*48,t)
 }
 let d=chief?sin(t*3)*6:dead?sin(t*5)*14:sin(t*11)*14
 loc((chief?855:794)+sin(t*2)*22-40*u,332+d,-.05+.053*sin(t*2),s*(1+.14*u)*(dead||chief?-1:1),s*(1+.14*u))
 closeActor(role,t,voice,lucky?0:chief?.46:.28,lucky?.83:0);end()
 if(!chief&&!lucky)streak(t)
 if(chief){
  rect(42,186,310,40,bg);txt('HARBOR CONTROL',62,206,21,blue,'left',3)
  block('MARA',167,276,237,62,paper)
  for(let i=0;i<37;i++){let h=5+voice*(10+70*rand(i)*abs(sin(t*16+i*9)));rect(49+i*7,392-h/2,4,h,cyan)}
  oval(326,205,5,5,red)
 }
}
function info(k,p,t,u){
 let steps=step(u,0,.4)
 sky(t,124*sin(t*.25));rect(0,0,1280,720,'#061129d9')
 if(k==='grid'||k==='means'){
   let grid=k==='grid',from=t<490?0:t<495?1:3,focus=t<490?0:t<495?1:t<500?3:t<505?2:4
   txt(grid?'PERFECT RESCUES':'AVERAGE ABOARD',640,136,35,paper,'center',5)
   for(let [i,j] of [0,1,3,2,4].entries()){
     let y=216+i*79,col=j===focus?yellow:cyan
     rect(103,y-34,1074,70,j===focus?'#17516b':'#132743')
     txt(names[j],126,y,28,j===focus?yellow:paper,'left')
     let runs=results[j].runs
     if(grid){
       for(let [l,v] of runs.entries()){
         let x=390+l*20.8
         rect(x,y-20,14,40,'#061229')
         let h=v*.38*step(u,l*.012,l*.012+.17)
         rect(x,y+19-h,14,h,v===100?acid:'#557c9c')
       }
       txt(runs.filter(x=>x===100).length+' / 30',1145,y,28,col,'right')
     }else{
       rect(390,y-15,610,30,bg);rect(390,y-15,results[j].mean*6.1*steps,30,col)
       txt((j===4?'99.97':results[j].mean.toFixed(1)),1145,y,32,col,'right')
     }
   }
   txt(grid?'Lime bars mark runs with all 100 aboard':'Same 30 groups per strategy',638,615,25,grid?acid:blue)
 }else if(k==='delta'){
   txt('EVERY SEAT FILLED',640,163,40,paper,'center',4)
   for(let i=0;i<2;i++){
    let x=375+530*i
    txt(i?'15s ALARM':'18s ALARM',x,239,35,blue)
    block(i?'29 / 30':'12 / 30',x,347,380,100,i?acid:paper)
    for(let n=0;n<30;n++)oval(x-195+n%15*28,451+Math.floor(n/15)*32,10,10,n<(i?29:12)?acid:sea)
   }
   if(t>515)txt('Average difference    +0.57 seats',640,578,36,yellow)
 }else{
   txt('TAGGED',829,204,36,red);txt('ALARM',454,204,36,yellow)
   block('16.3s',829,311,290,103,paper);block('18s',454,311,250,103,yellow)
   rect(177,450,926,12,sea);rect(177,450,926*steps,12,red)
   for(let i=0;i<=20;i++)rect(177+i*46,440,3,31,paper)
   txt('How early would you ring it?',640,558,40,ivory)
 }
}
function status(f,p,t,k){
 let col=f.lure?yellow:blue
 rect(43,38,331,60,bg);rect(43,38,7,60,col);txt(labels[p],65,68,25,col,'left',1)
 txt(f.t.toFixed(1)+'s',354,68,24,paper,'right')
 if(f.lure){rect(43,98,331,8,yellow);rect(43,98,331*(f.t-[0,0,18,5,15][p])/12,8,bg)}
 rect(783,38,454,60,bg)
 txt(f.safe+'  ABOARD',802,68,24,cyan,'left')
 txt(f.out+'  OUT',1221,68,24,red,'right')
 rect(783,98,454,6,sea);rect(783,98,4.54*f.safe,6,cyan);rect(1237-4.54*f.out,98,4.54*f.out,6,red)
 if(k==='map'||k==='lanes'||k==='rewind'){
  for(let [j,col] of [blue,acid,yellow].entries()){
   oval(385+212*j,626,8,8,col);txt(['RUNNERS','ZOMBIES','KIT'][j],405+212*j,626,21,paper,'left')
  }
 }
}
function cue(str,t,u,x=54,y=553){
 let w=min(550,35+str.length*25)
 loc(x-(1-step(u,0,.105))*130,y)
 poly([[0,-40],[w+14,-40],[w-6,40],[-18,40]],bg)
 rect(-5,-33,6,66,yellow)
 block(str,w*.49,0,w-36,37,paper);end()
}
function cut(name,t,d){
 let {k,p,s,u,vs,line,start}=d,f=frame(p,s),score=f.safe,hud=false,hint=vs?'':hints[start],chief=k==='C'
 let voice=speaker[name]?.[Math.floor(t*12)]||0
 const inserts={5:'ship',15:'track',20:'track',50:'track',60:'pack',70:'map',80:'wide',165:'gate',215:'track',260:'track',270:'pack',315:'map',350:'gate',355:'track',385:'map',430:'track',470:'wide',485:'track',520:'ship',530:'car'}
 if(!vs&&u>.615&&inserts[start]){
    k=inserts[start];u=(u-.615)/.385
    if(k==='track')f=frame(p,11+4.9*u)
    hint=''
 }
 if(k==='ship'||k==='victory'||k==='choice'){
   sky(t,55*cos(t*.41))
   loc(640,376,0,1+.11*u);loc(-640,-376);ferry(t,k==='victory'?u*135-64:42*sin(t));end();end()
   if(k==='victory'||k==='choice'){
     loc(251+u*50,453,.07,3.8);closeActor('K',t,0,0,.97);end()
     if(!vs){block(k==='victory'?'100 / 100':'YOUR CALL',839,212,605,107,k==='victory'?acid:ivory,bg)
     txt(k==='victory'?'LAST TICKET   •   #94':'HEAD START   OR   CENTER ROW?',839,314,30,paper,'center',1,bg)}
     hint=''
   }
 }else if(k==='K'||k==='C'||k==='Z'){
   let z=vs?1:1+.16*step(u,.55,.95)
   loc(680,350,0,z);loc(-680,-350);hero(k,t,u,voice,t>=520);end();end()
 }else if(k==='alarm'||k==='car'||k==='swarm'){
   sky(t,95*sin(t*.33));rect(0,478,1280,253,grad(0,478,0,720,'#64667b','#26304b'))
   for(let i=0;i<48;i++){let x=i%2?1080-370*u:120+391*u;runner(100+i,x+rand(i)*585-286,437+100*rand(4-i),90+i%6*9,t,i%2?-1:1)}
   loc(653,550,-.04,2.1+.36*u);car(t,k!=='car');end()
   if(k==='swarm')for(let i=0;i<10;i++)runner(i+100,(i%2===0?1:-1)*(708-491*u+rand(i)*220)+616,712+66*sin(i),170+i*11,t,i%2?1:-1)
   hud=true
 }else if(['means','timer','delta','grid'].includes(k))info(k,p,t,u)
 else if(k==='title'){
   sky(t);rect(0,0,1280,720,'#09162d66')
   loc(1140,354,0,-6.8,6.8);closeActor('Z',t);end()
   loc(145,351,.1,4.9);closeActor('K',t);end()
   loc(640,358,-.06,.87+.13*step(u,0,.24))
   block('100 HUMANS',0,-93,668,107,ivory,bg);block('VS. A ZOMBIE',0,21,669,90,yellow,bg);block('APOCALYPSE',0,134,688,100,acid,bg);end()
   txt('WHAT IF SIMULATOR    /    02',640,92,23,ivory,'center',4,bg)
 }else if(k==='map'||k==='lanes'||k==='rewind'||k==='tag'){
   map(f,p,t,u);hud=true
   if(k==='rewind')streak(t)
   if(k==='tag'){
     let a=f.actors[99],x=442+a.x*10,y=365+a.z*10
     for(let i=0;i<2;i++)oval(x,y,28+sin(7*t+i)*12,28+sin(7*t+i)*12,null,red,4)
     if(!vs){rect(x-170,y-122,340,65,bg);txt('KIT OUT   •   16.3s',x,y-90,32,red)}
   }
 }else if(k==='result'||k==='bet'){
   sky(t);ferry(t,180);rect(0,0,1280,720,'#09142b98')
   loc(188+u*90,374,0,4.62);closeActor(p===3?'K':'Z',t);end()
   if(!vs){
    let n=k==='bet'?'75?':results[p].safe
    txt(labels[p],818,205,30,ivory,'center',3)
    block(String(n),818,339,346+18*step(u,0,.43),179,yellow,bg)
    txt(k==='bet'?'THREE TIMES AS MANY?':'ABOARD   /   100',818,494,34,paper,'center',2)
    if(k!=='bet')txt((100-n)+' TAGGED',818,558,28,red)
   }
   hint=''
 }else if(k==='scan'){
   race(f,'gate',p,t,u);hud=true
   loc(310,420,-.08,1.14+.15*u)
   rect(-168,-115,336,378,bg);rect(-161,-108,322,368,sea)
   rect(-147,-93,294,129,bg)
   txt('TICKET  /  B',0,-62,21,cyan,'center',4)
   let pc=t*2%1
   block(k==='scan'&&start===335?String(score):'0.5s',0,-4,140,51,ivory)
   rect(-148,61,296,22,bg);rect(-148,61,296*pc,22,cyan)
   loc(0,128+pc*48,.05);rect(-124,-22,248,99,paper);for(let i=-21;i<22;i++)rect(i*5,0,1+rand(i)*4,37,bg);end()
   end()
 }else{race(f,k,p,t,u);hud=true}
 dust(t,k==='Z',27);vignette(.6)
 if(!vs){
   if(hud)status(f,p,t,k)
   else if(!['title','means','grid','timer','delta'].includes(k))txt('LAST FERRY    /    '+(t<90?'PROLOGUE':t<470?'RUN 0'+(p+1):'DEBRIEF'),51,64,18,paper,'left',3,bg)
   if(hint&& !chief&&k!=='scan'&&k!=='map'&&k!=='lanes')cue(hint,t,u)
   if(k==='scan'&&hint)cue(hint,t,u,644,526)
 }
}
const hooks={Gate:['100 VS 120','ONE GATE','RUN!','0.5s PER TICKET','TOO LATE','25 ABOARD'],Split:['SPLIT UP?','25 × 3 = 75?','THREE GATES','WATCH THE LINE','61 ABOARD','KIT LOST FIRST'],Signal:['ONE MISSING','99 ABOARD','16.3s  /  OUT','3s EARLIER','SOUND IT!','100 ABOARD']}
export function picture(name,t){
 let d=shot(name,t),i=Math.floor(t/5),a=step(d.u,.045,0)
 if(!d.vs)cut(name,t,d)
 else{
   let f=frame(d.p,d.s),x=d.k==='K'||d.k==='C'||d.k==='Z'?815:d.k==='victory'||d.k==='result'||d.k==='bet'?295:640
   sky(t);rect(0,0,720,1280,grad(0,0,0,1270,bg,sea,bg))
   let zoom=d.k==='map'||d.k==='tag'?.6:d.k==='victory'||d.k==='result'||d.k==='bet'?1.04:1.13
   if(d.k==='map'||d.k==='tag'){
      loc(360,549,pi/2,.658);loc(-640,-360);map(f,d.p,t,d.u);end();end()
      if(d.k==='tag'){oval(262,456,42+7*sin(t*5),42+7*sin(t*5),null,red,6);txt('KIT',163,457,34,yellow,'center',0,bg)}
   }else{
    loc(360,560,0,zoom);loc(-x,-360);cut(name,t,d);end();end()
   }
   rect(0,0,720,101,bg);rect(0,100,720,202,grad(0,100,0,300,bg,'#07152a00'))
   rect(0,786,720,495,grad(0,786,0,1000,'#07152a00',bg))
   txt('LAST FERRY   /   0'+(1+['Gate','Split','Signal'].indexOf(name)),340,109,21,blue,'center',4)
   let h=hooks[name][i];block(h,337,185,min(584,h.length*59),65,yellow,bg)
   if(['map','gate','pack','track','wide'].includes(d.k))txt(f.safe+' ABOARD    /    '+f.out+' OUT',338,826,33,cyan,'center',1,bg)
   let ls=[''];for(let w of d.line.split(' ')){let q=ls.length-1;if((ls[q]+w).length>26)ls.push(w);else ls[q]+=(ls[q]?' ':'')+w}
   let yy=963-(ls.length-1)*24
   for(let l of ls){txt(l,331,yy,34,paper,'center',0,bg);yy+=48}
   rect(63,1085,532,5,sea);rect(63,1085,532*t/30,5,yellow)
 }
 if(a>0&&t>.1){alpha(.25*a);rect(0,0,1280,1280,ivory);end()}
 if(name==='Ferry'&&t>539.27){alpha(step(t,539.27,540));rect(0,0,1280,720,bg);end()}
}
