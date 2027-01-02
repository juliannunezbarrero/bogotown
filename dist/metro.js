import {ejeMetro,accesosMetro,ejeSurMetro,estacionesPlanoMetro,lotesPlanoMetro,crucesPlanoMetro,prediosPlanoMetro} from './metroDatos.js'
import {invasionTM} from './carrilTM.js'
import {andenTM,metroEnOperacionTM,celdasCerradasTM} from './pisoTM.js'
import {excavado,pasoDeRuta} from './desniveles.js'
import {calzadasMetro} from './metroCalzadas.js'
import {sectoresObrasMetro} from './metroObras.js'

const {abs,atan2,ceil,cos,floor,hypot,min,max,sin}=Math

// ---------- Obra u operación ----------
// La Línea 1 sigue en obra hasta que alguien la activa desde una caseta de estación o del patio taller (metroMarcha.js). La elección
// queda en este navegador. Al cambiarla, juego.js rehace las celdas del trazado. El dibujo de las estaciones terminadas
// (metroEstaciones.js) solo se baja con el metro activado: prepararOperacion() lo trae.
const CLAVE_OPERACION='bogotown.metroOperando'
let activo=false,estacionesOp=null,pedidoOp=null
try{activo=globalThis.localStorage?.getItem(CLAVE_OPERACION)==='1'}catch{}
metroEnOperacionTM(activo)
const oyentes=new Set()
export const metroActivo=()=>activo
export function activarMetro(si=true){
 si=!!si
 if(si===activo)return false
 activo=si
 metroEnOperacionTM(si)
 try{globalThis.localStorage?.setItem(CLAVE_OPERACION,si?'1':'0')}catch{}
 for(const f of oyentes)try{f(si)}catch(e){console.warn('Metro',e)}
 return true
}
export function alCambiarMetro(f){oyentes.add(f);return ()=>oyentes.delete(f)}
export function prepararOperacion(){
 return pedidoOp??=import('./metroEstaciones.js').then(m=>{estacionesOp=m;try{m.prepararHuecosTM()}catch(e){console.warn('Huecos TM',e)}}).catch(e=>{pedidoOp=null;console.warn('Estaciones del metro',e)})
}
export const ejeCompletoMetro=[...ejeSurMetro,...ejeMetro]
const distancia=[0]
for(let i=1;i<ejeCompletoMetro.length;i++){
 const [x,z]=ejeCompletoMetro[i-1],[X,Z]=ejeCompletoMetro[i]
 distancia.push(distancia.at(-1)+hypot(X-x,Z-z))
}
export const largoMetro=distancia.at(-1)
const corteNorte=distancia[ejeSurMetro.length]
const nombres=['GIBRALTAR','PORTAL AMERICAS','CIUDAD KENNEDY','TIMIZA','HOSPITAL KENNEDY',
 'AVENIDA BOYACA','AVENIDA 68','PUENTE ARANDA','SENA','SANTA ISABEL','HOSPITAL',
 'AVENIDA JIMENEZ','ESTACION CENTRAL','CALLE 45','CALLE 63','CALLE 72']
// Cuatro estados de obra: estructura, cerchas, cubierta y fachada en instalación.
const fases=[3,3,2,2,1,3,1,1,1,1,1,0,1,2,1,0]
export const estacionesMetro=estacionesPlanoMetro.map(([numero,,inicio,fin,ancho,ring],i)=>({
 numero,nombre:nombres[i],inicio,fin,ancho,ring,fase:fases[i]
}))
export const estacion72=[estacionesMetro[15].inicio,estacionesMetro[15].fin]
// Los extremos de cada frente son interpretaciones de los hitos publicados.
// Los vanos terminados del puente NQS con calle 8 sur conservan continuidad.
const frentesViaducto=[
 [8890,9140,8980],[9820,10310,9990],[11525,11910,11755],[12090,12350,12120],
 [14530,14740,14640],[16075,16310,16120],[17390,17715,17538],
 [19325,19595,19411],[20985,21300,21120],[23230,23395,23300],[23645,23825,23725]
]
const tramosRiel=[[0,8795],[9150,9770],[10345,11520],[12785,14520],[21800,22105]]
export const puenteNQSMetro=[12530,12689]

const sectores=new Map()
const clave=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
function guardar(tipo,datos,x,z){
 const id=clave(x,z)
 let s=sectores.get(id)
 if(!s)sectores.set(id,s={vanos:[],pilas:[],lotes:[],frentes:[],andenes:[],lanzadoras:[]})
 s[tipo].push(datos)
}

function eje(s){
 s=max(0,min(largoMetro,s))
 let i=1,j=distancia.length-1
 while(i<j){
  const m=(i+j)>>1
  if(distancia[m]<s)i=m+1
  else j=m
 }
 const [x,z]=ejeCompletoMetro[j-1],[X,Z]=ejeCompletoMetro[j],t=(s-distancia[j-1])/(distancia[j]-distancia[j-1])
 return [x+(X-x)*t,z+(Z-z)*t]
}
export function puntoMetro(s,lateral=0){
 const [x,z]=eje(s),[a,b]=eje(s-.8),[c,d]=eje(s+.8),l=hypot(c-a,d-b)
 const u=(b-d)/l,v=(c-a)/l
 return {x:x+u*lateral,z:z+v*lateral,u,v,a:atan2(v,u)}
}
// Dentro de cada estación el tablero va recto de punta a punta: el andén y el piso del tren quedan parejos en todas las puertas.
const tramosEstacion=estacionesMetro.map(e=>[e.inicio-15,e.fin+15])
export function cotaMetro(s,altura){
 const t=tramosEstacion.find(([a,d])=>s>a&&s<d)
 if(!t)return cotaBruta(s,altura)
 const [a,d]=t,ya=cotaBruta(a,altura),yd=cotaBruta(d,altura)
 return ya+(yd-ya)*(s-a)/(d-a)
}
function cotaBruta(s,altura){
 // Suaviza el MDT a lo largo del trazado para trasladar la rasante sin heredar bordillos.
 // La geometría de diseño publica la planta, con cotas de tablero aproximadas en el juego.
 const [x,z]=eje(s),[a,b]=eje(s-24),[c,d]=eje(s+24)
 const base=altura(x,z)
 const h=base+(altura(a,b)-2*base+altura(c,d))*.25*min(1,s/24)
 const progreso=min(1,max(0,(s-155)/325))
 // La conexión al patio comienza sobre el terreno y sube despacio al viaducto.
 const rasante=h+.18+13.07*progreso*progreso*(3-2*progreso)
 return rasante+min(1,max(0,(s-corteNorte-1080)/205))*1.35
}

// Cruces inferidos de las calzadas del simulador y cotejo anterior de la Caracas.
const cruces=[...crucesPlanoMetro,...[[168,8],[296,5],[420,4],[584,15],[747,10],[854,9],
 [221,11],[1111,10],[1196,7],[1251,11],[1316,12]].map(([s,r])=>[corteNorte+s,r])]
