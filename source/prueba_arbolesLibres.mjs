// Ningún árbol en una cancha ni en asfalto para carros, en toda la ciudad.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {arbolesLibres,bajoLosas,dentro,enCalzada,enCancha} from '../dist/arbolesLibres.js'
import {arboladoOnce,prepararCelda} from '../dist/lotesParqueo.js'
import {celdasParqueo} from '../dist/lotesParqueoIndice.js'
import {canchas} from '../dist/canchasDatos.js'
import {vecinos} from '../dist/arbolesVecinos.js'
import {buscar} from './arboles_vecinos.mjs'
import {losasCerca,tableros} from '../dist/viaductos.js'

// La regla: el tronco puede tocar el borde, no pasarse. Los puentes y los separadores dibujados no cuentan.
const via=(ancho,nombre,nivel)=>[ancho,0,nombre,[[0,0],[100,0]],0,0,nivel]
assert.ok(enCalzada([via(360,'Calle')],50,3)&&!enCalzada([via(360,'Calle')],50,3.6)&&!enCalzada([via(360,'Calle')],110,0))
assert.ok(!enCalzada([via(360,'Calle',1)],50,0)&&!enCalzada([via(360,'Avenida Calle 34')],50,3))
const [celda,[[x,z,a,largo]]]=Object.entries(canchas)[0]
assert.ok(enCancha(celda,x,z)&&!enCancha(celda,x+Math.cos(a)*(largo/2+1),z+Math.sin(a)*(largo/2+1)))
const patio=[[0,0],[20,0],[20,20],[0,20]]
assert.deepEqual(arbolesLibres('x',[[],[],[[5,patio,'asfalto'],[5,patio.map(([x,z])=>[x+50,z]),'losa']],[[10,10],[60,10],[30,10]]]),[[60,10],[30,10]])

// Los puentes: debajo caben los que no pasan de las vigas, y al lado la copa no tapa la calzada.
const alta=tableros.find(([g,,,,,,,eje])=>g==='Carrera 30 · Calle 6'&&eje.some(p=>p[2]>6))[7].find(p=>p[2]>6)
const [px,pz]=alta,recortado=bajoLosas([px,pz,12,4])
assert.ok(recortado[2]>=3&&recortado[2]<alta[2]-1,'el alto se recorta hasta las vigas')
const bajito=[px,pz,3,4];assert.equal(bajoLosas(bajito),bajito)
const rampa=tableros.find(([g,,,,,,,eje])=>g==='Carrera 30 · Calle 6'&&eje.some(p=>p[2]>1&&p[2]<2))[7].find(p=>p[2]>1&&p[2]<2)
assert.equal(bajoLosas([rampa[0],rampa[1],8,4]),null,'en la rampa no cabe')
const lejos=[px+400,pz+400,12,4];assert.equal(bajoLosas(lejos),lejos)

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
  for(const [x,z,h] of libres)losasCerca(x,z,.1,(alto,borde)=>assert.ok(borde>=0||alto<=.3||h<alto-1,`un árbol atraviesa el puente en ${x},${z}`))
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
