import {c,pi,sin,cos,abs,min,max,path,loc,end,oval,line,poly,rect,star,grad,glow,P,stroke,dark,ivory,gold,cyan,fire,step,alpha} from './ink.js'
const black='#111022',blue='#29304d',shine='#536587',brown='#11243f'
function eye(t,her,side,voice,open,anger,worry,ember,look){
 loc(8.7+side*14.36,1.12,-.077*side*anger,side>0?.683:1,her?1:.86)
 if(open<.14){
   P('M-14 -1Q-6 7 11 0Q-6 9 -14 -1Z',black,null)
 }else{
   loc(0,0,0,1,open)
   P('M-10 -3Q-3 -8 10 -3L10 3Q4 8 -6 6Z','#fffdf8',null)
   P('M-10 -3L-2 -8 10 -3 10 -.3Q0 -3 -9 1Z','#cbc0d0',null)
   loc(1.45+look,.03+.44*sin(1.17*t))
   oval(0,0,5.08,6.53,black)
   oval(0,.14,4.35,5.88,grad(0,-5,0,6,'#251637',her?'#ae4423':ember>.3?'#da2b0d':'#125478',her||ember>.3?'#ffcd61':'#52ffee'))
   P('M-4 1Q0 6 4 1Q3 6 0 6Q-3 6 -4 1Z',her||ember>.3?'#ffec88':cyan,null)
   oval(0,-.8,ember>.3?.85:2.08,ember>.3?6:3.85,black)
   oval(1.86,-2.36,1.51,1.49,'white')
   oval(-2.5,2.1,.83,1.1,'#ffffff')
   if(ember>.2){glow(.1,0,15,fire,.78*ember);star(-1.86,1.05,2.1,ivory)}
   end()
   P(her?'M-15 -9L-10 -6 -11 -10 -7 -7Q-2 -11 11 -3L10 -.7Q0 -6 -6 -3L-8 .4 -15 -3 -11 -3Z':'M-14 -8Q-4 -9 11 -3L10 -.8Q-1 -5 -8 -3L-9 0Z',black,null)
   stroke('M-8 4L-6 6.3 -2 6.6M6 5L8 4',black,.8)
   stroke('M-9 -10Q-4 -12 3 -8','#914a54',.65)
   end()
 }
 loc(0,-11-2*worry,side*(worry*.33-anger*.41))
 P('M-12 -3Q-6 -5 11 0L10 2Q-4 -1 -12 -3Z',her?'#862337':black,null)
 end();end()
}
function plait(t){
 loc(-19,-20,.16*sin(2.4*t))
 for(let i=0;i<8;i++){
   c.translate(-6,13)
   c.rotate(.115*sin(3*t-.6*i)+.055)
   loc(0,0,0,i%2?1:-1,1)
   P('M10 -8Q22 2 3 19Q-20 18 -15 -5Q-4 2 10 -8Z','#183c51',dark,2)
   P('M-12 -1Q-7 12 10 5L3 15Q-11 12 -12 -1Z','#27727d',null)
   stroke('M-8 6L3 11 0 8','#ffad54',.9)
   end()
 }
 P('M-5 9Q-14 21 -45 25L-38 15 -52 13 -10 3 -18 -14 5 -1 31 -10 16 6 23 14Z',cyan,dark,1.7)
 P('M-7 7L-29 40 8 26 18 13 1 17Z',brown)
 end()
}
function emberHair(t){
 P('M-24 11L-44 25 -40 7 -57 13 -46 -6 -63 -7 -46 -22 -59 -33 -28 -38 5 -29Z',black)
 P('M-45 5L-40 -5 -50 -3 -41 -23 -25 -21 -33 0Z',blue,null)
 P('M-24 -25L-60 -44 -36 -43Q-28 -61 8 -57L32 -47 31 -18Z',blue)
 P('M-28 4L-51 -12 -39 -16 -53 -33 -41 -31 -43 -60 -21 -47 -10 -69 1 -55 10 -80 18 -57 40 -68 30 -47Q53 -43 64 -26L44 -27 52 -7 33 -18 36 2 14 -19 20 -4 5 -16 -9 -6 -5 -21 -25 6Z',black,dark,1.9)
 P('M-45 -27L-33 -25 -41 -55 -24 -41 -10 -61 -7 -50 4 -39 -18 -40 -34 -17 -31 -31Z',blue,null)
 P('M-11 -66L-7 -47 4 -37 11 -72 17 -54 34 -63 24 -42Q46 -44 58 -28L34 -32 41 -17 21 -30 16 -45 14 -33Z','#364361',null)
 P('M-35 -49L-24 -40 -32 -44 -27 -36 -34 -40 -32 -31Z M-21 -44L-15 -51 -17 -40 -28 -32Z M18 -51L30 -58 20 -47Z',shine,null)
 stroke('M-57 -44L-35 -43 -42 -60 -21 -48 -10 -69M10 -79L17 -58 40 -68M31 -47Q52 -43 63 -27','#a4dbea',1.45)
 loc(-7,-28,.066*sin(t*3))
 P('M-20 6Q-7 -10 21 -15L36 -7Q16 -12 3 7L-2 23 -4 11 -20 29 -16 5 -35 19Z',blue,black,1.15)
 P('M-25 6L-7 -8 -12 2 0 -7 -7 8 -12 7 -18 13 -15 5Z',shine,null)
 P('M23 -19L4 0 10 -3 -1 12 12 8 10 21 24 -3 36 -2Z','#d4e4e6',black,1.45)
 P('M22 -13L12 -1 17 -3 11 7 23 -3 29 -3Z','#ffffff',null)
 end()
 stroke('M-26 -45L-35 -33M-35 -28L-43 -17M8 -42L4 -57M18 -38L30 -26M29 -42Q52 -47 57 -37',shine,.94)
 P('M-21 -3L-17 -12 -19 18 -24 9 -26 -4Z',black,null)
}
function copperHair(t){
 P('M-34 -2L-47 -5 -44 -29Q-35 -66 -4 -52Q27 -61 38 -32L44 -9 33 -16 37 2 24 -21 19 -9 14 -19 2 -12 4 -24 -8 -11 -7 -18 -22 1 -25 15Z',brown,dark,1.7)
 P('M-43 -18Q-40 -50 -12 -50Q6 -50 11 -45Q26 -53 37 -25L29 -30 31 -21 16 -35 17 -23 10 -30 -5 -19 1 -34 -16 -21 -17 -26 -35 -10 -29 -28Z','#106175',null)
 P('M-38 -30L-25 -45 -22 -41 -14 -46 0 -44 -17 -40 -24 -33 -21 -39Z M9 -42L21 -44 29 -37 17 -40 26 -33Z','#51b5b1',null)
 stroke('M-43 -28Q-33 -65 -4 -53Q15 -59 31 -42','#ffd88c',1.4)
 stroke('M3 -43Q-13 -31 -14 -17M9 -39L4 -27M16 -40Q30 -31 36 -13M-4 -42L-24 -21','#082937',.86)
 P('M-42 -23L-53 -47 -33 -32 -31 -53 -24 -29Z','#f9ab32',dark,1.6)
 oval(-31,-28,7,7,ivory,dark,1.2);star(-31,-28,6,'#258d90')
 loc(-21,-17,.16*sin(t*3.1))
 P('M10 -8Q-3 2 -1 18L-6 36 -8 22Q-15 32 -21 31Q-10 18 -11 9Z','#184257')
 P('M3 -1L-5 12 -7 7 -11 18 -11 9Z','#349b9d',null)
 end()
 stroke('M-14 -47Q0 -73 30 -58Q14 -61 6 -52','#132c4e',1.8)
}
export function portrait(r,t,amp=0,opt={}){
 const {anger=0,worry=0,ember=0,eyes=1,look=.86,smile=0,scar=true}=opt,her=r==='M'
 const blink=eyes*(1-step(abs((t+(her?.37:0))%3.73-1.11),.137,.025))
 if(her){
  plait(t);P('M-17 11L-39 41 -46 11 -53 18 -45 -25 -25 -42 10 -39 31 -25 26 12Z',brown)
 }else P('M-21 32L-38 30 -33 18 -51 24 -36 -29 7 -35 22 3Z',black)
 P('M-16 5L-17 33 -27 48 10 52 12 25Z','#944353',dark,1.5)
 P('M-11 18L-12 33 -20 43 -2 43 7 31Z','#da795c',null)
 P('M-30 -21Q-31 6 -16 20L11 36Q16 38 23 28L30 17 30 12 35 9 31 4Q38 -29 13 -34Z',her?'#f39972':'#ca6955',dark,1.75)
 P('M-9 -8L-11 18 6 29 14 35 21 28 29 17 29 12 34 9 30 4 29 -12 11 -5Z',her?'#ffcc9b':'#ffa974',null)
 P('M-20 -2L-9 4 -4 -7 2 -4 9 -14 14 -10 17 -5 21 -13 29 -2 30 -22 -16 -29Z','#ad4755',null)
 P('M18 1L16 11 22 10 20 9Z','#d97858',null)
 stroke('M17 11L20 11','#803d46',.87)
 stroke('M30 12L27 17 25 19','#ffedb3',1.3)
 if(her&&scar){
  stroke('M-7 8L1 20M-3 10L0 15','#9b3545',1.42)
  stroke('M-7 9L0 20','#ffedac',.7)
 }
 for(let s of [-1,1])eye(t,her,s,amp,blink,anger,worry,ember,look)
 loc(13,21,-.06)
 if(amp<.15){
  const u=smile*2.7-worry
  line([[-7,-u],[0,-.23],[4,-.54],[7,-.5*u]],'#602136',1.19)
 }else{
  loc(0,0,0,.91,.29+.85*amp)
  P('M-8 -1Q-6 -4 7 -2Q5 6 0 6Q-5 6 -8 -1Z','#762037',dark,1.1)
  P('M-6 -1L6 -1 4 .3 -4 .6Z',ivory,null)
  P('M-3 4Q-1 1 3 4L1 5 -1 5Z','#f77761',null)
  end()
 }
 stroke('M-3 6L2 6','#ffdeb0',.85);end()
 P('M-21 2Q-35 -10 -33 5Q-30 16 -20 11Z','#d3715a',dark,1.15)
 stroke('M-29 2Q-26 1 -25 7L-27 8','#772f48',1)
 if(her){
  loc(-28,11,.16*sin(t*4));oval(0,0,2,2,gold,dark)
  P('M0 1L4 15 0 23 -4 14Z','#168d94',dark,1.1);star(0,14,4,cyan);end()
  copperHair(t)
 }else{
  oval(-26,12,2.1,3.8,null,gold,1.8)
  emberHair(t)
  if(ember>0){
   alpha(ember)
   P('M-20 7L-12 17 -4 13 -8 23 -2 19 5 31 -18 21Z','#4a2035',dark,.9)
   stroke('M-17 12L-11 19 -7 18 -4 25 -1 24 2 28','#ffa52b',1.4)
   glow(-10,16,19,fire,.65);end()
  }
 }
}
