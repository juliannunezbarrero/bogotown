// Verificar en Node la geometría que ven el cubo y las cámaras virtuales.
import {strict as assert} from 'node:assert'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {entorno} from '../dist/entorno.js'
import {montarThree,descomprimir} from '../dist/chico.js'
import {construir} from '../dist/geometria.js'
import {planos} from '../dist/planos.js'
const [f,m,c]=await Promise.all(['-1_-2','balcony93-m','balcony93-c'].map(async nombre=>
 descomprimir(await readFile(new URL('../dist/calle/'+nombre+'.bin',import.meta.url)))))
const scene=new T.Scene(),copia=new T.Scene(),cam=new T.PerspectiveCamera(71,1.7,.085,17000)
const mats=Object.fromEntries(['oak','ash','brick','road','paving'].map(k=>[k,new T.MeshBasicMaterial()]))
montarThree(T,scene,null)(f[0],2,construir(f[0],m,c))
const grupo=scene.children[0]
grupo.children[1].material.userData.espejo=true
// Dos lotes al borde de una celda, con índices compartidos y transformaciones distintas.
for(const x of [18,18.03]){
 const g=new T.PlaneGeometry(3,4,6,8)
 g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(.77),3))
 const o=new T.Mesh(g,mats.paving)
 o.position.set(x,2,-147)
 grupo.add(o)
}
scene.updateMatrixWorld()
const reflejar=entorno(T,scene,copia,cam,mats,planos(T,cam),false)
cam.position.set(-5.5,1.7,-145.125)
reflejar(0)
const total=copia.children.length
assert.ok(total>2)
let previos=0,actuales=0,n=0
const coords=[]
for(const {geometry:g} of copia.children){
 const v=g.attributes.position.data,i=g.index.array
 assert.equal(v.stride,11)
 assert.ok(v.array.every(Number.isFinite)&&i.every(k=>k<v.count))
 actuales+=v.array.byteLength+i.byteLength
 previos+=i.length*v.stride*4
 n+=i.length/3
 if(process.argv.includes('--volcar'))for(const k of i)coords.push(...v.array.subarray(k*11,k*11+11))
}
if(process.argv.includes('--volcar'))process.stdout.write(Buffer.from(new Float32Array(coords).buffer))
else console.log('Reflejos en el acceso ·',n,'triángulos,',actuales,'bytes en vez de',previos)
assert.ok(actuales<previos*.83)
reflejar(1)
assert.equal(copia.children.length,total)
cam.position.z=500
reflejar(0)
assert.equal(copia.children.length,0)
cam.position.z=-145
reflejar(0)
assert.equal(copia.children.length,total)
scene.remove(grupo)
assert.equal(copia.children.length,0)
reflejar.dispose()
scene.add(grupo)
assert.equal(copia.children.length,0)