// Calzadas que pasan junto al eje o lo cruzan en diagonal. La base de la pila sobresale 24 cm del fuste.
const tramosCalzada=new Map()
for(const [w,...p] of calzadasMetro)for(let i=2;i<p.length;i+=2){
 const [x,z,X,Z]=p.slice(i-2,i+2),t={x,z,dx:X-x,dz:Z-z,w:w/100},m=t.w+6
 for(let a=floor((min(x,X)-m)/32);a<=floor((max(x,X)+m)/32);a++)for(let b=floor((min(z,Z)-m)/32);b<=floor((max(z,Z)+m)/32);b++){
  const k=a+'_'+b;if(!tramosCalzada.has(k))tramosCalzada.set(k,[]);tramosCalzada.get(k).push(t)
 }
}
export const sobreCalzada=(x,z,r)=>!!tramosCalzada.get(floor(x/32)+'_'+floor(z/32))?.some(t=>{
 const f=max(0,min(1,((x-t.x)*t.dx+(z-t.z)*t.dz)/(t.dx*t.dx+t.dz*t.dz||1)))
 return hypot(x-t.x-f*t.dx,z-t.z-f*t.dz)<t.w+r
})
const libre=(p,s,r)=>!cruces.some(([m,l])=>abs(s-m)<l+r)&&!excavado(p.x,p.z)&&!sobreCalzada(p.x,p.z,min(r,1.32))&&
 !invasionTM(p.x,p.z,r)&&!andenTM(p.x,p.z,r)&&pasoDeRuta(p.x,p.z,p.a+Math.PI*.5,true)>-1

const puente=puenteNQSMetro
const ejesPilas=[0,puente[0],puente[1],largoMetro]
function tramoEn(lista,s){return lista.find(([a,d])=>s>=a&&s<d)}
const normales=[0,-4,4,-8,8,-12,12,-15,15]
export const LUZ=45
function planearPila(s,minimo,maximo,anterior,puente=false,ajustes=normales){
 const fase=tramoEn(frentesViaducto,s)
 for(const ajuste of ajustes){
  const d=s+ajuste
  if(d<minimo||d>maximo||d-anterior<16)continue
  for(const lateral of [0,-.65,.65,-1.35,1.35,-2.3,2.3,-3.25,3.25]){
   const p=puntoMetro(d,lateral)
   if(puente?invasionTM(p.x,p.z,1.32)||excavado(p.x,p.z):!libre(p,d,1.32))continue
   guardar('pilas',{...p,s:d,lateral,obra:!!fase,arranque:!!fase&&d>fase[2]+55},p.x,p.z)
   return d
  }
 }
}
for(const s of puente)planearPila(s,s,s,-100,true)
for(const [inicio,fin,base] of [[305,puente[0]-18,305],[puente[1]+18,corteNorte-17,puente[1]+23],
 [corteNorte+4,largoMetro-9,corteNorte+11]]){
 let anterior=inicio-20
 for(let s=base;s<=fin;s+=30){
  // Si el corrimiento la aleja demasiado de la anterior, primero la más lejana que respete la luz.
  const largas=s+15-anterior>LUZ&&anterior>inicio?Array.from({length:30},(_,i)=>anterior+LUZ-i-s):[]
  const d=planearPila(s,inicio,fin,anterior,false,[...normales.filter(a=>s+a-anterior<=LUZ),...largas,...normales])
  if(d!==undefined){ejesPilas.push(d);anterior=d}
 }
}
ejesPilas.sort((a,b)=>a-b)
// Luces de más de 45 m que dejó un cruce: buscar metro a metro el sitio libre más cercano a la mitad.
for(let k=1;k<ejesPilas.length;k++){
 const a=ejesPilas[k-1],d=ejesPilas[k],m=(a+d)*.5
 if(d-a<=LUZ||a===puente[0])continue
 for(let j=0;j<=(d-a)*.5-16;j=j>0?-j:1-j){
  if(planearPila(m+j,a+16,d-16,a,false,[0])===undefined)continue
  ejesPilas.push(m+j);ejesPilas.sort((a,b)=>a-b);k--;break
 }
}
for(let k=1;k<ejesPilas.length;k++){
 const inicio=ejesPilas[k-1],fin=ejesPilas[k],s=(inicio+fin)*.5
 const fase=tramoEn(frentesViaducto,s)
 const estado=inicio===0?'rampa':inicio===puente[0]?'puente':!fase?'tablero':
  abs(s-fase[2])<34?'dovelas':'pilas'
 const via=!!tramoEn(tramosRiel,s)
 // Las pilas marcan vanos estructurales. Los cortes adicionales reparten
 // la rampa y el puente largo en las celdas que los muestran al acercarse.
 const piezas=ceil((fin-inicio)/56)
 for(let i=0;i<piezas;i++){
  const a=inicio+(fin-inicio)*i/piezas,d=inicio+(fin-inicio)*(i+1)/piezas
  const {x,z}=puntoMetro((a+d)*.5)
  guardar('vanos',{inicio:a,fin:d,estado,via,junta:i===piezas-1},x,z)
 }
}
for(const estacion of estacionesMetro){
 // Registrar la estación aun en vanos donde la U todavía no está colocada.
 for(let s=estacion.inicio;s<estacion.fin;){
  const fin=min(s+17,estacion.fin)
  const {x,z}=puntoMetro((s+fin)*.5)
  guardar('andenes',{...estacion,desde:s,hasta:fin},x,z)
  s=fin
 }
}
for(const [, ,s] of frentesViaducto){
 const {x,z}=puntoMetro(s)
 guardar('lanzadoras',s,x,z)
}

const formarCaja=(x,z,ancho,largo,a)=>{
 const u=cos(a),v=sin(a),s=ancho*.5,d=largo*.5
 return [[-s,-d],[s,-d],[s,d],[-s,d]].map(([i,j])=>[x+u*i-v*j,z+v*i+u*j])
}
for(const [numero,oid,plano] of lotesPlanoMetro){
 const i=numero===16?(oid===2?0:1):oid
 const ring=numero===16?accesosMetro[i]:plano
 const x=ring.reduce((s,p)=>s+p[0],0)/ring.length,z=ring.reduce((s,p)=>s+p[1],0)/ring.length
 guardar('lotes',{i,numero,ring,x,z},x,z)
}
// Los cerramientos lineales se confinan a zonas seguras del eje, en lugar
// de cerrar una intersección o de superponerse a una estación en superficie.
const frentesCalle=[...frentesViaducto.map(([, ,s])=>[s-42,17,'METRO']),
 ...[[225,14,'METRO'],[550,16,'CALLE 72'],[819,17,'OBRA'],[928,19,'METRO'],
 [1061,15,'CALLE 76'],[1169,18,'CALLE 76'],[1392,15,'HEROES'],[1462,14,'HEROES']]
 .map(([s,l,t])=>[corteNorte+s,l,t])]
