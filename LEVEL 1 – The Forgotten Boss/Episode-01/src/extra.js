import {c,W,H,createCanvas,use,pi,cos,sin,abs,mix,clamp,step,rand,max,min,vec,pt,project,cameraAt,scene,sizeAt,plane,grad,rect,glow,poly,oval,path,line,star,label,loc,end,ink,gold,mint,hot,cream} from './ink.js'
import {actor,shadow,setPerformance} from './rig.js'
import {stage,flecks} from './world.js'
import {hitFx,ladle,lightFlash} from './film.js'
import fs from 'node:fs'
setPerformance('build/pip.json')
// Reel B, in three distinct locations along the bridge. The editorial time map
// is shared with the mix and caption assembly in assemble.py.
const cuts=[
 [0,-.7,1.4,4.4,1.6],[2,'P',1.31,1.5],[5.8,'R',1.75,1.63],[9.6,'P',1.22,2.38,-.6],
 [14.2,'R',1.68,1.84],[18.8,-.4,1.41,3.54,-1.23],[23.25,'P',1.31,1.38],[27,'P',1.28,1.9],
 [31.9,'R',1.68,1.58],[35.8,.57,1.28,2.42,-.8],[38.8,-.12,1.75,1.38],
 [42.9,'P',1.15,1.92],[48.9,'R',1.72,1.72],[53.4,'P',1.41,1.13],[56.83,'R',1.82,.94],
 [60.2,-.54,1.66,4.2,1.76],[65.94,-.02,1.11,2.51],[70.05,.05,1.08,1.42,-.72],[72.7,'R',1.73,1.33],
 [76.15,'P',1.29,1.67],[77.72,-.86,1.55,3.57,-1.25],[79.2,-2.16,1,2.8],
 [81.88,'P',1.23,1.47],[85,-3.18,.78,1.97],[89,-1.08,1.26,3.7,1.14],[94.8,'R',1.77,1.36],
 [100,-2.3,1.51,3.78,1.4],[102.38,'R',1.77,1.22],[105.77,'V',2.24,1.39],
 [109,'R',1.58,2.21],[112,-4.41,.4,1.69,1.06],[114.2,-3.69,1.54,3.46,-1.37],
 [116.68,'W',3.24,2.41],[120.6,-2.81,1.54,2.95,.8],[125.8,'R',1.64,1.65],
 [130.1,'V',2.24,1.33],[133.81,'R',1.79,1.25],[139,-2.83,1.62,3.16,1.2],
 [143.14,'R',1.75,1.64],[148.61,'V',2.16,1.37],[150.76,-3.13,1.53,2.37,-.37],
 [153.01,'W',3.15,2.43],[157.42,'V',2.25,1.16],[161.36,'R',1.83,1.18],
 [162.72,-.44,1.8,5.48,1.06],[165.5,-3.05,1.19,3.57],[167.86,'V',2,1.63],
 [171.4,-2.45,1.72,4.04,-.96],[173.1,'R',1.17,1.54],[176.34,-2.21,.6,1.78],
 [178.8,'R',1.27,1.63],[183.8,'V',1.94,1.45],[187.1,-2.31,1.31,3.84,1.35],
 [191.14,'V',2.18,1.69],[195.7,'V',2.22,1.09],[200,-2.18,.79,2.19],
 [205.9,'V',2.2,1.21],[207.53,-2.8,1.07,2.71,-.5],[211.6,'R',1.74,1.56],
 [216.2,-1.98,1.58,3.51,.45],[220.67,'R',1.8,1.34],
 [225,-1.92,1.46,3.71,-.83],[230.53,'R',1.64,1.9],[235.2,-6.69,1.89,4.91,.9],
 [239.2,'P',1.17,1.94],[241.4,'R',1.79,1.38],[244.1,-4.52,1.22,3.28,-1.2],
 [247.8,'P',1.26,1.51],[251.98,'V',2.24,1.25],[254.44,'P',1.31,1.66],
 [258.08,-4.62,1.28,3.27,1.65],[260.87,'R',1.8,1.33],[263.9,'P',1.35,1.31],
 [269.42,'R',1.79,1.34],[273.63,'P',1.33,1.15],[277,-4.59,1.28,3.03,-.74],
 [280.81,-4.42,1.22,1.47],[282.55,'R',1.62,1.75],[285.19,'P',1.35,1.48],
 [289.91,-3.87,1.42,4.47,.97],[291.39,'V',2.23,1.32],[294.68,'R',1.78,1.59],
 [298,-3.8,1.62,4.98,1.13],[300]]
