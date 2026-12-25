import fs from 'node:fs'
export const cuts={},scripts={},lips={}
export function plan(title,name,parts){
  let lines=fs.readFileSync('src/'+name+'.txt','utf8').trim().split('\n').map(l=>l.split('|'))
  scripts[name]=lines;let all=[]
  for(let [p,shots] of parts){
   for(let v of shots.split(' ')){
    let [_,k,s,e]=v.match(/^([A-Za-z]+)([0-9.]*)-?([0-9.]*)$/)
    let i=all.length,a=Number(s),b=e?+e:a
    if(!lines[i]||((lines[i][1]==='C')!==(k==='C')))throw Error(name+' '+i*5+' '+v)
    all.push([i*5,k,p,a,b])
   }
  }
  if(all.length!==lines.length)throw Error('Missing scenes '+name)
  all.push([all.length*5,'end']);cuts[name]=all
  if(!lips[title])lips[title]=JSON.parse(fs.readFileSync('src/'+title+'-lips.json'))
}
export const island=n=>['Island','Wave','Bridge','Raft'].includes(n)
export function scene(n,t){
 let [start,k,p,a,b]=cuts[n][Math.floor(t/5)],u=(t-start)/5,title=island(n)?'Island':'Blackout'
 return {start,k,p,u,s:a+(b-a)*u,line:scripts[n][start/5][2],vs:n!==title,voice:lips[title][n][Math.floor(t*12)]||0}
}
export function night(){
plan('Blackout','Blackout',[
 [1,'C gate33.4-34.4 scan34-34.6 band'],
 [0,'car Z C title choice K pack0-5 map0-3 scan K track0-6 C wide0-2 Z'],
 [0,'C front0-5 track5-9 map9-12 pack12-14 track14-15.8 C tag16.3 gate18-23 ship gate23-28 map28-32 C result K clock solo C'],
 [1,'solo front0-6 pack6-10 track15-18 C map21-24 wide24-26 track26-30 gate30-33.4 C scan33.4-34.5 tag34.6 ship result gates scan choice C'],
 [2,'map0-2 K wide2-6 track6-11 map11-16 C track16-20 pack20-24 tag24.9 wide25-31 gate31-35 result choice'],
 [1,'scan33.4-34 redlight band'],[3,'C band'],
 [3,'map0-1 K C track0-16 tag16.3 gate20-25 wide28-30 gate32-33 C result K split'],
 [4,'solo C front24-32 scan33.4-33.6 green C result'],
 [4,'K pack5-12 grid grid means means grid choice means Z grid delta ship K C tower tower']
])
plan('Blackout','Start',[[1,'Z C solo track24-33 tag34.6 result']])
plan('Blackout','Middle',[[2,'K map0-3 C track14-21 tag24.9 K']])
plan('Blackout','Pass',[[0,'scan26-30 wide16-23'],[3,'C band result'],[4,'K']])
}
export function daylight(){
plan('Island','Island',[
 [0,'beacon surf beach0-3 C boat rocks title ship C chart pier13-18 rocks16-21 arch15-21 surf beach0-5 last5-10 C beacon'],
 [0,'beach0-5 pier5-11 pier11-13 gate13-16 C pier17-21 gate21-24 beacon24-28 chart28-35 surf36-40 pier40-41 C result pier31-35 gate35-38 surf38-41 rocks'],
 [1,'C beach0-5 chart5-10 bend10-14 gate14-20 beacon20-23.3 C arch24-27 bend27-31 beacon32-36 chart36-40 surf40-41 C arch44-47.5 score result last31-36 arch36-41'],
 [2,'C lanes chart beach0-2 C beacon18-23 beacon24-28 beacon28-30 bend30-30.2 beacon30.2-31 C chart32-36 pier40-41 score arch44-47 result boat C boat'],
 [3,'lanes beach0-4 chart4-14 C boat14-21 pier21-34 landing38-39 score result beach last36-41'],
 [4,'C chart lanes arch12-18 boat16-27 C landing37-39 pier39-41 arch41-47 result bend'],
 [4,'bar bar bar bar bar bar delta pier result gate boat last C choice']
])
plan('Island','Wave',[[0,'surf beacon C pier28-41 C result']])
plan('Island','Bridge',[[1,'bend chart C pier32-41 arch41-47 score']])
plan('Island','Raft',[[3,'boat result'],[4,'C boat20-36 result landing36-39']])
}
