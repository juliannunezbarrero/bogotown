// Coches del tren de la Línea 1, hechos en código: caja roja con frente negro en V, franja clara, cuatro puertas dobles por lado,
// salón con bancas y barras, y en las cabinas el pupitre de mando bajo una tapa con bisagra (los trenes andan sin conductor; el
// mando manual es excepcional). Ejes del coche: x adelante, y arriba desde el riel, z a la derecha.
import {Batch} from './render.js'
import * as motor from './render.js'
import {LARGO_COCHE,ANCHO,ALTO,PISO,PUERTAS,VANO} from './metroLinea.js'
const {cos,sin,PI}=Math
const rojo='#c41e2c',rojoOscuro='#8f1520',negro='#1d2023',vidrio='#26343a',blanco='#eeeae0',dorado='#d4a542',gris='#6a7073',
 techoGris='#878d90',salon='#dfe1de',pisoSalon='#7b7f80',banca='#2a5fa8',barraColor='#e3b52b',faro='#fff6d8',ambar='#ffb43a'
const L=LARGO_COCHE/2,W=ANCHO/2,ALTO_PUERTA=PISO+2
// Perfil de la caja (z, y) del lado derecho, de abajo hacia arriba.
const perfil=[[W,.78],[W,3.3],[W-.22,3.72],[W-.85,ALTO],[0,ALTO]]
const f=(b,c,pts)=>b.face('solid',pts,c)
function caja(b,c,x0,x1,y0,y1,z0,z1){
 const p=(x,y,z)=>[x,y,z]
 f(b,c,[p(x0,y1,z0),p(x1,y1,z0),p(x1,y1,z1),p(x0,y1,z1)]);f(b,c,[p(x0,y0,z1),p(x1,y0,z1),p(x1,y0,z0),p(x0,y0,z0)])
 f(b,c,[p(x0,y0,z0),p(x1,y0,z0),p(x1,y1,z0),p(x0,y1,z0)]);f(b,c,[p(x1,y0,z1),p(x0,y0,z1),p(x0,y1,z1),p(x1,y1,z1)])
 f(b,c,[p(x1,y0,z0),p(x1,y0,z1),p(x1,y1,z1),p(x1,y1,z0)]);f(b,c,[p(x0,y0,z1),p(x0,y0,z0),p(x0,y1,z0),p(x0,y1,z1)])
}
// Un costado (lado m) entre x0 y x1, con los vanos de las puertas abiertos.
function costado(b,m,x0,x1,n){
 const z=m*W,cortes=[x0]
 for(const d of PUERTAS)if(d-VANO>x0&&d+VANO<x1)cortes.push(d-VANO,d+VANO)
 cortes.push(x1)
 const banda=(a,d,y0,y1,c,zz=z)=>f(b,c,[[a,y0,zz],[d,y0,zz],[d,y1,zz],[a,y1,zz]])
 for(let k=0;k+1<cortes.length;k++){
  const a=cortes[k],d=cortes[k+1],puerta=k%2===1
  banda(a,d,.78,.98,blanco);banda(a,d,.98,1.06,dorado)
  if(puerta){banda(a,d,ALTO_PUERTA,3.3,rojo);continue}
  banda(a,d,1.06,1.75,rojo);b.face(VIDRIO(),[[a,1.75,z],[d,1.75,z],[d,2.95,z],[a,2.95,z]],vidrio);banda(a,d,2.95,3.3,rojo)
  // Forro del salón por dentro: claro, con la banda de ventanas.
  if(n){banda(a,d,PISO,1.75,salon,z-m*.07);banda(a,d,2.95,3.45,salon,z-m*.07)}
 }
 // Remate redondeado del techo.
 for(let i=1;i<perfil.length-1;i++){
  const [z0,y0]=perfil[i],[z1,y1]=perfil[i+1]
  f(b,i===1?rojo:techoGris,[[x0,y0,m*z0],[x1,y0,m*z0],[x1,y1,m*z1],[x0,y1,m*z1]])
 }
}
// Hojas de las puertas de un lado: `h` -1 la hoja de atrás, 1 la de adelante. Se mueven a lo largo de x al abrir.
export function dibujarHojas(b,m,h){
 const z=m*(W+.012)
 for(const d of PUERTAS){
  const a=h<0?d-VANO:d,e=h<0?d:d+VANO
  f(b,rojo,[[a,PISO,z],[e,PISO,z],[e,ALTO_PUERTA,z],[a,ALTO_PUERTA,z]])
  b.face(VIDRIO(),[[a+.12,1.5,z+m*.006],[e-.12,1.5,z+m*.006],[e-.12,ALTO_PUERTA-.12,z+m*.006],[a+.12,ALTO_PUERTA-.12,z+m*.006]],vidrio)
  f(b,blanco,[[h<0?e-.05:a,PISO,z+m*.008],[h<0?e:a+.05,PISO,z+m*.008],[h<0?e:a+.05,ALTO_PUERTA,z+m*.008],[h<0?e-.05:a,ALTO_PUERTA,z+m*.008]])
 }
}
// Caja del coche. `cabina`: true si lleva la cabina en la punta de +x.
export function dibujarCoche(b,cabina,n=2){
 const x1=cabina?L-1.1:L,x0=-L
 for(const m of [-1,1])costado(b,m,x0,x1,n)
 // Bajo el piso: faldón, bogies y ruedas.
 caja(b,gris,x0+.3,x1-.3,.5,.78,-W+.08,W-.08)
 for(const c of [-L+3.4,L-3.4])if(c<x1){caja(b,negro,c-1.4,c+1.4,.2,.62,-1.2,1.2);if(n)for(const r of [-.9,.9])for(const m of [-1,1])caja(b,'#2b2b2b',c+r-.42,c+r+.42,.08,.62,m*.78-.06,m*.78+.06)}
 // Equipos del techo.
 if(n)for(const c of [-6,0,6])caja(b,techoGris,c-1.6,c+1.6,ALTO,ALTO+.28,-.8,.8)
 // Salón: piso, cielo raso, bancas, barras y luces.
 f(b,pisoSalon,[[x0,PISO,-W+.06],[x1,PISO,-W+.06],[x1,PISO,W-.06],[x0,PISO,W-.06]])
 // Placas del fuelle hasta la mitad del espacio entre coches, y piso de la cabina hasta la nariz: no se ve la vía por debajo.
 for(const x of cabina?[x0]:[x0,x1]){const e=x<0?-1:1;f(b,'#5f6364',[[x,PISO+.004,-.82],[x+e*.34,PISO+.004,-.82],[x+e*.34,PISO+.004,.82],[x,PISO+.004,.82]])}
 if(cabina){f(b,pisoSalon,[[x1,PISO,-W+.1],[x1+.82,PISO,-W+.1],[x1+.82,PISO,W-.1],[x1,PISO,W-.1]]);caja(b,negro,x1+.74,x1+.79,PISO,2.0,-W+.15,W-.15)}
 f(b,salon,[[x0,3.5,W-.08],[x1,3.5,W-.08],[x1,3.5,-W+.08],[x0,3.5,-W+.08]])
 if(n){
  const tramos=[[x0+.4,PUERTAS[0]-VANO-.15],[PUERTAS[0]+VANO+.15,PUERTAS[1]-VANO-.15],[PUERTAS[1]+VANO+.15,PUERTAS[2]-VANO-.15],[PUERTAS[2]+VANO+.15,PUERTAS[3]-VANO-.15],[PUERTAS[3]+VANO+.15,x1-.4]]
  for(const [a,d] of tramos)if(d-a>.6)for(const m of [-1,1]){
   caja(b,banca,a,d,PISO+.42,PISO+.5,m*(W-.55),m*(W-.07))
   caja(b,banca,a,d,PISO+.5,PISO+1.05,m*(W-.14),m*(W-.07))
  }
  if(n===2){
   for(const d of PUERTAS)for(const k of [-1,1])for(const m of [-1,1])caja(b,barraColor,d+k*(VANO+.12)-.025,d+k*(VANO+.12)+.025,PISO,3.5,m*(W-.6)-.025,m*(W-.6)+.025)
   for(const m of [-.55,.55])caja(b,barraColor,x0+.4,x1-.4,2.95,2.99,m-.02,m+.02)
   for(let x=x0+2;x<x1-1;x+=3.2)f(b,'#ffffff',[[x,3.49,-.35],[x+1.6,3.49,-.35],[x+1.6,3.49,.35],[x,3.49,.35]])
  }
 }
 // Fuelle de intercirculación en la punta de atrás (y adelante si no es cabina).
 for(const x of cabina?[x0]:[x0,x1]){
  const s=x<0?-1:1
  // Testero: la pared de la punta con el vano del pasillo, y el fuelle que lo une al coche vecino.
  caja(b,salon,x-.04,x+.04,PISO,3.5,-W+.06,-.78);caja(b,salon,x-.04,x+.04,PISO,3.5,.78,W-.06);caja(b,salon,x-.04,x+.04,3.15,3.5,-.78,.78)
  caja(b,rojo,x-.05,x+.05,.78,PISO,-W,W);caja(b,techoGris,x-.05,x+.05,3.5,ALTO,-W+.3,W-.3)
  for(const z of [-.82,.78])caja(b,negro,x,x+s*.32,PISO-.05,3.2,z,z+.04)
  caja(b,negro,x,x+s*.32,3.16,3.2,-.82,.82)
 }
 if(cabina)frente(b,x1,n)
}
// Frente negro en V con el borde rojo, faros, parabrisas y el letrero de destino.
function frente(b,x,n){
 // Frente casi plano, apenas tendido hacia atrás arriba (como los CRRC de Bogotá): marco rojo con un escudo negro de esquinas
 // redondeadas que abajo se cierra en V sobre el enganche; parabrisas arriba, dos luces y el destino, faros en diagonal sobre los
 // bordes de la V y el logo en el centro.
 const fondo=y=>.95-.3*(y-.78)/3.12
 const F=(z,y,d=0)=>[x+fondo(y)+d,y,z]
 // Costados de la cabina: del perfil de la caja al del frente.
 const ring=perfil.flatMap(([z,y])=>[[z,y]]),lados=[...ring,...ring.slice(0,-1).reverse().map(([z,y])=>[-z,y])]
 for(let i=0;i+1<lados.length;i++){
  const [z0,y0]=lados[i],[z1,y1]=lados[i+1]
  f(b,y0>3.7&&y1>3.7?techoGris:rojo,[[x,y0,z0],F(z0,y0),F(z1,y1),[x,y1,z1]])
 }
 f(b,gris,[[x,.78,-W],[x,.78,W],F(W,.78),F(-W,.78)])
 // Marco rojo alrededor del escudo.
 for(const m of [-1,1]){
  f(b,rojo,[F(m*1.3,.78),F(m*W,.78),F(m*W,3.3),F(m*1.3,3.3)])
  f(b,rojo,[F(m*1.3,3.3),F(m*W,3.3),F(m*(W-.22),3.72),F(m*1.22,3.62)])
  f(b,rojo,[F(0,.78),F(m*1.3,.78),F(m*1.3,1.35),F(m*.32,.86)])
  f(b,rojo,[F(0,.78),F(m*.32,.86),F(0,.86)])
 }
 f(b,rojo,[F(-1.22,3.62),F(1.22,3.62),F(W-.22,3.72),F(-(W-.22),3.72)])
 f(b,techoGris,[F(-(W-.22),3.72),F(W-.22,3.72),F(W-.85,ALTO),F(-(W-.85),ALTO)])
 // Escudo negro, con el parabrisas abierto en la parte de arriba (vidrio: desde el puesto se ve la vía).
 const d=.012
 f(b,negro,[F(-1.3,1.35,d),F(1.3,1.35,d),F(1.3,2.05,d),F(-1.3,2.05,d)])
 f(b,negro,[F(-1.3,1.35,d),F(-.32,.86,d),F(.32,.86,d),F(1.3,1.35,d)])
 for(const m of [-1,1])f(b,negro,[F(m*1.12,2.05,d),F(m*1.3,2.05,d),F(m*1.3,3.45,d),F(m*1.12,3.45,d)])
 f(b,negro,[F(-1.3,3.45,d),F(1.3,3.45,d),F(1.22,3.62,d),F(-1.22,3.62,d)])
 b.face(VIDRIO(),[F(-1.12,2.05,d),F(1.12,2.05,d),F(1.12,3.45,d),F(-1.12,3.45,d)],negro)
 // Filete rojo que bordea el escudo por dentro del marco.
 const e=.02
 for(const m of [-1,1]){
  f(b,rojo,[F(m*1.3,1.35,e),F(m*1.36,1.38,e),F(m*1.36,3.45,e),F(m*1.3,3.45,e)])
  f(b,rojo,[F(m*.32,.86,e),F(m*.3,.8,e),F(m*1.36,1.38,e),F(m*1.3,1.35,e)])
 }
 if(n){
  // Faros alargados sobre los bordes de la V, dos luces arriba, el destino y el logo.
  for(const m of [-1,1]){
   f(b,faro,[F(m*1.22,1.42,.025),F(m*1.06,1.34,.025),F(m*.98,1.5,.025),F(m*1.14,1.58,.025)])
   caja(b,faro,x+fondo(3.5)+.01,x+fondo(3.5)+.035,3.48,3.56,m*.06-.04,m*.06+.04)
  }
  const yd=3.3;b.face('solid',[F(-.32,yd-.06,.026),F(.32,yd-.06,.026),F(.32,yd+.06,.026),F(-.32,yd+.06,.026)],ambar)
  for(const [z0,z1,y0,y1] of [[-.14,-.1,1.08,1.28],[.1,.14,1.08,1.28],[-.1,0,1.2,1.28],[0,.1,1.2,1.28],[-.02,.02,1.12,1.24]])f(b,blanco,[F(z0,y0,.026),F(z1,y0,.026),F(z1,y1,.026),F(z0,y1,.026)])
  f(b,blanco,[F(-.16,.98,.026),F(.16,.98,.026),F(.16,1.03,.026),F(-.16,1.03,.026)])
 }
 // Faldón, enganche y franja plateada.
 caja(b,gris,x+.45,x+fondo(.6),.38,.78,-1,1)
 caja(b,'#c9ccce',x+fondo(.78),x+fondo(.78)+.02,.74,.8,-.5,.5)
 if(n)caja(b,'#1a1a1a',x+fondo(.6),x+fondo(.6)+.22,.48,.68,-.16,.16)
 // Franja negra de la ventanilla de la cabina, en los costados.
 for(const m of [-1,1])f(b,negro,[[x-1.05,1.06,m*(W+.006)],[x-.15,1.06,m*(W+.006)],[x-.15,3.25,m*(W+.006)],[x-1.05,3.25,m*(W+.006)]])
 // Cabina por dentro: pared de cabina abierta (pasillo central) y el pupitre bajo el parabrisas.
 // Cabina oscura, como en los trenes reales: desde afuera el parabrisas se ve negro.
 caja(b,'#2b3033',x-.08,x,PISO,3.45,-W+.07,-.55);caja(b,'#2b3033',x-.08,x,PISO,3.45,.55,W-.07);caja(b,'#2b3033',x-.08,x,3.15,3.45,-.55,.55)
 caja(b,'#1f2326',x+.02,x+.78,3.4,3.46,-W+.1,W-.1)
 caja(b,'#3a3f42',x+.15,x+.75,PISO,PUPITRE,-1.05,1.05)
 // Lo que queda bajo la tapa: pantalla, manipulador y botones.
 caja(b,'#1f4f7a',x+.32,x+.62,PUPITRE,PUPITRE+.02,-.7,-.1)
 caja(b,'#20262a',x+.3,x+.66,PUPITRE,PUPITRE+.015,.05,.85)
 caja(b,'#d9342b',x+.42,x+.5,PUPITRE+.015,PUPITRE+.05,.6,.68)
 caja(b,'#3fbf5a',x+.42,x+.5,PUPITRE+.015,PUPITRE+.05,.42,.5)
}
export const PUPITRE=PISO+1
// Manipulador de tracción y freno: gira sobre su base (en el pupitre) hacia adelante al acelerar y hacia atrás al frenar.
export function dibujarPalanca(b){
 caja(b,'#2b3033',-.05,.05,0,.04,-.05,.05)
 caja(b,negro,-.022,.022,0,.22,-.022,.022)
 caja(b,'#d9342b',-.04,.04,.2,.26,-.04,.04)
}
// Marcador de las casetas: rombo rojo con la M blanca que gira sobre la caseta y se ve desde lejos.
export function dibujarMarcador(b){
 const r=.9,h=1.1,P=[[r,0,0],[0,0,r],[-r,0,0],[0,0,-r]],A=[0,h,0],B=[0,-h,0]
 for(let i=0;i<4;i++){const p=P[i],q=P[(i+1)%4];f(b,i%2?rojo:'#e0303d',[A,q,p]);f(b,i%2?'#a3121e':rojo,[B,p,q])}
 for(const z of [-.2,.2])for(const [x0,x1,y0,y1] of [[-.42,-.3,-.35,.35],[.3,.42,-.35,.35],[-.3,-.05,.12,.3],[.05,.3,.12,.3],[-.07,.07,-.05,.18]])f(b,'#ffffff',[[x0,y0,z*1.05],[x1,y0,z*1.05],[x1,y1,z*1.05],[x0,y1,z*1.05]])
}
// Tapa del pupitre: placa con bisagra en el borde de adelante. El origen del dibujo es la bisagra; gira sobre z.
export function dibujarTapa(b){
 // Una cubierta con faldones que tapa pantalla, botones y manipulador; cerrada no deja ver nada del mando.
 caja(b,'#c7cbc9',-.62,0,.26,.3,-1.07,1.07)
 for(const z of [-1.07,1.03])caja(b,'#c7cbc9',-.62,0,0,.3,z,z+.04)
 caja(b,'#c7cbc9',-.62,-.58,0,.3,-1.07,1.07)
 caja(b,rojo,-.5,-.12,.3,.305,-.5,.5)
 caja(b,'#2b3033',-.36,-.26,.305,.31,-.12,.12)
}
// Caseta de activación: módulo de control con techo, ventanilla y el letrero rojo.
export function dibujarCaseta(b){
 caja(b,'#d8d6cf',-1.1,1.1,0,2.5,-.8,.8)
 caja(b,'#5f6669',-1.25,1.25,2.5,2.65,-.95,.95)
 caja(b,vidrio,-.7,.7,1.15,2.1,.8,.83)
 caja(b,'#9b7a55',-.8,.8,.95,1.02,.8,1.05)
 caja(b,rojo,-1.1,1.1,2.66,3.25,-.06,.06)
 // Pantalla y botón grande en la ventanilla.
 caja(b,'#1f4f7a',-.3,.1,1.25,1.6,.84,.85)
 caja(b,'#3fbf5a',.3,.5,1.3,1.5,.84,.88)
}
// Vidrio ahumado de ventanas, puertas y parabrisas: deja ver la ciudad desde el salón y la vía desde la cabina.
let vidrioListo=false
const VIDRIO=()=>vidrioListo?'vidrioMetro':'solid'
export function armar(T,mats){
 if(!mats.vidrioMetro)motor.addMat?.('vidrioMetro',null,{transparent:true,opacity:.38,depthWrite:false,side:T.DoubleSide,envMap:mats.env,combine:T.MixOperation,reflectivity:.14,specular:0x5a5f63,shininess:70})
 vidrioListo=!!mats.vidrioMetro
 const montar=(fn)=>{const g=new T.Group(),b=new Batch(g,false);fn(b);b.finish();for(const o of g.children){o.castShadow=true;o.receiveShadow=true;o.matrixAutoUpdate=true}return g}
 return {
  cabina:montar(b=>dibujarCoche(b,true)),medio:montar(b=>dibujarCoche(b,false)),
  hojas:[-1,1].map(m=>[-1,1].map(h=>montar(b=>dibujarHojas(b,m,h)))),
  tapa:montar(dibujarTapa),palanca:montar(dibujarPalanca),caseta:montar(dibujarCaseta),marcador:montar(dibujarMarcador)
 }
}
export {cos,sin,PI}
