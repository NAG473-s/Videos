import {c,loc,alpha,end,step,rand,sin,cos,abs,min,max,pi,oval,grad,P,stroke,star,glow,poly,line,rect,ivory,dark,gold,cyan,fire,pt,project,vec,plane,sizeAt,camera} from './ink.js'
const ink='#1c2933',deep='#334d5d',iv='#86c9bd',rim='#fff4d7',shadow='#245161',skin='#387b79'
const sea=['#33776d','#53829a','#7984a3','#49827d','#88676c','#488699','#767b82','#6e977f','#7a7696','#679a90']
function tuft(t,x,y,r,s,col,shade,idx=0){
 loc(x,y,r+sin(t*3+idx*.73)*.055,s)
 P('M-16 12Q-1 -16 35 -37L21 -19Q61 -53 77 -75Q73 -53 63 -43Q98 -55 115 -86Q111 -63 87 -42Q127 -56 147 -76Q120 -37 89 -24L103 -24Q55 6 10 5Z',col,ink,1.32)
 P('M-12 11Q16 -18 50 -30L28 -14L83 -41L58 -20 98 -32Q53 3 -12 11',shade,null)
 stroke('M22 -13L53 -38M52 -11Q71 -16 87 -27M86 -39L114 -55',ink,.76)
 end()
}
function horn(){
 P('M-16 13Q-18 -14 -9 -45L-20 -71Q-24 -84 -17 -96L-11 -73L1 -61Q15 -76 25 -91Q28 -110 15 -130Q33 -124 37 -103L38 -97Q62 -115 71 -155Q80 -132 65 -102Q93 -107 117 -135Q111 -104 63 -90Q38 -77 28 -55Q68 -58 95 -83Q81 -53 20 -43L7 9Z','#d4a460',ink,2.1)
 P('M-12 8L-5 -43L32 -94L26 -73L44 -87Q6 -50 2 9Z','#a45a39',null)
 stroke('M-6 -28L8 -59L-13 -82M31 -62L53 -87L88 -102M39 -89Q69 -124 71 -146','#ffe7ab',2.4)
 oval(71,-154,3,7,'#fff7bd');glow(71,-153,23,'#ffc471',.53);end()
}
export function head(t,j=0,mouth=0,blink=1){
 const hair=sea[j],shade='#294954'
 loc(0,0,.026*sin(t*2.7))
 loc(-23,-35,-.32,.93);horn()
 loc(8,-38,.62,1.08);horn()
 for(let n=0;n<6;n++)tuft(t,18+n*23,-44+sin(n-1)*12,-.12+n*.156,.92+.31*cos(n),hair,shade,n)
 P('M-39 -19Q-59 -70 -26 -107Q-22 -83 -10 -73Q-2 -40 -18 -27Z',skin,ink,1.43)
 loc(-39,38,-.31*mouth,.93,1.19)
 P('M-128 24Q-90 4 -14 -15L28 -38L6 10L-48 38L-93 55L-116 51L-128 39Z','#673b49',ink,1.66)
 for(let i=0;i<8;i++){
   loc(-108+i*11,46-i*3.65,-.08,.82)
   P('M-5 0Q-4 -6 -4 -16L5 -2Z',rim,ink,1.06);end()
 }
 P('M-130 21Q-117 51 -97 42Q-66 37 25 -17L-8 9L25 -4Q-4 9 -26 22L-15 22Q-71 54 -94 56L-91 51Q-118 58 -132 44Q-141 37 -130 21Z',shadow,ink,1.38)
 stroke('M-125 47Q-109 52 -99 49M-72 41L-47 29',deep,.75);end()
 // Smooth cheek plane and the long nasal bridge.
 P('M-144 53Q-152 31 -114 24Q-101 20 -98 8Q-68 -28 -32 -44Q-26 -51 -13 -50L-3 -57L-7 -50Q6 -57 39 -66L21 -57Q56 -70 95 -60Q122 -49 138 -27L109 4L94 -4L93 12L74 17L87 18L45 31L59 32L17 39L22 43L-12 45L-31 50L-49 57L-39 49Q-103 83 -137 87Q-168 90 -144 53Z',skin,ink,1.6)
 P('M-152 61L-148 77Q-128 79 -86 55Q-55 42 -46 32Q-52 37 -65 41L-8 8L-35 26Q22 -2 58 -12L36 5L93 -9L83 5L129 -20L102 5L96 -4L93 12L74 17L85 18L45 31L54 32L14 38L19 42L-12 44L-46 55L-39 49Q-106 82 -155 86Q-183 90 -180 70',shadow,null)
 P('M-147 47Q-130 21 -94 22L-65 -1L-14 -8Q-45 19 -59 31L-8 22L-26 35L1 32L-39 49Q-114 94 -144 87L-151 68Z','#e7d6ac',null)
 P('M-147 79Q-123 81 -68 54Q-45 53 -17 32L-36 49L-91 75L-131 88Z','#ad946e',null)
 for(let k=0;k<4;k++){
  loc(37,-16,.215*k,.97-.06*k)
  P('M-3 -7Q55 -74 127 -63Q97 -55 67 -22Q45 0 -3 2Z','#ad5340',ink,1.9)
  P('M9 -9Q55 -69 125 -62Q77 -58 9 -9','#f3ad60',null)
  stroke('M20 -6Q68 -46 96 -54','#743e38',1.2);end()
 }
 P('M33 -20Q40 -54 105 -99Q105 -58 92 -44L99 -51Q91 -34 75 -27L85 -29Q70 -21 44 -16',skin,ink,1.5)
 P('M43 -29Q57 -53 100 -90L82 -54L88 -60L56 -27Z','#b58270',null)
 P('M48 -33Q75 -61 91 -73L72 -50L79 -53L60 -32Z','#85574e',null)
 stroke('M57 -39L87 -67M61 -29L75 -41M48 -20L33 -1M42 -13L32 -9',deep,.9)
 loc(15,-9,0,.92,1)
 P('M-185 64Q-180 58 -170 57L-158 55Q-152 55 -155 62Q-162 73 -162 84Q-170 90 -180 83Q-187 76 -185 64Z','#626579',ink,1.4)
 P('M-183 68Q-181 60 -168 59L-176 73Q-183 77 -183 68','#aea6b6',null)
 oval(-167,62,2,4,ink,null,0,.64);end()
 stroke('M-141 77Q-112 73 -60 49Q-44 42 -39 44M-75 51Q-65 44 -47 39M-25 38L1 32M-121 40L-113 34M-91 20L-82 14M-98 17L-91 14',ink,1.1)
 P('M-112 23Q-82 -14 -40 -31L-56 -21L-26 -34Q-66 -9 -78 7L-75 -1Z','#d4a554',null)
 P('M-96 6L-74 -13L-84 5L-97 13Z','#ffe4a3',null)
 P('M-84 -4Q-71 -18 -31 -21L-48 -16L-6 -24L-16 -13L-45 -8L-67 -6L-74 11Z','#1b3d4a',null)
 P('M-44 -39L-24 -56L-5 -45L-33 -23Z','#e4a453',ink,1.3)
 P('M-38 -38L-22 -52L-16 -45L-33 -29Z','#ffe8a3',null)
 P('M-5 -3Q18 -16 35 -15L18 -8L32 -9L-17 13L4 0Z','#487b7e',null)
 for(let n=0;n<3;n++)oval(-9+n*12,8-n*5,2.1,3.8,'#feb858',ink,.65,.82)
 loc(66,-27,-.23+.35*sin(t*3))
 oval(0,0,6,9,null,ink,3);oval(0,0,6,9,null,gold,1.72)
 P('M0 6L6 21L0 33L-6 21Z','#f1ae51',ink,1);star(0,18,6,ivory);end()
 // Eye and its reflected crescent.
 loc(-49,1,-.19,1.14,1.36)
 const open=blink*(1-step(cos(t*1.77+j*.83),.976,.999))
 if(open>.12){
  loc(0,0,0,1,open)
  P('M-20 1Q-6 -9 19 -6Q9 7 -3 8Q-14 8 -20 1','#f5ede1',ink,1.1)
  oval(-2,1,7.7,6.6,j===4?'#dd7356':'#d99b37',ink,1.2)
  oval(-4,1,3.8,6,ink);oval(-6,-2,2.4,1.75,'#ffffff')
  P('M-26 3Q-12 -12 25 -7Q-5 -6 -19 2Z',ink,null);end()
 }
 else stroke('M-21 -2Q-4 6 18 -4',ink,1.75)
 stroke('M-27 4L-24 -2L-10 -10M-19 8Q-12 13 -4 12M-12 -15L17 -10',deep,.85);end()
 for(let k=0;k<8;k++)oval(-3+k*4,-38+4*sin(k*.54),2.6-k*.17,4.2-k*.3,'#e7f2ef',null,0,-.8)
 for(let k=0;k<5;k++)stroke('M'+(-12+k*9)+' '+(23+k*.71)+'l9 -3',deep,.68)
 if(mouth>.15)glow(-158,87,97,fire,mouth*.87)
 for(let j=0;j<2;j++){
  const y=145+63*sin(t*1.88+j*3),h=-71+119*sin(t*1.51+j)
  let d='M-123 '+(54+j*7)+' Q-73 '+(70+j*43)+' -82 '+(136+j*28)+' T-39 '+(y+94+j*66)+' Q-4 '+(246+j*60)+' -21 '+(214+j*57)
  stroke(d,ink,6-j);stroke(d,j?iv:gold,4-j)
 }
 end()
}
// The body is a continuous series of tapered cross-sections, each offset
// along the normal of a moving spine. The mane follows with a phase lag.
export function ribbon(nodes,t,j,detail=1){
 let top=[],bot=[],mid=[],inner=[]
 for(let i=0;i<nodes.length;i++){
  const [x,y,r]=nodes[i],a=nodes[max(0,i-1)],b=nodes[min(i+1,nodes.length-1)]
  const ang=Math.atan2(b[1]-a[1],b[0]-a[0])
  let at=u=>[x+sin(ang)*r*u,y-cos(ang)*r*u]
  top.push(at(1));mid.push(at(-.1+.08*sin(i*1.21)));bot.push(at(-1));inner.push(at(-.77))
  if(i&&i%3===0&&i<nodes.length-2&&r>2){
   loc(...at(.8),ang,r*.012)
   if(detail)tuft(t-i*.038,-18,0,0,1.4,sea[j],'#2f5058',i)
   else P('M0 0L42 -78L39 -37L135 -91L97 -31L161 -48L91 6Z',sea[j],ink,3)
   end()
  }
 }
 poly([...bot,...top.slice().reverse()],skin,ink,max(.9,nodes[0][2]*.019))
 poly([...mid,...bot.slice().reverse()],shadow)
 poly([...inner,...bot.slice().reverse()],'#c29d67')
 if(detail)for(let i=1;i<bot.length;i+=3){
  let [x,y,r]=nodes[i]
  oval(x,y-.32*r,.086*r,.061*r,i%2?'#e7bf6b':'#9adebc')
  line([[x-.16*r,y-.5*r],[x+.09*r,y-.39*r],[x+.2*r,y-.46*r]],'#245065',1.1)
  line([bot[i],inner[i]],deep,.91)
  if(i%2&&nodes[i][2]>17)line([top[i],top[i+1]],iv,3)
 }
}
export function spirit(t,j=0,open=0,detail=1){
 let a=[]
 for(let k=0;k<72;k++){
  let u=k/71,phase=t*1.81-6*u
  a.push([49+u*972+41*sin(phase)*sin(u*pi),-15+sin(u*pi)*136*sin(8*u+.21*cos(t)+.61*cos(phase))+u*59,63*(1-u**1.5)+3])
 }
 ribbon(a,t,j,detail);head(t,j,open)
}
