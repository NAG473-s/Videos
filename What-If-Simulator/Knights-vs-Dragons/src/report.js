import {solve,report,rounds} from './battle.js'
import fs from 'node:fs'
let raw=report()
for(let b of rounds){
 console.log(b.trial,b.attacks.filter(a=>a.at<=b.end).slice(0,6).map(a=>[a.at,a.loss]),b.attacks.filter(a=>a.at<=b.end).slice(-5).map(a=>[a.at,a.loss]))
 const alive=b.knights.filter(k=>k.out===Infinity)
 console.log('Survivors per lane',Array.from({length:5},(_,i)=>alive.filter(k=>k.wing===i-2).length))
 console.log('last',b.knights.filter(k=>k.out>=b.end).slice(0,2))
}
for(let trial=1;trial<=3;trial++){
 let samples=[]
 for(let seed=1;seed<=30;seed++){
  const b=solve(trial,seed)
  samples.push({seed,crossed:b.winner==='knights',left:b.count(b.end)[0]})
 }
 let wins=samples.filter(s=>s.crossed).length,mean=samples.reduce((n,s)=>n+s.left,0)/samples.length
 console.log({trial,wins,mean})
 Object.assign(raw[trial-1],{wins,mean,samples})
}
fs.writeFileSync('results.json',JSON.stringify(raw,null,1)+'\n')