// Una segunda pasada ejercita la selección espacial y las bajas en multi-draw.
const nubes=new T.Scene()
const plaza=new T.Group()
const baldosa=new T.PlaneGeometry(12,12,5,5)
baldosa.rotateX(-Math.PI/2)
baldosa.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(baldosa.attributes.position.count*3).fill(.71),3))
for(let j=-4;j<=4;j++)for(let k=-7;k<=7;k++){
 const o=new T.Mesh(baldosa,mats.paving)
 o.position.set(18*k,0,18*j-145);plaza.add(o)
}
nubes.add(plaza);nubes.updateMatrixWorld()
const lotes=entorno(T,nubes,copia,cam,mats,planos(T,cam),false,true)
lotes(0)
assert.equal(copia.children.length,1)
const lote=copia.children[0]
assert.ok(lote.isBatchedMesh)
assert.equal(lote.geometry.index.count,plaza.children.length*baldosa.index.count)
assert.ok(lote.geometry.attributes.position.array.every(Number.isFinite))
assert.equal(lote.getVisibleAt(0),false)
const visibles=()=>plaza.children.map((o,i)=>lote.getVisibleAt(i))
const primera=visibles()
cam.position.x+=68
lotes(0)
assert.notDeepEqual(visibles(),primera)
cam.position.x-=68
lotes(0)
assert.deepEqual(visibles(),primera)
// La copia no guarda sus arreglos después de subir. Al recuperar los gráficos se rehace idéntica desde la escena.
{
 const atributos=m=>[m.geometry.index,...Object.values(m.geometry.attributes)],datos=m=>atributos(m).map(a=>[...a.array])
 const antes=datos(lote)
 for(const a of atributos(lote)){a.onUploadCallback();assert.equal(a.array.length,0,'se suelta al subir')}
 lotes(0);assert.equal(copia.children[0],lote)
 lotes.restaurar()
 assert.equal(copia.children.length,0)
 lotes(0)
 assert.equal(copia.children.length,1);assert.notEqual(copia.children[0],lote)
 assert.deepEqual(datos(copia.children[0]),antes)
 assert.deepEqual(plaza.children.map((o,i)=>copia.children[0].getVisibleAt(i)),primera)
}
nubes.remove(plaza)
assert.equal(copia.children.length,0)
lotes.dispose()

// Una celda que ya estaba cargada a distancia cruza el límite al caminar.
// Reloj controlado para obligar a que la primera pasada quede incompleta.
{
 const reloj=globalThis.performance
 let t=0
 try{
  globalThis.performance={now:()=>t+=1}
  const calle=new T.Scene(),reflejo=new T.Scene()
  calle.add(grupo)
  calle.updateMatrixWorld()
  const caja=new T.Box3().setFromObject(grupo)
  const ver=entorno(T,calle,reflejo,cam,mats,planos(T,cam),false)
  caja.getCenter(cam.position)
  cam.position.z=caja.max.z+101
  ver(0)
  assert.equal(reflejo.children.length,0)
  cam.position.z-=6
  ver(0)
  assert.equal(reflejo.children.length,0)
  calle.remove(grupo)
  for(let j=0;j<25;j++)ver(0)
  assert.equal(reflejo.children.length,0)
  calle.add(grupo)
  for(let j=0;j<120&&!reflejo.children.length;j++)ver(0)
  assert.equal(reflejo.children.length,total)
  ver.dispose()
  assert.equal(reflejo.children.length,0)
 }finally{globalThis.performance=reloj}
}

// Un cruce continuo no debe consumir el resto de una malla grande en
// el primer cuadro dentro del radio. Un salto de mapa sí la exige entera.
{
 const reloj=globalThis.performance
 let t=0
 try{
  globalThis.performance={now:()=>t+=2}
  const calle=new T.Scene(),reflejo=new T.Scene()
  for(const o of plaza.children)calle.add(o.clone())
  calle.updateMatrixWorld()
  const ver=entorno(T,calle,reflejo,cam,mats,planos(T,cam),false,true)
  // Alejarse en el margen exterior no consume ni un paso del generador.
  cam.position.set(390,2,-145);ver(0)
  const inicio=t
  for(let j=0;j<12;j++){cam.position.x+=.3;ver(0)}
  const coste=t-inicio
  for(let j=0;j<12;j++){cam.position.x-=.3;ver(0)}
  assert.ok(t-inicio-coste>coste)
  cam.position.set(277,2,-145);ver(0)
  cam.position.x=275;ver(0)
  assert.equal(reflejo.children.length,0)
  for(let i=0;i<300&&!reflejo.children.length;i++)ver(0)
  assert.ok(reflejo.children.length)
  const indices=reflejo.children.map(o=>o.geometry.index.count)
  cam.position.x=550;ver(0)
  assert.equal(reflejo.children.length,0)
  cam.position.x=0;ver(0)
  assert.deepEqual(reflejo.children.map(o=>o.geometry.index.count),indices)
  ver.dispose()
  assert.equal(reflejo.children.length,0)
 }finally{globalThis.performance=reloj}
}
