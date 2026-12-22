import {c,createCanvas,use,cameraAt,loc,end,rect,star,grad,glow,ivory,cyan,gold,dark,label,dust,vignette} from './ink.js'
import {horizon,pier} from './coast.js'
import {player} from './actors.js'
import {wyrm} from './wyrm.js'
import {logo} from './mark.js'
import fs from 'node:fs'
fs.mkdirSync('../YouTube-Show',{recursive:true})
for(const picture of ['Banner','Background','Thumbnail']){
 const cv=createCanvas(1920,1080)
 use(cv.getContext('2d'));c.scale(1.5,1.5)
 const bg=picture==='Background',thumb=picture==='Thumbnail'
 cameraAt(0,1.95,6,0,1.95,0,-.035,bg?39:22)
 horizon(96.8,bg?1:3)
 if(bg){
  pier(94,1)
  rect(0,0,1280,720,grad(0,0,940,0,'#0d0923da','#0d0a2444','#130b2500'))
  glow(879,287,493,'#f74127',.62)
  player(93,'K',{x:1.55,dir:-1,ember:.94,spread:1,flap:.22,tilt:-.14,wind:2})
 }else{
  rect(0,0,1280,720,grad(0,0,0,620,'#100c2ed5','#150d2d44','#100e27ee'))
  glow(690,108,352,'#08d6ff',.9)
  loc(thumb?940:741,thumb?207:171,.08,thumb?2.16:1.81)
  wyrm(254.1);end()
  rect(0,214,1280,506,grad(0,214,0,647,'#19053200','#15082499','#190934dd'))
  if(!thumb){
   glow(999,332,373,'#17d4fb',.78)
   player(94.4,'M',{x:.85,y:.048,dir:-1,z:1.88,worry:.42,wind:1.35,tilt:-.12})
  }
  glow(347,337,436,'#ff3e1a',.91)
  player(352.02,'K',{x:thumb?-.66:-.78,y:thumb?-.03:-.16,dir:1,z:thumb?2.99:2.1,tilt:.1,anger:1,ember:1,lift:.13})
 }
 dust(16,true,102);vignette(.8)
 if(!bg){
  rect(0,368,1280,352,grad(0,368,0,710,'#0f041b00','#090418ba','#0d061cee'))
  logo(640,thumb?551:535,thumb?.98:1.04)
  if(thumb)label('01   /   THE SECOND HEART',640,669,23,gold,'Noto Sans','center',6)
 }
 fs.writeFileSync((thumb?'film/':'../YouTube-Show/')+picture+'.jpg',cv.toBuffer('image/jpeg',96))
}
