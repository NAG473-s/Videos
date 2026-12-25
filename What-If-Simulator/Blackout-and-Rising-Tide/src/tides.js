import fs from 'node:fs'
import {serialize} from 'node:v8'
import {simulateIsland} from './island.js'
const rows=[]
for(let p=0;p<5;p++){
 let q=simulateIsland(p,19,true)
 fs.writeFileSync('build/tide'+p,serialize(q.history.slice(0,481)))
 const runs=Array.from({length:30},(_,i)=>simulateIsland(p,100+i))
 const row={p,safe:q.safe,byGate:[0,1,2].map(g=>q.people.filter(x=>x.road===g&&x.state===1).length),kit:q.people[99].time*(q.people[99].state===1?1:-1),mean:+(runs.reduce((a,b)=>a+b.safe,0)/30).toFixed(2),wins:runs.filter(q=>q.safe===100).length}
 console.log(row,q.history.filter(f=>f.t%4===0&&f.t<=48).map(f=>[f.safe,f.out].join('/')).join(" "))
 rows.push({...row,runs:runs.map(q=>q.safe)})
}
fs.writeFileSync('src/island.json',JSON.stringify(rows,null,2)+'\n')
