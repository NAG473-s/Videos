import {c,createCanvas,use,W,H,step,sin,cos,abs,min,max,rand,grad,rect,oval,poly,line,loc,alpha,glow,end,star,P,stroke,path,pt,plane,vec,project,sizeAt,camera,pi,ivory,dark,gold,cyan,fire} from './ink.js'

// Five skies, painted at startup. Distant buildings and hills shift independently.
const skies=[
 ['#192c56','#417eac','#ffc47d','#ffe799','#b45347','#22465b','#176479','#6acbc5'],
 ['#2c214b','#96547f','#fc7a67','#ffd974','#90405a','#382749','#513751','#ff8e72'],
 ['#081530','#244273','#5eafc6','#ffe8cb','#425377','#122339','#123769','#3f96ba'],
 ['#130c30','#442052','#bd3d54','#ffa063','#632046','#1c1431','#222054','#76407e'],
 ['#3d3261','#bd7495','#ffbd88','#fff4bd','#af5766','#3b3a5b','#9c5974','#fed4a6']
]
const cache={}
function canvas(w,h,draw){
 const prior=c,layer=createCanvas(w,h)
 use(layer.getContext('2d'));draw();use(prior);return layer
}
function roof(x,y,s,lit,tower){
  loc(x,y,0,s)
  let a=lit?'#f0aa79':'#60415d',b=lit?'#ee8153':'#342840'
  rect(-35,-60,70,113,lit?'#ffc68d':'#4b3657')
  rect(4,-62,31,116,lit?'#c36150':'#271d37')
  if(tower){
    rect(-21,-167,42,118,lit?'#ffdd9c':'#604264')
    rect(2,-167,20,118,lit?'#c0614b':'#291937')
    rect(-29,-172,58,8,lit?'#ba564b':'#26182e')
    P('M-28 -172L-9 -196 0 -251 11 -197 29 -172Z',b,'#34213e',2)
    P('M-27 -172L-9 -196 0 -251 -3 -193 1 -172Z',a,null)
    rect(-2,-270,2,34,'#502343')
    star(0,-267,6,'#ffe898')
    for(let i of [-12,0,12]){
      rect(i-3,-154,6,21,'#2f1e41')
      rect(i-1,-150,3,14,'#ffc177')
    }
    for(let y of [-130,-110,-91])rect(-24,y,48,4,b)
  }
  P('M-54 -49L-10 -98 13 -98 52 -49 3 -60Z',b,'#3b213c',1.8)
  P('M-53 -49L-9 -98 1 -98 -5 -64Z',a,null)
  for(let i=0;i<5;i++)rect(-26+11*i,-40,4,15,rand(x+i)>.46?'#ffd880':'#331c39')
  rect(-36,-20,73,4,b)
  end()
}
function sea(i){
 const colors=skies[i], [sky,mid,base,light,hill,shadow,water,surf]=colors
 return canvas(2700,1460,()=>{
  rect(0,0,2700,901,grad(0,55,0,884,sky,sky,mid,base,light))
  for(let j=0;j<520;j++){
    let x=2700*rand(j),y=710*rand(j+1)
    if(j%17)oval(x,y,rand(j+7)*1.5,rand(j+7)*1.5,'#ffffecc9')
    else star(x,y,5*rand(j+1),ivory)
  }
  const X=i===3?1200:1590,Y=i===4?760:617
  glow(X,Y,446,base,.93)
  oval(X,Y,107,107,grad(0,Y-100,0,Y+100,ivory,light))
  if(i==3)oval(X+13,Y-28,102,102,'#412041')
  for(let j=0;j<35;j++){
   let x=rand(j+3)*2930-190,y=414+rand(61+j)*433
   loc(x,y,-.066,rand(j+21)*.78+.38)
   for(let k=0;k<23;k++){
    let a=k*13,v=rand(j*23+k)
    let h=4+sin(k/23*pi)*v*46
    oval(a,-h*.5,41+v*126,h*.72,base+'6b')
    oval(a+5,1,86+v*182,2.4,light+'c4')
   }
   end()
  }
  for(let k=0;k<2;k++){
   let ridge=[]
   for(let j=0;j<=197;j++){
    let y=795+47*k-(103*rand(4*j+k)+66*cos(j*.4))*min(1,abs((j-111)/29))
    ridge.push([j*14,y])
   }
   poly([...ridge,[2760,892],[0,892]],k==0?hill+'64':hill+'b4')
   line(ridge,light+'b2',1.6)
  }
  rect(0,866,2700,594,grad(0,862,0,1390,surf,water,shadow))
  for(let j=0;j<900;j++){
    let z=rand(j+31),x=rand(j+35)*2700,y=867+z*z*567
    let shine=abs(x-X)<175*rand(j+40)+27
    rect(x,y,7+rand(53+j)*97,1+z*2,shine?'#fff5bfbd':j%2?light+'74':water+'6d')
  }
  for(let j=0;j<11;j++){
   let x=210+215*j,y=871+rand(j+1)*85,r=rand(j+5)*.8+.4
   loc(x,y,0,r)
   P('M-23 0L28 0 15 7 -14 7Z',shadow,null);rect(-1,-33,1.3,36,shadow)
   P('M2 -32Q11 -15 20 -4H2Z',light,null);end()
  }
 })
}
function shore(i){
 return canvas(2900,1250,()=>{
  let col=skies[i],lit=i===0||i===4
  for(let j=0;j<80;j++){
   let x=j*38,weight=Math.min(1,abs(x-1640)/520)
   let y=825+rand(j+3)*56-160*weight,l=rand(j+5)*65
   if(x>1350&&x<1860)continue
   poly([[x-50,1100],[x-24,y-5],[x+42,y-10],[x+84,1120]],col[5])
   if(j%2)poly([[x-26,y],[x,y+42],[x-17,y+182]],col[4])
   for(let k=0;k<4;k++)roof(x+k*7,y-l+k*13,.65+rand(j*3+k)*.5,lit&&k%2,j%5===1&&k==0)
  }
  for(let j=0;j<35;j++){
   let x=j*87,y=920+rand(j+43)*55
   if(x>1400&&x<1850)continue
   roof(x,y,1.3+rand(j)*.6,lit&&j%3===0,j%8===7)
  }
 })
}
export function horizon(t,i,fly=0){
 const key='bg'+i
 if(!cache[key])cache[key]=[sea(i),shore(i)]
 const [sky,hills]=cache[key],dir=vec(0,0,-1).applyQuaternion(camera.quaternion)
 let shift=dir.x,cam=camera.position
 let u=sin(t*.19)*11
 loc(640,360,camera.rotation.z)
 let dy=max(-960,min(-576,-792+dir.y*385+fly*121))
 c.drawImage(sky,-1350-415*shift+u,dy)
 c.drawImage(hills,-1450-582*shift-cam.x*28,dy+168+cam.y*8+280*fly)
 end()
 if(i!==3){
  for(let j=0;j<9;j++){
   let x=(2000-j*25+rand(j)*87-(t*31)%1900)%1920-200
   let y=177+63*sin(j)+22*cos(t*.6+j)
   loc(x,y,-.18,.32+rand(j)*.45,.26+.47*abs(cos(t*4+j)))
   P('M-29 -11 Q-12 -17 0 -4 Q12 -23 27 -15 Q12 -15 0 3 Q-8 -7 -29 -11',i===0?dark:'#ffdfaf',null);end()
  }
 }
}
function ring(t){
 for(let n of [111,112,112.52,113.1,121,121.44,122.4,131.7,135,369,372.1,372.6,373.8,461,522.4,541.35]){
  let age=t-n
  if(age>0&&age<2.1)return 1.2*sin(12*age)*Math.exp(-1.3*age)
 }
 return 0
}
export function gong(t,x=-3.55,y=0,z=-.89){
 const p=vec(x,y,z),s=sizeAt(p)
 if(s<0||abs(project(p)[0]-640)>760+2.6*s)return
 plane(p)
 for(let sign of [-1,1]){
  loc(91*sign,0,0,sign,1)
  P('M-13 100L-10 -315H13L15 100Z','#382339',dark,2)
  rect(-10,-310,6,380,'#8e4642')
  for(let i of [-259,-172,-58]){rect(-14,i,31,14,'#ad5745');rect(-14,i+9,31,4,gold)}
  P('M-4 -224L-78 -300 -51 -299 4 -249Z','#923c33',dark,2)
  end()
 }
 P('M-145 -307L0 -352 143 -307 142 -291 -140 -291Z','#58253b',dark,3)
 P('M-162 -310L0 -376 162 -310 133 -307 1 -342 -138 -307Z','#9a4943',dark,2)
 stroke('M-155 -312L0 -374 153 -312',gold,3)
 rect(-118,-305,237,5,'#db6d46')
 loc(0,-298,ring(t)*.18)
 stroke('M0 0V50','#442638',7)
 oval(0,38,12,13,null,gold,3)
 P('M-59 160L-46 135Q-43 48 0 48Q40 48 46 135L59 160Z',grad(-53,100,54,121,'#7c3e3a','#f7a256','#e2883e','#804035','#311d35'),dark,3)
 P('M-44 133H45L49 142H-49ZM-60 151H60V163H-60Z','#ffd478',dark,1.8)
 oval(0,163,58,6,'#381e29',dark,2)
 star(0,101,28,'#69303a');star(0,101,19,gold)
 for(let j=-1;j<2;j++)oval(j*23,73+abs(j)*11,4,4,gold,dark)
 loc(0,159,-ring(t)*.49);oval(0,12,10,14,'#c16439',dark,2)
 stroke('M0 16V108','#a64237',4);P('M-3 100L-9 127 0 125 6 136 5 103Z','#f64630')
 end();end()
 end()
}
export function pier(t,i){
 let sun=i===0||i===4, color=sun?'#a9534a':i===1?'#563044':'#242138'
 // Curving roof tiles on the back of the watchtower.
 for(let j=-7;j<7;j++){
  const x=j*1.2,p=vec(x,0,-2.02)
  let scale=sizeAt(p)
  if(abs(project(p)[0]-640)>720+2*scale||scale<0)continue
  let top=(a,b)=>pt(x+a,.2-b*.66,-1.7-b)
  poly([top(0,0),top(1.2,0),top(1.2,1.6),top(0,1.6)],sun?'#974345':'#483451',dark,1.3)
  for(let k=0;k<5;k++)line([top(k*.24,0),top(k*.24,1.6)],sun?'#ed9363':'#785373',2)
 }
 for(let z of [-1.4]){
  for(let i=-6;i<6;i++){
   let x=1.6*i
   const post=(u,v)=>pt(x+u,v,z)
   poly([post(0,.7),post(1.61,.7),post(1.61,.58),post(0,.58)],'#3c2036')
   line([post(0,.7),post(1.61,.7)],sun?'#ffb673':'#c1706c',2)
   poly([post(-.07,0),post(.08,0),post(.08,.86),post(-.07,.86)],'#301f33')
   poly([post(-.09,.84),post(0,.96),post(.1,.84),post(0,.79)],'#fdaa45',dark)
  }
 }
 if(t<505||t>=542)gong(t)
 for(let k=0;k<9;k++){
  let z=-1.42+k*.39
  let a=(x,d)=>pt(x,0,z+d)
  poly([a(-12,0),a(12,0),a(12,.4),a(-12,.4)],k%2?color:sun?'#be614e':'#402741')
  line([a(-12,.01),a(12,.01)],sun?'#ed9968':'#694360',2.4)
  for(let j=0;j<14;j++){
   let x=rand(j+k*28)*12-6
   line([a(x,.13),a(x+.3+rand(j),.13)],'#ffb27444',1.4)
   if(j%5==1)line([a(x,0),a(x,.39)],dark,1)
  }
 }
 const e=(x,y)=>pt(x,y,2.04)
 poly([e(-12,0),e(12,0),e(12,-5),e(-12,-5)],'#201427')
 line([e(-12,-.14),e(12,-.14)],'#ac6552',3.3)
 for(let j=-6;j<=6;j++){
  const x=j*1.45
  line([e(x-.68,-.06),e(x,-.61),e(x+.68,-.06)],'#673446',7)
 }
}
