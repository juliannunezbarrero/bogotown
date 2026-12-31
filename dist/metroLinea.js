// Línea 1 del metro en operación: estaciones por pisos, casetas, patio taller, trenes con bloqueo móvil, viaje a bordo y mando
// manual. Módulo puro, sin dibujo: lo dibujan metroEstaciones.js (en las celdas) y metroMarcha.js (trenes y casetas).
// La planta se arma la primera vez que se pide (metro.js importa este módulo y este a metro.js); las cotas de cada estación se
// rehacen cuando llega otra página del relieve.
//
// Marco de cada estación: s a lo largo del eje desde el centro de la estación, hacia Calle 72; l a la derecha de quien va a
// Calle 72 (la normal de puntoMetro). Los trenes van por la derecha: hacia Calle 72 por l=+VIA y de vuelta por l=-VIA.
// Pisos (documentación de la EMB, aproximada): 1 calle, 2 vestíbulo o mezzanine con taquillas y torniquetes, 3 andenes
// laterales con puertas de andén. En los edificios laterales el piso superior queda a la altura del andén y una pasarela a nivel
// lo une con el andén de su lado (en el mezzanine se sube desde abajo).
import {estacionesMetro,puntoMetro,cotaMetro} from './metro.js'
import {lotesPlanoMetro,accesosMetro} from './metroDatos.js'
import {altura,revisionRelieve} from './relieve.js'
const {abs,atan2,ceil,cos,floor,hypot,max,min,sin,sqrt,PI}=Math

// ---------- Constantes ----------
export const VIA=2.0975            // del eje a cada vía (rieles en ±1,38 y ±2,815)
export const PISO=1.1              // del riel al piso del tren y del andén
export const BORDE=3.62            // del eje a la orilla del andén
export const COCHES=6,PASO=22.5,LARGO_COCHE=22,ANCHO=2.9,ALTO=3.9
export const LARGO_TREN=COCHES*PASO
export const PUERTAS=[-8.1,-2.7,2.7,8.1],VANO=.68  // centro de cada puerta doble en el coche y medio vano
// Frenado más fuerte que el real (1,1 m/s² de servicio): en el juego el tren se detiene a tiempo sin frenar desde tan lejos.
export const VMAX=80/3.6,ACELERA=1.2,FRENA=1.8,EMERGENCIA=3
export const ALTO_PISO=3.4         // alto libre en los edificios
const ESPERA=25,ESPERA_COLA=14,MARGEN=45

// Nombres de operación (EMB; la 7 aún no tiene nombre oficial y se conoce como Avenida 68).
export const NOMBRES=['Gibraltar','Portal Américas','Ciudad Kennedy','Timiza','Hospital Kennedy','Avenida Boyacá','Avenida 68',
 'Puente Aranda','SENA','Santa Isabel','Hospital','Avenida Jiménez','Central','Calle 45','Calle 63','Calle 72']
// Conexiones con TransMilenio que se anuncian en el letrero.
const CONEXION={1:'Portal Américas',5:'Avenida Boyacá',6:'Avenida 68',7:'Puente Aranda',8:'NQS',11:'Avenida Jiménez',12:'Calle 26',13:'Calle 45',14:'Calle 63',15:'Calle 72'}