for(const [s,largo,etiqueta] of frentesCalle){
 for(const l of [0,-2,2,-4,4,-6,6]){
  const p=puntoMetro(s,l)
  if([s-largo*.5,s,s+largo*.5].every(q=>libre(puntoMetro(q,l),q,2.6))){
   guardar('frentes',{...p,s,largo,etiqueta},p.x,p.z)
   break
  }
 }
}
// Con el metro en operación (metroActivo) las mismas celdas muestran la línea terminada: todo el viaducto con vía, las pilas
// sin obra y las estaciones de metroEstaciones.js. Las piezas se guardan aparte para no tocar las de la obra.
const operando=new Map()
function guardarOperando(tipo,datos,x,z){
 const id=clave(x,z)
 let s=operando.get(id)
 if(!s)operando.set(id,s={vanos:[],pilas:[],estaciones:[],accesos:[]})
 s[tipo].push(datos)
}
for(const [id,s] of sectores){
 for(const p of s.pilas)guardarOperando('pilas',{...p,obra:false,arranque:false},p.x,p.z)
 for(const v of s.vanos){const {x,z}=puntoMetro((v.inicio+v.fin)*.5);guardarOperando('vanos',{...v,estado:v.estado==='rampa'||v.estado==='puente'?v.estado:'tablero',via:true},x,z)}
}
for(const [i,e] of estacionesMetro.entries()){
 for(let s=e.inicio;s<e.fin;){const fin=min(s+25,e.fin),{x,z}=puntoMetro((s+fin)*.5);guardarOperando('estaciones',{i,desde:s,hasta:fin},x,z);s=fin}
 const {x,z}=puntoMetro((e.inicio+e.fin)*.5)
 guardarOperando('accesos',{i},x,z)
}
// Incluye las de las estaciones de TransMilenio que cierran por la obra: se rehacen al cambiar de modo.
export const celdasMetro=()=>[...new Set([...sectores.keys(),...operando.keys(),...sectoresObrasMetro,...celdasCerradasTM])]
export const sectoresMetro=[...sectores.keys()]
export const datosSectorMetro=(id)=>sectores.get(id)

export function obstaculosMetro(id,poligono){
 if(metroActivo()){for(const p of operando.get(id)?.pilas??[])poligono(formarCaja(p.x,p.z,1.9,1.85,p.a));return}
 const s=sectores.get(id)
 if(!s)return
 for(const p of s.pilas)poligono(formarCaja(p.x,p.z,1.9,1.85,p.a))
 for(const f of s.frentes)poligono(formarCaja(f.x,f.z,2.8,f.largo,f.a))
 for(const {ring} of s.lotes)poligono(ring)
}
function dentro(x,z,ring){
 let interior=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [X,Z]=ring[i],[a,b]=ring[j]
  if((Z>z)!==(b>z)&&x<X+(a-X)*(z-Z)/(b-Z))interior=!interior
 }
 return interior
}
// Estaciones y pasarelas de los edificios de acceso, en el marco de cada estación: ahí no queda ningún árbol, ni en obra ni en
// operación (los datos de la celda se filtran una vez al abrirse y se reutilizan al cambiar de modo).
const huellasEstacion=estacionesMetro.map(e=>{
 const c=(e.inicio+e.fin)*.5,p=puntoMetro(c),medio=(e.fin-e.inicio)*.5,sl=(x,z)=>{const dx=x-p.x,dz=z-p.z;return [dx*p.v-dz*p.u,dx*p.u+dz*p.v]}
 const pasarelas=lotesPlanoMetro.filter(([n])=>n===e.numero).map(([,oid,ring])=>{
  const r=e.numero===16?accesosMetro[oid===2?0:1]:ring,q=r.map(([x,z])=>sl(x,z)),ss=q.map(v=>v[0]),ll=q.map(v=>v[1])
  const l0=min(...ll),l1=max(...ll);if(l0<-4&&l1>4)return null
  return {s:max(-medio+6,min(medio-6,(min(...ss)+max(...ss))/2)),l0:min(abs(l0),abs(l1)),m:l0>0?1:-1}
 }).filter(Boolean)
 return {p,medio,ancho:e.ancho,sl,pasarelas,x:p.x,z:p.z}
})
const enEstacion=(x,z,r)=>huellasEstacion.some(h=>{
 if(abs(x-h.x)>h.medio+60||abs(z-h.z)>h.medio+60)return false
 const [s,l]=h.sl(x,z)
 if(abs(s)<h.medio+3+r&&abs(l)<h.ancho+1.5+r)return true
 return h.pasarelas.some(q=>abs(s-q.s)<2.4+r&&l*q.m>0&&abs(l)<q.l0+1)
})
export function arbolesFueraDeObra(id,arboles){
 // Copa: unos 0,38 de la altura. Bajo el viaducto y junto a él no pasa ninguna a través del tablero.
 arboles=arboles.filter(([x,z,h=8])=>!enEstacion(x,z,.38*h))
 // Vanos de la celda y de sus vecinas: una copa del borde alcanza el tablero de la celda de al lado.
 const [i,j]=id.split('_').map(Number),vanos=[]
 for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++)for(const v of sectores.get((i+di)+'_'+(j+dj))?.vanos??[])vanos.push(v)
 const s=sectores.get(id)
 if(!s&&!vanos.length)return arboles
 return arboles.filter(([x,z,h=8])=>{
  if(s?.lotes.some(({ring})=>dentro(x,z,ring)))return false
  const r=4.9+.38*h
  return !vanos.some(({inicio,fin})=>{
   const [a,b]=eje(inicio),[u,v]=eje(fin),dx=u-a,dz=v-b
   const t=max(0,min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
   return (x-a-t*dx)**2+(z-b-t*dz)**2<r*r
  })
 })
}
// El catastro del mapa conserva tres huellas antiguas dentro de los edificios
// de acceso que sustituyen las parcelas en el inventario IDECA/EMB.
// Además de los del plano: cuatro construcciones atravesadas en las pasarelas del segundo piso (Hospital, Avenida Jiménez y Calle 63).
const prediosSustituidos=new Set([1351651672,1784807027,1560059946,2219587076,2219873795,2219869733,2218829349,...prediosPlanoMetro])
// Con el anillo del predio también sale lo que quede bajo un edificio de acceso (predioBajoAcceso).
export const sustituyePredioMetro=(id,anillo)=>prediosSustituidos.has(id)||!!anillo&&predioBajoAcceso(anillo)
// Los edificios de acceso ocupan casi todo su lote: también sale cualquier otra construcción cuyo centro caiga dentro de uno.
const lotesAcceso=[...lotesPlanoMetro.map(([n,oid,r])=>n===16?accesosMetro[oid===2?0:1]:r)].map(r=>{const xs=r.map(p=>p[0]),zs=r.map(p=>p[1]);return {r,x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs)}})
const enAnillo=(r,x,z)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[u,v]=r[j];if((b>z)!==(v>z)&&x<a+(u-a)*(z-b)/(v-b))c=!c}return c}
export function predioBajoAcceso(ring){
 let x=0,z=0;for(const p of ring){x+=p[0];z+=p[1]}x/=ring.length;z/=ring.length
 return lotesAcceso.some(l=>x>l.x0&&x<l.x1&&z>l.z0&&z<l.z1&&enAnillo(l.r,x,z))
}

const hormigon=['#9d9990','#a39e94','#a49e93','#aaa397','#9d978c','#a7a298']
const acero='#5b6264',opaco='#515854',oxido='#765445',malla='#42614e',zocalo='#989084'
const amarillo='#d79a2e',rojo='#af503e',azul='#437b99',naranja='#d8783b',blanco='#e6dfca'
const costra='#866e57'
const cara=(b,ma,c,pts,uv)=>b.face(ma,pts,c,uv)
function bloque(b,ma,c,x,y,z,w,h,d,a=0){
 const r=formarCaja(x,z,w,d,a), puntos=r.map(([X,Z])=>[X,y-h*.5,Z])
 const tapa=puntos.map(([X,Y,Z])=>[X,Y+h,Z])
 const uv=[0,0,w*.38,0,w*.38,d*.38,0,d*.38]
 cara(b,ma,c,[...tapa].reverse(),uv)
 cara(b,ma,c,puntos,uv)
 for(let i=0,j=3;i<4;j=i++){
  const largo=(i%2? w:d)*.38,alto=h*.38
  cara(b,ma,c,[puntos[j],tapa[j],tapa[i],puntos[i]],[0,0,0,alto,largo,alto,largo,0])
 }
}

