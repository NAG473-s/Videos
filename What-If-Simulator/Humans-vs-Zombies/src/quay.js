import fs from 'node:fs'
import {deserialize} from 'node:v8'
import {c,pi,sin,cos,abs,min,max,path,loc,end,oval,line,poly,rect,star,grad,glow,P,stroke,dark,ivory,gold,cyan,fire,step,alpha,label,rand,vec,pt,sizeAt,cameraAt,clamp} from './ink.js'
import {acid,red,blue,yellow,txt,block,paper,runner} from './actors.js'
import {sky,car,ferry} from './harbor.js'
let bank=[]
export function frame(p,s){
 if(!bank[p])bank[p]=deserialize(fs.readFileSync('build/run'+p))
 return bank[p][Math.round(10*min(45,max(0,s)))]
}
const bg='#081a2e',teal='#197582'
function ground(a,b,d,e,col){poly([pt(a,0,b),pt(d,0,b),pt(d,0,e),pt(a,0,e)],col)}
function gate(z,hue,t){
 let [x,y]=pt(86,0,z),s=sizeAt(vec(86,0,z))
 loc(x,y,0,s/100)
 rect(-84,-315,160,301,'#08465975')
 for(let i of [-1,1]){rect(i*79-9,-310,18,310,bg);rect(i*79-4,-310,8,303,hue)}
 rect(-120,-364,240,73,bg);rect(-116,-360,232,6,hue)
 txt(hue===red?'CLOSED':z===0?'B':z<0?'A':'C',0,-328,hue===red?38:56,hue)
 if(hue!==red){glow(0,-340,100,blue,.56);rect(-70,-18-250*((t*2)%1),140,5,ivory)}
 end()
}
export function race(f,kind,p,t,u){
 let x,z,aim=kind==='track'?f.actors[99]:null
 if(kind==='front')x=7+min(f.t*2.99,76),z=-3
 else if(kind==='gate')x=81+u*1.6,z=p?3*cos(t*.62):0
 else if(kind==='pack')x=f.actors[106].x,z=f.actors[106].z
 else if(aim)x=aim.x-1,z=aim.z
 else x=min(62,2.1*f.t-5),z=0
 let big=kind==='track'||kind==='pack',far=kind==='wide',dist=big?10.6:far?58:kind==='gate'?24:17
 let az=kind==='gate'?-.28:.26+.15*sin(t*.4)
 cameraAt(x+dist*az,big?2.45:far?32:kind==='gate'?10:6,z+dist,x,1,z,0,far?38:33)

 let horizon=pt(x-az*12000,0,z-12000)[1]

 if(horizon>0){loc(0,0,0,1,horizon/421);sky(t,90*sin(t*.3));end()}
 rect(0,max(horizon,0),1280,720,grad(0,horizon,0,720,'#96acb4','#5f7994','#2e415b'))
 if(far)rect(0,0,1280,720,'#14546b')
 let back=big?z+dist-5:far?20:z+dist-8
 for(let a=-56;a<89;a+=4){
   let l=max(-20,z-dist*2),r=min(20,back,z+dist-3-max(0,(a+4-x)*az,(a-x)*az))
   if(l<r && abs(a-x)<dist*1.76+6){
   ground(a,l,a+4,r,(a/4)%2===0?'#687184':'#666e80')
   ground(a,l,a+.06,r,'#39495d')
   for(let q of [-18,-6,6,18])if(q<r&&q>l)ground(a,q,a+2.7,q+.16,'#f3c477')
   if(r>19){ground(a,19.5,a+4,20,bg);ground(a,19.5,a+2,20,yellow)}
   }
 }
 if(abs(86-x)<1.55*dist){ground(85,-20,87,min(20,back),teal);for(let q of [-12,0,12])if(q<back)ground(79,q-1.6,87,q+1.6,p||q===0?'#29bccc':'#a44a56')}
 let sprites=[],counts={}
 for(let a of f.actors){
   if(a.state)continue
   let {id,x:xx,z:zz}=a
   if(a.wait!==null){
     let g=a.gate,ix=counts[g]||0;counts[g]=ix+1;xx-=.65*(ix%13);zz+=.75*(Math.floor(ix/13)-1)
   }
   if(id>=100){xx+=.63*cos(id*43);zz+=.65*sin(id*54)}
   let m=sizeAt(vec(xx,0,zz))
   if(m<=1||m>275)continue
   let [px,py]=pt(xx,0,zz)
   if(px<-1.2*m||px>1280+1.2*m||py<-10||py>720+2*m)continue
   sprites.push({m,px,py,id,still:a.wait!==null,dir:id>=100&&f.lure&&xx>22?-1:1})
 }
 for(let z0 of [-12,0,12])if(z0<back&&Math.abs(86-x)<dist*1.6)sprites.push({m:sizeAt(vec(86,0,z0))*.96,g:z0})
 sprites.sort((a,b)=>a.m-b.m)
 for(let {m,px,py,id,still,g,dir} of sprites){
   if(g!==undefined){gate(g,!p&&g?red:cyan,t);continue}
   oval(px-m*.36,py,m*.76,m*.145,'#16163466')
   runner(id,px,py,1.81*m,t,dir,!still)
   if(id===99){
     let v=py-m*2-14+4*sin(5*t)
     poly([[px-11,v-14],[px+11,v-14],[px,v]],yellow,dark,2)
     if(!far)txt('100',px,v-33,24,yellow,'center',0,dark)
   }
 }
 if(horizon>0)rect(0,horizon-42,1280,80,grad(0,horizon-42,0,horizon+38,'#ffb76300','#ffb66766','#ffcd6800'))
}
export function map(f,p,t,u,zoom=1){
 const scale=zoom*(1+.045*u)
 rect(0,0,1280,720,grad(0,0,1280,600,'#06162d','#13667a'))
 for(let i=0;i<42;i++)rect(i*46-100+(t*22)%46,0,1,720,'#92ffff10')
 for(let i=0;i<22;i++)rect(0,i*41,1280,1,'#92ffff10')
 loc(642,365,0,scale)
 loc(-200,0)
 rect(-444,-208,1324,430,'#072132');rect(-444,-216,1324,426,'#345166')
 rect(-444,-209,1324,409,'#162a44')
 for(let i=-42;i<86;i+=4)for(let y of [-180,-60,60,180])rect(i*10,y,22,2,'#90eee841')
 for(let z of [-12,0,12]){
   let open=p||!z
   let color=open?blue:red
   rect(858,z*10-32,72,64,'#092335');rect(854,z*10-32,9,64,color)
   txt(z<0?'A':z>0?'C':'B',890,z*10,26,color)
   if(open){stroke('M-28 '+z*10+'H819',blue+'4a',2)
     for(let i=0;i<6;i++)stroke('M'+(i*129+t*54%129)+' '+(z*10-8)+'l12 8 -12 8',blue+'77',3)}
 }
 for(let a of f.actors){
   if(a.state||a.id===99)continue
   let x=a.x*10,y=a.z*10
   if(a.wait!==null){x-=rand(a.id)*70;y+=rand(a.id+41)*46-23}
   if(a.id>=100){x+=rand(a.id)*14-7;y+=rand(a.id+201)*14-7}
   let col=a.id>=100?acid:blue
   oval(x,y,5,5,col,bg,1)
 }
 let kit=f.actors[99],kx=kit.x*10,kz=kit.z*10
 if(!kit.state){oval(kx,kz,9,9,yellow,bg,1);oval(kx,kz,15+2*sin(4*t),15+2*sin(4*t),null,yellow,2);txt('100',kx,kz+31,19,yellow,'center',0,bg)}
 if(kit.state===2)line([[kx-9,kz-9],[kx+9,kz+9],[kx,kz],[kx-9,kz+9],[kx+9,kz-9]],red,5)
 loc(220,-178,0,.19);car(t,f.lure);end()
 if(f.lure)for(let i=0;i<3;i++){let r=15+(t*71+70*i)%210;oval(220,-180,r,r,null,'#ff8366bb',3)}
 end();end()
}
