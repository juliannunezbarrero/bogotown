// Recorrer las carreras 16 y 17 con el tráfico del juego y los modelos en caché.
// Se cuentan triángulos y piezas de los vehículos en el campo de visión.
// No se miden tiempos de GPU, red ni composición de las placas en el DOM.
import assert from 'node:assert/strict'
import {prueba} from './escena_autos.mjs'
import * as T from '../dist/three.module.min.js'
import {prepararAutos,prepararModeloAuto} from '../dist/autosReales.js'
import {altura} from '../dist/relieve.js'
await prepararAutos()
for(const mobile of [false,true]){
 const camara=new T.PerspectiveCamera(71,1.6,.085,17000)
 const {cars,traffic,moveTraffic,mostrarAutos,scene}=prueba(mobile,camara)
 const autos=[...cars,...traffic],dt=1/60
 await Promise.all([...new Set(autos.map(q=>q.real))].map(prepararModeloAuto))
 const vista=new T.Frustum(),vp=new T.Matrix4(),volumen=new T.Sphere(),p={x:0,z:0}
 const datos=[],transiciones=[]
 const tris=m=>m.geometry.index.count/3
 for(const [x,sentido] of [[0,1],[-89,-1]]){
  p.x=x
  camara.rotation.y=sentido===1?0:Math.PI
  for(let i=-90;i<720;i++){
   p.z=-115+sentido*(108-Math.max(0,i)*.3)
   camara.position.set(x,altura(x,p.z)+1.75,p.z)
   moveTraffic(dt,p)
   const t=performance.now(),montajes=mostrarAutos(p,dt)
   scene.updateMatrixWorld()
   const ms=performance.now()-t
   assert.ok(montajes<=1)
   if(i<0)continue
   vista.setFromProjectionMatrix(vp.multiplyMatrices(camara.projectionMatrix,camara.matrixWorldInverse))
   let triangulos=0,detallados=0,piezas=0
   for(const q of autos){
    volumen.center.copy(q.obj.position);volumen.radius=q.bus?7.6:6
    const visible=q.obj.visible&&vista.intersectsSphere(volumen)
    if(visible){
     if(q.cerca){
      assert.ok(!q.visibleLote&&!q.lejos.some(m=>m.visible))
      detallados++
      for(const m of q.detalles)if(m.visible){triangulos+=tris(m);piezas++}
      if(!q.anterior&&i>0)transiciones.push(Math.hypot(q.x-p.x,q.z-p.z))
     }else if(q.visibleLote||q.lejos[0].visible)for(const m of q.lejos){triangulos+=tris(m);if(m.visible)piezas++}
    }
    q.anterior=q.cerca||!visible
   }
   datos.push({triangulos,detallados,piezas,ms})
  }
 }
 assert.ok(transiciones.length>0)
 const media=k=>+(datos.reduce((s,d)=>s+d[k],0)/datos.length).toFixed(3)
 const p95=k=>datos.map(d=>d[k]).sort((a,b)=>a-b)[Math.floor(datos.length*.95)]
 console.log({mobile,cuadros:datos.length,cambios:transiciones.length,menorDistancia:Math.min(...transiciones),
  detallados:media('detallados'),piezasIndividuales:media('piezas'),tris:media('triangulos'),trisP95:p95('triangulos'),msP95:p95('ms')})
}
