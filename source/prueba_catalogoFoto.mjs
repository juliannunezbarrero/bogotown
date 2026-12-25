// Verificar también el formato de las fichas antiguas al ceder entre predios.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
const {cargar,limpiar}=await preparar()
try{
 const {leerCatalogo,celdasFoto,dibujarFoto}=await cargar('edificiosFoto')
 // Dos predios grandes consecutivos nunca se deben procesar en el mismo turno.
 const grande={caras:Array(60000).fill(0)},pequeno={caras:Array(20000).fill(0)}
 const sector={edificios:{1:pequeno,2:grande,3:pequeno,4:grande},avisos:[],atlas:false}
 let cortes=0
 assert.deepEqual(await leerCatalogo(JSON.stringify(sector),()=>{cortes++}),sector)
 // Compactar un predio grande puede pedir un corte más.
 assert.ok(cortes>=3);const previos=cortes
 const empaquetado=JSON.stringify(sector).replace('"edificios":','"fachadas":')
 assert.ok(!JSON.parse(empaquetado).edificios)
 assert.deepEqual(await leerCatalogo(empaquetado,()=>{cortes++}),sector)
 assert.ok(cortes>=previos+3)
 assert.deepEqual(await leerCatalogo('{"fachadas":{},"avisos":[]}'),{edificios:{},avisos:[]})
 let pausas=0,compactos=0,sueltos=0,dibujados=0
 // Una muestra repartida por toda la lista; `probar.mjs --todo` los lee todos.
 const ids=[...celdasFoto].filter((_,i)=>process.env.PROBAR_A_FONDO||i%8===0)
 for(const id of ids){
  const texto=gunzipSync(await readFile(new URL('../dist/edificios/'+id+'.bin',import.meta.url))).toString()
  const datos=await leerCatalogo(texto,()=>{pausas++})
  // Las caras quedan en columnas de enteros: rehacer las filas y comparar con el archivo. El texto dice lo mismo que el
  // recorrido por valores y tarda una fracción; el recorrido sólo hace falta para decir en qué se diferencian.
  const leido=JSON.parse(texto);leido.edificios??=leido.fachadas;delete leido.fachadas
  for(const [codigo,e] of Object.entries(datos.edificios)){
   if(e.caras){sueltos++;continue}
   assert.ok(e.columnas.every(ArrayBuffer.isView),id+' '+codigo+' en enteros');compactos++
   if(compactos%5===1){
    const original=leido.edificios[codigo],caras=(edificio,n)=>{
     const l=[];for(const _ of dibujarFoto({face:(m,p,c,uv)=>l.push([m,p.map(q=>[...q]),c,uv&&[...uv]])},{datos:{...leido,atlas:false,edificios:{[codigo]:edificio}}},codigo,n)){}
     return JSON.stringify(l)
    }
    for(const n of [0,1,2]){const a=caras({...original},n);assert.ok(a.length>2);assert.ok(a===caras({...e},n),id+' '+codigo+' se dibuja igual, nivel '+n)}
    dibujados++
   }
   const [tipo]=e.columnas;let oblicua=0,normal=0
   e.caras=Array.from(tipo,(k,i)=>{
    const q=[];for(let j=0;j<8;j++)q.push(e.columnas[j][i])
    if(k>=6){for(let j=8;j<15;j++)q.push(e.columnas[j][oblicua]);oblicua++}
    if(k===7){for(let j=15;j<18;j++)q.push(e.columnas[j][normal]);normal++}
    return q
   })
   delete e.columnas
  }
  const ordenar=c=>JSON.stringify(Object.entries(c.edificios).map(([k,{caras,...resto}])=>[k,caras,resto]))+JSON.stringify([c.avisos,c.atlas])
  if(ordenar(datos)!==ordenar(leido)){assert.deepEqual(datos,leido,id);assert.fail(id+': mismo contenido en otro orden')}
 }
 assert.ok(pausas>0)
 assert.ok(compactos>sueltos*50,'casi todos los predios se compactan: '+compactos+' y '+sueltos+' sueltos')
 assert.ok(dibujados>20)
 console.log(ids.length,'catálogos idénticos,',pausas,'pausas entre grupos de predios;',compactos,'predios compactos,',sueltos,'sueltos,',dibujados,'dibujados igual')
}finally{await limpiar()}