// ---------- Estaciones ----------
let listo=false
export const estaciones=[]
export const casetas=[]
export const edificios=[]
export const patio={}
export let SUR=0,NORTE=0,VUELTA=0,LOOP=0
// Rejilla de 64 m para las consultas a pie.
const rejilla=new Map(),CELDA=64
const llave=(i,j)=>i+'_'+j
function indexar(o,x0,z0,x1,z1){
 for(let i=floor(x0/CELDA);i<=floor(x1/CELDA);i++)for(let j=floor(z0/CELDA);j<=floor(z1/CELDA);j++){
  const k=llave(i,j);let l=rejilla.get(k);if(!l)rejilla.set(k,l=[]);if(!l.includes(o))l.push(o)
 }
}
const cerca=(x,z)=>rejilla.get(llave(floor(x/CELDA),floor(z/CELDA)))
function marco(sc){
 const O=puntoMetro(sc),Dx=O.v,Dz=-O.u
 return {x:O.x,z:O.z,Dx,Dz,u:O.u,v:O.v,a:atan2(Dz,Dx),
  xz:(s,l)=>[O.x+Dx*s+O.u*l,O.z+Dz*s+O.v*l],
  sl:(x,z)=>[(x-O.x)*Dx+(z-O.z)*Dz,(x-O.x)*O.u+(z-O.z)*O.v]}
}
// Losa: rectángulo del marco con cota lineal a lo largo de s (o de l). {e,s0,s1,l0,l1,y0,y1,eje,nivel,nombre}
const losa=(e,s0,s1,l0,l1,y0,y1=y0,eje='s',nivel=3,extra={})=>({e,s0:min(s0,s1),s1:max(s0,s1),l0:min(l0,l1),l1:max(l0,l1),
 y0:eje==='s'?(s0<s1?y0:y1):(l0<l1?y0:y1),y1:eje==='s'?(s0<s1?y1:y0):(l0<l1?y1:y0),eje,nivel,...extra})
function cotaLosa(q,s,l){
 if(q.f)return q.f(s,l)
 const f=q.eje==='s'?(q.s1>q.s0?(s-q.s0)/(q.s1-q.s0):0):(q.l1>q.l0?(l-q.l0)/(q.l1-q.l0):0)
 return q.y0+(q.y1-q.y0)*max(0,min(1,f))
}
// Huecos de las escaleras: la losa no existe ahí (bajo una escalera no se camina, y sobre su hueco tampoco).
const enLosa=(q,s,l,r=0)=>s>=q.s0-r&&s<=q.s1+r&&l>=q.l0-r&&l<=q.l1+r&&!q.huecos?.some(h=>s>h.s0&&s<h.s1&&l>h.l0&&l<h.l1)

