// node source/prueba_reparto_espejos.mjs
// El espejo de una fachada no cambia de manos por un instante, pero sí cuando debe.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {planos} from '../dist/planos.js'
const cupos=6,cam=new T.PerspectiveCamera(71,16/9,.085,26000)
const vidrio=new T.MeshBasicMaterial();vidrio.userData.espejo=true
function lamina(x,z,ancho,alto,y=alto/2){
 const m=new T.Mesh(new T.PlaneGeometry(ancho,alto),vidrio)
 m.position.set(x,y,z);m.updateMatrixWorld();return m
}
function escena(){
 const s=planos(T,cam,{width:1920,height:1080},cupos),q={s,t:1000}
 // dx mueve la mirada unas milésimas: con la vista igual no se vuelve a proyectar.
 q.cuadro=(n=1,giro=0,ver)=>{for(let i=0;i<n;i++){
  cam.position.set(0,1.75,0);cam.rotation.set(0,giro+(i&1)*1e-4,0);cam.updateMatrixWorld()
  s.elegir(q.t+=1000/60,1);ver?.(i)
 }}
 q.tiene=z=>s.todos().some(p=>p.peso>.5&&Math.abs(p.constante+z)<.05)
 q.pon=(...a)=>{const m=lamina(...a);s.agregar(m);return m}
 return q
}
// 1. Seis fachadas con espejo y otra parecida que ocupa algo más: no hay relevo.
{
 const q=escena()
 for(let i=0;i<cupos;i++)q.pon(-25+i*10,-40-i*3,8,8)
 q.cuadro(60)
 const antes=[0,1,2,3,4,5].map(i=>q.tiene(-40-i*3))
 assert.deepEqual(antes,Array(6).fill(true))
 q.pon(0,-62,14,10,14);q.cuadro(120)
 assert.ok([0,1,2,3,4,5].every(i=>q.tiene(-40-i*3)),'Relevo por una diferencia menor')
}
// 2. Una fachada varias veces más grande sí lo obtiene, después de esperar.
{
 const q=escena()
 for(let i=0;i<cupos;i++)q.pon(-25+i*10,-80-i*3,8,8)
 q.cuadro(60)
 q.pon(0,-60,12,8,16)
 q.cuadro(20);assert.ok(!q.tiene(-60),'Se lo quitó sin esperar')
 q.cuadro(70);assert.ok(q.tiene(-60),'La fachada grande se quedó sin espejo')
}
// 3. La vitrina de al lado entra de inmediato.
{
 const q=escena()
 for(let i=0;i<cupos;i++)q.pon(-25+i*10,-40-i*3,8,8,9)
 q.cuadro(60);q.pon(0,-3,3,2.6);q.cuadro(16)
 assert.ok(q.tiene(-3),'La vitrina de al lado tuvo que esperar')
}
// 4. Tapada un instante conserva el espejo; tapada del todo lo suelta.
{
 const q=escena()
 q.pon(0,-40,10,8);q.cuadro(40);assert.ok(q.tiene(-40))
 const bus=lamina(0,-12,16,9);q.s.agregar(bus)
 let perdio=false
 q.cuadro(20,0,()=>{perdio||=!q.tiene(-40)});assert.ok(!perdio,'Lo soltó por un instante')
 q.s.quitar(bus);q.cuadro(10);assert.ok(q.tiene(-40))
 q.s.agregar(bus);q.cuadro(60);assert.ok(!q.tiene(-40),'Espejo gastado en una fachada tapada')
}
// 5. Al girar y dejarla fuera de cuadro, no la retiene.
{
 const q=escena()
 q.pon(0,-40,10,8);q.cuadro(40);assert.ok(q.tiene(-40))
 q.cuadro(20,Math.PI);assert.ok(!q.tiene(-40))
}
console.log('Reparto de espejos: 5 casos')
