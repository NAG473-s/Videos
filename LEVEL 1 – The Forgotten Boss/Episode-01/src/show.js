import {c,createCanvas,use,cameraAt,loc,end,rect,star,grad,glow,ink,cream,gold,label,line} from './ink.js'
import {actor} from './rig.js'
import {stage,flecks} from './world.js'
import fs from 'node:fs'
fs.mkdirSync('../YouTube-Show',{recursive:true})
for(const picture of ['Banner','Background']){
 const cv=createCanvas(1920,1080)
 use(cv.getContext('2d'));c.scale(1.5,1.5)
 if(picture==='Background'){
  cameraAt(1.89,1.87,6.8,0,1.77,0,.026,37)
  stage(73)
  glow(832,275,403,'#f63751',.71)
  actor('W',87.5,{x:2.32,dir:-1,swing:2.31,tilt:.06})
  glow(421,391,321,'#1ad2de',.72)
  actor('R',208,{x:-.36,z:1.48,dir:1,tilt:-.06,swing:1.81,lift:.11,angry:.6})
  rect(0,0,1280,720,grad(0,0,880,0,'#080622d1','#09062648','#0c062400'))
  flecks(84,true)
 }else{
  cameraAt(0,1.87,6,0,1.87,0,-.036,24)
  stage(95)
  rect(0,0,1280,720,'#0e0a2677')
  glow(659,190,420,'#ed1d42',.97)
  actor('W',87.5,{x:.06,y:-.88,z:-.87,dir:-1,swing:2.62,tilt:.16})
  rect(0,0,1280,720,grad(0,0,0,640,'#12143000','#12143059','#09092aee'))
  glow(978,294,379,'#15c2dc',.83)
  actor('V',162.75,{x:.99,y:-.26,z:1.13,dir:-1,tilt:.07,angry:.76,wind:.56,swing:1.96,lift:.1,reach:.27})
  glow(306,355,452,'#ff4534',.66)
  actor('R',208,{x:-.87,y:.14,z:1.78,dir:1,tilt:.09,lean:.05,swing:1.83,lift:.09,angry:.8})
  flecks(84,true)
  rect(0,300,1280,420,grad(0,300,0,720,'#09082200','#0a071e82','#040619e6'))
  loc(640,519,0,1.17)
  label('LEVEL',-47,-24,145,grad(0,-100,0,35,'#ffffe5','#ffdf99','#e58950'),'Noto Serif Display','center',-7,ink)
  label('1',212,-21,216,grad(0,-125,0,70,'#fff5b4','#ff762b','#d9204b'),'Noto Serif Display','center',0,ink)
  rect(-325,50,656,57,'#0c0b21f7');line([[-325,50],[331,50]],gold,2.4)
  label('THE FORGOTTEN BOSS',4,78,32,cream,'Noto Sans','center',7)
  star(-304,78,13,gold);star(310,78,13,gold);end()
 }
 fs.writeFileSync('../YouTube-Show/'+picture+'.jpg',cv.toBuffer('image/jpeg',96))
}
