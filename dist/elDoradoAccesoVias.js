// Accesos de la T1 · trazado: carriles propios, bahías, filas y rutas a pie.
// Todo va en los ejes (u,v) de elDoradoPlano.js y es puro, para poder probarlo.
//
// Por qué no chocan con el tráfico del juego: en Salidas el tráfico general va por
// el centro de cada calzada (v≈-15, u≈12) y en Llegadas por el eje de la calle
// pegada a la terminal (v≈-14, u≈13). Queda libre la franja del andén, de unos
// 5 m, y ahí caben una bahía contra el sardinel y un carril de paso.
import {F1,F2,NORTE,puertas} from './elDoradoPlano.js'
const {hypot,atan2,min,max,floor,abs,sin,cos}=Math
export const PISO1=F1-.013,PISO2=F2+.006
const rampa=(x,a,b)=>max(0,min(1,(x-a)/(b-a)))
// Cota del piso a pie. En Llegadas el andén de la calle queda 9 cm sobre el de la
// terminal; en Salidas sur el sardinel sobresale 13 cm.
export function cotaPie(u,v,deck){
 if(deck)return v>2&&v<104&&u>4?F2+.135*rampa(u,4.4,4.9)*(1-rampa(u,sardinel2(v)-.05,sardinel2(v)+.25)):F2
 if(v<-20&&u>30)return PISO1+.1*rampa(v,-26,-23.3)*(1-rampa(v,-20.7,-20.3))
 return PISO1+.1*rampa(u,3.1,3.6)*(1-rampa(u,5.85,6.2))
}
// Borde del sardinel de Salidas en el ala sur: el tablero se abre 0,8 m hacia el sur.
export const sardinel2=v=>6.72-.0088*(v-10)
const PASO=1.5
// Curva suave por los puntos, muestreada cada metro y medio.
export class Carril{
 constructor(puntos,deck){
  this.deck=deck
  let p=[]
  for(let i=1;i<puntos.length;i++){
   const [a,b]=puntos[i-1],[c,d]=puntos[i],l=hypot(c-a,d-b),n=max(1,Math.round(l/PASO))
   for(let k=0;k<n;k++)p.push([a+(c-a)*k/n,b+(d-b)*k/n])
  }
  p.push(puntos.at(-1))
  for(let k=0;k<14;k++)p=p.map((q,i)=>i&&i<p.length-1?[(p[i-1][0]+2*q[0]+p[i+1][0])/4,(p[i-1][1]+2*q[1]+p[i+1][1])/4]:q)
  this.p=p;this.s=[0];for(let i=1;i<p.length;i++)this.s.push(this.s[i-1]+hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))
  this.largo=this.s.at(-1)
  // Velocidad que admite cada punto por su curvatura.
  this.tope=p.map((q,i)=>{
   const a=p[max(0,i-3)],b=p[min(p.length-1,i+3)],r=atan2(q[1]-a[1],q[0]-a[0]),t=atan2(b[1]-q[1],b[0]-q[0])
   const g=abs(atan2(sin(t-r),cos(t-r)))/(3*PASO);return min(12,Math.sqrt(1.7/max(g,1e-3)))
  })
 }
 indice(s){
  let i=min(this.p.length-2,max(0,floor(s/this.largo*(this.p.length-1))))
  while(i>0&&this.s[i]>s)i--
  while(i<this.p.length-2&&this.s[i+1]<=s)i++
  return i
 }
 punto(s,o){
  const i=this.indice(s),l=this.s[i+1]-this.s[i],t=(s-this.s[i])/l,a=this.p[i],b=this.p[i+1]
  o.u=a[0]+(b[0]-a[0])*t;o.v=a[1]+(b[1]-a[1])*t;o.r=atan2(b[1]-a[1],b[0]-a[0]);return o
 }
 // Rumbo entre los dos ejes de un carro, a 1,3 m del centro.
 en(s,o){
  this.punto(s-1.3,o);const a=o.u,b=o.v;this.punto(s+1.3,o);const r=atan2(o.v-b,o.u-a);this.punto(s,o);o.r=r;return o
 }
 cerca(u,v){let m=1e9,k=0;for(let i=0;i<this.p.length;i++){const d=hypot(this.p[i][0]-u,this.p[i][1]-v);if(d<m){m=d;k=i}}return this.s[k]}
 velocidad(s){return this.tope[this.indice(s)]}
}
// Carril de paso de Salidas: entra por la rampa de la Calle 26 y baja por el sur.
export const salidas=new Carril([
 [506,-5.6],[451.8,-14.4],[405.4,-14.1],[352,-13.4],[337.4,-13],[307.8,-15.3],[279.7,-16.5],[250,-16.8],[215,-16.95],[40,-17.95],
 [34,-17.6],[27.6,-15.6],[22.4,-12.3],[15.9,-6.2],[12.2,-1.4],[10.4,6.5],[10.1,13],[9.35,98],[9.35,110],[9.6,118],[10.5,123],[13,128.2],[17,132.2],[23.4,135.6],
 [32.5,136.6],[53.3,135.9],[110,136.5],[170.8,137.1],[199,141.3],[230,148.2],[252.3,151],[275,151],[309.8,151.2],[435,151.4],[518,153.2],[554,152.2],[584,150.2]
],true)
// Carril de paso de Llegadas, por la calle de abajo.
export const llegadas=new Carril([
 [430,-3.3],[385.3,-2.1],[338,-4.7],[325.5,-7.2],[279.9,-15],[248.3,-15.6],[238,-16.4],[215,-16.6],[45,-16.6],
 [36,-16.7],[29.6,-15],[24.2,-11.9],[16,-4],[13.6,.2],[11,8],[10.3,16],[10.3,110],[10.6,118],[11.2,123.5],[12.7,128.4],[15.4,132.7],[19,136.9],[22.4,139.6],[27,141.8],[31.4,142.9],[37.7,143.3],
 [100,144.3],[141,143.8],[170,145.1],[198.6,147.2],[230,148.4],[252.3,151],[275,151],[309.8,151.2],[435,151.4],[518,153.2],[554,152.2],[584,150.2]
],false)
// Tramo frente a la terminal, donde todos van despacio.
salidas.zona=[salidas.cerca(232,-16.9),salidas.cerca(9.5,102)];llegadas.zona=[llegadas.cerca(225,-16.6),llegadas.cerca(10.3,102)]
// Salidas cede donde las dos calles se juntan, al bajar la rampa.
export const CEDA={linea:salidas.cerca(196,140.8),cruce:llegadas.cerca(226,148.2)}
// Puertas por piso, con centro, normal hacia afuera y el número que se lee en ese
// piso. Salen de elDoradoPlano.js: si allá cambian, aquí no hay que tocar nada.
const vista=p=>({u:p.u??(p.eje==='u'?p.c:0),v:p.v??(p.eje==='u'?NORTE:p.c),nu:p.nu??(p.eje==='u'?0:1),nv:p.nv??(p.eje==='u'?1:0),num:p.num??{1:p.n,2:p.n},niveles:p.niveles})
export const puertasDe=[1,2].reduce((o,k)=>(o[k]=puertas.filter(p=>p.niveles.includes(k)).map(vista),o),{})
export const puertaCerca=(k,u,v)=>puertasDe[k].reduce((a,b)=>hypot(b.u-u,b.v-v)<hypot(a.u-u,a.v-v)?b:a)
// Las del tramo, con su peso: casi todos van a la más cercana, algunos a la otra.
const opciones=(k,u,v)=>{const l=puertasDe[k].map(p=>[p,hypot(p.u-u,p.v-v)]).sort((a,b)=>a[1]-b[1]).slice(0,2).filter(([,d],i)=>!i||d<34);return l.map(([p,d])=>[p,1/(d*d+20)])}
const frenteA=(p,n,o)=>[p.u+p.nu*n-p.nv*o,p.v+p.nv*n+p.nu*o]
const bahia=(carril,eje,c,d,largo,tipo)=>{
 const s=eje==='u'?carril.cerca(c,-17.2):carril.cerca(9.9,c),o=carril.en(s,{}),u=o.u-sin(o.r)*d,v=o.v+cos(o.r)*d
 return {carril,eje,c,s,d,u,v,r:o.r,largo,tipo,libre:true,puertas:opciones(carril.deck?2:1,u,v)}
}
// Bahías de Salidas: una de bus y doce de carros al norte, siete al sur.
export const bahiasSalidas=[
 bahia(salidas,'u',203,2.4,13,'bus'),
 ...[186,174,162,150,138,126,114,102,90,78,66,54].map(c=>bahia(salidas,'u',c,2.4,4.6,'carro')),
 ...[14,26,38,50,62,74,86].map(c=>bahia(salidas,'v',c,2.3,4.6,c===50?'van':'carro'))
]
// Bahías de Llegadas. Van entre las pilas del tablero, que están cada 22,4 m, para
// que ninguna puerta abra contra una columna. Vans junto a la puerta 1, bus dual
// frente a la 2, aplicaciones y particulares entre la 3 y la 5, y en el ala sur dos
// más, el paso peatonal al parqueadero (v≈68) y el alimentador junto a la 11.
export const bahiasLlegadas=[
 ...[198.6,187.4,176.2,165].map(c=>bahia(llegadas,'u',c,2.65,5.2,'van')),bahia(llegadas,'u',148.2,2.8,13,'dual'),
 ...[131.4,120.2,109,97.8,86.6,75.4,64.2,53].map(c=>bahia(llegadas,'u',c,2.6,4.6,'carro')),
 ...[51,60.6].map(c=>bahia(llegadas,'v',c,2.9,4.6,'carro')),bahia(llegadas,'v',77,2.75,13,'alimentador')
]
export const deBus=b=>b.tipo==='alimentador'||b.tipo==='dual'||b.tipo==='bus'
// Fila de taxis, donde la pone el mapa oficial: desde la curva de las puertas 5 y 6
// hasta el ala sur, antes de la 9. Los tres primeros puestos cargan a la vez y van
// separados 9,5 m, para que cualquiera pueda salir sin esperar al de adelante y el
// primero de los que esperan pase a un puesto libre; los otros se pegan a 5,75 m. Se corren de la pila que hay en v=21.
const cargan=[34.5,25,15.5].map(v=>llegadas.cerca(10.3,v))
export const TAXIS={d:3.05,puestos:[...cargan,...[0,1,2,3].map(k=>cargan[2]-9.5-5.75*k)],carga:3,cupo:7,entra:cargan[2]-9.5-5.75*3-16,largo:14.5}
// Fila de personas con cinta: sale de la puerta de v=28, va al norte y regresa.
export const filaTaxi=[[.7,28],[1.9,26.2],[3.25,23.2],[3.25,7.6],[3.6,6.7],[4.2,6.7],[4.55,7.6],[4.55,19.2]]
export const cintas=[[2.65,5.9,2.65,23],[3.9,7.7,3.9,23],[5.15,5.9,5.15,19],[2.65,5.9,5.15,5.9]]
// Del frente de la fila a cada puesto de carga, rodeando la pila.
export const alPuesto=[[[4.45,20.4],[4.2,22.6],[4.7,31]],[[4.45,20.4],[4.3,22.4]],[[5.4,18.4],[5.7,17]]]
// Dónde se paran los de cada bahía de Llegadas mientras llega el carro.
export const espera=(b,k)=>{const a=deBus(b)?-3.6+k*.95:1.6-(k%2),h=deBus(b)?1.9+(k%2)*.35:1.85+floor(k/2)*.85;return b.eje==='u'?[b.u+a,b.v-1.7-h+.05]:[b.u-1.4-h*.75,b.v-a]}

