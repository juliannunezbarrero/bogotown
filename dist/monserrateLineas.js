// Teleférico y funicular de Monserrate: ejes, marcha, andenes y viaje a bordo. Módulo puro, sin dibujo.
// En cada línea, t es el avance en planta desde la estación de abajo y d la distancia a la derecha del que sube.
// Como en viajeTM.js, se entra caminando por la puerta abierta, se camina adentro en marcha y se baja en la otra estación.
import {tr} from './idioma.js'
import {teleferico,funicular} from './monserrateComun.js'
import {riel,FUNICULAR,TELEFERICO,vacios} from './monserrateLineasDatos.js'
const {abs,cos,floor,hypot,max,min,sin,PI}=Math
const linea=(a,b,off)=>{
 const l=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,x=a[0]-v*off,z=a[1]+u*off
 return {x,z,u,v,l,xz:(t,d)=>[x+u*t-v*d,z+v*t+u*d],td:(X,Z)=>[(X-x)*u+(Z-z)*v,(Z-z)*u-(X-x)*v]}
}
// El trazo de OSM es el cable occidental: el eje entre los dos carriles va 2,75 m a su derecha.
export const CARRIL=2.75
export const T=linea(teleferico.abajo,teleferico.arriba,CARRIL),F=linea(funicular.abajo,funicular.arriba,0)
const suave=x=>{const t=max(0,min(1,x));return t*t*(3-2*t)}

// ---------- Cotas ----------
// Del piso de la cabina al cable portante. En la pilona el cable se apoya a 17,5 m del suelo.
export const COLGANTE=6.9,PILONA={t:TELEFERICO.pilona,y:598}
const [tb,tt]=TELEFERICO.coche,[pb,ptop]=TELEFERICO.piso
export function cable(t){
 const abajo=t<PILONA.t,[a,ya,b,yb]=abajo?[tb,pb+COLGANTE,PILONA.t,PILONA.y]:[PILONA.t,PILONA.y,tt,ptop+COLGANTE],s=(t-a)/(b-a)
 return ya+(yb-ya)*s-4*(abajo?18:.15)*s*(1-s)
}
// El carro rueda sobre la zapata de la pilona: sin quiebre en la marcha.
const pisoCabina=t=>{
 const w=1-suave(abs(t-PILONA.t)/16);if(!w)return cable(t)-COLGANTE
 let y=0;for(let k=-3;k<=3;k++)y+=cable(t+2*k);return cable(t)*(1-w)+y/7*w-COLGANTE
}
export const cotaRiel=t=>{const i=max(0,min(riel.length-2,floor(t)));return riel[i]+(riel[i+1]-riel[i])*(t-i)}
// Cruce a mitad de camino: los dos vagones van colgados del mismo cable y siempre se encuentran ahí.
export const CRUCE=(FUNICULAR.coche[0]+FUNICULAR.coche[1])/2
export const desvio=t=>1.75*(1-suave((abs(t-CRUCE)-16)/18))
const pisoVagon=(t,q)=>{const a=cotaRiel(q-3.4),b=cotaRiel(q+3.4);return (a+b)/2+FUNICULAR.alza+(t-q)*(b-a)/6.8}

// ---------- Marcha ----------
export const VIAJE={teleferico:150,funicular:140},ESPERA=16
const ARRANQUE=9
function avance(s,total){const v=1/(total-ARRANQUE);s=max(0,min(total,s));return s<ARRANQUE?v*s*s/2/ARRANQUE:s>total-ARRANQUE?1-v*(total-s)**2/2/ARRANQUE:v*(s-ARRANQUE/2)}
const crear=(id,L,coche,medio,ancho,puertas,vano)=>{
 const q={id,L,coche,medio,ancho,puertas,vano,total:VIAJE[id],arriba:false,marcha:-1,reloj:0,apertura:1,coches:[]}
 for(const k of [0,1])q.coches.push({q,k,t:0,d:0,y:0,m:0})
 colocar(q);return q
}
function colocar(q){
 const f=q.marcha<0?+q.arriba:q.arriba?1-avance(q.marcha,q.total):avance(q.marcha,q.total)
 for(const c of q.coches){
  const p=c.k?1-f:f;c.t=q.coche[0]+(q.coche[1]-q.coche[0])*p
  if(q.id==='teleferico'){c.d=c.k?CARRIL:-CARRIL;c.y=pisoCabina(c.t);c.m=0}
  else{c.d=(c.k?1:-1)*desvio(c.t);c.y=pisoVagon(c.t,c.t);c.m=pisoVagon(c.t+1,c.t)-c.y}
 }
}
// medio largo y medio ancho del salón; centros de las puertas a lo largo y medio vano.
export const tel=crear('teleferico',T,TELEFERICO.coche,1.8,1,[0],.52),fun=crear('funicular',F,FUNICULAR.coche,4.15,1.06,[-3.1,-1.05,1.05,3.1],.5)
export const lineas=[tel,fun]
// El vagón se inclina con la vía: lo que mide a lo largo se acorta en planta.
const largoEn=c=>1/hypot(1,c.m)
const pisoCoche=(c,t)=>c.y+(t-c.t)*c.m

