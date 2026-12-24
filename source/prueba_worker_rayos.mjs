// node source/prueba_worker_rayos.mjs
// La entrega transfiere de verdad el ArrayBuffer para detectar reutilización
// accidental de memoria entre un índice y el siguiente.
import assert from 'node:assert/strict'
import {construirBVH} from '../dist/bvh.js'

let respuesta,version=0
const previo=globalThis.self
globalThis.self={
 postMessage(mensaje,transfer){
  assert.equal(transfer.length,1)
  assert.equal(mensaje.bvh.buffer,transfer[0])
  respuesta=structuredClone(mensaje,{transfer})
 }
}
function enviar(data){self.onmessage({data})}
function construir(x=0,z=0,radio=12,maximo=45000,textura){
 respuesta=null
 enviar({tipo:'construir',x,z,radio,maximo,version:++version,textura})
 assert.ok(respuesta.bvh instanceof Float32Array)
 assert.equal(respuesta.x,x);assert.equal(respuesta.z,z);assert.equal(respuesta.version,version)
 return respuesta
}
function alta(id,caras,base=0){
 const datos=new Float32Array((base+3*caras.length)*11)
 const indices=base?new Uint32Array(3*caras.length):new Uint16Array(3*caras.length)
 let j=0
 for(const [tipo,puntos,color] of caras)for(const [x,y,z] of puntos){
  // Sin UV. Los tres colores del paño no son necesariamente iguales.
  const v=base+j
  datos.set([x,y,z,...(color??[j%3,.5*(j%3),.25*(j%3)]),0,0,tipo,0,0],11*v)
  indices[j++]=v
 }
 enviar({tipo:'alta',id,datos,indices})
 // El caché no depende de la vigencia de los datos de entrada.
 datos.fill(NaN);indices.fill(0)
}
const pared=(x=2,w=1)=>[[x,0,0],[x,2,0],[x,2,w]]
const baja=id=>enviar({tipo:'baja',id})
function verificar(caso,esperados){
 assert.equal(caso.total,esperados.length)
 const valores=[]
 for(const [tipo,puntos,[r,g,b]] of esperados){
  valores.push(...puntos[0],4*tipo+r,...puntos[1],g,...puntos[2],b)
 }
 assert.deepEqual(caso.bvh,construirBVH(new Float32Array(valores)))
}
try{
 const {iniciarIndice}=await import('../dist/indiceRayos.js')
 iniciarIndice(self,construirBVH)
 verificar(construir(),[])
 alta(1,[
  ...[1,2,3,5,6,9,10].map(t=>[t,pared()]),
  [0,[[0,0,0],[0,0,2],[2,0,0]]],[4,pared(3,.0001)],[8,pared(2,0)],
  [0,pared()],[8,pared(4),[7,2,1]],[11,pared(6),[-.3,.4,.7]]
 ])
 verificar(construir(),[[0,pared(),[1,.5,.25]],[8,pared(4),[3.99,2,1]],[11,pared(6),[0,.4,.7]]])
 verificar(construir(0,0,12,0),[])
 verificar(construir(0,0,12,1),[[8,pared(4),[3.99,2,1]]])
 verificar(construir(100,0),[])
 // Reemplazar sin baja previa, incluso por un bloque totalmente filtrado.
 alta(1,[[6,pared()]])
 verificar(construir(),[])
 const larga=[[2,0,-300],[2,3,-300],[2,3,20]]
 const diagonal=[[0,0,50],[50,0,0],[50,3,0]]
 alta(2,[[4,larga],[7,diagonal],[0,pared(42)]],65536)
 verificar(construir(),[[4,larga,[1,.5,.25]]])
 verificar(construir(41,0,2),[[0,pared(42),[1,.5,.25]]])
 baja(2)
 // Empates de área y de distancia. Una superficie más grande que llega
 // después debe ocupar su lugar incluso cuando se ha agotado el cupo.
 alta(3,[[0,pared(4)],[0,pared(-4)],[0,pared(8)],[0,pared(10,8)]])
 verificar(construir(0,0,15,2),[[0,pared(4),[1,.5,.25]],[0,pared(10,8),[1,.5,.25]]])
 baja(3)
 verificar(construir(),[])
 const datos=new Float32Array(33),indices=new Uint32Array(75001*3)
 pared().forEach((p,i)=>datos.set([...p,.1,.2,.3,0,0,7,0,0],i*11))
 for(let i=0;i<indices.length;i++)indices[i]=i%3
 enviar({tipo:'alta',id:4,datos,indices})
 for(const maximo of [45000,75000]){
  const {total,bvh}=construir(0,0,15,maximo)
  assert.equal(total,maximo)
  assert.equal(bvh[3],bvh.length/4)
  const ancho=1024,necesario=Math.ceil(bvh.length/(4*ancho)),reserva=Math.ceil(necesario/16)*16
  for(const [alto,esperado] of [[0,reserva],[necesario+1,necesario+1],[3*necesario,reserva]]){
   const directo=construir(0,0,15,maximo,{ancho,alto})
   assert.deepEqual(directo.bvh,bvh)
   assert.equal(directo.bvh.buffer.byteLength,esperado*ancho*16)
   assert.ok(new Float32Array(directo.bvh.buffer).subarray(bvh.length).every(v=>v===0))
  }
 }
 baja(4)
 verificar(construir(),[])
 console.log('Rayos · materiales, radio, caras largas, bajas y límites de 45.000 y 75.000 verificados.')
}finally{
 if(previo===undefined)delete globalThis.self
 else globalThis.self=previo
}
