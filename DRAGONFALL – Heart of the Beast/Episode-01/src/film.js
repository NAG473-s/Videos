import {c,createCanvas,use,W,H,step,sin,cos,abs,min,max,sqrt,mix,clamp,beat,grad,rect,oval,poly,line,loc,alpha,glow,end,star,P,stroke,path,pt,plane,vec,project,sizeAt,camera,cameraAt,pi,ivory,dark,gold,cyan,fire,rand,dust,vignette,pulse,label} from './ink.js'
import {portrait} from './portraits.js'
import {player,sword,crystal,mouth} from './actors.js'
import {horizon,pier} from './coast.js'
import {wyrm} from './wyrm.js'
import {logo} from './mark.js'
const black='#090920'
const sheet={}
function view(x,y,h,dx=0,roll=0,dy=.19){
 const d=max(6.7,h*1.63)
 cameraAt(x+dx,y+dy,d,x,y,0,roll,Math.atan(h*.5/Math.hypot(d,dy,dx))*360/pi)
}
function light(col,a){if(a<=0)return;alpha(a);rect(-10,-10,1300,740,col);end()}
function ripple(t,x,y,r,col=gold,n=4){
 for(let k=0;k<n;k++){
  let a=(t+k/n)%1
  oval(x,y,r*a,r*a*.23,null,col+Math.round(230*(1-a)).toString(16).padStart(2,'0'),2.1)
 }
}
function page(t,dragon=false){
 const name=!dragon&&t>102,scar=t>89
 if(!sheet[+dragon+2*scar]){
  const old=c,canvas=createCanvas(1190,1500)
  use(canvas.getContext('2d'));c.scale(2,2)
  rect(0,0,595,750,'#ffecbb')
  rect(0,0,595,750,grad(0,0,622,150,'#be875b','#ffedc5','#f6d79d','#ffecbd'))
  loc(280,340,-.029,dragon?1.12:4.7)
  if(dragon)wyrm(254.1);else portrait('M',94.4,0,{smile:.58,scar})
  end()
  for(let i=0;i<1220;i++){
   let x=rand(i)*600,y=rand(32+i)*750
   line([[x,y],[x+rand(i+12)*12,y-3]],i%2?'#611f1715':'#fff4c634',.8)
  }
  for(let j=0;j<2;j++){
   loc(22+j*543,650,0,j?-1:1,1)
   stroke('M0 10V-586H141M9 -581L9 -512L56 -571H2M0 -123V52H120M7 39V-24L68 40Z','#875334',2)
   star(17,21,6,'#ad7443');end()
  }
  let px=c.getImageData(0,0,1190,1500),d=px.data
  for(let k=0;k<d.length;k+=4){
   let a=(d[k]*.22+d[k+1]*.65+d[k+2]*.13)
   if(a<184){d[k]=a*.93+44;d[k+1]=a*.83+25;d[k+2]=a*.67+20}
  }
  c.putImageData(px,0,0);use(old);sheet[+dragon+2*scar]=canvas
 }
 const zoom=t<15?1.1:t>571?1.75:t>565?1.03:t>90?1.01:1.29
 let y=t>571?629:t>565?418:t>90?400:317
 rect(0,0,W,H,grad(0,0,880,800,'#312138','#8a4234','#230e23'))
 loc(640+34*sin(t),360+17*sin(t*.4),-.105+.03*cos(.63*t),zoom+.048*sin(t*.8))
 loc(-298,-y)
 rect(-652,-39,1280,843,'#471c29')
 rect(-621,-19,1225,787,'#d49156')
 rect(-599,-5,1190,770,'#ffe8b5')
 rect(-167,-1,167,760,grad(-167,0,0,0,'#5d332200','#54251577'))
 c.drawImage(sheet[+dragon+2*scar],0,0,595,750)
 if(name)label('MIRA',293,626,51,'#663633','Noto Serif Display','center',10)
 for(let j=0;j<8;j++){oval(18,96+j*81,8,7,'#4d201c');line([[-27,96+j*81],[18,96+j*81]],'#6d3e2d',5)}
 end();end()
}
function rays(t,x,y,active=.6,color=ivory){
 alpha(active)
 for(let k=0;k<94;k++){
  let a=k*2.39,b=rand(k+14)*310+260+78*sin(k+13*t)
  loc(x,y,a)
  poly([[b,0],[1141,-rand(k)*8],[1141,9]],color+'77')
  end()
 }
 end()
}
function prologue(t){
 if(t<4.8||(t>=10.3&&t<14.4)){page(t,true);return}
 view(0,1.9,4.2,.6,-.07)
 if(t<20){
  horizon(10+t,t<13?1:3)
  let a=(t-4.8)/6
  if(t>14){a=.48;light('#500d23',step(t,14,19)*.65)}
  let x=1412-1670*a,y=275+48*sin(t*1.4)
  loc(x,y,.12*sin(t),.71+1.23*a)
  for(let i=0;i<2;i++){
   loc(0,0,-.34+i*.46+(t>14?.7:0),1,(.61+.28*cos(t*2.9+i*.7)))
   P('M-25 45L51 -211 266 -463 207 -275 322 -268 234 -156 379 -150 157 45 100 101Z',i?'#591b36':'#311539',dark,6)
   stroke('M-25 45L51 -211 266 -463M51 -211L208 -275M51 -211L257 -161M51 -211L209 -21',gold,3)
   end()
  }
  wyrm(t,1-step(t,15.8,17.4),t>14);end()
  if(t>14.4){
   for(let j=0;j<7;j++){
    const u=step(t,14.4+j*.48,15.3+j*.48)
    loc(100+j*180,1310-u*600,-.47+j*.182,3.8);sword(t);end()
   }
   light(ivory,pulse(t,18.48,18.56,18.65,19.65))
  }
 }else{
  rect(0,0,W,H,grad(0,0,0,720,'#070d27','#370b2b','#df3a28'))
  if(t<30){
   let a=step(t,20.7,23)
   glow(640,354,440,'#fc3025',.7)
   loc(640,360,.11+.47*sin(t*.67),4.3+.64*(t-20));loc(0,33)
   alpha(a);sword(t);end()
   alpha(1-a);loc(0,-33);crystal(t,1.35);end();end();end();end()
   for(let j of [22.1,23.4,24.7,26.8,28.2]){let age=t-j;if(age>=0&&age<1){light(ivory,.45*(1-age)**7);ripple(age,640,335,897)}}
  }else{
   rect(0,0,1280,720,grad(0,110,400,820,'#080c20','#210e29','#7f242a'))
   glow(640,371,568,'#ff451d',.54)
   logo(640,320,1+.013*(t-30))
   alpha(step(t,30.6,32.2));label('EPISODE 01     /     THE SECOND HEART',640,514,25,ivory,'Noto Sans','center',5);end()
  }
 }
}
// Shot list. Target is either a position on the tower or a moving character.
const scenes=[
 [38,0,1.5,4.96,-1.7,-.018],[42.6,'K',2.03,1.51,.64,.04],[47,'M',1.9,1.42,-.8,-.035],[49.1,-.38,1.51,3.55,-.24,.037],
 [54.6,'M',1.94,1.17,-.98],[58.3,'K',1.93,1.86,.8],[61.8,0,1.52,2.77,-1.03,-.04],[64,'book'],[66,'M',2.03,1.17],[69.3,'K',2.07,1.17,-.45],
 [72.1,'M',1.87,1.71,-.64,.027],[77.4,'M',2.08,.82,.39],[80.6,.02,1.88,2.07,-.92],[84.3,'M',2.06,1.15,.84,-.03],[88.4,'K',1.87,1.51,-.2],[91.1,'book'],[95,'M',1.98,1.39,-1.2],[99.7,'K',2,1.34,.88,.04],[102.8,'book'],[104.6,-.06,1.81,2.49,.77],[108,'K',2.09,1,.29],
 [110.5,-3.55,1.97,1.8,.24,-.052],[113.2,'M',1.88,1.5,-.4],[116.5,'K',1.92,1.68,.7],[119,-1.34,1.5,4.26,.8],[121.5,-3.55,1.93,1.06,0,.03],[123.9,'M',2,1.16,-.6],[126.2,'K',2.01,1.38,.36],[130,0,1.54,3.39,-.64,.043],[133.2,'M',2,.95,.8],
 [135.8,'O',2.11,2.46,.75,-.08],[140.1,'K',2.08,1.36,-.59],[142.7,'O',2.5,1.39,-.54,-.055],[146.7,.26,1.45,3.95,.36,.027],[150.6,'M',1.91,1.47,.36],[155.4,'O',2.28,1.98,-.84],[161.5,.43,1.51,4.73,-1.5,-.027],[166.6,'K',2,1.35,.76],[170.3,'O',2.56,1.39,-.74],[174.9,'O',2.66,.94,-.4],[177.4,'M',2,1.13,.91],
 [181.5,1.32,1.98,2.96,1.3,-.03],[185.5,'fleet'],[192.1,'blade'],[197,'O',2.33,1.76,-.8,.04],[201.4,'K',1.92,1.67,.69],[205.7,'O',2.56,1.15,-.88],[208.5,'K',1.56,1.08,-.28,-.056],[210.9,'M',2,1,.59],[213.9,'K',1.74,1.9,.8],[216.38,'K',2.01,.92,.19,-.085],[219.2,'O',2.65,1.02,-.6],[220.95,.45,1.48,3.87,.24,-.076],[222.1,.38,1.73,2.19,.47,.105],[223.9,'M',2.04,1.18,.43],[226,-.34,.91,2.99,.92,.07],
 [229,'sink'],[235,'sink'],[239.3,'heart'],[245,'eye'],[249,'voice'],[253,'boy'],[257,'pair'],[261.6,'boy'],[265,'voice'],[270,'boy'],[275,'pair'],[279,'voice'],[283,'heart'],[285.9,'boy'],[290,'eye'],[294,'pair'],[299.6,'above'],[304,'boy'],[308,'voice'],[312,'loss'],[317.7,'boy'],[321,'eye'],[325.2,'pair'],[327,'boy'], [331,.33,1.51,2.38,.26,-.12],[332.78,.44,1.77,.91,.26,-.045],[335,'O',2.52,1.35,-.65],[339,'K',2.17,1.12,-.63],[343,'M',1.98,1.47,.36],[345.6,.59,1.73,1.07,.26,-.07],
 [347.8,'O',2.3,1.91,-.77],[352.1,'K',2,1.55,-.86],[355.3,.58,1.72,1.36,-.36],[357.6,.49,1.69,2.87,.21,.03],[361,'blade'],[365,-.1,1.51,4.41,-.36],[366.96,'O',2.48,1.27,-.88],
 [370,'K',1.94,1.49,.91],[372,-3.55,1.91,1.34,.4,-.038],[375,'M',2.04,1.25,-.65],[379.5,'K',2.03,1.33,-.36],[383.4,-1.34,1.83,2.14,-.83,-.027],[387.2,'M',2.09,.93,.3],[388.8,'K',2.17,.86,.27],[392,-3.55,1.88,1.76,-.35],[398.25,'O',2.31,1.91,-.3],
 [401,'sea'],[405,'M',1.91,1.55,-.35],[409,'sea'],[414.7,-.34,1.51,4.78,.3,-.05],[417,'sea'],[421,'O',2.52,1.57,-1.06],[426,'K',2.18,1.06,.48],[430.5,'sea'],[434,'fire'],[436,'M',1.95,1.48,.61],[439,.27,1.61,4.67,.17,.052],[441.5,'O',2.34,2.31,-.81],[444.5,'bolt'],[448.7,'O',2.47,1.34,-.51],[452.9,-1.1,1.81,2.16,.41],
 [458.7,'M',1.94,1.29,-.61],[463.7,'M',2.06,.93,.57],[467.83,'K',2.08,1.24,.15],[471.5,-1.21,1.97,1.89,-.64],[476.2,'M',2.04,1.15,.42],[479.9,'K',2.1,1.19,.47],[483.6,-1.19,1.71,2.6,.8,-.012],[486.45,-1.23,1.47,1.18,.24,.051],[488.1,'M',1.78,1.6,-.52],[492,'K',2.06,1.25,.84,-.03],[496,'O',2.29,1.86,.31],[499.4,-.37,1.6,4.93,.7,-.064], [505,'rise'],[510,'throw'],[512,'catch'],[514.8,'fly'],[517.7,'shout'],[520,'fly'],[524.35,'eye'],[527.7,'dive'],[532.3,'last'],[535.43,'hit'],[538.5,'white'],[542.25,-.2,1.58,4.52,.83,-.033],
 [544.7,'M',1.31,1.28,-.45],[547.85,'K',1.37,1.46,.86],[551.76,'M',1.32,1.07,-.56],[555,-.02,1.18,2.52,.63,-.027],[560.39,-.07,1.19,1.44,.43],[562.59,'book'],[564.4,'K',1.33,1.19,.54],[568.65,'M',1.34,.84,-.58],[571.4,'book'],[574.62,'K',1.47,.85,.82],
 [579.89,'M',1.37,.91,-.33],[583.41,'M',1.31,1.36,-.77],[588.76,0,1.28,3.54,.8,.013],[593.36,'end'],[600,'end']


]
export const cuts=[0,4.8,10.3,14.4,20,30,...scenes.map(a=>a[0])]
function fleet(t){
 view(.8,2,4,0,.03)
 horizon(t,3)
 let a=t-185.5
 light('#1a113c',.48)
 for(let j=0;j<6;j++){
  const depth=step(a,.5+j*.47,2.77+j*.47)
  let x=38+j*225-15*a,y=456+22*sin(j*3+t)
  loc(x,y+265*depth,.1*sin(t*2+j)+depth*.85,.6+.65*(j%2))
  P('M-100 -28L120 -26L75 12H-68Z','#381630',dark,3)
  stroke('M-79 -12L88 -12',gold,3)
  line([[0,-166],[0,-25]],dark,6)
  P('M-9 -153L-62 -54L-4 -46Z M6 -145Q105 -106 95 -50L8 -41Z','#f3b77f',dark,3)
  star(36,-76,22,'#bb3943')
  end()
  oval(x,y+15,148,19,'#213556')
 }
 const wave=Array.from({length:101},(_,i)=>[i*13,448+12*sin(i*.36+t*2)+7*sin(i*.93+t*2)])
 poly([...wave,[1320,720],[0,720]],grad(0,448,0,703,'#307187','#14234c','#0a091a'))
 line(wave,cyan,3)
 for(let j=0;j<6;j++)ripple(t*.5+j,38+j*225-15*a,464+j%2*14,154,cyan)
 for(let j=0;j<137;j++){
  let x=rand(j)*1320+17*sin(t+j)
  line([[x,496+rand(j+1)*223],[x+36*rand(j),495+rand(j+1)*223]],'#6edfed75',2)
 }
}
function blade(t){
 let x=640+104*sin(t*.71)
 rect(0,0,W,H,grad(0,0,320,720,'#0d071e','#5b1934','#f8602a'))
 loc(x,360,-.93+.047*(t-192),6+.4*sin(t));loc(0,33)
 sword(t,t<193.5?0:1);end();end()
 glow(x,360,298,fire,.46*beat(t))
}
function actors(t){
 const s=(a,b)=>step(t,a,b),p=(...u)=>pulse(t,...u),bump=.07*sin(t*2.7),dodge=s(134.3,136.55)
 let a={
 K:{x:-1.22+.56*s(62,64)+.45*dodge-.39*s(221.6,223.6),dir:1,book:t<141,
    lift:.15+.31*p(37,39,133.7,135)+.22*p(57,60,65,66)+.47*p(146,148,151,154)+.49*s(208.1,211)-.5*s(221,223)+bump,gesture:.8*p(81.4,82,83,84)+.76*p(201,202,204,205),
    lean:.109*p(36,38,61,64)+.097*p(88,91,105,107)-.17*p(135,135.7,141,144)+.18*s(209,214),tilt:.23*p(36,39,41,43)+.19*p(58.7,59,61,62)+.26*p(89,91,94,96)+.19*s(208,210)+bump,
    anger:.71*p(134,137,205,209),worry:.31*p(64,68,76,80)+.87*s(201,210),smile:.64*p(76,80,109,111),look:.92-.55*p(89,90,94,95),eyes:1-s(222,222.4),
    ember:s(208,214)*.58,fall:-1.43*s(222.29,224.1),kneel:.31*s(220.5,222)},
 M:{x:1.28-.56*s(61.5,64)-2.34*dodge-.45*s(222,224),z:-.44*p(134,135,137,138),dir:t<135.2?-1:1,lean:.19*p(61,62,69,71)+.08*p(83,84,86,88)+.06*s(136,140),
    lift:.08+.22*p(46.4,47,51,53)+.67*p(72,73,79,80)+.64*p(113,115,131,133)+.55*p(150,151,154,156)+.53*s(221.8,223.1)+bump,
    reach:.51*p(61,62,64,65)+.39*p(94,95,98,99),gesture:.77*p(83,84.6,86,88)+.72*p(178,178.5,180,181),smile:.86*p(36,40,64,66)+.83*p(78,83,109,111),
    tilt:.25*p(62,64,67,69)-.16*p(73,75,78,81)+.11*p(103,104,108,109)+bump-.11*p(136,137,210,212)+.29*s(222,224),worry:.8*s(110.7,112)-.46*p(148,151,179,183),anger:.92*p(148,151,181,183),run:p(134.4,135,136,137),kneel:.87*s(225,227.7)},
 O:{x:2.79-.81*s(135.1,138.9)-.65*s(220.47,222.6),dir:-1,grip:true,run:.58*p(134.8,136,138,139)+.77*p(220,221.6,222.1,222.7),lean:.15*s(219,222),tilt:bump*.71+.18*p(170,172,175,177),
    lift:.04+.41*p(146,148,152,154)+.5*p(190,192,199,201)+1.2*s(220,221.34)-.82*s(222,222.53),reach:.5*s(219,221),gesture:.65*p(145,146,153,154)+.44*p(184,185,188,190)+.48*p(205,206,207,208),swing:2.15-.71*p(145,148,151,154)-1.22*p(190,192,199,201)-2.27*s(220.1,221.72)+2.21*s(222.04,222.54),flame:s(191,194)}
 }
 if(t<135.5)delete a.O
 return a
}
function showCast(t,a){
 let out={}
 for(let r of ['O','M','K'])if(a[r]){
  let o=a[r]
  if(!o.y){
   let p=vec(o.x,0,o.z||0);plane(p);oval(0,0,63,8,'#100d2e83');end()
  }
  out[r]=player(t,r,o)
 }
 return out
}
function drawTower(t,q,next){
 let [start,r,y,h,dx=0,roll=0]=q
 if(r==='book'){page(t);return}
 if(r==='blade'){blade(t);return}
 if(r==='fleet'){fleet(t);return}
 let u=(t-start)/(next-start),a=actors(t)
 let x=typeof r==='string'?a[r].x+.22*a[r].dir:r
 let swing=step(t,222,222.56),shake=pulse(t,222.14,222.3,222.41,223.65)
 view(x+.12*sin(t*.53)*min(1,h/3)+.09*(u-.5)+.1*shake*cos(59*t),y+.034*sin(t*1.94)+.062*shake*sin(38*t),h*(1.053-.105*u),dx+.32*(u-.5),roll+.014*cos(.8*t)+.06*shake,.16-.29*sin(start))
 let sky=t<135.5?0:1
 horizon(t,sky);pier(t,sky)
 let pose=showCast(t,a)
 if(t>48.5&&t<55.5){
  const u=(t-48.5)/7
  loc(1361-1571*u,211+82*sin(t*3),-t,.94-.45*u)
  P('M-88 -51L64 -35L110 -9L64 -11L97 46L-79 37Q-116 1 -88 -51Z','#b83643',dark,3);star(-14,-4,40,gold);end()
 }
 if(t>=114&&t<133.5){
  let [x,y]=project(pose.M.hand),[x2,y2]=pt(-3.55,.76,-.89)
  stroke('M'+x2+' '+y2+' Q'+(x+x2)/2+' '+(y2+120)+' '+x+' '+y,'#633122',5)
 }
 if(t>=221.45&&t<223.25){
  alpha(pulse(t,221.54,222.2,222.48,223.2));rays(t,535,335,.8)
  loc(801,343,-2.16+swing*2.24,1.31)
  P('M-518 -83Q-217 -517 532 -303Q-162 -450 -518 -83',ivory,null)
  glow(-260,-291,235,'#ffb35a',.91)
  end();end()
 }
 light(ivory,pulse(t,222.21,222.31,222.38,222.83))
 light(black,step(t,227.2,229))
}
export function picture(t){
 loc()
 rect(0,0,1280,720,black)
 if(t<38)prologue(t)
 else{
  let j=scenes.findLastIndex(([start])=>start<=t),q=scenes[j],next=scenes[j+1]?.[0]||600
  if(t<229)drawTower(t,q,next);else later(t,q,next)
 }
 if(t<229||t>=330&&t<592)dust(t,t>134&&t<543,t<110?27:52)
 vignette(.72)
 light(black,1-step(t,0,.91)+pulse(t,28.8,29.9,30,30.82)+pulse(t,36.98,37.87,38,38.94)+pulse(t,228,228.93,229,230.2))
 end()
}
function deep(t,q,next){
 const [start,r]=q
 if(r==='above'){
  view(-1.54,1.14,1.74,.72,-.09)
  horizon(t,1);pier(t,1)
  player(t,'M',{x:-1.84,dir:1,kneel:1,lean:.29,lift:.1,tilt:.44,worry:.94})
  player(t,'K',{x:-1.3,dir:1,fall:-1.51,kneel:.28,eyes:0,ember:.33})
  return
 }
 const u=(t-start)/(next-start)
 const s=(a,b)=>step(t,a,b)
 rect(0,0,W,H,grad(0,-90,240,740,'#1ab3b7','#0e456c','#0a1c42','#0a0a22'))
 for(let j=0;j<20;j++){
  const x=rand(j)*1912-350+79*cos(t*.61+j)
  poly([[x,-2],[x+42*rand(j),-2],[x-200+203*rand(j),810],[x-478,810]],grad(x,0,x-183,659,'#92ffec13','#95ffef00'))
 }
 glow(495,-21,556,cyan,.4)
 for(let j=0;j<23;j++){
  let x=rand(j+99)*1358-55+63*sin(t*.71+j)
  const y=114+rand(j)*639,w=rand(j+3)*1.24
  loc(x,y,.23*sin(t*.56+j),w)
  alpha(.23);P('M-34 0L-46 -14L-43 12L-33 4Q-4 18 19 0Q-7 -16 -34 0',dark,null);end();end()
 }
 let awake=s(248.12,249.35),wide=r==='pair',zoom=r==='eye',face=r==='voice',falling=r==='sink'
 if(wide||face||zoom){
  let x=wide?991-83*u:face?816-72*u:829+144*u
  let y=wide?256-50*u:face?294+16*u:344+9*u
  glow(x,y,429,cyan,.3)
  loc(x,y,-.09+.06*sin(t),wide?1.88+.08*u:face?3.1+.24*u:8.61+1.29*u)
  wyrm(t,s(247.2,249.6));end()
 }
 if(wide||falling||r==='boy'||r==='heart'){
  const heart=r==='heart'
  let a=s(229,246),fl=sin(t*1.65)*.11
  let tilt=falling?1.43-a*.45:(1-s(248,256))*.58-.06+.076*cos(t*.87)
  let x=-1.52,y=-.44+fl,h=wide?3.9:falling?5.58-2.25*u:heart?1.11:1.55-.31*u
  view(wide?0:x+2.01*sin(tilt)+.19,y+(heart?1.62:falling?1.38:wide?1.39:2.08)*cos(tilt)+.02,h,.8*sin(t*.51),.056*sin(t*.44),.4)
  let k=player(t,'K',{x,y,dir:1,silent:t<248,fall:tilt,tilt:-.13+.14*sin(t*.58),wind:1.46,eyes:awake,look:1,anger:s(319,327),worry:1-s(320,325),lift:.29+.21*sin(.95*t)+.64*s(324,329),reach:s(324,329),gesture:.44*sin(.49*t),ember:.67*(1-s(240,243))+.44*s(279,285)+.52*s(325,330)})
  if(heart){
   const [x,y]=project(k.heart)
   glow(x,y,224,fire,.14+beat(t)*.5)
   for(let j=0;j<3;j++){
    const a=(t*.86+j/3)%1
    alpha(1-a);oval(x,y,530*a,529*a,null,gold,2);end()
   }
  }
  light('#195497',.08)
 }
 if(r==='loss'){
  loc(643,365,-.16,1.18);wyrm(t);end()
  let p=step(t,311.8,317.73)
  for(let i=0;i<18;i++){
   let x=657+426*cos(2.4*i+t*.3),y=362+236*sin(2.4*i+t*.3)-p*631*rand(i)
   loc(x,y,t+i,.83+.4*sin(i));crystal(t);end()
   glow(x,y,125,fire,p)
  }
  dust(t,true,100)
 }
 for(let j=0;j<76;j++){
  let x=rand(j+178)*1270+18*sin(t*1.5+j),y=832-(935*rand(j)+t*(15+42*rand(j)))%915,r=1.1+9*rand(j+3)**4
  oval(x,y,r,r*.94,'#9bfff70f','#89fffba6',1.25)
  oval(x-.41*r,y-.38*r,r*.27,r*.21,'#c7ffff95')
 }
 light(black,pulse(t,242,244.4,245,247.8));light(ivory,s(329.82,330.94))
}
function later(t,q,next){
 if(t<331){deep(t,q,next);return}
 onRoof(t,q,next)
}
function tide(t,high=1,flare=0){
 const a=step(t,399.7,408.3),f=step(t,409,418)
 let h=544-439*a*high
 const top=Array.from({length:155},(_,j)=>{
  let x=j*9-44,y=h+23*sin(.163*j+2.6*t)+19*sin(.35*j+t)+12*sin(.58*j+3.1*t)+49*rand(j)*sin(2.1*t+j)
  return [x,y]
 })
 const sea=[...top,[1401,765],[-43,760]]
 poly(sea,grad(0,h-30,0,696,'#f3d9b3','#36869e','#1c3762','#191731','#150922'),dark,3)
 line(top,'#82fff8',6)
 for(let j=0;j<68;j++){
  const [x,y]=top[j*2+3],len=32+88*rand(j)
  line([[x,y],[x-11,y+len],[x+14,y+len*1.72]],'#b2ffff49',rand(200+j)*9)
  oval(x,y-48*abs(sin(t*3+j)),3,6,ivory)
 }
 if(!f)return
 alpha(f)
 let x=814+45*cos(t*.62),y=h+217+38*sin(t*.71)
 loc(x,y,-.09,.92+.08*cos(t*2),.48+.52*f)
 for(let j=0;j<12;j++){
  loc(0,0,.524*j+.21*t)
  P('M22 27Q241 5 381 -151L277 -47L496 -84Q394 12 104 45Z',grad(0,0,330,0,'#10071f','#370d31','#14093600'),null)
  stroke('M114 11Q260 -6 327 -87','#fd3c4b95',1.8);end()
 }
 P('M-283 0Q-34 -197 289 -13Q57 205 -283 0Z','#1b0e2c',dark,12)
 P('M-255 -2Q-8 -134 248 -12Q-10 139 -255 -2Z',grad(0,-84,0,85,'#751442','#ff4e28','#ff861f','#8a0639'),dark,3)
 oval(0,0,85,81,'#ff9944',gold,5)
 for(let i=0;i<42;i++){
  loc(0,0,pi*2*i/42+.17*sin(t*.65));line([[14,0],[79,0]],i%2?'#b90b34':'#f03a23',2.4);end()
 }
 P('M0 -89Q54 -7 0 92Q-64 4 0 -89',dark,null)
 glow(-30,-14,136,fire,.76);star(-36,-21,23,ivory)
 if(flare){ripple(t,0,0,1283,gold);glow(0,0,764,fire,flare);glow(0,0,429,ivory,flare)}
 end();end()
}
function strike(t,x,y,size=1){
 loc(x,y,t*.32,size)
 for(let j=0;j<28;j++){
  let a=j*2.39,b=rand(j)*.34+.08,u=((t-331)*1.3+b*2)%1,r=u*(180+253*rand(j))
  if(u>0){
   alpha(1-u);loc(0,0,a)
   poly([[r,-4],[r+55,0],[r,4]],j%2?gold:ivory);end();end()
  }
 }
 star(0,0,138*beat(t),ivory);glow(0,0,246,fire,.8);end()
}
function roofCast(t){
 const s=(a,b)=>step(t,a,b),p=(...args)=>pulse(t,...args),b=.059*sin(2.53*t)
 const together=s(451,453),release=s(363.8,367.4),grab=s(330.7,332.08)
 const k={x:-.66+.52*grab-.43*release,y:0,dir:t<451.2||t>=493?1:-1,kneel:.84*(1-grab),worry:.88*p(377,380,396,402)+.69*p(457,459,469,471),anger:.92*(1-s(354,359))+.73*p(399,408,448,454)+.91*s(491,495),smile:.66*p(466,470,483,486),tilt:b-.13*p(399,405,449,454)+.12*p(459,462,467,470),
 lift:.46+grab*.26-.64*release+b*release+.37*p(367,369,372.8,374)+.35*p(425,426,435,437)+.26*p(468,469,472,473)+.44*p(482,484,487,489)+.52*s(499,503),
 reach:.89-.83*release+.39*p(482,484,487,489),gesture:.6*p(378,380,382,383)+.8*p(470,471,475,476),ember:.95-.32*p(375,389,490,499),wind:1.04+.72*s(400,409),book:t>=482&&t<487,spread:s(501,505),flap:sin(t*3.1)}
 let m={x:-2.09+.18*release+.14*together,dir:1,kneel:1-s(332,337),lean:.08+.13*p(342,344,346,348),tilt:b+.1*p(383,384,388,389)-.13*p(399,403,450,453)+.24*p(482,486,491,493),
 worry:.99-.75*p(473,476,480,483),smile:.53*p(474,476,482,484),lift:.13+.47*p(343,344,346,347)+.64*p(374,375,379,381)+.44*p(384,385,387,388)+.6*p(434,435,439,441)+.31*p(459,460,465,466)+.37*s(484,486)+b,reach:.47*p(435,436,439,440)+.32*p(485,486,487,489),gesture:.51*p(389,390,392,394),wind:1.43,book:t>=487}
 let o={x:1.76+.18*release+.65*s(440,442)-.72*s(449,452),dir:t>=440&&t<451?1:-1,tilt:b-.1*p(397,400,448,449)+.21*p(449,450,454,456),grip:true,
 lift:.42+.07*b-.36*release+.67*p(440,441.6,447,449)+.92*s(499,502),
 reach:.51-.49*release+.78*p(439,441,446,448),swing:1.625+.555*release-1.11*p(440,441.8,446,449)-1.44*s(501,504),
 gesture:.63*p(398,399,401,404)+.44*p(421,422,426,427),wind:1.58,flame:1}
 return {K:k,M:m,O:o}
}
function onRoof(t,q,next){
 if(t>=505){ending(t,q,next);return}
 let [start,r,y,h,dx=0,roll=0]=q,u=(t-start)/(next-start)
 const s=(a,b)=>step(t,a,b)
 if(r==='blade'){blade(t);return}
 if(['sea','fire','bolt'].includes(r)){
  view(0,1.6,4,0,-.045+.08*u);horizon(t,3);tide(t,.99)
  if(t>430&&t<439){
   for(let j=0;j<20;j++){
    const u=(t*.47+rand(j))%1
    let x=884+u*(rand(j+1)*1640-1106),y=290+454*u
    let col=j%2?gold:ivory
    line([[x,y],[mix(x,884,.36),mix(y,290,.36)]],fire,7)
    line([[x,y],[mix(x,884,.24),mix(y,290,.24)]],col,3)
    glow(x,y,77,fire,.86);star(x,y,19,ivory)
   }
  }
  if(r==='bolt'){
   let u=step(t,444.56,446.6),f=1-step(t,446.4,448.42)
   alpha(f)
   line([[0,722],[586*u,719-u*369]],gold,13)
   line([[0,722],[586*u,719-u*369]],ivory,5)
   strike(t,586*u,719-u*369);end()
  }
  return
 }
 let a=roofCast(t)
 let x=typeof r==='string'?a[r].x+.18*a[r].dir:r
 let hit=pulse(t,331,331.27,331.42,332.64)
 view(x+.09*cos(t*.81)+.11*hit*sin(27*t),y+.033*sin(t*1.6)+.1*hit*sin(42*t),h*(1.07-.138*u),dx+.27*u,roll+.014*cos(.94*t))
 let sky=t<401?2:3
 horizon(t,sky);if(h>4&&t>401)tide(t,.73)
 pier(t,sky);let poses=showCast(t,a)
 if(t<335){
  strike(t,...project(poses.K.hand));rays(t,691,324,hit)
  light(ivory,1-step(t,331,331.73))
 }
 if(t>=352&&t<364){
  let [x,y]=project(poses.K.hand)
  glow(x,y,163,fire,beat(t))
  ripple(t*.86,x,y,390,gold)
 }
 if(t>391&&t<397.96){
  let a=s(392,397.8)
  for(let j=0;j<80;j++){
   let x=550+(rand(j)-.5)*720+164*a*sin(j),y=715*rand(j+40)-a*612
   loc(x,y,j+a*4,a*.54);crystal(t);end()
  }
  light('#f6923d',a*.46)
 }
 if(t>500)rays(t,...project(poses.K.heart),s(500,505)*.64)
}
function flight(t,q,next){
 let [start,r]=q,u=(t-start)/(next-start)
 const s=(a,b)=>step(t,a,b)
 const rise=r==='rise',casting=r==='throw',catching=r==='catch',fly=r==='fly',dive=r==='dive',close=r==='last'
 const a=step(t,505,510),blade=s(510.54,511.9)
 view(0,1.7,4.8,1,.075);horizon(t,3,1)
 if(casting||r==='shout'){
  let shout=r==='shout'
  view(shout?-1.42:1.75,shout?1.98:2.52,shout?1.48:2.44,-.64,shout?.07:-.082)
  pier(t,3)
  if(shout){player(t,'M',{x:-1.71,dir:1,tilt:-.27,lift:.63,reach:.46,gesture:.84,wind:2.7,worry:1,book:true});return}
  player(t,'O',{x:1.96,dir:-1,tilt:-.19,lift:1.47,gesture:.21,reach:.11,wind:2,grip:t<510.86,swing:.28+.25*blade})
  if(t>=510.86){
   let u=s(510.86,512.01)
   loc(479-210*u,359-657*u,-.51+6*u,3.45);sword(t);end()
  }
  return
 }
 if(r==='eye'){
  loc(798,319,-.13,4.87+u);wyrm(t);end()
  dust(t,false,37);return
 }
 if(r==='white'){
  const p=s(538.52,541.32)
  horizon(t,4)
  alpha(p);loc(647,369,-.11,1.15+.45*u);portrait('M',94.4,0,{smile:.66});end();end()
  for(let i=0;i<190;i++){
   const x=640+1365*(rand(i)-.5)*u*2,y=359+772*(rand(213+i)-.5)*u*2
   loc(x,y,rand(i)*5+3*u,.23+rand(i)*.45)
   P('M-28 0L-19 -14 24 -4 13 22Z',i%3?ivory:gold,null);end()
  }
  light(ivory,1-p+.81*s(541.17,542.25));return
 }
 if(r==='hit'){
  tide(t,1,s(535.54,537.3))
  loc(82+861*s(535.43,536.69),501-201*s(535.43,536.69),1.38,1.69);sword(t);end()
  rays(t,866,316,1);strike(t,837,308,3)
  light(ivory,s(536.9,538.48));return
 }
 const drift=.27*sin(t*3.4)
 let k={x:0,dir:1,ember:1,grip:t>=513.17,wind:2.42,anger:1,spread:1,tilt:-.12,flap:sin(t*3.56),swing:dive?1.26:1.54,gesture:.61,reach:.84,lift:.79,fall:.14}
 if(rise){
  k.y=6*a;k.flap=cos(3.55*t);k.fall=.38*a
  view(-.57+k.fall,2.07+k.y+drift,5.9-a*1.41,.7,-.14+.24*a)
  if(t<507.48)pier(t,3)
 }else if(catching){
  let j=s(512,513.28)
  k.fall=.33;k.lift=.92;k.reach=1;k.swing=.487+u*.36
  view(1.02,1.76,2.33-.58*u,-.73,.14)
  if(t<513.17){
   loc(1268-491*j,854-473*j,.36+j*6.92,3.15);sword(t);end()
  }
 }else if(fly){
  k.y=drift;k.fall=.45+.21*u;k.twist=.11*cos(t*1.61)
  view(.19+.15*cos(t*2.7),2.1,3.98+1.66*sin(u*pi),.71+1.98*u,-.32+.17*u)
 }else if(dive){
  tide(t)
  k.fall=.62+u*.38;k.lift=.97;k.twist=.23+u*.24
  view(3.96-4.1*u,1.2+.63*u,7.36-4.04*u,1.7,.165-u*.28)
 }else if(close){
  k.fall=.25;k.tilt=-.04
  view(.73,2.08,.96-.38*u,-.37,-.24+.19*u)
 }
 if(!close)rays(t,847,312,.59)
 let p=player(t,'K',k)
 if(catching&&t>513.1)strike(t,...project(p.hand),.79)
 if(fly||dive||rise){
  for(let i=0;i<38;i++){
   let x=1690-((600+410*rand(i))*t+1500*rand(i))%2150,y=884*rand(i+69)-68
   line([[x,y],[x-85-218*rand(i),y+46]],'#ffdb873e',1+rand(i)*2)
  }
 }
}
function ending(t,q,next){
 const [start,r,y,h,dx,roll]=q,u=(t-start)/(next-start)
 if(t<542.25){flight(t,q,next);return}
 if(r==='book'){page(t);return}
 if(r==='end'){
  rect(0,0,W,H,grad(0,0,50,720,'#0d0e25','#331631','#120d27'))
  glow(619,322,526,'#fe431d',.27)
  logo(640,271,.85)
  label('THE SECOND HEART',640,449,29,gold,'Noto Sans','center',7)
  label('NAG    /    ORIGINAL ANIMATION',640,538,20,ivory,'Noto Sans','center',5)
  label('Three.js     ·     English voices by KittenTTS',640,594,21,ivory,'Noto Sans','center',1)
  dust(t,true,28)
  light(black,1-step(t,593.35,594.3)+step(t,598.53,599.91));return
 }
 const s=(a,b)=>step(t,a,b),b=.045*sin(t*3)
 const a={
  K:{x:-.98,dir:1,tilt:.29+.18*(1-s(546,548))-.29*s(571,575)+b,kneel:1,lean:.1,eyes:s(545.87,547.8),lift:.01+.43*s(559.5,561.6)+b,reach:.73*pulse(t,559,560,561.7,563),book:t>=561.7,look:.27+.65*s(571.5,574),worry:.88,wind:.56},
  M:{x:1.04,dir:-1,tilt:.19-.24*s(548,551)+.23*pulse(t,579.7,581,582.7,584)+b,kneel:1,lean:.12,gesture:.6*(1-s(548,550)),smile:.86*pulse(t,551,553,575,577)+.57*s(584,590),worry:.82-.68*pulse(t,551,553,575,577),eyes:1-pulse(t,580.77,581.36,582.53,583.64),book:t<561.7,lift:.42+b-.39*s(561,563),reach:.65*pulse(t,559,560,561.5,563),wind:.79}
 }
 let x=typeof r==='string'?a[r].x+.38*a[r].dir:r
 view(x+.053*cos(t),y+.034*sin(t*1.42),h*(1.042-.086*u+1.13*s(588.78,593.4)),dx+u*.21,roll||0)
 horizon(t,4);pier(t,4);let p=showCast(t,a)
 if(t>580&&t<588){
  let [x,y]=project(p.M.head),z=sizeAt(p.M.head)*.005
  loc(x,y,0,z)
  alpha(pulse(t,580.8,581.42,586.3,587.8))
  oval(4,5+21*s(581.9,586),1.46,2.54,'#d7ffff');end();end()
 }
 light(ivory,1-s(542.25,543.68));light(black,s(592,593.36))
}
