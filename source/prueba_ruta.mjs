// La ruta del mapa: respeta los sentidos, se recorta al avanzar y llega a toda la ciudad.
import assert from 'node:assert'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {leerRed,buscarRuta,guia} from '../dist/ruta.js'

// Una manzana: la calle del norte sólo deja ir hacia el este; las otras tres son de doble vía.
const xs=[0,100,100,0],zs=[0,0,100,100],arcos=[[1],[2],[1,3],[0,2]]
arcos[0]=[1,3];arcos[1]=[2]
const inicio=[0],vecino=[]
for(const l of arcos){vecino.push(...l);inicio.push(vecino.length)}
const partes=[Int32Array.of(4,vecino.length),Float32Array.from(xs),Float32Array.from(zs),Int32Array.from(inicio),Int32Array.from(vecino),new Uint8Array(vecino.length).fill(1)]
const manzana=new Uint8Array(Buffer.concat(partes.map(a=>Buffer.from(a.buffer)))).buffer
const red=await leerRed(manzana.slice(0))
const ida=await buscarRuta(red,{x:10,z:0},{x:100,z:60})
assert.deepStrictEqual(ida.slice(1,-1),[[100,0]],'hacia el este, derecho')
const vuelta=await buscarRuta(red,{x:90,z:0},{x:0,z:60})
assert.ok(vuelta.some(([x,z])=>x===100&&z===100),'hacia el oeste rodea la manzana: la calle es de un sentido')

const g=guia(async()=>manzana.slice(0)),p={x:90,z:0}
await g.actualizar(p,{x:0,z:60},0)
const antes=g.puntos.length
g.actualizar({x:100,z:80},{x:0,z:60},100)
assert.ok(g.puntos.length<antes,'se recorta lo andado')
g.actualizar(p,null)
assert.strictEqual(g.puntos,null,'sin meta no hay línea')

const b=gunzipSync(readFileSync(new URL('../dist/ciudad/red_vial.bin',import.meta.url)))
let t=performance.now()
const ciudad=await leerRed(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))
const carga=performance.now()-t
for(const [nombre,hacia] of [['cerca',{x:600,z:-300}],['centro',{x:1500,z:8700}],['norte',{x:900,z:-5000}],['occidente',{x:-3500,z:0}]]){
 for(const [a,c,sentido] of [[{x:0,z:-100},hacia,'ida'],[hacia,{x:0,z:-100},'vuelta']]){
  t=performance.now()
  const r=await buscarRuta(ciudad,a,c)
  assert.ok(r,'ruta a '+nombre+' '+sentido)
  let metros=0
  for(let i=1;i<r.length;i++)metros+=Math.hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1])
  const recta=Math.hypot(hacia.x,hacia.z+100)
  console.log(nombre,sentido,Math.round(metros)+' m, en línea recta '+Math.round(recta)+' m,',Math.round(performance.now()-t)+' ms')
  assert.ok(metros<recta*2.2+600,'sin vueltas absurdas a '+nombre)
 }
}
console.log('Ruta verificada; la red se lee en '+Math.round(carga)+' ms.')
