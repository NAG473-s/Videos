import {c,createCanvas,use,loc,end,rect,grad,glow,star,line,gold,ivory,label} from './ink.js'
import {spirit} from './wind.js'
import {sky,dust} from './pass.js'
import {guard} from './guard.js'
import {picture,vertical} from './film.js'
import {shot} from './direction.js'
import fs from 'node:fs'

let cv=createCanvas(1920,1080)
use(cv.getContext('2d'));c.scale(1.5,1.5)
sky(13,0,36)
glow(346,182,467,'#6be4bf',.22)
loc(404,257,-.09,1.63);spirit(13,0,.18);end()
loc(878,825,0,1.99);guard(2,{swing:.31,wind:.78});end()
dust(20,true,66)
rect(0,342,1280,380,grad(0,342,0,720,'#09162a00','#071224a9','#091522fc'))
const title=(s,x,y,px,col)=>{
  c.save();c.font='bold '+px+'px "Noto Serif Display"';c.textAlign='center';c.textBaseline='middle'
  c.lineWidth=px*.117;c.strokeStyle='#071426';c.strokeText(s,x,y)
  c.fillStyle='#06162a';c.fillText(s,x,y+7);c.fillStyle=col;c.fillText(s,x,y);c.restore()
}
title('1,000 KNIGHTS',437,515,95,ivory)
title('10 DRAGONS',517,628,107,gold)
loc(104,618,-.105)
rect(-46,-33,92,66,'#b73528');label('VS',0,-2,49,ivory,'Noto Serif Display')
end()
fs.writeFileSync('film/Crossing.jpg',cv.toBuffer('image/jpeg',96))
for(let [n,time] of [['Blast',1.6],['Bet',1.92],['Aim',1.14]]){
 cv=createCanvas(1080,1920)
 use(cv.getContext('2d'));c.scale(1.5,1.5)
 picture(n,time)
 vertical(shot(n,time),true)
 fs.writeFileSync('film/'+n+'.jpg',cv.toBuffer('image/jpeg',95))
}
