// Piso, muros y entradas de las estaciones troncales. Sin mallas: lo usan el
// dibujo (estacionTM.js), los pasajeros, el jugador, los autos y las pruebas.
import {plantasTM} from './plantaTM.js'
import {ajustarPlanta} from './portalNortePlano.js'
import {estacionesElevadas,salidasElevadas} from './crucesZonas.js'
import {ajustarPortal80} from './portal80Plano.js'
const {abs,ceil,cos,floor,hypot,max,min,sin}=Math
// Cota del andén sobre el MDT: calzada (.188) más la altura de embarque.
export const ANDEN=1.258,ACERA=.32,RAMPA=11
const celda=32,rejilla=new Map(),clave=(i,j)=>i*4096+j
export function contiene(ps,x,z){
 let s=false
 for(let i=0,j=ps.length-1;i<ps.length;j=i++){
  const [a,b]=ps[i],[c,d]=ps[j]
  if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)s=!s
 }
 return s
}
function distancia(x,z,a,b,c,d){
 const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
 return hypot(x-a-t*u,z-b-t*v)
}
// Las estaciones cerradas (estado 1, por las obras del metro) se dibujan tras un cerramiento y no tienen piso. Con la Línea 1 en
// operación (metro.js avisa) vuelven a abrir.
let metroOperando=false
export const metroEnOperacionTM=si=>{metroOperando=!!si}
// Huecos en las cubiertas de las estaciones por donde bajan la escalera y el ascensor de una pasarela del metro (metroLinea.js los
// anota al armar la estación): tramos [x0,z0,x1,z1] en el piso. Solo cuentan con la Línea 1 en operación.
export const huecosTechoTM=new Map()
// Cambia los huecos de una pasarela (null los quita); transmilenio.js rehace las estaciones cuya cubierta cambió.
let versionHuecos=0
export const revisionHuecosTM=()=>versionHuecos*2+(metroOperando?1:0)
export function fijarHuecoTM(clave,huecos){
 if(JSON.stringify(huecosTechoTM.get(clave)??null)===JSON.stringify(huecos))return
 if(huecos)huecosTechoTM.set(clave,huecos);else huecosTechoTM.delete(clave)
 versionHuecos++
}
export const huecosTechoVigentes=()=>metroOperando?[...huecosTechoTM.values()].flat():[]
export const estacionesTM=plantasTM.map(ajustarPlanta).map(ajustarPortal80).map(e=>{
 const xs=e.piezas.flatMap(p=>p[1].map(q=>q[0])),zs=e.piezas.flatMap(p=>p[1].map(q=>q[1]))
 return {...e,x:e.ancla[0],z:e.ancla[1],a:e.ancla[2],get abierta(){return this.estado===0||this.estado===1&&metroOperando},
  caja:[min(...xs),min(...zs),max(...xs),max(...zs)],
  piezas:e.piezas.map(([tipo,puntos,grupo],i)=>{
   const x=puntos.map(p=>p[0]),z=puntos.map(p=>p[1])
   const bordes=e.bordes.filter(b=>b[5]===i),entrada=e.entradas.find(q=>q[5]===i)??null
   // Fondo útil de la pieza desde la boca, para no dejar la rampa a medias.
   const fondo=entrada?max(...puntos.map(([u,v])=>-((u-entrada[0])*sin(entrada[2])-(v-entrada[1])*cos(entrada[2])))):0
   return {i,tipo,puntos,grupo,bordes,entrada,rampa:entrada&&!entrada[4]?min(RAMPA,fondo-.3):0,caja:[min(...x),min(...z),max(...x),max(...z)]}
  })}
})
for(const e of estacionesTM){
 const [a,b,c,d]=e.caja
 for(let i=floor((a-12)/celda);i<=floor((c+12)/celda);i++)for(let j=floor((b-12)/celda);j<=floor((d+12)/celda);j++){
  const k=clave(i,j)
  if(!rejilla.has(k))rejilla.set(k,[])
  rejilla.get(k).push(e)
 }
}
const nada=[]
export const cercaTM=(x,z)=>rejilla.get(clave(floor(x/celda),floor(z/celda)))??nada
export function piezaEn(e,x,z){
 for(const p of e.piezas){
  const [a,b,c,d]=p.caja
  if(x>=a-.01&&x<=c+.01&&z>=b-.01&&z<=d+.01&&contiene(p.puntos,x,z))return p
 }
 // Junta de pocos centímetros entre dos piezas vecinas.
 let mejor=.62,r=null
 for(const p of e.piezas){
  const [a,b,c,d]=p.caja
  if(x<a-.6||x>c+.6||z<b-.6||z>d+.6)continue
  for(let i=0,j=p.puntos.length-1;i<p.puntos.length;j=i++){
   const m=distancia(x,z,...p.puntos[j],...p.puntos[i])
   if(m<mejor){mejor=m;r=p}
  }
 }
 if(!r)return null
 // Solo vale en una junta abierta, no por fuera de un muro.
 return r.bordes.some(([,a,b,c,d])=>distancia(x,z,a,b,c,d)<mejor+.05)?null:r
}
// Rasante de cada grupo de piezas: MDT del eje cada 6 m, suavizado para que
// el ruido del modelo de terreno no ondule el andén. Los conjuntos anchos
// (portales y andenes gemelos) llevan además el peralte de la calzada a cada
// lado, para que el bus quede a ras de las dos plataformas.
const PASO=6,ANCHO=4,peso=[1,2,3,2,1],rasantes=new WeakMap()
export function olvidarRasante(e){rasantes.delete(e)}
// Una estación sobre un puente vial (crucesZonas.js) se apoya en la losa: el terreno de su eje más la altura del tablero.
const elevadas=new Map(),salidas=new Map()
export const sueloDe=(e,altura)=>sobreEje(estacionesElevadas[e.id],elevadas,e,altura)
// El camino a pie que baja de ella por el borde del puente hasta la calle.
export const sueloSalida=(e,altura)=>sobreEje(salidasElevadas[e.id],salidas,e,altura)
function sobreEje(eje,memoria,e,altura){
 if(!eje)return altura
 let s=memoria.get(e.id)
 if(s?.altura===altura)return s.suelo
 const suelo=(x,z)=>{
  let m=Infinity,y=0
  for(let i=1;i<eje.length;i++){
   const [a,b,h]=eje[i-1],[c,d,H]=eje[i],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),q=hypot(x-a-u*t,z-b-v*t)
   if(q<m){m=q;y=altura(a,b)+h+(altura(c,d)+H-altura(a,b)-h)*t}
  }
  return y
 }
 memoria.set(e.id,{altura,suelo});return suelo
}
function rasante(e,g,altura){
 let r=rasantes.get(e)
 if(!r||r.altura!==altura)rasantes.set(e,r={altura,grupos:[]})
 if(r.grupos[g])return r.grupos[g]
 const suelo=sueloDe(e,altura),[x,z,a,desde,hasta]=e.grupos[g],n=max(1,ceil((hasta-desde)/PASO)),u=sin(a),v=-cos(a)
 let w0=0,w1=0
 for(const p of e.piezas)if(p.grupo===g)for(const [X,Z] of p.puntos){const w=(Z-z)*u-(X-x)*v;w0=min(w0,w);w1=max(w1,w)}
 const lados=w1-w0>ANCHO*2?[w0,(w0+w1)/2,w1]:[(w0+w1)/2]
 const ys=lados.map(w=>{
  const bruto=[],r=[]
  for(let i=-2;i<=n+2;i++){const s=desde+(hasta-desde)*i/n;bruto.push(suelo(x+u*s-v*w,z+v*s+u*w))}
  // Más allá de las puntas sólo cuenta el suelo que sigue parejo: si ahí empieza un talud o un puente, la estación no baja con él.
  for(const [i,punta] of [[0,2],[1,2],[n+3,n+2],[n+4,n+2]])if(abs(bruto[i]-bruto[punta])>1.5)bruto[i]=bruto[punta]
  for(let i=0;i<=n;i++){let s=0;for(let k=0;k<5;k++)s+=peso[k]*bruto[i+k];r.push(s/9)}
  return r
 })
 return r.grupos[g]={x,z,u,v,desde,largo:hasta-desde,n,ys,w0,w1}
}
export function cotaGrupo(e,g,x,z,altura){
 const r=rasante(e,g,altura),dx=x-r.x,dz=z-r.z
 const t=max(0,min(r.n,(dx*r.u+dz*r.v-r.desde)/r.largo*r.n)),i=min(r.n-1,floor(t)),f=t-i
 const en=y=>y[i]+(y[i+1]-y[i])*f
 if(r.ys.length===1)return en(r.ys[0])
 const w=max(0,min(2,(dz*r.u-dx*r.v-r.w0)/(r.w1-r.w0)*2)),k=w<1?0:1
 const A=en(r.ys[k])
 return A+(en(r.ys[k+1])-A)*(w-k)
}
// Cota absoluta del piso terminado en un punto de una pieza.
export function cotaPiso(e,p,x,z,altura){
 const y=cotaGrupo(e,p.grupo,x,z,altura)+ANDEN,q=p.entrada
 if(!p.rampa)return y
 const d=max(0,-((x-q[0])*sin(q[2])-(z-q[1])*cos(q[2])))
 if(d>=p.rampa)return y
 const calle=sueloDe(e,altura)(q[0],q[1])+ACERA
 return calle+(y-calle)*d/p.rampa
}
// Desnivel del piso de la estación sobre el MDT, o 0 si no hay piso al alcance.
export function pisoTM(x,z,previo,altura,salto=.53){
 for(const e of cercaTM(x,z)){
  if(!e.abierta)continue
  const p=piezaEn(e,x,z)
  if(!p)continue
  const h=cotaPiso(e,p,x,z,altura)-altura(x,z)
  if(abs(h-previo)<=salto)return max(.02,h)
 }
 return 0
}
// Muros vistos desde adentro: bordes cerrados y puertas de abordaje.
export function muroTM(x,z,r){
 for(const e of cercaTM(x,z)){
  if(!e.abierta)continue
  for(const p of e.piezas){
   const [a,b,c,d]=p.caja
   if(x<a-r||x>c+r||z<b-r||z>d+r)continue
   for(const [tipo,X,Z,U,V] of p.bordes)if(tipo!==1&&distancia(x,z,X,Z,U,V)<r)return true
  }
 }
 return false
}
// Volumen visto desde la calle, para autos y peatones a ras. La boca de una
// rampa a nivel queda libre para que se pueda entrar y salir. `desnivel` es la
// cota de quien pasa sobre el MDT: una estación montada en un puente ocupa la
// losa y no la calle de abajo. Sin `altura` cuenta la planta, a cualquier cota.
export function bloqueoTM(x,z,r=0,altura=null,desnivel=0){
 for(const e of cercaTM(x,z))for(const p of e.piezas){
  const [a,b,c,d]=p.caja
  if(x<a-r||x>c+r||z<b-r||z>d+r)continue
  let toca=contiene(p.puntos,x,z)
  if(!toca&&r>0)for(let i=0,j=p.puntos.length-1;i<p.puntos.length;j=i++)if(distancia(x,z,...p.puntos[j],...p.puntos[i])<r){toca=true;break}
  if(!toca)continue
  if(altura){
   const sobre=estacionesElevadas[e.id]?desnivel+altura(x,z)-sueloDe(e,altura)(x,z):desnivel
   if(sobre<=-1.5||sobre>=.6)continue
  }
  if(e.abierta&&p.rampa&&r<.6){
   const [X,Z,g,w]=p.entrada,u=x-X,v=z-Z,fuera=u*sin(g)-v*cos(g)
   if(fuera>-1.4&&abs(u*cos(g)+v*sin(g))<w*.5-min(r,.2))continue
  }
  return true
 }
 return false
}
// Las pilas del metro solo caben en los pasillos entre vagones, no en un andén.
export function andenTM(x,z,r){
 for(const e of cercaTM(x,z))if(e.abierta)for(const p of e.piezas){
  // Dejar libres también los primeros metros frente a cada boca.
  if(p.entrada){
   const [X,Z,g,w]=p.entrada,u=x-X,v=z-Z,fuera=u*sin(g)-v*cos(g)
   if(fuera>-r&&fuera<9+r&&abs(u*cos(g)+v*sin(g))<w*.5+r+.4)return true
  }
  if(p.tipo===1)continue
  const [a,b,c,d]=p.caja
  if(x<a-r||x>c+r||z<b-r||z>d+r)continue
  if(contiene(p.puntos,x,z))return true
  for(let i=0,j=p.puntos.length-1;i<p.puntos.length;j=i++)if(distancia(x,z,...p.puntos[j],...p.puntos[i])<r)return true
 }
 return false
}
export function estacionEn(x,z){
 for(const e of cercaTM(x,z))if(e.abierta&&piezaEn(e,x,z))return e
 return null
}
// Celdas de las estaciones que abren con el metro, para rehacerlas al cambiar de modo.
export const celdasCerradasTM=[...new Set(estacionesTM.filter(e=>e.estado===1).flatMap(e=>{const [x0,z0,x1,z1]=e.caja,r=[];for(let x=x0;x<=x1+256;x+=256)for(let z=z0;z<=z1+256;z+=256)r.push(Math.round(Math.min(x,x1)/256)+'_'+Math.round((Math.min(z,z1)+115)/256));return r}))]