export function preparar(){
 if(listo)return
 listo=true
 for(const [i,b] of estacionesMetro.entries()){
  const centro=(b.inicio+b.fin)/2,medio=(b.fin-b.inicio)/2,M=marco(centro)
  estaciones.push({i,numero:b.numero,nombre:NOMBRES[i],conexion:CONEXION[i]??null,centro,medio,inicio:b.inicio,fin:b.fin,M,
   ancho:max(6.8,b.ancho-.38),accesos:[],rev:-1})
 }
 // Edificios de acceso: los lotes del plano, como rectángulos del marco. Los que cruzan el eje van bajo el viaducto (mezzanine).
 const vistos=new Set()
 for(const [num,oid,plano] of lotesPlanoMetro){
  const e=estaciones[num-1],ring=num===16?accesosMetro[oid===2?0:1]:plano
  const S=ring.map(([x,z])=>e.M.sl(x,z)[0]),L=ring.map(([x,z])=>e.M.sl(x,z)[1])
  let s0=min(...S),s1=max(...S),l0=min(...L),l1=max(...L)
  const clave=num+':'+round2(s0)+':'+round2(l0);if(vistos.has(clave))continue;vistos.add(clave)
  const mezz=l0<-4&&l1>4
  if(mezz){l0=max(l0,-e.ancho-3);l1=min(l1,e.ancho+3);s0=max(s0,-e.medio+6);s1=min(s1,e.medio-6)}
  else{
   // Se acorta lo que se aleja más de 22 m de la cara del lado del eje y lo que pasa de las puntas del andén.
   if(l0>0)l1=min(l1,l0+22);else l0=max(l0,l1-22)
   s0=max(s0,-e.medio-10);s1=min(s1,e.medio+10)
   if(s1-s0>46){const c=max(-e.medio+20,min(e.medio-20,(s0+s1)/2));s0=c-23;s1=c+23}
  }
  if(s1-s0<10||l1-l0<8)continue
  e.mezz||=mezz
  e.accesos.push({e,s0,s1,l0,l1,mezz,m:mezz?0:l0>0?1:-1})
 }
 for(const e of estaciones){
  // Edificio mínimo si una estación quedó sin lote útil: a la derecha, frente al centro.
  if(!e.accesos.length)e.accesos.push({e,s0:-14,s1:14,l0:e.ancho+6,l1:e.ancho+22,mezz:false,m:1})
  e.tipo=e.mezz?'mezzanine':e.i===6?'especial':'lateral'
  const pts=[[-e.medio-4,-e.ancho-4],[e.medio+4,e.ancho+4],...e.accesos.flatMap(a=>[[a.s0-2,a.l0-3],[a.s1+2,a.l1+3]])]
  const S=pts.map(p=>p[0]),L=pts.map(p=>p[1]),esq=[[min(...S),min(...L)],[max(...S),min(...L)],[max(...S),max(...L)],[min(...S),max(...L)]].map(([s,l])=>e.M.xz(s,l))
  e.caja={x0:min(...esq.map(p=>p[0]))-2,x1:max(...esq.map(p=>p[0]))+2,z0:min(...esq.map(p=>p[1]))-2,z1:max(...esq.map(p=>p[1]))+2}
  indexar(e,e.caja.x0,e.caja.z0,e.caja.x1,e.caja.z1)
  // La caseta: en la calle, a un lado de la puerta del primer edificio, por fuera. No depende de las cotas.
  const a=e.accesos[0],lc=(a.l0+a.l1)/2,sc=(a.s0+a.s1)/2,adentro=a.mezz?null:a.m>0?a.l0:a.l1
  const cs=a.mezz?{s:a.s0-2.6,l:lc+4.2}:{s:sc+4.6,l:adentro-a.m*2.4}
  const [x,z]=e.M.xz(cs.s,cs.l)
  // giro: rotación en y de la caseta para que la ventanilla mire al eje (o a la punta de la estación en el mezzanine).
  casetas.push({x,z,giro:a.mezz?atan2(-e.M.Dx,-e.M.Dz):atan2(-a.m*e.M.u,-a.m*e.M.v),nombre:e.nombre,e})
 }
 armarPatio()
 armarLinea()
}
// Cotas de una estación con el relieve que haya: andenes, pasarela, pisos de cada edificio, escaleras y paradas del ascensor.
export function asegurar(e){
 if(!listo)preparar()
 if(typeof e==='number')e=estaciones[e]
 if(e.rev===revisionRelieve)return e
 e.rev=revisionRelieve
 const {medio}=e
 e.yA=s=>cotaMetro(e.centro+s,altura)+PISO
 e.anden0=e.yA(-medio);e.anden1=e.yA(medio)
 e.techo=max(e.anden0,e.anden1)
 e.losas=[];e.escaleras=[];e.puentes=[];e.ascensores=[]
 // Andenes laterales, de la orilla a la fachada, con la pendiente del tablero.
 // Siguen el tablero (cotaMetro), que no es recto: el piso del tren y el del andén quedan parejos en todas las puertas.
 for(const m of [-1,1])e.losas.push(losa(e,-medio,medio,m*BORDE,m*e.ancho,e.anden0,e.anden1,'s',3,{anden:m,f:e.yA}))
 for(const a of e.accesos)armarAcceso(e,a)
 for(const c of casetas)if(c.e===e)c.y=altura(c.x,c.z)
 return e
}
const round2=x=>Math.round(x/2)*2

