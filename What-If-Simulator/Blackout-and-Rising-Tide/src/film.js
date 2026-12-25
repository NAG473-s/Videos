import fs from 'node:fs'
import {c,pi,sin,cos,abs,min,max,path,loc,end,oval,line,poly,rect,star,grad,glow,P,stroke,dark,ivory,gold,cyan,fire,step,alpha,label,rand,clamp,mix,dust,vignette} from './ink.js'
import {acid,red,blue,yellow,txt,block,paper,runner,closeActor} from './actors.js'
import {sky,car,ferry,streak} from './harbor.js'
import {frame,map,race} from './quay.js'
import {hero} from './deck.js'
import {night,scene,island,cuts} from './direction.js'
night()
const bg='#061329',sea='#17365a', rows=JSON.parse(fs.readFileSync('src/blackout.json'))
const labels=['STANDARD','8s LEAD','MIDDLE','WRISTBANDS','BOTH']
const keywords={5:'ONE TICKET',10:'UNDER 1s',20:'YESTERDAY',25:'NO EFFECT',45:'YOUR PICK',50:'NEAREST RUNNER',55:'ONE TAG',60:'2 PER SECOND',65:'LAST ROW',70:'2.16 m/s',80:'NO ALARM',95:'FRONT ROW',100:'WATCH KIT',115:'CLOSING IN',135:'STILL WAITING',140:'21 ABOARD',145:'45 ABOARD',160:'PLAN B',170:'17.28 METERS',180:'EIGHT SECONDS',195:'STILL RUNNING',210:'RIGHT GATE',220:'THE LINE',230:'WAITING',240:'+18.3 SECONDS',255:'SAME SCANNERS',270:'SWAP 45 / 100',280:'FIVE ROWS',305:'LAST AGAIN',315:'#45',330:'61 AGAIN',335:'AT THE RAMP',345:'EARLY CHECK-IN',355:'5× FASTER',360:'BACK TO ZERO',380:'TOO FAR',390:'30 vs 21',395:'72 ABOARD',410:'ONE MISSING',420:'8s + WRISTBAND',435:'SAME SPOT',465:'150 REMATCHES',500:'ZERO RIDES',520:'KIT   /   100'}
const shortText={Start:['SLOWEST RUNNER','JUST KIT','8s HEAD START','ALMOST SAFE','TAGGED IN LINE','ZERO EXTRA'],Middle:['HIDE WHERE?','THE MIDDLE','WHERE IS KIT?','LAST AGAIN','24.9 SECONDS','0 FOR 30'],Pass:['28 LOST SEATS','61 ABOARD','ONE TAP','5× FASTER','89 ABOARD','ONE MORE THING']}
export function tower(t,x=675,y=535,z=1){
 loc(x,y,0,z)
 P('M-325 45L-216 -21 -171 -18 -78 -64 62 -51 148 -24 218 -12 314 38Z','#0a1f3a','#071629',6)
 P('M-63 -30L-30 -309 31 -309 63 -30Z',ivory,dark,6)
 P('M-55 -95L-51 -152 51 -153 55 -96Z M-44 -205L-38 -263 38 -263 43 -205Z','#ed4035',null)
 P('M14 -300L30 -302 62 -30 20 -30Z','#1b2b5299',null)
 rect(-17,-93,33,61,bg);rect(-47,-329,94,34,bg);rect(-35,-375,70,50,gold)
 P('M-58 -375L0 -429 58 -375Z',red,bg,6)
 stroke('M-34 -329V-375 M35 -330V-375 M0 -404V-455',bg,6)
 let dx=850*cos(1.7*t)
 poly([[0,-351],[dx,-383-90*sin(t)],[dx,-300+80*sin(t)]],'#fffab853')
 glow(0,-351,140,'#ffb239',.97);star(0,-351,34,ivory,t)
 for(let i=0;i<20;i++)rect(-343+33*i+sin(i+3*t)*18,39+11*cos(i+t),54,3,cyan)
 end()
}
export function chart(q,arr,labels,head,focus,kit=false){
 sky(q.s);rect(0,0,1280,720,'#061129e8')
 txt(head,640,133,35,paper,'center',3)
 for(let [i,r] of arr.entries()){
   let y=220+i*78,hi=focus===i,col=hi?yellow:cyan
   rect(85,y-34,1110,68,hi?'#124e69':'#142540')
   txt(labels[i],117,y,27,hi?yellow:paper,'left')
   let v=kit?r.kitWins:r.mean,f=step(q.u,0,.42)
   rect(409,y-15,568,30,bg);rect(409,y-15,568*f*v/(kit?30:100),30,col)
   txt(kit?v+' / 30':v.toFixed(2),1151,y,31,col,'right')
 }
 txt('30 matched groups per plan',640,622,25,ivory)
}
function scanner(k,p,t,u){
 let bright=k==='green'||k==='band'&&u>.35,on=bright?acid:red
 sky(t);rect(0,0,1280,720,'#06133077')
 for(let i=0;i<18;i++)runner(100+i,1000+rand(i)*620-t*110%1200,460+rand(i)*158,186+rand(i)*92,t)
 loc(670,375,-.088+.05*u,1.33+.21*u)
 P('M-213 283L-213 -136 -163 -188 166 -188 212 -140 212 285Z',sea,bg,9)
 rect(-173,-140,346,175,bg);rect(-173,-142,346,9,on)
 txt(p>=3?'FAST PASS':'GATE  C',0,-93,26,on,'center',5)
 block(k==='band'?'0.1s':bright?'GO!':k==='redlight'?'STOP':p>=3?'TAP':'WAIT',0,-22,211,66,paper)
 rect(-164,57,328,26,bg);rect(-164,57,328*(bright?1:(t*2)%1),26,on)
 glow(0,55,189,on,.48)
 if(p>=3||k==='band'){
  loc(-290+210*step(u,0,.38),180,-.35)
  P('M-331 -61L137 -61 232 -39 239 14 174 47 -301 77Z','#ffb67b',dark,6)
  rect(0,-67,92,134,bg);rect(12,-54,68,107,blue);oval(47,-5,30,30,bg);star(47,-5,24,paper,t);end()
 }else{
  loc(12,169+12*sin(t*4),.15);rect(-150,-55,300,153,paper)
  txt('KESTREL     /    100',0,-30,18,bg,'center',2)
  for(let i=-22;i<22;i++)rect(i*6,0,1+rand(i)*4,47,bg);end()
 }
 end()
}
function paint(n,t,q){
 let {k,p,u,s,start,voice,vs}=q,f=frame(p,s),hud=false,sub=keywords[start]
 if(k==='K'||k==='C'||k==='Z'){
   let z=1+.13*u;loc(685,350,0,z);loc(-685,-350);hero(k,t,u,voice,t>438);end();end()
 }else if(['scan','green','band','redlight'].includes(k))scanner(k,p,t,u)
 else if(k==='tower'||k==='ship'||k==='car'){
   sky(t,90*sin(t*.4))
   if(k==='tower'){tower(t,689,573,1.02+.18*u);if(t>=535)block('RISING TIDE',640,574,662,75,paper,bg)}
   if(k==='ship')ferry(t,95*cos(t*.46))
   if(k==='car'){loc(644,507,-.03,2.38);car(t,true);end();streak(t)}
 }else if(k==='title'||k==='choice'||k==='split'){
   sky(t);rect(0,0,1280,720,'#0e133666')
   loc(1082,341,-.1,-6,6);closeActor(k==='title'?'Z':'C',t);end()
   loc(204,327,.08,4.7);closeActor('K',t);end()
   if(k==='title'){
    block('BLACKOUT',640,495,986,134,yellow,bg);txt('WHAT IF SIMULATOR    /    03',640,625,29,paper,'center',6,bg)
   }else{
    block(k==='choice'?'LEAD':'LEAD',360,528,387,98,yellow,bg)
    block(k==='choice'?'MIDDLE':'PASS',950,528,444,98,cyan,bg)
    block(k==='choice'?'OR':'+',646,525,90,66,paper,bg)
   }sub=''
 }else if(['clock','solo'].includes(k)){
   sky(t);rect(0,413,1280,310,'#263455')
   for(let i=0;i<21;i++){let x=i*82-(t*182%82);rect(x,546,6,37,paper);rect(x,508,56,4,yellow)}
   for(let j=0;j<20;j++)runner(j,rand(j)*265,565+rand(77+j)*77,226,t,1,false)
   runner(99,331+646*u,639,276,t)
   block('+'+(8*u).toFixed(1)+'s',678,187,361,115,yellow,bg);streak(t)
 }else if(['means','grid'].includes(k)){
   chart(q,rows,labels,k==='grid'?'KIT ON BOARD':'AVERAGE PASSENGERS',start===475?0:start===480?2:start===485?1:start===495?3:4,k==='grid')
 }else if(k==='delta'||k==='gates'){
   sky(t);rect(0,0,1280,720,'#061329cc')
   if(k==='delta'){
    txt('EXTRA PASSENGERS   /   AVERAGE',640,166,35,cyan)
    block('+1.10',640,337,559,175,yellow);txt('Fast pass plus lead vs. fast pass alone',640,538,32,paper)
   }else{
    for(let i=0;i<3;i++){let x=295+i*344;rect(x-139,174,278,365,sea);txt('GATE '+['A','B','C'][i],x,244,28,blue);block(String(rows[p].byGate[i]),x,381,172,123,paper)}
    txt('IDENTICAL TOTALS',640,598,30,yellow,'center',3)
   }
 }else if(k==='result'||k==='tag'){
   let tagged=k==='tag',ok=p===4
   sky(t);ferry(t,225);rect(0,0,1280,720,'#06142775')
   loc(279+38*u,373,.02,5);closeActor('K',t,0,ok?0:.91,ok?1:0);end()
   if(!vs){
    txt(labels[p],873,190,30,blue,'center',3)
    block(tagged?(-rows[p].kit).toFixed(1)+'s':String(rows[p].safe),871,328,tagged?496:308,140,tagged?red:yellow,bg)
    txt(tagged?'KIT TAGGED':'ABOARD   /   100',870,472,32,paper,'center',3)
   }sub=''
 }else if(k==='map'){map(f,p,t,u);hud=true}
 else{race(f,k,p,t,u);hud=true}
 dust(t,false,24);vignette(.56)
 if(!vs){
  if(hud){
   rect(39,38,367,62,bg);txt(labels[p],60,69,25,blue,'left');txt(f.t.toFixed(1)+'s',390,69,25,yellow,'right')
   rect(790,38,445,62,bg);txt(f.safe+'  ABOARD',817,69,24,cyan,'left');txt(f.out+'  OUT',1212,69,24,red,'right')
   rect(790,99,4.45*f.safe,6,cyan);rect(1235-4.45*f.out,99,4.45*f.out,6,red)
  }else if(k!=='title')txt('BLACKOUT   /   '+(start<90?'PROLOGUE':start>=455?'DEBRIEF':'RUN 0'+(p+1)),51,65,19,paper,'left',3,bg)
  if(sub&&k!=='tag'){let w=min(550,25+sub.length*26);rect(41,529,w+40,79,bg);rect(42,529,7,79,yellow);block(sub,63+w/2,566,w-12,37,paper)}
 }
}
export function portraitCut(n,t,q,fn,headline,x,z=1.11){
 rect(0,0,720,1280,bg)
 loc(360,550,0,z);loc(-x,-360);fn(n,t,q);end();end()
 rect(0,0,720,315,grad(0,145,0,315,bg,'#07152a00'))
 rect(0,753,720,530,grad(0,753,0,978,'#07152a00',bg))
 txt(island(n)?'RISING TIDE':'BLACKOUT',339,103,23,blue,'center',6)
 block(headline,338,188,min(579,headline.length*58),65,yellow,bg)
 let ls=[''];for(let w of q.line.split(' ')){let i=ls.length-1;if((ls[i]+w).length>26)ls.push(w);else ls[i]+=(ls[i]?' ':'')+w}
 let yy=938-(ls.length-1)*25
 for(let l of ls){txt(l,331,yy,34,paper,'center',0,bg);yy+=50}
 rect(61,1081,535,6,sea);rect(61,1081,t*535/30,6,yellow)
}
export function picture(n,t){
 let q=scene(n,t),k=q.k
 if(!q.vs)paint(n,t,q)
 else{
 let x=['C','K','Z'].includes(k)?800:['tag','result'].includes(k)?315:k==='solo'?331+646*q.u:k==='map'?480:657
 portraitCut(n,t,q,paint,shortText[n][q.start/5],x,k==='map'?1.43:1.13)
 }
 if(q.u<.036&&t>.05){alpha(.22*step(q.u,.036,0));rect(0,0,1280,1280,ivory);end()}
 if(t>(q.vs?29.72:539.36)){alpha(step(t,q.vs?29.72:539.36,q.vs?30:540));rect(0,0,1280,1280,bg);end()}
}