function barra(b,c,a,d,g=.12){
 const dx=d[0]-a[0],dy=d[1]-a[1],dz=d[2]-a[2],l=hypot(dx,dz)
 const u=l?dz/l:1,v=l?-dx/l:0,h=hypot(l,dy)
 if(h<.001)return
 const U=dy*v/h,V=(dz*u-dx*v)/h,W=-dy*u/h
 const p=(q,i,j)=>[q[0]+g*(u*i+U*j),q[1]+g*V*j,q[2]+g*(v*i+W*j)]
 cara(b,'solid',c,[p(a,-1,-1),p(d,-1,-1),p(d,-1,1),p(a,-1,1)])
 cara(b,'solid',c,[p(a,1,1),p(d,1,1),p(d,1,-1),p(a,1,-1)])
 cara(b,'solid',c,[p(a,-1,1),p(d,-1,1),p(d,1,1),p(a,1,1)])
 cara(b,'solid',c,[p(a,1,-1),p(d,1,-1),p(d,-1,-1),p(a,-1,-1)])
}

function tablero(b,desde,hasta,altura,n,indice,via=false,estado){
 const tramos=ceil((hasta-desde)/(n===2?4.35:n===1?10:18))
 const seccion=[[-4.8,-.05],[-4.8,.7],[-4.52,.7],[-4.05,-.14],[4.05,-.14],
  [4.52,.7],[4.8,.7],[4.8,-.05],[3.48,-2.04],[-3.48,-2.04]]
 const puntos=s=>{
  const y=cotaMetro(s,altura)
  return seccion.map(([l,h])=>{
   const {x,z}=puntoMetro(s,l)
   const extra=estado==='puente'&&h< -1? 2.7*(2*abs(s-(puente[0]+puente[1])*.5)/(puente[1]-puente[0]))**1.4:0
   const perfil=estado==='rampa'&&s<155&&h>.1?.11:h
   return [x,estado==='rampa'?max(altura(x,z)-.15,y+perfil):y+perfil-extra,z]
  })
 }
 let a=puntos(desde)
 for(let i=1;i<=tramos;i++){
  const s=desde+(hasta-desde)*i/tramos,d=puntos(s),largo=(hasta-desde)/tramos
  for(let j=0,k=seccion.length-1;j<seccion.length;k=j++){
   const w=hypot(seccion[j][0]-seccion[k][0],seccion[j][1]-seccion[k][1])*.36
   const c=j===4?'#87837a':hormigon[(indice+ (n===2?i%2:0))%hormigon.length]
   cara(b,'cement',c,[a[j],d[j],d[k],a[k]],[0,w,largo*.34,w,largo*.34,0,0,0])
  }
  a=d
 }
 // La vía va en tramos más largos que el tablero: es delgada y de lejos no se nota la cuerda en las curvas.
 if(via&&n>=1){const k=ceil((hasta-desde)/(n===2?9:20));for(let i=0;i<k;i++)via2(b,desde+(hasta-desde)*i/k,desde+(hasta-desde)*(i+1)/k,altura,n)}
}
// Vía en placa de cada lado: placa oscura sobre el tablero, rieles con la cabeza brillante y el tercer riel
// con su cubierta amarilla por el lado de adentro (el andén queda afuera). La cota del metro es la del hongo de los rieles.
// Pasadas las terminales (150 m más allá del primer y del último andén) las dos vías se juntan en 70 m en un cambiavías y siguen
// como una sola por el eje: ahí cambian de sentido los trenes y por ahí baja el que va al patio (lateralVia en metroLinea.js).
const CARRIL=2.0975,TROCHA=.7175,TERCER=.66
const suaveVia=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
// Las dos vías se juntan solo en la cola de Calle 72; hacia el patio taller siguen separadas (el cambiavías está en el patio).
const juntaVias=s=>{const z=estacionesMetro[estacionesMetro.length-1];return suaveVia((z.fin+150-s)/70)}
function via2(b,s0,s1,altura,n){
 const f0=juntaVias(s0),f1=juntaVias(s1),unica=f0<.001&&f1<.001
 const P=(s,l,h)=>{const {x,z}=puntoMetro(s,l);return [x,cotaMetro(s,altura)+h,z]}
 // Franja entre l0 y l1 alrededor del eje de una vía que en s0 está en c0 y en s1 en c1.
 const franja=(c0,c1,l0,l1,h,c)=>cara(b,'solid',c,[P(s0,c0+l0,h),P(s0,c0+l1,h),P(s1,c1+l1,h),P(s1,c1+l0,h)])
 // Prisma a lo largo de la vía entre h0 y h1, de ancho 2·w: tapa y costados (la base no se ve).
 const liston=(c0,c1,l,w,h0,h1,tapa,lado)=>{
  franja(c0,c1,l-w,l+w,h1,tapa)
  for(const m of [-1,1])cara(b,'solid',lado,[P(s0,c0+l+m*w,h0),P(s1,c1+l+m*w,h0),P(s1,c1+l+m*w,h1),P(s0,c0+l+m*w,h1)])
 }
 for(const c of unica?[0]:[-CARRIL,CARRIL]){
  const c0=c*f0,c1=c*f1,lado=Math.sign(c)||1
  franja(c0,c1,-1.35,1.35,-.132,'#575550')
  for(const m of [-1,1])liston(c0,c1,m*TROCHA,.04,-.15,0,'#c3c7ca','#5e5b57')
  // El tercer riel se interrumpe en el cambiavías; en la vía única va a un costado.
  if(!unica&&Math.min(f0,f1)<.95)continue
  const t=-lado*(TROCHA+TERCER)
  liston(c0,c1,t,.09,-.03,.1,'#e6b420','#c99a12')
  if(n===2)for(let k=ceil(s0/9)*9;k<s1;k+=9){const [x,y,z]=P(k,c*juntaVias(k)+t,-.08);bloque(b,'solid','#3b3d3f',x,y,z,.16,.1,.16,puntoMetro(k).a)}
 }
}
function barandaCaracas(b,inicio,fin,altura,n){
 const pasos=max(1,ceil((fin-inicio)/(n===2?5.7:11.4)))
 for(const l of [-4.65,4.65]){
  const g=(s,h)=>{const {x,z}=puntoMetro(s,l);return [x,cotaMetro(s,altura)+h,z]}
  for(let i=0;i<pasos;i++){
   const a=inicio+(fin-inicio)*i/pasos,d=inicio+(fin-inicio)*(i+1)/pasos
   for(const h of n===2?[.86,1.10,1.35]:[1.35])barra(b,'#7d8380',g(a,h),g(d,h),.027)
   barra(b,'#777d79',g(a,.69),g(a,1.38),.034)
  }
 }
}

