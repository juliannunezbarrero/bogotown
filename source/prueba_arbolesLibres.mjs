// Ningún árbol en una cancha ni en asfalto para carros, en toda la ciudad.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {alcanceCopa,arbolesLibres,bajoLosas,dentro,enCalzada,enCancha} from '../dist/arbolesLibres.js'
import {losasCerca} from '../dist/viaductos.js'
import {cargarRelieve,cargarPagina} from '../dist/relieve.js'
import {arboladoOnce,prepararCelda} from '../dist/lotesParqueo.js'
import {celdasParqueo} from '../dist/lotesParqueoIndice.js'
import {canchas} from '../dist/canchasDatos.js'
import {vecinos} from '../dist/arbolesVecinos.js'
import {buscar} from './arboles_vecinos.mjs'

// La regla: el tronco puede tocar el borde, no pasarse. Los puentes y los separadores dibujados no cuentan.
const via=(ancho,nombre,nivel)=>[ancho,0,nombre,[[0,0],[100,0]],0,0,nivel]
assert.ok(enCalzada([via(360,'Calle')],50,3)&&!enCalzada([via(360,'Calle')],50,3.6)&&!enCalzada([via(360,'Calle')],110,0))
assert.ok(!enCalzada([via(360,'Calle',1)],50,0)&&!enCalzada([via(360,'Avenida Calle 34')],50,3))
const [celda,[[x,z,a,largo]]]=Object.entries(canchas)[0]
assert.ok(enCancha(celda,x,z)&&!enCancha(celda,x+Math.cos(a)*(largo/2+1),z+Math.sin(a)*(largo/2+1)))
const patio=[[0,0],[20,0],[20,20],[0,20]]
assert.deepEqual(arbolesLibres('x',[[],[],[[5,patio,'asfalto'],[5,patio.map(([x,z])=>[x+50,z]),'losa']],[[10,10],[60,10],[30,10]]]),[[60,10],[30,10]])

// El techo de la cuadra de al lado también cuenta: un árbol de la celda 0_0 dentro de un edificio de la 1_0.
const techo=[[1200,0],[1300,0],[1300,100],[1200,100]]
assert.deepEqual(buscar(new Map([['0_0',{edificios:[],arboles:[[1250,50,9],[1000,50,9]]}],['1_0',{edificios:[techo],arboles:[]}]])),{'0_0':[[125,5]]})
const [ajena,[[ax,az]]]=Object.entries(vecinos)[0]
assert.deepEqual(arbolesLibres(ajena,[[],[],[],[[ax,az],[ax+1,az]]]).some(([x,z])=>x===ax&&z===az),false)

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

// Ningún árbol que queda atraviesa la losa: el relieve tiene que estar cargado, igual que al abrir la celda.
assert.deepEqual(bajoLosas([10,10]),[10,10])
globalThis.fetch=async ruta=>new Response(readFileSync(new URL('../dist/'+ruta,import.meta.url)))
await cargarRelieve()
let bajoPuente=0,atraviesan=0
for(const carpeta of ['','norte/','urbana/']){
 const base=new URL('../dist/ciudad/'+carpeta,import.meta.url)
 for(const f of readdirSync(base)){
  if(!/^-?\d+_-?\d+\.bin$/.test(f))continue
  const id=f.slice(0,-4),d=JSON.parse(gunzipSync(readFileSync(new URL(f,base)))),m=p=>{p[0]/=10;p[1]/=10}
  for(const v of d[0])v[3].forEach(m)
  for(const q of d[2])q[1].forEach(m)
  d[3].forEach(m)
  let cerca=false
  for(const [x,z] of d[3])losasCerca(x,z,6,()=>{cerca=true})
  if(!cerca)continue
  const [i,j]=id.split('_').map(Number)
  await cargarPagina(i*256,j*256-115)
  for(const a of arbolesLibres(id,d)){
   const [x,z,h,tipo]=a
   if(!(h>0))continue
   const crece=tipo>=3?1:1.33,copa=alcanceCopa(h,tipo)
   let choca=false,junto=false
   // El tronco bajo la losa o la copa que llega al borde: en ambos casos la altura dibujada no pasa de las vigas.
   losasCerca(x,z,copa,(alto,dist)=>{if((dist<0?alto>.3:alto>1.5)&&h*crece>alto-1.15)choca=true})
   losasCerca(x,z,6,(alto,dist)=>{if(dist<1)junto=true})
   if(choca)atraviesan++
   else if(junto)bajoPuente++
  }
 }
}
assert.equal(atraviesan,0,`quedan ${atraviesan} árboles que atraviesan un puente`)
assert.ok(bajoPuente>20)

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
