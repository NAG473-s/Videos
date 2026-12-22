import {c,W,H,createCanvas,use,pi,cos,sin,abs,mix,clamp,step,rand,max,min,vec,pt,project,camera,scene,sizeAt,plane,grad,rect,glow,poly,oval,path,line,star,label,loc,end,ink,gold,mint,hot,cream} from './ink.js'
import {actor,shadow,sword} from './rig.js'
import {skull} from './faces.js'
import {stage,flecks} from './world.js'
import {shoot,cast,hits} from './direction.js'
const sans='Noto Sans',serif='Noto Serif Display'
function rule(x,y,r,col){
 for(let side of [-1,1]){loc(x,y,0,side,1);poly([[14,0],[r*.3,-1.7],[r,0],[r*.3,1.7]],col);star(r*.76,0,6,col);end()}
 star(x,y,10,col)
}
function logo(t=33,scale=1){
 loc(640,342,0,scale)
 for(let s of [-1,1]){
  loc(0,0,s*.044*t)
  oval(0,0,220+s*16,220+s*16,null,'#ffb35b66',1.6)
  for(let j=0;j<20;j++){loc(0,0,pi*j/10);star(0,219+s*16,j%5?7:15,gold);end()}end()
 }
 label('LEVEL',-50,-34,155,grad(0,-123,0,33,'#fffad9','#ffd07c','#bd593a'),serif,'center',-6,ink)
 loc(247,-33,.055)
 label('1',0,0,235,grad(0,-100,0,86,'#fff1c9','#ff9028','#ed3f32'),serif,'center',0,ink)
 end()
 rect(-354,52,708,58,'#100e24eb')
 label('THE FORGOTTEN BOSS',0,80,31,cream,sans,'center',10)
 line([[-324,52],[324,52]],gold,2);line([[-324,110],[324,110]],gold,2)
 star(-319,81,12,gold);star(321,81,12,gold)
 end()
}
function burst(x,y,s,a,col,fall=false){
 if(a<0||a>1)return
 loc(x,y);let r=s*(.12+Math.sqrt(a))
 c.globalAlpha*=1-a
 glow(0,0,r*.82,col,.85)
 oval(0,0,r,r*.44,null,col,4*(1-a))
 for(let i=0;i<57;i++){
   let f=rand(i)*6.29,d=(.18+rand(i+9))*r
   let x=d*sin(f),y=d*cos(f)*.72+(fall?320*a*a:0)
   loc(x,y,f*-1+pi*.5)
   poly([[-r*.19,0],[6,-2],[14,2],[5,4]],fall&&i%3?'#44385b':i%2?col:cream)
   end()
 }
 end()
}
function slash(t,at,x,y,col,scale,dir=1){
 let a=(t-at+.15)/.7;if(a<0||a>1)return
 let p=vec(x,y,0)
 plane(p,0,scale);c.scale(dir,1)
 loc(0,0,-1.65+a*2.7);c.globalAlpha*=(1-a)
 path('M-110 -13Q27 -142 146 -29Q94 -47 57 -4Q60 -31 67 -36Q-12 -79 -110 -13Z',col)
 path('M-115 -9Q55 -148 167 -4Q41 -126 -115 -9Z','#fffbe1')
 end();end()
}
function flash(t,a,d,color,intensity=1){
 if(t<a||t>=a+d)return
 loc();c.globalAlpha*=intensity*(1-(t-a)/d)**2;rect(0,0,W,H,color);end()
}
function speed(t,a){
 if(a<=0)return
 loc(640,345);c.globalAlpha*=a
 for(let i=0;i<115;i++){
   let r=rand(i+Math.floor(t*12))*400+350
   loc(0,0,i*1.5)
   poly([[r*.65,0],[940,-2-7*rand(i)],[940,4]],i%2?'#e6ffff87':'#12133377')
   end()
 }
 end()
}
function spoon(){
 path('M-6 114L-4 5Q-36 -16 -18 -47Q2 -72 22 -41Q32 -12 5 5L7 114 Q2 125 -6 114Z','#bc6539',ink,3)
 oval(1,-26,16,24,'#77342d','#ffb664',3);path('M-3 2L-3 114 -1 49 1 11Z',gold)
 line([[-2,-44],[7,-33],[10,-20]],'#b8653e',2)
}
function key(t){
 plane(vec(-.66,1.96+.07*sin(3*t),.78),.54,.6)
 glow(0,0,95,'#ffd748');oval(0,0,20,20,null,ink,11);oval(0,0,20,20,null,gold,7)
 path('M-5 19H5V59H18V69H6V80H-5Z',gold,ink,2)
 star(0,0,11,cream);star(14,-15,14,cream);end()
}
function written(t){
 if(t>16&&t<21.5||t>276.7&&t<280.32){
  let win=t>276,start=win?276.7:16
  loc(win?638:929,win?106:306,0,win?.57:.94)
  c.globalAlpha*=step(t,start,start+.35)*step(t,win?280.32:21.5,win?280:21.15)
  poly([[-257,-105],[253,-105],[272,-86],[272,83],[251,105],[-252,105],[-271,85],[-271,-86]],'#100d21e9',gold,2)
  label(win?'DUELS WON':'DUELS LOST',0,-53,22,gold,sans,'center',6)
  label(win?'1':'98,412',0,16,94,cream)
  rule(0,78,185,gold);end()
 }
 if(t>=29.7&&t<36.6){
  rect(0,0,W,H,'#0e0921bd')
  logo(t,.94+.08*step(t,29.7,30.5)+.055*step(t,30.5,36.6))
  loc();c.globalAlpha=step(t,31.2,32)
  label('EPISODE  01     /     TWICE THE FORCE',640,600,18,gold,sans,'center',5)
  end()
 }
 if(t>=287.95&&t<291.56){
  rect(0,0,W,H,'#090920d9')
  loc(640,359,-.05,1+.07*(t-288));rule(0,-128,371,hot);rule(0,124,371,hot)
  for(let i=0;i<28;i++){loc(0,0,i*pi/14+t*.025);star(0,256,7,'#eb6258aa');end()}
  oval(0,0,274,274,null,'#e6555488',1);oval(0,0,238,238,null,'#e6555488',3)
  label('PRISONER   01',0,-54,32,'#ff9673',sans,'center',8)
  loc();c.globalAlpha*=step(t,289.8,290.25)
  label('RUST',0,38,96,cream,serif,'center',13)
  end();end()
 }
 if(t>=293.8){
  rect(0,0,W,H,'#090919ed')
  loc(0,-109);logo(t,.69);end()
  label('TO BE CONTINUED',640,456,24,gold,sans,'center',8)
  label('PICTURE    Three.js      /      ENGLISH VOICES    KittenTTS',640,557,17,'#e3dbed',sans,'center',2)
  label('RUST   Jasper         VALE   Luna         WARDEN   Bruno         PIP   Kiki',640,597,15,'#baaac4',sans,'center',1)
 }
}
export function picture(t){
 loc();let castAt=cast(t),warm=t>=171.65&&t<200.8
 shoot(t,castAt)
 rect(0,0,W,H,ink)
 stage(t,warm)
 if(t>=46.1&&t<49.55){
   for(let j=0;j<20;j++){
    let f=(j/20+(t-46.1)*.52)%1
    let [x,y]=pt(7.46+Math.sin(j*25)*.85,4.55*(1-f),-1)
    star(x,y,10,mint);glow(x,y,33,mint,.45)
   }
 }
 if(t>81&&t<139||t>228&&t<268){
  let a=min(step(t,81,84),step(t,139,136))+min(step(t,228,232),step(t,268,262))
  rect(0,0,W,H,'rgba(61,1,39,'+a*.32+')')
 }
 let hidden=t>=29.7&&t<36.6||t>=287.95&&t<291.56||t>=293.8
 let entries=hidden?[]:Object.entries(castAt).sort((a,b)=>a[1].z-b[1].z)
 for(let [r,p] of entries)if(p.y==null||p.y<.2)shadow(vec(p.x,0,p.z))
 for(let [r,p] of entries){
  if(t>257.6&&r==='W'||r==='V'&&t>=197.1&&t<200.8||r==='V'&&t>=240.46&&t<245.38)continue
  actor(r,t,p)
 }
 if(t>8&&t<16.4){
   let a=step(t,10.15,12.48),b=step(t,12.46,13.87)
   plane(vec(2.31-3.54*a+.8*b,1.78+.73*sin(pi*a)+1.08*sin(pi*b)-1.5*b,.52),t<12.45?-1.31+pi*2*(a-1):b*7-1.31,.59);spoon();end()
 }
 if(t>=41.4&&t<46.1)key(t)
 if(warm&&t>=186.84&&t<190.36){
   let u=step(t,186.84,187.31)-step(t,189.68,190.31)
   const slab=[[-2.08,.04,.5],[-.65,.18+u*.88,.43],[-.54,u*.71,.58],[-2.13,-.1,.68]].map(p=>pt(...p))
   poly(slab,'#444060',ink,3);line(slab.slice(0,2),'#ffd585',5)
 }
 if(warm&&t<190.36){
   let f=step(t,183.42,186),g=step(t,186.51,186.95)
   plane(vec(-1.98,.64+1.57*f-.99*g,.37),pi+.86*(1-f),1.57);sword(mint,false);end()
 }
 if(t>=190.36&&t<197.1){
  let u=clamp((t-190.36)/2.69)
  if(t>=193.6)plane(vec(-2.44,1.23,.19),-.22,.76)
  else plane(vec(.5-3*u,1.78+10*u-15*u*u,.5),u*11,.85)
  skull(t,0,.2,0);end()
 }
 if(t>263.1&&t<268.7){
   // The end of Rust's scarf goes taut in Vale's fist.
   const u=step(t,266.33,268.65)
   let r=castAt.R,v=castAt.V
   let p=pt(r.x+.97*(1-u),.5+u*.88,.24),q=pt(v.x+.87,1.04+u*.46,.74)
   if(t>=266.36&&t<268.32){
    line([p,q],ink,22);line([p,q],'#c42742',18);line([p,q],'#ff6c48',3)
   }
 }
 if(t>113&&t<118){
  slash(t,113.56,2,2,mint,1.6)
  slash(t,115.91,4,2,hot,3.8,-1)
 }
 for(let [s,x,y,rad,col] of [[12.45,-1.48,1.78,345,gold],[14.07,-3.78,.18,155,gold],[59.7,1,.05,248,mint],[86,4.7,.1,325,hot],[113.6,3.36,2,340,mint],[115.93,2.1,1.71,453,hot],[117.2,-.55,.1,250,gold],[186.92,-1.98,.12,361,gold],[190.4,.37,1.8,305,gold],[238,-.6,.1,258,mint],[245.38,-2.4,.05,212,gold],[248,-2.14,.08,285,gold],[251.1,-1.96,.12,454,gold],[256.2,1.97,.1,630,hot],[257.4,1.63,.18,580,hot],[260,.7,0,328,gold],[263,.93,.1,329,gold],[266.4,.2,.9,313,mint]]){
  if(t<s||t>s+1.28)continue
  burst(...pt(x,y,.21),rad,(t-s)/1.25,col,s>=256&&s<=263)
 }
 if(t>114&&t<116||t>=252.7&&t<256.2){
  let f=castAt.W, a=t>200?t-252.7:t-114
  let [x,y]=pt(f.x,3.44,f.z)
  glow(x,y,386,hot,.68)
  for(let i=0;i<4;i++){let p=(a*.8+i/4)%1;oval(x,y,p*650,p*650,null,'#ffc78499',2)}
 }
 if(t>244&&t<251.36){
   let p=castAt.R
   glow(...pt(p.x+.37,p.y+1.02+p.lift*.62,.3),210,'#ff7418',.59)
 }
 if(t>139.9&&t<147){let a=pt(-4.52,.04,1.9),b=pt(-4.52,.04,-1.94);line([a,b],'#afffff77',22);line([a,b],cream,4)}
 flecks(t,t>82&&t<267&&!warm)
 if(warm){rect(0,0,W,H,'#ffa54d32');glow(310,26,520,'#ffcb71',.57)}
 speed(t,max(...[12.4,58.4,113.58,115.82,190.4,230.3,237.8,245.5,251,256.2,262.58,265.91].map(x=>clamp(1-abs(x-t)*1.22))))
 written(t)
 for(let s of [12.45,30.18,59.7,86,113.6,115.9,136.12,186.9,190.4,204,238,245.4,251.1,256.2,257.4,266.4,277.1,293.8])flash(t,s,.33,s===293.8?hot:cream,.72)
 for(let s of [171.65,200.8]){loc();c.globalAlpha*=step(abs(t-s),.63,0);rect(0,0,W,H,'#fff2cd');end()}
 loc();c.globalAlpha*=1-step(t,0,.6)+step(t,298.9,300);rect(0,0,W,H,'#050410');end()
 end()
}
export {burst as hitFx,spoon as ladle,flash as lightFlash}