function pila(b,p,altura,n){
 const {x,z,a,s}=p,base=altura(x,z),y=cotaMetro(s,altura)
 const {x:X,z:Z}=puntoMetro(s)
 const c=hormigon[Math.floor(s/20)%hormigon.length]
 bloque(b,'cement',zocalo,x,base+.11,z,2.28,.44,2.22,a)
 bloque(b,'cement',c,x,(base+y-3.02)*.5,z,1.9,y-3.02-base,1.85,a)
 const r1=formarCaja(x,z,1.9,1.85,a),r2=formarCaja(X,Z,8.4,2.24,a)
 for(let i=0,j=3;i<4;j=i++){
  cara(b,'cement',c,[colocar(r1[j],y-3.55),colocar(r2[j],y-2.3),colocar(r2[i],y-2.3),colocar(r1[i],y-3.55)])
 }
 bloque(b,'cement',c,X,y-2.29,Z,8.4,.37,2.24,a)
 if(n)for(const l of [-2.5,2.5]){
  const g=puntoMetro(s,l)
  bloque(b,'solid',opaco,g.x,y-2.105,g.z,.76,.16,.82,a)
 }
 if(n===2){
  for(const h of [3.9,7.8])bloque(b,'solid',c,x,base+h,z,1.905,.023,1.855,a)
  if(p.arranque)for(let i=-2;i<=2;i++){
   const g=puntoMetro(s,i*.67)
   bloque(b,'solid',oxido,g.x,y-1.96,g.z,.036,.58,.036,a)
  }
 }
}
const colocar=([x,z],y)=>[x,y,z]

function junta(b,s,altura,fin=false,riel=false){
 const p=puntoMetro(s),y=cotaMetro(s,altura),a=p.a
 bloque(b,'cement',zocalo,p.x,y-1.1,p.z,7.06,2.02,.14,a)
 for(const l of [-4.29,4.29]){
  const g=puntoMetro(s,l)
  bloque(b,'cement',zocalo,g.x,y-.16,g.z,.82,1.57,.14,a)
 }
 if(fin){
  bloque(b,'solid',acero,p.x,y+.3,p.z,8.44,1.05,.16,a)
  if(riel)for(const l of [-2.1,2.1]){
   const g=puntoMetro(s-.8,l)
   bloque(b,'solid',rojo,g.x,y+.14,g.z,1.8,.55,.33,a)
  }
 }
}

// La viga lanzadora de dovelas es la de celosía roja con patas y plataformas azules.
function lanzadora(b,s,altura,n){
 const y=cotaMetro(s,altura),p=(ds,l,h)=>{const {x,z}=puntoMetro(s+ds,l);return [x,y+h,z]}
 const paso=5
 for(const l of [-2.15,2.15]){
  barra(b,rojo,p(-40,l,3.3),p(35,l,3.3),.24)
  barra(b,rojo,p(-40,l,5.6),p(30,l,5.6),.23)
  if(n)for(let k=-40;k<35;k+=paso){
   barra(b,rojo,p(k,l,3.3),p(k+paso,l,5.6),.102)
   if(n===2)barra(b,rojo,p(k,l,5.6),p(k,l,3.3),.09)
  }
 }
 for(const k of [-39,-18,8,29]){
  barra(b,rojo,p(k,-2.2,5.55),p(k,2.2,5.55),.15)
  if(k===-39||k===8)for(const l of [-3.25,3.25]){
   const [x,Y,z]=p(k,l,1.4)
   bloque(b,'solid',azul,x,Y,z,.5,4.8,.73,puntoMetro(s+k).a)
   const [X,H,Z]=p(k,l,2.15)
   bloque(b,'solid',acero,X,H,Z,1.6,.18,2.4,puntoMetro(s+k).a)
  }
 }
 if(n===2){
  barra(b,acero,p(-11,-1.7,3.25),p(-11,-1.7,.25),.018)
  barra(b,acero,p(-11,1.7,3.25),p(-11,1.7,.25),.018)
 }
}

const letras={
 G:[14,17,16,23,17,17,14],D:[30,17,17,17,17,17,30],F:[31,16,16,30,16,16,16],
 J:[7,2,2,2,18,18,12],K:[17,18,20,24,20,18,17],Q:[14,17,17,17,21,18,13],
 V:[17,17,17,17,17,10,4],Z:[31,1,2,4,8,16,31],Y:[17,17,10,4,4,4,4],
 '0':[14,17,19,21,25,17,14],'3':[30,1,1,14,1,1,30],'4':[2,6,10,18,31,2,2],
 '5':[31,16,16,30,1,1,30],'8':[14,17,17,14,17,17,14],'9':[14,17,17,15,1,2,12],
 A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[14,17,16,16,16,17,14],
 E:[31,16,16,30,16,16,31],H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],L:[16,16,16,16,16,16,31],
 M:[17,27,21,21,17,17,17],N:[17,25,25,21,19,19,17],O:[14,17,17,17,17,17,14],
 P:[30,17,17,30,16,16,16],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],
 T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],
 '1':[4,12,20,4,4,4,31],'2':[14,17,1,2,4,8,31],'6':[6,8,16,30,17,17,14],
 '7':[31,1,2,4,8,8,8],' ':[0,0,0,0,0,0,0]
}
function texto(b,txt,x,y,z,a,d,c){
 const u=cos(a),v=sin(a)
 const p=(i,j)=>[(i-txt.length*3+.5)*u*d+x, y+(3.5-j)*d,(i-txt.length*3+.5)*v*d+z]
 for(let k=0;k<txt.length;k++)for(let j=0;j<7;j++){
  const fila=(letras[txt[k]]||letras[' '])[j]
  for(let i=0;i<5;i++){
   if(!(fila&(16>>i)))continue
   let fin=i+1
   while(fin<5&&(fila&(16>>fin)))fin++
   cara(b,'solid',c,[p(k*6+i,j+1),p(k*6+fin,j+1),p(k*6+fin,j),p(k*6+i,j)])
   i=fin-1
  }
 }
}
function letrero(b,txt,x,y,z,a,n,advertencia=false){
 const w=txt.length*.22+.34, u=sin(a)*.045,v=cos(a)*.045
 bloque(b,'solid',advertencia?amarillo:azul,x,y,z,w,.57,.08,a)
 if(n===2)texto(b,txt,x-u,y,z+v,a,.036,advertencia?'#2b2a26':blanco)
}
function cerca(b,ring,altura,n,conLona){
 // Los accesos del Metro y los rectángulos de obra vienen en sentidos
 // opuestos. Orientar la normal de la lona hacia el andén en ambos casos.
 let area=0
 for(let i=0,j=ring.length-1;i<ring.length;j=i++)area+=ring[j][0]*ring[i][1]-ring[i][0]*ring[j][1]
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [x,z]=ring[j],[X,Z]=ring[i],l=hypot(X-x,Z-z)
  const divisiones=ceil(l/(n===2?3.15:6)),a=atan2(Z-z,X-x)
  for(let k=0;k<divisiones;k++){
   const t=k/divisiones,v=(k+1)/divisiones, p=[x+(X-x)*t,z+(Z-z)*t],q=[x+(X-x)*v,z+(Z-z)*v]
   const h=altura(...p),H=altura(...q),y=h+2.11,Y=H+2.11
   const color=conLona?(k%5===0?'#67816a':malla):'#4c6651'
   // El material solid ya se ve por ambos lados. Dos caras coincidentes
   // alternaban normales y por tanto el sesgo de la sombra al caminar.
   const panel=[colocar(q,H+.36),colocar(p,h+.36),colocar(p,y),colocar(q,Y)]
   cara(b,'solid',color,area<0?panel.reverse():panel)
   if(n){
    bloque(b,'solid',acero,p[0],h+1.12,p[1],.066,2.24,.067,a)
    barra(b,opaco,colocar(p,y),colocar(q,Y),.025)
    if(n===2)barra(b,'#738173',colocar(p,h+.42),colocar(q,H+.42),.022)
   }
  }
 }
}

