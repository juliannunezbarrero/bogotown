// node source/prueba_lluvia.mjs. El aguacero: luz encapotada, piso mojado que vuelve a secarse y gotas sin objetos por cuadro.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {luzDelDia,clima} from '../dist/luzDelDia.js'
import {lluvia,vuelta} from '../dist/lluvia.js'
import {sombrillas,llevaSombrilla} from '../dist/sombrillas.js'
assert.equal(clima.lluvia,0,'Sin pedirlo, no llueve')
for(const [tarde,alto] of [[0,1],[1,.2],[1,-.5]]){
 clima.lluvia=0;const seco=luzDelDia(tarde,alto)
 clima.lluvia=1;const gris=luzDelDia(tarde,alto)
 assert.ok(gris.sol<seco.sol*.1&&gris.cielo>seco.cielo&&gris.densidad>seco.densidad*2)
 assert.equal(gris.claridad,seco.claridad)
 clima.lluvia=0;assert.deepEqual(luzDelDia(tarde,alto),seco,'Al escampar vuelve la misma luz')
}
assert.ok(vuelta(-3,10)===7&&vuelta(23,10)===3)
const scene=new T.Scene(),piso=new T.MeshStandardMaterial({color:'#889977',roughness:.9}),antes=piso.color.clone()
const l=lluvia({T,scene,contexto:()=>null,pisos:[piso,undefined],movil:false})
l.actualizar(1,false,false,1);assert.equal(scene.children.length,0,'Sin lluvia no se crea nada')
l.poner(true);l.poner(true)
assert.equal(scene.children.length,1)
const m=scene.children[0],u=m.material.uniforms
assert.ok(m.visible&&!m.material.depthWrite&&piso.color.r<antes.r&&piso.roughness<.5)
const v=u.avance.value
for(const s of [0,.5,3600,90000]){
 l.actualizar(s,false,false,1)
 assert.ok(u.avance.value===v&&[v.x,v.y,v.z].every(n=>n>=0&&n<22),'El avance queda dentro de la caja a cualquier hora')
}
l.actualizar(2,true,false,1);assert.ok(u.cerca.value>3,'Dentro del carro no caen gotas')
l.actualizar(2,false,true,1);assert.ok(!m.visible,'Bajo techo no llueve')
l.actualizar(2,false,false,1);assert.ok(m.visible)
l.poner(false)
assert.ok(!m.visible&&piso.color.equals(antes)&&piso.roughness===.9)
l.poner(true);assert.equal(scene.children.filter(o=>o.name==='Lluvia').length,1,'Volver a llover usa la misma malla')
// Sombrillas: una malla para todos, sobre la cabeza de quien la lleva y sin nadie más.
const calle=new T.Scene(),s=sombrillas(T,calle),persona=(id,mas={})=>{
 const g=new T.Group(),mano=new T.Object3D();g.position.set(id*3,10,5);g.rotation.y=.7;mano.position.set(-.21,1.2,.28);g.add(mano);g.updateMatrixWorld(true)
 return {id,g,brazos:[{},{m:mano}],cobertura:{value:1},...mas}
}
const gente=[persona(1),persona(2),persona(3),persona(4,{conductor:true}),persona(5,{reaccion:{}}),persona(7,{alarma:{}})]
assert.deepEqual(gente.map(llevaSombrilla),[true,true,false,false,false,false])
s.actualizar(gente);const malla=calle.children[0];assert.equal(malla.count,0,'Con el brazo abajo todavía no hay sombrilla')
for(const q of gente)if(q.sombrilla)q.sombrilla=4
s.actualizar(gente);assert.equal(malla.count,2)
const M=new T.Matrix4();malla.getMatrixAt(0,M)
const copa=new T.Vector3(0,.8,0).applyMatrix4(M).sub(gente[0].g.position)
assert.ok(Math.hypot(copa.x,copa.z)<.2&&copa.y>1.85&&copa.y<2.1,'La copa queda encima de la cabeza')
gente[0].g.visible=false;s.actualizar(gente);assert.equal(malla.count,1)
gente[1].reaccion={};s.actualizar(gente);assert.ok(malla.count===0&&gente[1].mano===null)
s.actualizar(Array.from({length:60},(_,i)=>persona(i*3+1,{sombrilla:9})));assert.ok(malla.count===24&&calle.children.length===1,'Tope fijo')
s.quitar(gente);assert.ok(!malla.visible&&gente.every(q=>!q.sombrilla))
console.log('Aguacero: luz, piso, techo, carro, gotas y sombrillas correctos.')
