// La línea hasta el destino marcado: la red de calles, el camino que elige y cómo se corrige al desviarse.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {prepararRed,camino} from '../dist/rutas.js'
import {guiaRuta} from '../dist/guiaRuta.js'
import {paradasUrbanas} from '../dist/urbana.js'
const {hypot}=Math
const largo=r=>{let l=0;for(let i=2;i<r.length;i+=2)l+=hypot(r[i]-r[i-2],r[i+1]-r[i-1]);return l}

// Una manzana de 100 m: de (0,0) a (100,0) sólo se va hacia el oriente; las otras tres calles son de doble sentido.
const chica=prepararRed([[0,0,1000,0,-1000,1000,1000,0],[0,1,4,0, 0,2,0,0, 1,2,0,0, 1,1,0,0]])
assert.equal(largo(camino(chica,{x:10,z:0,X:90,Z:0,auto:true})),80,'a favor va derecho')
assert.ok(largo(camino(chica,{x:90,z:0,X:10,Z:0,auto:true}))>250,'en carro no se mete en contravía')
assert.equal(largo(camino(chica,{x:90,z:0,X:10,Z:0})),80,'a pie da igual el sentido')

const red=prepararRed(JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/rutas.bin',import.meta.url)))))
assert.ok(red.n>50000,'la red cubre la ciudad')
for(const [tag,,,X,Z,,,tablero] of paradasUrbanas)for(const auto of [true,false]){
 const r=camino(red,{x:5,z:-140,X,Z,a:0,auto})
 assert.ok(r?.length>=4,'sin camino a '+tag)
 assert.ok(r.every(Number.isFinite),tag)
 // Los senderos del cerro no son calles: ahí la línea termina en la vía más próxima.
 if(!tablero&&!['monserrate','silencio','guadalupe','sendero'].some(t=>tag.includes(t)))assert.ok(hypot(r.at(-2)-X,r.at(-1)-Z)<150,'queda lejos de '+tag)
 assert.ok(largo(r)<3.2*hypot(X-5,Z+140)+900,'rodeo a '+tag)
}

// Seguimiento con un camino de mentira: derecho hacia el oriente.
let hora=0,avisos=0
const pedidos=[],espera=()=>new Promise(r=>setTimeout(r))
const guia=guiaRuta(()=>avisos++,async q=>{pedidos.push(q);return [q.x,0,500,0,q.X,q.Z]},()=>hora)
const p={x:0,z:0,a:0,seat:{}}
assert.equal(guia.seguir(p),null,'sin marca no hay línea')
guia.fijar(1000,0);guia.seguir(p);guia.seguir(p);await espera()
assert.deepEqual([pedidos.length,avisos,pedidos[0].auto],[1,1,true])
assert.equal(guia.seguir(p),1000)
Object.assign(p,{x:300,z:6});hora=5000
assert.ok(Math.abs(guia.seguir(p)-706)<1,'descuenta lo recorrido')
assert.equal(pedidos.length,1,'cambiar de carril no es desviarse')
p.z=60;guia.seguir(p);assert.equal(pedidos.length,2,'al desviarse pide otro camino')
await espera();p.z=140;guia.seguir(p);assert.equal(pedidos.length,2,'no recalcula en cada cuadro')
hora+=1000;guia.seguir(p);assert.equal(pedidos.length,3);await espera()
p.seat={avion:true};assert.equal(guia.seguir(p),null,'en avioneta no hay calles')
p.seat=null;guia.quitar();assert.equal(guia.seguir(p),null)
// Un camino que llega después de quitar la marca se descarta.
hora+=1000;guia.fijar(1000,0);guia.seguir(p);guia.quitar();const antes=avisos;await espera();assert.equal(avisos,antes)
console.log('Rutas: sentidos, toda la ciudad, avance, desvío y avioneta')