function plataforma(b,inicio,fin,altura,n,estacion){
 const {ancho,fase}=estacion
 for(const lado of [-1,1]){
  const interior=lado*3.4,exterior=lado*max(6.8,ancho-.38)
  const puntos=(s)=>{
   const y=cotaMetro(s,altura)
   return [interior,exterior].map(l=>{const {x,z}=puntoMetro(s,l);return [x,y,z]})
  }
  const pasos=ceil((fin-inicio)/(n?5:15))
  let [a,d]=puntos(inicio)
  for(let i=1;i<=pasos;i++){
   const s=inicio+(fin-inicio)*i/pasos,[A,D]=puntos(s),y=D[1]
   const losa=[[a[0],a[1]+.88,a[2]],[d[0],d[1]+.88,d[2]],[D[0],y+.88,D[2]],[A[0],A[1]+.88,A[2]]]
   if(lado<0)losa.reverse()
   cara(b,'cement',hormigon[3],losa)
   cara(b,'cement','#b1a79a',[...losa].reverse().map(([x,Y,z])=>[x,Y-.8,z]))
   for(const [p,q] of [[a,A],[d,D]]){
    const pts=[[p[0],p[1]+.08,p[2]],[q[0],q[1]+.08,q[2]],[q[0],q[1]+.88,q[2]],[p[0],p[1]+.88,p[2]]]
    cara(b,'cement',hormigon[2],pts);cara(b,'cement',hormigon[2],[...pts].reverse())
   }
   if(n){
    bloque(b,'solid',acero,D[0],D[1]+1.73,D[2],.058,1.7,.058)
    barra(b,naranja,[d[0],d[1]+2.42,d[2]],[D[0],D[1]+2.42,D[2]],.044)
    if(n===2)barra(b,amarillo,[a[0],a[1]+.895,a[2]],[A[0],A[1]+.895,A[2]],.072)
   }
   a=A;d=D
  }
 }
 const borde=max(6.5,ancho-.72)
 const techo=estacion.inicio+(estacion.fin-estacion.inicio)*[.02,.12,.84,.96][fase]
 const ultimo=min(fin,techo)
 const p=(s,l,h)=>{const {x,z}=puntoMetro(s,l);return [x,cotaMetro(s,altura)+h,z]}
 for(let s=estacion.inicio+4+max(0,ceil((inicio-estacion.inicio-4)/9))*9;s<fin;s+=9){
  const y=cotaMetro(s,altura)
  for(const l of [-borde,borde]){
   const {x,z,a}=puntoMetro(s,l)
   bloque(b,'solid',acero,x,y+3.55,z,.25,5.45,.32,a)
   if(n===2&&s>techo)barra(b,azul,p(s,l,1.05),p(s+3,l*.67,4.9),.055)
  }
  barra(b,acero,p(s,-borde,6.25),p(s,0,7.58),.15)
  barra(b,acero,p(s,0,7.58),p(s,borde,6.25),.15)
  if(n){
   const d=min(s+9,estacion.fin),inclinada=s<techo
   barra(b,acero,p(s,-borde,6.25),p(s,borde,6.25),.085)
   barra(b,acero,p(s,0,7.58),p(d,0,7.58),.095)
   for(const l of [-borde,borde]){
    // Tres niveles visibles desde el andén: viga del borde, montante y codo de la cercha.
    barra(b,'#7c8584',p(s,l,6.25),p(d,l,6.25),.088)
    barra(b,inclinada?acero:azul,p(s,l,4.2),p(min(s+3.2,d),l,6.25),.061)
    barra(b,'#bb8b53',p(s,l,1.12),p(s,l,2.77),.155)
   }
  }
  const apoyo=puntoMetro(s)
  bloque(b,'cement','#a59c8a',apoyo.x,y-.48,apoyo.z,borde*2+.54,.76,.76,apoyo.a)
 }
 if(ultimo>inicio)for(const lado of [-1,1]){
  const l=lado*(borde+.51)
  const techo=[p(inicio,l,6.37),p(ultimo,l,6.37),p(ultimo,0,7.72),p(inicio,0,7.72)]
  cara(b,'solid','#a7abad',lado>0?techo:techo.reverse())
  if(n){
   barra(b,'#707e7f',p(inicio,l,6.38),p(ultimo,l,6.38),.12)
   const paso=3.15
   for(let s=inicio+paso; s<ultimo;s+=paso){
    barra(b,'#829393',p(s,l,6.39),p(s,0,7.73),.042)
   }
  }
  if(fase===3){
   const panel=[p(inicio,l,2.5),p(ultimo,l,2.5),p(ultimo,l,5.94),p(inicio,l,5.94)]
   cara(b,'solid','#638189',panel)
   if(n)for(let s=inicio+2;s<ultimo;s+=3.2)barra(b,acero,p(s,l,2.49),p(s,l,5.95),.042)
  }
 }
 const centro=(estacion.inicio+estacion.fin)*.5
 if(n&&centro>=inicio&&centro<fin){
  for(const lado of [-1,1]){
   const q=puntoMetro(centro,lado*(borde+.56))
   letrero(b,estacion.nombre,q.x,cotaMetro(centro,altura)+3.72,q.z,q.a-lado*Math.PI*.5,n)
  }
 }
}

function grua(b,x,z,a,altura,n){
 const base=altura(x,z),p=(l,h,d)=>[x+l*cos(a)-d*sin(a),base+h,z+l*sin(a)+d*cos(a)]
 const [X,Y,Z]=p(0,.65,0)
 bloque(b,'solid',acero,X,Y,Z,2.7,1.3,4.9,a)
 if(n){
  for(const l of [-1.12,1.12]){
   const [u,v,w]=p(l,.32,0)
   bloque(b,'solid','#373634',u,v,w,.59,.65,4.95,a)
  }
 }
 bloque(b,'solid',amarillo,x,1.65+base,z,2.55,1.3,3.2,a)
 const [a1,b1,c1]=p(-.72,2.46,-.53)
 bloque(b,'solid','#52666a',a1,b1,c1,1.05,1.16,1.55,a)
 barra(b,amarillo,p(.56,2.3,0),p(.56,12,4.55),.24)
 if(n){
  barra(b,acero,p(.56,12,4.55),p(.56,5.3,4.55),.021)
  barra(b,naranja,p(.56,1.15,-.8),p(.56,6.6,1.62),.105)
 }
 const [u,v,w]=p(.56,5.35,4.55)
 bloque(b,'solid',rojo,u,v,w,.24,.48,.25,a)
}

