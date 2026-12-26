// node source/prueba_relevoFoto.mjs
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {setImmediate as ceder} from 'node:timers/promises'
import {preparar} from './prueba_carga.mjs'

if(!globalThis.gc){
 execFileSync(process.execPath,['--expose-gc',process.argv[1]],{stdio:'inherit'})
}else{
 const {cargar,construirSector,mats,limpiar}=await preparar(false)
 try{
  const fotos=await cargar('edificiosFoto'),id='-5_-5',clave='letreros_'+id
  const {addMat}=await cargar('render')
  addMat('concretoFoto','concrete_wall_004');addMat('ladrilloFoto','red_bricks_04')
  const leer=globalThis.fetch
  globalThis.fetch=url=>leer(url.split('?')[0])
  globalThis.Image=class{async decode(){}}
  assert.ok(await fotos.prepararFotos(id))
  const construir=n=>construirSector(id,n,null,null,null,fotos)
  async function relevar(){
   const anterior=await construir(2),actual=await construir(1)
   const estado=mats[clave].userData
   assert.equal(estado.usuariosFoto,2)
   anterior.userData.liberarLetrerosFoto()
   assert.equal(anterior.userData.liberarLetrerosFoto,undefined)
   assert.equal(estado.usuariosFoto,1)
   return {anterior:new WeakRef(anterior),actual}
  }
  const {anterior,actual}=await relevar()
  // Dejar terminar la decodificación y el turno que creó la referencia débil.
  for(let i=0;i<3;i++){await ceder();globalThis.gc()}
  assert.ok(!anterior.deref(),'El material compartido retuvo la cuadra anterior')
  mats[clave].userData.repintarFoto()
  await ceder()
  assert.ok(mats[clave].map.image)
  actual.userData.liberarLetrerosFoto()
  assert.equal(mats[clave],undefined)
 }finally{await limpiar()}
}
