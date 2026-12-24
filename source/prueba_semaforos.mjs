// node source/prueba_semaforos.mjs
// Las caras de un mismo cruce no se contradicen: las paralelas coinciden, las
// perpendiculares nunca están en verde a la vez y la Peatona sólo camina con
// el tránsito que atraviesa en rojo. En un cruce regulado siguen su fase.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {crearMovilidad,fase} from '../dist/movilidad.js'
import {senales,semaforo} from '../dist/semaforos.js'
globalThis.document??={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}
const X=3000,Z=1000,{sin,cos,PI}=Math
const scene=new T.Scene(),g=new T.Group(),caras=g.userData.semaforos=[],nada={rod(){},box(){},face(){}}
for(let i=0;i<4;i++){
 const a=i*PI/2,fx=sin(a),fz=cos(a),nx=cos(a),nz=-sin(a)
 const pasos=[[X+7*fx,Z+7*fz,fx,fz,6]]
 semaforo(nada,X+9*(fx+nx),Z+9*(fz+nz),nx,nz,{r:i%2?3:2.4,clase:i%2?0:1},pasos,2,caras)
}
scene.add(g)
const tipos=[];for(let i=4;i<caras.length;i+=7)tipos.push(caras[i])
// Cada esquina: dos caras en la ménsula o una en el poste vertical, más la peatonal.
assert.deepEqual(tipos,[0,1,2,1,2,0,1,2,1,2])
const m=crearMovilidad([],[]),p={x:X,z:Z}
m.avanzar(p,.016)
const dibujar=senales(T,scene,()=>0,m)
const [tubos,,luces]=scene.children.filter(o=>o.name==='Semáforos'),celdas=luces.geometry.attributes.celda.array
function leer(){
 const out=[];let j=0
 for(let i=0;i<caras.length;i+=7){
  const ex=caras[i+5],ez=caras[i+6],eje=Math.abs(ex)>.5?1:0
  if(caras[i+4]<2){
   const k=[0,1,2].find(k=>celdas[j+k]===0)
   assert.ok(k>=0&&[0,1,2].every(q=>q===k||celdas[j+q]===1))
   out.push({eje,k});j+=3
  }else{
   assert.equal(celdas[j],2);assert.equal(celdas[j+1],3)
   const n=celdas[j+2]-4;j+=3
   out.push({eje,n,peaton:true})
  }
 }
 assert.equal(j,luces.count)
 return out
}
const vistos=[new Set(),new Set()],cuenta=new Map()
for(let t=1;t<=80;t++){
 m.avanzar(p,1);dibujar(p)
 const caraS=leer(),veh=[0,1].map(e=>caraS.filter(c=>!c.peaton&&c.eje===e).map(c=>c.k))
 for(const e of [0,1]){
  assert.ok(veh[e].length===(e?2:4)&&veh[e].every(k=>k===veh[e][0]),'caras paralelas distintas')
  vistos[e].add(veh[e][0])
 }
 assert.ok(!(veh[0][0]===2&&veh[1][0]===2),'dos verdes cruzados')
 caraS.filter(c=>c.peaton).forEach((c,i)=>{
  if(c.n){
   assert.equal(veh[c.eje][0],0,'Peatona en verde con tránsito en movimiento')
   if(cuenta.has(i))assert.equal(c.n,cuenta.get(i)-1)
   cuenta.set(i,c.n)
  }else cuenta.delete(i)
 })
}
for(const v of vistos)assert.deepEqual([...v].sort(),[0,1,2])
assert.equal(tubos.count,0)
// Un cruce regulado por movilidad.js manda sobre la fase propia, y sus postes
// instanciados sólo aparecen donde el sector no trae semáforos.
const e={x:X+2,z:Z-1,u:0,v:-1,radio:6,desfase:5}
m.cruces.push(e)
for(let t=0;t<40;t++){
 m.avanzar(p,1);dibujar(p)
 for(const c of leer())if(!c.peaton)assert.equal(c.k,fase(m.reloj,e,c.eje===0))
}
assert.equal(tubos.count,0)
// Al retirar un sector o dar un salto en el mapa no esperar al siguiente segundo.
dibujar({x:X+600,z:Z})
assert.equal(luces.count,0)
dibujar(p)
assert.equal(luces.count,30)
assert.equal(luces.instanceMatrix.updateRanges[0].count,30*16)
scene.remove(g);dibujar(p)
assert.ok(tubos.count>=4*7&&luces.count===4*6)
for(let i=0;i<luces.count;i+=3){
 const k=[0,1,2].find(k=>celdas[i+k]===0)
 assert.ok(k===fase(m.reloj,e,true)||k===fase(m.reloj,e,false))
}
for(let i=0;i<36;i++)m.cruces.push({...e,x:X-150+30*(i%6),z:Z-150+30*Math.floor(i/6)})
dibujar(p)
for(const o of scene.children.filter(o=>o.name==='Semáforos'))assert.ok(o.count<=o.instanceMatrix.count)
console.log('semáforos coherentes')
// La red oficial manda: la Autopista Norte no tiene semáforos y un cruce entre
// avenidas sin intersección oficial cerca no se regula.
{
 const {haySemaforo,sobraSemaforo}=await import('../dist/semaforosDatos.js')
 const autopista=[[-857,-351],[-1228,-1756],[-1533,-2712],[-1949,-3768],[-2276,-5035],[-2778,-6614],[-3447,-8427],[-4746,-12499]]
 for(const [x,z] of autopista)assert.ok(!haySemaforo(x,z),'Semáforo inventado en la Autopista')
 for(const [x,z] of [[107,1280],[94,291],[105,832]])assert.ok(haySemaforo(x,z))
 assert.ok(!sobraSemaforo(0,0))
 const cruce=(x,z)=>new Map([[0,{x,z,entradas:[{u:0,v:-1,ancho:5,tipo:3,nombre:'A'},{u:1,v:0,ancho:3,tipo:1,nombre:'B'}]}]])
 for(const [x,z,n] of [[...autopista[2],0],[107,1280,1]]){
  const m=crearMovilidad([],[]);m.reconstruir(cruce(x,z));m.avanzar({x,z},0)
  assert.equal(m.cruces.filter(e=>!e.peatonal).length,n)
 }
}
console.log('red oficial respetada')
