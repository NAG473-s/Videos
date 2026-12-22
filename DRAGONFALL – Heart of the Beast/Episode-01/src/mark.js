import {loc,end,star,rect,grad,label,gold,ivory,dark,line,P,glow} from './ink.js'
export function logo(x,y,s=1){
 loc(x,y,0,s)
 let fill=grad(0,-96,0,49,'#fffae7','#fff8d2','#ffb04e','#d93828')
 label('DRAGONFALL',0,-20,130,fill,'Noto Serif Display','center',-3,dark)
 label('HEART OF THE BEAST',0,78,35,ivory,'Noto Sans','center',10,dark)
 for(let i of [-1,1]){
  loc(0,0,0,i,1)
  P('M285 77L447 75L331 80Z',gold,null)
  star(302,77,13,gold);star(453,75,7,ivory);end()
 }
 star(-344,-59,21,ivory,.27);glow(-344,-59,57,'#ff8931',.58);end()
}
