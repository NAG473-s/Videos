// Coordinates in metres along the quay (x) and across it (z). Ten ticks a second.
export function simulate(plan, seed=7, save=false){
 let state=seed
 const roll=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 const people=Array.from({length:100},(_,id)=>({
   id,x:10-Math.floor(id/10)*1.5,z:(id%10-4.5)*2.6,
   gate:((id%10<3)?-12:id%10<7?0:12),
   v:id===99?2.16:2.33+.94*roll(),state:0,tag:null,board:null,wait:null
 }))
 if(plan===1 || plan===4)people[99].x+=8*people[99].v
 if(plan===2){
   const a=people[99],b=people[44]
   for(const k of ['x','z','gate'])[a[k],b[k]]=[b[k],a[k]]
 }
 const horde=Array.from({length:120},(_,id)=>({id:id+100,x:-18-roll()*24,z:roll()*36-18,v:2.39+roll()*.76}))
 const history=[],next={'-12':0,'0':0,'12':0}
 const alarm=Infinity
 let safe=0,out=0
 for(let k=0;k<=600;k++){
   let t=k/10, lure=t>=alarm&&t<alarm+12
   if(save)history.push({safe,out,t,lure,actors:[...people,...horde].map(({id,x,z,state,gate,wait})=>({id,x,z,state,gate,wait}))})
   if(k===600||(!save&&safe+out===100))break
   let active=people.filter(p=>!p.state)
   for(let p of active){
     if(p.wait===null){
       let dx=86-p.x,dz=p.gate-p.z,dist=Math.hypot(dx,dz)
       if(dist<p.v/10){p.x=86;p.z=p.gate;p.wait=k}
       else {p.x+=dx*p.v/10/dist;p.z+=dz*p.v/10/dist}
     }
   }
   for(let g of [-12,0,12]){
     if(k<next[g])continue
     let p=active.filter(p=>p.gate===g&&p.wait!==null).sort((a,b)=>a.wait-b.wait)[0]
     if(p){p.state=1;p.board=(k+1)/10;safe++;next[g]=k+(plan>=3?1:5)}
   }
   for(let b of horde){
     let target=null,best=Infinity
     if(lure)target={x:22,z:-18}
     else for(let p of active){
       if(p.state)continue
       const dd=(p.x-b.x)**2+(p.z-b.z)**2
       if(dd<best){best=dd;target=p}
     }
     if(!target)continue
     let dx=target.x-b.x,dz=target.z-b.z,d=Math.hypot(dx,dz)||.01
     let m=Math.min(b.v/10/d,1);b.x+=m*dx;b.z+=m*dz
     if(!lure&&d<1.1){target.tag=(k+1)/10;target.state=2;out++}
   }
 }
 return {seed,plan,safe,out,people,horde,history,alarm}
}
