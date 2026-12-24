import {simulate} from './sim.js'
import {serialize} from 'node:v8'
import fs from 'node:fs'
fs.mkdirSync('build',{recursive:true})
for(let p=0;p<5;p++){
 const {history}=simulate(p,7,true)
 fs.writeFileSync('build/run'+p,serialize(history.slice(0,456)))
 if(p===4)console.log(history.filter(f=>f.t>=41.5&&f.t<=44&&f.t*10%2===0).map(f=>[f.t,f.safe]))
}
