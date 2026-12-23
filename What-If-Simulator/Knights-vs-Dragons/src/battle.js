// Fixed-tick crossing trial. x runs from the foot of the pass to the bell.
// All times in seconds, distances in metres. Only formation and firing orders vary.
import {sin,cos,step,rand,pi,mix,clamp} from './ink.js'
export const GOAL=150,END=65,dt=.25,RADIUS=5,LIFE=16
export function fly(j,t){
 const wave=t*.49+j*1.41, approach=step(t,0,9), arc=.303*t+j*1.42
 return [132*(1-approach)+(25+1.86*t+21*cos(arc))*approach+11*sin(.59*t+j*2),
  13+6*sin(wave)+2.4*cos(2*arc),
  (j-4.5)*7.5+17*sin(arc)+4*cos(2*wave)]
}
export function soldier(i,trial){
 const row=Math.floor(i/40),col=i%40, wing=Math.floor(col/8)-2
 return {i,x:34-row*1.32+rand(150+i)*.3,z:(trial===1?(col-19.5)*.98:wing*18+(col%8-3.5)*1.12)+rand(i)*.27,
  speed:2.17+.28*rand(i+1122),out:Infinity,archer:i%5===4,wing}
}
export const pos=(k,t)=>[k.x+t*k.speed,k.z+Math.sin(k.i*21.29+t*1.64)*.34]
const distance=(x,z,a,b)=>(a-x)**2+(b-z)**2
export function solve(trial,seed=0){
 const noise=i=>rand(i+seed*1793)
 let knights=Array.from({length:1000},(_,i)=>soldier(i,trial))
 const sky=Array.from({length:10},(_,i)=>({i,hp:LIFE,out:Infinity,hits:[]}))
 const attacks=[],arrows=[],events=[]
 let end=END,winner='dragons',runner=null
 for(let f=0;f<=END/dt;f++){
  const t=f*dt
  for(const a of events[f]||[]){
   if(a.dragon!==undefined){
    const d=sky[a.dragon]
    if(d.hp&&distance(a.tx,a.tz,...[a.actual[0],a.actual[2]])+(a.ty-a.actual[1])**2<3.2**2){
     d.hits.push(t);d.hp--;a.hit=true;if(!d.hp)d.out=t
    }
   }else{
    for(let k of knights)if(k.out>t&&distance(...pos(k,t),a.x,a.z)<RADIUS**2){
      k.out=t;a.loss++
    }
   }
  }
  let alive=knights.filter(k=>k.out>t)
  if(!alive.length){end=t;break}
  runner=alive.find(k=>pos(k,t)[0]>=GOAL)
  if(runner){winner='knights';end=t;break}
  // A dragon picks a visible target in the nearest rank, leads for one second,
  // then commits to a fixed point. Shots already airborne survive the shooter.
  for(let d of sky){
    let j=d.i
    if(d.hp===0||f<32||(f-32-j*2)%24!==0||f<32+j*2)continue
    let [x,y,z]=fly(j,t),best=Infinity,chosen
    for(let k of alive){
     let [kx,kz]=pos(k,t)
     let cost=distance(x,z,kx,kz)+noise(k.i+j*173+f*97)*270
     if(cost<best){best=cost;chosen=k}
    }
    let [tx,tz]=pos(chosen,t+1)
    let a={j,t,at:t+1.5,from:[x,y,z],x:tx,z:tz,loss:0}
    attacks.push(a);(events[f+6]??=[]).push(a)
  }
  if(f>=30&&f%24===6){
   let active=sky.filter(d=>d.hp>0)
   for(let k of alive)if(k.archer){
    let [x,z]=pos(k,t),best=Infinity,j=-1
    for(let d of active){
     let [dx,dy,dz]=fly(d.i,t),r=distance(dx,dz,x,z)+dy*dy
     if(r>42**2)continue
     // Nearest by default. In trial 3, prioritise a common dragon in each half.
     let cost=trial===3?Math.abs(d.i-(z<0?2:7))*2000+r:r
     if(cost<best){j=d.i;best=cost}
    }
    if(j===-1)continue
    const here=fly(j,t),past=fly(j,t-.25)
    const eta=Math.max(2,Math.round(Math.hypot(here[0]-x,here[1],here[2]-z)/30*4))
    const [tx,ty,tz]=here.map((v,axis)=>v+(v-past[axis])*eta+(noise(k.i*17+axis*199+f*1069)-.5)*8)
    let a={dragon:j,k:k.i,t,at:t+eta/4,from:[x,1.55,z],tx,ty,tz,actual:fly(j,t+eta/4),hit:false}
    arrows.push(a);(events[f+eta]??=[]).push(a)
   }
  }
 }
 const count=t=>[knights.reduce((n,k)=>n+(k.out>t),0),sky.filter(d=>d.out>t).length]
 return {trial,knights,sky,attacks,arrows,count,winner,end,runner}
}
export const rounds=[1,2,3].map(trial=>solve(trial))
export function report(){
 return rounds.map(b=>({trial:b.trial,end:b.end,winner:b.winner,runner:b.runner?.i??null,
 survivors:b.count(b.end),salvos:b.attacks.length,bolts:b.arrows.length,hits:b.arrows.filter(a=>a.hit).length,
 dragons:b.sky.map(d=>({id:d.i+1,remaining:d.hp,fell:d.out})),
 losses:b.attacks.filter(a=>a.loss).map(a=>[a.at,a.j+1,a.loss]),
 series:Array.from({length:Math.floor(b.end)+1},(_,t)=>[t,...b.count(t)])}))
}
