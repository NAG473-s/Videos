import {c,loc,alpha,end,step,rand,sin,cos,abs,min,max,pi,oval,grad,P,stroke,star,glow,poly,line,rect,ivory,dark,gold,cyan,fire,pt,project,vec,plane,sizeAt,camera} from './ink.js'
const ink='#1c222d',steel='#73909f',edge='#dde6e8',shade='#39526b',blue='#40566e',coal='#2b3141',rust='#94322f',red='#c94739',lit='#ed6852',belt='#754a36'
function face(t,amp,strong,turn){
 P('M-28 -29Q-43 -72 -65 -64Q-105 -51 -103 -14Q-83 -36 -79 -34Q-92 -18 -101 -16Q-57 -20 -53 -43L-33 -23Z','#5f302e',ink,1.7)
 P('M-35 -22L-51 -38L-47 -50L-29 -42Z','#bd8c47',ink)
 const hair='#632f2b',skin='#d3986b',umber='#975746'
 loc(0,0,turn)
 P('M-34 -12L-48 -9L-43 -17L-51 -23L-40 -24L-46 -37L-34 -38L-36 -45L-21 -48L-12 -57L-7 -50Q6 -55 20 -56L15 -50L39 -48L33 -44L50 -32L44 -31L52 -20L42 -22L45 -5L38 -7L34 16L25 20L-18 25L-28 17L-34 25L-37 14L-43 21Z',hair,ink,1.9)
 P('M-46 -27L-34 -24L-40 -38L-23 -29L-29 -42L-16 -32L-4 -46L3 -40L30 -46L26 -38L39 -35L32 -31L13 -33L15 -28L2 -34L-8 -28L-7 -35L-21 -26L-26 -34Z','#a44b32',null)
 P('M-28 -16L-25 16L-36 11L-26 25L-18 23L-19 46L17 44L21 23Q31 19 34 8L36 -18L14 -33Z',umber,ink,1.65)
 P('M-12 -28L26 -30L34 -19L34 -2L38 4L34 7L32 16Q30 21 17 30Q11 34 4 30L-14 19L-20 8L-20 -13Z',skin,ink,1.24)
 P('M-21 -15L-9 -18L-11 0L-3 -8L12 -14L13 -5L22 -14L30 -8L32 -23L6 -34Z',umber,null)
 P('M-24 0Q-35 -7 -34 3Q-34 14 -21 13',skin,ink,1.5)
 stroke('M-31 2Q-25 1 -26 7L-29 5M-20 9L-16 17L-1 27M23 3L20 9L24 10','#914e3c',1)
 P('M-31 -28L-34 -9L-38 -19L-36 -3L-30 -6L-24 4L-20 10L-17 -6L-11 -10L-10 -2L1 -14L4 -11L13 -25L15 -10L26 -22L35 -7L36 -16L40 -14L35 -33',hair,ink,1.46)
 stroke('M-25 -9L-21 -21M-16 -29L-9 -40M-9 -9L-4 -26M4 -24L7 -32M26 -22L24 -29M-37 -29L-32 -27','#392723',1)
 P('M-5 -48Q9 -31 -7 -12Q-2 -25 -4 -28L-14 -17L-8 -33L-14 -41Z','#cfbea7',null)
 stroke('M-8 -37L-14 -44M-4 -21L-12 -17','#fff1ce',1.38)
 oval(-27,13,2.63,3.26,gold,ink,.91)
 P('M-34 -21Q-11 -30 11 -19L33 -24L36 -19L12 -12L-7 -16L-30 -9Z','#214053',ink,1.4)
 stroke('M-32 -19L-5 -24L12 -18L32 -23',gold,2)
 P('M-6 -22L11 -38L8 -24L17 -29L6 -13L-6 -9Z','#eab970',ink,1.1)
 loc(-28,-15,-.21+.056*sin(t*4))
 P('M-3 5Q-39 -24 -34 -71Q-4 -46 -3 -20L2 -37L5 -12Z','#1a5667',ink,1.36)
 stroke('M-3 3L-29 -59M-22 -39L-15 -32M-18 -37L-14 -22','#75c4ad',2);end()
 oval(-27,-13,7,8,gold,ink,1.33);oval(-28,-13,4,5,'#257474')
 let blink=step(cos(t*1.72),.973,.999)
 for(let s of [-1,1]){
  loc(13+s*13,-.91,s>0?-.03:0,s<0?1:-.59,1)
  if(blink<.7){
   loc(0,1,.11*strong,1,1-blink)
   P('M-9 -3Q0 -7 8 -2L7 3Q-4 9 -9 -3','#fbf3e7',ink,.73)
   oval(2,0,4.7,5.37,'#57392b',ink,1.17);oval(2,-.4,2.77,3.8,ink)
   oval(.7,-2.36,1.51,1.35,'#ffffff')
   P('M-12 -3Q-3 -9 9 -3Q-3 -5 -8 -1Z',ink,null);end()
  }else stroke('M-9 0Q0 3 8 .1',ink,1.7)
  loc(0,-7,.21*strong)
  P('M-12 -1L-7 -3L9 -1L11 1L-6 -1Z','#381f18',ink,.61);end();end()
 }
 stroke('M-14 6L-11 7M-10 6L-8 7M-6 7L-4 8','#c07a59',.72)
 if(amp<.14)stroke('M7 19Q15 16 24 18','#4a2926',1.25)
 else{
  loc(14.5,18,0,1,.38+amp*.93)
  P('M-8 -1Q3 -6 9 -2L8 4Q-4 5 -8 -1','#692e35',ink,1.3)
  P('M-7 -1Q2 -5 8 -2L8 -.4L-5 .3Z','#ffebdb',null);end()
 }
 end()
}
function blade(){
 P('M-5 38V-21H5V38Z','#444857',ink,2)
 for(let j=0;j<6;j++)stroke('M-4 '+(j*7-7)+'l8 -5','#aaaeb6',2)
 P('M-12 -17C-57 -107 -20 -183 56 -236Q12 -174 9 -116L20 -132Q1 -76 14 -33L3 -15Z','#eff9e9',ink,2.9)
 P('M-5 -19Q-54 -128 45 -222Q-9 -151 -1 -84L9 -99L3 -47L9 -21Z','#6ea9aa',ink,1.5)
 P('M-11 -36Q-36 -130 31 -199Q-17 -130 -9 -108L-4 -54Z','#27566d',null)
 stroke('M-17 -47Q-49 -135 47 -224','#c9ece3',2)
 P('M-44 -17Q-45 -27 -36 -25L-18 -26L-13 -32L0 -22L12 -32L19 -25L37 -25Q45 -25 44 -16L27 -19L12 -9L-13 -10L-27 -20Z',shade,ink,2)
 stroke('M-42 -21L-22 -23L-15 -26L-3 -18L17 -26L37 -22',edge,2)
 P('M-44 -17Q-34 -40 -17 -42L-24 -28L-9 -21L0 -29L6 -19Q-19 -12 -44 -17ZM44 -17Q31 -19 20 -8L10 -15Q41 -30 44 -17Z','#b88b44',ink,1.7)
 stroke('M-35 -21L-22 -35M-19 -58L-11 -77L-4 -59L-10 -49Z',gold,2.7)
 oval(0,-20,7,9,'#984331',ink,1.8);star(0,-20,6,gold)
}
function arm(t,angle,bend,grip,swing){
 loc(0,0,angle)
 P('M-16 -6L15 -3L9 59L-13 59Z',coal,ink,2)
 for(let j=0;j<3;j++)line([[-12,23+10*j],[10,25+10*j]],j===0?red:blue,4)
 loc(0,58,bend)
 P('M-13 -8L13 -7L9 41L-11 47Z',steel,ink,1.9)
 P('M-12 -4L-5 -3L-6 40L-10 43Z',shade,null)
 P('M-19 -8L-9 -16L12 -8L13 3L4 10L-13 7Z',shade,ink,1.8)
 stroke('M-16 -8L-9 -13L9 -6M10 6L6 35',edge,2.5)
 loc(0,47,-angle-bend)
 if(grip){loc(0,0,swing);blade();end()}
 loc(0,0,grip?swing:.2)
 P('M-11 -10L6 -14L15 -5L12 9L2 13L-13 8Z',blue,ink,1.9)
 for(let k=0;k<4;k++){
   loc(-2,-9+k*5,0,1-k*.05,1)
   P('M-4 0Q1 -3 13 -1L13 3L2 5L-5 4Z',steel,ink,1.18);end()
 }
 P('M-13 4L-13 -5L-3 -16L4 -12L0 -5L-3 -3L-4 5Z',shade,ink,1.4)
 end();end();end()
 P('M-34 -3Q-20 -39 7 -26Q24 -22 25 6L10 15L-14 13L-31 9Z',steel,ink,2)
 P('M-31 -2L-15 -14L-6 -14L6 11L-17 11L-29 7Z',shade,null)
 stroke('M-29 -6Q-6 -17 22 2M-30 1L-3 7L20 8',blue,1.7)
 stroke('M-29 -9Q-14 -30 3 -25L12 -20',edge,3);end()
}
function leg(hip,stepAngle,knee){
 loc(hip,0,stepAngle)
 P('M-18 -6L22 -4L18 76L-14 76Z',coal,ink,2)
 loc(0,64,knee)
 P('M-18 2L19 3L9 71L-14 74Z',steel,ink,2)
 P('M-18 5L1 8L-8 65L-14 69Z',shade,null)
 stroke('M12 16L6 59',edge,2)
 P('M-21 7L-19 -13L-1 -23L19 -14L22 4L0 19Z',steel,ink,2)
 P('M-19 -11L-3 -16L-8 1L1 16L-18 7Z',shade,null)
 stroke('M-1 -20L14 -13L19 1',edge,2)
 loc(0,69,-stepAngle-knee)
 P('M-14 12L-14 -6L9 -12L18 -2L36 5L38 13L16 16Z',shade,ink,2.4)
 P('M-12 -1L20 -2L35 6L20 10L-10 5Z',steel,ink,1)
 stroke('M4 0L11 8M12 0L18 8M-10 10L30 13',blue,1.7)
 end();end();end()
}
export function guard(t,opt={}){
 const {run=0,swing=.51,amp=0,tilt=0,turn=0,strong=.64,wind=1}=opt
 const wave=sin(t*12),jump=run*abs(cos(t*12))*12
 loc(0,-147-jump,0)
 let top=[],bot=[]
 for(let i=0;i<38;i++){
  const u=i/37,x=-16-u*(147+68*run)*wind,y=-74+u*(135-56*run)+sin(u*6-t*3)*u*24
  top.push([x,y]);bot.unshift([x+31*u,y+70+u*27+u*17*sin(8*u-4*t)])
 }
 poly([...top,...bot],'#163e4f',ink,2);line(top,'#457883',5);line(bot,'#e1a65f',3)
 loc(0,-11,.06*sin(t*4))
 P('M-42 -86Q-66 -49 -94 50L-63 37L-68 72L-32 58L-13 -44Z','#245f6b',ink,2)
 stroke('M-88 42L-59 31L-63 65L-39 51',gold,3);end()
 for(let s of [1,-1])leg(23*s,-.22*s+wave*run*.73,max(0,s*cos(t*12))*run*1.13)
 loc(0,0,.2*run+.022*sin(2*t))
 let breath=2*sin(3*t)
 loc(37,-80+breath,-.24);arm(t,-.51+run*.12,-1.47,true,swing-.18*run);end()
 P('M-48 -88L-28 -106L31 -101L54 -71L35 -8L47 41L-45 44L-34 -5Z',coal,ink,2)
 for(let j=0;j<3;j++){
  loc(0,-78+j*17,0,1-j*.059,1)
  P('M-42 -7L42 -4L39 26L12 36L-38 25Z',steel,ink,1.68)
  P('M-39 6L35 17L39 10L37 24L12 34L-38 24Z',shade,null);end()
 }
 P('M-43 -92L-18 -112L26 -112L51 -83L44 -60L19 -48L-36 -60Z',steel,ink,2)
 P('M-36 -88L-4 -75L13 -65L36 -67L22 -55L-34 -63Z',shade,null)
 stroke('M3 -87Q32 -74 46 -82M-6 -65L20 -57L39 -64',edge,3)
 P('M-14 -11L31 -9L41 78L8 89L-30 72Z','#226470',ink,1.7)
 stroke('M-20 62L4 79L34 71',gold,3)
 P('M0 -15L37 -9L55 70L25 82L-5 73Z',rust,ink,2)
 P('M5 -14L33 -10L48 67L25 75L1 68Z',coal,ink,1.55)
 for(let d of [-1,1]){
  loc(d*21,-3,0,d,d===1?.88:1)
  P('M7 0L25 -6L42 42L24 50L4 42Z',steel,ink,2)
  stroke('M9 10L27 6M7 27L34 22',shade,2);end()
 }
 P('M-43 -20L38 -13L43 -3L-42 -7Z',belt,ink,1.72)
 P('M-51 9L43 -9L43 1L-46 21Z',belt,ink,1.62);rect(-4,-18,25,15,blue);rect(0,-15,17,9,gold);rect(4,-13,10,5,belt)
 P('M-36 -94L30 -80L43 -58L28 -37L11 -26L-25 -50Z','#233e55',ink,1.93)
 stroke('M-26 -84L25 -73L37 -57L21 -38L11 -31L-18 -51','#dfad5f',3)
 loc(9,-58,-.26);oval(0,0,12,12,'#efbd6e');oval(5,-4,11,11,'#233e55');star(8,-5,6,ivory);end()
 loc(2,-135+breath);face(t,amp,strong,tilt-.08*run);end()
 let a=[],b=[]
 for(let i=0;i<=44;i++){
  let u=i/44,y=-108+breath+u*35+sin(u*8-t*3.48)*17*u,x=-12-165*u*wind
  a.push([x,y]);b.unshift([x-9*u,y+17+23*u+7*u*cos(u*9-t*3.48)])
 }
 poly([...a,...b],red,ink,1.9);line(a.slice(1,42),lit,2.1);line(b.slice(2,36),rust,6)
 P('M-37 -112Q-11 -116 16 -102Q30 -99 38 -110L46 -100Q37 -74 8 -79L-35 -93Z',red,ink,1.93)
 P('M-32 -96Q14 -85 27 -92L41 -99Q29 -79 8 -81Z',rust,null)
 stroke('M-29 -108Q18 -93 32 -101',rust,2.7)
 loc(-39,-78+breath);arm(t,.43+run*.85*wave,-.76-run*.8,false,0)
 P('M-37 14L-41 -17L-23 -37L17 -26L29 -8L7 9Z','#284761',ink,2)
 stroke('M-36 9L-36 -15L-20 -31L15 -22L25 -8',gold,3.8)
 P('M-34 -4Q-9 -8 19 6L12 21L-18 17L-35 11Z','#334d60',ink,1.75)
 stroke('M-32 5L10 15L15 10',gold,2.6)
 oval(11,-16,9,10,'#b5864e',ink,1.5);star(11,-16,8,ivory);end()
 end();end()
}