// --- Recorridos a pie ---------------------------------------------------------
// Punto del andén por el que se camina a lo largo, según el ala.
const alHilo=(b,q)=>b.eje==='u'?[q,b.carril.deck?-25.6:-25]:[b.carril.deck?(q<9?4:4.7):3.3,q]
// Cambio de puesto en la misma ala: por el andén, detrás de las columnas.
export function entreBahias(b,destino,k){
 const [u,v]=espera(destino,k)
 return [alHilo(b,b.eje==='u'?b.u:b.v),alHilo(b,b.eje==='u'?u:v),[u,v]]
}
// De la bahía de Salidas al umbral de la puerta. o: corrimiento dentro del vano.
export function aPuerta(b,p,u,v,o){
 const r=[],lejos=b.eje==='u'?p.u:p.v,desde=b.eje==='u'?u:v
 r.push(alHilo(b,desde))
 if(abs(p.nu)>.95&&b.eje==='v'||abs(p.nv)>.95&&b.eje==='u')r.push(alHilo(b,lejos+(desde>lejos?1:-1)*min(4,abs(desde-lejos))))
 else if(b.eje==='v')r.push([4,8],[3.6,1])
 else r.push([44,-25.6])
 return [...r,frenteA(p,2.9,o),frenteA(p,.5,o),frenteA(p,-1.2,o)]
}
// Respaldo si nadie recibe a la persona adentro: hasta pasar los torniquetes.
export function adentro(p){
 if(p.v<-30&&p.u>45)return [[p.u,-37],[p.u,-54.6],[60,-55.4],[26,-60],[18.4,-61],[12,-61],[-2,-66]]
 if(p.v<-10)return [[31,-35],[31,-52],[28.2,-54.4],[26,-60],[18.4,-62.6],[12,-62.6],[-2,-66]]
 const fin=[[-62,28.9],[-66.6,24],[-66.8,-8.6],[-71.8,-11.4],[-72.1,-15],[-72,-24]]
 if(p.v<10)return [[-5,-4.4],[-13.4,-6],[-14,28],[-18.6,28.9],...fin]
 if(p.v<35)return [[-4,28],[-13,28.6],[-18.6,28.8],...fin]
 if(p.v<60)return [[-3,41.4],[-14,30],[-18.6,29],...fin]
 return [[-5.4,77],[-16,77],[-64.6,79.6],[-66.8,72],[-66.8,-8.6],[-73.4,-11.4],[-73.6,-15],[-73,-24]]
}
// Salen de detrás del muro del fondo de equipaje, igual que los de elDoradoGente.js.
const FONDO_N=[[138,-78],[138,-62],[139.6,-50],[140,-43]],FONDO_S=[[-63.4,2.6],[-46,2.6],[-24,12],[-14,12]]
// Del equipaje al umbral de una puerta de Llegadas.
export function desdeEquipaje(p){
 if(p.v<-30&&p.u>45){const r=p.u>146?[[140.6,-37],[p.u-6,-35.6]]:p.u>135?[[142,-37.6]]:[[140,-38],[138,-35.9],[122,-36]];if(p.u<100)r.push([110,-35.6]);return [...FONDO_N,...r,[p.u,-35],[p.u,-31.9]]}
 if(p.v<-10)return [...FONDO_N,[140,-38],[138,-35.9],[122,-36],[110,-35.6],[60,-35.6],[45,-35.3],[42,-34],[34,-34],frenteA(p,-1.4,0),frenteA(p,.7,0)]
 if(p.v<10)return [...FONDO_S,[-10,12.1],[-8.6,9.5],[-8.2,6],[-5,p.v],frenteA(p,.7,0)]
 return [...FONDO_S,[-9.4,12.2],[-7,p.v-6],[-4,p.v],[.7,p.v]]
}
// Del umbral de Llegadas a la bahía, por el andén ancho.
export function aBahia(b,p,[u,v]){
 const q=b.eje==='u'?u:v,c=b.eje==='u'?p.u:p.v
 return [frenteA(p,b.eje==='u'?3:1.6,0),...(abs(q-c)>3?[alHilo(b,c+(q>c?1:-1)*min(4,abs(q-c)))]:[]),alHilo(b,q),[u,v]]
}
// Quien sale por una puerta de la curva camina junto a la fachada hasta la fila.
export const aFila=p=>p.v>20&&p.v<35?[]:p.v>=35?[[3.3,p.v-1.5],[3.3,30.5]]:[...(p.v<-10?[[4,-9],[2,-4]]:[]),[.95,0],[.95,24.6]]
// Quien no toma nada se va a pie por el andén, hasta donde nadie lo ve.
export const aPie=p=>p.v<-28?[frenteA(p,4,0),[p.u<120?p.u-5:p.u+5,-25.4],...(p.u<120?[[36,-24.6]]:[[214,-25.4],[243,-20.6]])]:p.v<20?[...aFila(p),[3.3,31],[3.3,58],[4.5,64],[4.4,92],[4.4,116]]:[frenteA(p,1.8,0),[3.3,p.v+4],[4.5,max(p.v+6,64)],[4.4,max(92,p.v+9)],[4.4,116]]
