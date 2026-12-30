import {cierre,tocaSolido,esperaPaso} from '../dist/calzadaCerrada.js'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {test} from 'node:test'
import * as T from '../dist/three.module.min.js'
import {GLTFLoader} from '../dist/GLTFLoader.js'
import {clone} from '../dist/SkeletonUtils.js'
import {mergeGeometries} from '../dist/BufferGeometryUtils.js'

globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:128,height:128})
const dist=new URL('../dist/',import.meta.url)
const fuente=(await readFile(new URL('vida.js',dist),'utf8')).replace(/^import .*$/gm,'').replace(/^export /gm,'')
const bytes=gunzipSync(await readFile(new URL('calle/casual-man.bin',dist)))
const gltf=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')

function escenario(bloqueo=()=>false){
 const scene=new T.Scene(),deps={cambios:[],tocaPoste:()=>false,pasosTren:[],entraAlTren:()=>false,fueraCalzada:()=>true,cierre,tocaSolido,esperaPaso,T,scene,mobile:true,hour:0,altura:()=>1.3,cars:[{sport:true}],bloqueo,personaDe:t=>t}
 const copia={...gltf,scene:clone(gltf.scene)}
 copia.scene.traverse(m=>{if(m.isSkinnedMesh)m.geometry=m.geometry.clone()})
 const sim=new Function(...Object.keys(deps),'gltf','clone','mergeGeometries',fuente+`
  rutas.length=0
  mergeGeo=mergeGeometries
  plantillas.set(0,{gltf,clone,ciclos:ciclos(gltf),...unir(gltf,mergeGeo)})
  return {rutas,conductores,vida,bajarConductor,tocarPeaton,alarmaPeatones}
 `)(...Object.values(deps),copia,clone,mergeGeometries)
 const p={x:0,z:0,a:0}
 let now=0
 function avanzar(s=1/60){
  for(let i=0;i<Math.ceil(s*60);i++){
   now+=1000/60
   sim.vida(p,1/60,now,[])
   scene.updateMatrixWorld(true)
  }
 }
 function adulto(x,z){
  const q={tipo:0,x,z,u:x,v:z,suelo:.30,len:0,f:0,vel:1.1}
  sim.rutas.push(q)
  return q
 }
 return {...sim,p,avanzar,adulto}
}

test('primer contacto en mundo y daño aplicado una sola vez',()=>{
 const {adulto,avanzar,tocarPeaton}=escenario()
 const cerca=adulto(0,-3),lejos=adulto(0,-6)
 avanzar()
 assert.equal(tocarPeaton(0,.7,-8,0,.7,0),null)
 assert.equal(tocarPeaton(0,2.6,-10,0,2.6,-7),null)
 const contacto=tocarPeaton(0,2.6,-8,0,2.6,0)
 assert.ok(contacto.t>.20&&contacto.t<.25)
 assert.equal(lejos.salud,undefined)
 contacto.golpe(27);contacto.golpe(27)
 assert.equal(lejos.salud,73)
 assert.equal(cerca.salud,undefined)
 assert.equal(tocarPeaton(0,2.6,-3,0,2.6,-3).t,0)
 assert.equal(tocarPeaton(.35,2.6,-5,.35,2.6,0),null)
 assert.ok(tocarPeaton(.35,2.6,-5,.35,2.6,0,.13))
 assert.ok(tocarPeaton(0,4,-3,0,1,-3).t>0)
})

