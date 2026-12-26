// node source/prueba_plegar.mjs
// Normal y color de las cuadras se guardan plegados en JavaScript: al desplegar salen los mismos bits, y la copia de los
// espejos es idéntica a la que se lee del arreglo entero.
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
import {entorno} from '../dist/entorno.js'
import {planos} from '../dist/planos.js'
import {plegar,desplegar,desplegarAlPedir} from '../dist/soltar.js'
const {T,scene,mats,cargar,limpiar}=await preparar(false)
const {sectores}=await cargar('ciudad'),{Batch}=await cargar('render')
const raf=globalThis.requestAnimationFrame
globalThis.requestAnimationFrame=cb=>setTimeout(cb,1)
// Casos de borde: tramos de más de 255, valores todos distintos, y formatos.
for(const [Tipo,w,k] of [[Int8Array,4,1],[Int16Array,4,3],[Float32Array,3,2]]){
 const f=new T.BufferAttribute(new Tipo(9000*w).map((_,i)=>Math.floor(i/w/777)%2?k:-k),w),antes=f.array.slice()
 assert.ok(plegar(f));assert.deepEqual(desplegar(f),antes)
 f.array=new Tipo(0);desplegarAlPedir(f);assert.deepEqual(f.array,antes);assert.equal(f.array,f.array,'no se despliega dos veces seguidas')
 f.array=antes;assert.equal(f.plegado,null);assert.equal(f.array,antes)
}
assert.equal(plegar(new T.BufferAttribute(new Uint16Array(40000).map((_,i)=>i),4)),false,'si no se repite, se queda como está')
const cam=new T.PerspectiveCamera(71,1.6,.085,17000)
const datos=m=>[m.geometry.index,...Object.values(m.geometry.attributes)].map(a=>[...(a.data??a).array])
function espejo(g){
 const calle=new T.Scene(),copia=new T.Scene();calle.userData={reloj:scene.userData.reloj}
 const ver=entorno(T,calle,copia,cam,mats,planos(T,cam),false,true)
 calle.add(g);g.updateMatrixWorld(true);new T.Box3().setFromObject(g).getCenter(cam.position)
 ver(0);const r=copia.children.map(datos);ver.dispose();calle.remove(g);return r
}
try{
 const ciudad=sectores(null,null,()=>{});ciudad.alcanceInicial=200
 await ciudad.centrar(1103,20)
 const {g}=[...ciudad.activos.values()].find(q=>q.n===2),entera=espejo(g)
 let marcadas=0,crudo=0,plegados=0
 for(const o of g.children)for(const k of ['normal','color']){
  const a=o.geometry.attributes[k],f=a?.data??a
  if(!f?.sePliega)continue
  assert.equal(Batch.grupoDe.get(o),g);marcadas++
  const antes=f.array,bytes=antes.byteLength;crudo+=bytes
  if(plegar(f)){assert.deepEqual(new Uint8Array(desplegar(f).buffer),new Uint8Array(antes.buffer,antes.byteOffset,bytes));f.array=new antes.constructor(0);plegados+=f.plegado.valores.byteLength+f.plegado.veces.byteLength}
  else plegados+=bytes
 }
 assert.ok(marcadas>20);assert.ok(plegados<crudo*.5,'normal y color ocupan menos de la mitad: '+plegados/crudo)
 assert.ok(entera.length);assert.deepEqual(espejo(g),entera)
 console.log('Plegado sin pérdida:',marcadas,'arreglos,',Math.round(100*plegados/crudo)+' % de su tamaño; la copia de los espejos no cambia.')
}finally{
 if(raf)globalThis.requestAnimationFrame=raf;else delete globalThis.requestAnimationFrame
 await limpiar()
}
