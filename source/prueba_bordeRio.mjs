// node source/prueba_bordeRio.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {tablerosBorde} from '../dist/bordeVial.js'
import {viaductos,permitePuente,offsetPuente} from '../dist/viaductos.js'
import {altura,cargarRelieve} from '../dist/relieve.js'
import {sectorRural,sectorUrbano} from '../dist/urbana.js'
import {interiorMapa} from '../dist/cobertura.js'

const celdas=JSON.parse(await readFile(new URL('./urbana/datos/borde_celdas.json',import.meta.url)))
assert.equal(celdas.length,176)
for(const [i,j] of celdas)assert.ok(sectorUrbano(i,j)&&sectorRural(i,j))
const original=globalThis.fetch,raf=globalThis.requestAnimationFrame
try{
 globalThis.fetch=async ruta=>new Response(await readFile(new URL('../dist/'+ruta,import.meta.url)))
 globalThis.requestAnimationFrame=setImmediate
 await cargarRelieve()
 const mundo=new T.Scene(),red=viaductos(T,mundo,altura)
 const sonda=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0))
 assert.equal(tablerosBorde.length,4)
 for(const [grupo,nombre,carriles,ancho,,,,eje] of tablerosBorde){
  const [x0,z0]=eje[0]
  await red.preparar(x0,z0)
  mundo.updateMatrixWorld(true)
  const superficies=mundo.children[0].children.filter(o=>o.name===grupo+' · '+nombre)
  assert.ok(superficies.length)
  let error=0,pendiente=0,muestras=0
  for(const puntos of [eje,eje.slice().reverse()])for(let carril=0;carril<carriles;carril++){
   const lateral=((carril+.5)/carriles*2-1)*ancho
   let nivel=0,yPrev
   for(let i=1;i<puntos.length;i++){
    const [a,b]=puntos[i-1],[x,z]=puntos[i]
    const d=Math.hypot(x-a,z-b),u=(x-a)/d,v=(z-b)/d,angulo=Math.atan2(u,-v)
    const n=Math.ceil(d/.35)
    for(let k=0;k<n;k++){
     const s=(k+.5)*d/n,X=a+u*s-v*lateral,Z=b+v*s+u*lateral
     assert.ok(interiorMapa(X,Z,1)&&permitePuente(X,Z,angulo,nivel),[X,Z,nivel].join(','))
     nivel=offsetPuente(X,Z,angulo,nivel)
     const y=altura(X,Z)+nivel+.186
     sonda.ray.origin.set(X,y+10,Z)
     const hit=sonda.intersectObjects(superficies)[0]
     assert.ok(hit,'Sin tablero en '+X+', '+Z)
     error=Math.max(error,Math.abs(hit.point.y-y))
     if(yPrev!==undefined)pendiente=Math.max(pendiente,Math.abs(y-yPrev)*n/d)
     yPrev=y;muestras++
    }
   }
  }
  assert.ok(error<.06,'Diferencia entre ruedas y malla en '+x0)
  assert.ok(pendiente<.10,'Pendiente excesiva en '+x0)
  console.log({x0,z0,muestras,error,pendiente})
 }
}finally{
 globalThis.fetch=original
 if(raf===undefined)delete globalThis.requestAnimationFrame
 else globalThis.requestAnimationFrame=raf
}