// Un edificio de acceso: calle, vestíbulo (o mezzanine) y, en los laterales, el piso de la pasarela con su puente sobre las vías.
function armarAcceso(e,a){
 const sc=(a.s0+a.s1)/2,lc=(a.l0+a.l1)/2,[cx,cz]=e.M.xz(sc,lc)
 // Suelo del edificio: el más alto de las esquinas, para que no quede enterrado.
 const g=max(...[[a.s0,a.l0],[a.s1,a.l0],[a.s1,a.l1],[a.s0,a.l1],[sc,lc]].map(([s,l])=>altura(...e.M.xz(s,l))))
 a.g=g;a.y1=g+.2;a.cx=cx;a.cz=cz
 // La puerta mira al eje (al andén de la avenida); en el mezzanine, a la punta de la estación más cercana al centro.
 const adentro=a.mezz?null:a.m>0?a.l0:a.l1,afuera=a.mezz?null:a.m>0?a.l1:a.l0
 a.puerta=a.mezz?{s:a.s0,l:lc,eje:'s'}:{s:sc,l:adentro,eje:'l'}
 const L=(s0,s1,l0,l1,y0,y1,eje,nivel,extra)=>{const q=losa(e,s0,s1,l0,l1,y0,y1,eje,nivel,{acceso:a,...extra});e.losas.push(q);return q}
 L(a.s0,a.s1,a.l0,a.l1,a.y1,a.y1,'s',1)
 // Escalón de la acera a la puerta.
 const p=a.puerta
 if(p.eje==='l'){const m=a.m;L(sc-2.2,sc+2.2,adentro-m*1.6,adentro,altura(...e.M.xz(sc,adentro-m*1.6))+.2,a.y1,'l',1,{entrada:true})}
 else L(a.s0-1.6,a.s0,lc-2.2,lc+2.2,altura(...e.M.xz(a.s0-1.6,lc))+.2,a.y1,'s',1,{entrada:true})
 a.tramos=[]
 // Tramo de escalera fija con su escalera eléctrica al lado, a lo largo de s: [s0,s1] de abajo hacia arriba, carril en l.
 const tramo=(s0,s1,l,y0,y1,lado,nivel,extra={})=>{
  const fija=L(s0,s1,l-.8,l+.8,y0,y1,'s',nivel,{escalera:true,...extra}),mec=L(s0,s1,l+lado*.85,l+lado*1.95,y0,y1,'s',nivel,{electrica:true,...extra})
  a.tramos.push({s0,s1,l,lado,y0,y1})
  // Se corta el piso de abajo bajo la escalera y el de arriba sobre su hueco; queda medio metro en cada punta para empalmar.
  const sa=min(s0,s1),sb=max(s0,s1),abajo=y0<y1?s0:s1,arriba=y0<y1?s1:s0,la=min(l-.8,l+lado*1.95)-.05,lb=max(l+.8,l+lado*1.95)+.05
  for(const q of e.losas){
   if(q===fija||q===mec||q.escalera||q.electrica||!enLosa(q,(sa+sb)/2,(la+lb)/2))continue
   const y=cotaLosa(q,(sa+sb)/2,(la+lb)/2)
   if(abs(y-min(y0,y1))<.3)(q.huecos??=[]).push({s0:abajo===sa?sa+.5:sa,s1:abajo===sa?sb:sb-.5,l0:la,l1:lb})
   else if(abs(y-max(y0,y1))<.6)(q.huecos??=[]).push({s0:arriba===sa?sa+.5:sa,s1:arriba===sa?sb:sb-.5,l0:la,l1:lb})
  }
  return [fija,mec]
 }
 if(a.mezz){
  // Mezzanine bajo el tablero: de la calle sube un tramo, y del mezzanine sube un tramo a cada andén por un hueco en la losa.
  a.yV=min(g+5.6,e.techo-PISO-3.4-ALTO_PISO+.2)
  L(a.s0,a.s1,a.l0,a.l1,a.yV,a.yV,'s',2)
  const r1=(a.yV-a.y1)/.58
  tramo(a.s0+4,a.s0+4+r1,lc-4,a.y1,a.yV,-1,2)
  const largo=(e.anden0-a.yV)/.58
  for(const m of [-1,1]){
   const lm=m*(BORDE+e.ancho)/2,s0=max(a.s0+2,-largo/2)
   e.escaleras.push(...tramo(s0,s0+largo,lm-m*.5,a.yV,e.yA(s0+largo),m,3,{anden:null,lado:m}))
  }
  a.niveles=[['Calle',a.y1],['Mezzanine',a.yV]]
 }else{
  // Edificio lateral (EMB): acceso en la calle, nivel intermedio con taquillas y torniquetes, y nivel superior a la altura del
  // andén, de donde sale la pasarela al andén de su lado. Escalera fija y eléctrica entre cada par de pisos, en zigzag.
  const sb=max(-e.medio+6,min(e.medio-6,max(a.s0+2.5,min(a.s1-2.5,sc)))),yA=e.yA(sb),m=a.m
  a.sb=sb;a.yA=yA;a.yV=a.y1+(yA-a.y1)*.5
  L(a.s0,a.s1,a.l0,a.l1,a.yV,a.yV,'s',2)
  L(a.s0,a.s1,a.l0,a.l1,yA,yA,'s',3,{superior:true})
  const largo=min(a.s1-a.s0-7,(a.yV-a.y1)/.58),l1=afuera-m*1.6,l2=afuera-m*5.2
  tramo(a.s0+3.2,a.s0+3.2+largo,l1,a.y1,a.yV,-m,2)
  tramo(a.s0+3.2+largo,a.s0+3.2,l2,a.yV,yA,-m,3)
  // Pasarela liviana al andén de este lado, a nivel: del edificio a la fachada de la nave.
  e.puentes.push(L(sb-1.8,sb+1.8,adentro,m*(e.ancho-.4),yA,yA,'s',3,{puente:true}))
  a.niveles=[['Calle',a.y1],['Vestíbulo',a.yV],['Andén',yA]]
 }
 // Ascensor: junto a la pared del lado del eje (o en la punta del mezzanine).
 const asc=a.mezz?{s:a.s0+3,l:lc+3}:{s:min(a.s1-2.2,sc+6),l:adentro+a.m*1.8}
 a.asc=asc
 const paradas=a.niveles.map(([n,y])=>({nombre:n,s:asc.s,l:asc.l,y}))
 // En el mezzanine, el ascensor llega también a los dos andenes.
 if(a.mezz)for(const m of [-1,1]){
  const ss=max(-e.medio+3,min(e.medio-3,asc.s+8)),ll=m*(e.ancho-1.2)
  paradas.push({nombre:m>0?'Andén hacia Calle 72':'Andén hacia Gibraltar',s:ss,l:ll,y:e.yA(ss),anden:m})
 }
 a.paradas=paradas
 e.ascensores.push(a)
 if(!edificios.includes(a))edificios.push(a)
}

