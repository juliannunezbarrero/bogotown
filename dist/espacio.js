import {cierre,tocaSolido} from './calzadaCerrada.js'
import {obstaculosAutoNorte} from './autoNorte.js'
import {obstaculosAutoSur} from './autoSur.js'
import {obstaculosLiceo} from './patioLiceo.js'
import {idEstacion,obstaculosEstacion} from './estacion69.js'
import {obstaculosObras} from './obras.js'
// El origen de las celdas es (0, -115). Cada celda mide 256 m.
import {obstaculosEje93} from './eje93.js'
import {carriles} from './carriles.js'
import {walls,obstacles,nearRoad} from './barrio.js'
import {obstaculosAndino,obstaculosUnilago,obstaculosNoroccidente,solidosNorte,huellaHacienda,murosSector,pasarPorPatio,pisoMuelle} from './sedes.js'
import {obstaculosParque} from './parque.js'
import {obstaculosTorres} from './torres.js'
import {cars,traffic,ubicarAuto} from './cars.js'
import {hueco94,offset94,permite94} from './hundido.js'
import {obstaculosMetro} from './metro.js'
import {excavado,offsetPaso,permitePaso} from './desniveles.js'
export {ubicarAuto}

const {abs,cos,sin,atan2,sqrt,min,max,floor}=Math
const bicis=carriles()
export const carrilParalelo=bicis.paralelo
const celdas=new Map(),solidos=new Map()
let ultimoSolido,vecindad
const tile=(x,z)=>floor((x+128)/256)*256+floor((z+243)/256)
const codigo=id=>{const [i,j]=id.split('_').map(Number);return i*256+j}
const nucleo=(x,z)=>x>=-97&&x<=102&&z>=-235&&z<=6
const margenAuto=-.74,pasoVial=32,margenRedondeo=1e-8
const claveVial=(x,z)=>x*2048+z
const segmento=(x,z,u,v)=>{
 const dx=u-x,dz=v-z
 return {x,z,dx,dz,l2:dx*dx+dz*dz}
}
function distancia2(x,z,s){
 const a=x-s.x,b=z-s.z,t=s.l2?max(0,min(1,(a*s.dx+b*s.dz)/s.l2)):0
 return (a-t*s.dx)**2+(b-t*s.dz)**2
}

