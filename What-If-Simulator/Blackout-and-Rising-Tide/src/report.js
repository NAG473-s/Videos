import fs from 'node:fs'
import {simulate} from './chase.js'
import {serialize} from 'node:v8'
const rows=[]
for(let p=0;p<5;p++){
 let q=simulate(p,7,true)
 fs.writeFileSync('build/run'+p,serialize(q.history.slice(0,456)))
 let kit=q.people[99],byGate=[-12,0,12].map(g=>q.people.filter(x=>x.gate===g&&x.board).length)
 let stats={p,safe:q.safe,kit:kit.board||-kit.tag,byGate,first:q.people.map(x=>x.tag).filter(Boolean).sort((a,b)=>a-b)[0],last:Math.max(...q.people.map(x=>x.board))}
 console.log(stats,q.history.filter(f=>f.t%4===0&&f.t<=44).map(f=>[f.safe,f.out].join('/')).join(" "))
 rows.push(stats)
}
for(let row of rows){
 const runs=Array.from({length:30},(_,i)=>simulate(row.p,100+i))
 Object.assign(row,{runs:runs.map(q=>q.safe),kitWins:runs.filter(q=>q.people[99].board).length,mean:+(runs.reduce((a,b)=>a+b.safe,0)/30).toFixed(2)})
 console.log(row.p,row.mean,row.kitWins)
}
fs.writeFileSync('src/blackout.json',JSON.stringify(rows,null,2)+'\n')
