import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
import {interiorCasa} from '../dist/casaInterior.js'

const {T,mats,scene,limpiar}=await preparar()
try{
 const p={},piso={alojar(r){this.alojado=r},instalar(){this.alojar(null)}}
 let retrato=null,compilaciones=0
 const jugador={reiniciar(){},retratar(f){retrato=f}}
 const renderer={shadowMap:{},compile(g){assert.equal(g.parent,null);compilaciones++}}
 const camera=new T.PerspectiveCamera()
 const casa=interiorCasa({T,mats,piso,p,jugador,scene,camera,renderer,altura:()=>8})
 const [c,otra]=await Promise.all([casa.cargar('niza'),casa.cargar('niza')])
 assert.equal(compilaciones,1)
 assert.equal(c,otra)
 assert.equal(c.g.visible,false)
 assert.ok(c.hojas.length>0)
 for(const m of c.g.children){
  assert.ok(m.geometry.attributes.position.count>0)
  for(const a of Object.values(m.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
 }
 casa.entrar(c)
 const {x,z}=c.g.position
 const choca=(u,v)=>piso.alojado.choca(x+u,z+v,.3)
 assert.equal(piso.alojado.y,34)
 assert.equal(piso.alojado.choca(p.x,p.z,.3),false)
 assert.ok(choca(0,3)&&choca(3.5,1)&&choca(4.6,4.6))
 for(const q of c.plano.usos){
  Object.assign(p,{x:x+q.u,z:z+q.v})
  assert.equal(choca(q.u,q.v),false,q.id)
  assert.equal(casa.cercano().id,q.id)
 }
 casa.retrato(true)
 retrato(camera)
 casa.actualizar(.1)
 assert.ok(c.hojas.every(h=>Math.abs(h.o.rotation.y)>0))
 casa.salir(5,6,0)
 assert.equal(piso.alojado,null)
 assert.equal(retrato,null)
 assert.equal(c.g.visible,false)
 assert.deepEqual([p.x,p.z],[5,6])
 casa.entrar(c)
 assert.ok(c.hojas.every(h=>h.o.rotation.y===0))
 casa.retrato(true)
 piso.instalar()
 casa.actualizar(.1)
 assert.equal(casa.adentro,null)
 assert.equal(retrato,null)
 assert.equal(c.g.visible,false)
 console.log('Interior de Niza, caché, colisiones, usos, clóset, salida y viaje correctos.')
}finally{await limpiar()}
