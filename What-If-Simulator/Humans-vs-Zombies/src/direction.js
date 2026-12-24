import {mix,clamp} from './ink.js'
import fs from 'node:fs'
// Each cue selects a camera and a section of the fixed simulation clock.
// Replays deliberately revisit the moments before a tag.
let lists={
 Ferry:[
 "ship K C K Z rewind title wide map front K C Z pack car alarm track C",
 "front wide map track C tag pack gate scan scan gate map C result ship result map C",
 "lanes wide front scan bet C track Z tag gate map gate C result scan map K C",
 "Z map front pack track C alarm map gate swarm C wide gate scan C tag ship K",
 "C alarm track map swarm front gate C result timer tag C wide track Z C map front wide gate C victory",
 "pack grid map K means means grid grid delta delta K C Z choice"
 ],
 Gate:["Z map C gate pack result"],
 Split:["wide bet C map result K"],
 Signal:["C swarm tag track C victory"]
}
const times={
 Ferry:[
 [2,44,44,44,13,16,44,0,1,1,4,0,0,0,0,0,0,0,0],
 [0,4,8,12,15,16.3,19,21.6,23.7,25,28,32,35.8,36,39,41,43,0,0],
 [0,1,3,6,9,0,0,10,16.3,22,28,32,35,36,40,22,26,0,0],
 [0,0,4,10,14,16,18,20,23,26,30,34,40,42.4,44,16.3,44,12,0],
 [0,5,10,14,16,22,36,41.5,44,0,16.3,0,0,5,10,15,20,25,30,36,41.5,44,45],
 [4,6,0,8,18,21,30,33,40,42,44,44,15,45,45]
 ],Gate:[[0,0,0,23,30,36,45]],Split:[[0,5,0,19,36,12,15]],Signal:[[44,21,16.3,10,15,44,45]]
}
export const scripts={},cuts={}
for(const [name,parts] of Object.entries(lists)){
 const lines=fs.readFileSync('src/'+(name==='Ferry'?'script':name)+'.txt','utf8').trim().split('\n').map(l=>l.split('|'))
 scripts[name]=lines;let base=0,all=[]
 for(let j=0;j<parts.length;j++){
  const kinds=parts[j].split(' '),seq=times[name][j]
  if(kinds.length+1!==seq.length)throw Error('timeline '+j)
  for(let i=0;i<kinds.length;i++){
    let k=kinds[i],s=base*5,p=name==='Ferry'?(s<30?2:s<175?0:s<265?1:s<360?2:s<405?3:s<415?2:4):name==='Gate'?0:name==='Split'?1:s<15?2:4
    if((k==='C')!==(lines[base][1]==='C'))throw Error('line mismatch '+s)
    let a=seq[i],b=seq[i+1];if(b<a&&k!=='rewind')b=a
    all.push([s,k,p,a,b]);base++
  }
 }
 if(lines.length!==base)throw Error(name)
 all.push([base*5,'end']);cuts[name]=all
}
export function shot(name,t){
 const [start,k,p,a,b]=cuts[name][Math.floor(t/5)]
 let u=(t-start)/5
 return {start,k,p,u,s:mix(a,b,u),line:scripts[name][start/5][2],vs:name!=='Ferry'}
}
