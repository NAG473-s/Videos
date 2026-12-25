import {createCanvas,use,c} from './ink.js'
import {island} from './direction.js'
import {cuts} from './direction.js'
import fs from 'node:fs'
import {once} from 'node:events'
const [name,mode,first,last,res='1280']=process.argv.slice(2)
const {picture}=await import(island(name)?'./islandfilm.js':'./film.js')
let vs=!['Blackout','Island'].includes(name)
const w=Number(res),h=w*(vs?16/9:9/16),canvas=createCanvas(w,h)
use(canvas.getContext('2d'));c.scale(w/(vs?720:1280),h/(vs?1280:720))
function paint(t){
 picture(name,t)
 const mat=c.getTransform()
 if(Math.abs(mat.e)+Math.abs(mat.f)>.005||Math.abs(mat.a-w/(vs?720:1280))>.0001||c.globalAlpha<.99)throw Error('Unbalanced layer at '+t)
}
if(mode==='proof'){
 const choices=cuts[name]
 let tiles=first?first.split(',').map(Number):choices.slice(0,-1).map(([s],i)=>(s+choices[i+1][0])*.5)
 let sx=vs?144:192,sy=vs?256:108,cols=vs?5:6
 let sheet=createCanvas(sx*cols,sy*Math.ceil(tiles.length/cols)),o=sheet.getContext('2d')
 for(let [i,t] of tiles.entries()){
  paint(t);let x=i%cols*sx,y=Math.floor(i/cols)*sy;o.drawImage(canvas,x,y,sx,sy)
  o.fillStyle='#061728';o.fillRect(x,y,38,15);o.fillStyle='#fff';o.font='bold 11px "Noto Sans"';o.fillText(t.toFixed(1),x+2,y+12)
 }
 fs.writeFileSync('build/'+(last||name)+'-proof.jpg',sheet.toBuffer('image/jpeg',90))
}else if(mode==='frame'){
 for(let t of first.split(',')){paint(+t);fs.writeFileSync('build/'+name+t+'.jpg',canvas.toBuffer('image/jpeg',96))}
}else {
 for(let n=+first;n<+last;n++){
   paint(n/12)
   if(!process.stdout.write(canvas.toBuffer('image/jpeg',91)))await once(process.stdout,'drain')
 }
}
