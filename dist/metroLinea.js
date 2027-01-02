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
import {obstaculosObrasMetro} from './metroObras.js'
import {murosInstitucionales} from './cerramientos.js'
import {ramales,mundoPatio as enPatio,composicionesPatio,accesoPatio} from './patioTaller.js'
import {accesosMetro as fichas} from './metroAccesos.js'
import {estacionesTM,ANDEN as ANDEN_TM,fijarHuecoTM,pisoTM} from './pisoTM.js'
const {abs,atan2,ceil,cos,floor,hypot,max,min,round,sin,sqrt,PI}=Math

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
export const NOMBRES=['Gibraltar','Portal Américas','Ciudad Kennedy','Timiza','Hospital de Kennedy','Avenida Boyacá','Avenida 68',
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
// Rectángulo de mayor área, alineado con s y l, dentro de un polígono [[s,l]…]: celdas de 50 cm y el método del histograma.
function rectanguloEn(pol,retiro=0,paso=.5,fuera=[]){
 const S=pol.map(p=>p[0]),L=pol.map(p=>p[1]),s0=min(...S),l0=min(...L),ns=ceil((max(...S)-s0)/paso),nl=ceil((max(...L)-l0)/paso)
 const dentro=(s,l)=>{if(fuera.some(([u,v,p,q])=>s>u&&s<v&&l>p&&l<q))return false;let c=false;for(let i=0,j=pol.length-1;i<pol.length;j=i++){const [X,Z]=pol[i],[a,b]=pol[j];if((Z>l)!==(b>l)&&s<X+(a-X)*(l-Z)/(b-Z))c=!c}return c}
 const alto=new Int32Array(nl);let mejor=[0,0,0,0,0]
 for(let i=0;i<ns;i++){
  const s=s0+(i+.5)*paso
  for(let j=0;j<nl;j++)alto[j]=dentro(s,l0+(j+.5)*paso)?alto[j]+1:0
  // Mayor rectángulo bajo el histograma de esta columna (alto en celdas a lo largo de s, hacia atrás).
  const pila=[]
  for(let j=0;j<=nl;j++){
   const h=j<nl?alto[j]:0
   while(pila.length&&alto[pila.at(-1)]>=h){const k=pila.pop(),hh=alto[k],izq=pila.length?pila.at(-1)+1:0,area=hh*(j-izq);if(area>mejor[0])mejor=[area,i-hh+1,i+1,izq,j]}
   pila.push(j)
  }
 }
 const [,a,b,c,d]=mejor
 return [s0+a*paso+retiro,s0+b*paso-retiro,l0+c*paso+retiro,l0+d*paso-retiro]
}
// Anexos: si el edificio ocupa menos del 80 % de su lote (lotes en L o en trapecio), se completa con volúmenes cerrados de la misma
// altura y fachada en lo que sobra del lote, sin tapar puertas con sus rampas, la pasarela al andén ni las del segundo piso.
function anexosDe(e,a){
 a.anexos=[]
 if(!a.lote)return
 let area=0;for(let i=0,j=a.lote.length-1;i<a.lote.length;j=i++)area+=(a.lote[j][0]+a.lote[i][0])*(a.lote[j][1]-a.lote[i][1]);area=abs(area)/2
 const libres=[...a.puertas.map(p=>p.eje==='l'?[p.s-3,p.s+3,p.l-7*(p.o<0?1:0)-.5,p.l+7*(p.o>0?1:0)+.5]:[p.s-7*(p.o<0?1:0)-.5,p.s+7*(p.o>0?1:0)+.5,p.l-3,p.l+3])]
 const adentro=a.m>0?a.l0:a.l1,hacia=(s0,s1)=>[s0,s1,adentro-(a.m>0?40:0),adentro+(a.m>0?0:40)]
 // Frente al eje quedan libres la pasarela al andén (en sb, como la pone armarAcceso) y las del segundo piso.
 const sc=(a.s0+a.s1)/2,sb=max(-e.medio+6,min(e.medio-6,max(a.s0+2.5,min(a.s1-2.5,sc))))
 libres.push(hacia(sb-4,sb+4),...(a.cruces??[]).map(c=>hacia(c.s-c.ancho/2-2,c.s+c.ancho/2+2)))
 let ocupado=(a.s1-a.s0)*(a.l1-a.l0)
 const fuera=[[a.s0-.5,a.s1+.5,a.l0-.5,a.l1+.5],...libres]
 for(let k=0;k<4&&ocupado<.8*area;k++){
  const r=rectanguloEn(a.lote,.5,.5,fuera),ds=r[1]-r[0],dl=r[3]-r[2]
  if(ds<4||dl<4||ds*dl<.03*area)break
  a.anexos.push(r);fuera.push([r[0]-.5,r[1]+.5,r[2]-.5,r[3]+.5]);ocupado+=ds*dl
 }
}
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
  // Edificio lateral: el rectángulo más grande (en el marco de la estación) que cabe en el lote, con medio metro de retiro. En los
  // lotes casi rectangulares ocupa más del 80 % del lote, como en los planos.
  // Si el rectángulo queda de menos de 20 m de largo (lotes angostos), no caben las escaleras a lo largo: se usa la caja del lote,
  // acortada a 22 m de fondo.
  // En los angostos (de menos de unos 20 m de largo) las escaleras van en ida y vuelta con descanso (armarAcceso).
  else [s0,s1,l0,l1]=rectanguloEn(ring.map(([x,z])=>e.M.sl(x,z)),.5)
  if(s1-s0<10||l1-l0<8)continue
  e.mezz||=mezz
  e.accesos.push({e,s0,s1,l0,l1,mezz,m:mezz?0:l0>0?1:-1,lote:mezz?null:ring.map(([x,z])=>e.M.sl(x,z)),anexos:[]})
 }
 for(const e of estaciones){
  // Edificio mínimo si una estación quedó sin lote útil: a la derecha, frente al centro.
  if(!e.accesos.length)e.accesos.push({e,s0:-14,s1:14,l0:e.ancho+6,l1:e.ancho+22,mezz:false,m:1})
  e.tipo=e.mezz?'mezzanine':e.i===6?'especial':'lateral'
  const pts=[[-e.medio-4,-e.ancho-4],[e.medio+4,e.ancho+4],...e.accesos.flatMap(a=>[[a.s0-2,a.l0-3],[a.s1+2,a.l1+3],...(a.lote??[])]),
   ...(PUENTES_CALLE[e.i]?[[0,-PUENTES_CALLE[e.i].hasta-16],[0,PUENTES_CALLE[e.i].hasta+16]]:[])]
  const S=pts.map(p=>p[0]),L=pts.map(p=>p[1]),esq=[[min(...S),min(...L)],[max(...S),min(...L)],[max(...S),max(...L)],[min(...S),max(...L)]].map(([s,l])=>e.M.xz(s,l))
  e.caja={x0:min(...esq.map(p=>p[0]))-2,x1:max(...esq.map(p=>p[0]))+2,z0:min(...esq.map(p=>p[1]))-2,z1:max(...esq.map(p=>p[1]))+2}
  indexar(e,e.caja.x0,e.caja.z0,e.caja.x1,e.caja.z1)
  for(const a of e.accesos)a.puertas=puertasDe(e,a)
  cruces(e)
  for(const c of e.cruces)if(c.tm)planTM(e,c)
  for(const a of e.accesos)anexosDe(e,a)
  casetas.push({...sitioCaseta(e),nombre:e.nombre,e})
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
 // Pasarelas del segundo piso entre los edificios de los dos costados: una losa de vestíbulo a vestíbulo, bajo el tablero.
 for(const c of e.cruces){
  const A=c.a,B=c.b,lA=A.m>0?A.l0:A.l1,lB=B.m>0?B.l0:B.l1
  c.lA=lA;c.lB=lB;c.yA=A.yV;c.yB=B.yV
  c.libre=cotaMetro(e.centro+c.s,altura)-2.1-max(c.yA,c.yB)
  // Sin alto libre bajo el tablero (un vestíbulo muy alto) no se hace; se quita también de los edificios.
  if(c.libre<2.3){c.omitida=true;if(c.huecosTM)fijarHuecoTM(e.i+':'+c.s,null);for(const X of [A,B])X.cruces=X.cruces.filter(q=>q.s!==(X===A?c.s:c.sB));continue}
  e.losas.push(losa(e,c.s-c.ancho/2,c.s+c.ancho/2,lA,lB,c.yA,c.yB,'l',2,{cruce:true}))
  // Corredor junto a la fachada del otro edificio, del cruce a su puerta (si no se enfrentan).
  if(abs(c.sB-c.s)>.5){c.lC=lB-B.m*c.ancho;e.losas.push(losa(e,min(c.s,c.sB)-c.ancho/2,max(c.s,c.sB)+c.ancho/2,lB,c.lC,c.yB,c.yB,'s',2,{cruce:true}))}
  if(c.tm)bajadaTM(e,c)
 }
 for(const c of casetas)if(c.e===e)c.y=altura(c.x,c.z)
 return e
}
// Conexión con TransMilenio: donde la ficha dice que la pasarela paga de TransMilenio baja a la estación del separador y esa
// estación queda debajo, una escalera fija sale del costado de la pasarela a lo largo del separador hasta el andén de TransMilenio,
// y un ascensor del otro costado hace lo mismo. Los dos van del mismo lado del andén TM (el más ancho), a más de 1,15 m del eje:
// las columnas del viaducto están en el eje y miden 1,9 m.
// planTM (sin cotas, en preparar) decide el sentido, el lado, el descanso y si cabe el ascensor, y deja anotado el hueco de la
// cubierta de la estación TM; bajadaTM (con las cotas, en asegurar) arma escalera y ascensor.
// La escalera baja en dos tramos con un descanso entre ellos, largo lo justo para que el pie quede donde no paran los buses: fuera
// de las puertas del lado del andén por donde baja (cada grupo de puertas ocupa el articulado, de unos 7 m antes a 6,5 m después de su
// centro; puertasBus de articulado.js), y se deja otro par de metros de margen.
// c.planTM = {d,lado,l,sAsc,asc,descanso}; c.bajada = {s0,s1,l,w,y0,y1,tramos:[[s0,s1,y0,y1]…],rellano:[s0,s1,y]}; c.ascTM = {s,l,paradas}.
const ANCHO_BAJADA=.8,CAIDA_TIPICA=6,PENDIENTE=.58
function planTM(e,c){
 const [cx,cz]=e.M.xz(c.s,0)
 // Piezas del andén TM en el marco: [s0,s1,l0,l1] de cada una, y los tramos de s ocupados por los buses en cada lado.
 const piezas=[],buses={'-1':[],'1':[]}
 for(const t of estacionesTM){
  if(hypot(t.x-cx,t.z-cz)>220)continue
  for(const p of t.piezas){
   const q=p.puntos.map(([x,z])=>e.M.sl(x,z)),ss=q.map(v=>v[0]),ll=q.map(v=>v[1]);piezas.push([min(...ss),max(...ss),min(...ll),max(...ll)])
   for(const b of p.bordes??[]){
    if(b[0]!==2)continue
    const [s0,l0]=e.M.sl(b[1],b[2]),[s1,l1]=e.M.sl(b[3],b[4]),largo=abs(s1-s0),n=p.tipo===5?max(1,floor(largo/30)):largo>40?2:1
    for(let i=0;i<n;i++){const sc=min(s0,s1)+largo*(i+.5)/n;buses[(l0+l1)/2>0?'1':'-1'].push([sc-9,sc+9])}
   }
  }
 }
 // ¿El andén TM cubre todo el tramo [u,v] en s con 2,75 m o más hacia `lado`? Vale una cadena de piezas seguidas (vagones y el
 // pasillo entre ellos).
 const ancho=(u,v,lado)=>{
  const a=min(u,v),b=max(u,v),p=piezas.filter(([s0,s1,l0,l1])=>s1>a&&s0<b&&lado*(lado>0?l1:l0)>=2.75).sort((x,y)=>x[0]-y[0])
  let hasta=a+.3
  for(const [s0,s1] of p){if(s0>hasta+.5)break;hasta=max(hasta,s1)}
  return hasta>=b-.3
 },corrida=CAIDA_TIPICA/PENDIENTE
 for(const d of [1,-1]){
  const sa=c.s+d*c.ancho/2
  for(const lado of [1,-1]){
   // Descanso de 2 m como mínimo; se alarga de a medio metro hasta que el segundo tramo, el pie y 2,5 m más allá queden lejos de
   // las puertas de los buses.
   let descanso=null
   for(let L=2;L<=30;L+=.5){
    const pie=sa+d*(corrida+L),u=min(pie-d*(corrida/2+.5),pie+d*2.5),v=max(pie-d*(corrida/2+.5),pie+d*2.5)
    if(!ancho(sa,pie+d*2.5,lado))break
    if(!buses[lado].some(([p,q])=>v>p&&u<q)){descanso=L;break}
   }
   if(descanso==null)continue
   const l=lado*(1.15+ANCHO_BAJADA),sAsc=c.s-d*(c.ancho/2+1.3),asc=ancho(sAsc-1.1,sAsc+1.1,lado),la=lado*2
   c.planTM={d,lado,l,sAsc,asc,descanso}
   // Huecos de la cubierta TM: del ancho de la escalera (y su baranda), hasta donde el último tramo ya pasa por debajo del techo con
   // la cabeza libre; el del ascensor, del ancho de su caja. [x0,z0,x1,z1,medio ancho]
   const huecos=[[...e.M.xz(sa,l),...e.M.xz(sa+d*(corrida+descanso-2.2),l),ANCHO_BAJADA+.2]]
   if(asc)huecos.push([...e.M.xz(sAsc-1.1,la),...e.M.xz(sAsc+1.1,la),1.2])
   c.huecosTM=huecos;fijarHuecoTM(e.i+':'+c.s,huecos)
   return
  }
 }
}
function bajadaTM(e,c){
 const P=c.planTM;if(!P)return
 fijarHuecoTM(e.i+':'+c.s,c.huecosTM)
 const {d,l,sAsc,descanso}=P,w=ANCHO_BAJADA,sa=c.s+d*c.ancho/2
 // La pasarela sube o baja a lo largo de l: la escalera y el ascensor arrancan a la cota que tiene donde salen.
 const yP=l=>c.yA+(c.yB-c.yA)*(l-c.lA)/(c.lB-c.lA||1),y0=yP(l)
 // Cota del andén TM en un punto: la de su piso (puede ir a nivel, sin seguir el terreno); si no hay andén, la nominal.
 const andenEn=(x,z)=>altura(x,z)+(pisoTM(x,z,ANDEN_TM,altura,5)||ANDEN_TM)
 // Pie de la escalera: el andén TM donde llega (se itera: la corrida depende de la cota del pie).
 let corrida=CAIDA_TIPICA/PENDIENTE
 for(let k=0;k<2;k++){const [bx,bz]=e.M.xz(sa+d*(corrida+descanso),l);corrida=max(3,(y0-andenEn(bx,bz))/PENDIENTE)}
 const s1=sa+d*corrida/2,s2=s1+d*descanso,s3=s2+d*corrida/2,[bx,bz]=e.M.xz(s3,l),yB=andenEn(bx,bz),ym=(y0+yB)/2
 c.bajada={s0:sa,s1:s3,l,w,y0,y1:yB,tramos:[[sa,s1,y0,ym],[s2,s3,ym,yB]],rellano:[s1,s2,ym]}
 e.losas.push(losa(e,sa,s1,l-w,l+w,y0,ym,'s',2,{cruce:true,escalera:true,tm:true}))
 e.losas.push(losa(e,s1,s2,l-w,l+w,ym,ym,'s',2,{cruce:true,tm:true}))
 e.losas.push(losa(e,s2,s3,l-w,l+w,ym,yB,'s',2,{cruce:true,escalera:true,tm:true}))
 if(P.asc){const la=P.lado*2,[px,pz]=e.M.xz(sAsc,la)
  c.ascTM={s:sAsc,l:la,lado:-d,paradas:[{nombre:'Pasarela',s:sAsc+d*1.3,l:la,y:yP(la)},{nombre:'TransMilenio',s:sAsc-d*1.3,l:la,y:andenEn(...e.M.xz(sAsc-d*1.3,la))}]}
  c.ascTM.asc=c.ascTM;e.ascensores.push(c.ascTM)
  // Rellano entre la pasarela y la puerta de arriba del ascensor.
  e.losas.push(losa(e,c.s-d*c.ancho/2,sAsc,la-.9,la+.9,yP(la),yP(la),'s',2,{cruce:true,tm:true}))
 }
}
const round2=x=>Math.round(x/2)*2
// La caseta queda en la calle, por fuera de los lotes de la estación: en obra son macizos (obstaculosMetro) y de otro modo
// nadie llega a activar el metro. Se prueban puntos a 3 m de cada lado de los lotes, lejos del separador en obra y de los
// edificios de acceso, y gana el más cercano a la puerta del primer edificio. No depende de las cotas.
// giro: rotación en y para que la ventanilla mire a la calle, de espaldas al lote (atan2 de la dirección a la que mira).
const dentroAnillo=(x,z,r)=>{let k=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [X,Z]=r[i],[a,b]=r[j];if((Z>z)!==(b>z)&&x<X+(a-X)*(z-Z)/(b-Z))k=!k}return k}
const distAnillo=(x,z,r)=>{let d=Infinity;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[j],[X,Z]=r[i],dx=X-a,dz=Z-b,t=max(0,min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)));d=min(d,hypot(x-a-dx*t,z-b-dz*t))}return d}
function sitioCaseta(e){
 const anillos=lotesPlanoMetro.filter(([n])=>n===e.numero).map(([n,oid,plano])=>n===16?accesosMetro[oid===2?0:1]:plano)
 const a=e.accesos[0],lc=(a.l0+a.l1)/2,sc=(a.s0+a.s1)/2
 const [px,pz]=e.M.xz(a.mezz?a.s0:sc,a.mezz?lc:a.m>0?a.l0:a.l1)
 // Lo que estorba en obra alrededor: materiales, hileras de barreras y cercas (también las de la obra).
 const estorbos=[...anillos],i0=round((e.caja.x0-40)/256),i1=round((e.caja.x1+40)/256),j0=round((e.caja.z0-40+115)/256),j1=round((e.caja.z1+40+115)/256)
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){
  const id=i+'_'+j
  obstaculosObrasMetro(id,p=>estorbos.push(p),true)
  murosInstitucionales(id,(x,z,l,w,g)=>{const c=cos(g),s=sin(g);estorbos.push([[-l/2,-w/2],[l/2,-w/2],[l/2,w/2],[-l/2,w/2]].map(([u,v])=>[x+c*u-s*v,z+s*u+c*v]))},true)
 }
 // Caja de cada estorbo (con 1,6 m de holgura): descarta de una vez los lejanos del punto que se prueba.
 const cajas=estorbos.map(r=>{let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity;for(const [x,z] of r){x0=min(x0,x);z0=min(z0,z);x1=max(x1,x);z1=max(z1,z)}return [x0-1.6,z0-1.6,x1+1.6,z1+1.6,r]})
 let mejor=null
 for(const r of anillos)for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [x0,z0]=r[j],[x1,z1]=r[i],l=hypot(x1-x0,z1-z0)
  if(l<3)continue
  for(const t of [.5,.25,.75,.1,.9]){
   let nx=(z1-z0)/l,nz=-(x1-x0)/l
   const mx=x0+(x1-x0)*t,mz=z0+(z1-z0)*t
   if(dentroAnillo(mx+nx*.5,mz+nz*.5,r)){nx=-nx;nz=-nz}
   const x=mx+nx*3,z=mz+nz*3,[s,ll]=e.M.sl(x,z)
   if(anillos.some(q=>distAnillo(x,z,q)<2.4)||cajas.some(c=>x>c[0]&&x<c[2]&&z>c[1]&&z<c[3]&&(dentroAnillo(x,z,c[4])||distAnillo(x,z,c[4])<1.6)))continue
   if(abs(ll)<e.ancho+5&&abs(s)<e.medio+40)continue
   if(e.accesos.some(b=>s>b.s0-1.5&&s<b.s1+1.5&&ll>b.l0-1.5&&ll<b.l1+1.5))continue
   // Ni sobre la rampa de una puerta.
   if(e.accesos.some(b=>b.puertas.some(p=>p.eje==='l'?abs(s-p.s)<4.5&&abs(ll-p.l)<6:abs(ll-p.l)<4.5&&abs(s-p.s)<6)))continue
   const d=hypot(x-px,z-pz)
   if(!mejor||d<mejor.d)mejor={x,z,d,nx,nz,giro:atan2(nx,nz)}
  }
 }
 if(mejor)return {x:mejor.x,z:mejor.z,giro:mejor.giro,nx:mejor.nx,nz:mejor.nz}
 const [x,z]=e.M.xz(sc,a.mezz?e.ancho+14:a.m>0?a.l1+3:a.l0-3)
 return {x,z,giro:atan2(-e.M.u,-e.M.v)}
}

