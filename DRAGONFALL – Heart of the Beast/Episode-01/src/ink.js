import {createCanvas,Path2D} from '@napi-rs/canvas'
import * as T from 'three'
export {T,createCanvas}
export const W=1280,H=720,pi=Math.PI, {sin,cos,pow,abs,min,max,sqrt}=Math
export const clamp=x=>min(1,max(0,x)), smooth=x=>clamp(x)**2*(3-2*clamp(x)),mix=(a,b,x)=>a+(b-a)*x
export const step=(t,a,b)=>smooth((t-a)/(b-a)), rand=n=>{const f=sin(n*123.45+.036)*45989.1;return f-Math.floor(f)}
export const ink='#100e24',gold='#ffd679',cream='#fff0cd',hot='#ff4368', mint='#5ffff1'
export let c
export function use(ctx){c=ctx;c.lineJoin='round';c.lineCap='round'}
const paths=new Map()
export function path(d,f,s,w=1){
 let p=paths.get(d);if(!p){p=new Path2D(d);if(paths.size<1200)paths.set(d,p)}
 if(f){c.fillStyle=f;c.fill(p)} if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}
}
export function line(pts,s,w=1,f,close=false){
 c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);if(close)c.closePath()
 if(f){c.fillStyle=f;c.fill()} if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke()}
}
export const poly=(ps,f,s,w)=>line(ps,s,w,f,true)
export function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
export function oval(x,y,rx,ry,f,s,w=1,angle=0){
 c.beginPath();c.ellipse(x,y,abs(rx),abs(ry),angle,0,2*pi)
 if(f){c.fillStyle=f;c.fill()} if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke()}
}
export function loc(x=0,y=0,r=0,s=1,h=s){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,h)}
export function end(){c.restore()}
export function grad(x1,y1,x2,y2,...cols){let g=c.createLinearGradient(x1,y1,x2,y2);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
export function glow(x,y,r,col,a=1){
 c.save();c.globalAlpha*=a;c.globalCompositeOperation='screen'
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(.24,col+'85');g.addColorStop(1,col+'00');rect(x-r,y-r,2*r,2*r,g);end()
}
export function star(x,y,r,col,rot=0){
 loc(x,y,rot,r);path('M0 -1 L.105 -.13 .78 0 .11 .12 0 1 -.11 .12 -.78 0 -.11 -.12Z',col);end()
}
export function label(s,x,y,size,color=cream,font='Noto Serif Display',align='center',space=0,stroke=null){
 c.save();c.font='bold '+size+'px "'+font+'"';c.textAlign=align;c.textBaseline='middle'
 c.letterSpacing=space+'px';if(stroke){c.lineWidth=size*.085;c.strokeStyle=stroke;c.strokeText(s,x,y)}
 c.fillStyle=color;c.fillText(s,x,y);c.restore()
}
export const scene=new T.Scene(),camera=new T.PerspectiveCamera(33,W/H,.05,180)
export function cameraAt(x,y,z,lookX,lookY,lookZ,roll=0,fov=33){
 camera.fov=fov;camera.updateProjectionMatrix();camera.position.set(x,y,z)
 camera.lookAt(lookX,lookY,lookZ);camera.rotateZ(roll);camera.updateMatrixWorld()
}
export function project(p){
 const v=p.clone().project(camera)
 return [(1+v.x)*W/2,(1-v.y)*H/2]
}
export const vec=(x,y,z=0)=>new T.Vector3(x,y,z),pt=(x,y,z)=>project(vec(x,y,z))
export function sizeAt(p){return H*.5*camera.projectionMatrix.elements[5]/(-p.clone().applyMatrix4(camera.matrixWorldInverse).z)}
export function plane(p,rot=0,scale=1){let [x,y]=project(p);loc(x,y,rot+camera.rotation.z,scale*sizeAt(p)/100)}
export function bone(parent,x=0,y=0,z=0){
 const b=new T.Bone();parent.add(b);b.position.set(x,y,z);return b
}
export function world(b,x=0,y=0,z=0){return b.localToWorld(vec(x,y,z))}
export const dark='#100f21', ivory='#fff4d6', fire='#ff5422', cyan='#83fff5', sun='#ffcb6b'
export const P=(d,f,s=dark,w=1.35)=>path(d,f,s,w)
export const stroke=(d,color=dark,w=1)=>path(d,null,color,w)
export const pulse=(t,a,b,d,e)=>step(t,a,b)-step(t,d,e)
export function alpha(a){c.save(); c.globalAlpha*=clamp(a)}
export const beat=t=>.5+.5*max(sin(t*pi*1.72),sin(t*pi*1.72-1.42))**9
export function dust(t,red=false,n=61){
 for(let i=0;i<n;i++){
   let wind=rand(i)*30+23,x=(1530+1554*rand(157+i)-t*wind%1510)%1500-80
   let y=841-(rand(970+i)*1000+t*(8+20*rand(i)))%920+19*cos(t*1.14+i)
   let r=(.8+.6*sin(3*t+i))*rand(i)*3.1
   if(i%11==0)glow(x,y,7*r,red?fire:gold,.39)
   oval(x,y,r*.54,r*1.2,i%5?red?'#ff8c43':cream:mint,null,0,t+i)
 }
}
export function vignette(amount=.65){
 alpha(amount)
 const g=c.createRadialGradient(627,319,197,641,373,789)
 g.addColorStop(0,'#09042800');g.addColorStop(.55,'#0e03292e');g.addColorStop(1,'#080316e8')
 rect(0,0,W,H,g);end()
}
