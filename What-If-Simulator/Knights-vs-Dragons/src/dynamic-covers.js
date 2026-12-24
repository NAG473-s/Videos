// Alternate compositions for YouTube Studio's thumbnail-only experiment.
// The original release image, title and video are kept intact.
import fs from 'node:fs'
import {createCanvas,use,c,loc,end,poly,rect,grad,oval,glow,star,rand,ivory,vignette} from './ink.js'
import {sky,dust} from './pass.js'
import {guard} from './guard.js'
import {spirit} from './wind.js'
import {trooper} from './field.js'

const dir='film/thumbnails'
fs.mkdirSync(dir,{recursive:true})
const canvas=createCanvas(1920,1080)
use(canvas.getContext('2d'));c.scale(1.5,1.5)
const navy='#0c1527'
function save(name){
 const data=canvas.toBuffer('image/jpeg',96)
 if(data.length >= 2*1024*1024)throw new Error(name+' too large')
 fs.writeFileSync(dir+'/'+name+'.jpg',data)
}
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
function lastKnight(){
 sky(20,2,42,.53)
 // The flight in the distance belongs to the six dragons from the cold open.
 for(const [j,x,y,scale,rot] of [[1,88,84,.34,-.16],[7,373,63,.26,-.29],[5,488,71,.24,.14],[9,805,224,.29,-.23],[3,667,167,.34,-.13],[4,211,178,.57,-.16]]){
  loc(x,y,rot,scale);spirit(3+j*.85,j,.02);end()
 }
 rect(0,0,1280,720,grad(0,110,0,710,'#15193100','#1518319d','#0d1630fa'))
 glow(841,374,480,'#ffbe63',.87)
 loc(990,1710,.056,-4.95,4.95)
 guard(5.4,{amp:.96,swing:-.04,tilt:-.14,strong:1.04,wind:1.15});end()
 vignette(.4);dust(23,true,74)
 flecks(-30,437,1370,299,58)
 loc(65,298,-.056)
 word('ONE',0,0,480,150,bone)
 word('LEFT',-2,173,495,178,amber)
 end()
 save('02-One-Left')
}
function blaze(){
 sky(18,0,38,-.16)
 rect(0,0,1280,720,grad(410,0,1280,0,'#051c3400','#07182cac','#061021f5'))
 loc(280,160,-.035,-2.35,2.35);spirit(2.4,4,1);end()
 for(let row=0;row<5;row++){
  const h=93+row*27,w=h*180/168
  for(let i=0;i<34;i++){
   const x=i*h*.63-135-row%2*h*.27,y=439+row*54+13*rand(i*13+row)
   c.drawImage(trooper(i*.3+row*1.6,i%5===3,false),x,y,w,h)
  }
 }
 // Fire crosses from the open jaw to the center of the shield wall.
 loc(573,358,.37)
 for(let i=0;i<3;i++){
  loc(0,0,0,1-i*.11,1-i*.22)
  const flame=[[0,-23],[116,72],[61,12],[176,116],[135,34],[255,168],[211,71],[368,215],[312,109],[457,272],[493,294],[186,314],[83,183],[168,224],[31,93],[105,134],[-13,0]]
  poly(flame,['#e2461b','#ff9a20','#fff3aa'][i]);end()
 }
 end()
 glow(655,397,176,'#ff7b13',.89)
 glow(739,559,329,'#ff540f',.94)
 for(let i=0;i<45;i++){
  const a=rand(i*9+4)*Math.PI*2,r=51+rand(i+11)*217
  const x=738+r*Math.cos(a),y=593+r*Math.sin(a)*.58
  loc(x,y,a,.33+rand(1+i)*.91)
  poly([[0,-7],[39+rand(4*i)*43,-1],[0,6],[-8,2]],i%3?'#ff8e27':'#ffe785')
  end()
 }
 for(let j=0;j<3;j++){
  const points=[]
  for(let i=0;i<58;i++){
   const a=i/58*Math.PI*2,r=(i%2?140+138*rand(i+2):94+35*rand(4*i))*(1-j*.21)
   points.push([732+r*Math.cos(a),598+r*Math.sin(a)])
  }
  poly(points,['#ff7722','#ffbc24','#fff5a2'][j])
 }
 glow(743,587,298,'#ff7c15',1)
 glow(742,593,216,'#fff4af',.95);star(739,582,153,'#ffffdc',-.33)
 vignette(.53);dust(1,true,87);flecks(333,251,931,500,91)
 loc(779,64,-.04)
 word('ONE HIT',0,0,438,98,bone)
 word('66',-8,127,447,196,amber)
 word('DOWN',-4,350,442,97,bone)
 end()
 save('03-One-Hit')
}
lastKnight();blaze()
