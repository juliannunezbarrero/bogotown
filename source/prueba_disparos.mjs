// node --test source/prueba_disparos.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {test} from 'node:test'
import * as T from '../dist/three.module.min.js'
import {seguimiento} from '../dist/seguimiento.js'
import {tocarPiloto} from '../dist/rodantes.js'

// desgaste.js importa cars.js, que necesita el navegador: aquí bastan las dos listas.
const fuente=(await readFile(new URL('../dist/desgaste.js',import.meta.url),'utf8')).replace(/^import .*$/gm,'').replace(/^export /gm,'')
const llantas=await import('../dist/impactos.js')
const desgaste=new Function('cars','traffic','ubicarAuto',...Object.keys(llantas),fuente+'\nreturn desgaste')([],[],()=>{},...Object.values(llantas))

test('disparar con el arma en la mano no mueve la retícula',()=>{
 const camera=new T.PerspectiveCamera(71,16/9,.085,1000),p={x:0,z:0,a:.7,pitch:.1}
 const seg=seguimiento(T,camera,()=>false,()=>0)
 const quieto={suelo:0,salto:0,velocidad:0,vertical:0,armado:true,apuntar:false,acercar:false}
 for(let i=0;i<60;i++)seg.colocar(1/60,p,quieto)
 const lugar=camera.position.clone(),giro=camera.quaternion.clone()
 for(let i=0;i<20;i++)seg.colocar(1/60,p,{...quieto,apuntar:true})
 assert.ok(camera.position.distanceTo(lugar)<1e-6)
 assert.ok(camera.quaternion.angleTo(giro)<1e-6)
 // El personaje no tapa el centro de la pantalla.
 camera.updateMatrixWorld()
 const cabeza=new T.Vector3(0,1.65,0).project(camera)
 assert.ok(cabeza.x<-.08,`La cabeza queda en ${cabeza.x}`)
 // El clic derecho sí acerca la vista.
 for(let i=0;i<60;i++)seg.colocar(1/60,p,{...quieto,apuntar:true,acercar:true})
 assert.ok(Math.hypot(camera.position.x,camera.position.z)<Math.hypot(lugar.x,lugar.z)-.5)
})

function moto(){
 return {activo:true,x:0,z:0,a:0,marcha:6,nivel:0,tipo:'moto',salud:100,vuelco:null,obj:{visible:true,position:{y:0}}}
}
const nada=()=>false
test('una bala tumba al motociclista y la última no lo deja levantar',()=>{
 const q=moto(),caidas=[],m={ligeros:[q],registrarCaida:(...a)=>caidas.push(a)}
 const tiro=(y=1.1)=>tocarPiloto(m,-8,y,0,8,y,0,.07,nada)
 assert.equal(tiro(2.4),null,'Por encima no lo toca')
 assert.equal(tiro(1.1).cabeza,false)
 assert.equal(tiro(1.6).cabeza,true)
 const primero=tiro()
 assert.ok(Math.abs(primero.t-(8-.41)/16)<1e-6)
 assert.equal(q.vuelco,null,'Consultar no hace daño')
 assert.equal(primero.golpe(30),'peaton')
 assert.equal(primero.golpe(30),undefined,'Una bala sólo cuenta una vez')
 assert.ok(q.vuelco.caida&&!q.vuelco.muerto)
 assert.equal(q.marcha,0);assert.equal(caidas.length,1)
 assert.equal(tiro(),null,'Caído ya no está a la altura del asiento')
 assert.equal(tiro(.3).golpe(80),'bajaPeaton')
 assert.ok(q.vuelco.muerto);assert.equal(caidas.length,1)
 assert.equal(tiro(.3),null)
})

test('al que se está montando otra vez no se le da en el aire',()=>{
 const q={...moto(),tipo:'bike',vuelco:{caida:true,t:3.6,px:3,pz:0}},m={ligeros:[q]}
 const en=(x,y)=>tocarPiloto(m,x,y,-8,x,y,8,.07,nada)
 assert.equal(en(3,.3),null);assert.equal(en(0,1.1),null)
 q.vuelco.t=2;assert.ok(en(3,.3));q.vuelco.t=4.5;assert.ok(en(0,1.1));assert.equal(en(3,.3),null)
})
test('el vidrio herido conserva sus defines y las patrullas reciben daño',()=>{
 const patrullas=[],scene=new T.Scene(),fx=desgaste(T,scene,patrullas)
 const obj=new T.Group(),vidrio=new T.MeshPhongMaterial()
 vidrio.defines={USE_UV:1}
 const luna=new T.Mesh(new T.BoxGeometry(1.5,.45,1.2),vidrio);luna.name='luna'
 obj.add(luna);scene.add(obj)
 const q={x:0,z:0,obj,id:1,salud:100,lejos:[]}
 patrullas.push(q)
 const trazo=[0,.6,-9,0,.6,9,.07]
 assert.equal(fx.tocarAuto(...trazo,null,fx.propios),null,'La vista de la policía no cuenta su propia patrulla')
 const golpe=fx.tocarAuto(...trazo)
 assert.equal(golpe.auto,q)
 golpe.golpe(60)
 assert.equal(q.salud,40)
 assert.notEqual(luna.material,vidrio)
 assert.equal(luna.material.defines.USE_UV,1)
 patrullas.length=0;fx.actualizar(1/60,{x:0,z:0})
 assert.equal(luna.material,vidrio)
})
