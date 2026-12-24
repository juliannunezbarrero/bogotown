// Todo muro sale con su propio material, aunque la cuadra sea la primera que arma el juego.
//   node source/prueba_muros.mjs
// El material que pinta las ventanas (`urbano`) nacía con el primer edificio genérico. En un barrio donde todas las
// casas tienen modelo propio no hay genéricos, y los muros quedaban con el blanco de fábrica de Three.
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
// Láminas de las casas como en el navegador: sin ellas las casas no reclaman sus predios.
const nada=new Proxy(function(){},{get:(_,k)=>k===Symbol.toPrimitive?()=>0:nada,apply:()=>nada,set:()=>true})
globalThis.createImageBitmap=async()=>({width:8,height:8,close(){}})
globalThis.OffscreenCanvas=class{constructor(w,h){this.width=w;this.height=h}getContext(){return nada}}
const {T,mats,construirSector,limpiar}=await preparar(false)
try{
 assert.ok(!mats.urbano,'La prueba debe empezar sin el material')
 const cuadras=(process.argv[2]??'-27_44,3_13').split(',')
 let mallas=0
 for(const id of cuadras){
  const propio=mats.urbano;delete mats.urbano
  const g=await construirSector(id,2),blancas=[]
  g.traverse(o=>{if(!o.isMesh)return;mallas++;if(o.material.type==='MeshBasicMaterial'&&!Object.values(mats).includes(o.material))blancas.push(o.geometry.attributes.position.count)})
  if(process.argv[2])console.log(id,blancas.length?'BLANCAS '+blancas:'bien')
  else assert.equal(blancas.length,0,id+': mallas sin material, vértices '+blancas)
  if(propio&&!mats.urbano)mats.urbano=propio
 }
 console.log('Muros con su material:',mallas,'mallas')
}finally{await limpiar()}
process.exit()
