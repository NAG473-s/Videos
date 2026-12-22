import {T,c,W,H,createCanvas,use,pi,cos,sin,abs,mix,step,rand,max,min,vec,pt,project,camera,scene,sizeAt,plane,grad,rect,glow,poly,oval,path,line,star,loc,end,ink,gold,mint} from './ink.js'

// Painted cyclorama. The gate, loose flags, chains and pavement are in world space.
let backdrops=[]
function paintSky(warm){
 const sky=createCanvas(2400,1220),old=c;use(sky.getContext('2d'))
 const cols=warm?['#442648','#a04763','#ff9860','#ffe2a3','#fe9164']:['#070e2e','#172052','#345ba1','#47b7c8','#f1bb9c']
 rect(0,0,2400,1220,grad(0,30,0,1090,...cols))
 for(let i=0;i<1300;i++){
   let x=2400*rand(i),y=rand(i+27)*840,r=rand(i+55)
   oval(x,y,r*1.35,r*1.35,'#d9faff99')
   if(r>.955){star(x,y,7*r,'#fff6d8');glow(x,y,18,'#70ebff',.4)}
 }
 for(let i=0;i<9;i++){
   let x=rand(i)*2450,y=rand(i+77)*600
   line([[x,y],[x+280,y-120]],grad(x,y,x+280,y-120,'#ffffffaa','#ffffff00'),1.4)
 }
 let x=1480,y=440
 glow(x,y,480,warm?'#ffcd85':'#40eeff',.83)
 for(let r of [163,170,212,214,287,389,391])oval(x,y,r,r,null,'#defaff55',r==212?3:1)
 for(let i=0;i<120;i++){let a=i*pi/60;loc(x,y,a);rect(-.8,215,1.6,i%5?5:15,'#edffff80');if(i%10==0)star(0,241,9,'#eeffff');end()}
 oval(x,y,147,147,grad(x,y-145,x,y+146,'#fffdea',warm?'#fff095':'#aaffff'))
 for(let i=0;i<210;i++){
   let a=i*13,r=rand(i)*132;oval(x+r*cos(a),y+r*sin(a),3+13*rand(i+5),rand(i)*6,'#468eb112')
 }
 for(let k=0;k<11;k++){
   let x=rand(k+12)*2500-240,y=480+360*rand(k+9)
   for(let i=0;i<36;i++){let l=rand(k*23+i),v=rand(i*3+k*13)
     oval(x+l*420,y-l*53-v*20,50+rand(i)*115,2+9*v,warm?'#fff1c223':'#deffff1e',null,1,-.12)}
 }
 for(let row=0;row<3;row++){
  let col=warm?['#c46e68','#754066','#392746'][row]:['#34619a','#203d77','#172b5a'][row]
  for(let i=-1;i<52;i++){
   let x=i*51+27*rand(i+54*row),y=830+row*116-rand(i+12*row)*175,w=30+rand(i+20)*100
   poly([[x-w*1.7,1220],[x-w*.25,y+65],[x,y],[x+w*.15,y+8],[x+w*2,1210]],col)
   if(i%4==0){
    let h=40+rand(i+row+17)*170
    for(let a=-2;a<=2;a++){let X=x+19*a,Y=y-h*(a==0?1:rand(a+i)*.76)
      rect(X-10,Y,20,y+65-Y,col);poly([[X-13,Y+1],[X,Y-90/(abs(a)+1)],[X+13,Y+1]],col)
      for(let j=0;j<4;j++)rect(X-3,Y+6+j*14,2,6,'#fadb8d95')
    }
   }
  }
  rect(0,745+row*110,2400,340,grad(0,745+row*110,0,1060+row*80,'#8bd6ff00',warm?'#ffd090':'#51bacf'))
 }
 use(old);return sky
}
function sky(t,warm){
 let layer=backdrops[+warm]??=paintSky(warm)
 let a=camera.rotation,dir=vec(0,0,-1).applyQuaternion(camera.quaternion)
 loc(640,360,a.z);let sx=-1200-dir.x*480-12*camera.position.x+sin(t*.07)*25
 let sy=-600+dir.y*490+camera.position.y*5
 c.drawImage(layer,max(-1670,min(-710,sx)),max(-818,min(-400,sy)))
 end()
}
const tower=new T.BoxGeometry(1,1,1).toNonIndexed(),pos=tower.getAttribute('position')
function block(x,y,z,w,h,d,turn,top,face,edge='#080f2b'){
 const m=new T.Matrix4().compose(vec(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,0,turn)),vec(w,h,d))
 for(let n=0;n<6;n++){
  let P=[0,1,4,2].map(j=>vec().fromBufferAttribute(pos,n*6+j).applyMatrix4(m))
  let normal=P[1].clone().sub(P[0]).cross(P[3].clone().sub(P[0]))
  if(normal.dot(camera.position.clone().sub(P[0]))<0)continue
  poly(P.map(project),n===2?top:n===4?face:edge,'#0e1630',1.25)
 }
}
function chain(a,b,sag,t){
 let prev
 for(let j=0;j<=32;j++){
  const p=a.clone().lerp(b,j/32);p.y-=sin(j*pi/32)*sag
  const screen=project(p)
  if(j){let w=sizeAt(p);line([prev,screen],'#192340',w*.036);line([prev,screen],'#767496',w*.009)}
  prev=screen
 }
}
function spire(x,z,h,t,flag=false){
 let p=vec(x,0,z)
 if(sizeAt(p)<0||abs(project(p)[0]-640)>1200)return
 plane(p,0,h/5)
 path('M-54 340L-38 2 -24 -20 -21 -400 -30 -420 -22 -445 -14 -444 0 -500 15 -444 22 -445 30 -420 21 -400 26 -20 40 2 55 360Z','#151936','#0f1030',3)
 path('M0 -497L14 -444 22 -445 30 -420 21 -400 26 -20 40 2 52 360 6 300Z','#343765')
 path('M22 -445L30 -420 21 -400 26 -20 18 -54 14 -406Z','#6494b6')
 path('M-31 -426L0 -415 31 -426 26 -416 0 -404 -28 -416Z','#c39665')
 path('M0 -398L8 -352 0 -221 -7 -352Z','#498ba5')
 star(0,-347,11,mint);glow(0,-347,40,'#13efff',.55)
 for(let j=0;j<6;j++){rect(-23,-118+j*12,46,3,'#816572')}
 if(flag){
   let a=sin(t*3+x)*13
   poly([[-4,-400],[-3,-330],[-83,-326+a],[-196,-254+a],[-147,-316+a],[-246,-296+a],[-102,-403+a]],'#922452',ink,2)
   line([[-8,-391],[-103,-395+a],[-178,-345+a]],'#eb956d',3)
   star(-67,-364+a,24,'#edb372',.36)
 }
 end()
}
function gate(x,t){
 plane(vec(x,0,-1.7))
 let k=step(t,133,260)
 path('M-236 80V-380L-193 -328Q-124 -475 0 -552Q129 -480 193 -328L236 -380V80H140V-211Q137 -340 0 -424Q-140 -332 -140 -211V80Z','#171631','#6070a3',6)
 path('M-170 30V-220 Q-170 -354 0 -465 Q170 -354 170 -220 V30',null,'#ad845e',9)
 star(0,-485,39,gold);glow(0,-480,100,'#ffa451',.5)
 c.globalAlpha*=.68;rect(-140,-215,280,228,grad(0,-215,0,0,'#2bf9ff00','#36fff3'))
 for(let j=0;j<10;j++)rect(-139+28*j,-240+abs(j-5)*10,6,(245-abs(j-5)*10)*k,'#235976')
 end()
}
export function stage(t,warm=false){
 sky(t,warm)
 for(let j=-5;j<=5;j++){
   let x=j*5
   spire(x,-5,4+rand(j+6)*3,t,j%2==0)
   if(j<5)chain(vec(x,3,-5),vec(x+5,3,-5),.85,t)
 }
 gate(-6.9,t);gate(7.55,t)
 for(let j=-4;j<=4;j++){if(j==0||j==-1)continue;spire(3.2*j+1.6,-2.5,2.1,t)}
 for(let i of Array.from({length:13},(_,k)=>k-6).sort((a,b)=>abs(2*b-camera.position.x)-abs(2*a-camera.position.x))){
   let x=2*i,y=0,a=0
   if(i===1&&!warm){y=-min(20,7*max(0,t-256.2)**2);a=-step(t,256.2,257.9)*1.1}
   if(y<=-19)continue
   let top=i===1?'#686285':i%2?'#47517a':'#505e87'
   block(x,y-.33,0,1.99,.65,4.4,a,top,'#222440')
   if(y<-.03)continue
   const on=(u,v)=>pt(x+u,.004,v)
   for(let z of [-1.97,-1.87,1.87,1.97])line([on(-1,z),on(1,z)],'#d9b487',1.6)
   for(let j=0;j<10;j++){
    const u=rand(j+i*10)*1.8-1,v=rand(i+j*6)*4-2
    line([on(u,v),on(u+.19,v+.04)],'#8795b766',1.7)
   }
   for(let q of [-1,1]){let z=q*1.49
    poly([on(-.26,z),on(0,z-.16),on(.26,z),on(0,z+.16)],'#2e3962','#baa380',1.3)}
   if(i===1||i===-1){
    const crack=[[-.8,-1.95],[-.2,-1.3],[-.4,-.8],[.13,0],[-.17,.29],[.1,1],[.03,1.3],[.59,2.16]].map(v=>on(...v))
    line(crack,'#1b1636',4);line(crack,(t>=250&&i==1)?'#ff9864':'#9689a4',1.35)
   }
   const A=pt(x-1,-.11,2.21),B=pt(x+1,-.11,2.21)
   line([A,B],'#af825c',3)
   line([pt(x-.4,-.16,2.21),pt(x,-.57,2.21),pt(x+.4,-.16,2.21)],'#504568',4)
 }
 for(let z=-2;z<2;z+=.18)line([pt(-4.52,.025,z),pt(-4.52,.025,z+.14)],'#ffffff',4)
}
export function flecks(t,anger){
 for(let j=1;j<=123;j++){
  let x=((rand(j)*1590+t*(8+20*rand(j+3)))%1540)-130,y=800-(rand(j*3)*1000+t*(10+20*rand(5*j)))%940
  let r=(.5+.5*abs(sin(t+j)))*rand(j+1)*3.2
  if(j%7==0)glow(x,y,9*r,anger?'#ff3e59':'#ffc655',.38)
  oval(x,y,r*.54,r*1.35,j%4==1?mint:anger?'#ff9065':gold,null,0,.7)
 }
 let g=c.createRadialGradient(640,340,185,640,340,765);g.addColorStop(0,'#10092100');g.addColorStop(1,'#0907209a');rect(0,0,W,H,g)
}
