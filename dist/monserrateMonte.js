// Matorral de la ladera de Monserrate: helechos, chusque, matas y árboles jóvenes a 25 m a cada lado del sendero y del
// riel, y bajo el cable. Son las matas y árboles de arborizacion.js, con sus materiales, en losetas de 48 m que existen
// sólo cerca del jugador y en dos niveles de detalle: 6 triángulos por mata de cerca y 4 de lejos.
// Los árboles grandes del bosque son de las celdas (source/monserrate/celdas.mjs).
import {arborizacion,arbustoOnce} from './arborizacion.js'
import {Batch} from './render.js'
import * as senda from './monserrateSendero.js'
import {T as L1,F as L2,PILONA,COLGANTE,cable,desvio} from './monserrateLineas.js'
import {FUNICULAR} from './monserrateLineasDatos.js'
const {abs,ceil,floor,hypot,max,min,sin}=Math
export const LOSETA=48
const ANCHO=25,PASO=1.75
const azar=(a,b,k)=>{const s=sin(a*127.1+b*311.7+k*74.7)*43758.5453;return s-floor(s)}
// Sendero cada 4 m, para saber a qué distancia queda cada mata y cuál es la losa que tiene al lado.
const cubos=new Map(),R=32,clave=(i,j)=>i*4096+j
for(let s=30;s<senda.LARGO-2;s+=4){const [x,z]=senda.punto(s),k=clave(floor(x/R),floor(z/R));if(!cubos.has(k))cubos.set(k,[]);cubos.get(k).push([x,z,s])}
function junto(x,z){
 let m=ANCHO+3,r=null;const i=floor(x/R),j=floor(z/R)
 for(let a=i-1;a<=i+1;a++)for(let b=j-1;b<=j+1;b++)for(const q of cubos.get(clave(a,b))??[]){const d=hypot(x-q[0],z-q[1]);if(d<m){m=d;r=q}}
 return r&&[m,r[2]]
}
const enMirador=s=>senda.ensanches.some(([a,b])=>s>a-9&&s<b+9)
// Lo que nace en un punto: [alto, ancho relativo, tono, clase], o null. `libre(x,z,r)` descarta pisos, predios y plazas.
function nace(x,z,i,j,altura,libre){
 const q=junto(x,z),[t,d]=L2.td(x,z),riel=t>24&&t<FUNICULAR.boca+30?abs(d):99,[a,b]=L1.td(x,z),cab=a>30&&a<604?abs(b):99
 const ds=q?max(0,q[0]-senda.MEDIO):99,dr=max(0,riel-3),cerca=min(ds,dr,cab<11?6:99)
 if(cerca>ANCHO)return null
 // Más cerrado junto al camino; hacia afuera se abre en manchas y lo toma el bosque de las celdas.
 const mancha=.5+.5*sin(x*.071+1.7*sin(z*.053))*sin(z*.083+1.3*sin(x*.047)),n=k=>azar(i,j,k)
 // Antes de las registradoras son jardines: prado con matas sueltas.
 const jardin=q&&q[1]<senda.REGISTRADORAS-8&&ds<=dr
 if(n(1)>(jardin?.2:cerca<7?.97:cerca<14?.62+.3*mancha:.3+.42*mancha))return null
 const g=n(2)
 let alto,ancho=1.3,tono=null,clase='mata'
 if(cerca<2.2){alto=.55+.75*n(3);ancho=1.9;clase='helecho'}
 else if(g<.13){alto=2.3+1.9*n(3);ancho=.8;tono=[1.16,1.12,.72];clase='chusque'}
 else if(g<.42){alto=.8+.8*n(3);ancho=1.75;clase='helecho'}
 else if(g>.955&&cerca>5.5){alto=4+4.5*n(3);clase='arbol'}
 else alto=1.3+(cerca<8?1.5:2.9)*n(3)
 // Paso de cabinas, vía, miradores y vista a la ciudad desde la losa.
 const y=altura(x,z),r=alto*.55*ancho
 // Junto a la vía sólo lo bajo, y nunca donde pasa el vagón.
 const bajo=alto<1.5
 if(riel<(bajo?1.6+desvio(t):3.1)+r||cab<5.5&&y+alto>cable(a)-COLGANTE-3||hypot(a-PILONA.t,b)<5+r)return null
 if(ds<99){
  if(senda.sobreSendero(x,z,.45+r*.8))return null
  const losa=senda.losa(q[1]);if(y<losa-.4)alto=min(alto,enMirador(q[1])?losa+.55-y:ds<7?losa+1.7-y:99)
  if(alto<.45)return null
 }
 return libre(x,z,r,bajo)?[alto,ancho,tono,clase,y]:null
}
// Lote que recibe caras relativas al terreno y las sube a su cota, como hace asentar() con las celdas.
function posado(b,altura){
 const p={face:(m,q,c,uv,n)=>b.face(m,q.map(v=>[v[0],v[1]+altura(v[0],v[2]),v[2]]),c,uv,n)}
 p.rod=(...a)=>Batch.prototype.rod.apply(p,a);p.box=(...a)=>Batch.prototype.box.apply(p,a)
 return p
}
export const loseta=(x,z)=>[floor(x/LOSETA),floor(z/LOSETA)]
export function dibujarMonte(b,i,j,nivel,altura,libre){
 const arboles=[],suelo=posado(b,altura),n=ceil(LOSETA/PASO);let matas=0
 for(let a=0;a<n;a++)for(let c=0;c<n;c++){
  const u=i*n+a,v=j*n+c,x=i*LOSETA+(a+.12+.76*azar(u,v,8))*LOSETA/n,z=j*LOSETA+(c+.12+.76*azar(u,v,9))*LOSETA/n
  const q=nace(x,z,u,v,altura,libre);if(!q)continue
  const [alto,ancho,tono,clase,y]=q
  if(clase==='arbol'){arboles.push([x,z,alto,[3,4,3][u%3<0?0:u%3],[11,6,12][abs(v)%3]]);continue}
  // En ladera el pie se hunde lo que baja el terreno bajo media mata.
  const w=alto*.5*ancho,cae=max(abs(altura(x+w,z)-altura(x-w,z)),abs(altura(x,z+w)-altura(x,z-w)))*.5
  const lote={face(m,p,col,uv,nn){
   b.face(m,p.map(k=>[x+(k[0]-x)*ancho,k[1],z+(k[2]-z)*ancho]),tono?teñir(col,tono):clase==='helecho'?teñir(col,[.86,1,.74]):col,uv,nn)
  }}
  mata(lote,x,z,alto,y+.1-min(cae,alto*.45),nivel);matas++
 }
 if(arboles.length)arborizacion(suelo,[[],[],[],arboles,[],[],[],[]],nivel)
 return {matas,arboles:arboles.length}
}
// De lejos basta el racimo de cuatro triángulos; el brote lateral, que son dos más, sólo se ve de cerca.
function mata(b,x,z,h,y,nivel){
 let caras=0
 arbustoOnce(nivel===2?b:{face:(...a)=>{if(++caras<=2)b.face(...a)}},x,z,h,y)
}
const memo=new Map()
function teñir(c,t){
 if(Array.isArray(c))return c.map(k=>teñir(k,t))
 const k=c+'/'+t[2];let v=memo.get(k)
 if(v===undefined)memo.set(k,v=[16,8,0].reduce((a,s,i)=>a|min(255,Math.round((c>>s&255)*t[i]))<<s,0))
 return v
}
// Losetas que tocan alguna de las tres franjas.
export function losetas(){
 const s=new Set(),poner=(x,z,r)=>{for(let a=floor((x-r)/LOSETA);a<=floor((x+r)/LOSETA);a++)for(let c=floor((z-r)/LOSETA);c<=floor((z+r)/LOSETA);c++)s.add(a+','+c)}
 for(let k=30;k<senda.LARGO-2;k+=12)poner(...senda.punto(k).slice(0,2),ANCHO+2)
 for(let t=24;t<FUNICULAR.boca+30;t+=12)poner(...L2.xz(t,0),ANCHO+3)
 for(let t=30;t<604;t+=12)poner(...L1.xz(t,0),11)
 return [...s].map(k=>k.split(',').map(Number))
}