// ---------- Patio taller ----------
// El patio de El Corzo ya lo dibuja patioTaller.js: aquí solo va la caseta, afuera del cerramiento, junto a la conexión de las vías.
function armarPatio(){
 const [x,z]=mundoPatio(432,40),C=cos(GIRO_PATIO),S=sin(GIRO_PATIO)
 Object.assign(patio,{x,z})
 casetas.push({x,z,giro:atan2(-C,-S),nombre:'Patio Taller El Corzo',patio:true,get y(){return altura(this.x,this.z)}})
}
// Ejes del patio de patioTaller.js (origen en el quiebre noroccidental del recinto), copiados para no cargar ese módulo antes de tiempo.
const GIRO_PATIO=.6063,mundoPatio=(u,v)=>[-12710.5+cos(GIRO_PATIO)*u-sin(GIRO_PATIO)*v,9831.4+sin(GIRO_PATIO)*u+cos(GIRO_PATIO)*v]
// ---------- Trazado de servicio ----------
// Un circuito: de SUR a NORTE por la vía derecha (+VIA) y de vuelta por la otra. En las colas, pasadas las terminales, las dos
// vías se juntan en la del centro y ahí se cambia de sentido. u es el avance de la cabeza del tren en el circuito.
const paradas=[]
function armarLinea(){
 const a=estaciones[0],z=estaciones[estaciones.length-1]
 SUR=a.inicio-150;NORTE=z.fin+150;VUELTA=NORTE-SUR;LOOP=2*VUELTA
 for(const e of estaciones){
  paradas.push({u:e.centro+LARGO_TREN/2-SUR,e,sentido:1})
  paradas.push({u:VUELTA+(NORTE-(e.centro-LARGO_TREN/2)),e,sentido:-1})
 }
 paradas.push({u:VUELTA,cola:true},{u:LOOP,cola:true})
 paradas.sort((p,q)=>p.u-q.u)
}
export const modU=u=>((u%LOOP)+LOOP)%LOOP
// s de la cabeza y sentido.
export function enLinea(u){u=modU(u);return u<=VUELTA?{s:SUR+u,sentido:1}:{s:NORTE-(u-VUELTA),sentido:-1}}
const suave=t=>{t=max(0,min(1,t));return t*t*(3-2*t)}
// Lateral de la vía en s para un sentido: se junta al centro en las colas.
export function lateralVia(s,sentido){
 const f=min(suave((s-SUR)/70),suave((NORTE-s)/70))
 return sentido*VIA*f
}
// Pose de un coche: centro, adelante (F) y derecha (R) en planta, cota del riel y pendiente.
export function poseCoche(tren,k,o={}){
 const {s,sentido}=enLinea(tren.u),c=s-sentido*(k*PASO+PASO/2)
 const a=c-sentido*9,b=c+sentido*9
 const pa=puntoMetro(a,lateralVia(a,sentido)),pb=puntoMetro(b,lateralVia(b,sentido))
 let fx=pb.x-pa.x,fz=pb.z-pa.z;const l=hypot(fx,fz)||1;fx/=l;fz/=l
 o.x=(pa.x+pb.x)/2;o.z=(pa.z+pb.z)/2;o.fx=fx;o.fz=fz;o.rx=-fz;o.rz=fx
 const ya=cotaMetro(a,altura),yb=cotaMetro(b,altura)
 // m: pendiente hacia adelante; el piso del coche a x metros del centro queda en y + PISO + x·m.
 o.y=cotaMetro(c,altura);o.m=(yb-ya)/18;o.s=c;o.sentido=sentido;o.giro=atan2(-fz,fx)
 return o
}

