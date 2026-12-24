// node source/prueba_vegetacion.mjs
// CPU del lote de briznas al caminar, sin subida WebGL ni rasterización.
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
import {vegetacion} from '../dist/vegetacion.js'
import {enCauceVirrey} from '../dist/virrey.js'

for(const ligero of [false,true]){
 const {T,mats,scene,construirSector,limpiar}=await preparar(ligero)
 try{
  const v=vegetacion(T,scene,new T.MeshPhongMaterial(),ligero)
  const lote=scene.children.at(-1),matriz=lote.instanceMatrix
  const posicion=new T.Vector3(),color=lote.instanceColor
  const bytes=[matriz,color,lote.geometry.index,...Object.values(lote.geometry.attributes)]
    .reduce((a,b)=>a+b.array.byteLength,0)
  assert.ok(lote.isInstancedMesh&&!lote.castShadow&&lote.receiveShadow)
  assert.ok(bytes<128*1024)
  assert.equal(lote.geometry.index.count,84)
  mats.grass.vegetacion=v
  const ms=[]
  for(const [id,x,y,z] of [['-1_0',-189.2,4.41,-158.41],['1_2',156.77,3.95,447.25],['3_2',707.47,14.1,299.67]]){
   const g=await construirSector(id,2)
   posicion.set(x,y,z)
   v.actualizar(posicion,0)
   assert.equal(lote.count,0,'sector sin publicar')
   scene.add(g)
   v.actualizar(posicion,1)
   const n=lote.count,version=matriz.version
   assert.ok(n>15&&n<matriz.count,id+' '+n)
   const base=matriz.array.slice(0,n*16)
   assert.ok(base.every(Number.isFinite))
   v.actualizar(posicion,12)
   assert.equal(matriz.version,version,'el viento no debe subir matrices')
   const suelo=g.children.find(o=>o.material===mats.grass)
   const ray=new T.Raycaster()
   ray.ray.direction.set(0,-1,0)
   for(let k=0;k<n;k+=13){
    const [a,b,c]=base.subarray(k*16+12,k*16+15)
    assert.ok(!enCauceVirrey(a,c,.27))
    ray.ray.origin.set(a,b+.02,c)
    assert.ok(ray.intersectObject(suelo,false).some(h=>Math.abs(h.distance-.02)<.001),id+' base fuera del césped')
   }
   for(let k=0;k<1600;k++){
    posicion.set(x+2*Math.sin(k*.39),y,z+2*Math.cos(k*.39))
    const inicio=performance.now()
    v.actualizar(posicion,k*.016)
    if(k>99)ms.push(performance.now()-inicio)
   }
   v.actualizar(posicion.set(x,y,z),30)
   assert.deepEqual(matriz.array.slice(0,n*16),base,'las raíces deben quedar ancladas')
   scene.remove(g)
   v.actualizar(posicion,31)
   assert.equal(lote.count,0,'quedó vegetación del sector anterior')
   console.log({ligero,id,matas:n,triangulos:n*28})
  }
  ms.sort((a,b)=>a-b)
  console.log({ligero,bytes,p50:ms[2250],p99:ms[4455],max:ms.at(-1)})
 }finally{await limpiar()}
}