function edificio(b,lote,altura,n){
 const {ring,i}=lote
 const s=corteNorte+(i===0?711:688),ect=i===0, lado=ect?1:-1,ancho=ect?19:15,largo=ect?105:56
 const {x,z,a}=puntoMetro(s,lado*(ect?30.6:38.2)),base=altura(x,z)
 const c=hormigon[i+1],orientar=(u,v,h)=>[x+u*cos(a)-v*sin(a),base+h,z+u*sin(a)+v*cos(a)]
 cerca(b,ring,altura,n,true)
 bloque(b,'cement',c,x,base+.28,z,ancho,.56,largo,a)
 const secciones=ect?8:5
 for(let k=0;k<=secciones;k++){
  const f=largo*(k/secciones-.5)
  for(const lado of [-1,1]){
   const [X,Y,Z]=orientar(lado*(ancho*.5-.6),5.75,f)
   const alturaPila=k%3===0?12.6:11.6
   bloque(b,'cement',c,X,Y,Z,.64,alturaPila,.69,a)
   if(n===2&&k%2===0)for(const m of [-.22,.22]){
    const [u,v,w]=orientar(lado*(ancho*.5-.6)+m,5.75+alturaPila*.5+.28,f)
    bloque(b,'solid',oxido,u,v,w,.021,.62,.022,a)
   }
  }
  if(k&&k<secciones){
   const [X,Y,Z]=orientar(0,8.14,f)
   bloque(b,'cement',c,X,Y,Z,ancho,.5,.7,a)
  }
 }
 for(const j of [0,1]){
  const [X,Y,Z]=orientar(0,j===0?4.15:8.3,-largo*.15+j*largo*.04)
  bloque(b,'cement',c,X,Y,Z,ancho,.46,largo*(j===0?.88:.60),a)
 }
 for(const l of [-1,1]){
  const [X,Y,Z]=orientar(l*(ancho*.5-.6),8.19,0)
  bloque(b,'cement',c,X,Y,Z,.65,.57,largo,a)
 }
 const y=cotaMetro(s,altura)
 const marca=puntoMetro(s,lado*10.7),borde=abs(ect?30.6:38.2)-ancho*.5
 const anchoPuente=borde-10.65,centro=puntoMetro(s,lado*(borde+10.65)*.5)
 // Núcleo del puente de acceso, aún cubierto por barandas de obra.
 bloque(b,'cement',c,centro.x,y+.56,centro.z,anchoPuente,.65,5.8,a)
 const nucleo=puntoMetro(s,lado*(borde+3.45))
 const baseNucleo=altura(nucleo.x,nucleo.z),entrePisos=y+.56-baseNucleo
 bloque(b,'cement',hormigon[4],nucleo.x,baseNucleo+entrePisos*.5,nucleo.z,6.9,entrePisos,5.7,a)
 bloque(b,'cement',c,nucleo.x,y+.56,nucleo.z,7.2,.65,6.35,a)
 if(n){
  for(const t of [-2.7,2.7]){
   const g=puntoMetro(s+t,lado*(borde+10.65)*.5)
   bloque(b,'solid',naranja,g.x,y+1.65,g.z,anchoPuente,.14,.11,a)
  }
  const rot=a+lado*Math.PI*.5
  letrero(b,'ESTACION 16',marca.x,y+1.77,marca.z,rot,n)
  const [X,_,Z]=orientar(-lado*(ancho*.5+.26),0,-largo*.27)
  letrero(b,'CALLE 72',X,altura(X,Z)+1.66,Z,rot,n)
 }
 if(ect&&n){
  const [X, ,Z]=orientar(1,0,-largo*.32)
  grua(b,X,Z,a,altura,n)
 }
}
function accesoEnObra(b,lote,altura,n){
 const {ring,x,z,numero,i}=lote,estacion=estacionesMetro[numero-1],{fase}=estacion
 const base=altura(x,z),suelo=base+.38
 const [u,v]=ring.reduce((mejor,p,k)=>{
  const q=ring[(k+1)%ring.length],d=[q[0]-p[0],q[1]-p[1]]
  return hypot(...d)>hypot(...mejor)?d:mejor
 },[0,0])
 const a=atan2(v,u),U=cos(a),V=sin(a)
 const ancho=min(43,2*max(...ring.map(([X,Z])=>abs((X-x)*U+(Z-z)*V)))*.77)
 const largo=min(27,2*max(...ring.map(([X,Z])=>abs((Z-z)*U-(X-x)*V)))*.72)
 const orienta=(l,d)=>[x+U*l-V*d,z+V*l+U*d]
 cerca(b,ring,altura,n,true)
 bloque(b,'cement',zocalo,x,suelo,z,ancho,.52,largo,a)
 const pisos=numero===9?4:[1,2,3,3][fase],modulos=max(2,ceil(ancho/7)),h=3.72
 for(let j=0;j<pisos;j++){
  const y=suelo+j*h
  for(let k=0;k<=modulos;k++)for(const lado of [-1,1]){
   const [X,Z]=orienta((k/modulos-.5)*(ancho-.67),lado*(largo*.5-.32))
   bloque(b,'cement',hormigon[(j+k)%hormigon.length],X,y+h*.5,Z,.43,h,.48,a)
   if(n&&j===0)bloque(b,'solid','#af895b',X,y+.85,Z,.45,1.7,.50,a)
   if(n===2&&j===pisos-1&&fase<2)
    barra(b,oxido,[X,y+h,Z],[X,y+h+.9,Z],.035)
  }
  if(j<pisos-1||fase>=2){
   bloque(b,'cement',hormigon[3],x,y+h,z,ancho,.36,largo,a)
  }
  if(fase>=2&&j>0)for(const lado of [-1,1]){
   const [X,Z]=orienta(0,lado*(largo*.5-.10))
   const montado=fase===3&&j===2
   const cierre=montado?ancho:ancho*.48
   bloque(b,'solid',montado?'#536e7c':'#a59686',X,y+1.62,Z,cierre,2.67,.22,a)
   if(n&&montado)for(let d=-cierre*.5+1;d<cierre*.5;d+=2.8){
    const [g,t]=orienta(d,lado*(largo*.5+.065))
    barra(b,'#abb4b2',[g,y+.24,t],[g,y+3.0,t],.029)
   }
  }
  if(n===2&&j===pisos-1&&fase<3){
   const zocalo=largo*.5-.64
   for(const cota of [.67,1.17]){
    barra(b,naranja,colocar(orienta(-ancho*.46,zocalo),y+cota),
     colocar(orienta(ancho*.46,zocalo),y+cota),.049)
   }
   for(let t=-ancho*.46;t<ancho*.46;t+=2.8){
    const p=orienta(t,zocalo)
    barra(b,naranja,colocar(p,y+.12),colocar(p,y+1.18),.044)
   }
  }
 }
 if(n){
  const [X,Z]=orienta(0,largo*.5+.31)
  letrero(b,'ESTACION '+numero,X,altura(X,Z)+1.57,Z,a,n,true)
 }
 if(n&&fase<2&&i%3===1&&ancho>13){
  const [X,Z]=orienta(ancho*.32,-largo*.27)
  grua(b,X,Z,a,altura,n)
 }
}

