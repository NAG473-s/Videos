import {c,loc,alpha,end,step,rand,sin,cos,abs,pi,oval,grad,P,stroke,star,glow,poly,line,rect,ivory,dark,gold,cyan,fire} from './ink.js'
import {mouth} from './actors.js'
// Aster's left-facing profile. Eye at (0,0), jaw pivot behind the last tooth.
export function wyrm(t,op=1,heat=false){
 const light=heat?'#ffc039':cyan,mid=heat?'#cd4140':'#2199ad',deep=heat?'#731e3a':'#215074',tip=heat?'#ff8b21':'#62fff3',low='#151631'
 const voice=mouth('D',t)
 loc(0,4*sin(1.43*t),.04*sin(t*.71))
 P('M31 -19Q204 -88 265 48L449 67L365 104Q471 131 505 263L338 194L382 401Q281 258 72 260Q-30 204 -48 60Z',grad(0,0,295,270,deep,low,'#060d20'),dark,3)
 for(let n=0;n<10;n++){
  loc(58+14*n,62+22*n,-.09*n,1+n*.03)
  P('M-108 -23 Q-79 12 23 9L55 52Q-42 17 -70 36Z',grad(-106,0,50,4,mid,deep,low),dark,2)
  stroke('M-99 -15Q-69 12 -5 11',light,1.8);end()
 }
 for(let n=0;n<6;n++){
  loc(94+31*n,-26+28*n,.13*n,1+.03*n)
  P('M-43 41Q29 -3 198 -54L124 5L213 -21Q87 44 -1 36L12 19Z',grad(18,-29,42,37,mid,deep,low),dark,3)
  stroke('M19 11L162 -39 131 -20M26 23L107 4',light,1.5);end()
 }
 for(let j=0;j<2;j++){
  loc(j?19:-68,j?-29:-27,j?-.09:-.185,j?1:.76)
  P('M-11 0Q82 -44 117 -98L88 -62Q173 -87 252 -199Q238 -94 128 -40L175 -53Q84 7 28 15Z',grad(108,-122,176,-26,ivory,gold,'#a24d42','#381f3c'),dark,3.8)
  P('M11 1Q164 -67 224 -155L216 -132Q154 -52 26 9Z','#783049',null)
  stroke('M108 -62Q195 -100 249 -194',ivory,3)
  for(let k=0;k<6;k++){loc(k*24,-k*11,-.34,1-k*.086);stroke('M38 -21L48 7','#3a223a',2.4);end()}
  end()
 }
 loc(-2,56,-.025-.04*sin(2*t)-.24*voice)
 P('M-183 -2 Q-106 -35 -20 -10L33 13L-43 33L-139 46Q-175 45 -192 34 Z','#370e2d',dark,2)
 for(let n=0;n<9;n++){
   loc(n*14-171,32-n*2,.21);P('M-5 5 L-3 -14L5 5Z',ivory,dark,1);end()
 }
 P('M-16 6Q-116 31 -202 25L-179 45L-153 47L-147 60L-101 45L-115 79L-17 42L-24 65L56 1Z',grad(0,15,0,70,deep,mid,low),dark,2.7)
 stroke('M-197 28L-119 35L-143 43M-90 38L-43 27',light,2)
 end()
 for(let n=0;n<10;n++){
   loc(-181+n*13,57-n*1.6,.15);P('M-7 -4L-1 '+(n==1||n==7?27:13)+' 6 -4Z',ivory,dark,1.6);end()
 }
 P('M-198 57L-213 38L-196 28L-203 7L-165 24L-105 9L-71 -34L-78 -69L-40 -47L-8 -73L7 -49L89 -68L53 -25L163 -54L86 -1L129 -7L75 31L106 39L-10 73L-47 47L-143 66Z',grad(-42,-64,-27,62,light,mid,deep,low),dark,3.2)
 P('M-210 37L-195 31L-168 34L-93 17L-128 36L-182 51Z',mid,null)
 P('M-199 39L-169 37L-186 45Z',dark,null)
 P('M-194 52L-140 55L-116 49L-89 49L-33 28L-44 46L-145 65Z',deep,null)
 stroke('M-200 33L-168 31L-102 13 -67 -29L-43 -17M-190 51L-143 54L-120 47',light,2)
 P('M-70 -27L-35 -87L-19 -60L-11 -98L16 -61L83 -87L43 -40L-10 -25L-27 5Z',grad(-15,-84,-4,-25,mid,deep,low),dark,3)
 P('M-67 -29L-37 -78L-60 -25L-30 -48Z',light,null)
 P('M-91 9L-65 -43L-55 -20L-35 -54L-47 -4Z',gold,dark,2.2)
 for(let n=0;n<5;n++){
   loc(-72+n*26,30+n*4,-.23+.085*n,1.06-n*.065)
   P('M-22 9L5 -12L59 -24L9 5L-6 7L-18 25Z',deep,dark,2)
   stroke('M-18 11L7 -11L52 -21',mid,2);end()
 }
 let a=op*(.93+.055*cos(t*2))*(1-step(cos(t*1.2),.997,1))
 loc(2,-3,-.24,1,.04+a)
 P('M-39 -8L-11 -11L45 -16L11 12L-17 13Z',dark,dark,4)
 P('M-30 -7Q-4 -9 30 -10Q-4 23 -30 -7',grad(-4,-9,0,10,tip,ivory,light),null)
 oval(-5,-1,8,11,ivory);oval(-6,-2,2.9,12,dark)
 star(1,-5,4,ivory)
 end()
 P('M-52 -21L-9 -34L92 -63L40 -23L61 -23L-6 -13L-37 -3Z',grad(0,-52,0,-12,ivory,gold,'#b25138'),dark,2.6)
 stroke('M-40 -20L80 -57L30 -28',ivory,2.2)
 glow(-5,-4,40,tip,.6*a);glow(-6,-4,92,mid,.39*a)
 for(let n=0;n<2;n++){
  let y=200+34*sin(t+n*2)
  stroke('M-177 46Q-238 96 -138 '+y+' T260 '+(115+42*n+60*cos(t))+'T480 '+(-38+109*n),mid,3-n)
 }
 end()
}