// Los predios se sirven por centroide y pueden atravesar el límite del archivo.
// El índice de 16 m conserva las partes salientes y permite retirarlas por dueño.
function insertar(c,obj,x0,z0,x1,z1){
 ultimoSolido=undefined
 for(let i=floor(x0/16);i<=floor(x1/16);i++)for(let j=floor(z0/16);j<=floor(z1/16);j++){
  const k=i*8192+j
  if(!solidos.has(k))solidos.set(k,new Set())
  solidos.get(k).add(obj)
  if(c){c.claves.push(k);c.objetos.push(obj)}
 }
}
function poligono(c,ring,agua,nivel=0,bajo=false,cupo=null){
 if(ring.length<3)return
 let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity
 for(const [x,z] of ring){x0=min(x0,x);z0=min(z0,z);x1=max(x1,x);z1=max(z1,z)}
 // Todas las esquinas del sector van en un solo arreglo de números: como un objeto por lado, sólo los de una vista eran 98.000. Primero
 // la caja y luego cada esquina; un lado va de una esquina a la anterior.
 const {puntos}=c,desde=puntos.length
 puntos.push(x0,z0,x1,z1)
 for(const [x,z] of ring)puntos.push(x,z)
 const obj={lados:null,desde,hasta:puntos.length,agua,nivel,bajo,cupo}
 c.poligonos.push(obj)
 insertar(c,obj,x0,z0,x1,z1)
}
const lejosDeCaja=({lados:p,desde:k},x,z,r)=>x<p[k]-r||x>p[k+2]+r||z<p[k+1]-r||z>p[k+3]+r
function toca(o,x,z,r){
 if(o.radio)return (x-o.x)**2+(z-o.z)**2<(o.radio+r)**2
 if(!o.lados)return distancia2(x,z,o)<r*r
 if(lejosDeCaja(o,x,z,r))return false
 const p=o.lados,hasta=o.hasta
 let dentro=false
 for(let k=o.desde+4,j=hasta-2;k<hasta;j=k,k+=2){
  // Las mismas cuentas de segmento() y distancia2(), con las esquinas a la mano.
  const sx=p[k],sz=p[k+1],dx=p[j]-sx,dz=p[j+1]-sz,l2=dx*dx+dz*dz
  const a=x-sx,b=z-sz,t=l2?max(0,min(1,(a*dx+b*dz)/l2)):0
  if((a-t*dx)**2+(b-t*dz)**2<r*r)return true
  if((sz>z)!==(sz+dz>z)&&x<sx+dx*(z-sz)/dz)dentro=!dentro
 }
 return dentro
}
let fijos=-1
export function registrar(id,[vias,predios,zonas,arboles]){
 // Al montar el primer sector ya se colocaron los elementos fijos de
 // barrio y cars. Los de tramos se agregan y retiran después de este prefijo.
 if(fijos<0){
  fijos=obstacles.length
  for(const [x,z,radio,bajo] of obstacles)insertar(null,{x,z,radio,bajo,fijo:true},x-radio,z-radio,x+radio,z+radio)
 }
 retirar(id)
 bicis.registrar(id,zonas)
 const c={ejes:[],bloquesViales:[],calzadas:new Map(),claves:[],objetos:[],puntos:[],poligonos:[]}
 celdas.set(codigo(id),c)
 // El catastro corta la vía en el lindero del aeropuerto. El pavimento
 // interior ya lo dibuja elDoradoAire. Registrar sólo su eje de colisión
 // hasta el cruce de servicio (OSM 323616014 y 705789892), sin duplicar
 // asfalto, tráfico ni abrir el resto de la pista a los carros.
 if(id==='-52_8')vias=[...vias,[340,0,'Vía de servicio',[
  [-13294.3,2018.5],[-13289.28,2020.96],[-13288.22,2021.60],
  [-13262.4,2030.3],[-13254.3,2032.7],[-13246.6,2033.8]
 ],0]]
 for(const [cm,,nombre,path,sentido,,nivel] of vias){
  for(let i=1;i<path.length;i++){
   const s=segmento(...path[i-1],...path[i])
   if(!s.l2)continue
   s.ancho=cm*.01;s.unica=!!sentido;s.nombre=nombre;s.rumbo=atan2(s.dx,-s.dz)
   if(nivel===1&&nombre==='Salidas')s.tableroT1=true
   c.ejes.push(s)
   const radio=s.ancho+.25
   if(radio<=0)continue
   const x=s.x+s.dx,z=s.z+s.dz,r=radio+margenRedondeo
   for(let i=floor((min(s.x,x)-r)/pasoVial);i<=floor((max(s.x,x)+r)/pasoVial);i++)
   for(let j=floor((min(s.z,z)-r)/pasoVial);j<=floor((max(s.z,z)+r)/pasoVial);j++){
    const k=claveVial(i,j)
    let lista=c.calzadas.get(k)
    if(!lista)c.calzadas.set(k,lista=[])
    lista.push(s)
   }
  }
 }
 // Agrupar segmentos consecutivos conserva la primera coincidencia en
 // cruces y en vías de igual distancia. El ancho máximo acota el bloque.
 for(let desde=0;desde<c.ejes.length;desde+=8){
  const hasta=min(desde+8,c.ejes.length)
  let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity,ancho=0
  for(let k=desde;k<hasta;k++){
   const s=c.ejes[k],x=s.x+s.dx,z=s.z+s.dz
   x0=min(x0,s.x,x);x1=max(x1,s.x,x)
   z0=min(z0,s.z,z);z1=max(z1,s.z,z)
   ancho=max(ancho,s.ancho)
  }
  c.bloquesViales.push({desde,hasta,x0,z0,x1,z1,ancho})
 }
 // Los elementos adelantados de las fachadas usan el mismo índice espacial
 // que sus predios. Al retirar una celda tampoco quedan barreras invisibles.
 // `elevado`: como el agua, estorba sólo si pisoMuelle no da piso ahí (barandas de una rampa con paso debajo).
 const rectangulo=(x,z,ancho,largo,giro=0,nivel=0,bajo=min(ancho,largo)<=2.6,cupo=null,elevado=false)=>{
  const u=Math.cos(giro),v=Math.sin(giro),a=ancho*.5,l=largo*.5
  const p=(s,d)=>[x+u*s-v*d,z+v*s+u*d]
  poligono(c,[p(-a,-l),p(a,-l),p(a,l),p(-a,l)],elevado,nivel,bajo,cupo)
 }
 const huellaCampus=murosSector(id,rectangulo)
 obstaculosEje93(rectangulo,id)
 obstaculosMetro(id,ring=>poligono(c,ring,false))
 obstaculosObras(id,ring=>poligono(c,ring,false))
 for(const [idPredio,,,ring] of predios){
  if(idPredio===54616444||pasarPorPatio(idPredio,rectangulo))continue
  if(idPredio===idEstacion){obstaculosEstacion(rectangulo);continue}
  // La puerta es el chaflán plano modelado de la 79, sin el saliente catastral.
  const partes=huellaCampus?.(idPredio,ring)||(typeof huellaHacienda==='function'&&huellaHacienda(idPredio,ring))
  if(partes){for(const contorno of partes)if(contorno.length>=3)poligono(c,contorno,false)}
  else poligono(c,idPredio===1371193890?[...ring.slice(0,7),...ring.slice(14)]:ring,false)
  if(typeof solidosNorte==='function')solidosNorte(rectangulo,idPredio,ring)
  if(typeof obstaculosAutoNorte==='function')obstaculosAutoNorte(rectangulo,idPredio,ring)
  if(typeof obstaculosAutoSur==='function')obstaculosAutoSur(rectangulo,idPredio,ring)
  obstaculosTorres(idPredio,ring,rectangulo)
  obstaculosNoroccidente?.(rectangulo,idPredio,ring)
  if(idPredio===290958839)obstaculosAndino(rectangulo,ring)
  if(idPredio===1371193890||idPredio===1906796595)obstaculosUnilago(rectangulo,idPredio)
 }
 if(id==='4_5')obstaculosLiceo(rectangulo)
 if(id==='2_0')obstaculosParque(rectangulo)
 for(const [tipo,ring] of zonas)if(tipo===3)poligono(c,ring,true)
 for(const [x,z,h] of arboles){
  const radio=max(.085,min(.26,h*.018))
  insertar(c,{x,z,radio},x-radio,z-radio,x+radio,z+radio)
 }
 const lados=Float64Array.from(c.puntos)
 for(const o of c.poligonos)o.lados=lados
 c.puntos=c.poligonos=null
}
export function retirar(id){
 ultimoSolido=undefined
 bicis.retirar(id)
 const key=codigo(id),c=celdas.get(key)
 if(!c)return
 for(let i=0;i<c.claves.length;i++){
  const k=c.claves[i],bucket=solidos.get(k)
  bucket.delete(c.objetos[i])
  if(!bucket.size)solidos.delete(k)
 }
 celdas.delete(key)
}

