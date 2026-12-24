// Las nubes se vuelven a iluminar al cambiar la hora, sin recalcular el ruido fijo.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {prepararCielo,relojSolar} from '../dist/cielo.js'
for(const ligero of [false,true]){
 const eventos={},puertaProgramas={activa:true},ruido=new T.Texture(),reloj=relojSolar(T)
 let destino=null,ruidos=0,mapas=0,completos=0
 const renderer={
  puertaProgramas,domElement:{addEventListener:(k,f)=>{eventos[k]=f}},extensions:{has:()=>true},
  coordinateSystem:T.WebGLCoordinateSystem,xr:{enabled:false},autoClear:true,
  getRenderTarget:()=>destino,getActiveCubeFace:()=>0,getActiveMipmapLevel:()=>0,
  setRenderTarget(rt){destino=rt},
  render(){
   assert.equal(puertaProgramas.activa,false)
   const nombre=destino.texture.name
   if(nombre==='Relieve de nubes'||nombre==='Masa de nubes')ruidos++
   if(nombre.startsWith('Nubes ')){mapas++;if(!destino.scissorTest)completos++}
  }
 }
 const cielo=prepararCielo(T,renderer,new T.Texture(),ligero,ruido)
 for(const hora of [8,12,16,17]){
  const tarde=reloj.fijar(hora)
  cielo.cambiar(reloj.rumbo,tarde)
  assert.equal(destino,null)
  assert.ok(puertaProgramas.activa)
  assert.equal(ruidos,65)
 }
 assert.equal(mapas,8)
 eventos.webglcontextlost()
 eventos.webglcontextrestored()
 assert.equal(ruidos,130)
 assert.equal(mapas,10)
 ruido.needsUpdate=true
 cielo.cambiar(reloj.rumbo,1)
 assert.equal(ruidos,195)
 assert.equal(mapas,12)
 const camara=new T.PerspectiveCamera(),inicial=completos
 function avanzar(i,x){
  camara.position.set(x,2,300)
  camara.updateMatrixWorld()
  cielo.nubes.cielo.onBeforeRender(renderer,null,camara)
  cielo.nubes.avanzar(i*1000/30)
 }
 // Dos kilómetros a 100 km/h y 30 fps, luego un viaje instantáneo.
 for(let i=0;i<=2160;i++)avanzar(i,i*100/3.6/30)
 assert.equal(completos,inicial,'El cielo se rehizo en plena marcha')
 assert.ok(mapas>1000)
 avanzar(2161,5000)
 assert.equal(completos,inicial+2,'El viaje necesita dos mapas nuevos')
}
console.log('Cielo de 8 a 17 h, reutilización del volumen y recuperación de contexto verificadas.')
