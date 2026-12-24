// node source/prueba_seguimiento.mjs
import assert from 'node:assert/strict'
import {seguimiento} from '../dist/seguimiento.js'
import * as T from '../dist/three.module.min.js'

const p={x:5.45,z:-140.25,a:-1.45,pitch:.13}
const dt=1/60
const altura=(x)=>1.2+(x-p.x)*.15
const estado={suelo:altura(p.x)+.318,salto:0,apuntar:false,velocidad:0,vertical:0}
const proyectar=(camera,y,hombro=0)=>new T.Vector3(
 p.x+Math.cos(p.a)*hombro,estado.suelo+y,p.z+Math.sin(p.a)*hombro
).project(camera)

for(const [fov,aspect] of [[71,16/9],[83,9/19.5],[91,9/19.5]]){
 const camera=new T.PerspectiveCamera(fov,aspect,.085,17000)
 const fx=Math.sin(p.a),fz=-Math.cos(p.a),rx=-fz,rz=fx
 const pared=d=>(x,z,r)=>-((x-p.x)*fx+(z-p.z)*fz)+r>=d
 let obstaculo=()=>false,consultas=0
 const seg=seguimiento(T,camera,(...args)=>{consultas++;return obstaculo(...args)},altura)
 function colocar(s=estado){
  const visible=seg.colocar(dt,p,s)
  camera.position.y+=altura(camera.position.x,camera.position.z)
  camera.updateMatrixWorld()
  assert.equal(camera.fov,fov)
  assert.equal(camera.rotation.y,-p.a)
  return visible
 }
 assert.ok(colocar())
 assert.ok(consultas<=12)
 const pie=proyectar(camera,0),cabeza=proyectar(camera,1.8)
 assert.ok(Math.abs(pie.y+.68)<.001)
 assert.ok(cabeza.y-pie.y>.73&&cabeza.y-pie.y<.91)
 assert.ok(Math.abs(cabeza.x)<.001&&Math.abs(pie.x)<.001)
 assert.ok(cabeza.y>.045&&cabeza.y<.24)
 const lejos=camera.position.clone()
 assert.ok(colocar({...estado,apuntar:true}))
 assert.ok(camera.position.distanceTo(lejos)<.20)
 for(let i=0;i<60;i++)assert.ok(colocar({...estado,apuntar:true}))
 assert.ok(proyectar(camera,1.8).y-cabeza.y>.11)
 assert.ok(proyectar(camera,1.8).x<-.30)
 assert.ok(proyectar(camera,1.42,.25).x<-.04)
 for(let i=0;i<90;i++)assert.ok(colocar({...estado,velocidad:5.25}))
 assert.ok(Math.abs(proyectar(camera,1.8).x)<.001)
 assert.ok(Math.abs(proyectar(camera,0).y+.68)<.001)
 // Una barrera estrecha en la diagonal preferida deja espacio en el centro.
 obstaculo=(x,z,r)=>{
  const d=-((x-p.x)*fx+(z-p.z)*fz),l=(x-p.x)*rx+(z-p.z)*rz
  return d+r>1.28&&l+r>.29
 }
 seg.reiniciar()
 assert.ok(colocar())
 for(let i=0;i<60;i++){
  assert.ok(colocar({...estado,apuntar:true}))
  assert.ok(!obstaculo(camera.position.x,camera.position.z,.22))
 }
 obstaculo=pared(1)
 assert.ok(!colocar())
 assert.ok(!obstaculo(camera.position.x,camera.position.z,.22))
 obstaculo=()=>false
 seg.reiniciar()
 assert.ok(colocar())
 assert.ok(camera.position.distanceTo(lejos)<1e-8)
 assert.ok(colocar({...estado,salto:.45,vertical:2}))
 assert.ok(camera.position.y>lejos.y+.05&&camera.position.y<lejos.y+.2)
}
// Bajo el techo de un bus la cámara no sube del cielo raso con ninguna mirada.
{
 const camera=new T.PerspectiveCamera(71,16/9,.085,17000),plano=()=>0
 const seg=seguimiento(T,camera,()=>false,plano,()=>1.785)
 for(const pitch of [-1,-.6,-.3,0,.13,.4,.8]){
  seg.reiniciar()
  for(let i=0;i<60;i++)assert.ok(seg.colocar(dt,{x:0,z:0,a:.4,pitch},{...estado,suelo:0}))
  assert.ok(camera.position.y<=1.79,`Altura ${camera.position.y} con inclinación ${pitch}`)
  assert.ok(Math.hypot(camera.position.x,camera.position.z)>.79)
 }
}
console.log('Tres lentes verificados con pared, cambio de hombro, zoom de apuntado y salto')