// ---------- Trenes ----------
export const trenes=[]
export function crearTrenes(n=10){
 if(trenes.length)return trenes
 // Repartidos en paradas a lo largo del circuito, con las puertas abiertas.
 const estacionales=paradas.filter(p=>!p.cola)
 for(let k=0;k<n;k++){
  const p=estacionales[floor(k*estacionales.length/n)]
  trenes.push({id:k,u:p.u,v:0,espera:4+k*2.3%ESPERA,puertas:1,modo:'auto',parada:p,numero:k+1,dirigido:false})
 }
 return trenes
}
// El tren de adelante en el circuito y el espacio libre hasta su cola.
function delante(t){
 let mejor=null,g=Infinity
 for(const q of trenes){if(q===t)continue;const d=modU(q.u-LARGO_TREN-t.u);if(d<g){g=d;mejor=q}}
 return [mejor,g]
}
function siguienteParada(u){
 let mejor=null,d=Infinity
 for(const p of paradas){const x=modU(p.u-u);if(x<d&&x>-1e-6){d=x;mejor=p}}
 return [mejor,d]
}
const permitida=d=>sqrt(2*FRENA*max(0,d))
// Avanza un tren. `mando` (solo manual): {f, freno}. Devuelve eventos: 'llega', 'sale', 'vuelta'.
export function marchar(t,dt,mando=null){
 const ev=t.eventos||(t.eventos=[]);ev.length=0
 const [,gap]=delante(t),libre=gap-MARGEN
 if(t.modo==='auto'){
  if(t.v===0&&t.espera>0){
   t.espera-=dt
   t.puertas=min(1,max(0,t.puertas+(t.espera>2.6&&t.parada&&!t.parada.cola?1:-1)*dt/1.6))
   if(t.espera<=0&&t.puertas>0){t.espera=.01}
   if(t.espera<=0){
    if(t.parada?.cola)vuelta(t)
    ev.push('sale')
    t.parada=null
   }
   return ev
  }
  const [p,d]=siguienteParada(t.u+.01)
  const lim=min(VMAX,permitida(d),permitida(libre))
  if(t.v<lim)t.v=min(lim,t.v+ACELERA*dt);else t.v=max(lim,t.v-FRENA*1.4*dt)
  if(lim<.25&&d<.6){t.u=modU(p.u);t.v=0;t.parada=p;t.espera=p.cola?ESPERA_COLA:ESPERA;ev.push('llega');return ev}
  t.u=modU(t.u+min(t.v*dt,max(0,d)+.001))
  return ev
 }
 // Manual: tracción y freno del jugador, y la protección automática que no deja pasar de 80, alcanzar a otro tren ni salirse.
 const f=mando?.f??0,frenoMano=mando?.freno
 const [p,d]=siguienteParada(t.u+.01),fin=p?.cola?d:Infinity
 if(t.puertas>0){
  t.v=0
  if(f>0)t.cerrando=true
  if(t.cerrando)t.puertas=max(0,t.puertas-dt/1.6)
  if(t.puertas===0){t.cerrando=false;ev.push('sale');t.parada=null}
  return ev
 }
 let a=f>0?ACELERA*f:f<0?FRENA*1.3*f:-.04
 if(frenoMano)a=-EMERGENCIA
 const tope=min(VMAX,permitida(libre),permitida(fin-.3))
 t.v=max(0,t.v+a*dt)
 t.atp=t.v>tope+.05
 if(t.atp)t.v=max(tope,t.v-EMERGENCIA*dt)
 t.v=min(t.v,VMAX)
 const paso=t.v*dt
 t.u=modU(t.u+(p?.cola?min(paso,max(0,d)):paso))
 if(t.v===0&&!t.quieto){
  t.quieto=true
  // Detenido frente a un andén, con el tren dentro: se abren las puertas.
  const q=paradaEnAnden(t.u)
  if(q){t.parada=q;t.puertas=.001;ev.push('llega')}
  else if(p?.cola&&d<1){ev.push('fin')}
 }else if(t.v>0)t.quieto=false
 if(t.puertas>0&&t.puertas<1)t.puertas=min(1,t.puertas+dt/1.6)
 return ev
}
// Parada de estación a menos de 9 m de la cabeza.
function paradaEnAnden(u){
 for(const p of paradas)if(!p.cola&&abs(modU(u-p.u+LOOP/2)-LOOP/2)<9)return p
 return null
}
export function abrirPuertasManual(t){if(t.v===0&&t.puertas<1&&paradaEnAnden(t.u))t.puertas=max(t.puertas,.001)}
// Cambio de sentido en la cola: la cabeza pasa a la otra punta del tren.
function vuelta(t){
 t.u=modU(t.u+LARGO_TREN);t.vueltas=(t.vueltas||0)+1
 t.eventos.push('vuelta')
}
export function vueltaManual(t){if(t.v===0)vuelta(t)}
// De manual a automático: el tren sigue solo hasta la próxima parada.
export function soltarMando(t){t.modo='auto';t.dirigido=false;t.atp=false;if(t.puertas>0){t.v=0;t.espera=Math.max(t.espera||0,6)}}
export function tomarMando(t){t.modo='manual';t.dirigido=true;t.espera=0;t.quieto=t.v===0}
export const proximaParada=t=>{const [p]=siguienteParada(t.u+(t.v===0&&t.parada?1:.01));return p}
export const paradaDe=(e,sentido)=>paradas.find(p=>p.e===e&&p.sentido===sentido)
export const paradaActual=t=>t.v===0&&t.parada&&!t.parada.cola?t.parada:null

