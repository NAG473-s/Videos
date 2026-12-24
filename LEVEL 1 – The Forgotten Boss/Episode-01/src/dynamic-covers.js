// Run from Episode-01 after the voice pass has written build/talk.json.
import fs from 'node:fs'
import {c,createCanvas,use,cameraAt,loc,end,poly,rect,star,grad,glow,ink,cream,gold,mint,hot,line,rand,pi,path,oval} from './ink.js'
import {actor,sword} from './rig.js'
import {stage,flecks} from './world.js'
import {ladle} from './film.js'

const dir='film/thumbnails'
fs.mkdirSync(dir,{recursive:true})
const canvas=createCanvas(1920,1080)
use(canvas.getContext('2d'));c.scale(1.5,1.5)
const paper=['#ffffff','#fff1d3'],honey=['#fff89b','#ffb22e']
function word(s,x,y,width,height,colors){
 loc(x,y)
 c.font='bold 200px "Noto Sans Display"'
 c.textBaseline='alphabetic';c.textAlign='left'
 const m=c.measureText(s),h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
 c.scale(width/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),height/h)
 c.translate(m.actualBoundingBoxLeft,m.actualBoundingBoxAscent)
 c.strokeStyle='#100c24';c.lineWidth=18
 c.strokeText(s,0,9);c.strokeText(s,0,0)
 c.lineWidth=3.3;c.strokeStyle=colors[1];c.strokeText(s,0,0)
 c.fillStyle=grad(0,-h,0,0,...colors);c.fillText(s,0,0)
 end()
}
function save(name){
 const data=canvas.toBuffer('image/jpeg',96)
 if(data.length >= 2*1024*1024)throw new Error(name+' too large')
 fs.writeFileSync(dir+'/'+name+'.jpg',data)
}
// Anchor a rig by its head, leaving the shoulders and cloth in perspective.
function closeup(role,t,x,y,pixels,dir,pose){
 const [height,faceScale]={R:[1.83,.83],W:[3.33,1],V:[2.32,.795]}[role]
 const zoom=6*Math.tan(12*pi/180)*2/720*100*pixels/faceScale
 cameraAt(0,height,6,0,height,0,0,24)
 loc(x,y,0,zoom)
 c.translate(-640-16.94*dir,-360)
 actor(role,t,{x:0,dir,drop:1,...pose})
 end()
}
function streaks(x,y,n,base,span,colors){
 loc(x,y)
 for(let i=1;i<=n;i++){
  const r=base+span*rand(i*17),w=1+rand(75+i)**3*34
  loc(0,0,2*pi*rand(i+.32))
  poly([[r,0],[r+760,-w*.46],[r+1050,w]],colors[i%colors.length]);end()
 }
 end()
}
function burst(x,y,r){
 loc(x,y)
 for(let j=0;j<3;j++){
  const pts=[]
  for(let i=0;i<34;i++){
   const a=i/17*pi,dist=(i%2?.87+rand(i+27)*.62:.48)*(1-j*.19)*r
   pts.push([dist*Math.cos(a),dist*Math.sin(a)])
  }
  poly(pts,['#ff722b','#ffdb51','#fffbe1'][j],j===0?ink:null,6)
 }
 end()
}
function spoonDuel(){
 cameraAt(0,2,6,0,2,0,-.07,24)
 stage(89,true)
 rect(0,0,1280,720,grad(0,0,1280,400,'#23163666','#8e1847e3','#e4461aff'))
 glow(629,245,806,'#ffb82c',.97)
 streaks(615,260,116,132,425,['#ffde723f','#ffec985c','#48103539'])
 glow(155,318,549,'#5e83fa',.98)
 closeup('R',16.84,320,420,6.21,1,{tilt:-.21,angry:-.28,wind:1.55})
 glow(588,263,211,'#ff8b31',.81)
 burst(578,251,119)
 // Two arcs trace the ladle's approach to Rust's helmet.
 path('M651 199Q940 -5 1343 -6Q942 44 651 199','#ffdf77')
 path('M828 143Q1003 63 1264 68Q991 89 828 143','#fff5b4')
 loc(685,224,-.94,4.59);loc(0,26);ladle();end();end()
 flecks(33,false)
 for(const [x,y,r] of [[109,154,31],[486,88,22],[766,115,31],[877,208,20],[594,352,25]]){
  glow(x,y,r*2.7,'#ffc540',.63);star(x,y,r,cream,.17)
 }
 rect(0,420,1280,300,grad(0,420,0,720,'#17092100','#12092823','#17091ced'))
 loc(548,426,-.066)
 word('LOST TO',72,-12,527,103,paper)
 word('A SPOON?!',-36,117,709,135,honey)
 end()
 save('02-Spoon')
}
function mirrorDuel(){
 cameraAt(0,1.87,6,0,1.87,0,-.045,24)
 stage(95)
 rect(0,0,1280,720,grad(0,0,1280,0,'#051c55d4','#140932bd','#510c33ee'))
 glow(135,230,648,'#09c5fa',.87)
 glow(912,181,579,'#ff1449',.83)
 closeup('W',87.5,976,309,5.25,-1,{tilt:-.2})
 rect(0,0,1280,720,grad(158,0,834,0,'#0a1a48aa','#09172933','#0a152300'))
 glow(252,199,430,'#26c6f8',.72)
 closeup('V',163.7,250,263,6.44,1,{tilt:.09,angry:1,wind:1.2})
 streaks(639,283,88,278,400,['#77f1ff70','#ffd57569','#ffeee531'])
 for(const [x,y,angle,col] of [[969,712,-.65,hot],[321,716,.632,mint]]){
  loc(x,y,angle,7.52)
  sword(col,false);end()
 }
 glow(637,267,254,'#ffbf43',.92)
 glow(637,267,144,'#ffdf84',1)
 for(let i=0;i<71;i++){
  loc(637,267,rand(i+34)*pi*2)
  const l=41+rand(i+72)**2*339,r=rand(i*7)*4+1
  poly([[l,0],[l+4,-r],[l+5+rand(i)**3*97,.3],[l+4,r]],i%2?gold:cream)
  end()
 }
 star(637,267,188,cream,.31);star(637,267,103,'#ffffff',1.09)
 flecks(87.46,true)
 rect(0,389,1280,331,grad(0,389,0,704,'#10082100','#100828a1','#09081afc'))
 loc(90,497,-.029)
 word('2×',0,0,257,159,honey)
 word('POWER',295,17,721,143,paper)
 end()
 save('03-Double-Power')
}
spoonDuel()
mirrorDuel()
