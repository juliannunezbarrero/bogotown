// node source/prueba_bajadaTM.mjs
// Con un punto marcado, el tablero dice qué bus acerca y en qué parada bajarse.
import assert from 'node:assert/strict'
import {bajada} from '../dist/bajadaTM.js'
import {recorridosTM} from '../dist/recorridosTM.js'
import {flotaTM} from '../dist/flotaTM.js'
import {viajeTM} from '../dist/viajeTM.js'

const r=recorridosTM.find(r=>r.ruta==='B12'&&r.destino==='Portal Norte'),n=r.paradas.length
const cerca=s=>[s.x+60,s.z]
assert.equal(bajada(r,0,null),null,'sin marca no se sugiere nada')
for(let i=1;i<n;i++)assert.equal(bajada(r,0,cerca(r.paradas[i]))?.i,i,'la parada junto a la marca: '+r.paradas[i].nombre)
for(let i=1;i<n;i++)assert.equal(bajada(r,i,cerca(r.paradas[i])),null,'ya se llegó: '+r.paradas[i].nombre)
// Quien ya pasó de largo no recibe como consejo devolverse en el mismo bus.
const atras=bajada(r,n-2,cerca(r.paradas[0]))
assert.ok(!atras||atras.metros<Math.hypot(r.paradas[n-2].x-r.paradas[0].x,r.paradas[n-2].z-r.paradas[0].z)*.5)
assert.equal(bajada(r,n-1,cerca(r.paradas[0])),null,'en la última parada no queda nada por delante')
const fin=r.paradas[n-1]
assert.equal(bajada(r,0,[fin.x,fin.z-6000]),null,'una parada a 6 km del punto no sirve')
// A bordo en la terminal: el bus ya es la ruta de regreso y la parada marcada debe ser la misma que se lee en la lista.
{
 const {red}=flotaTM({add(){}},()=>({}),()=>0,()=>0),ida=red.find(r=>r.ruta==='G12'),vuelta=ida.siguiente
 const q={r:ida,indice:ida.paradas.length,d:0,x:0,z:0,a:0,b:0,p:10,apertura:1,v:0,modelo:{grupo:{visible:true,position:{y:0},rotation:{x:0}}}},v=viajeTM()
 v.revisar({x:-1.25,z:-4.35},[q],1.26,()=>false);assert.equal(v.bus,q)
 const s=vuelta.paradas[2],meta=[s.x+30,s.z]
 for(const p of [10,0]){
  q.p=p;const h=v.itinerario(meta),fila=h.baja.i-h.i
  assert.equal(h.baja.nombre,s.nombre);assert.equal(h.paradas[fila],s.nombre,'Se resalta la parada que es, '+(p?'detenido':'andando'))
 }
}
console.log({paradas:n})
