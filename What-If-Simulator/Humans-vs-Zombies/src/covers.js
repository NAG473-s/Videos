import fs from 'node:fs'
import {createCanvas,use,c,loc,end,poly,rect,grad,oval,glow,star,rand,ivory,vignette,dust,line,stroke} from './ink.js'
import {sky,car,ferry,streak} from './harbor.js'
import {closeActor,runner,txt,block,acid,yellow,red,blue} from './actors.js'
import {picture} from './film.js'
const navy='#061229'
function word(s,x,y,width,height,colors,face='Noto Sans Display'){
 // The text box refers to ink bounds, independent of the font's side bearings.
 loc(x,y)
 c.font='bold 200px "'+face+'"'
 c.textBaseline='alphabetic';c.textAlign='left'
 const m=c.measureText(s),h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
 c.scale(width/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),height/h)
 c.translate(m.actualBoundingBoxLeft,m.actualBoundingBoxAscent)
 c.strokeStyle=navy;c.lineWidth=17
 c.strokeText(s,0,9);c.strokeText(s,0,0)
 c.lineWidth=3.3;c.strokeStyle=colors[1];c.strokeText(s,0,0)
 c.fillStyle=grad(0,-h,0,0,...colors);c.fillText(s,0,0)
 end()
}
const bone=['#ffffff','#fff2ce'],amber=['#fff7a4','#ffb433']
function flecks(x,y,w,h,n){
 for(let i=0;i<n;i++){
  const u=x+w*rand(i+233),v=y+h*rand(i*19+3),r=1.1+rand(301*i)**4*6
  oval(u,v,r*.53,r*2.15,i%4?'#ff8b38':ivory,null,0,.7)
  if(i%4===0)glow(u,v,r*6,'#ff6320',.72)
 }
}
const lime=['#efffb0','#a4f420'],fire=['#ff9770','#ff263f']
const cv=createCanvas(1920,1080)
use(cv.getContext('2d'));c.scale(1.5,1.5)
const sheet=createCanvas(1080,607),proof=sheet.getContext('2d')
function save(n,x,y){
 let data=cv.toBuffer('image/jpeg',96)
 if(data.length>1999999)throw Error('Cover too large')
 fs.writeFileSync('film/'+n+'.jpg',data);proof.drawImage(cv,x,y,540,303)
}
function face(k,x,y,s,r=0,w=.67){loc(x,y,r,s,Math.abs(s));closeActor(k,2.1,0,w);end()}
function shade(){
 rect(0,369,1280,351,grad(0,369,0,720,'#070f1e00','#050a1ad9',navy));vignette(.28)
}
sky(6);ferry(6,15)
for(let i=0;i<56;i++)runner(i%2?i:100+i,rand(i)*1280,485+rand(i+11)*145,105+i*1.6,6,i%2?1:-1)
face('K',246,255,5.51,-.08);face('Z',1050,238,-5.7,.04)
flecks(5,35,1270,500,67);shade()
word('100 HUMANS',83,440,664,91,bone)
word('VS',779,447,108,76,fire)
word('120',915,431,247,105,lime)
word('ZOMBIES',83,555,813,119,lime)
save('Ferry',0,0)
sky(6);ferry(3,-309)
rect(0,0,1280,720,'#10274835')
glow(875,320,400,'#ffa236',.8)
face('K',919,322,-6.8,.07,1)
shade()
word('ONE SEAT',55,70,541,109,amber)
word('LEFT',52,203,543,168,bone)
rect(59,490,560,135,navy)
word('99 / 100',80,508,500,93,amber)
flecks(611,15,540,615,47)
save('thumbnails/02-one-seat',540,0)
sky(14);rect(0,0,1280,720,'#0c193467')
for(let i=0;i<30;i++)runner(100+i,rand(i+98)*1280,491+rand(i)*105,100+rand(i)*90,9,-1)
glow(330,260,490,'#ff401e',.9)
face('Z',1013,322,-6.6,.11)
loc(344,457,-.09,1.84);car(2.62,true);end();shade()
word('TURN IT',51,477,493,136,bone)
word('ON?',566,450,409,174,amber)
flecks(0,48,1250,499,80)
save('thumbnails/03-siren',0,303)
for(const [i,n] of ['Gate','Split','Signal'].entries()){
 let canvas=createCanvas(1080,1920);use(canvas.getContext('2d'));c.scale(1.5,1.5)
 picture(n,[1.2,6.6,1.2][i])
 fs.writeFileSync('film/'+n+'.jpg',canvas.toBuffer('image/jpeg',96))
 proof.drawImage(canvas,550+i*177,304,168,300)
}
fs.writeFileSync('build/covers.jpg',sheet.toBuffer('image/jpeg',95))
