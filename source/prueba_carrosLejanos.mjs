// node source/prueba_carrosLejanos.mjs
// Parqueaderos por programa a media distancia (más de 400 m): los carros van en el lote de color de la cuadra, a veinte
// triángulos cada uno, sin una malla por modelo. De cerca siguen las mallas de siempre, con pocos modelos donde el lote
// lo pide. Y lo de Salitre no suma a esa distancia mallas de ladrillo, concreto o adoquín que ya no se distinguen.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {preparar} from './prueba_carga.mjs'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {construirSector,cargar,mats,limpiar}=await preparar(false)
try{
 await (await cargar('autosReales')).prepararAutos()
 const {lotes}=await cargar('cupos'),{Batch}=await cargar('render'),{autoReal}=await cargar('autosReales')
 const lote=async id=>JSON.parse(await readFile(new URL(`../dist/ciudad/parqueo/${id}.json`,import.meta.url)))
 const deLote=g=>{const l=[];g.traverse(o=>{if(o.isInstancedMesh&&o.name.startsWith('Lote de parqueo'))l.push(o)});return l}
 const nombres=g=>{const m=new Map(Object.entries(mats).map(([k,v])=>[v,k])),l=new Set();g.traverse(o=>{if(o.isMesh)l.add(m.get(o.material))});return l}
 let revisados=0
 for(const id of ['-19_21','-15_22']){
  const cerca=await construirSector(id,2),mallas=deLote(cerca),datos=await lote(id)
  const ocupados=datos.flatMap(l=>lotes.get('lote.'+l.id).cupos).filter(c=>c.ocupado)
  assert.ok(ocupados.length>40,id+' sin carros')
  assert.equal(mallas.filter(m=>!m.name.endsWith('sombra')).reduce((s,m)=>s+m.count,0),ocupados.length,id+': carros de cerca')
  assert.ok(mallas.length<=7,`${id}: ${mallas.length} dibujos de carros de cerca`)
  // De lejos se cuentan las caras oscuras de cabina: cuatro por carro, hacia afuera.
  const cara=Batch.prototype.face;let cabinas=0
  Batch.prototype.face=function(m,p,c,...r){
   if(c===0x22282c&&m==='solid'){
    cabinas++
    const auto=ocupados.reduce((a,b)=>Math.hypot(b.x-p[0][0],b.z-p[0][2])<Math.hypot(a.x-p[0][0],a.z-p[0][2])?b:a),{centroZ=0,alto}=autoReal(auto.modelo,false)
    const [A,B,C]=p,u=B.map((v,i)=>v-A[i]),w=C.map((v,i)=>v-A[i]),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]
    const f=.22*autoReal(auto.modelo,false).largo/2+centroZ,g=[0,2].map(i=>p.reduce((s,q)=>s+q[i],0)/4)
    assert.ok(n[0]*(g[0]-auto.x+Math.sin(auto.a)*f)+n[2]*(g[1]-auto.z-Math.cos(auto.a)*f)>0,'cabina al revés')
    assert.ok(Math.max(...p.map(q=>q[1]))<alto+2,'cabina flotando')
   }
   return cara.call(this,m,p,c,...r)
  }
  const lejos=await construirSector(id,1);Batch.prototype.face=cara
  assert.equal(deLote(lejos).length,0,id+': mallas de carros a media distancia')
  assert.equal(cabinas,4*ocupados.length,id+': carros de lejos');revisados+=ocupados.length
 }
 for(const [id,sobra] of [['-19_22',['ladrilloFoto','glass']],['-16_22',['pavers']],['-14_24',['ladrilloFoto','concretoFoto']],['-19_19',['pavers','steel']]]){
  const m=nombres(await construirSector(id,1));for(const k of sobra)assert.ok(!m.has(k),`${id}: malla de ${k} a media distancia`)
 }
 console.log('Carros lejanos: '+revisados+' revisados en dos lotes; cuatro cuadras sin mallas de sobra a media distancia')
}finally{await limpiar()}