const angulos={
 'Carrera 16':atan2(-.00155,1),'Carrera 17':atan2(.013,1),'Carrera 15':atan2(.006,1),
 'Calle 93':atan2(1,-.0105),'Calle 93B':atan2(1,-.004)
}
// La distancia es negativa sobre la calzada. La vía original prevalece en el
// circuito modelado a mano, donde los bordillos siguen el trazado de barrio.js.
export function calleCercana(x,z){return buscarCalle(x,z,false)}
// Los recorridos a pie solo necesitan un umbral, sin nombre ni rumbo.
// Las celdas de 32 m incluyen los 25 cm exteriores. En el núcleo y ante
// candidatos del sector vecino se respeta la búsqueda y su orden originales.
export function fueraCalzada(x,z,margen){
 if(margen>.25||nucleo(x,z))return calleCercana(x,z)[0]>margen
 const origen=tile(x,z),k=claveVial(floor(x/pasoVial),floor(z/pasoVial))
 for(const [i,j] of vecinos){
  const lista=celdas.get(origen+i*256+j)?.calzadas.get(k)
  if(!lista)continue
  for(const s of lista)if(sqrt(distancia2(x,z,s))-s.ancho<=margen)
   return i||j?calleCercana(x,z)[0]>margen:false
 }
 return true
}
// Para los tres apoyos del vehículo basta encontrar una calzada con el
// margen suficiente. La distancia mínima solo puede disminuir al revisar
// más segmentos. El nombre de la vía y las consultas a pie siguen usando
// el mínimo completo, con el mismo orden de desempate.
function buscarCalle(x,z,auto,nivel=0){
 // En los extremos de las rampas los tres apoyos del coche pueden estar
 // a ras durante unos metros. El resto del tablero es sólo para el nivel alto.
 const bajoT1=auto&&x< -9300&&nivel<=.02&&
  (x+9346.4)**2+(z-2523.7)**2>18**2&&(x+9643.6)**2+(z-2625.6)**2>18**2
 let d=Infinity,nombre='Bogotá',a=0
 const centro=nucleo(x,z)
 if(centro){
  const calle=nearRoad(x,z)
  d=calle[0];nombre=calle[1];a=angulos[nombre]??0
  if(auto&&d<=margenAuto)return true
  if(x<94||z< -149||z> -128)return auto?false:[d,nombre,a]
 }
 const i=floor((x+128)/256),j=floor((z+243)/256)
 // La cuadrícula de peatones ya cubre 25 cm más allá de cada vía.
 // Para un apoyo fuera del asfalto se puede descartar la búsqueda completa
 // en nueve sectores. En los bordes conservar el desempate y el filtro T1.
 if(auto&&!centro){
  const clave=claveVial(floor(x/pasoVial),floor(z/pasoVial)),origen=i*256+j
  let posible=false
  for(let k=0;k<vecinos.length&&!posible;k++){
   const offset=vecinos[k]
   const lista=celdas.get(origen+offset[0]*256+offset[1])?.calzadas.get(clave)
   if(!lista)continue
   for(const s of lista){
    const radio=s.ancho+margenAuto
    if(radio<0||bajoT1&&s.tableroT1)continue
    const d2=distancia2(x,z,s)
    if(d2>(radio+margenRedondeo)**2)continue
    if(!k&&radio>margenRedondeo&&d2<(radio-margenRedondeo)**2)return true
    posible=true
    break
   }
  }
  if(!posible)return false
 }
 for(const offset of vecinos){
  const c=celdas.get((i+offset[0])*256+j+offset[1])
  if(!c)continue
  const radio=139+d
  if(abs(x-256*(i+offset[0]))>radio||abs(z+115-256*(j+offset[1]))>radio)continue
  for(const b of c.bloquesViales){
   const alcance=d+b.ancho
   if(alcance<=0)continue
   const dx=max(0,b.x0-x,x-b.x1),dz=max(0,b.z0-z,z-b.z1)
   // Un margen submilimétrico absorbe diferencias de redondeo al acotar.
   if(dx*dx+dz*dz>(alcance+margenRedondeo)**2)continue
   for(let k=b.desde;k<b.hasta;k++){
    const s=c.ejes[k]
    if(bajoT1&&s.tableroT1||centro&&s.nombre!=='Calle 93A')continue
    const dd=distancia2(x,z,s)
    if(dd>=(d+s.ancho)**2||d+s.ancho<=0)continue
    d=sqrt(dd)-s.ancho
    if(auto&&d<=margenAuto)return true
    nombre=s.nombre;a=s.rumbo
   }
  }
 }
 return auto?false:[d,nombre,a]
}
const vecinos=[[0,0],[0,1],[0,-1],[1,0],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]]
let paredes=0
// 0 libre, 1 obstáculo, 2 borde de la ciudad o sector todavía sin cargar.
let colisionBus
export function operadorBus(fn){colisionBus=fn}
function bloqueoFijo(x,z,r,nivel,soloFijos,vehiculo=false,salvar=false){
 // El contorno sigue la unión de sectores cargados, incluidas las prolongaciones.
 const k=tile(x-r,z-r)
 if(!celdas.has(k))return 2
 if(tile(x+r,z+r)!==k&&(!celdas.has(tile(x+r,z+r))||!celdas.has(tile(x-r,z+r))||!celdas.has(tile(x+r,z-r))))return 2
 // Las paredes fijas se construyen al iniciar la partida. Los obstáculos del
 // mobiliario sí cambian al cargar y descargar las fachadas del Chicó.
 for(;paredes<walls.length;paredes++){
  const [u,v,a,b]=walls[paredes]
  insertar(null,segmento(u,v,a,b),min(u,a),min(v,b),max(u,a),max(v,b))
 }
 const suelo=abs(nivel)<.58
 if(suelo||nivel>5.3&&nivel<7.1&&x> -9870&&x< -9820&&z>2450&&z<2540){
 const barrio=abs(x)<300&&abs(z+115)<300
 if(barrio)for(let n=fijos;n<obstacles.length;n++){
  const o=obstacles[n]
  if(!(salvar&&o[3])&&(x-o[0])**2+(z-o[1])**2<(r+o[2])**2)return 1
 }
 for(let i=floor((x-r)/16);i<=floor((x+r)/16);i++)for(let j=floor((z-r)/16);j<=floor((z+r)/16);j++){
  const clave=i*8192+j
  if(ultimoSolido!==clave){ultimoSolido=clave;vecindad=solidos.get(clave)}
  const bucket=vecindad
  if(!bucket)continue
  for(const o of bucket){
   // La caja primero: descarta casi todo lo de la vecindad sin mirar nada más.
   if(o.lados&&lejosDeCaja(o,x,z,r))continue
   if(!suelo&&!(o.nivel>0)||suelo&&o.nivel>0)continue
   // El carro quieto de un parqueadero no estorba si ya lo relevó uno de verdad.
   if(o.cupo?.fuera)continue
   if(o.fijo&&!barrio||salvar&&o.bajo)continue
   if(!toca(o,x,z,r))continue
   if(o.agua&&(soloFijos||!vehiculo&&pisoMuelle?.(x,z,r)!=null||calleCercana(x,z)[0]<=0))continue
   return 1
  }
 }
 }
 return 0
}
// Cosas sueltas del andén (puestos y cercos de obra): chocan con todos desde el mismo índice de los predios, así que
// no cuestan nada a quien pasa lejos. Devuelve cómo quitarla. Con sueltos.fuera el sitio de otra se busca como si no
// estuvieran: la elección no depende de cuál llegó primero.
export const sueltos={fuera:false}
export function solidoSuelto(x,z,ancho,largo,giro=0){
 const c={puntos:[],poligonos:[],claves:[],objetos:[]},u=cos(giro)*.5,v=sin(giro)*.5
 poligono(c,[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,d])=>[x+u*s*ancho-v*d*largo,z+v*s*ancho+u*d*largo]),false,0,false,sueltos)
 for(const o of c.poligonos)o.lados=c.puntos
 return ()=>{
  ultimoSolido=undefined
  for(const [i,k] of c.claves.entries()){const q=solidos.get(k);q?.delete(c.objetos[i]);if(q&&!q.size)solidos.delete(k)}
  c.claves.length=c.objetos.length=0
 }
}
// Las patrullas no pertenecen al parque de vehículos conducibles.
export const patrullas=[]
function tocaPatrulla(x,z,r,nivel,except){
 for(const q of patrullas)if(q!==except&&abs(nivel-q.nivel)<=2.4&&tocaAuto(q,x,z,r))return true
 return false
}
// Vehículos y mobiliario con guion propio (elDoradoAcceso.js): chocan con el
// jugador y con el tráfico, pero nadie más los conduce, los roba ni los recicla.
export const ajenos=[]
function tocaAjeno(x,z,r,nivel){
 for(const q of ajenos)if(abs(nivel-q.nivel)<=2.4&&tocaAuto(q,x,z,r))return true
 return false
}
// Los demás jugadores de la sala y sus vehículos (multijugador.js los renueva en cada cuadro). Chocan igual.
export const enSala=[]
const tocaSala=(x,z,r,nivel)=>enSala.some(q=>abs(nivel-q.nivel)<=1.2&&tocaAuto(q,x,z,r))
const vehiculos=[cars,traffic],ejesAuto=[-1,0,1],ejesLargos=[-1,-.5,0,.5,1]
function alcanceAuto(q,r){
 return Math.max(4.2,(q.contorno?.largo??0)+abs(q.contorno?.centro??0)+.5)+1.42*r
}
// Una consulta de andén muestrea decenas de puntos antes de ceder el
// turno. Reutilizar solo el filtro amplio, nunca el resultado de la colisión.
// Para los pilotos, reunir una sola vez por paso los centros y las cotas
// de la flota. Se conserva la referencia al auto para el contacto exacto.
function prepararFlota(cache){
 const n=cars.length+traffic.length
 if(cache.cotas.length<3*n)cache.cotas=new Float64Array(3*n)
 const datos=cache.cotas,autos=cache.autos
 let i=0
 for(const grupo of vehiculos)for(const q of grupo){
  datos[3*i]=q.x;datos[3*i+1]=q.z
  datos[3*i+2]=6.000001+alcanceAuto(q,.43)
  autos[i++]=q
 }
 autos.length=i;cache.preparada=true
}
function candidatos(cache,x,z,r){
 if(!cache||r>.43)return vehiculos
 if(abs(x-cache.x)>6||abs(z-cache.z)>6){
  cache.x=x;cache.z=z
  const lista=cache.listas[0]
  lista.length=0
  if(cache.cotas){
   if(!cache.preparada)prepararFlota(cache)
   const {cotas,autos}=cache
   for(let i=0;i<autos.length;i++){
    const j=3*i,r=cotas[j+2]
    if(abs(cotas[j]-x)<=r&&abs(cotas[j+1]-z)<=r)lista.push(autos[i])
   }
  }else for(const grupo of vehiculos)for(const q of grupo){
   const alcance=6.000001+alcanceAuto(q,.43)
   if(abs(q.x-x)<=alcance&&abs(q.z-z)<=alcance)lista.push(q)
  }
 }
 return cache.listas
}
const PERSONA=.5 // radio máximo de quien va a pie
export function tocaAuto(q,x,z,r){
 const dx=x-q.x,dz=z-q.z
 // Diagonal hasta la esquina trasera de la Sprinter, más margen; en el bus, su cola.
 const limite=alcanceAuto(q,r)
 if(abs(dx)>limite||abs(dz)>limite)return false
 const u=cos(q.a),v=sin(q.a)
 const m=q.contorno
 // Lo que falta desde el centro del círculo hasta el costado y hasta la punta; negativo, si ya está adentro.
 const lado=abs(dx*u+dz*v)-(m?.ancho??.98),punta=abs(dx*v-dz*u+(m?.centro??0))-(m?.largo??2.24)
 if(lado>=r||punta>=r)return false
 // Una persona rodea la esquina; medida en cuadro, se trababa a 32 cm de ella. Los carros se tantean con círculos
 // grandes que no llenan sus propias esquinas: para ellos sigue en cuadro.
 return r>PERSONA||lado<=0||punta<=0||lado*lado+punta*punta<r*r
}
export function bloqueo(x,z,r,except=null,checkCars=true,nivel=except?.nivel||0,soloFijos=false,cache=null,salvar=false){
 const hit=bloqueoFijo(x,z,r,nivel,soloFijos,false,salvar)
 if(hit)return hit
 if(cierre.solidos&&nivel<1&&tocaSolido(x,z,r))return 1
 if(checkCars&&(colisionBus?.(x,z,r,nivel,except)||patrullas.length&&tocaPatrulla(x,z,r,nivel,except)||ajenos.length&&tocaAjeno(x,z,r,nivel)||enSala.length&&tocaSala(x,z,r,nivel)))return 1
 if(checkCars&&!soloFijos)for(const list of candidatos(cache,x,z,r))for(const q of list){
  if(q!==except&&abs((q.nivel||0)-nivel)<=2.4&&tocaAuto(q,x,z,r))return 1
 }
 return 0
}
// Buses, camiones y furgones: lo que sí tapa una cámara. Por encima de un carro bajo se ve.
export function tocaAlto(x,z,r,except=null,nivel=0){
 if(colisionBus?.(x,z,r,nivel,except))return true
 for(const list of candidatos(null,x,z,r))for(const q of list)
  if(q!==except&&(q.bus||q.tm||q.real==='ambulancia'||q.contorno?.largo>2.65)&&abs((q.nivel||0)-nivel)<=2.4&&tocaAuto(q,x,z,r))return true
 return false
}
// Cualquier vehículo, alto o bajo.
export function tocaVehiculo(x,z,r,except=null,nivel=0){
 if(patrullas.length&&tocaPatrulla(x,z,r,nivel,except)||ajenos.length&&tocaAjeno(x,z,r,nivel)||enSala.length&&tocaSala(x,z,r,nivel))return true
 for(const list of candidatos(null,x,z,r))for(const q of list)if(q!==except&&abs((q.nivel||0)-nivel)<=2.4&&tocaAuto(q,x,z,r))return true
 return false
}
export function cabeAuto(x,z,a,c,nivel=c?.nivel||0,listas=vehiculos,cerca=null){
 const u=sin(a),v=cos(a)
 const m=c?.contorno,radio=m?.ancho??.91,eje=m?.eje??1.37,lejos=m?.largo>4?14:9
 for(const posicion of eje>radio*2?ejesLargos:ejesAuto){
  const t=posicion*eje-(m?.centro??0)
  const xx=x+t*u,zz=z-t*v
  const hit=bloqueoFijo(xx,zz,radio,nivel,false,true)
  if(hit)return hit
  if(cierre.solidos&&nivel<1&&tocaSolido(xx,zz,radio))return 1
  // A la ciclovía no entra ningún motor. El que ya estaba adentro cuando abrió puede salir.
  if(cierre.dentro&&c&&c.tipo!=='bike'&&nivel<1&&cierre.dentro(xx,zz)&&!cierre.dentro(c.x,c.z))return 1
  if(colisionBus?.(xx,zz,radio,nivel)||patrullas.length&&tocaPatrulla(xx,zz,radio,nivel,c)||ajenos.length&&tocaAjeno(xx,zz,radio,nivel)||enSala.length&&tocaSala(xx,zz,radio,nivel))return 1
  if(cerca){
   for(const q of cerca)if(tocaAuto(q,xx,zz,radio))return 1
  }else{
   // Compartir candidatos incluso al cruzarse dos furgones largos.
   cerca=[]
   for(const lista of listas)for(const q of lista){
    if(q===c||abs(q.x-x)>lejos||abs(q.z-z)>lejos||abs((q.nivel||0)-nivel)>2.4)continue
    if(tocaAuto(q,xx,zz,radio))return 1
    cerca.push(q)
   }
  }
  // Al bajar, la superficie transitable sigue el recorte de la
  // excavación. Las calles dibujadas en planta incluyen el tablero superior.
  if(nivel<0){
   if(offsetPaso(xx,zz,a,nivel)<0){
    if(!permitePaso(xx,zz,a,nivel))return 1
    // Dentro de la zanja la carrocería tampoco entra en los muros.
    if(nivel<-.65&&(offsetPaso(xx+radio*v,zz+radio*u,a,nivel)>=0||offsetPaso(xx-radio*v,zz-radio*u,a,nivel)>=0))return 1
    continue
   }
   if(hueco94(xx,zz)&&offset94(xx,zz,a,nivel)<0){
    if(!permite94(xx,zz,a,nivel))return 1
    continue
   }
   if(nivel<-.65)return 1
  }
  // En superficie, la carrocería se detiene ante el pretil de la zanja.
  if(nivel<=.02&&excavado(xx,zz,radio+.19)&&!permitePaso(xx,zz,a,nivel,false,radio+.19))return 1
  if(!buscarCalle(xx,zz,true,nivel))return 1
 }
 return 0
}
// Tramo vial más cercano, con su rumbo y si es de un solo sentido.
export function ejeCercano(x,z){
 let mejor=null,d=Infinity
 for(const [i,j] of vecinos)for(const s of celdas.get(tile(x,z)+i*256+j)?.ejes||[]){
  const dd=distancia2(x,z,s)
  if(dd<d){d=dd;mejor=s}
 }
 return mejor
}
// Cruces entre el eje vial y una circunferencia alrededor del jugador. Así un
// giro, una división de celda o un cruce de calles no deja el carro en el andén.
export function estacionar(p){
 if(!cars.length||p.seat||nucleo(p.x,p.z))return null
 const c=cars.at(-1),key=tile(p.x,p.z)
 if(c.garaje)return null
 const fx=sin(p.a),fz=-cos(p.a)
 for(const radio of [4.8,5.7,3.8]){
  const opciones=[]
  for(const [i,j] of vecinos){
   const celda=celdas.get(key+i*256+j)
   if(!celda)continue
   for(const s of celda.ejes){
    const u=s.x-p.x,v=s.z-p.z,b=u*s.dx+v*s.dz
    const delta=b*b-s.l2*(u*u+v*v-radio*radio)
    if(delta<0)continue
    for(const signo of [-1,1]){
     const t=(-b+signo*sqrt(delta))/s.l2
     if(t<0||t>1)continue
     const x=s.x+t*s.dx,z=s.z+t*s.dz
     const peso=(x-p.x)*fx+(z-p.z)*fz
     const invertir=!s.unica&&fx*s.dx+fz*s.dz<0
     opciones.push({x,z,a:s.rumbo+(invertir?Math.PI:0),peso})
    }
   }
  }
  opciones.sort((a,b)=>a.peso-b.peso)
  for(const {x,z,a} of opciones){
   if(cabeAuto(x,z,a,c,0))continue
   c.desplazado=false;c.salud=100;c.apoyo=0;c.inclinacionVial=undefined;c.contacto=0
   ubicarAuto(c,x,z,a)
   c.obj.visible=true
   return c
  }
 }
 return null
}
