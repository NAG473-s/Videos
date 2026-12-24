import {c,createCanvas,use,pi,sin,cos,abs,min,max,path,loc,end,oval,line,poly,rect,star,grad,glow,P,stroke,dark,ivory,gold,cyan,fire,step,alpha,label,rand} from './ink.js'
import {acid,red,blue,yellow,txt,block,paper} from './actors.js'
const night='#091d36', water='#0c4860'
let backdrop
function paint(){
 rect(0,-150,1700,900,grad(0,-30,0,464,'#0a1a46','#19577a','#ff8669','#ffd57e'))
 for(let i=0;i<64;i++){
   let x=1700*rand(i),y=327*rand(i+491),w=30+rand(i+750)*360
   poly([[x,y],[x+w*.21,y-6],[x+w*.56,y-7],[x+w*.64,y-12],[x+w,y+3]],i%2?'#ffcb8f28':'#44345831')
 }
 oval(1070,290,111,111,'#ffecac');glow(1070,301,325,'#ff9437',.87)
 for(let j=0;j<3;j++){
   let col=['#9c6570','#4b4c69','#1e334e'][j]
   for(let i=0;i<53;i++){
    let x=i*34+8*j,y=410-(51+117*rand(i+j*533))*(.9+.38*sin(i))* (1-j*.25), w=18+rand(i+756)*40
    rect(x,y,w,460-y,col);rect(x+5,y-7,w*.6,10,col)
    if(i%4===0)rect(x+8,y-42,2,43,col)
    for(let d=1;d<7;d++)for(let k=0;k<3;k++)if(rand(13*i+7*d+k)>.54)rect(x+4+k*7,y+d*12,4,5,j?'#fabe708a':'#fed98966')
   }
 }
 for(let x of [165,490,1410]){
   loc(x,425,0,x===490?-.64:1,x===490?.64:1)
   stroke('M-25 0L-11 -170 14 -170 35 0M-90 -135L190 -191M-92 -148L188 -203M-70 -155L-6 -208 136 -194M-6 -208L-2 -158M142 -181L142 -102 149 -101',night,5)
   for(let i=0;i<11;i++)stroke('M'+(-82+i*24)+' '+(-138-i*4.8)+'l12 -15 12 10',night,2)
   rect(-35,-161,60,35,night);rect(-32,-156,36,13,'#ff9663');oval(-6,-210,4,4,red);end()
 }
 rect(0,421,1700,500,grad(0,421,0,760,'#398b9d','#0d5063','#091634'))
 for(let i=0;i<1100;i++){
   let x=rand(i)*1700,y=421+420*rand(i+543)
   rect(x,y,rand(14-i)*72+7,1+rand(594-i)*3,abs(x-1040)<rand(6+i)*210?'#ffc280aa':i%2?'#74dada37':'#0e334461')
 }
}
export function sky(t,shift=0){
 if(!backdrop){let prev=c;backdrop=createCanvas(1700,950);use(backdrop.getContext('2d'));loc(0,130);paint();end();use(prev)}
 let left=190+shift;c.drawImage(backdrop,-left,-130)
 for(let i=0;i<42;i++){
   let x=rand(i*3)*1370-55+sin(2*t+i)*19,y=432+302*rand(i+178)
   rect(x,y,21+15*sin(i+t*2),1.8,i%3?'#8ff5ef66':'#ffce98ad')
 }
 for(let i=0;i<7;i++){
   let x=((t*32+i*52)%1650)-210,y=91+29*sin(i*7)+17*sin(t*.4+i)
   let a=7*sin(t*4.1-i);line([[x-12,y+a],[x,y+3],[x+10,y+a]],'#0c263e',2.8)
 }
}
export function ferry(t,offset=0){
 loc(651+offset,484+3*sin(t*2),-.004*cos(t*1.6))
 P('M-482 -36L-244 -26 144 -26 179 -53 483 -53 425 35 -403 35Z',night,night,5)
 P('M-448 -12L-225 -4 468 -15 456 4 -431 12Z','#f75b38',null)
 P('M-383 -39L-383 -133 -307 -133 -291 -191 236 -191 271 -138 354 -138 382 -45Z','#ffdeac',night,6)
 P('M-350 -50L-350 -126 307 -126 318 -55ZM-294 -151L-278 -182 214 -182 237 -151Z','#204962',night,3)
 P('M-164 -191L-154 -244 -52 -244 -63 -191ZM74 -192L70 -234 157 -234 165 -192Z','#f45633',night,5)
 stroke('M-105 -243L-105 -301M-133 -271L-80 -271M301 -139L301 -213M-361 -137L-361 -174',night,5)
 for(let i=0;i<16;i++)rect(-338+i*41,-118,29,25,(i+(t|0))%9?'#ffb252':'#ffeb99')
 for(let i=0;i<12;i++)rect(-267+i*41,-181,5,28,ivory)
 rect(-390,-145,751,12,fire)
 for(let x of [-270,219]){oval(x,-76,18,18,null,'#ff743e',9);stroke('M'+(x-18)+' -76h8m20 0h8',ivory,6)}
 txt('KESTREL',-4,-67,32,ivory,'center',7)
 glow(-105,-301,26,red,.85);oval(-105,-301,5,5,ivory)
 for(let i=0;i<44;i++)rect(i*22-490+cos(t*3+i)*8,36+sin(t*3+i)*5,29,2.7,'#c7ffff97')
 end()
}
export function car(t,on){
 for(let x of [-101,94]){oval(x,-17,30,30,night);oval(x,-17,17,17,'#627b84');oval(x,-17,11,11,night)}
 P('M-153 -23L-157 -67 -133 -78 -93 -128 32 -128 83 -79 147 -64 162 -29 136 -16 123 -18Q101 -83 60 -17L-64 -16Q-101 -86 -136 -18Z','#e34832',night,6)
 P('M-123 -76L-89 -119 -45 -119 -51 -76ZM-36 -119L27 -119 69 -77 -37 -77Z','#234363',night,4)
 P('M-36 -116L20 -116 -22 -80 -35 -80Z','#6390a1',null)
 stroke('M-145 -68L81 -68 139 -58',gold,4)
 rect(-41,-63,16,5,night);rect(-7,-147,34,17,on?ivory:red)
 if(on){glow(8,-146,145,red,.9);for(let i=0;i<3;i++){let r=20+((t*80+i*49)%147);oval(8,-146,r,r,null,'#ffe97ab5',4)}}
}
export function streak(t){
 for(let i=0;i<41;i++){
 let x=1500-((t*1734+i*78)%1740),y=720*rand(i*59)
 rect(x,y,132+rand(i)*230,1+2*rand(i),i%3?'#ffe9b439':'#b0e8ec55')
 }
}