// ---------- Andenes ----------
// Losas: [línea, t0, t1, d0, d1, cota en t0, cota en t1].
const A=TELEFERICO.piso[0],B=TELEFERICO.piso[1],vb=t=>pisoVagon(t,FUNICULAR.coche[0]),va=t=>pisoVagon(t,FUNICULAR.coche[1]),R=FUNICULAR.rellano
// Escalera del patio a los andenes de abajo, por el callejón entre las dos casas. [x,z,cota,medio ancho]
let losas=[],salidas=[]
export const cintas=[]
function cinta(puntos){
 cintas.push(puntos)
 for(let i=1;i<puntos.length;i++){
  const [x,z,y,w]=puntos[i-1],[X,Z,H]=puntos[i],l=hypot(X-x,Z-z),L=linea([x,z],[X,Z],0)
  losas.push([L,-.3,l+.3,-w,w,y-.3*(H-y)/l,H+.3*(H-y)/l,y,H])
 }
}
export const EXIT_T=611.4
export function preparar(altura){
 if(losas.length)return
 const pie=([x,z])=>altura(x,z)+.25,p1=T.xz(-3,2.6),p2=T.xz(4.3,.94),p3=T.xz(16.6,0),u=.378
 const y2=pie(p2),yb=t=>y2+(A-y2)*(t-4.3)/12.3
 cinta([[...p1,pie(p1),1.1],[...p2,y2,1.1],[...p3,A,1.35]])
 // Ramal al funicular, entre la esquina de la casa y la espalda de la estación.
 const q1=T.xz(15.1,-.6),q2=T.xz(15.1,-6.2),q3=F.xz(8.6,2.6)
 cinta([[...q1,yb(15.1),.95],[...q2,(yb(15.1)+vb(8.6))/2,.95],[...q3,vb(8.6),.95]])
 // Desde la puerta del corredor sigue el camino de piedra de la cumbre, a lo largo de t=612.
 const sy=pie(T.xz(612,6))
 losas.push([T,16.4,25.4,-1.56,1.56,A,A],[T,16.4,19.4,-4.6,4.6,A,A],
  [F,3.6,14.4,1.3,3.1,vb(3.6),vb(14.4)],
  [T,613.2,622,-1.56,1.56,B,B],[T,619,626.7,-4.15,4.15,B,B],[T,619,626.7,4.1,6.45,B,B],[T,613.1,619.1,4.3,6.45,sy,B],[T,EXIT_T,613.2,4.5,6.45,sy,sy],
  [F,622.2,FUNICULAR.remate+.1,-3.1,-1.3,va(622.2),va(FUNICULAR.remate+.1)],[F,FUNICULAR.remate,637.7,-8.9,-1.2,R,R])
 salidas=[[...p1,1.7,pie(p1)],[...T.xz(612,6.4),1.6,sy],[...F.xz(635.8,-9.2),1.9,R]]
}
export const losasEstacion=()=>losas
// Muros que cortan una losa: [línea, t0, t1, d0, d1, cota].
const muros=[[T,619,621,4.02,4.3,B],[T,623.6,626.7,4.02,4.3,B],[T,612.8,619,4.2,4.4,B]]
// Volúmenes cerrados de las estaciones de arriba (plantas de OSM en el eje de su línea).
export const macizos=[[T,626.9,641.2,-4.4,4.3,600,622],[T,613,641.2,6.7,15.3,590,622],[F,637.9,663,-2.4,6.4,570,592],[F,633.9,663,6.4,31,565,592]]
const enRect=(L,t0,t1,d0,d1,x,z,r=0)=>{const [t,d]=L.td(x,z);return t>t0-r&&t<t1+r&&d>d0-r&&d<d1+r?[t,d]:null}