function pasarelaSena(b,lote,altura,n){
 const est=estacionesMetro[8],q=(est.inicio+est.fin)/2
 const eje=puntoMetro(q),lado=(lote.x-eje.x)*eje.u+(lote.z-eje.z)*eje.v<0?-1:1
 const s=q+(lote.i-26)*12
 const y=cotaMetro(s,altura)+1.0,ext=puntoMetro(s,lado*max(7,est.ancho-.45))
 const d=hypot(ext.x-lote.x,ext.z-lote.z),ux=(lote.x-ext.x)/d,uz=(lote.z-ext.z)/d
 const x=ext.x+ux*d*.5,z=ext.z+uz*d*.5,a=atan2(uz,ux)
 bloque(b,'cement',hormigon[2],x,y,z,d,.5,4.15,a)
 for(const l of [-1.95,1.95]){
  const X=ext.x-uz*l,Z=ext.z+ux*l,Q=lote.x-uz*l,R=lote.z+ux*l
  barra(b,acero,[X,y+.26,Z],[Q,y+.26,R],.1)
  barra(b,acero,[X,y+2.42,Z],[Q,y+2.42,R],.11)
  if(n)for(let t=0;t+.1<d;t+=3.8){
   const fin=min(t+3.8,d)
   barra(b,acero,[X+ux*t,y+.26,Z+uz*t],[X+ux*fin,y+2.42,Z+uz*fin],.066)
  }
 }
}

function frente(b,f,altura,n){
 const {x,z,a,largo,s}=f,y=altura(x,z)
 const ring=formarCaja(x,z,2.8,largo,a)
 const piso=ring.map(([X,Z])=>[X,altura(X,Z)+.046,Z])
 cara(b,'solid',costra,[...piso].reverse())
 cerca(b,ring,altura,n,true)
 if(n){
  const p=puntoMetro(s-2.9)
  const fx=x+p.x-puntoMetro(s).x,fz=z+p.z-puntoMetro(s).z
  bloque(b,'solid','#8b7966',fx,altura(fx,fz)+.41,fz,1.94,.82,4.1,a)
  bloque(b,'solid',amarillo,x,y+.24,z,1.86,.48,1.5,a)
  bloque(b,'solid','#4c5f60',x,y+.77,z,1.58,.65,1.2,a)
  for(const lado of [-1,1]){
   const u=cos(a)*lado*1.43,v=sin(a)*lado*1.43
   letrero(b,f.etiqueta,x+u,y+1.42,z+v,a-lado*Math.PI*.5,n,true)
  }
 }
}

function sueloObra(b,inicio,fin,altura,n,tablero){
 const piezas=ceil((fin-inicio)/5)
 for(let k=0;k<piezas;k++){
  const s=inicio+(fin-inicio)*k/piezas,d=inicio+(fin-inicio)*(k+1)/piezas
  if(cruces.some(([m,r])=>s<m+r+2&&d>m-r-2))continue
  const p=puntoMetro((s+d)*.5),ancho=invasionTM(p.x,p.z,2.55)?1.35:2.35
  if(excavado(p.x,p.z)||invasionTM(p.x,p.z,ancho*.54))continue
  const esquinas=[[s,-ancho],[d,-ancho],[d,ancho],[s,ancho]].map(([m,l])=>puntoMetro(m,l))
  if(esquinas.some(({x,z})=>excavado(x,z)||invasionTM(x,z,.1)))continue
  const pts=esquinas.map(({x,z})=>[x,altura(x,z)+.025,z])
  const c=tablero?(k%5===2?'#7e7a70':'#6f6b62'):(k%5===2?'#877b68':'#8a8171')
  cara(b,'solid',c,pts.reverse())
  if(n===2&&!tablero&&k%3===0)for(const l of [-.72,.72]){
   const u=puntoMetro(s+.03,l),v=puntoMetro(d-.03,l)
   const p1=[u.x,altura(u.x,u.z)+.033,u.z],p2=[v.x,altura(v.x,v.z)+.033,v.z]
   barra(b,'#756c5c',p1,p2,.075)
  }
 }
}

export function* dibujarMetro(b,id,n,altura){
 if(metroActivo()){yield* dibujarOperando(b,id,n,altura);return}
 const datos=sectores.get(id)
 if(!datos)return
 // El Batch de ciudad suma el MDT a todas las mallas de sector. Construir con
 // cotas absolutas y descontar el MDT conserva la rasante del viaducto y los plomos.
 const local={face(ma,pts,c,uv){
  b.face(ma,pts.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv)
 }}
 const {vanos,pilas,lotes,frentes,andenes,lanzadoras}=datos
 for(const p of pilas){
  pila(local,p,altura,n)
  yield
 }
 for(const {inicio,fin,estado,via,junta:union} of vanos){
  const s=(inicio+fin)*.5,limite=fin===largoMetro
  const a=inicio,d=limite||!union?fin:fin-.055
  if(estado!=='rampa'&&(estado!=='tablero'||s>corteNorte))sueloObra(local,inicio,fin,altura,n,estado==='tablero')
  if(estado==='dovelas'){
   const tramo=min(7,(d-a)*.35)
   tablero(local,a,a+tramo,altura,n,floor(s/13))
   tablero(local,d-tramo,d,altura,n,floor(s/9))
   junta(local,a+tramo,altura)
   junta(local,d-tramo,altura)
  } else if(estado!=='pilas'||limite){
   tablero(local,a,limite?fin:d,altura,n,floor(s/12),via,estado)
   if(n&&s>corteNorte&&estado==='tablero')barandaCaracas(local,a,d,altura,n)
   if(limite)junta(local,fin,altura,true)
  }
  yield
 }
 for(const s of lanzadoras){lanzadora(local,s,altura,n);yield}
 for(const a of andenes){plataforma(local,a.desde,a.hasta,altura,n,a);yield}
 for(const l of lotes){
  if(l.numero===16)edificio(local,l,altura,n)
  else accesoEnObra(local,l,altura,n)
  if(l.numero===9)pasarelaSena(local,l,altura,n)
  yield
 }
 for(const f of frentes){frente(local,f,altura,n);yield}
}

function* dibujarOperando(b,id,n,altura){
 const datos=operando.get(id)
 if(!datos)return
 const local={face(ma,pts,c,uv){
  b.face(ma,pts.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv)
 }}
 for(const p of datos.pilas){pila(local,p,altura,n);yield}
 for(const {inicio,fin,estado,via,junta:union} of datos.vanos){
  const limite=fin===largoMetro,d=limite||!union?fin:fin-.055
  tablero(local,inicio,limite?fin:d,altura,n,floor((inicio+fin)/24),via,estado)
  if(n&&(inicio+fin)*.5>corteNorte)barandaCaracas(local,inicio,d,altura,n)
  if(limite)junta(local,fin,altura,true,true)
  yield
 }
 // Sin el módulo de las estaciones (aún bajando) va solo el viaducto; juego.js rehace las celdas cuando llega.
 if(estacionesOp){
  for(const {i,desde,hasta} of datos.estaciones)yield* estacionesOp.dibujarTramoEstacion(local,i,desde,hasta,n)
  for(const {i} of datos.accesos)yield* estacionesOp.dibujarAccesos(local,i,n)
 }
}

// Primitivas compartidas con los frentes de obra fuera del corredor y con la línea terminada.
export {bloque,barra,cerca,formarCaja,grua,texto}
