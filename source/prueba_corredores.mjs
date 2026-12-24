// node source/compilar_corredores.mjs --check && node source/prueba_corredores.mjs
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {fachadas,perfiles,calles} from '../dist/corredoresDatos.js'
import {ambiente,perfilCorredor} from '../dist/corredores.js'
import {idEstacion} from '../dist/estacion69.js'

const raiz=new URL('../dist/ciudad/',import.meta.url)
const sectores=new Set(),pendientes=new Set(fachadas.map(([id])=>id))
assert.equal(pendientes.size,fachadas.length,'Cada predio recibe un solo acabado')
assert.equal(ambiente('Calle sin perfil',0,0),undefined)
for(const [vias,eje,min,max] of calles){
 const d=(min+max)/2
 for(const nombre of vias)assert.ok(ambiente(nombre,eje==='x'?d:0,eje==='z'?d:0),nombre)
}
for(const [id,frente,k] of fachadas){
 const ficha=perfilCorredor(id)
 assert.ok(ficha.detalle&&ficha.modulo>0&&ficha.tipo===perfiles[k].tipo)
 assert.equal(ficha.frente,frente)
}
pendientes.add(idEstacion)
for(const nombre of readdirSync(raiz).sort()){
 if(!/^-?\d+_-?\d+\.bin$/.test(nombre))continue
 const datos=JSON.parse(gunzipSync(readFileSync(new URL(nombre,raiz))))
 for(const [id,,,anillo,frentes] of datos[1]){
  if(!pendientes.delete(id))continue
  sectores.add(nombre.slice(0,-4))
  if(id===idEstacion)continue
  const {frente}=perfilCorredor(id)
  assert.ok(frente>=0&&frente<anillo.length&&frentes.includes(frente),'Frente inválido '+id)
 }
}
assert.equal(pendientes.size,0)
const {construirSector,limpiar}=await preparar()
try{
 let vertices=0
 for(const id of sectores){
  const g=await construirSector(id,2)
  assert.ok(g.children.length,id)
  for(const o of g.children){
   const m=o.geometry
   assert.ok(o.material?.isMaterial&&Number.isFinite(m.boundingSphere?.radius),id)
   for(const a of Object.values(m.attributes)){
    const datos=a.array
    for(let i=0;i<datos.length;i++)if(!Number.isFinite(datos[i]))assert.fail('Dato de malla inválido en '+id)
   }
   vertices+=m.attributes.position.count
   m.dispose()
  }
 }
 console.log({tramos:calles.length,fachadas:fachadas.length,sectores:sectores.size,vertices})
}finally{await limpiar()}
