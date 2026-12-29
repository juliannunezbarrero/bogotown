// node source/prueba_primeraPersona.mjs
// El cuerpo propio en primera persona: la cámara no dibuja la cabeza (ni los brazos con un arma), el resto de las
// vistas lo dibujan entero, las manos entran en la imagen al caminar y correr, nada queda pegado a la cámara y
// hacia atrás el paso va al revés.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {protagonista} from '../dist/protagonista.js'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:128,height:128})
const leer=globalThis.fetch
globalThis.fetch=async u=>u.protocol==='file:'?new Response(await readFile(u)):leer(u)
for(const persona of ['hombre20','obrero01','hombre12',0]){
 const scene=new T.Scene(),yo=protagonista(T,scene,{persona});await yo.listo
 const camera=new T.PerspectiveCamera(71,16/9,.085,100);camera.position.y=yo.medidas.ojos;camera.updateMatrixWorld()
 const mallas=[];scene.traverse(o=>{if(o.isSkinnedMesh)mallas.push(o)})
 const mover=q=>{const f=yo.actualizar(1/60,{x:0,y:0,z:0,a:0,propio:1,alzar:1,...q});scene.updateMatrixWorld(true);return f}
 // Triángulos que ve la cámara; al terminar, la geometría compartida queda entera para sombras y espejos.
 const dibuja=q=>{mover(q);return mallas.reduce((n,m)=>{
  const g=m.geometry,total=g.index.count;m.onBeforeRender(0,0,0,g);n+=Math.min(total,g.drawRange.count)
  m.onAfterRender(0,0,0,g);assert.equal(g.drawRange.count,Infinity);return n},0)}
 const entero=mallas.reduce((n,m)=>n+m.geometry.index.count,0),sinCabeza=dibuja({}),sinBrazos=dibuja({propio:2,arma:1})
 assert.ok(sinBrazos<sinCabeza&&sinCabeza<entero,`${persona}: ${sinBrazos}, ${sinCabeza} de ${entero}`)
 assert.equal(dibuja({propio:0}),entero)
 const v=new T.Vector3()
 for(const velocidad of [1.7,5.25]){
  let asoma=0,alta=-9,cerca=9
  for(let i=0;i<180;i++){
   mover({velocidad});if(i<80)continue
   v.set(0,-.06,0);scene.getObjectByName('Hand_R').localToWorld(v)
   if(v.z<-.1){v.project(camera);if(v.y>-1&&Math.abs(v.x)<1)asoma++;alta=Math.max(alta,v.y)}
   if(i%10===0)for(const m of mallas){
    const [n]=m.geometry.userData.corte.slice(1),ix=m.geometry.index.array;m.skeleton.update()
    for(let k=0;k<n;k+=7){m.getVertexPosition(ix[k],v).applyMatrix4(m.matrixWorld);if(v.z<-.05)cerca=Math.min(cerca,v.distanceTo(camera.position))}
   }
  }
  assert.ok(asoma>5&&alta<-.3,`${persona} a ${velocidad}: la mano asoma ${asoma} de 100 cuadros y llega a ${alta.toFixed(2)}`)
  assert.ok(cerca>.15,`${persona} a ${velocidad}: algo queda a ${cerca.toFixed(2)} m de los ojos`)
 }
 const avance=(a,b)=>((b-a+1.5)%1)-.5
 assert.ok(avance(mover({velocidad:1.4}),mover({velocidad:1.4}))>0)
 assert.ok(avance(mover({velocidad:1.4,sentido:-1}),mover({velocidad:1.4,sentido:-1}))<0)
}
console.log('Primera persona: bien')