const attacks=[78.53,79.7,114.15,116.62,151.66,162.92,163.67,164.31,165.48,166,171.97,172.7,209,211.76,237.55,280.6]
const knock=[70.16,70.69,71.22,176.76,177.33,177.9,182.09,182.65,183.18,208.03,208.5,209,211.08,211.4,211.76]
export function framing(t,actors){
 let i=cuts.findLastIndex(row=>row[0]<=t)
 let [a,x,y,h,dx=0]=cuts[i],u=(t-a)/(cuts[i+1][0]-a),d=max(6,h*1.6)
 let close=typeof x=='string'
 if(close){let p=actors[x];x=p.x+p.dir*h*.126}
 let shake=attacks.reduce((acc,s)=>acc+(t>=s?.1*Math.exp(-6*(t-s)):0),0)
 let roll=(i%2?.029:-.022)+.026*sin(t*.4)+(t>=162.7&&t<173?.122*sin(2*t):0)+shake*cos(65*t)
 let slope=i%3===0?.146:i%3===1?-.083:0
 x+=h*(u-.5)*(close?.082:.15)*(i%2?1:-1)+shake*sin(41*t)
 y+=shake*cos(45*t)+.014*sin(t*1.8)
 dx+=.75*(u-.5)
 let span=h*(1+.139*(i%4?1-u:u))
 cameraAt(x+dx,y+slope*d,d,x,y,0,roll,Math.atan(.5*span/Math.hypot(d,d*slope,dx))*360/pi)
}
function brass(x,y,z,t){
 const p=vec(x,y,z);plane(p,0,.81)
 path('M-16 196L-16 28Q-18 -9 14 -16L128 -16V19H26Q15 19 15 36L15 196Z',grad(-16,0,16,0,'#5b2838','#ef9458','#8e4444'),ink,3)
 path('M3 62L3 24Q4 2 28 2H128',null,'#ffb56a',5)
 for(let y of [44,101,146]){rect(-21,y,42,12,ink);rect(-20,y+2,40,5,gold)}
 const l=knock.reduce((a,s)=>max(a,1-abs(s-t)*4),0)
 oval(0,0,39,39,'#9b5243',ink,4)
 oval(0,0,34,34,'#3a1c36',gold,3)
 oval(0,0,26,26,'#211333','#b56242',4)
 star(0,0,14+l*20,gold)
 glow(0,0,45+l*75,'#fe7828',.45+l*.55)
 for(let i=0;i<8;i++){loc(0,0,i*pi/4);oval(0,30,1.8,1.8,gold);end()}
 for(let s of knock){let u=t-s;if(u>=0&&u<1.38){
  loc(0,0);c.globalAlpha*=1-u/1.38;oval(0,0,42+110*u,42+110*u,null,mint,1.75);end()
 }}
 end()
}
function barrier(t,x,y,z){
 let p=pt(x,y,z),q=pt(-4.52,.04,-.48)
 let delta=Math.atan2(q[1]-p[1],q[0]-p[0]),r=Math.hypot(q[1]-p[1],q[0]-p[0])
 glow(...q,234,hot,.75)
 for(let i=0;i<=12;i++){
   let x=mix(p[0],q[0],i/12),y=mix(p[1],q[1],i/12)
   oval(x,y,r*.063+3,(i%2?.038:.017)*r,null,ink,8,delta)
   oval(x,y,r*.063+3,(i%2?.038:.017)*r,null,hot,3.5,delta)
 }
 star(...p,36+10*sin(t*7),gold)
}
function ribbon(t,a,d,col){
 let u=(t-a)/.68;if(u<0||u>1)return
 let x=mix(d>0?-6:4,d>0?4:-6,u),y=1.89+.31*sin(3*u+a)
 plane(vec(x,y,.4),pi*.018*sin(a),d*.9)
 if(d<0)c.scale(1,-1)
 path('M-255 0L-75 -6 22 -7 67 0 22 7 -70 6Z',col)
 path('M-100 0L11 -5 61 0 8 4Z',cream)
 glow(14,0,58,col);star(28,0,13,cream);end()
}
function lift(t){
 const u=step(t,234.06,238.75)
 plane(vec(-6.19,-3.02*(1-u),-.96))
 for(let i of [-93,93]){rect(i-5,-900,10,950,'#3b2c4a');rect(i-2,-900,3,945,'#ec995a')}
 path('M-120 23V-166Q-119 -272 0 -308Q115 -282 120 -170V22Z','#512b41',ink,5)
 path('M-98 8V-173Q-77 -263 0 -277Q72 -268 97 -173V8Z',grad(0,-267,0,0,'#ffcd72','#ff693d','#82243a'),gold,4)
 for(let j=0;j<7;j++){
  const h=step(t,237.9,239.7)
  let x=(1-h)*(j-3)*29-88*h
  rect(x-5,-218,10,218,'#4e203b')
  rect(x-4,-218,3,218,'#b3784c')
 }
 rect(-121,-9,243,30,'#652140');rect(-124,-11,247,7,gold)
 star(0,-262,22,cream)
 glow(0,-245,114,'#ffad2d',.56);end()
}
function impactBeam(t,a){
 let age=t-a
 if(age<0||age>1.17)return
 let x=-4.5
 for(let j=0;j<7;j++){
  let p=pt(x+.03*j,0,j*.57-1.6),q=pt(x+.07*j,4.2,j*.57-1.6)
  loc();c.globalAlpha*=1-age/1.17;line([p,q],hot,3);glow(...p,116,hot,.73);end()
 }
}
function draw(t){
 loc()
 let k=(a,b)=>step(t,a,b),pulse=(a,b,d,f)=>k(a,b)-k(d,f)
 let a=t<100,b=t>=100&&t<225,d=t>=225
 let r={x:-1.64,dir:1,tilt:-.065+.09*sin(t*1.9),swing:2+.07*cos(t*2),gesture:.13+.08*cos(t*1.7),z:.14}
 let p={x:1.55,dir:-1,scale:.84,z:0,drop:1,tilt:-.18+.056*sin(t*2),gesture:.15+.2*sin(t*3)}
 let v={x:-.5,dir:-1,z:-.32,tilt:.1+.09*sin(1.6*t),swing:1.97,drop:0}
 let w={x:4.7,dir:-1,z:-.56,tilt:.04,swing:2}
 if(a){
   p.x+=1.38*(1-k(0,2.34))-.75*k(33,37)+4.8*k(93,99)
   p.run=.64*(1-k(1.26,2.38))+.48*pulse(32,32.4,36.5,37)+.81*pulse(92.8,93.65,98.84,99.5)
   p.lift=.94*pulse(34.84,36.97,48.9,50)+.82*pulse(65.19,67,70.2,72.11)+.83*pulse(74.53,76.4,77.49,78.02)
   p.gesture+=.81*pulse(9.2,10.26,12.42,13.43)+.86*pulse(21.57,23.64,28,30.53)+.6*pulse(89.24,90.23,92.88,93.48)
   p.lean=.19*pulse(25,27,30.29,32)+.37*pulse(77,77.77,78.94,79.9)+.25*pulse(81,82.34,84,85.34)
   p.dir=t>93?1:-1
   r.tilt+=.29*pulse(3,5,7,9)+.26*pulse(38,40,41.6,42.84)-.21*pulse(51,53,54,55)
   r.gesture+=.64*pulse(5.96,6.7,7.84,8.48)+.87*pulse(19.43,20.23,21.7,22.69)+.5*pulse(55.83,57.48,58,59.67)
   r.lift=.66*pulse(14.1,16,17.94,19.7)
   r.swing-=1.32*pulse(14.8,16.3,17.9,19.16)
   r.fall=-1.49*pulse(78.54,79.24,87.7,89)
   r.y=.42*pulse(78.56,79.58,87.7,89)+.84*sin(pi*k(78.58,79.64))
   r.x-=.4*pulse(78.56,79.24,87.7,89)
   r.crouch=.74*pulse(89.1,89.94,91.4,92.59)
 }else if(b){
   r.x=-3.15-.99*k(108,113.8)+.82*k(114.1,115.41)+.55*k(162.6,163.87)-.38*k(208.33,211)
   r.dir=t<116?-1:1
   r.run=.28*pulse(108,109,113.43,114)
   r.lean=.24*pulse(112.6,113.8,114.2,114.75)-.28*pulse(114.43,114.68,115.68,116.44)
   r.gesture+=.64*pulse(107.9,109.58,111,112.3)+.79*pulse(138.79,140.38,150.88,151.92)
   r.crouch=.94*pulse(162.46,162.89,165.63,166.88)+1.18*pulse(170.5,171.89,185.6,189)
   r.drop=t>170?1:0
   r.tilt+=.22*pulse(126.25,127.13,129,130)+.25*pulse(131.36,134.31,137.6,138.8)+.34*pulse(172,174,181,183)
   r.lift=.9*pulse(164.6,165.67,166,167)
   r.swing-=1.53*pulse(164.84,165.53,166,166.55)
   v.x-=1.66*pulse(137.8,141.98,151.52,153.06)+.32*pulse(160,161,188,191)
   v.reach=.46*pulse(139,141.86,151.5,152.1)
   v.gesture=.68*pulse(139.14,140.38,151.5,152.1)+.57*pulse(148.6,149.11,150.57,151.09)
   v.run=.58*pulse(137.8,138.42,141.12,141.98)
   v.drop=t>138&&t<153?1:0
   v.crouch=1.06*pulse(162.41,162.94,166.57,167.82)+.75*pulse(170.6,171.82,176,179)+.46*pulse(181,183,187,190)
   v.tilt-=.24*pulse(151.47,151.9,154,156)
   w.lift=pulse(159.5,161.18,162.37,162.87);w.lean=.21*pulse(162.47,162.9,164,166)
 }else{
   r.dir=-1;r.drop=1;r.x=-.77-2.67*k(242.14,245.9)+2.67*k(296.7,300)
   r.run=.72*pulse(242.4,242.66,245.54,246)+.53*k(296.7,298)
   r.tilt+=.28*pulse(229,230.45,232,233.7)+.33*pulse(245,247.8,282,284)
   r.gesture+=.8*pulse(260.68,261.72,262.8,263.46)
   r.crouch=.59*pulse(278.3,279.43,281.68,282.68)
   r.lift=.63*pulse(278.53,279.23,287.13,288.62)
   v.x=-2.68+.98*k(241.45,244.16)-.98*k(295.1,299.98);v.drop=1
   v.dir=t<234||t>=297?1:-1
   v.tilt+=.43*pulse(225,227.16,232.73,233.56)
   p.dir=1;p.x=-6.17+1.04*k(238.65,241.55)
   p.y=-3.15*(1-k(234,238.73))
   p.gesture+=.78*pulse(236.2,237.41,240,240.92)+.95*pulse(247,248,255.7,257.24)+.65*pulse(263,264.9,266.4,268)
   p.run=.6*pulse(238.65,239.67,241.28,241.72)
   p.lift=.7*pulse(276.6,277.57,280.77,281.15)
   p.lean=.15*pulse(276.7,277.9,280.84,281.19)
 }
 let cast=a?{R:r,P:p}:b?{R:r,V:v,W:w}:t>=235?{R:r,V:v,P:p}:{R:r,V:v}
 framing(t,cast)
 rect(0,0,W,H,ink)
 stage(a?t:b?148+t/8:281+t/24,a)
 if(a){rect(0,0,W,H,'#ffc84413');glow(1040,95,452,'#ffc241',.36)}
 if(b){rect(0,0,W,H,'#32071f53');if(t>=111.94&&t<154)impactBeam(t,t<151?114.1:151.6)}
 if(d&&t>234)lift(t)
 if(a&&t>59||b&&t>169||d)brass(a?.1:-2.07,a?1.12:.53,-.42,t)
 for(let [role,pose] of Object.entries(cast))if((pose.y||0)>-.2)shadow(vec(pose.x,0,pose.z))
 let joints={}
 for(let [role,pose] of Object.entries(cast).sort((a,b)=>a[1].z-b[1].z)){
  joints[role]=actor(role,t,pose)
 }
 if(a){
   let g=k(77.8,78.58),f=k(78.55,79.84)
   if(t>=35.8&&t<92.55){
     let pos=joints.P.hand.clone().lerp(vec(-1.41,1.83,.56),g).lerp(vec(-.89,.2,.29),f)
     pos.y+=.59*sin(g*pi)+.84*sin(pi*f)
     let angle=-1.23+.46*p.lift+g*6.28+f*4.77
     if(t>67&&t<72.32)angle+=-.34*cos((t-70.14)*11.86)
     plane(pos,angle,.55);loc(0,-82);ladle();end();end()
   }
   if(t>82.16&&t<92.34){
    let target=vec(-1.61,1.32,.37).lerp(vec(.42,1.24,.23),k(86.7,90))
    target.y+=.14*sin(t*3);plane(target,.5,.5);glow(0,0,110,gold,.78)
    oval(0,0,19,19,null,gold,6);path('M-4 18H5V59H18V69H6V80H-5Z',gold,ink,2)
    star(0,0,12,cream);end()
   }
 }
 if(b){
  if(t>114.12&&t<152.8)barrier(t,r.x,1.3,.32)
  for(let n of [162.54,162.92,163.67,164.31,165.06])ribbon(t,n,-1,hot)
  for(let n of [167.7,168.23,169.9,171.32,172.03])ribbon(t,n,1,'#ff9b4e')
  if(t>=198.5&&t<215.2){
    let pos=joints.R.hand.clone()
    let h=0;for(let n of [208.03,208.5,209])h+=step(abs(t-n),.2,0)
    plane(pos,1.04+h*1.38,.66);loc(0,-82);ladle();end();end()
  }
  for(let z=-2;z<2;z+=.2)line([pt(-4.52,.035,z),pt(-4.52,.035,z+.18)],t>114&&t<154?hot:cream,5)
 }
 if(d&&t>=277&&t<297){
    let pos=joints.P.hand.clone().lerp(joints.R.hand,k(279.41,281.15))
    plane(pos,.95-2.21*k(279.41,281.15)+.15*sin(t*3.1),.6)
    loc(0,-82);ladle();star(0,-24,24,cream);end();end()
 }
 for(let s of attacks){
  if(t<s||t>s+1.16)continue
  let pos=s<79?[-1.42,1.81]:s<100?[-2.85,.26]:s<116?[-4.5,.4]:s<118?[4.65,3]:s<153?[-2.84,1.57]:s<178?[-2.15,1.53]:s<223?[-2.07,.6]:s<240?[-6,.24]:[-4.45,1.25]
  hitFx(...pt(...pos,.14),s<178?350:171,(t-s)/1.07,s>=114&&s<175?hot:gold)
 }
 flecks(t,b)
 if(t<5.7){
   loc();c.globalAlpha=step(t,0,.43)*step(t,5.69,5.12)
   rect(49,573,416,71,'#100d23ce')
   label('THAT MORNING',256,608,24,cream,'Noto Sans','center',6);end()
 }
 for(let s of [0,78.57,100,114.15,151.67,165.46,172.04,211.69,237.5,280.66])lightFlash(t,s,.33,cream,.54)
 end()
}
const [mode,first,last,res='1920']=process.argv.slice(2)
let width=Number(res),canvas=createCanvas(width,width*9/16),ctx=canvas.getContext('2d')
use(ctx);ctx.scale(width/W,width/W)
if(mode==='proof'){
 let tiles=cuts.slice(0,-1).map((a,i)=>(a[0]+cuts[i+1][0])*.5)
 let sheet=createCanvas(1600,180*Math.ceil(tiles.length/5)),o=sheet.getContext('2d')
 for(let [i,t] of tiles.entries()){
   draw(t);let x=i%5*320,y=Math.floor(i/5)*180;o.drawImage(canvas,x,y,320,180)
   o.fillStyle='#0a0a23';o.fillRect(x,y,48,18);o.fillStyle=cream;o.font='bold 14px "Noto Sans"';o.fillText(t.toFixed(1),x+4,y+14)
 }
 fs.writeFileSync('build/story.jpg',sheet.toBuffer('image/jpeg',86))
}else{
 const {once}=await import('node:events')
 for(let j=+first;j<+last;j++){
  draw(j/12)
  if(!process.stdout.write(canvas.toBuffer('image/jpeg',96)))await once(process.stdout,'drain')
 }
}
