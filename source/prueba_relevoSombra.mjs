// node source/prueba_relevoSombra.mjs
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {setImmediate as ceder} from 'node:timers/promises'
import * as T from '../dist/three.module.min.js'
import {puertaProgramas} from '../dist/prepararProgramas.js'

if(!globalThis.gc){
 execFileSync(process.execPath,['--expose-gc',process.argv[1]],{stdio:'inherit'})
}else{
 // Como en sombraLejana, la misma malla recibe geometrías de distintas
 // cuadras y vuelve a quedar vacía al publicar el mapa.
 const cam=new T.OrthographicCamera(),escena=new T.Group(),copia=new T.Mesh()
 const vacia=copia.geometry
 escena.add(copia)
 let consultas=0
 const programa={id:1,getUniforms(){},getAttributes(){consultas++;return {position:{}}}}
 const visor={extensions:{has:()=>true},info:{programs:[programa]},
  getRenderTarget:()=>null,renderBufferDirect(){programa.getUniforms()}}
 puertaProgramas(visor,cam,4000,true)
 function tanda(){
  const g=copia.geometry=new T.BoxGeometry()
  for(let i=0;i<2;i++)visor.renderBufferDirect(cam,escena,g,copia.material,copia)
  copia.geometry=vacia
  g.dispose()
  return new WeakRef(g)
 }
 const viejas=[tanda(),tanda(),tanda(),tanda()]
 assert.equal(consultas,viejas.length,'Se debe consultar cada geometría una sola vez')
 for(let i=0;i<3;i++){await ceder();globalThis.gc()}
 assert.equal(viejas.filter(r=>r.deref()).length,0,'La copia retuvo geometrías retiradas')
 assert.equal(copia.geometry,vacia)
}