test('caída persistente delante del jugador y recuperación al retirar el modelo',()=>{
 const {adulto,avanzar,tocarPeaton,p}=escenario()
 const q=adulto(0,-4)
 avanzar()
 tocarPeaton(0,2.5,0,0,2.5,-8).golpe(42)
 avanzar(.26)
 assert.ok(q.g.position.z<-4.3)
 // Un brazo se abre y el otro va a la herida: las manos dejan de colgar parejas.
 const [m0,m1]=q.brazos.map(b=>b.m.getWorldPosition(new T.Vector3()))
 assert.ok(Math.abs(m0.y-m1.y)>.08||m0.distanceTo(m1)>.75,'manos: '+m0.distanceTo(m1).toFixed(2)+' '+(m0.y-m1.y).toFixed(2))
 tocarPeaton(0,2.5,0,0,2.5,-8).golpe(61)
 avanzar(.8)
 assert.equal(q.salud,0)
 const cabeza=q.cabeza.getWorldPosition(new T.Vector3())
 const piel=q.g.getObjectByProperty('isSkinnedMesh',true)
 piel.computeBoundingBox()
 assert.ok(cabeza.y<2.02)
 assert.ok(piel.boundingBox.min.y>-.10&&piel.boundingBox.min.y<.14)
 assert.ok(piel.boundingBox.max.y<.82)
 assert.equal(tocarPeaton(0,2.5,0,0,2.5,-8),null)
 avanzar(5.3)
 assert.equal(q.salud,0)
 avanzar(2)
 assert.equal(q.salud,0)
 assert.ok(q.g.visible&&q.cabeza.getWorldPosition(new T.Vector3()).y<2.02)
 assert.equal(tocarPeaton(0,2.5,0,0,2.5,-8),null)
 p.x=80;avanzar()
 assert.equal(q.g,null)
 p.x=0;avanzar()
 assert.equal(q.salud,100)
 assert.ok(q.cabeza.getWorldPosition(new T.Vector3()).y>2.85)
 assert.ok(tocarPeaton(0,2.5,0,0,2.5,-8))
})

test('el herido sigue huyendo, y por la espalda cae de frente sin hundirse',()=>{
 for(const atras of [false,true]){
  const {adulto,avanzar,tocarPeaton}=escenario(),q=adulto(0,-4)
  avanzar()
  const F=new T.Vector3(Math.sin(q.g.rotation.y),0,Math.cos(q.g.rotation.y)),s=atras?-1:1
  const tiro=y=>{const {x,z}=q.g.position;return tocarPeaton(x+F.x*3*s,y,z+F.z*3*s,x-F.x*3*s,y,z-F.z*3*s)}
  const rumbo=q.g.rotation.y
  tiro(2.5).golpe(30)
  assert.ok(q.alarma.fin>=14,'no se calma enseguida')
  assert.equal(q.reaccion.espalda,atras)
  avanzar(.9)
  assert.ok(tiro(2.5),'se le puede seguir disparando')
  tiro(2.5).golpe(1000);avanzar(1)
  assert.equal(q.salud,0)
  const giro=Math.abs(Math.atan2(Math.sin(q.g.rotation.y-rumbo),Math.cos(q.g.rotation.y-rumbo)))
  assert.ok(giro<.4,'no se voltea para caer: '+giro)
  const piel=q.g.getObjectByProperty('isSkinnedMesh',true);piel.computeBoundingBox()
  assert.ok(piel.boundingBox.min.y>-.14&&piel.boundingBox.max.y<.9,'tendido: '+piel.boundingBox.min.y+' '+piel.boundingBox.max.y)
 }
})

test('el conductor usa el costado libre, se incorpora y se aparta',()=>{
 const sim=escenario(x=>x<0)
 sim.bajarConductor(0,-3,0,1.5)
 const [q]=sim.conductores
 sim.avanzar()
 assert.ok(q.g.visible&&q.g.position.x>1.5)
 const caderaInicial=q.cadera.getWorldPosition(new T.Vector3()).y
 sim.avanzar(.85)
 assert.ok(q.g.position.x>2.6)
 assert.ok(q.cadera.getWorldPosition(new T.Vector3()).y>caderaInicial+.18)
 assert.equal(q.g.position.y,2.8)
 sim.avanzar(3)
 assert.equal(q.len,0)
 assert.equal(q.clip.name,'Idle')
 sim.p.x=50
 sim.avanzar()
 assert.equal(sim.conductores.length,0)
 assert.equal(q.g,null)
})

test('el aviso invierte la marcha en el andén, respeta obstáculos y caduca',()=>{
 const {adulto,avanzar,alarmaPeatones}=escenario(x=>x>4.5)
 const q=adulto(-8,-6),quieto=adulto(0,-3)
 Object.assign(q,{u:8,len:16,f:1.35})
 avanzar()
 const inicio=q.g.position.x
 assert.equal(alarmaPeatones(90,90),false)
 assert.equal(alarmaPeatones(0,-6),true)
 avanzar(.9)
 assert.ok(q.g.position.x>inicio+.45)
 assert.ok(quieto.resguardo>.7)
 avanzar(2)
 assert.ok(q.espera&&q.g.position.x<=4.5)
 avanzar(4)
 assert.equal(q.alarma,null)
 assert.equal(quieto.resguardo,0)
})

