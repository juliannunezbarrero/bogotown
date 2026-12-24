// Desde la raíz, node source/prueba_visibilidad.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {iniciar} from '../dist/chico.js'

// Usar los ficheros comprimidos reales. El simulador solo omite el montaje de GPU.
async function probar(x,z,dx,dz,nivel){
 const base=new URL('../dist/calle/',import.meta.url)
 const gestor=iniciar({
  base,hayCelda:(i,j)=>i===-1&&j===-2,
  peticion:async url=>new Response(await readFile(url)),
  montar:()=>()=>{},obrero:{montar:async()=>[],cerrar(){}}
 })
 assert.equal(gestor.listo(),false)
 gestor.actualizar({x,z,dx,dz})
 assert.equal(gestor.listo(),false)
 for(let i=0;i<200&&!gestor.listo();i++)await new Promise(resolve=>setTimeout(resolve,5))
 assert.ok(gestor.listo())
 assert.deepEqual(gestor.estadisticas().visibles,[['balcony93',nivel]])
 gestor.cerrar()
}
await probar(5.45,-140.25,-1,0,2)
await probar(1.21,-78.33,0,-1,1)
await probar(96,-214,1,0,0)
console.log('Arranque de los tres niveles comprobado.')
