import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const source=(await readFile(new URL('../dist/control.js',import.meta.url),'utf8'))
 .replace(/^import .*$/gm,'').replace(/^export /gm,'').replace(/^ \{blocked\}$/m,'')
const catalogo=(await readFile(new URL('../dist/rides.js',import.meta.url),'utf8')).match(/const modelos=\[([\s\S]*?)\n\]/)[1]
const modelos=Function('return ['+catalogo+']')()
const rides=modelos.map(({nombre,real,tipo},i)=>({ride:true,id:i,modelo:real||nombre,tipo,x:i*10,z:0,a:0,tomado:false,
 obj:{visible:true,rotation:{x:0},position:{set(x,y,z){this.x=x;this.y=y;this.z=z}}}}))
const ubicarAuto=(q,x,z,a)=>{q.x=x;q.z=z;q.a=a;q.obj.position.set(x,0,z);q.obj.rotation.x=0}
const pose=q=>ubicarAuto(q,q.x,q.z,q.a)
const deps=[()=>false,()=>[0,''],ubicarAuto,[],[],rides,pose,()=>0,()=>{},()=>{},()=>0,()=>0,()=>0]
const api=new Function('blocked','calleCercana','ubicarAuto','cars','traffic','rides','poseRide','conducir','inercia','detenerGolpe','apoyoAndino','apoyoUnilago','apoyoNoroccidente',source+';return {actor,enter,step}')(...deps)
const piso={offset:0,permiteAuto:()=>true}
for(let i=0;i<rides.length;i++){
 const q=rides[i],p=api.actor
 Object.assign(p,{x:q.x,z:q.z,a:0,seat:null,v:0,steer:0})
 if(i===3){
  const posiciones=[]
  const vector={set:(...v)=>posiciones.push(v),setScalar:v=>posiciones.push(v)}
  q.vuelco={articulado:true}
  q.obj.userData={articular:(_,peso)=>posiciones.push(peso),rider:{position:vector,rotation:vector,scale:vector}}
  assert.equal(api.enter(piso),'')
  assert.deepEqual(posiciones,[0,[0,0,0],[0,0,0],1])
 }else assert.equal(api.enter(piso),'')
 assert.equal(p.seat,q);assert.equal(q.tomado,true)
 for(let n=0;n<60;n++)api.step(1/60,1,0,false,false,piso)
 assert.ok(q.z<0,q.modelo+' conduce hacia -Z')
 assert.ok(p.v>0)
 const avance=p.v
 for(let n=0;n<30;n++)api.step(1/60,0,0,true,false,piso)
 assert.ok(p.v<avance,q.modelo+' frena')
 p.v=0;assert.equal(api.enter(piso),'');assert.equal(p.seat,null)
 assert.equal(q.tomado,false)
 assert.equal(api.enter(piso),'');assert.equal(p.seat,q,'puede volver a montar')
 p.v=0;api.enter(piso);assert.equal(p.seat,null)
}
console.log({modelos:rides.length,flujo:'subir, conducir, frenar, bajar y reingresar'})
// Una moto a los pies del jugador no debe robarle la acción a la cabina.
{
 const bus={tm:true,x:0,z:7.6,a:0,disponible:true,obj:{visible:true},tomar(q){q.tomado=true}}
 const suelo={...piso,enBus:bus,enCabina:false}
 Object.assign(api.actor,{x:rides[0].x,z:rides[0].z,seat:null})
 assert.match(api.enter(suelo),/cabina/)
 assert.equal(api.actor.seat,null)
 suelo.enCabina=true
 assert.equal(api.enter(suelo),'')
 assert.equal(api.actor.seat,bus)
 assert.equal(bus.tomado,true)
}

// La misma instancia de la reserva se reviste al cambiar de cuadra.
const rendimiento=new Function('blocked',source+';return rendimiento')(()=>false)
const prestado={real:'picanto3'}
const lento=rendimiento(prestado)
prestado.real='mazda3'
assert.ok(rendimiento(prestado)[0]>lento[0])
prestado.taxi=true
assert.equal(rendimiento(prestado)[0],17.5)
