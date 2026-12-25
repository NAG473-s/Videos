// Two bridge choices and an optional raft. Time in tenths of a second.
// The escape route is safe once a runner reaches high ground.
export function simulateIsland(plan,seed=19,save=false){
 let state=seed
 const roll=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 const people=Array.from({length:100},(_,id)=>({
    id,delay:Math.floor(id/10)*5, v:id===99?1.69:1.75+1.54*roll(),
    road:0, state:0,time:null,start:null,arrive:null
 }))
 let slow=people.slice().sort((a,b)=>a.v-b.v)
 for(let [i,a] of slow.entries()){
  if(plan===1)a.road=a.id%2
  if(plan>=2)a.road=i<40?0:1
  if(plan===3&&a.id<12)a.road=2
  if(plan===4&&i<12)a.road=2
 }
 let free=[0,0],history=[],safe=0,out=0
 for(let k=0;k<=600;k++){
   let active=people.filter(a=>!a.state)
   for(let p of active){
    let threshold=p.road===0?38:32
    if(p.road===2){
     if(k===140)p.start=k
     if(k===390){p.state=1;p.time=k/10;safe++}
    }else if(p.start===null && k>=p.delay+Math.ceil(threshold*10/p.v))p.arrive??=k
   }
   for(let g of [0,1]){
    if(k<free[g])continue
    let a=active.filter(p=>p.road===g&&p.start===null&&p.arrive!==null).sort((a,b)=>a.arrive-b.arrive)[0]
    if(a){a.start=k;free[g]=k+(g===0?6:2)}
   }
   for(let p of active){
    if(p.road===2)continue
    let left=p.road===0?32:64,limit=p.road===0?410:475
    if(p.start!==null&&p.start+Math.ceil(left*10/p.v)<=k){p.state=1;p.time=k/10;safe++}
    else if(k>=limit){p.state=2;p.time=k/10;out++}
   }
   if(save)history.push({t:k/10,out,safe,actors:people.map(({id,v,delay,road,start,state,arrive})=>({id,v,delay,road,start,state,arrive}))})
   if(!save&&safe+out===100)break
 }
 return {seed,plan,people,history,safe,out}
}
