import {cierre,tocaSolido,esperaPaso} from '../dist/calzadaCerrada.js'
import {numeroCarriles} from '../dist/demarcacion.js'
// node source/prueba_buses.mjs
// Buses del SITP: color por servicio, parada en los refugios de la 15, distancia
// al peatón y corredor del dual, que solo va por la Séptima.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {prueba} from './escena_autos.mjs'
import {prepararAutos} from '../dist/autosReales.js'
import {crearMovilidad,fase} from '../dist/movilidad.js'
import {pasoDeRuta} from '../dist/desniveles.js'
import {offsetPuente} from '../dist/viaductos.js'
import {viasTransito94} from '../dist/sentidos94.js'
import {offset94} from '../dist/hundido.js'
const {abs,sin,cos}=Math

await prepararAutos()
const {traffic,cars,moveTraffic,ampliar}=prueba(false)
const buses=traffic.filter(q=>q.bus)
const colores={zonal:0x00658e,dual:0xe31837,alimentador:0x196939}
assert.ok(buses.length>=3&&buses.length<=traffic.length/10,'Pocos buses: uno por cada diez a veinte vehículos')
for(const q of buses){
 assert.equal(q.pintura.color.getHex(),colores[q.bus.servicio])
 assert.ok(q.real&&q.bus.ruta&&q.bus.numero&&q.bus.puerta>1)
 assert.ok(!q.taxi&&!q.especial)
}
assert.ok(buses.some(q=>q.real==='dual'&&q.bus.servicio==='dual'))
// El dual no circula en el núcleo; los zonales del núcleo van por el carril derecho de la 15.
for(const q of buses)assert.equal(!!q.inactivo,q.real==='dual'||!!q.soloExterior)
const nucleo=buses.filter(q=>!q.inactivo)
assert.ok(nucleo.length>=2&&nucleo.every(q=>q.r===3&&q.bus.servicio==='zonal'))
assert.ok(ampliar(140).every(q=>!q.bus),'Ningún bus entre los estacionados')

// Parada de 6 a 8 s con la puerta frente a cada refugio, sin pasarse un rojo.
const p={x:85,z:-103,a:0},m=p.movilidad=crearMovilidad(traffic,cars)
const dt=1/60,paradas=new Map(nucleo.map(q=>[q,[]])),quieto=new Map()
const [cruce]=m.cruces
let rojos=0,filas=0
for(let i=0;i<60*240;i++){
 m.avanzar(p,dt)
 const antes=nucleo.map(q=>q.z)
 moveTraffic(dt,p)
 for(const [j,q] of nucleo.entries()){
  assert.ok(!q.recogiendo&&!q.maniobra)
  if(q.enParada&&q.marcha<.05)quieto.set(q,(quieto.get(q)??0)+dt)
  else if(quieto.get(q)){paradas.get(q).push([quieto.get(q),antes[j]-q.bus.puerta]);quieto.set(q,0)}
  const linea=cruce.z+cruce.radio+q.contorno.largo-q.contorno.centro-.55
  if(antes[j]>=linea&&q.z<linea&&!fase(m.reloj,cruce,true))rojos++
 }
 // Un carro que llega detrás del bus detenido hace fila en vez de adelantar.
 for(const q of traffic)if(q.r===3&&!q.bus&&q.enFila&&nucleo.some(b=>b.enParada&&b.z<q.z&&b.z>q.z-20))filas++
}
assert.equal(rojos,0)
for(const [q,lista] of paradas){
 const hechas=lista.filter(([s])=>s>=5.9)
 assert.ok(hechas.length>=2,q.real+' para en los refugios')
 for(const [s,puerta] of hechas){
  assert.ok(s<8.6)
  assert.ok([-91,-197].some(z=>abs(puerta-z)<.6),'Puerta frente al refugio: '+puerta)
 }
}
console.log({paradas:[...paradas].map(([q,l])=>[q.real,l.map(([s,z])=>s.toFixed(1)+'@'+z.toFixed(1))]),filas})

// Un peatón en el carril: la trompa del bus se detiene a más de un metro.
const bus=nucleo[0],peaton={x:0,z:0,a:0}
for(const q of traffic)if(q!==bus&&!q.inactivo){q.obj.visible=false}
bus.t=.6;moveTraffic(0,peaton)
peaton.x=bus.x;peaton.z=bus.z-22
for(let i=0;i<60*12;i++)moveTraffic(dt,peaton)
const trompa=bus.z-(bus.contorno.largo-bus.contorno.centro)
assert.ok(trompa-peaton.z>=1,'Trompa a '+(trompa-peaton.z).toFixed(2)+' m del peatón')
assert.ok(bus.z-peaton.z<12)

// Red exterior de prueba: en la Calle 100 la vía recta sigue y la Séptima se
// abre; más adelante la Séptima termina en una calle. El dual nunca sale de ella.
const fuente=(await readFile(new URL('../dist/transito.js',import.meta.url),'utf8')).replace(/^import .*$/gm,'').replace(/^export /gm,'')
const q={x:1e5,z:1e5,a:0,nivel:0,exterior:true,bus:{servicio:'dual'},obj:{visible:false,rotation:{}}},lista=[q]
const deps={cierre,tocaSolido,esperaPaso,pasoDeRuta,offsetPuente,traffic:lista,cars:[],cabeAuto:()=>false,ubicarAuto:(v,x,z,a)=>Object.assign(v,{x,z,a,nivel:0}),offset94,enCarrilTM:()=>false,numeroCarriles,viasTransito94,
 moveTraffic:()=>{},mostrarAutos:()=>{},ambulancias:[],darTurnos(){},acabarTurno(){},reiniciarTurnos(){},permiteParqueoEnDosSentidos:()=>false,prefiereCiclorruta:()=>false,rutaCiclo:()=>false,muestraCiclo:()=>false}
const e=new Function(...Object.keys(deps),fuente+';return {simular,colocar,construir,desde:(x,z)=>nodos.get(claveNodo(x,z)).salidas[0]}')(...Object.values(deps))
const via=(nombre,eje)=>[360,2,nombre,eje,1]
const datos=[[[via('Avenida Carrera 7',[[500,0],[500,100],[500,200],[540,420]]),via('Avenida Calle 100',[[500,200],[500,600]]),
 via('Calle 116',[[540,420],[540,600]])]]]
e.construir(datos)
const jugador={x:560,z:470,a:.3}
assert.ok(e.colocar(q,jugador,{s:e.desde(500,0),d:17}))
let zMax=0
for(let i=0;i<60*90;i++){
 e.simular(jugador,dt,datos)
 if(!q.obj.visible)break
 zMax=Math.max(zMax,q.z)
 assert.ok(q.z<260||q.x>500+(q.z-200)*40/220-1,'El dual sigue por la Séptima')
}
assert.ok(zMax>400&&zMax<421,'Llega al final de la Séptima y no sigue por otra vía: '+zMax.toFixed(1))
console.log({dual:{zMax}})
