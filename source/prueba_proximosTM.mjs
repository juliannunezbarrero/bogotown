// node source/prueba_proximosTM.mjs
// El tablero del vagón dice qué viene y cuánto falta, y lo que anuncia llega.
import assert from 'node:assert/strict'
import {flotaTM} from '../dist/flotaTM.js'

const obj=()=>({visible:false,parent:null,removeFromParent(){},position:{set(){}},rotation:{set(){}}})
const F=flotaTM({add(){}},()=>({grupo:obj(),animar(){},interior(){}}),()=>0,()=>0)
const parada=(ruta,nombre)=>F.red.filter(r=>r.ruta===ruta).flatMap(r=>r.paradas).find(p=>p.nombre===nombre)

// Portal Sur: salen las rutas de regreso, no las que terminan ahí.
{
 const s=parada('G12','Portal Sur'),l=F.proximos(s.id,s.pieza)
 assert.ok(l.some(q=>q.ruta==='B12'&&q.destino==='Portal Norte'),'sale el B12')
 assert.ok(!l.some(q=>q.destino==='Portal Sur'),'nadie viaja al portal donde ya está')
}
const resumen=[]
for(const [ruta,nombre] of [['8','Calle 72'],['B12','Portal Sur'],['8','Virrey']]){
 const s=(ruta==='B12'?parada('G12',nombre):parada(ruta,nombre)),p={x:s.x+4,z:s.z,nivel:3}
 F.actualizar(p,1/15,[]) // al llegar a un sitio la flota se reacomoda
 for(let i=0;i<15*5;i++)F.actualizar(p,1/15,[])
 const l=F.proximos(s.id,s.pieza)
 assert.ok(l.length,nombre+': tablero vacío')
 assert.ok(l.every((q,i)=>Number.isFinite(q.falta)&&q.falta>=0&&(!i||q.falta>=l[i-1].falta)),'en orden')
 assert.equal(new Set(l.map(q=>q.ruta+q.destino)).size,l.length,'sin repetir')
 // Cada servicio anunciado se detiene en ese vagón cerca de la hora prometida.
 const llega=new Map()
 for(let i=0;i<15*420&&llega.size<l.length;i++){
  F.actualizar(p,1/15,[])
  for(const {bus:q,estacion,pieza} of F.detenidos){
   if(estacion!==s.id||pieza!==s.pieza)continue
   const fin=q.indice>=q.r.paradas.length,r=fin?F.red[q.r.sigue]:q.r,k=r.ruta+r.destino
   if(!llega.has(k)&&l.some(q=>q.ruta+q.destino===k))llega.set(k,i/15)
  }
 }
 for(const q of l){
  if(q.falta>300)continue
  const t=llega.get(q.ruta+q.destino)
  assert.ok(t!==undefined,`${nombre}: ${q.ruta} ${q.destino} no llegó`)
  resumen.push({nombre,ruta:q.ruta,prometido:Math.round(q.falta),real:Math.round(t)})
  assert.ok(Math.abs(t-q.falta)<45+q.falta*.5,`${nombre}: ${q.ruta} prometía ${q.falta.toFixed(0)} s y llegó en ${t.toFixed(0)}`)
 }
}
console.table(resumen)
