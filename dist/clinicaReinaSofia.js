// Clínica Reina Sofía, Avenida Calle 127 con Carrera 21. En el marco propio, s corre por la Calle 127 hacia el
// oriente y d sale hacia la calle: a la derecha, el edificio de piedra; a la izquierda, el blanco escalonado.
import {planta,rect,bloque,cara,ventanal,escribe,trazo,tono,semilla,con,sol,vid} from './clinicasPiezas.js'
const q=planta([-1450,-2930.4],[-1395.8,-2944.2]),en=p=>p.map(([s,d])=>q(s,d))
const PIEDRA=0xcfc8bb,JUNTA=0xb4ada0,MADERA=0x6b4535,BLANCO=0xe9e7e0,AZUL=0x4c72ad,VERDE=0x5d7a56,OSC=0x2b2f33
const blanco=[[-59.6,-39.2],[-59.5,-47.7],[-.1,-47.7],[-.1,-.1],[-1,-.1],[-.9,-10.1],[-7.9,-10.3],[-7.8,-12.2],[-14.8,-12.2],[-14.9,-14.2],[-21.9,-14.2],[-21.8,-18.1],[-28.8,-18.2],[-28.8,-22.2],[-35.7,-22.2],[-35.6,-26.2],[-39.8,-26.2],[-39.6,-30.1],[-43.7,-30.1],[-43.7,-32.7],[-50.6,-32.7],[-50.6,-35.7],[-54.6,-35.7],[-54.5,-39.2]]
const piedra=(k,H,y0=4.3)=>{if(k.n<2)return;for(let y=y0;y<H;y+=1.3)k.pa(sol,JUNTA,0,y,k.L,.025,.015);for(let x=2.6;x<k.L-1;x+=2.6)k.pa(sol,JUNTA,x,y0,.025,H-y0,.015)}
// Marquesina de madera que abraza dos pisos de ventanas.
function marcoMadera(k,x,y,w,h,vuelo,pisos=2){
 for(const [a,b,c,e] of [[x-.3,y-.3,w+.6,.3],[x-.3,y+h,w+.6,.3],[x-.3,y,.3,h],[x+w,y,.3,h]])k.cu(sol,MADERA,a,b,c,e,0,vuelo)
 for(let j=0;j<pisos;j++){const Y=y+.1+j*(h-1.6);ventanal(k,x+.1,Y,w-.2,1.5,.06,tono(semilla(x,j,k.giro)),1.5,1.5,0xe2e2dc)}
 if(pisos>1)k.pa(con,PIEDRA,x,y+1.65,w,h-3.3,.12)
}
// Hoja de dos alas verdes y dos azules que acompaña el nombre.
function hoja(k,x,y,e,d){
 const ala=(a,b,c,col)=>{for(let i=1;i<3;i++)k.cara3(col,[[0,0],[a[0],a[1]],[b[0],b[1]],[c[0],c[1]]].filter((_,j)=>j===0||j===i||j===i+1).map(([u,v])=>k.P(x+u*e,y+v*e,d)))}
 ala([-.12,.38],[-.5,.62],[-.42,.1],0x2f4f93);ala([-.4,.04],[-.52,-.42],[-.1,-.3],0x3d7fb5);ala([.42,.12],[.62,.6],[.08,.42],0x7db540);ala([.1,-.32],[.56,-.4],[.4,.06],0x3f9c57)
}
function nombre(k,x,y,W,d){ // W: ancho total con el emblema
 const h=W*.105
 hoja(k,x+h*.75,y+h*.45,h*1.25,d);escribe(k,'Clínica',x+h*1.75,y,W*.33,h,h*.2,0x34508c,d);escribe(k,'Reina Sofía',x+h*1.75+W*.375,y,W*.44,h,h*.115,0x6780ad,d)
}
function* sur(k){ // Calle 127, de occidente a oriente
 const {n,L}=k
 if(!n){k.pa(vid,0x6e7a7e,2,14.6,L-4,1.5,.05);k.pa(vid,0x6e7a7e,2,10.6,L-4,1.5,.05);k.pa(vid,0x8b9a9c,1,.4,L-2,3,.05);return}
 piedra(k,18.5)
 // Primer piso: vitrinas entre columnas de piedra.
 k.pa(sol,OSC,.6,.1,L-1.2,3.75,.02)
 const N=10,e=L/N;for(let i=0;i<N;i++)if(i!==2)ventanal(k,i*e+.6,.2,e-1.1,3.3,.05,i%4===1?0xb4c4c3:0x8b9c9d,e-1.1,3.3,0x44494c)
 for(let i=0;i<=N;i++)k.cu(con,PIEDRA,Math.max(0,Math.min(L-.9,i*e-.45)),-.1,.9,4.1,0,.35)
 k.cu(con,PIEDRA,0,3.95,L,.35,0,.35)
 // Ventanal azul y marquesina negra: debajo queda la farmacia, que es un local de la ciudad (d[6]).
 ventanal(k,2*e+.3,4.4,e+.4,5.2,.06,0x4d6f86,2,1.75,0x8fa3ab);k.cu(sol,OSC,2*e-.4,3.6,e+2,.4,0,2.2)
 yield
 // Ventanas pequeñas del segundo piso y marcos de madera de los dos últimos.
 for(const x of [.5,1.35,4.45,6.6,8.3])marcoMadera(k,x*e,7.3,1.6,1.7,.22,1)
 for(let i=0;i<9;i++)marcoMadera(k,1.6+i*5.95,i%3===1?14:10.4,4.4,i%3===1?1.9:5.5,.4,i%3===1?1:2)
 yield
 for(let i=1;i<9;i+=3)marcoMadera(k,1.6+i*5.95,10.4,4.4,1.8,.4,1)
 nombre(k,L*.545,5.1,14.5,.06)
}
function cuerpoOriente(k,sello){ // costado sobre la Carrera 21
 const {n,L}=k,x=L/2
 if(!n){k.pa(vid,0x6e7a7e,x-2.4,6.4,4.8,7,.05);return}
 piedra(k,18.5);k.cu(con,PIEDRA,1.3,4.1,L-2.6,12,0,.75);marcoMadera({...k,cu:(m,c,a,y,w,h,d0,d1)=>k.cu(m,c,a,y,w,h,d0+.75,d1+.75),pa:(m,c,a,y,w,h,d)=>k.pa(m,c,a,y,w,h,d+.75)},x-2.5,6.3,5,7.2,.45)
 k.pa(vid,0x9db7ba,1.3,16.1,L-2.6,.9,.72)
 for(const a of [1.6,5.4,9.2]){k.pa(sol,0x3b3d3f,a,.1,3,3,.05);k.pa(con,sello?0x6f706e:0xc4bdb0,a+.1,.1,2.8,sello?2.9:2.3,.07)}
 if(sello)nombre(k,.9,17.15,11.4,.06)
}
function* dibujar(C){
 const {n}=C,B=(r,H,m,t,f,o)=>bloque(C,r,-.3,H,m,t,f,o)
 B(rect(q,0,-47.7,28,-14),15.2,[con,PIEDRA],0x7d9a52,(k,i)=>{if(i===3||!n)return;for(let j=0;j<4;j++)ventanal(k,1.5,1.6+j*3.5,k.L-3,1.5,.05,0x66757a,2.6,1.5,0xd4d2cb)},[2]);yield
 B(rect(q,0,-14,55.9,0),18.6,[con,PIEDRA],0xd9d8d2,(k,i)=>{if(i===1)cuerpoOriente(k,true);if(i===0&&n)for(let j=0;j<4;j++)ventanal(k,1.5,2+j*4,20,1.6,.05,0x66757a,2.5,1.6,0xd4d2cb)});yield
 yield* sur(cara(C,q(0,0),q(55.9,0)));yield
 B(rect(q,22.4,-42.5,56.4,-22.6),18.6,[con,PIEDRA],0xe6e5e0,(k,i)=>{if(i===1)return cuerpoOriente({...k,L:k.L},false);if(!n)return;for(let j=0;j<4;j++)ventanal(k,1.5,2+j*4,k.L-3,1.6,.05,0x66757a,2.5,1.6,0xd4d2cb)});yield
 // Vestíbulo de vidrio entre los dos cuerpos.
 B(rect(q,28,-22.6,54.6,-14),15.8,[vid,0x4f6f92],0x5a6d78,(k,i)=>{
  if(i!==1||!n)return
  const L=k.L
  ventanal(k,0,12.4,L,3.4,.04,0x6f97b8,1.45,3.4,0xd5dcde);k.pa(con,0xe6e8e6,.1,7.8,L-.2,4.6,.06);k.pa(con,0x5b3b2f,0,4.6,L,3.2,.05)
  for(const x of [1.6,3.8,6])k.pa(vid,0x6b8a98,x,5.6,.9,1.3,.08)
  k.cu(sol,OSC,-1.2,3.9,L+2.4,.55,0,2.6);ventanal(k,.3,.1,L-.6,3.7,.06,0x6d7879,2,3.7,0x9ba3a4)
  nombre(k,1.3,9.8,6.2,.08)
 },[0,2,3]);yield
 for(const [a,b,c,e,h,col] of [[31,-39,42,-28,2.6,0xe9e8e4],[36,-12,49,-3,2.2,0xe9e8e4],[6,-44,16,-36,2.4,0xdedcd4]])bloque(C,rect(q,a,b,c,e),a<20?15.2:18.6,(a<20?15.2:18.6)+h,[con,col],0xf0efeb)
 yield
 // Edificio blanco: el frente en dientes, con tres fajas de vidrio azul que doblan cada esquina.
 B(en(blanco),16.6,[con,BLANCO],VERDE,(k,i)=>{
  const {L}=k,frente=i>3
  for(const y of [5.7,9.4,13.1]){k.pa(vid,AZUL,frente?0:1.5,y,frente?L:L-3,1.45,.04);if(n===2)for(let x=1.75;x<L-.4;x+=1.75)k.pa(sol,0x3a5d94,x,y,.05,1.45,.06)}
  if(!frente||!n)return
  k.pa(con,0xc9c6bd,0,-.1,L,.4,.04)
  if(L>6){k.pa(sol,0x4a4e4f,.8,.3,L-1.6,2.9,.03);k.pa(vid,0x55666b,1,.9,L-2,2.2,.05);if(n===2)for(let x=1.6;x<L-1.2;x+=1.15){k.cu(sol,0x9a5a3e,x-.24,.05,.48,.45,.25,.72);k.cu(sol,0x3f6135,x-.22,.5,.44,1.15,.27,.7)}}
 },[1,2]);yield
 bloque(C,rect(q,-24,-26,-17,-18.5),16.6,19,[con,0xdcdad3],0xf0efeb)
 if(!n)return
 // Bahías azules y ambulancia de la entrada, sobre el andén interior de la Calle 127.
 const g=cara(C,q(0,3),q(40,3)),suelo=(c,x,w,d0,d1,y)=>g.li(sol,c,[[x,y,d1],[x+w,y,d1],[x+w,y,d0],[x,y,d0]])
 for(const x of [14.5,21.5,28.5]){suelo(0x2f6fa8,x,5.6,.1,2.5,.235);suelo(0xe8e8e2,x+5.65,.12,.1,2.5,.24);if(n===2){suelo(0xe8e8e2,x+2.4,.7,1,1.15,.24);suelo(0xe8e8e2,x+2.6,.14,.7,1.6,.24)}}
 // Señal «Acceso clínica», azul, junto a la esquina.
 const t=cara(C,q(43,5.2),q(44.6,5.2));for(const v of [t,cara(C,q(44.6,5.1),q(43,5.1))]){v.pa(sol,0x2b2f68,0,2,1.6,1.25,.05);escribe(v,'Acceso',.3,2.75,1,.24,.05,0xf0f0ec,.07);escribe(v,'clínica',.3,2.35,1,.24,.05,0xf0f0ec,.07)}
 t.va(0x2b2f68,[.12,0,0],[.12,2.1,0],.06)
}
export const reinaSofia={nombre:'Clínica Reina Sofía',predios:[1247504717,2025506603],celda:'-6_-11',centro:q(10,-15),alto:[18,22],vuelo:7,dibujar,
 ambulancias:[[...q(8.5,4.3),q.giro-Math.PI/2,0x2f3f8f]],
 libre(x,z){const [s,d]=q.inv(x,z);return s>0&&s<56&&d>-1&&d<3.5}}
