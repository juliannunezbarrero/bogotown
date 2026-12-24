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
scene.updateMatrixWorld()
const renderer={coordinateSystem:T.WebGLCoordinateSystem}
const cubo=new T.CubeCamera(.16,17000,new T.WebGLCubeRenderTarget(128))
cubo.coordinateSystem=renderer.coordinateSystem
cubo.updateCoordinateSystem()
const vista=new T.Frustum(),vp=new T.Matrix4(),p=new T.Vector3()
const fachada=new T.PerspectiveCamera(83,.46,.085,17000)
for(const [ligero,multiple] of [[true,false],[true,true],[false,true]]){
 const previo=copia.onBeforeRender,frente=new T.Vector3(0,0,1)
 const reflejar=entorno(T,scene,copia,cam,mats,planos(T,cam),ligero,multiple)
 let antes=0,despues=0,vistas=0
 for(let i=0;i<13;i++){
  cam.position.set(-5.5+i%3+(multiple&&i===6?95:0),1.7,-151+i)
  cubo.position.copy(cam.position)
  cubo.updateMatrixWorld()
  fachada.position.copy(cam.position)
  fachada.lookAt(-11,3,-145);fachada.updateMatrixWorld()
  reflejar(i%2)
  for(const lente of [...cubo.children,fachada]){
   vistas++
   const vidrio=lente===fachada,radio=vidrio?(ligero?100:135):(ligero?58:86)
   reflejar.excluirVidrio(vidrio?frente:null,145,radio)
   copia.onBeforeRender(renderer,copia,lente)
   vista.setFromProjectionMatrix(vp.multiplyMatrices(lente.projectionMatrix,lente.matrixWorldInverse))
   for(const o of copia.children){
    let dibujar=o.visible
    if(o.isBatchedMesh){
     assert.equal(o.colorTexture,o._colorsTexture)
     let alguna=false
     for(const {id,center,radius} of o.userData.celdas){
      const dentro=cam.position.distanceToSquared(center)<(radio+radius)**2
      assert.equal(o.getVisibleAt(id),dentro)
      if(dentro)alguna=true
     }
     // Incluir también los lotes descartados al comparar con Three.
     dibujar=alguna&&o.layers.test(lente.layers)
     assert.equal(o.visible,o._multiDrawCount>0)
     if(o.visible)assert.ok(dibujar)
    }
    if(!dibujar||!vista.intersectsObject(o))continue
    const g=o.geometry,idx=g.index.array,pos=g.attributes.position
    const base=new Uint8Array(idx.length),actual=new Uint8Array(idx.length)
    // Visibilidad de Three sin el descarte por tramos.
    if(o.isBatchedMesh){
     const tramos=[]
     for(let n=0;n<o._multiDrawCount;n++)tramos.push([o._multiDrawStarts[n],o._multiDrawCounts[n]])
     T.BatchedMesh.prototype.onBeforeRender.call(o,renderer,copia,lente,g,o.material)
     for(let n=0;n<o._multiDrawCount;n++){
      const k=o._multiDrawStarts[n]/idx.BYTES_PER_ELEMENT
      base.fill(1,k,k+o._multiDrawCounts[n])
     }
     o._multiDrawCount=tramos.length
     tramos.forEach(([k,l],i)=>{o._multiDrawStarts[i]=k;o._multiDrawCounts[i]=l})
    }else base.fill(1)
    o.onBeforeRender(renderer,copia,lente,g,o.material)
    let fin=0
    const marcar=(k,l)=>{
     assert.ok(k>=fin&&k%3===0&&l%3===0&&k+l<=idx.length)
     fin=k+l
     actual.fill(1,k,fin)
    }
    if(o.isBatchedMesh){
     for(let n=0;n<o._multiDrawCount;n++)marcar(o._multiDrawStarts[n]/idx.BYTES_PER_ELEMENT,o._multiDrawCounts[n])
    }else marcar(g.drawRange.start,g.drawRange.count)
    for(let k=0;k<idx.length;k+=3){
     antes+=base[k];despues+=actual[k]
     if(base[k]===actual[k])continue
     // Cada triángulo omitido debe estar completamente detrás de
     // un plano de recorte de ESTA cámara, incluidos los bordes.
     assert.equal(base[k],1)
     assert.ok(vista.planes.some(plane=>{
      for(let j=0;j<3;j++)if(plane.distanceToPoint(p.fromBufferAttribute(pos,idx[k+j]))>=0)return false
      return true
     }))
    }
   }
  }
 }
 assert.ok(despues>0&&despues<antes*.9)
 console.log({ligero,multiple,vistas,antes,despues,ahorro:Math.round(1000*(1-despues/antes))/10+'%'})
 reflejar.dispose()
 assert.equal(copia.onBeforeRender,previo)
}