// ---------- A bordo ----------
let bordo=null,plantado=null
const abiertas=q=>q.marcha<0&&q.apertura>.8
// Lado del andén de cada coche: adentro en el teleférico; a la derecha abajo y a la izquierda arriba en el funicular.
export const lado=c=>c.q===tel?(c.k?-1:1):c.t>CRUCE?-1:1
function salon(c,x,z,r=0){const [t,d]=c.q.L.td(x,z);return abs(t-c.t)<c.q.medio*largoEn(c)-r&&abs(d-c.d)<c.q.ancho-r?t:null}
function umbral(c,x,z){
 if(!abiertas(c.q))return null
 const [t,d]=c.q.L.td(x,z),e=(d-c.d)*lado(c)
 return e>c.q.ancho-.06&&e<c.q.ancho+.42&&c.q.puertas.some(p=>abs(t-c.t-p*largoEn(c))<c.q.vano*largoEn(c))?t:null
}
// Pisos a la mano en un punto: el más cercano a la cota y. `c` es el coche, si es uno.
function apoyo(x,z,y,tope=.45){
 let m=tope+1e-6,r=null
 const probar=(h,c)=>{if(abs(h-y)<m){m=abs(h-y);r={y:h,c}}}
 for(const q of lineas)for(const c of q.coches){
  if(bordo?.c!==c&&!abiertas(q)||bordo&&bordo.c!==c&&bordo.c.q===q)continue
  const s=salon(c,x,z),e=s??umbral(c,x,z);if(e!==null)probar(pisoCoche(c,e),c)
 }
 if(bordo&&!abiertas(bordo.c.q))return r
 for(const [L,t0,t1,d0,d1,y0,y1] of losas){const q=enRect(L,t0,t1,d0,d1,x,z);if(q)probar(y0+(y1-y0)*(q[0]-t0)/(t1-t0),null)}
 return r
}
const RUEDA=Array.from({length:8},(_,i)=>[cos(i*PI/4),sin(i*PI/4)])
const cajaDe=puntos=>({x0:min(...puntos.map(p=>p[0])),x1:max(...puntos.map(p=>p[0])),z0:min(...puntos.map(p=>p[1])),z1:max(...puntos.map(p=>p[1]))})
const ZONAS=[cajaDe([[2945,7692],[2985,7735]]),cajaDe([T.xz(606,-14),T.xz(645,-14),T.xz(645,19),T.xz(606,19)]),cajaDe([F.xz(612,-14),F.xz(666,-14),F.xz(666,34),F.xz(612,34)])]
const cercaEstacion=(x,z)=>ZONAS.some(c=>x>c.x0&&x<c.x1&&z>c.z0&&z<c.z1)
export const capa={
 // La caja sigue al jugador que va a bordo; quieto en tierra, sólo cuentan las tres estaciones.
 x0:2940,x1:3530,z0:7240,z1:7740,solo:true,
 piso(x,z,y){return bordo||cercaEstacion(x,z)?apoyo(x,z,y)?.y??null:null},
 choca(x,z,r,y){
  if(!bordo&&!cercaEstacion(x,z))return false
  const en=apoyo(x,z,y)
  if(en){
   for(const [L,t0,t1,d0,d1,h] of muros)if(!bordo&&abs(y-h)<1.5&&enRect(L,t0,t1,d0,d1,x,z,r))return true
   return RUEDA.some(([a,b])=>{
    const X=x+a*r*.8,Z=z+b*r*.8
    return !apoyo(X,Z,en.y,.62)&&!(!bordo&&salidas.some(([sx,sz,sr,h])=>hypot(X-sx,Z-sz)<sr&&abs(en.y-h)<.6))
   })
  }
  if(bordo)return true
  if(macizos.some(([L,t0,t1,d0,d1,a,b])=>y>a&&y<b&&enRect(L,t0,t1,d0,d1,x,z,r)))return true
  // Desde el terreno: ni al foso ni por debajo de una escalera; se entra por donde los pisos empalman.
  if(vacios.some(([l,t0,t1,d0,d1])=>enRect(l==='T'?T:F,t0,t1,d0,d1,x,z,r)))return !salidas.some(([sx,sz,sr])=>hypot(x-sx,z-sz)<sr)
  return losas.some(([L,t0,t1,d0,d1,y0,y1])=>{const q=enRect(L,t0,t1,d0,d1,x,z,r*.5);if(!q)return false;const h=y0+(y1-y0)*(q[0]-t0)/(t1-t0)-y;return h>.45&&h<3})
 },
 camara(x,z,r,ojos){
  if(bordo)return salon(bordo.c,x,z,r)===null
  return cercaEstacion(x,z)&&macizos.some(([L,t0,t1,d0,d1,a,b])=>ojos>a&&ojos<b&&enRect(L,t0,t1,d0,d1,x,z,r))
 },
 techo:()=>bordo?1.95:Infinity,
 abordo:()=>{if(!bordo)return null;return bordo.y},
 // Mueve los coches y, con ellos, a quien va adentro.
 llevar(p,dt,cota){
  bordo=null;plantado=null
  if(cota!==null&&cota!==undefined){
   for(const q of lineas)for(const c of q.coches){
    const t=salon(c,p.x,p.z);if(t===null||abs(pisoCoche(c,t)-cota)>.6)continue
    const [,d]=q.L.td(p.x,p.z);bordo={c,t:(t-c.t)/largoEn(c),d:d-c.d,y:pisoCoche(c,t)}
   }
   if(!bordo&&cercaEstacion(p.x,p.z))for(const [L,t0,t1,d0,d1] of losas)if((L===T||L===F)&&enRect(L,t0,t1,d0,d1,p.x,p.z))plantado=L===F?fun:tel
  }
  for(const q of lineas)mover(q,dt,p)
  if(!bordo)return null
  const {c,t,d,y}=bordo,T1=c.t+t*largoEn(c),[x,z]=c.q.L.xz(T1,c.d+d),h=pisoCoche(c,T1),r=[x-p.x,h-y,z-p.z]
  p.x=x;p.z=z;bordo.y=h
  return r
 },
 letrero(p){
  const q=bordo?.c.q??plantado;if(!q)return null
  const falta=max(0,Math.ceil(q.marcha<0?q.reloj:q.total-q.marcha)),nombre=q===tel?tr('Teleférico de Monserrate'):tr('Funicular de Monserrate')
  if(q.marcha<0)return nombre+' · '+(q.apertura>.8?tr('Puertas abiertas'):tr('En marcha'))
  if(!bordo)return nombre+' · '+tr('Llega en {t}',{t:reloj(falta)})
  return nombre+' · '+((bordo.c.k===0)!==q.arriba?tr('Subiendo'):tr('Bajando'))+' · '+reloj(falta)
 }
}
const reloj=s=>floor(s/60)+':'+String(s%60).padStart(2,'0')
export {tr}
function mover(q,dt,p){
 const dentro=bordo?.c.q===q,espera=plantado===q
 if(q.marcha>=0){
  // Si alguien espera en el andén, el recorrido vacío va al doble.
  q.marcha+=dt*(espera?2:1)
  if(q.marcha>=q.total){q.marcha=-1;q.arriba=!q.arriba;q.reloj=ESPERA;q.apertura=0}
  colocar(q);return
 }
 // Con gente en el umbral no se cierra. Recién abordado sale pronto; con alguien en el andén, aguarda un poco más.
 const enPuerta=(dentro||espera)&&q.coches.some(c=>umbral(c,p.x,p.z)!==null)
 if(dentro&&!q.conGente)q.reloj=min(q.reloj,4)
 if(espera&&!q.conEspera)q.reloj=max(q.reloj,12)
 q.conGente=dentro;q.conEspera=espera
 q.reloj-=dt
 if(enPuerta&&q.reloj<2)q.reloj=2
 const abrir=q.reloj>1.4
 q.apertura=max(0,min(1,q.apertura+(abrir?1:-1)*dt/1.2))
 if(q.reloj<=0&&q.apertura<=0)q.marcha=0
}
export const aBordo=()=>bordo
// Para fotos y pruebas: pone una línea a tantos segundos de haber salido. Quien va adentro avanza con su coche.
export function adelantar(id,segundos){const q=lineas.find(q=>q.id===id);q.apertura=0;q.marcha=max(0,min(q.total-.1,segundos))}
