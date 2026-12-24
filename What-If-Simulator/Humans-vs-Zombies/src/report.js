import {simulate} from './sim.js'
import fs from 'node:fs'
const trials=[]
for(let p=0;p<5;p++){
 let q=simulate(p,7),r=q.people[99],times=k=>q.people.map(x=>x[k]).filter(Boolean).sort((a,b)=>a-b)
 const runs=Array.from({length:30},(_,i)=>simulate(p,100+i).safe)
 const test={p,safe:q.safe,first:times('board')[0],last:times('board').at(-1),firstTag:times('tag')[0],lastTag:times('tag').at(-1),yellow:r.board||-r.tag,byGate:[-12,0,12].map(g=>q.people.filter(x=>x.gate===g&&x.board).length),min:Math.min(...runs),max:Math.max(...runs),mean:+(runs.reduce((a,b)=>a+b)/30).toFixed(1),runs}
 trials.push(test);console.log(JSON.stringify(test))
}
fs.writeFileSync('src/results.json',JSON.stringify(trials,null,2)+'\n')
