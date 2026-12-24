import {c,createCanvas,use,pi,sin,cos,abs,min,max,path,loc,end,oval,line,poly,rect,star,grad,glow,P,stroke,dark,ivory,gold,cyan,fire,step,alpha,label,rand} from './ink.js'
import {portrait} from './portraits.js'
export const acid='#cbff48', yellow='#ffc21e', blue='#41d9ff', red='#ff4152',paper='#fff5de'
const teal='#125367',deep='#102139',navy='#08182d',peach='#ffbd85'
export function txt(str,x,y,s,col=paper,align='center',space=0,st=null){label(String(str),x,y,s,col,'Noto Sans',align,space,st)}
export function block(str,x,y,w,h,col=paper,outline=null){
 loc(x,y);c.font='bold 100px "Noto Sans"';c.letterSpacing='-3px'
 c.scale(w/c.measureText(str).width,h/73);txt(str,0,0,100,col,'center',-3,outline);end()
}
export function zombie(t,phase=0){
 const a=sin(t*3+phase)
 loc(0,0,-.17+a*.09)
 P('M-29 12L-14 40 14 49 24 31 33 21 29 15 36 10 31 3 35 -29 13 -46 -22 -42 -39 -16Z','#386669',navy,2.1)
 P('M-9 -18L14 -35 29 -26 30 1 34 10 26 11 20 22 17 10 7 12 -5 0Z','#89ad7b',null)
 P('M-30 -30L-52 -25 -44 -38 -57 -48 -33 -46 -47 -68 -19 -54 -18 -68 -4 -57 21 -70 15 -55 46 -49 36 -39 48 -22 27 -29 23 -19 6 -29 8 -11 -8 -21 -16 7 -22 2 -25 19 -46 7 -31 5 -51 -13 -25 -9Z',deep,navy,2)
 P('M-51 -47L-34 -40 -37 -50 -17 -41 -23 -55 6 -43 34 -43 21 -33 -12 -38 -31 -27Z','#31606a',null)
 P('M-24 0Q-43 -17 -35 4L-23 13Z','#77a87d',navy)
 P('M-16 -6L-7 -14 12 -5 6 6 -11 3ZM21 -7L34 -15 31 -2 23 0Z',navy,navy)
 for(const x of [0,27]){oval(x,-4,x?3:6,3.8,acid);glow(x,-4,14,acid,.8)}
 stroke('M-9 10L0 11 -3 13M21 0L17 10 23 9M-14 4L-15 13 -20 16M5 -16L14 -21 12 -15',navy,1.3)
 loc(6,19,-.12,1,1+a*.18)
 P('M-16 -7Q-5 -2 20 -4L13 15 6 21 -6 15Z','#30172d',navy,1.7)
 P('M-13 -6L-4 -1 -4 -4 5 1 7 -3 18 -4 15 2 10 1 7 5 -3 2 -6 4Z M-5 14L-5 10 0 15 4 11 7 16 11 11 10 17 6 19Z','#cdcda2',null)
 end();end()
}
export function closeActor(role,t,amp=0,worry=0,smile=0){
 let kit=role==='K',boss=role==='C',dead=role==='Z',col=kit?yellow:boss?'#ff5827':'#4c4362',shade=kit?'#bd461c':boss?'#aa2530':'#272941'
 loc(0,0,dead?.15:kit?.08:0)
 P('M-19 22L-47 38 -80 53 -103 120 79 120 64 66 44 43 23 36Z',col,navy,2)
 P('M-44 37L-21 25 -17 68 -27 83 -44 68 -59 113 -100 119 -79 56Z',shade,null)
 P('M-21 29L-28 47 -5 72 8 126 36 124 30 71 33 40Z',deep,navy,2)
 P('M-26 30L-48 21 -51 35 -67 60 -34 55 -20 69 5 78 -9 55ZM11 57L37 33 51 51 34 54 28 70 17 74Z',col,navy,2)
 stroke('M-30 30L-46 31 -54 48 -35 44 -10 67M32 41L41 49 32 51',gold,2.1)
 if(!dead){
   P('M-83 70L-64 61 -37 76 -14 80 -12 90 -40 85 -67 72 -87 80ZM37 76L66 71 70 80 37 85Z',ivory,navy,1.1)
   P('M-47 83L-17 86 -15 103 -44 102Z',paper,navy)
   txt(kit?'100':'SAR',-31,94,12,deep)
   stroke('M-31 63L-19 95M34 59L39 93',deep,1.6)
 }
 loc(2,-1+1.4*sin(t*4.3),.038*cos(t*3.1)+.07*worry)
 if(dead)zombie(t)
 else{
   portrait(boss?'M':'K',t,amp,{worry,smile,scar:false,anger:smile?0:.62,look:1+sin(t*.83)})
   if(boss){
    P('M-44 -22Q-42 -71 3 -60Q32 -59 40 -27L23 -22 -4 -28Z',deep,navy,2)
    P('M-18 -26L-8 -56Q17 -66 34 -36L38 -26Z',teal,navy,1.7)
    P('M-18 -26Q31 -31 60 -18L34 -14 24 -19Z','#fc7733',navy,1.3)
    stroke('M7 -50L7 -35M0 -43L14 -43',ivory,4)
    oval(-31,0,12,19,navy,teal,2);oval(-32,-1,7,13,teal,blue,1.4)
    stroke('M-33 10Q-27 31 2 24',navy,3);oval(2,24,5,3,navy)
    oval(-30,2,2,2,amp?acid:fire)
   }else{
    P('M-51 -41L-32 -54 5 -49 43 -32 40 -23 2 -36 -35 -42 -50 -32Z',yellow,navy)
    stroke('M-40 -46L-27 -48 14 -40',ivory,2)
    P('M-10 10Q-14 18 -10 19Q-6 18 -10 10Z',ivory,teal,.6)
   }
 }
 end();end()
}
const outfits=['#1dd4cf','#ef473b','#e2f5ee','#4186ed','#ff8645','#9d83df','#22b789','#fb6d8d',yellow,'#573e5a','#34624a','#475066']
const skin=['#ffc896','#8e493c','#dd8049','#f9a775']
const cache=new Map()
function person(kind,f){
 const dead=kind>=9,k=kind===8,col=outfits[kind],face=dead?'#91b97d':skin[kind%4],phase=2*pi*f/12, run=f!==12
 const speed=dead?.64:1
 let bob=run?abs(sin(phase))*4:0
 for(let s of [1,-1]){
   const w=run?cos(phase)*s*speed:s*.25
   let x=17*w+4,y=-17-bob-7*abs(w),foot=run?24*w-8-12*max(0,sin(phase)*s):9*s
   let shoe=run?-3-17*max(0,sin(phase)*s):-3
   const leg=[[0,-40-bob],[x,y],[foot,shoe-2]]
   line(leg,navy,11);line(leg,s===1?'#25304c':'#3e4b67',7)
   line([[foot,shoe-2],[foot+6,shoe-1]],navy,7);line([[foot-1,shoe],[foot+8,shoe]],dead?teal:paper,2.5)
 }
 loc(0,-40-bob,run?(dead?.47:.22):0)
 function arm(s){
   let a=run?cos(phase)*s:s*.25
   let pts=dead?[[0,-22],[17,-19+a*5],[32,-19+a*9]]:[[0,-22],[-13*a,-9],[run?11-16*a:4*a,run?-14-10*a:4]]
   line(pts,navy,9);line(pts,col,6);oval(...pts[2],4,4,face,navy,1)
 }
 arm(1)
 P('M-10 2L-10 -23Q-6 -33 7 -29L12 -21 9 2Z',col,navy,2)
 P('M-8 -26L-7 -9 9 -3 -10 -4Z','#13213e80',null)
 if(!dead)rect(-10,-8,20,3,ivory)
 loc(0,-36)
 oval(0,0,10,11,face,navy,1.5)
 P('M-8 6L-14 1 -11 -2 -16 -8 -10 -7 -12 -15 -3 -11 6 -15 14 -6 6 -7 0 0 -3 -4Z',dead?teal:kind%3===0?'#693643':navy,navy)
 if(dead){oval(5,0,6,3,navy);oval(6,0,3,2,acid);oval(7,6,3,2,navy)}
 else {oval(6,0,1.3,2.4,navy);if(k)stroke('M-11 -7L8 -8 12 -5',yellow,3)}
 if(kind===3||kind===6)oval(-13,-3,6,9,navy)
 end();arm(-1);end()
}
export function runner(id,x,y,h,t,dir=1,run=true){
 let k=id>=100?9+id%3:id===99?8:id%8, f=run?Math.floor(t*(id>=100?15:19)+id*2.7)%12:12,key=k*13+f
 if(!cache.has(key)){
   let cv=createCanvas(222,222),old=c;use(cv.getContext('2d'));loc(100,211,0,2.2);person(k,f);end();use(old);cache.set(key,cv)
 }
 loc(x,y,0,dir*h/90,h/90);c.drawImage(cache.get(key),-45,-96,101,101);end()
}
