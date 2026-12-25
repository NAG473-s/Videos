import fs from 'node:fs'
import {c,pi,sin,cos,abs,min,max,path,loc,end,oval,line,poly,rect,star,grad,glow,P,stroke,dark,ivory,gold,cyan,fire,step,alpha,label,rand,clamp,mix,dust,vignette} from './ink.js'
import {acid,red,blue,yellow,txt,block,paper,runner,closeActor} from './actors.js'
import {ferry} from './harbor.js'
import {coast,cliff,palm,raft,jetty,wave,tide,atlas} from './coast.js'
import {daylight,scene} from './direction.js'
import {chart,portraitCut,tower} from './film.js'
daylight()
const bg='#061329',sea='#17365a', rows=JSON.parse(fs.readFileSync('src/island.json'))
const labels=['SHORTCUT','50 / 50','BY SPEED','FIRST 12','SLOWEST 12']
const words={0:'HIGH GROUND',5:'41 SECONDS',10:'100 RUNNERS',20:'WHO RIDES?',25:'THE LONG WAY',45:'70 METERS',50:'0.6s ENTRY',55:'96 METERS',60:'0.2s ENTRY',65:'+6.5 SECONDS',75:'LAST ROW',85:'YOUR PICK',95:'TEN ROWS',105:'ONE AT A TIME',125:'3 SAFE',140:'27 SAFE',155:'REPLAY',170:'LONGER = FASTER?',180:'EVERY OTHER RUNNER',200:'FIRST ARRIVAL',210:'64 METERS LEFT',215:'TWICE AS LONG',230:'WOOD LOST',260:'OUT OF TIME',270:'SORT BY SPEED',290:'WATCH THE HILL',295:'24s   /   EMPTY',300:'28s   /   EMPTY',310:'BOTH AT 30.2s',325:'47 SAFE',335:'56 OF 60',345:'12 SEATS',355:'25s AT SEA',360:'FIRST IN LINE',365:'10 + 2',380:'NO QUEUE',390:'39s   /   LANDING',405:'WHO NEEDED IT?',410:'STRANDED',425:'ALL FROM WOOD',430:'SAME SIXTY',435:'YELLOW ABOARD',445:'12 SAFE BY SEA',450:'17 FROM WOOD',455:'56 FROM ROCK',505:'ONE LAST LOOK',515:'THE NARROW GAP'}
const hooks={Wave:['41 SECONDS','SHORTCUT?','ONE AT A TIME','LAST SECOND','BRIDGE GONE','30 SAFE'],Bridge:['PICK A PATH','70m OR 96m?','50 EACH','WOOD SINKS','+6.5 SECONDS','37 vs 27'],Raft:['12 SEATS','79 SAFE','TRY AGAIN','SLOWEST FIRST','85 SAFE','6 MORE SAVED']}
function draw(n,t,d){
 let {p,u,k,s,voice,start,vs}=d,f=tide(p,s),hud=false,sub=words[start]
 coast(t)
 if(k==='chart'||k==='lanes'){atlas(f,p,t);hud=true}
 else if(k==='bar')chart(d,rows,labels,'AVERAGE ON THE HILL',clamp((start-480)/20)*4,false)
 else if(k==='delta'||k==='score'){
  rect(0,0,1280,720,'#061329ce')
  if(k==='score'){
   for(let i=0;i<3;i++){let x=293+i*347;rect(x-152,189,304,339,sea);txt(['WOOD','ROCK','RAFT'][i],x,254,32,[yellow,cyan,red][i]);block(String(rows[p].byGate[i]),x,389,155,122,paper)}
   txt(labels[p],636,603,31,paper,'center',4)
  }else{
   txt('SAME TWELVE SEATS',640,148,34,paper,'center',5)
   block('+7.27',640,321,508,150,yellow)
   txt('More people safe per run on average',640,505,36,paper)
  }
 }else if(k==='boat'||k==='landing'){
  cliff(1046,480,.78);tower(t,1069,419,.55)
  wave(t,.03);raft(t,420+364*u,521,1.52,true,p===4)
 }else if(k==='last'||k==='C'){
  cliff(345,484,.88);tower(t,315,412,.61);wave(t,.25)
  if(k==='last')palm(t,117,612,2.1)
  loc(832-65*u,345+sin(4*t)*10,-.04,-5.18-.48*u,5.18+.48*u)
  closeActor(k==='C'?'C':'K',t,voice,k==='C'?.54:.41,0);end()
  if(!vs&&k==='C'){rect(50,169,299,48,bg);txt('MARINE  /  RADIO',199,192,23,cyan);block('MARA',172,271,235,70,paper,bg)}
 }else if(['pier','gate','arch','rocks'].includes(k)){
  cliff(1099,420,.58);tower(t,1099,387,.46);jetty(f,t,k==='arch'||k==='rocks',k==='gate'||k==='rocks');hud=k!=='rocks'
 }else if(k==='ship'){ferry(t,147-214*u);wave(t,.16)}
 else if(k==='beach'){
  cliff(995,418,.65);tower(t,969,368,.53)
  rect(0,464,1280,257,grad(0,460,0,720,'#ffe79d','#df8643'));palm(t,89,480,2.36)
  for(let i=0;i<100;i++){
   let x=40+(9-i%10)*67-22*Math.floor(i/10)+max(0,f.t-i%10*.5)*94
   if(x<-80||x>1380)continue
   let y=456+24*Math.floor(i/10)
   oval(x-24,y,64,7,'#843b3468');runner(i,x,y,98+13*Math.floor(i/10),t,1,f.t>i%10*.5)
  }hud=true
 }else if(k==='bend'){
  cliff(769,477,.9);tower(t,771,382,.64)
  for(let side of [-1,1]){
    let x=side<0?105:1175,col=side<0?'#87442f':'#14344c'
    poly([[x-169,743],[x+169,743],[790+side*112,425],[759+side*97,425]],col,bg,4)
    for(let i=0;i<19;i++){let v=(i+t*2)%19/19,r=.19+v*.85,dx=mix(775+side*100,x,v),y=425+v*310
     rect(dx-132*r,y,264*r,12*r,side<0?'#f7af54':'#668ca2')
     if(i%3===0)runner(i,dx,y,135*r,t,-side,true)
    }
  }
  if(!vs){block('70 m',249,338,242,78,yellow,bg);block('96 m',1065,328,218,78,cyan,bg)}
 }else{
   let z=k==='result'?.87:1+.16*u,x=k==='result'?350:669
   cliff(x,539,z);tower(t,x,449,z*.9);wave(t,k==='surf'?u:0)
   if(k==='surf'){for(let i=0;i<3;i++)rect(0,513+i*22,1280,5,'#fff6b675');wave(t,u*1.07)}
   if(k==='result'){
    loc(302,408,.09,3.98);closeActor('K',t,0,p===4?0:.79,p===4?.9:0);end()
    if(!vs){block(String(rows[p].safe),889,300,340,183,yellow,bg);txt('SAFE   /   100',890,467,44,paper,'center',4,bg)}
   }
   if(k==='title'||k==='choice'){
    palm(t,62,555,2.41);palm(t,1215,542,2.13)
    block(k==='title'?'RISING TIDE':'YOUR CALL',640,488,930,123,yellow,bg)
    txt(k==='title'?'WHAT IF SIMULATOR    /    04':'WIDER BRIDGE   OR   SECOND RAFT?',640,610,35,paper,'center',3,bg)
   }
   if(k==='beacon'&&s>0){hud=true;for(let i=0;i<min(f.safe,30);i++)runner(i,x-143+rand(i)*300,452+16*rand(i*3),65,t,1,false)}
 }
 vignette(.48)
 if(!vs){
   if(hud){
    rect(38,40,384,57,bg);txt(labels[p],64,69,24,cyan,'left');txt(f.t.toFixed(1)+'s',400,69,25,yellow,'right')
    rect(808,40,429,57,bg);txt(f.safe+'  SAFE',831,69,24,cyan,'left');txt(f.out+'  LOST',1211,69,24,red,'right')
    rect(808,96,4.29*f.safe,6,cyan)
   }else if(k!=='title')txt('RISING TIDE   /   '+(start<90?'PROLOGUE':start>=465?'DEBRIEF':'RUN 0'+(p+1)),51,65,19,paper,'left',3,bg)
   if(sub){let w=min(543,27+sub.length*24);rect(42,531,w+35,75,bg);rect(42,531,7,75,yellow);block(sub,64+w/2,566,w-10,35,paper)}
 }
}
export function picture(n,t){
 let q=scene(n,t),k=q.k
 if(!q.vs)draw(n,t,q)
 else{
 let x=['C','last'].includes(k)?796:k==='result'?312:k==='boat'||k==='landing'?420+364*q.u:k==='score'?462:640
 portraitCut(n,t,q,draw,hooks[n][q.start/5],x,k==='score'?.95:k==='chart'?.91:1.13)
 }
 if(q.u<.036&&t>.05){alpha(.22*step(q.u,.036,0));rect(0,0,1280,1280,ivory);end()}
 if(t>(q.vs?29.72:539.36)){alpha(step(t,q.vs?29.72:539.36,q.vs?30:540));rect(0,0,1280,1280,bg);end()}
}
