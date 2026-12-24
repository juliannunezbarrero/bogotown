// Los cruces entre troncales no se traban: ningún bus pasa 45 s quieto fuera
// de una parada. Caracas con 26 y Bicentenario, donde se cruzan más recorridos.
import assert from 'node:assert/strict'
import {flotaTM} from '../dist/flotaTM.js'
const obj=()=>({visible:false,parent:null,removeFromParent(){},position:{set(){}},rotation:{set(){}}})
const F=flotaTM({add(){}},()=>({grupo:obj(),animar(){},interior(){}}),()=>0,()=>0)
const resumen=[]
for(const [nombre,x,z] of [['Caracas con 26',1144,6937],['Bicentenario',1100,9700]]){
 const p={x,z,nivel:3},quieto=new Map();let peor=0,paradas=0
 F.actualizar(p,1/15,[])
 for(let i=0;i<15*260;i++){
  F.actualizar(p,1/15,[])
  if(i%15)continue
  for(const q of F.vehiculos){
   const t=q.p>0||q.v>.3?0:(quieto.get(q)??0)+1
   if(q.p>0)paradas++
   quieto.set(q,t);peor=Math.max(peor,t)
  }
 }
 assert.ok(F.vehiculos.length>5,nombre+' con buses');assert.ok(paradas>50,nombre+' con paradas')
 assert.ok(peor<45,`${nombre}: un bus quieto ${peor} s`)
 resumen.push({nombre,buses:F.vehiculos.length,peorEspera:peor})
}
// Un carro que espera cruzado frente al bus no lo detiene para siempre.
{
 const q=F.vehiculos.find(q=>q.p<=0&&q.v>5&&(q.r.paradas[q.indice]?.d??1e9)-q.d>120),p={x:q.x+60,z:q.z,nivel:3}
 const carro=l=>({x:q.x+30*Math.sin(q.a)+l*Math.cos(q.a),z:q.z-30*Math.cos(q.a)+l*Math.sin(q.a),a:q.a+1.57,nivel:0,obj:{visible:true}})
 for(const lateral of [2.6,.4]){
  const autos=[carro(lateral)],desde=q.d;let s=0
  for(;s<15*70&&q.d-desde<45;s++)F.actualizar(p,1/15,autos)
  assert.ok(q.d-desde>=45,`Carro cruzado a ${lateral} m: el bus avanzó ${(q.d-desde).toFixed(0)} m`)
  resumen.push({carroCruzadoA:lateral,segundos:+(s/15).toFixed(0)})
 }
}
console.log(resumen)