// Un edificio de acceso: calle, vestíbulo (o mezzanine) y, en los laterales, el piso de la pasarela con su puente sobre las vías.
// Puertas a la calle de un edificio según la ficha oficial de la estación (metroAccesos.js, flechas del primer piso): la cara de la
// calle, la del viaducto, las puntas hacia Gibraltar o Calle 72, o (en el mezzanine) las caras largas a cada lado de la avenida.
// Cada edificio del juego toma el de la ficha que esté del mismo costado (por rumbo) y más cerca en su punta; sin ficha, la puerta
// mira al eje y el mezzanine tiene una en cada cara larga.
const RUMBO={N:[-.4579,-.889],S:[.4579,.889],E:[.889,-.4579],O:[-.889,.4579]}
// Cuánto mira el costado m de la estación hacia el rumbo k (1 de frente, -1 de espaldas): en un costado SO valen S y O.
const mira=(e,m,k)=>RUMBO[k]?m*(e.M.u*RUMBO[k][0]+e.M.v*RUMBO[k][1]):0
function puertasDe(e,a){
 const sc=(a.s0+a.s1)/2,lc=(a.l0+a.l1)/2,adentro=a.m>0?a.l0:a.l1,afuera=a.m>0?a.l1:a.l0
 const base=a.mezz?[{s:sc,l:a.l0,eje:'l',o:-1},{s:sc,l:a.l1,eje:'l',o:1}]:[{s:sc,l:adentro,eje:'l',o:-a.m}]
 const lista=fichas[e.i]?.edificios??[],extremo=x=>x==='hacia Gibraltar'?-1:x==='hacia Calle 72'?1:0,pos=sc/(e.medio||1)
 const propios=a.mezz?lista.filter(f=>f.mezz):lista.filter(f=>!f.mezz&&mira(e,a.m,f.lado)>.2)
 const candidatos=propios.length?propios:a.mezz?[]:lista.filter(f=>!f.mezz)
 if(!candidatos.length)return base
 // Con varios del mismo costado, el de la punta que corresponde (los de otros edificios del juego se reparten en orden).
 const f=candidatos.reduce((x,y)=>abs(extremo(y.extremo)-pos)<abs(extremo(x.extremo)-pos)?y:x)
 a.ficha=f
 const S=t=>max(a.s0+3,min(a.s1-3,a.s0+t*(a.s1-a.s0))),Lc=max(a.l0+3,min(a.l1-3,lc)),r=[]
 for(const [cara,t] of f.entradas){
  let p
  if(cara==='extremo_gibraltar')p={s:a.s0,l:Lc,eje:'s',o:-1}
  else if(cara==='extremo_72')p={s:a.s1,l:Lc,eje:'s',o:1}
  else{
   let lado=cara==='calle'?afuera:cara==='via'?adentro:null
   if(lado===null){const w=mira(e,1,cara.slice(5));lado=w>.2?a.l1:w<-.2?a.l0:a.mezz?(t<.5?a.l0:a.l1):afuera}
   if(a.mezz&&(cara==='calle'||cara==='via'))lado=t<.5?a.l0:a.l1
   p={s:S(t),l:lado,eje:'l',o:lado===a.l1?1:-1}
  }
  // Dos flechas en la misma cara a menos de 6 m son la misma puerta.
  if(!r.some(q=>q.eje===p.eje&&q.o===p.o&&abs(q.l-p.l)<.01&&abs(q.s-p.s)<6&&(p.eje==='l'||abs(q.l-p.l)<6)))r.push(p)
 }
 return r.length?r:base
}
// Zonas de cada piso según la ficha: salas técnicas, baños y locales como recintos cerrados contra una fachada larga (una franja
// de a lo sumo 5 m, para que siempre quede el pasillo), torniquetes en el borde del área paga y cicloparqueaderos. Una sala no se
// pone donde estorbe una escalera con su descanso, el ascensor o la entrada de una puerta; si no cabe de un lado, prueba el otro.
// Sótano de cicloparqueaderos (donde la ficha lo tiene): 3,6 m bajo la calle, con una escalera fija y eléctrica desde el primer
// piso en una franja libre (que no estorbe otra escalera, el ascensor ni una puerta) y parada del ascensor.
// Pasarelas del segundo piso según la ficha (metroAccesos.js): cruzan la avenida bajo el tablero entre los edificios de los dos
// costados, donde la ficha las pone a lo largo del andén y dentro del tramo que comparten los dos edificios. Si los edificios del
// juego no se enfrentan, cruza frente al que queda en el punto de la ficha y sigue por un corredor junto a la fachada del otro hasta
// su punta más cercana.
function cruces(e){
 e.cruces=[]
 for(const a of e.accesos)a.cruces=[]
 for(const q of fichas[e.i]?.pasarelas??[]){
  let [A,B]=q.une.map(id=>e.accesos.find(a=>!a.mezz&&a.ficha?.id===id))
  if(!A||!B||A===B||A.m===B.m)continue
  const w=q.ancho,meta=-e.medio+q.pos*2*e.medio,en=(X,t)=>max(X.s0+w/2+1,min(X.s1-w/2-1,t))
  // A: donde cruza la avenida (el edificio más cerca del punto de la ficha); B: el otro, que puede quedar corrido.
  if(abs(en(B,meta)-meta)<abs(en(A,meta)-meta))[A,B]=[B,A]
  const s=en(A,meta),sB=en(B,s)
  if(e.cruces.some(c=>abs(c.s-s)<w+2))continue
  const c={s,sB,ancho:w,tipo:q.tipo,tm:q.tm,a:A,b:B}
  e.cruces.push(c);A.cruces.push({s,ancho:w});B.cruces.push({s:sB,ancho:w})
 }
}
const SOTANO=3.6
// Cupos de cicloparqueadero por estación (número de estación, 1 Gibraltar … 16 Calle 72), según la Empresa Metro (El Tiempo,
// 20-feb-2025, «Así será cada piso de las estaciones del metro de Bogotá»). En las estaciones con sótano van ahí; en 1, 2, 6 y 8
// (mezzanine, sin sótano) van en el primer piso.
export const CUPOS_BICI={1:1000,2:1250,3:750,4:750,5:750,6:500,7:500,8:500,9:250,10:750,11:250,12:250,13:500,14:500,15:500,16:750}
// Puentes peatonales de la calle al segundo piso. Puente Aranda está dentro de la glorieta de la carrera 50 y se llega por puentes
// sobre la calzada: salen del área sin pago del piso 2 (posición en la ficha, 0 Gibraltar … 1 Calle 72), a los dos costados, con el
// tablero hasta `hasta` metros del eje (pasada la calzada de la glorieta) y de ahí una escalera hasta la acera.
const PUENTES_CALLE={7:{pos:.9,lados:[-1,1],hasta:44}}
// Ancho de un tramo de escalera: la fija va de l-w a l+w y la eléctrica al lado, de w+.05 a w+1.15 hacia `lado`.
export const MECANICA=1.1,ESCALERA=1.3,ESCALERA_ANDEN=.95
export const franjaTramo=t=>{const w=t.w??.8,a=t.l+t.lado*(w+.05+MECANICA);return [min(t.l-w,t.l+w,a),max(t.l-w,t.l+w,a)]}
function armarSotano(e,a,L,tramo){
 a.sotano=null
 if(!a.ficha?.sotano)return
 const yS=a.y1-SOTANO,largo=SOTANO/.58,ocupado=(s0,s1,l0,l1)=>[
  ...a.tramos.map(t=>[min(t.s0,t.s1)-2,max(t.s0,t.s1)+2,franjaTramo(t)[0]-.3,franjaTramo(t)[1]+.3]),
  [a.asc.s-2.2,a.asc.s+2.2,a.asc.l-2.2,a.asc.l+2.2],
  ...a.puertas.map(p=>p.eje==='l'?[p.s-2.6,p.s+2.6,p.l-4,p.l+4]:[p.s-4,p.s+4,p.l-2.6,p.l+2.6]),
  ...(a.mezz?[]:[[a.sb-2.6,a.sb+2.6,a.l0-1,a.l1+1]]),
  ...(a.cruces??[]).map(c=>[c.s-c.ancho/2-1,c.s+c.ancho/2+1,a.l0-1,a.l1+1]),
  ...a.descansos.map(q=>[q.s0-1,q.s1+1,q.l0-.4,q.l1+.4])].some(([u,v,p,q])=>s0<v&&s1>u&&l0<q&&l1>p)
 for(let ds=0;ds<a.b1-a.b0-largo-4;ds+=1)for(const l of [a.l0+ESCALERA+.4,a.l1-ESCALERA-.4,(a.l0+a.l1)/2]){
  const s0=a.b1-2-largo-ds,lado=l>(a.l0+a.l1)/2?-1:1,[la,lb]=franjaTramo({l,lado,w:ESCALERA})
  if(la<a.l0+.2||lb>a.l1-.2||ocupado(s0-2,s0+largo+2,la,lb))continue
  a.sotano=yS
  L(a.b0,a.b1,a.l0,a.l1,yS,yS,'s',0,{sotano:true})
  tramo(s0,s0+largo,l,yS,a.y1,lado,1,{sotano:true},ESCALERA)
  return
 }
}
function armarZonas(e,a){
 a.salas=[];a.torniquetes=[];a.bicis=[];a.filasBici=[];a.muebles=[]
 const z=a.ficha?.zonas;if(!z)return
 const largo=a.s1-a.s0,S=t=>a.s0+t*largo,fondo=min(5,(a.l1-a.l0)*.35)
 const alturas={0:a.sotano,1:a.y1,2:a.yV,3:a.mezz?null:a.yA}
 const calle=a.mezz?1:a.m,franjaDe=lado=>lado>0?[a.l1-fondo,a.l1]:[a.l0,a.l0+fondo]
 const estorbos=[
  ...a.tramos.map(t=>[min(t.s0,t.s1)-2.5,max(t.s0,t.s1)+2.5,franjaTramo(t)[0]-.4,franjaTramo(t)[1]+.4]),
  [a.asc.s-2.4,a.asc.s+2.4,a.asc.l-2.4,a.asc.l+2.4],
  ...a.puertas.map(p=>p.eje==='l'?[p.s-2.8,p.s+2.8,p.l-4.5,p.l+4.5]:[p.s-4.5,p.s+4.5,p.l-2.8,p.l+2.8]),
  ...(a.mezz?[]:[[a.sb-2.6,a.sb+2.6,a.l0-1,a.l1+1]]),
  ...(a.cruces??[]).map(c=>[c.s-c.ancho/2-1,c.s+c.ancho/2+1,a.l0-1,a.l1+1]),
  ...a.salidas.map(q=>[q.s-2.5,q.s+2.5,a.l0-1,a.l1+1]),
  ...a.descansos.map(q=>[q.s0-1,q.s1+1,q.l0-.4,q.l1+.4])
 ]
 const libre=(s0,s1,l0,l1,y)=>!estorbos.some(([u,v,p,q])=>s0<v&&s1>u&&l0<q&&l1>p)&&!a.salas.some(q=>q.y===y&&s0<q.s1&&s1>q.s0&&l0<q.l1&&l1>q.l0)
 for(const [nivel,lista] of Object.entries(z)){
  const y=alturas[nivel];if(y==null)continue
  for(const [tipo,d,h,franja] of lista){
   const baja=nivel==='1'||nivel==='0',s0=max((baja?a.b0:a.s0)+.3,S(d)),s1=min((baja?a.b1:a.s1)-.3,S(h));if(s1-s0<2.5)continue
   if(tipo==='comercial'){
    if(nivel==='0')continue
    // Locales de unos 6 m. La franja 'todo' de la ficha los pone a los dos costados, con un pasillo de 4 m o más al medio.
    const ancho=a.l1-a.l0,dos=franja==='todo'&&ancho>=12,f=dos?min(5,(ancho-4)/2):fondo
    const franjaC=lado=>lado>0?[a.l1-f,a.l1]:[a.l0,a.l0+f]
    const lados=dos?[calle,-calle]:franja==='lado_via'?[-calle,calle]:[calle,-calle],n=max(1,round((s1-s0)/6)),paso=(s1-s0)/n
    if(paso<2.8)continue
    for(let k=0;k<n;k++){
     const u=s0+k*paso+.12,v=s0+(k+1)*paso-.12
     for(const lado of lados){const [l0,l1]=franjaC(lado);if(libre(u,v,l0,l1,y)){a.salas.push({tipo,s0:u,s1:v,l0,l1,y,lado});if(!dos)break}}
    }
   }else if(tipo==='tecnica'||tipo==='banos'){
    const lados=franja==='lado_via'?[-calle,calle]:[calle,-calle]
    // Se parte en tramos de hasta 12 m que saltan lo que estorba.
    for(let u=s0;u<s1-2.4;){
     const v=min(s1,u+12);let puesto=false
     for(const lado of lados){const [l0,l1]=franjaDe(lado);if(libre(u,v,l0,l1,y)){a.salas.push({tipo,s0:u,s1:v,l0,l1,y,lado});puesto=true;break}}
     u=puesto?v+.6:u+1.5
    }
   }else if(tipo==='cicloparqueadero'&&nivel==='1'){
    // En tramos de hasta 8 m por los dos costados, saltando escaleras y ascensor.
    for(let u=s0;u<s1-2;u+=8.5)for(const lado of [calle,-calle]){const [l0,l1]=franjaDe(lado),v=min(s1,u+8);if(libre(u,v,l0,l1))a.bicis.push({s0:u,s1:v,l0,l1,y})}
   }else if(tipo==='paga_metro'&&nivel==='2'){
    for(const [t,b] of [[d,s0],[h,s1]])if(t>.03&&t<.97){
     const [p,q]=franjaDe(calle),l0=calle>0?a.l0+.4:q+.2,l1=calle>0?p-.2:a.l1-.4
     if(libre(b-.5,b+.5,l0,l1))a.torniquetes.push({s:b,l0,l1,y})
    }
   }
  }
 }
 // Mobiliario por el eje del salón, cada 9 m donde no estorba (escaleras, ascensor, puertas, locales ni torniquetes): bancas,
 // pantallas de información con el mapa de la línea y canecas, como en las zonas libres de las fichas.
 const lm=(a.l0+a.l1)/2,TIPOS_MUEBLE=['banca','pantalla','banca','caneca']
 for(const y of [a.y1,a.yV]){
  let k=0
  for(let s=a.s0+6;s<a.s1-6;s+=9){
   if(a.torniquetes.some(t=>t.y===y&&abs(t.s-s)<2.5))continue
   if(!libre(s-1.3,s+1.3,lm-.7,lm+.7,y))continue
   a.muebles.push({tipo:TIPOS_MUEBLE[k++%TIPOS_MUEBLE.length],s,l:lm,y})
  }
 }
 // Sótano: cicloparqueadero con los cupos oficiales de la estación (CUPOS_BICI). Filas dobles de soportes a lo largo, uno cada
 // 0,9 m con una bici a cada lado (1,8 m), y pasillos de 1,8 m; salta la escalera, el ascensor y las salas, y deja 1,5 m junto a
 // los muros. Se llena desde la escalera hacia el fondo hasta completar los cupos.
 const cupos=CUPOS_BICI[e.i+1]
 if(a.sotano!=null&&cupos){
  const yS=a.sotano,tope=[...a.tramos.filter(t=>min(t.y0,t.y1)<a.y1-1).map(t=>[min(t.s0,t.s1)-2.5,max(t.s0,t.s1)+2.5,franjaTramo(t)[0]-1,franjaTramo(t)[1]+1]),
   [a.asc.s-2.6,a.asc.s+2.6,a.asc.l-2.6,a.asc.l+2.6],...a.salas.filter(q=>q.y===yS).map(q=>[q.s0-1,q.s1+1,q.l0-1,q.l1+1])]
  const suelta=(s0,s1,l0,l1)=>!tope.some(([u,v,p,q])=>s0<v&&s1>u&&l0<q&&l1>p)
  const bajada=a.tramos.find(t=>min(t.y0,t.y1)<a.y1-1),desde=bajada&&(bajada.s0+bajada.s1)/2>(a.b0+a.b1)/2?-1:1
  let faltan=Math.ceil(cupos/2)
  for(let k=0;faltan>0;k++){
   const filas=[];for(let l=a.l0+1.5+1.8;l<a.l1-1.5-1.8+.01;l+=5.4)filas.push(l)
   if(!filas.length)break
   // Tramos de cada fila a lo largo del sótano, recorridos desde el lado de la escalera.
   const tramos=[]
   for(const l of filas)for(let u=a.b0+1.5;u<a.b1-1.5-.9;){
    let v=u;while(v+.9<a.b1-1.5&&suelta(u,v+.9,l-1.8,l+1.8))v+=.9
    if(v-u>=1.8){tramos.push({s0:u,s1:v,l,y:yS});u=v+1.8}else u+=.9
   }
   tramos.sort((p,q)=>desde*((p.s0+p.s1)-(q.s0+q.s1)))
   for(const f of tramos){if(faltan<=0)break;const n=min(faltan,Math.round((f.s1-f.s0)/.9));if(desde>0)f.s1=f.s0+n*.9;else f.s0=f.s1-n*.9;faltan-=n;a.filasBici.push(f)}
   break
  }
  a.cuposBici=2*a.filasBici.reduce((t,f)=>t+Math.round((f.s1-f.s0)/.9),0)
 }
}
function armarAcceso(e,a){
 const sc=(a.s0+a.s1)/2,lc=(a.l0+a.l1)/2,[cx,cz]=e.M.xz(sc,lc)
 const adentro=a.mezz?null:a.m>0?a.l0:a.l1,afuera=a.mezz?null:a.m>0?a.l1:a.l0
 a.puerta=a.puertas[0];a.salidas=[];a.descansos=[]
 // Planta baja: en el mezzanine, solo el tramo del primer piso de su ficha (en Puente Aranda, la isleta de la glorieta: la calzada
 // pasa por debajo de las puntas); el resto del edificio va en alto. Siempre con las puertas adentro.
 {a.b0=a.s0;a.b1=a.s1
  const z1=a.mezz?a.ficha?.zonas?.[1]:null
  if(z1?.length){const Lg=a.s1-a.s0,ps=a.puertas.map(p=>p.s)
   const b0=min(a.s0+max(0,min(...z1.map(z=>z[1])))*Lg,...ps.map(v=>v-4)),b1=max(a.s0+min(1,max(...z1.map(z=>z[2])))*Lg,...ps.map(v=>v+4))
   if(b1-b0>24){a.b0=max(a.s0,b0);a.b1=min(a.s1,b1)}}}
 // Suelo del edificio: el más alto de las esquinas, para que no quede enterrado. El mezzanine es largo (138 m) y en pendiente:
 // se toma de las puertas y del centro, para entrar a nivel de la acera (si no, en Gibraltar quedaba 3 m arriba).
 const g=max(...(a.mezz?[...a.puertas.map(p=>[p.s,p.l]),[sc,lc]]:[[a.s0,a.l0],[a.s1,a.l0],[a.s1,a.l1],[a.s0,a.l1],[sc,lc]]).map(([s,l])=>altura(...e.M.xz(s,l))))
 a.g=g;a.y1=g+.2;a.cx=cx;a.cz=cz
 const L=(s0,s1,l0,l1,y0,y1,eje,nivel,extra)=>{const q=losa(e,s0,s1,l0,l1,y0,y1,eje,nivel,{acceso:a,...extra});e.losas.push(q);return q}
 L(a.b0,a.b1,a.l0,a.l1,a.y1,a.y1,'s',1)
 // Rampa de la acera a cada puerta: más larga cuanto más alto quede el piso sobre la acera (hasta 4 m).
 for(const p of a.puertas){
  const fuera=(d)=>p.eje==='l'?e.M.xz(p.s,p.l+p.o*d):e.M.xz(p.s+p.o*d,p.l)
  const d=a.y1-altura(...fuera(2.2)),largo=max(1.6,min(4,d*2.2)),y=altura(...fuera(largo))+.2
  if(p.eje==='l')L(p.s-2.2,p.s+2.2,p.l+p.o*largo,p.l,y,a.y1,'l',1,{entrada:true})
  else L(p.s+p.o*largo,p.s,p.l-2.2,p.l+2.2,y,a.y1,'s',1,{entrada:true})
 }
 a.tramos=[]
 // Tramo de escalera fija con su escalera eléctrica al lado, a lo largo de s: [s0,s1] de abajo hacia arriba, carril en l.
 // `w`: medio ancho de la escalera fija (ESCALERA en los edificios; menos en los andenes, que son angostos).
 const tramo=(s0,s1,l,y0,y1,lado,nivel,extra={},w=ESCALERA)=>{
  const fija=L(s0,s1,l-w,l+w,y0,y1,'s',nivel,{escalera:true,...extra}),mec=L(s0,s1,l+lado*(w+.05),l+lado*(w+.05+MECANICA),y0,y1,'s',nivel,{electrica:true,...extra})
  const t={s0,s1,l,lado,y0,y1,w};a.tramos.push(t)
  // Se corta el piso de abajo bajo la escalera y el de arriba sobre su hueco; queda medio metro en cada punta para empalmar.
  const [fa,fb]=franjaTramo(t),sa=min(s0,s1),sb=max(s0,s1),abajo=y0<y1?s0:s1,arriba=y0<y1?s1:s0,la=fa-.05,lb=fb+.05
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
  const pc=PUENTES_CALLE[e.i]
  if(pc)for(const m of pc.lados){
   const s=a.s0+pc.pos*(a.s1-a.s0),lf=m>0?a.l1:a.l0,lh=m*pc.hasta
   const run=(a.yV-altura(...e.M.xz(s,lh+m*9))-.05)/.58,le=lh+m*run,g2=altura(...e.M.xz(s,le))+.05
   L(s-1.6,s+1.6,lf,lh,a.yV,a.yV,'l',2,{puenteCalle:true})
   L(s-1.3,s+1.3,lh,le,a.yV,g2,'l',2,{escalera:true,entrada:true,puenteCalle:true})
   a.salidas.push({s,lf,lh,le,m,g:g2})
  }
  const r1=(a.yV-a.y1)/.58
  tramo(a.b0+4,a.b0+4+r1,lc-4,a.y1,a.yV,-1,2)
  const largo=(e.anden0-a.yV)/.58
  for(const m of [-1,1]){
   const lm=m*(BORDE+e.ancho)/2,s0=max(a.s0+2,-largo/2)
   e.escaleras.push(...tramo(s0,s0+largo,lm-m*.6,a.yV,e.yA(s0+largo),m,3,{anden:null,lado:m},ESCALERA_ANDEN))
  }
  a.niveles=[['Calle',a.y1],['Mezzanine',a.yV]]
 }else{
  // Edificio lateral (EMB): acceso en la calle, nivel intermedio con taquillas y torniquetes, y nivel superior a la altura del
  // andén, de donde sale la pasarela al andén de su lado. Escalera fija y eléctrica entre cada par de pisos, en zigzag.
  const sb=max(-e.medio+6,min(e.medio-6,max(a.s0+2.5,min(a.s1-2.5,sc)))),yA=e.yA(sb),m=a.m
  a.sb=sb;a.yA=yA;a.yV=a.y1+(yA-a.y1)*.5
  L(a.s0,a.s1,a.l0,a.l1,a.yV,a.yV,'s',2)
  L(a.s0,a.s1,a.l0,a.l1,yA,yA,'s',3,{superior:true})
  // Dos tramos en zigzag lado a lado, tan anchos como deje el fondo del edificio (hasta ESCALERA). Si el edificio es corto para
  // un tramo entero de pendiente .58, cada piso sube en dos tramos de ida y vuelta con un descanso a media altura.
  const completo=a.s1-a.s0-7>=(a.yV-a.y1)/.58
  if(completo){
   const w=max(.8,min(ESCALERA,(a.l1-a.l0-3.35)/4)),largo=(a.yV-a.y1)/.58,l1=afuera-m*(w+.35),l2=afuera-m*(3*w+1.8)
   tramo(a.s0+3.2,a.s0+3.2+largo,l1,a.y1,a.yV,-m,2,{},w)
   tramo(a.s0+3.2+largo,a.s0+3.2,l2,a.yV,yA,-m,3,{},w)
  }else{
   const w=max(.8,min(ESCALERA,(a.l1-a.l0-6)/8)),carril=k=>afuera-m*(w+.35+k*(2*w+1.45)),sA=a.s0+2.5
   for(const [k,ya,yb,nivel] of [[0,a.y1,a.yV,2],[2,a.yV,yA,3]]){
    const ym=(ya+yb)/2,largo=(ym-ya)/.58,sD=sA+largo
    tramo(sA,sD,carril(k),ya,ym,-m,nivel,{},w)
    const [p0,p1]=franjaTramo({l:carril(k),lado:-m,w}),[q0,q1]=franjaTramo({l:carril(k+1),lado:-m,w})
    const d=L(sD,min(a.s1-.4,sD+2.4),min(p0,q0),max(p1,q1),ym,ym,'s',nivel,{descanso:true})
    a.descansos.push(d)
    tramo(sD,sA,carril(k+1),ym,yb,-m,nivel,{},w)
   }
  }
  // Pasarela liviana al andén de este lado, a nivel: del edificio a la fachada de la nave.
  e.puentes.push(L(sb-1.8,sb+1.8,adentro,m*(e.ancho-.4),yA,yA,'s',3,{puente:true}))
  a.niveles=[['Calle',a.y1],['Vestíbulo',a.yV],['Andén',yA]]
 }
 // Ascensor: junto a la pared del lado del eje (o en la punta del mezzanine).
 const asc=a.mezz?{s:a.b0+3,l:lc+3}:{s:min(a.s1-2.2,sc+6),l:adentro+a.m*1.8}
 a.asc=asc
 armarSotano(e,a,L,tramo)
 const paradas=[...(a.sotano!=null?[['Sótano',a.sotano]]:[]),...a.niveles].map(([n,y])=>({nombre:n,s:asc.s,l:asc.l,y}))
 // En el mezzanine, el ascensor llega también a los dos andenes.
 if(a.mezz)for(const m of [-1,1]){
  const ss=max(-e.medio+3,min(e.medio-3,asc.s+8)),ll=m*(e.ancho-1.2)
  paradas.push({nombre:m>0?'Andén hacia Calle 72':'Andén hacia Gibraltar',s:ss,l:ll,y:e.yA(ss),anden:m})
 }
 a.paradas=paradas
 armarZonas(e,a)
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
 // Solo hay cola en Calle 72: en Gibraltar los trenes siguen por su vía hasta el patio taller y dan la vuelta allá.
 paradas.push({u:VUELTA,cola:true})
 paradas.sort((p,q)=>p.u-q.u)
}
export const modU=u=>((u%LOOP)+LOOP)%LOOP
// s de la cabeza y sentido.
export function enLinea(u){u=modU(u);return u<=VUELTA?{s:SUR+u,sentido:1}:{s:NORTE-(u-VUELTA),sentido:-1}}
const suave=t=>{t=max(0,min(1,t));return t*t*(3-2*t)}
// Lateral de la vía en s para un sentido: se junta al centro en la cola de Calle 72; hacia el patio las dos siguen separadas.
export function lateralVia(s,sentido){
 const f=suave((NORTE-s)/70)
 return sentido*VIA*f
}
// Pose de un coche: centro, adelante (F) y derecha (R) en planta, cota del riel y pendiente.
export function poseCoche(tren,k,o={}){
 if(tren.modo==='patio')return posePatio(tren,k,o)
 if(tren.modo==='estacionado')return Object.assign(o,tren.poses[k])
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
// Cuántos trenes hay: VUELTA_S/INTERVALO (42). Con la vuelta por el patio taller cada vuelta es más larga y el intervalo real
// sube un poco, pero la flota se queda igual.
export const INTERVALO=90,VUELTA_S=3800
export function crearTrenes(n=Math.round(VUELTA_S/INTERVALO)){
 if(trenes.length)return trenes
 // Repartidos a lo largo del circuito a la misma distancia, ya en marcha hacia la parada siguiente (ninguno arranca encima de otro).
 for(let k=0;k<n;k++){
  const G=k*circuito()/n,u=modU(min(G,LOOP-.01)),[,d]=siguienteParada(u+.01)
  const t={id:k,u,v:min(VMAX,permitida(d)),espera:0,puertas:0,modo:'auto',parada:null,numero:k+1,dirigido:false}
  if(G>=LOOP){const q=G-LOOP,L2=via().largo;t.modo='patio';t.v=V_PATIO;t.patio=q<L2?{q,dir:1,espera:0}:{q:2*L2-q,dir:-1,espera:0}}
  trenes.push(t)
 }
 return trenes
}
// Circuito completo: la línea (u de 0 a LOOP) y el viaje por el patio (bajada hasta la cola del fondo y subida por la otra
// vía). avance() es la posición de la cabeza en ese circuito, para el bloqueo móvil de todos los trenes a la vez.
export const circuito=()=>LOOP+2*via().largo
export function avance(t){if(t.modo!=='patio')return t.u;const P=t.patio;return P.dir>0?LOOP+P.q:LOOP+2*via().largo-P.q}
// Distancia que tocaría entre trenes si fueran parejos (los manuales no cuentan).
const separacion=()=>{let n=0;for(const q of trenes)if(q.modo==='auto'||q.modo==='patio')n++;return circuito()/max(1,n)}
// El tren de adelante en el circuito y el espacio libre hasta su cola.
function delante(t){
 let mejor=null,g=Infinity
 const C=circuito(),a=avance(t)
 for(const q of trenes){
  if(q===t)continue
  const d=(((avance(q)-LARGO_TREN-a)%C)+C)%C;if(d<g){g=d;mejor=q}
 }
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
 if(t.modo==='estacionado')return ev
 if(t.modo==='patio')return marcharPatio(t,dt,ev)
 const [,gap]=delante(t),libre=gap-MARGEN
 if(t.modo==='auto'){
  if(t.v===0&&t.espera>0){
   t.espera-=dt
   t.puertas=min(1,max(0,t.puertas+(t.espera>2.6&&t.parada&&!t.parada.cola?1:-1)*dt/1.6))
   if(t.espera<=0&&t.puertas>0){t.espera=.01}
   // Regulación: si va muy cerca del de adelante, se queda hasta 40 s más con las puertas abiertas para emparejar el intervalo.
   // No en el último andén antes de una cola (Gibraltar y Calle 72): ahí el de adelante siempre está cerca, dando la vuelta en la
   // cola, y retenerlo frenaba toda la línea (por la cola pasaba un tren cada 108 s en vez de cada 90).
   if(t.espera<=0&&t.parada&&!t.parada.cola&&!siguienteParada(t.u+1)[0]?.cola&&(t.retenido||0)<40&&gap<.85*separacion()){t.espera=.5;t.retenido=(t.retenido||0)+.5}
   if(t.espera<=0){
    t.retenido=0
    if(t.parada?.cola)vuelta(t)
    ev.push('sale')
    t.parada=null
   }
   return ev
  }
  const [p,d]=siguienteParada(t.u+.01)
  // Pasado Gibraltar sigue derecho al patio: llega a la entrada (u=LOOP) a no más de 50 km/h.
  const alPatio=t.u>VUELTA?LOOP-t.u:Infinity
  const lim=min(VMAX,permitida(d),permitida(libre),sqrt(V_LINEA_PATIO*V_LINEA_PATIO+2*FRENA*alPatio))
  if(t.v<lim)t.v=min(lim,t.v+ACELERA*dt);else t.v=max(lim,t.v-FRENA*1.4*dt)
  if(lim<.25&&d<.6){
   t.u=modU(p.u);t.v=0;t.parada=p;t.espera=p.cola?ESPERA_COLA:ESPERA
   ev.push('llega');return ev
  }
  const paso=min(t.v*dt,max(0,d)+.001)
  if(paso>=alPatio){entrarPatio(t,paso-alPatio);ev.push('patio');return ev}
  t.u=modU(t.u+paso)
  return ev
 }
 // Manual: tracción y freno del jugador, y la protección automática que no deja pasar de 80, alcanzar a otro tren ni salirse.
 const f=mando?.f??0,frenoMano=mando?.freno
 const [p,d0]=siguienteParada(t.u+.01),alFin=t.u>VUELTA?LOOP-t.u:Infinity,d=min(d0,alFin),fin=p?.cola||alFin<d0?d:Infinity
 if(t.puertas>0){
  t.v=0
  if(f>0)t.cerrando=true
  // Se abren del todo (las abre el jugador con la acción) y se cierran al acelerar.
  t.puertas=t.cerrando?max(0,t.puertas-dt/1.6):min(1,t.puertas+dt/1.6)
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
 t.u=modU(t.u+(fin<Infinity?min(paso,max(0,d-.01)):paso))
 if(t.v===0&&!t.quieto){
  t.quieto=true
  // Detenido frente a un andén, con el tren dentro: llega a la estación; las puertas las abre el jugador (puedeAbrir).
  const q=paradaEnAnden(t.u)
  if(q){t.parada=q;ev.push('llega')}
  else if(fin<Infinity&&d<1){ev.push('fin')}
 }else if(t.v>0)t.quieto=false
 return ev
}
// Parada de estación a menos de 9 m de la cabeza.
function paradaEnAnden(u){
 for(const p of paradas)if(!p.cola&&abs(modU(u-p.u+LOOP/2)-LOOP/2)<9)return p
 return null
}
export const puedeAbrir=t=>t.modo==='manual'&&t.v===0&&t.puertas===0&&!!paradaEnAnden(t.u)
export function abrirPuertasManual(t){if(puedeAbrir(t)){t.puertas=.001;t.cerrando=false}}
// Cambio de sentido en la cola: la cabeza pasa a la otra punta del tren.
function vuelta(t){
 t.u=modU(t.u+LARGO_TREN);t.vueltas=(t.vueltas||0)+1
 t.eventos.push('vuelta')
}
export function vueltaManual(t){if(t.v===0)vuelta(t)}
// De manual a automático: el tren sigue solo hasta la próxima parada.
export function soltarMando(t){t.modo='auto';t.dirigido=false;t.atp=false;if(t.puertas>0){t.v=0;t.espera=Math.max(t.espera||0,6)}}
export function tomarMando(t){if(t.modo==='patio')return false;t.modo='manual';t.dirigido=true;t.espera=0;t.quieto=t.v===0}
export const proximaParada=t=>{const [p]=siguienteParada(t.u+(t.v===0&&t.parada?1:.01));return p}
export const paradaDe=(e,sentido)=>paradas.find(p=>p.e===e&&p.sentido===sentido)
export const paradaActual=t=>t.v===0&&t.parada&&!t.parada.cola?t.parada:null

// ---------- Vuelta por el patio taller ----------
// Pasado Gibraltar, cada tren sigue por su vía (la de bajada) por el viaducto hasta su comienzo (s=0), que es la entrada del patio
// de El Corzo, y por el acceso del patio hasta la cola del fondo, pasando el cambiavías (accesoPatio de patioTaller.js). Ahí
// cambia de cabina y sale por la otra vía (la de subida) hasta la línea, hacia Calle 72. `q` es la distancia por la vía desde el
// final de la línea (s=SUR) y `dir` el sentido de la marcha (1 entrando, -1 saliendo).
const V_PATIO=25/3.6,V_LINEA_PATIO=50/3.6,ESPERA_PATIO=20
let viaPatio=null
function via(){
 // Por el viaducto, de s=SUR a s=0; después, el acceso del patio (con su cambiavías en 'aguja').
 return viaPatio??={linea:SUR,largo:SUR+accesoPatio.largo,aguja:SUR+accesoPatio.aguja}
}
// Punto de una vía (lado -1 la de bajada, 1 la de subida) a distancia q del final de la línea.
function puntoPatio(q,lado){
 if(q<=SUR){const s=SUR-q,p=puntoMetro(s,lateralVia(s,lado));return {x:p.x,z:p.z,y:cotaMetro(s,altura)}}
 const [u,v]=accesoPatio.punto(q-SUR,lado),[x,z]=enPatio(u,v)
 return {x,z,y:altura(x,z)+.27}
}
function posePatio(t,k,o){
 const {q,dir}=t.patio,lado=dir>0?-1:1,c=q-dir*(k*PASO+PASO/2),pa=puntoPatio(c-dir*9,lado),pb=puntoPatio(c+dir*9,lado),pc=puntoPatio(c,lado)
 let fx=pb.x-pa.x,fz=pb.z-pa.z;const l=hypot(fx,fz)||1;fx/=l;fz/=l
 o.x=(pa.x+pb.x)/2;o.z=(pa.z+pb.z)/2;o.fx=fx;o.fz=fz;o.rx=-fz;o.rz=fx
 o.y=pc.y;o.m=(pb.y-pa.y)/18;o.s=null;o.sentido=-dir;o.giro=atan2(-fz,fx)
 return o
}
function entrarPatio(t,q=0){
 t.modo='patio';t.parada=null;t.espera=0;t.puertas=0;t.patio={q,dir:1,espera:0}
}
// La cola del fondo es una sola vía: un tren que baja no pasa el cambiavías mientras otro esté en la cola o saliendo de ella.
function colaOcupada(t){
 const a=via().aguja-5
 return trenes.some(o=>o!==t&&o.modo==='patio'&&(o.patio.dir>0?o.patio.q>a:o.patio.q+LARGO_TREN>a))
}
function marcharPatio(t,dt,ev){
 const V=via(),P=t.patio
 if(t.v===0&&P.espera>0){
  P.espera-=dt
  // En la cola abre las puertas (se puede bajar al patio) y las cierra antes de salir.
  t.puertas=min(1,max(0,t.puertas+(P.espera>3&&P.dir>0?1:-1)*dt/1.6))
  if(P.espera<=0&&t.puertas>0)P.espera=.01
  // Cambio de cabina: la cabeza pasa a la otra punta y el tren sale por la vía de subida.
  if(P.espera<=0&&P.dir>0){P.dir=-1;P.q=V.largo-LARGO_TREN;ev.push('vuelta')}
  return ev
 }
 const [,gap]=delante(t)
 let d=gap-MARGEN
 if(P.dir>0){d=min(d,V.largo-P.q);if(P.q<V.aguja-10&&colaOcupada(t))d=min(d,V.aguja-10-P.q)}
 // Por el viaducto va a 50 km/h y frena a 25 antes de entrar al patio.
 const vq=P.q<V.linea?(P.dir>0?min(V_LINEA_PATIO,sqrt(V_PATIO*V_PATIO+2*FRENA*(V.linea-P.q))):V_LINEA_PATIO):V_PATIO
 const lim=min(vq,permitida(d))
 if(t.v<lim)t.v=min(lim,t.v+ACELERA*dt);else t.v=max(lim,t.v-FRENA*1.4*dt)
 const paso=min(t.v*dt,max(0,d))
 P.q+=P.dir*paso
 if(P.dir>0&&V.largo-P.q<.3){P.q=V.largo;t.v=0;P.espera=ESPERA_PATIO;ev.push('parqueado');return ev}
 // De vuelta en la línea, hacia Calle 72.
 if(P.dir<0&&P.q<=0){t.modo='auto';t.u=modU(-P.q);t.patio=null;t.espera=0;t.parada=null;ev.push('sale')}
 return ev
}
export const enPatioTaller=t=>t.modo==='patio'
// Composiciones estacionadas en las naves del patio (patioTaller.js): trenes quietos, con la cabeza (coche 0) hacia afuera de la
// nave, fuera del circuito. Se puede subir a ellas desde el piso del patio, con la línea en obra o en operación.
export const estacionados=[]
export function crearEstacionados(){
 if(estacionados.length)return estacionados
 for(let i=0;i+L_COMP<=composicionesPatio.length;i+=L_COMP){
  const poses=composicionesPatio.slice(i,i+L_COMP).map(([u,v,a])=>{
   const r=GIRO_PATIO+a,fx=sin(r),fz=-cos(r),[x,z]=enPatio(u,v)
   return {x,z,y:altura(x,z)+.27,fx,fz,rx:-fz,rz:fx,m:0,s:null,sentido:0,giro:atan2(-fz,fx)}
  })
  estacionados.push({id:'patio'+i/L_COMP,modo:'estacionado',u:0,v:0,puertas:0,espera:0,parada:null,dirigido:false,poses,eventos:[]})
 }
 return estacionados
}
const L_COMP=6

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
   // Anexos: volúmenes cerrados de toda la altura del edificio.
   if(y>a.y1-1&&y<(a.mezz?a.yV:a.yA)+3.4&&a.anexos?.some(([u,v,p,q])=>s>u-r&&s<v+r&&ll>p-r&&ll<q+r))return true
   if(s<a.s0-r-.2||s>a.s1+r+.2||ll<a.l0-r-.2||ll>a.l1+r+.2)continue
   const nivel=a.sotano!=null&&y<a.y1-1.2?4:y<a.y1+2.6?1:y<a.yV+2.6?2:!a.mezz&&abs(y-a.yA)<2.6?3:0
   if(!nivel)continue
   const t=.18,baja=nivel===1||nivel===4,S0=baja?a.b0:a.s0,S1=baja?a.b1:a.s1
   // Distancia a cada cara y si cae en una abertura (en la planta baja, las puntas son las de su tramo).
   const caras=[['s',S0],['s',S1],['l',a.l0],['l',a.l1]]
   for(const [eje,v] of caras){
    const d=eje==='s'?abs(s-v):abs(ll-v),dentro=eje==='s'?ll>a.l0-r&&ll<a.l1+r:s>S0-r&&s<S1+r
    if(!dentro||d>r+t)continue
    if(nivel===1&&a.puertas.some(p=>p.eje===eje&&abs(v-(eje==='s'?p.s:p.l))<.01&&abs((eje==='s'?ll-p.l:s-p.s))<1.9))continue
    if(nivel===3&&!a.mezz&&eje==='l'&&abs(v-(a.m>0?a.l0:a.l1))<.01&&abs(s-a.sb)<1.6)continue
    if(nivel===2&&eje==='l'&&abs(v-(a.m>0?a.l0:a.l1))<.01&&a.cruces?.some(c=>abs(s-c.s)<c.ancho/2-.3))continue
    if(nivel===2&&eje==='l'&&a.salidas.some(q=>abs(v-q.lf)<.01&&abs(s-q.s)<1.3))continue
    return true
   }
   // Salas técnicas, baños y locales: recintos cerrados en su piso.
   for(const q of a.salas??[])if(y>q.y-.3&&y<q.y+2.5&&s>q.s0-r&&s<q.s1+r&&ll>q.l0-r&&ll<q.l1+r)return true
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
 const r=estaciones.map(e=>{asegurar(e);const a=e.accesos[0],[x,z]=e.M.xz(a.puerta.s+(a.puerta.eje==='s'?-4:0),a.puerta.l+(a.puerta.eje==='l'?a.puerta.o*4:0));return {nombre:e.nombre,x,z,a:e.M.a}})
 const [x,z]=mundoPatio(436,52)
 r.push({nombre:'Patio Taller El Corzo',x,z,a:0})
 return r
}
export {cotaLosa,enLosa}
