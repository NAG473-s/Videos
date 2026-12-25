import fs from 'node:fs'
import {createCanvas,use,c,loc,end,poly,rect,grad,oval,glow,star,rand,ivory,vignette,dust,line,stroke} from './ink.js'
import {sky,car,ferry,streak} from './harbor.js'
import {closeActor,runner,txt,block,acid,yellow,red,blue} from './actors.js'
import {picture,tower} from './film.js'
import {picture as coastframe} from './islandfilm.js'
import {coast,raft,wave,cliff,palm} from './coast.js'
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
const sheet=createCanvas(1080,905),proof=sheet.getContext('2d')
function save(n,x,y){
 let data=cv.toBuffer('image/jpeg',96)
 if(data.length>1999999)throw Error('Cover too large')
 fs.writeFileSync('film/'+n+'.jpg',data);proof.drawImage(cv,x,y,540,303)
}
function face(k,x,y,s,r=0,w=.67){loc(x,y,r,s,Math.abs(s));closeActor(k,2.1,0,w);end()}
function shade(){
 rect(0,369,1280,351,grad(0,369,0,720,'#070f1e00','#050a1ad9',navy));vignette(.28)
}
sky(6);rect(0,0,1280,720,'#b8182536')
for(let i=0;i<45;i++)runner(i+100,rand(i)*1280,451+rand(i+11)*145,105+i*1.6,6,-1)
face('K',192,283,5.4,-.08);face('Z',1042,247,-6.14,.08)
loc(608,383,0,1.07);car(2.2,true);end();glow(614,199,255,'#ff4328',.8)
stroke('M530 117L701 288M704 117L531 288','#8a1315',39)
stroke('M530 117L701 288M704 117L531 288','#ff4040',24)
flecks(5,35,1270,500,67);shade()
word('SIREN',112,463,538,162,bone);word('FAILED',686,467,501,158,fire)
save('Blackout',0,0)
sky(6);ferry(3,-309)
rect(0,0,1280,720,'#10274835')
glow(875,320,400,'#ffa236',.8)
face('K',919,322,-6.8,.07,1);shade()
word('8 SEC',55,72,539,126,amber);word('HEAD START',59,227,613,118,bone)
for(let i=0;i<7;i++)runner(i+100,58+i*78,658,150+i*9,2.1)
save('thumbnails/Blackout-02-Lead',0,303)
sky(9);rect(0,0,1280,720,'#0c193467')
for(let i=0;i<30;i++)runner(100+i,rand(i+98)*1280,491+rand(i)*105,100+rand(i)*90,9,-1)
face('C',281,302,6.2)
face('Z',989,323,-6.2,.11);shade()
word('ONE',74,496,294,131,bone)
word('TAP',389,493,310,134,amber);word('TO LIVE',716,496,440,133,lime)
save('thumbnails/Blackout-03-Tap',0,606)
coast(.5);cliff(806,413,1);tower(1.1,860,367,.8);wave(2.3,.24)
face('K',221,305,5.49,.14,.95)
raft(.7,826,430,1.17);shade()
word('100',69,506,254,123,bone);word('VS',347,528,130,94,fire);word('THE TIDE',496,496,665,131,amber)
save('Island',540,0)
coast(.5);cliff(813,401,1);tower(1.1,794,377,.88);wave(.4,.1)
raft(1.1,490,517,2.05)
word('12 SEATS',53,59,539,122,amber);word('100 PEOPLE',49,200,581,97,bone)
save('thumbnails/Island-02-Raft',540,303)
coastframe('Island',192.3)
rect(0,0,1280,110,grad(0,0,0,110,'#082b70','#256caf'))
face('C',670,352,-4.41)
shade();word('PICK',129,486,338,148,bone);word('A PATH',516,485,600,148,amber)
save('thumbnails/Island-03-Path',540,606)
for(const [i,n] of ['Start','Middle','Pass','Wave','Bridge','Raft'].entries()){
 let canvas=createCanvas(1080,1920);use(canvas.getContext('2d'));c.scale(1.5,1.5)
 let draw=i<3?picture:coastframe
 draw(n,[2.3,1.8,11.6,1.1,11.8,1.9][i])
 fs.writeFileSync('film/'+n+'.jpg',canvas.toBuffer('image/jpeg',96))
}
fs.writeFileSync('build/covers.jpg',sheet.toBuffer('image/jpeg',96))
