// Letreros dibujados pieza por pieza, sin fuentes: reemplaza a fillText en los atlas de los centros comerciales y a <text>
// en las fichas de source/edificios_foto (source/centrosRevisados/logos.mjs). Parte de las letras de almacenesMarcas.js y
// agrega cifras, tildes, signos y los remates de los rótulos con serifa.
import {arco,cinta,letra,minuscula} from './almacenesMarcas.js'
const {max,min}=Math
const mueve=(l,x,y)=>l.map(p=>p.map(([a,b])=>[a+x,b+y]))
// Remates: extremos de los astiles, en fracción del ancho, abajo y arriba.
const remates={A:[[0,1],[]],B:[[0],[0]],D:[[0],[0]],E:[[0],[0]],F:[[0],[0]],H:[[0,1],[0,1]],I:[[0],[0]],K:[[0,1],[0,1]],L:[[0],[0]],M:[[0,1],[0,1]],N:[[0],[0,1]],P:[[0],[0]],R:[[0,1],[0]],T:[[.5],[]],U:[[],[0,1]],V:[[],[0,1]],Y:[[.5],[0,1]]}
function cifra(c,w,h,g){
 const e=g/2,C=(...p)=>cinta(p,g),ovalo=(a,b,n=18)=>arco(w/2,h/2,w/2,h/2,a,b,n)
 switch(c){
  case '0':return [w,cinta([...arco(w/2,h-w/2,w/2,w/2,0,180,8),...arco(w/2,w/2,w/2,w/2,180,360,8)],g,true)]
  case '1':return [w*.5,C([0,h*.76],[w*.4,h],[w*.4,-e])]
  case '2':return [w,C(...arco(w/2,h-w/2,w/2,w/2,170,-30,8),[0,0],[w+e,0])]
  case '3':return [w,[...C([0,h],[w*.92,h],[w*.42,h*.58]),...C([w*.42,h*.58],...arco(w/2,h*.29,w/2,h*.29,80,-150,9))]]
  case '4':return [w,C([w*.74,-e],[w*.74,h],[0,h*.26],[w+e,h*.26])]
  case '5':return [w,C([w*.94,h],[w*.12,h],[w*.04,h*.52],...arco(w/2,h*.31,w/2,h*.31,95,-150,9))]
  case '6':return [w,[...cinta(arco(w/2,h*.3,w/2,h*.3,0,360,12).slice(0,-1),g,true),...C([w*.78,h+e*.5],[w*.1,h*.5])]]
  case '7':return [w,C([-e*.4,h],[w,h],[w*.32,-e])]
  case '8':return [w,[...cinta(arco(w/2,h*.76,w*.42,h*.24,0,360,12).slice(0,-1),g,true),...cinta(arco(w/2,h*.27,w/2,h*.27,0,360,12).slice(0,-1),g,true)]]
  case '9':return [w,[...cinta(arco(w/2,h*.7,w/2,h*.3,0,360,12).slice(0,-1),g,true),...C([w*.9,h*.5],[w*.22,-e*.5])]]
  case 'O':return [w,cinta(ovalo(0,345,23),g,true)]
  case 'C':return [w*.95,cinta(ovalo(42,318),g)]
  case 'G':return [w*.98,[...cinta([...ovalo(42,330),[w*.94,h*.46]],g),[[w*.54,h*.46-e],[w*.94+e,h*.46-e],[w*.94+e,h*.46+e],[w*.54,h*.46+e]]]]
  case 'Q':return [w,[...cinta(ovalo(0,345,23),g,true),...C([w*.58,h*.26],[w+e,-e])]]
  case 'X':return [w,[...C([0,-e],[w,h+e]),...C([0,h+e],[w,-e])]]
  case 'Z':return [w,C([0,h],[w,h],[0,0],[w+e,0])]
 }
}
function menor(c,w,x,g){
 const e=g/2,C=(...p)=>cinta(p,g)
 switch(c){
  case 'x':return [w*.9,[...C([e,0],[w*.9-e,x]),...C([e,x],[w*.9-e,0])]]
  case 'z':return [w*.86,C([0,x-e],[w*.8,x-e],[e,e],[w*.86,e])]
  case 'q':{const [a,l]=minuscula('a',w,x,g);return [a,[...l,[[w-g,-x*.42],[w,-x*.42],[w,x],[w-g,x]]]]}
  case 'v':return [w*.92,[[[0,x],[g*1.12,x],[w*.46+g*.55,0],[w*.46-g*.55,0]],[[w*.92-g*1.12,x],[w*.92,x],[w*.46+g*.55,0],[w*.46-g*.55,0]].reverse()]]
  case 'j':return [g,[[[0,0],[g,0],[g,x],[0,x]],...C([e,0],[e,-x*.25],[-g,-x*.36]),[[0,x*1.18],[g,x*1.18],[g,x*1.18+g],[0,x*1.18+g]]]]
 }
 return minuscula(c,w,x,g)
}
const signos={'.':g=>[g,[[0,g]]],'·':(g,h)=>[g,[[h*.42,h*.42+g]]],',':g=>[g,[[-g*.7,g]]],"'":(g,h)=>[g*.8,[[h*.72,h]]],'’':(g,h)=>[g*.8,[[h*.72,h]]],':':(g,h)=>[g,[[0,g],[h*.5,h*.5+g]]],'!':(g,h)=>[g,[[0,g],[g*1.7,h]]],'|':(g,h)=>[g*.6,[[0,h]]]}
/** Piezas de un renglón: {ancho,piezas:[[x,y],…]} con y hacia arriba, desde x=0 y apoyado en la línea base.
 *  em es el tamaño de la letra; negrita, serifa y aire (separación extra) siguen al rótulo que se dibuja. */
