// Cascada de tres antorchas para el malabarista del semáforo (vendedores.js). Todo sale del reloj: cada pulso lanza una mano,
// alternadas, y la clava vuela VUELO pulsos hasta la otra; el resto del ciclo de tres va en la mano.
const {abs,cos,floor,max,min,round,sin,PI}=Math
export const CLAVAS=3,PULSO=.5,VUELO=2.2
// Altura del lanzamiento: la que da la gravedad para ese tiempo de vuelo.
export const ALTO=9.8*(VUELO*PULSO)**2/8
const suave=v=>v*v*(3-2*v)
// Dónde va la clava i: {mano, w}. Con w en 0..1 vuela de `mano` a la otra; con w=-1 la sostiene `mano`. 0 derecha, 1 izquierda.
export function clava(i,t,o={}){
 const n=t/PULSO+i,k=floor(n/3),f=n-3*k,lanza=((3*k-i)%2+2)%2
 if(f<VUELO){o.mano=lanza;o.w=f/VUELO}else{o.mano=1-lanza;o.w=-1}
 return o
}
// Pose de una mano: `fuera` va de 0, donde lanza, a 1, donde recibe; `sube` es 1 al lanzar y 0 en lo más bajo.
export function pose(mano,t,o={}){
 const s=((t/PULSO-mano)%2+2)%2,r=VUELO-1
 o.fuera=s<r?suave(s/r):1-suave(min(1,(s-r)/(2-r)))
 o.sube=.5+.5*cos(PI*s)
 return o
}
export const azar=(x,z)=>{let h=Math.imul(round(x)^0x9e3779b1,0x85ebca6b)^Math.imul(round(z)+7919,0xc2b2ae35);h^=h>>>15;h=Math.imul(h,0x27d4eb2f);return (h^h>>>13)>>>0}
// Cualquier cruce con semáforo y vía ancha puede tener malabarista, pero sólo un turno de cada cuatro y no siempre en
// el mismo acceso. Los turnos van con la hora real, y cada cruce cambia a su momento: así se rotan por la ciudad.
export const TURNO=8*60e3
export function conMalabarista(l,ahora=Date.now()){
 if(l.peatonal||l.cruce?.salida||!(l.ancho>=3))return false
 const cruce=azar(l.cruce?.x??l.x,l.cruce?.z??l.z)
 const turno=floor(ahora/TURNO+(cruce>>>8)%97/97)
 return azar(cruce%99991,turno)%4===0&&azar(l.x+turno%997,l.z)%2===0
}
// El primer carro que llega a la línea l por su calzada: {a, frente} en metros antes de la línea, {la} hacia la derecha.
export function primero(l,lista,alcance=16){
 let mejor=null
 for(const a of lista){
  if(!a||a.tomado||a.obj&&!a.obj.visible||abs(a.nivel||0)>.7)continue
  const dx=a.x-l.x,dz=a.z-l.z,al=-(dx*l.u+dz*l.v),la=dz*l.u-dx*l.v
  if(al<-1||al>alcance+3||abs(la)>l.ancho||sin(a.a)*l.u-cos(a.a)*l.v<.9)continue
  const frente=al-(a.ride?1:(a.contorno?.largo??2.24)-(a.contorno?.centro??0))
  if(frente<alcance&&(!mejor||frente<mejor.frente))mejor={a,frente,la}
 }
 return mejor
}
// Balanceo mientras lanza: la cadera va de lado a lado cada dos pulsos, baja en cada uno y gira. `fuerza` de 0 a 1.
export function baile(t,fuerza,o={}){
 const w=PI*t/(2*PULSO)
 o.x=.085*sin(w)*fuerza;o.y=(.03+.03*cos(2*PI*t/PULSO))*fuerza;o.ry=.2*sin(w+.6)*fuerza
 return o
}
// ---- Acto y colecta. Medidas sobre la línea l: `al`, metros antes de ella; `la`, metros hacia el andén derecho.
// PRISA: al devolverse va trotando, porque ya casi cambia el semáforo.
export const PASO=2.3,PRISA=3.1,BOCANADA=3.7,PIDE=1.2,MINIMO=2.8,MARGEN=.7
const leve=a=>a.ride||a.tipo==='moto'||a.tipo==='bike',medio=a=>a.contorno?.ancho??(leve(a)?.42:.95),largo=a=>leve(a)?1.05:a.contorno?.largo??2.24
export const enLinea=(l,al,la)=>[l.x-l.u*al-l.v*la,l.z-l.v*al+l.u*la]
const respecto=(l,x,z)=>{const dx=x-l.x,dz=z-l.z;return [-(dx*l.u+dz*l.v),dz*l.u-dx*l.v]}
// Al caminar pasa de lado junto a una moto: ahí el aire es menor.
// ¿Hay un carro encima de ese punto? `menos` es el que se está atendiendo.
function ocupadoPor(l,lista,al,la,menos,aire=.24){
 for(const a of lista){
  if(!a||a===menos||a.obj&&!a.obj.visible||abs(a.nivel||0)>.7)continue
  const [A,L]=respecto(l,a.x,a.z)
  if(abs(A-al)<largo(a)+aire&&abs(L-la)<medio(a)+aire)return true
 }
 return false
}
// La ventanilla de un carro {a, frente, la}: primero la del andén; si ahí hay otro carro pegado, la del conductor.
export function ventanilla(l,lista,c,lados=[1,-1]){
 for(const lado of lados){
  const al=c.frente+min(1.75,largo(c.a)),la=c.la+lado*(medio(c.a)+.48)
  if(la<-l.ancho+.3)continue
  if(![0,.5,1].some(f=>ocupadoPor(l,lista,c.frente+(al-c.frente)*f,la,c.a)))return {al,la,lado}
 }
 return null
}
const libre=(l,lista,al,la,al2,la2,menos)=>{
 const n=max(1,round(Math.hypot(al2-al,la2-la)/.8))
 for(let k=1;k<=n;k++)if(ocupadoPor(l,lista,al+(al2-al)*k/n,la+(la2-la)*k/n,menos,.06))return false
 return true
}
// Desde (al, la), el carro quieto más a la mano que falte por pedirle: {a, v, ruta, largo}. Si está en otra fila, sale
// por delante de los carros y vuelve a entrar. `bultos` trae también las motos.
export function siguienteCarro(l,carros,bultos,al,la,pedidos,quieto=()=>true){
 let mejor=null,delante=al
 const fila=[]
 for(const a of carros){
  if(!a||a.ride||a.tomado||a.obj&&!a.obj.visible||abs(a.nivel||0)>.7)continue
  const [A,L]=respecto(l,a.x,a.z),frente=A-largo(a)+(a.contorno?.centro??0)
  if(frente<-1.3||frente>17||abs(L)>l.ancho+.5||sin(a.a)*l.u-cos(a.a)*l.v<.9)continue
  if(frente<7)delante=min(delante,frente-.5)
  if(!pedidos.includes(a)&&quieto(a))fila.push({a,frente,la:L})
 }
 for(const c of fila)for(const lados of [[1],[-1]]){
  const v=ventanilla(l,bultos,c,lados);if(!v)continue
  let puntos=[[v.al,v.la]]
  if(abs(v.la-la)>.4||!libre(l,bultos,al,la,v.al,v.la,c.a)){
   puntos=[[delante,la],[delante,v.la],[v.al,v.la]]
   if(!libre(l,bultos,al,la,delante,la,c.a)||!libre(l,bultos,delante,la,delante,v.la)||!libre(l,bultos,delante,v.la,v.al,v.la,c.a))continue
  }
  let m=0,p=[al,la];for(const q of puntos){m+=Math.hypot(q[0]-p[0],q[1]-p[1]);p=q}
  if(!mejor||m<mejor.largo)mejor={a:c.a,v,largo:m,ruta:puntos.map(([a,b])=>enLinea(l,a,b))}
 }
 return mejor
}
// Parado entre dos filas, el carro quieto que queda a su espalda y al alcance de la mano.
export function alOtroLado(l,lista,al,la,lado,quieto=()=>true){
 for(const a of lista){
  if(!a||a.ride||a.tomado||a.obj&&!a.obj.visible||abs(a.nivel||0)>.7||!quieto(a))continue
  const [A,L]=respecto(l,a.x,a.z),hueco=(L-la)*lado-medio(a)
  if(hueco>.2&&hueco<1.5&&al>A-largo(a)+.6&&al<A+.8)return a
 }
 return null
}
// De (al, la) al andén (x, z): derecho si puede; si no, por el hueco más cercano entre dos carros o por delante de la fila.
export function regreso(l,lista,al,la,x,z){
 const [A,L]=respecto(l,x,z)
 if(libre(l,lista,al,la,A,L))return [[x,z]]
 for(let d=0;d<=6;d+=.4)for(const a of d?[al-d,al+d]:[al])
  if(a>-.8&&libre(l,lista,al,la,a,la)&&libre(l,lista,a,la,a,L))return [enLinea(l,a,la),enLinea(l,a,L),[x,z]]
 return [enLinea(l,-.7,la),enLinea(l,-.7,L),[x,z]]
}
export const metros=(x,z,ruta)=>{let s=0;for(const [a,b] of ruta){s+=Math.hypot(a-x,b-z);x=a;z=b}return s}
// Qué sigue cuando está lanzando y quedan `rojo` segundos. `uno` es lo que toma pedirle a un carro y volver; `varios`, a
// dos: si con la bocanada sólo alcanza para uno, igual la hace. Con rojos largos lanza más y luego pide a los que quepan.
export function sigue(rojo,uno,varios,lanzando,hizo){
 if(lanzando<MINIMO&&rojo>uno)return 'malabar'
 if(!hizo&&rojo>=uno+BOCANADA)return lanzando>3.6||rojo<varios+BOCANADA+3?'bocanada':'malabar'
 return hizo||rojo<=varios+.4?'cobra':'malabar'
}
