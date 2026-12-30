// Quien se monta en bicicleta o moto sigue siendo la misma persona: manos en los puños, pies en los pedales o estribos y
// cadera en el sillín, sin que se vea además el piloto simple de rides.js.
import assert from 'node:assert/strict'
import {readFile,writeFile,unlink} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import * as T from '../dist/three.module.min.js'
import {protagonista} from '../dist/protagonista.js'
import {sentar} from '../dist/jinete.js'
import {prepararAutos} from '../dist/autosReales.js'
const dist=new URL('../dist/',import.meta.url),{PI,hypot,cos,sin}=Math
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:128,height:128,close(){}})
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})}
globalThis.fetch=async url=>new Response(await readFile(new URL(url,dist)))
await prepararAutos()
const texto=(await readFile(new URL('rides.js',dist),'utf8'))
 .replace("import {T,scene} from './render.js'","import * as T from './three.module.min.js';export const scene=new T.Scene()")
 .replace("import {ubicarAuto} from './cars.js'","const ubicarAuto=(q,x,z,a)=>{q.x=x;q.z=z;q.a=a;q.obj.position.set(x,0,z);q.obj.rotation.set(0,-a,0,'YXZ')}")
 .replace(/from '\.\/([\w.]+)'/g,(_,n)=>`from '${new URL(n,dist).href}'`)
const ruta=join(tmpdir(),'jinete-'+process.pid+'.mjs')
await writeFile(ruta,texto)
const {createRides,pilotos,pose,scene}=await import(pathToFileURL(ruta).href).finally(()=>unlink(ruta))
const flota=createRides(),clones=new Map()
const q0=flota[0],av=protagonista(T,scene,{persona:'hombre20'})
const simple=q=>q.obj.userData.rider.visible
// Mientras la persona carga, va el piloto simple.
q0.tomado=true;pose(q0);sentar(q0,av.montar(.1,q0,3))
assert.ok(simple(q0),'sin persona se ve el piloto simple')
await av.listo
const m=av.medidas,P=n=>av.raiz.getObjectByName(n).getWorldPosition(new T.Vector3())
av.actualizar(.016,{x:0,y:0,z:0,a:0});scene.updateMatrixWorld(true)
const reposo=(()=>{const s=av.raiz.getObjectByProperty('isSkinnedMesh',true).skeleton,i=s.bones.findIndex(b=>b.name==='Head');return new T.Vector3().setFromMatrixPosition(s.boneInverses[i].clone().invert()).y})(),ALTO=reposo/1.6
const agarre=hypot(m.puño.nudillo,m.puño.palma)
let peorMano=0,peorPie=0
for(const q of flota){
 if(clones.has(q.obj.userData.montura.clave))continue
 clones.set(q.obj.userData.montura.clave,1)
 const b=q.obj.userData.montura,enMundo=(x,y,z)=>q.obj.localToWorld(new T.Vector3(x,y,z))
 q.tomado=true
 for(let k=0;k<9;k++){
  Object.assign(q,{x:20,z:-8,a:.7,px:null,pz:null});q.obj.userData.wheels[0].rotation.x=-k*1.7
  pose(q);sentar(q,av.montar(k?.1:9,q,6));scene.updateMatrixWorld(true)
  assert.ok(av.raiz.visible&&!simple(q),q.modelo+': la persona y no el piloto simple')
  // El puño cerrado rodea el manubrio.
  for(const [n,p] of [['Hand_L',b.punoIzq],['Hand_R',b.punoDer]]){
   const d=P(n).distanceTo(enMundo(...p));peorMano=Math.max(peorMano,Math.abs(d-agarre))
   assert.ok(Math.abs(d-agarre)<.015,`${q.modelo}: ${n} a ${d.toFixed(3)} m del puño (${agarre.toFixed(3)})`)
  }
  const cadera=q.obj.worldToLocal(P('UpperLeg_L').add(P('UpperLeg_R')).multiplyScalar(.5))
  assert.ok(Math.abs(cadera.x)<.03&&cadera.y-b.sillin[1]>.02&&cadera.y-b.sillin[1]<.13&&Math.abs(cadera.z-b.sillin[2])<.09,q.modelo+': cadera en el sillín '+cadera.toArray().map(x=>x.toFixed(3)))
  // La bola del pie, unos 12 cm delante del tobillo, sobre el pedal o el estribo.
  const a=q.obj.userData.wheels[0].rotation.x*-.48
  for(const [s,n] of [[1,'R'],[-1,'L']]){
   const p=b.moto?enMundo(s*b.pieX,...b.pies):enMundo(s<0?-(b.pedalIzq??b.pedalX):b.pedalX,b.biela[0]+s*b.largoBiela*cos(a)+b.altoPedal,b.biela[1]-s*b.largoBiela*sin(a))
   const pie=av.raiz.getObjectByName('Foot_'+n),alto=ALTO
   const bola=new T.Vector3(0,-m.tobillo,.118*alto).applyQuaternion(pie.getWorldQuaternion(new T.Quaternion())).add(P('Foot_'+n)),d=bola.distanceTo(p)
   peorPie=Math.max(peorPie,d);assert.ok(d<.025,`${q.modelo}: pie ${n} a ${d.toFixed(3)} m de su apoyo`)
  }
  av.raiz.traverse(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite)))
 }
 // Detenido baja el pie izquierdo y la montura se ladea una sola vez.
 pose(q);const z=q.obj.rotation.z;for(let i=0;i<30;i++)av.montar(.1,q,0)
 assert.ok(q.obj.rotation.z>z+.05&&q.obj.rotation.z<z+.2,q.modelo+': ladeo al detenerse')
 scene.updateMatrixWorld(true);const pie=av.raiz.getObjectByName('Foot_L'),suela=new T.Vector3(0,-m.tobillo,.118*ALTO).applyQuaternion(pie.getWorldQuaternion(new T.Quaternion())).add(P('Foot_L')).y-q.obj.position.y
 assert.ok(Math.abs(suela)<.035,q.modelo+': pie en el piso '+suela.toFixed(3))
 // Desde el capó no estorba.
 q.ocultaCapo=true;av.montar(.1,q,0);assert.ok(!av.raiz.visible);q.ocultaCapo=false
 q.tomado=false;pose(q);assert.ok(!simple(q)&&!q.obj.rotation.z,q.modelo+': estacionada, sola y derecha')
 sentar(q,false)
}
// Al bajar, la misma postura de siempre: igual a la de quien nunca se montó.
const otro=protagonista(T,scene,{persona:'hombre20'});await otro.listo
otro.actualizar(.016,{x:0,y:0,z:0,a:0})
const bajo={x:3,y:0,z:4,a:.4,velocidad:0}
for(let i=0;i<240;i++){av.actualizar(.05,bajo);otro.actualizar(.05,bajo)}
scene.updateMatrixWorld(true)
for(const n of ['Neck','LowerLeg_L','Foot_R','Hand_L','LowerArm_R']){
 const d=P(n).distanceTo(otro.raiz.getObjectByName(n).getWorldPosition(new T.Vector3()))
 assert.ok(d<.02,n+' tras bajar: '+d)
}
assert.ok(av.raiz.getObjectByName('Contacto').visible)
const q=flota[1];q.tomado=true;pose(q);let t=performance.now()
for(let i=0;i<4000;i++){q.obj.userData.wheels[0].rotation.x-=.05;av.montar(.016,q,5)}
console.log({monturas:clones.size,peorMano:+peorMano.toFixed(4),peorPie:+peorPie.toFixed(4),msPorCuadro:+((performance.now()-t)/4000).toFixed(4)})

