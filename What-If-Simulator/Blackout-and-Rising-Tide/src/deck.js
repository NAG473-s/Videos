const bg="#061329"
import {c,pi,sin,cos,abs,min,max,path,loc,end,oval,line,poly,rect,star,grad,glow,P,stroke,dark,ivory,gold,cyan,fire,step,alpha,label,rand,clamp,mix,dust,vignette} from './ink.js'
import {acid,red,blue,yellow,txt,block,paper,runner,closeActor} from './actors.js'
import {sky,car,ferry,streak} from './harbor.js'
export function hero(role,t,u,voice=0,lucky=false){
 let dead=role==='Z',chief=role==='C',s=dead?6.55:chief?5.5:5.07
 sky(t,120*sin(t*.4))
 if(dead){rect(0,0,1280,720,'#183d42bd');glow(650,330,680,'#8dc426',.69)}
 else if(chief){ferry(t,440);rect(0,0,1280,720,'#07142650')}
 else{
  rect(0,468,1280,252,'#535568')
  for(let i=0;i<18;i++)runner((lucky?1:101)+i,1330-((i*102+95*t)%1450),492+i%4*58,123+i%4*48,t)
 }
 let d=chief?sin(t*3)*6:dead?sin(t*5)*14:sin(t*11)*14
 loc((chief?855:794)+sin(t*2)*22-40*u,332+d,-.05+.053*sin(t*2),s*(1+.14*u)*(dead||chief?-1:1),s*(1+.14*u))
 closeActor(role,t,voice,lucky?0:chief?.46:.28,lucky?.83:0);end()
 if(!chief&&!lucky)streak(t)
 if(chief){
  rect(42,186,310,40,bg);txt('HARBOR CONTROL',62,206,21,blue,'left',3)
  block('MARA',167,276,237,62,paper)
  for(let i=0;i<37;i++){let h=5+voice*(10+70*rand(i)*abs(sin(t*16+i*9)));rect(49+i*7,392-h/2,4,h,cyan)}
  oval(326,205,5,5,red)
 }
}