const fisica=(await readFile(new URL('choques.js',dist),'utf8')).replace(/^import .*$/gm,'').replace(/^export /gm,'')
const conducir=new Function('cars','traffic','bloqueo','chocaPilar','cierre',fisica+';return conducir')([],[],()=>0,()=>false,cierre)
test('quien apenas se asoma no se puede atropellar',()=>{
 for(const [visible,golpe] of [[.008,false],[1,true]]){
  const c={x:0,z:0,a:0,nivel:0},{adulto,p,avanzar}=escenario(),q=adulto(0,-2.56)
  p.seat=c;p.v=12;p.movilidad={ligeros:[]}
  avanzar();q.cobertura.value=visible
  for(let i=0;i<6&&!q.reaccion;i++){const z=c.z-p.v*.016;conducir(p,0,z,0,null,.016);c.z=p.z=z}
  assert.equal(!!q.reaccion,golpe)
 }
})
for(const [caso,v] of [['roce',1.25],['frente',12],['reversa',-6],['pared',17],['desnivel',10]]){
 test('carro contra peatón · '+caso,()=>{
  let retenido=false
  const c={x:0,z:0,a:0,nivel:caso==='desnivel'?6:0}
  const {adulto,p,avanzar}=escenario((x,z,r,excepto)=>caso==='pared'&&z< -3.3||retenido&&excepto!==c)
  const z=-Math.sign(v)*2.56,q=adulto(0,z)
  p.seat=c;p.v=v;p.movilidad={ligeros:[]}
  avanzar()
  assert.ok(q.g.visible)
  const alturaInicial=q.cabeza.getWorldPosition(new T.Vector3()).y
  const paso=()=>{
   const siguiente=c.z-p.v*.016
   assert.equal(conducir(p,0,siguiente,0,null,.016),0)
   c.z=p.z=siguiente
  }
  for(let i=0;i<6&&!q.reaccion;i++)paso()
  if(caso==='desnivel'){
   assert.ok(!q.reaccion)
   assert.equal(p.v,v)
   return
  }
  const reaccion=q.reaccion
  assert.ok(reaccion)
  assert.equal(reaccion.caida,caso!=='roce')
  assert.ok(reaccion.dz*v<0)
  assert.ok(Math.abs(p.v)>0&&Math.abs(p.v)<Math.abs(v))
  p.impacto=0;paso()
  assert.equal(q.reaccion,reaccion)
  assert.equal(p.impacto,0)
  avanzar(.65)
  assert.ok(q.g.visible)
  assert.ok((q.g.position.z-z)*v<0)
  const altura=q.cabeza.getWorldPosition(new T.Vector3()).y
  if(caso==='roce')assert.ok(altura>alturaInicial-.5)
  else assert.ok(altura<alturaInicial-.8)
  if(caso==='pared')assert.ok(q.g.position.z>=-3.3)
  if(caso==='frente'){
   retenido=true;avanzar(8.1)
   assert.ok(q.g.visible&&q.caida>.95)
   retenido=false
  }
  p.x=c.x=6
  avanzar(8.2)
  assert.ok(q.g.visible&&!q.reaccion)
  assert.ok(q.cabeza.getWorldPosition(new T.Vector3()).y>alturaInicial-.25)
  avanzar(6)
  assert.ok(Math.hypot(q.g.position.x,q.g.position.z-z)<.04)
 })
}

test('los testigos frenan y retoman la marcha al disiparse el susto',()=>{
 const {p,adulto,avanzar}=escenario()
 const q=adulto(1,-3)
 Object.assign(q,{u:6,len:5,f:.35})
 p.movilidad={reloj:0,susto:{x:1,z:-2,hasta:1.32}}
 avanzar(.3)
 assert.ok(q.espera&&q.alerta)
 assert.equal(q.f,.35)
 p.movilidad.reloj=1.5
 avanzar(.2)
 assert.ok(!q.espera&&q.f>.35)
 assert.equal(q.alerta,0)
})
