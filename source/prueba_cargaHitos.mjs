// node source/prueba_cargaHitos.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'

const {cargar,limpiar}=await preparar()
try{
 const {abrir}=await cargar('ciudad')
 const {edificios}=await cargar('edificios')
 for(const [sector,ids] of [
  ['-4_-1',[748633953]],['-4_-4',[2051580105]],['-5_-6',[1378524146]],['-5_-7',[15835465]],
  ['-6_-10',[994648653,1978850512,1824078781,699055957]],
  ['1_4',[1546875844,589442402]],['2_4',[811960218,1594732976]],
  ['0_4',[-851529,212828041,1456615825,1953921418]],
  ['0_1',[494734870]],['0_-1',[525528717]]
 ]){
  const d=abrir(JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/'+sector+'.bin',import.meta.url)))),sector)
  for(const id of ids){
   const lote=d[1].find(a=>a[0]===id)
   assert(lote,String(id))
   for(const nivel of [1,2]){
    const caras=[],directas=[]
    const pasos=edificios({face(...a){caras.push(a)}},[lote],nivel,[],d,null,true)
    let maximo=0,n=0,fin=false
    while(!fin){
     const antes=caras.length
     fin=pasos.next().done
     maximo=Math.max(maximo,caras.length-antes)
     n++
    }
    edificios({face(...a){directas.push(a)}},[lote],nivel,[],d)
    assert.deepEqual(caras,directas)
    assert(n>1&&maximo<=640,id+' '+maximo)
    if(nivel===2)console.log({id,caras:caras.length,pasos:n,maximo})
   }
  }
 }
}finally{await limpiar()}