// ---------- Pisos a pie ----------
// Candidatas en (x,z) de estaciones, edificios y patio.
export function losasEn(x,z,fn){
 const l=cerca(x,z);if(!l)return
 for(const e of l){
  if(x<e.caja.x0||x>e.caja.x1||z<e.caja.z0||z>e.caja.z1)continue
  asegurar(e)
  const [s,ll]=e.M.sl(x,z)
  for(const q of e.losas)if(enLosa(q,s,ll))fn(cotaLosa(q,s,ll),q)
 }
}
export const enAlguna=(x,z)=>!!cerca(x,z)?.some(e=>x>=e.caja.x0&&x<=e.caja.x1&&z>=e.caja.z0&&z<=e.caja.z1)
// Muros de los edificios: el perímetro en cada piso, con la puerta en la calle y el hueco del puente en la pasarela.
export function chocaMuro(x,z,r,y){
 const l=cerca(x,z);if(!l)return false
 for(const e of l){
  if(x<e.caja.x0-r||x>e.caja.x1+r||z<e.caja.z0-r||z>e.caja.z1+r)continue
  asegurar(e)
  const [s,ll]=e.M.sl(x,z)
  for(const a of e.accesos){
   if(s<a.s0-r-.2||s>a.s1+r+.2||ll<a.l0-r-.2||ll>a.l1+r+.2)continue
   const nivel=y<a.y1+2.6?1:y<a.yV+2.6?2:!a.mezz&&abs(y-a.yA)<2.6?3:0
   if(!nivel)continue
   const t=.18
   // Distancia a cada cara y si cae en una abertura.
   const caras=[['s',a.s0],['s',a.s1],['l',a.l0],['l',a.l1]]
   for(const [eje,v] of caras){
    const d=eje==='s'?abs(s-v):abs(ll-v),dentro=eje==='s'?ll>a.l0-r&&ll<a.l1+r:s>a.s0-r&&s<a.s1+r
    if(!dentro||d>r+t)continue
    const p=a.puerta
    if(nivel===1&&p.eje===eje&&abs(v-(eje==='s'?p.s:p.l))<.01&&abs((eje==='s'?ll-p.l:s-p.s))<1.9)continue
    if(nivel===3&&!a.mezz&&eje==='l'&&abs(v-(a.m>0?a.l0:a.l1))<.01&&abs(s-a.sb)<1.6)continue
    return true
   }
  }
 }
 return false
}
// Cotas de pared a pared: dónde están las puertas a la calle (por ahí se baja al terreno).
export function enPuerta(x,z){
 const l=cerca(x,z);if(!l)return false
 for(const e of l)for(const q of asegurar(e).losas)if(q.entrada){const [s,ll]=e.M.sl(x,z);if(enLosa(q,s,ll,1.2))return true}
 return false
}
// La estación cuyo bloque contiene el punto.
export function estacionEn(x,z){
 const l=cerca(x,z);if(!l)return null
 for(const e of l)if(x>=e.caja.x0&&x<=e.caja.x1&&z>=e.caja.z0&&z<=e.caja.z1)return e
 return null
}
// Nivel que se pisa en una estación: 'Nivel 3 · Andén hacia Calle 72' y similares.
export function nivelEn(e,x,z,y){
 asegurar(e)
 let mejor=null,m=.7
 const [s,ll]=e.M.sl(x,z)
 for(const q of e.losas)if(enLosa(q,s,ll)){const h=cotaLosa(q,s,ll);if(abs(h-y)<m){m=abs(h-y);mejor=q}}
 return mejor
}
// Ascensor o caseta a la mano.
export function ascensorEn(x,z,y){
 const l=cerca(x,z);if(!l)return null
 for(const e of l)for(const a of asegurar(e).ascensores){
  for(const [i,p] of a.paradas.entries()){
   const [px,pz]=e.M.xz(p.s,p.l)
   if(hypot(x-px,z-pz)<1.9&&abs(y-p.y)<1.2)return {a,e,i,p}
  }
 }
 return null
}
export function casetaEn(x,z,r=2.6){
 for(const c of casetas)if(hypot(x-c.x,z-c.z)<r)return c
 return null
}
// Puntos de llegada del mapa: la calle frente a cada estación y el patio.
export function destinos(){
 preparar()
 const r=estaciones.map(e=>{asegurar(e);const a=e.accesos[0],[x,z]=e.M.xz(a.puerta.s+(a.puerta.eje==='s'?-4:0),a.puerta.l-(a.puerta.eje==='l'?a.m*4:0));return {nombre:e.nombre,x,z,a:e.M.a}})
 const [x,z]=mundoPatio(436,52)
 r.push({nombre:'Patio Taller El Corzo',x,z,a:0})
 return r
}
export {cotaLosa,enLosa}
