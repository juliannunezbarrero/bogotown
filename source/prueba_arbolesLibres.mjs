// Ningún árbol en una cancha ni en asfalto para carros, en toda la ciudad.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {arbolesLibres,dentro,enCalzada,enCancha} from '../dist/arbolesLibres.js'
import {arboladoOnce,prepararCelda} from '../dist/lotesParqueo.js'
import {celdasParqueo} from '../dist/lotesParqueoIndice.js'
import {canchas} from '../dist/canchasDatos.js'

// La regla: el tronco puede tocar el borde, no pasarse. Los puentes y los separadores dibujados no cuentan.
const via=(ancho,nombre,nivel)=>[ancho,0,nombre,[[0,0],[100,0]],0,0,nivel]
assert.ok(enCalzada([via(360,'Calle')],50,3)&&!enCalzada([via(360,'Calle')],50,3.6)&&!enCalzada([via(360,'Calle')],110,0))
assert.ok(!enCalzada([via(360,'Calle',1)],50,0)&&!enCalzada([via(360,'Avenida Calle 34')],50,3))
const [celda,[[x,z,a,largo]]]=Object.entries(canchas)[0]
assert.ok(enCancha(celda,x,z)&&!enCancha(celda,x+Math.cos(a)*(largo/2+1),z+Math.sin(a)*(largo/2+1)))
const patio=[[0,0],[20,0],[20,20],[0,20]]
assert.deepEqual(arbolesLibres('x',[[],[],[[5,patio,'asfalto'],[5,patio.map(([x,z])=>[x+50,z]),'losa']],[[10,10],[60,10],[30,10]]]),[[60,10],[30,10]])

// La ciudad entera: lo que quita la regla es poco, y no queda nada donde no va.
let habia=0,quedan=0
for(const carpeta of ['','norte/','urbana/']){
 const base=new URL('../dist/ciudad/'+carpeta,import.meta.url)
 for(const f of readdirSync(base)){
  if(!/^-?\d+_-?\d+\.bin$/.test(f))continue
  const id=f.slice(0,-4),d=JSON.parse(gunzipSync(readFileSync(new URL(f,base)))),m=p=>{p[0]/=10;p[1]/=10}
  for(const v of d[0])v[3].forEach(m)
  for(const q of d[2])q[1].forEach(m)
  d[3].forEach(m)
  const libres=arbolesLibres(id,d)
  habia+=d[3].length;quedan+=libres.length
  assert.ok(libres.every(([x,z])=>!enCancha(id,x,z)&&!enCalzada(d[0],x,z)),id)
 }
}
assert.ok(habia-quedan<habia*.02,`la regla quita ${habia-quedan} de ${habia}`)

// Los parqueaderos por programa.
const pedir=globalThis.fetch,leer=id=>JSON.parse(readFileSync(new URL('../dist/ciudad/parqueo/'+id+'.json',import.meta.url)))
globalThis.fetch=async u=>new Response(readFileSync(new URL('../dist/'+String(u).split('?')[0],import.meta.url)))
try{
 const id=[...celdasParqueo.keys()][0],{suelo}=leer(id)[0]
 await prepararCelda(id)
 const xs=suelo.map(p=>p[0]),zs=suelo.map(p=>p[1]),puntos=[]
 for(let x=Math.min(...xs)-6;x<Math.max(...xs)+6;x+=3)for(let z=Math.min(...zs)-6;z<Math.max(...zs)+6;z+=3)puntos.push([x,z])
 const d=[[],[],[],puntos];arboladoOnce(id,d)
 assert.ok(d[3].length&&d[3].length<puntos.length&&d[3].every(([x,z])=>!dentro(suelo,x,z)))
}finally{globalThis.fetch=pedir}
console.log({habia,quedan,fuera:habia-quedan})