// ---- El tráfico: figuras livianas (calle/trafico.bin) sobre las mismas anclas, sin ningún niño.
{
 const {gunzipSync}=await import('node:zlib'),{pilotosTrafico}=await import('../dist/pilotosTrafico.js'),{PILOTOS}=await import('./personas/ciclovia_figuras.mjs')
 const crudo=await readFile(new URL('calle/trafico.bin',dist)),b=gunzipSync(crudo)
 assert.ok(crudo.length<700*1024,'trafico.bin pesa '+crudo.length)
 for(const f of PILOTOS)assert.ok(!f.nino&&!/ni[nñ][oa]/.test(f.cabeza+f.cuerpo),'Entre carros no van niños: '+f.clave)
 for(const movil of [false,true]){
  const ligeros=pilotos(movil),camara=new T.PerspectiveCamera(),r=await pilotosTrafico({T,scene:new T.Scene(),ligeros,telefono:movil,traer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.length)})
  assert.ok(r.figuras.every(f=>!f.nino)&&r.filas.every(m=>m.every(Number.isFinite)))
  ligeros.forEach((q,i)=>{Object.assign(q,{activo:true,marcha:5,x:(i%4)*3,z:-4-(i>>2)*9,a:.3});q.obj.visible=true;pose(q)})
  assert.ok(ligeros.every(simple),'mientras llega se ve el simple')
  for(let k=0;k<9;k++){r.pintar(camara,.05);if(k<8)assert.ok(ligeros.every(simple))}
  const dibujados=()=>r.mallas.reduce((n,m)=>n+(m.visible?m.count:0),0)
  assert.ok(ligeros.every(q=>!simple(q)&&q.obj.userData.jinete==='figura'));assert.equal(dibujados(),ligeros.length)
  assert.ok(r.mallas.length===2&&r.mallas[0].material===r.mallas[1].material)
  for(const [q,s] of r.estados)assert.ok(q.tipo==='bike'||r.figuras.includes(s.f)&&PILOTOS.find(f=>f.clave===s.f.clave).casco==='moto',q.modelo+' sin casco')
  assert.ok(new Set([...r.estados.values()].map(s=>s.f.clave)).size>=(movil?6:9),'variados')
  // La figura va donde va la moto y la sigue en la caída, tendida, sin que vuelva el simple.
  const q=ligeros.find(q=>q.tipo==='moto'),k=[...r.mallas].map(m=>m.count)
  q.vuelco={};q.obj.userData.rider.position.set(.4,-.5,0);q.obj.userData.rider.rotation.z=1.5;q.obj.userData.articular({salida:1},1,0,0);r.pintar(camara,.05)
  const base=r.estados.get(q).f.sec[q.obj.userData.montura.clave],hay=r.mallas.some(m=>Array.from({length:m.count},(_,i)=>i).some(i=>m.geometry.attributes.gestoC.getY(i)===base+2&&m.geometry.attributes.gestoC.getZ(i)===1))
  assert.ok(hay&&!simple(q),'tendido');q.obj.userData.articular({salida:1},0,0,0);q.obj.userData.rider.position.set(0,0,0);q.obj.userData.rider.rotation.z=0;q.vuelco=null
  // Se detiene: pie en el piso y un solo ladeo.
  q.marcha=0;pose(q);for(let i=0;i<30;i++)r.pintar(camara,.05);assert.ok(Math.abs(q.obj.rotation.z-.07)<1e-6)
  // Le quitan la moto: sale de la lista y su figura se va.
  ligeros.splice(ligeros.indexOf(q),1);q.activo=false;q.tomado=true;r.pintar(camara,.05)
  assert.ok(!q.horneado&&dibujados()===ligeros.length&&simple(q));sentar(q,true);assert.ok(!simple(q))
  // Lo bajan a la fuerza: cae la misma figura, con sus colores, movida por los huesos de un peatón.
  const {f,arriba,abajo,casco}=q.ropa,{PADRE,HUESOS}=await import('./personas/ciclovia_ropa.mjs')
  assert.equal(f,r.estados.get(q).f)
  const huesos=HUESOS.map(n=>Object.assign(new T.Bone(),{name:n})),g=new T.Group(),piel=new T.SkinnedMesh(new T.BufferGeometry(),new T.MeshBasicMaterial())
  huesos.forEach((h,i)=>{const p=PADRE[i],[x,y,z]=f.rep[i].map((v,k)=>v-(p<0?0:f.rep[p][k]));h.position.set(-x,y,-z);(p<0?g:huesos[p]).add(h)})
  g.add(piel);g.updateMatrixWorld(true);piel.bind(new T.Skeleton(huesos))
  const caido={figura:true,g:null,cobertura:{value:1}};assert.ok(r.vestir(caido,q.ropa));const s=r.caidos[0]
  r.pintar(camara,.016);assert.ok(!s.o.visible,'sin peatón no hay figura')
  caido.g=g;g.position.set(3,1,-5);r.pintar(camara,.016);assert.ok(s.o.visible&&s.o.count===1)
  const {gestoC,tinteC}=s.o.geometry.attributes
  assert.deepEqual([gestoC.getW(0),tinteC.getX(0),tinteC.getY(0),tinteC.getZ(0)],[f.base[0],arriba,abajo,casco].map(Math.fround))
  const reposo=[1,0,0,0,0,1,0,0,0,0,1,0];assert.ok(s.datos.every((v,i)=>Math.abs(v-reposo[i%12])<1e-5),'en reposo no se deforma')
  // Con el hombro girado, la mano de la figura queda donde la del peatón.
  huesos[5].rotation.set(.4,.2,-.7);huesos[0].position.y-=.3;g.updateMatrixWorld(true);r.pintar(camara,.016)
  const mano=g.worldToLocal(huesos[7].getWorldPosition(new T.Vector3())),m=s.datos.subarray(84,96),R=f.rep[7],en=k=>m[4*k]*R[0]+m[4*k+1]*R[1]+m[4*k+2]*R[2]+m[4*k+3]
  assert.ok(Math.hypot(en(0)+mano.x,en(1)-mano.y,en(2)+mano.z)<1e-4,'la mano sigue al hueso')
  caido.g=null;r.pintar(camara,.016);assert.ok(!s.o.visible)
  const t=performance.now();for(let i=0;i<500;i++)r.pintar(camara,.016)
  console.log(movil?'celular':'computador',{pilotos:ligeros.length+1,poses:r.filas.length,ms:+((performance.now()-t)/500).toFixed(4),triangulosCerca:r.mallas[0].geometry.index.count/3,lejos:r.mallas[1].geometry.index.count/3})
 }
 let simples=0;q0.obj.userData.rider.traverse(o=>{if(o.isMesh)simples+=o.geometry.index.count/3});console.log({KB:crudo.length>>10,triangulosDelSimple:simples})
}
