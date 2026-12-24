// node source/prueba_tm.mjs
// Flota troncal en marcha con las mallas reales: sin saltos ni buses montados,
// puertas frente a los vanos, y el bus del pasajero que no lo atropella.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {transmilenio} from '../dist/transmilenio.js'
import {estacionesTM} from '../dist/pisoTM.js'
import {cajas} from '../dist/marchaTM.js'

const {abs,cos,hypot,max,sin}=Math,dt=1/30
function montados(p,q){
 if(hypot(p.x-q.x,p.z-q.z)>21||abs(p.offset-q.offset)>2.45)return false
 return cajas(p).some(A=>cajas(q).some(B=>![A[2],A[2]+Math.PI/2,B[2],B[2]+Math.PI/2].some(a=>{
  const u=sin(a),v=-cos(a),e=([,,r,l])=>(l-.1)*abs(cos(r-a))+1.2*abs(sin(r-a))
  return abs((A[0]-B[0])*u+(A[1]-B[1])*v)>e(A)+e(B)
 })))
}
let cruces=0
for(const nombre of ['Virrey','Calle 100','Ricaurte','Banderas','Bomberos']){
 const e=estacionesTM.find(e=>e.nombre.startsWith(nombre)),escena=new T.Scene(),p={x:e.x,z:e.z}
 const altura=(x,z)=>x*.012+z*.017,tm=transmilenio(T,escena,altura),capa=escena.children[0]
 const antes=new Map(),ms=[],vistos=new Set()
 let marcha=0,paradas=new Set(),vanos=0,propio=null,golpes=0
 for(let i=0;i<30*75;i++){
  const t=performance.now();tm.actualizar(p,dt,[],propio);ms.push(performance.now()-t)
  for(const q of tm.vehiculos)if(q.disponible){
   assert.ok([q.x,q.z,q.a,q.b,q.offset,q.v].every(Number.isFinite))
   assert.ok(q.v>=0&&q.apertura>=0&&q.apertura<=1&&(q.apertura===0||q.p>0))
   const g=q.modelo?.grupo
   if(g?.visible){
    vistos.add(q)
    assert.ok(abs(g.position.y-altura(q.x,q.z)-q.offset-.188)<1e-7)
    const a=antes.get(q)
    if(a?.i===i-1){const d=hypot(q.x-a.x,q.z-a.z);assert.ok(d<.75,'salto de un articulado visible');if(d>.05)marcha++}
    antes.set(q,{i,x:q.x,z:q.z})
   }
  }
  for(const d of tm.detenidos){
   const s=estacionesTM.find(s=>s.id===d.estacion)
   if(s!==e)continue
   assert.ok(d.pieza===null||s.piezas[d.pieza]);paradas.add(d.id)
   if(d.abierta)vanos++
  }
  if(i%15===0){const v=tm.vehiculos.filter(q=>q.disponible);for(let a=0;a<v.length;a++)for(let b=0;b<a;b++)if(montados(v[a],v[b]))golpes++}
 }
 assert.ok(vistos.size>=2&&marcha>200,nombre+' sin buses')
 assert.ok(paradas.size>=1&&vanos>30,nombre+' sin buses en el andén')
 assert.equal(golpes,0,nombre+': buses montados')
 // El pasajero va dentro: su bus sigue y no lo toma por obstáculo.
 propio=tm.vehiculos.find(q=>q.disponible&&q.p<=0&&q.v>3)
 if(propio){
  const d=propio.d,r=propio.r;let avance=0
  for(let i=0;i<30*20;i++){const a=[propio.x,propio.z];p.x=propio.x+4*sin(propio.a);p.z=propio.z-4*cos(propio.a);tm.actualizar(p,dt,[],propio);avance+=hypot(propio.x-a[0],propio.z-a[1])}
  assert.ok(avance>25,nombre+': el bus del pasajero no avanza');assert.ok(tm.vehiculos.includes(propio)&&propio.modelo.grupo.visible)
 }
 // Un bus con turno de paso tampoco puede ignorar al pasajero que cruza.
 const bus=tm.vehiculos.find(q=>q.disponible&&q.p<=0&&q.v>3&&abs(q.offset)<.1&&q.d+30<q.r.largo)
 if(bus){
  const u=sin(bus.a),v=-cos(bus.a),d=bus.d
  for(const [lateral,terco] of [[0,2],[1.8,0]]){
   bus.paso=9;bus.terco=terco
   const peaton={afuera:true,activo:true,x:bus.x+12*u-lateral*v,z:bus.z+12*v+lateral*u,a:bus.a+Math.PI/2}
   tm.actualizar(p,dt,[peaton],bus)
   assert.equal(bus.d,d,nombre+': bus con turno de paso invade la cebra')
  }
  tm.actualizar(p,dt,[],bus)
  assert.ok(bus.d>d,nombre+': bus retenido después de despejar la cebra')
  cruces++
 }
 ms.sort((a,b)=>a-b)
 console.log({nombre,buses:vistos.size,enAnden:paradas.size,p50:+ms[ms.length>>1].toFixed(3),p95:+ms[ms.length*.95|0].toFixed(3)})
}
assert.ok(cruces>0,'faltó un bus en marcha para la cebra')
console.log('Flota troncal verificada')
