import {createCanvas,use,W,H} from './ink.js'
import {picture} from './film.js'
import {cuts} from './direction.js'
import fs from 'node:fs'
import {once} from 'node:events'
const [mode,first,last,res='1280']=process.argv.slice(2)
const w=Number(res),h=w*9/16,canvas=createCanvas(w,h),c=canvas.getContext('2d')
use(c);c.scale(w/W,h/H)
if(mode==='proof'){
 let tiles=first?first.split(',').map(Number):cuts.slice(0,-1).map((s,i)=>(s+cuts[i+1])*.5)
 let sheet=createCanvas(320*5,180*Math.ceil(tiles.length/5)),o=sheet.getContext('2d')
 for(let [i,t] of tiles.entries()){
  picture(t);let x=i%5*320,y=Math.floor(i/5)*180;o.drawImage(canvas,x,y,320,180)
  o.fillStyle='#040519';o.fillRect(x,y,51,19);o.fillStyle='#ffffff';o.font='bold 14px "Noto Sans"';o.fillText(t.toFixed(1),x+5,y+15)
 }
 fs.writeFileSync('build/'+(last||'proof')+'.jpg',sheet.toBuffer('image/jpeg',89))
}else if(mode==='frame'){
 for(let t of first.split(',')){picture(+t);fs.writeFileSync('build/f'+t+'.jpg',canvas.toBuffer('image/jpeg',96))}
}else {
 for(let n=+first;n<+last;n++){
   picture(n/12)
   if(!process.stdout.write(canvas.toBuffer('image/jpeg',96)))await once(process.stdout,'drain')
 }
}
