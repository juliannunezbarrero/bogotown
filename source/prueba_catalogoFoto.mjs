// Verificar también el formato de las fichas antiguas al ceder entre predios.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
const {cargar,limpiar}=await preparar()
try{
 const {leerCatalogo,celdasFoto}=await cargar('edificiosFoto')
 // Dos predios grandes consecutivos nunca se deben procesar en el mismo turno.
 const grande={caras:Array(60000).fill(0)},pequeno={caras:Array(20000).fill(0)}
 const sector={edificios:{1:pequeno,2:grande,3:pequeno,4:grande},avisos:[],atlas:false}
 let cortes=0
 assert.deepEqual(await leerCatalogo(JSON.stringify(sector),()=>{cortes++}),sector)
 assert.equal(cortes,3)
 const empaquetado=JSON.stringify(sector).replace('"edificios":','"fachadas":')
 assert.ok(!JSON.parse(empaquetado).edificios)
 assert.deepEqual(await leerCatalogo(empaquetado,()=>{cortes++}),sector)
 assert.equal(cortes,6)
 assert.deepEqual(await leerCatalogo('{"fachadas":{},"avisos":[]}'),{edificios:{},avisos:[]})
 let pausas=0
 // Una muestra repartida por toda la lista; `probar.mjs --todo` los lee todos.
 const ids=[...celdasFoto].filter((_,i)=>process.env.PROBAR_A_FONDO||i%8===0)
 for(const id of ids){
  const texto=gunzipSync(await readFile(new URL('../dist/edificios/'+id+'.bin',import.meta.url))).toString()
  const datos=await leerCatalogo(texto,()=>{pausas++})
  // Son 60 MB comprimidos: comparar el texto es lo mismo y tarda una fracción. El
  // recorrido por valores sólo hace falta para decir en qué se diferencian.
  const leido=JSON.parse(texto)
  if(JSON.stringify(datos)!==JSON.stringify(leido)){assert.deepEqual(datos,leido,id);assert.fail(id+': mismo contenido en otro orden')}
 }
 assert.ok(pausas>0)
 console.log(ids.length,'catálogos idénticos,',pausas,'pausas entre grupos de predios')
}finally{await limpiar()}