export function trazar(texto,em,{negrita=false,negra=false,serifa=false,aire=0,inclina=0}={}){
 const g=em*(negra?.19:negrita?.15:serifa?.075:.088),H=em*.716,x=em*.519,a=em*.075+aire,W=em*.70-g,piezas=[];let u=0
 for(const cruda of texto){
  const [c,...marcas]=cruda.normalize('NFD')
  if(/\s/.test(c)){u+=em*.28+aire;continue}
  let ancho,l,alto=H
  if(signos[c]){const [w,f]=signos[c](g,H);ancho=w;l=f.map(([p,q])=>[[0,p],[w,p],[w,q],[0,q]])}
  else if(c==='-'||c==='–'){ancho=em*.28;l=[[[0,H*.36],[ancho,H*.36],[ancho,H*.36+g*.9],[0,H*.36+g*.9]]]}
  else if(c==='+'){ancho=em*.5;l=[[[0,H*.4],[ancho,H*.4],[ancho,H*.4+g],[0,H*.4+g]],[[ancho/2-g/2,H*.1],[ancho/2+g/2,H*.1],[ancho/2+g/2,H*.85],[ancho/2-g/2,H*.85]]]}
  else if(c==='/'){ancho=em*.3;l=cinta([[0,0],[ancho,H]],g*.8)}
  else if(/[0-9COGQXZ]/.test(c)){const w=/[0-9]/.test(c)?em*.5-g*.5:W;const [n,f]=cifra(c,w,H-g,g);ancho=n+g;l=mueve(f,g/2,g/2)}
  else if(/[A-Z&]/.test(c)){
   const [n,f]=letra(c,W,H-g,g,W*.48);ancho=n+g;l=mueve(f,g/2,g/2)
   if(serifa&&remates[c])for(const [i,v] of remates[c].entries())for(const t of v){const m=g/2+t*n,y=i?H-g*.55:0;l.push([[m-g*1.35,y],[m+g*1.35,y],[m+g*1.35,y+g*.55],[m-g*1.35,y+g*.55]])}
  }else{const [n,f]=menor(c,em*.56,x,g);ancho=n;l=f;alto=/[bdfhklt]/.test(c)?x*1.42:x}
  for(const m of marcas){
   const o=ancho/2,y=alto+g*.5
   if(m==='\u0301')l.push([[o-g*.4,y],[o+g*.5,y],[o+g*1.4,y+g*1.5],[o+g*.2,y+g*1.5]])
   else if(m==='\u0303')l.push(...cinta([[o-g*1.5,y+g*.2],[o-g*.6,y+g*.9],[o+g*.6,y+g*.3],[o+g*1.5,y+g*1]],g*.7))
   else if(m==='\u0308')for(const d of [-1.1,.3])l.push([[o+d*g,y],[o+(d+.8)*g,y],[o+(d+.8)*g,y+g*.8],[o+d*g,y+g*.8]])
  }
  piezas.push(...mueve(l,u,0));u+=ancho+a-(c==='L'?em*.07:c==='c'?em*.045:0)
 }
 return {ancho:max(0,u-a),piezas:inclina?piezas.map(p=>p.map(([m,n])=>[m+n*inclina,n])):piezas}
}
const estilo=g=>{const f=g.font,em=+(/(\d+(?:\.\d+)?)px/.exec(f)?.[1]??10);return [em,{negrita:/bold|[6-9]00/.test(f),serifa:/Georgia|Times|(^|[^-])serif/.test(f)&&!/sans/.test(f),inclina:/italic/.test(f)?.2:0,aire:parseFloat(g.letterSpacing)||0}]}
export const medirLetrero=(g,t)=>trazar(t,...estilo(g)).ancho
/** Lo mismo que g.fillText(t,x,y,tope), con las letras de este módulo. */
export function letrero(g,t,x,y,tope=Infinity){
 const [em,o]=estilo(g),{ancho,piezas}=trazar(t,em,o),k=min(1,tope/(ancho||1)),X=x-(g.textAlign==='center'?ancho*k/2:g.textAlign==='right'||g.textAlign==='end'?ancho*k:0),Y=y+(g.textBaseline==='middle'?em*.36:g.textBaseline==='top'?em*.74:0)
 g.beginPath()
 // Todas las piezas giran hacia el mismo lado: donde se traslapan no queda hueco.
 for(const p of piezas){const s=p.reduce((r,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return r+a*d-b*c},0);for(const [i,[a,b]] of (s<0?[...p].reverse():p).entries())i?g.lineTo(X+a*k,Y-b):g.moveTo(X+a*k,Y-b);g.closePath()}
 g.fill()
}
