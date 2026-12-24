// Run from Episode-01 after the voice pass has written build/talk.json.
import fs from 'node:fs'
import {c,createCanvas,use,cameraAt,loc,end,poly,rect,star,grad,glow,ivory,gold,cyan,fire,line,rand,pi,path,oval,project,dust,vignette} from './ink.js'
import {player} from './actors.js'
import {horizon} from './coast.js'
import {wyrm} from './wyrm.js'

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
// Frame a face at an exact size and project the on-model heart gem as a light source.
function closeup(role,t,x,y,pixels,dir,pose){
 const h=2.16
 const zoom=6*Math.tan(12*pi/180)*2/720*100*pixels/.544
 cameraAt(0,h,6,0,h,0,0,24)
 const dx=x-(640+14.115*dir)*zoom,dy=y-360*zoom
 loc(dx,dy,0,zoom)
 const model=player(t,role,{x:0,dir,scale:1,...pose})
 end()
 const here=point=>project(point).map((v,i)=>v*zoom+(i?dy:dx))
 return {heart:here(model.heart),head:here(model.head)}
}
function secondHeart(){
 cameraAt(0,1.95,6,0,1.95,0,-.045,24)
 horizon(96.8,3)
 rect(0,0,1280,720,grad(180,0,1220,140,'#061b42aa','#063452cf','#800d23dd'))
 glow(531,104,436,'#13c6ed',.94)
 glow(1075,262,392,'#ff4322',.83)
 loc(180,185,-.04,-2.14,2.14);wyrm(254.1);end()
 rect(0,216,1280,504,grad(0,234,0,694,'#0f102400','#071430cc','#070922f4'))
 glow(865,200,270,'#ff4829',.65)
 const kael=closeup('K',352.02,923,207,3.8,-1,{ember:1,anger:.95,tilt:.05,spread:.39,flap:.03})
 const [x,y]=kael.heart
 glow(x,y,224,'#ff3121',.58)
 for(let i=0;i<50;i++){
  const r=96+rand(i*3)*246
  loc(x,y,rand(273+i)*pi*2)
  poly([[r,0],[r+rand(i+11)*54,-2],[r+10,5]],i%2?'#ff8b38':gold)
  end()
 }
 dust(26,true,85);vignette(.47)
 loc(59,359,-.054)
 word('TWO',32,9,384,120,paper)
 word('HEARTS',0,157,615,145,honey)
 end()
 const beat=[[727,y],[742,y],[754,y-37],[774,y+42],[799,y-96],[821,y+19],[841,y],[x,y]]
 for(const [color,width] of [['#31142b',19],['#f8341e',12],['#ffb434',8],['#fffbd0',3]])line(beat,color,width)
 glow(x,y,109,'#ff4617',.6);star(x,y-2,46,ivory,.18)
 save('02-Two-Hearts')
}
function brokenPage(){
 cameraAt(0,1.95,6,0,1.95,0,0,24)
 horizon(578,2)
 rect(0,0,1280,720,grad(0,0,1280,0,'#051134eb','#0b46688a','#9b3543a3','#741739e3'))
 glow(454,238,431,'#36c1ff',.91)
 glow(791,213,378,'#ffbc5d',.87)
 const torn=Array.from({length:62},(_,i)=>[640-1.11*i+Math.sin(i*.22)*13+8*Math.sin(i*.41)+19*rand(i),i*12-5])
 for(const side of [-1,1]){
  const edge=side<0?-2:1282
  loc()
  c.beginPath();c.moveTo(edge,-5)
  for(const [x,y] of torn)c.lineTo(x,y)
  c.lineTo(edge,726);c.closePath();c.clip()
  if(side<0){
   closeup('K',576.95,291,231,7.63,1,{tilt:.036,silent:true,look:1.55,worry:.92,ember:0})
  }else{
   const mira=closeup('M',582.4,977,212,7.62,-1,{tilt:.018,look:1.31,worry:1.06,smile:-.05,silent:true})
   // A tear under Mira's nearer eye at the end of the sketchbook scene.
   loc(...mira.head,0,-7.62,7.62)
   path('M-13 6 Q-9 5 -4 7 Q-11 7 -10 17 Q-9 24 -12 23 Q-15 22 -13 17 Q-10 9 -13 6','#dffeffb3','#9eddff',.38)
   oval(-12.2,21,1.03,1.29,ivory);star(-10,6.2,2.46,'#ffffff');end()
  }
  end()
 }
 poly([...torn,...torn.map(([x,y],i)=>[x+7+rand(23+i)*15,y]).reverse()],'#ffd694');line(torn,'#ffb567',5);line(torn,'#fff2cb',2.8)
 for(let i=0;i<31;i++){
  const [x,y]=torn[Math.floor(rand(i+6)*torn.length)]
  const r=2+rand(i*53)*8
  const side=i%2?1:-1
  loc(x+side*(17+rand(i+8)*95),y,rand(i)*pi)
  poly([[0,-r*1.6],[r,0],[-r,2*r]],i%2?'#fff5b6':'#ffb560')
  glow(0,0,r*4,'#ff8c35',.42);end()
 }
 vignette(.59)
 rect(0,334,1280,386,grad(0,347,0,709,'#10061900','#1a082968','#070721fa'))
 glow(642,414,236,'#ff815e',.31)
 loc(72,519,-.016)
 word('REMEMBER',0,0,765,128,paper)
 word('ME?',797,0,313,128,['#bafff9','#4de3ff'])
 end()
 save('03-Remember-Me')
}
secondHeart()
brokenPage()
