// node source/prueba_turnos.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {preparar} from './prueba_carga.mjs'
import {encuadre} from '../dist/encuadre.js'

const fuente=await readFile(new URL('../dist/ciudad.js',import.meta.url),'utf8')
// Ejecutar el planificador con un generador y reloj deterministas. El mismo
// paso cuesta 0,25 ms en cada modalidad. Una cuadra real se verifica abajo.
const reloj={now:()=>tiempo}
let tiempo=0,pasos=0
const citas=[]
function* construir(){while(pasos<200){tiempo+=.25;pasos++;yield}}
const obtener=Function('construir','performance','requestIdleCallback','T','scene','renderer','registrar',`
 const montarPostes=()=>{}
 const {min,max,abs,hypot,floor}=Math,mobile=true,telefono=false,R={cargar:406,medio:214,fino:88,armado:1}
 ${fuente.slice(fuente.indexOf('const radio=mobile?')).replace('export function sectores','function sectores')
 .replace('return {actualizar,centrar,pintar,listo',`return {sembrar(i,j=0,x=0,z=0){
  tarea?.pasos.return()
  tarea=null
  const id=i+'_'+j
  cache.set(id,[])
  objetivos=[{i,j,id,n:2,d:80}]
  pendientes=true;proximo=1e6;ultimoX=x;ultimoZ=z
 },actualizar,centrar,pintar,listo`)}
 return sectores()
`)
for(const ocio of [undefined,cb=>citas.push(cb)]){
 pasos=tiempo=0
 let altas=0
 const sector=obtener(construir,reloj,ocio,{Group:class{}},{add(){altas++}},{shadowMap:{}},()=>{})
 sector.sembrar(1)
 sector.actualizar(0,0,false,4.8)
 const primero=pasos
 assert.ok(primero>0&&primero<18)
 if(ocio){
  sector.actualizar(0,0,false,4.8)
  assert.equal(citas.length,1)
  sector.sembrar(2)
  sector.actualizar(0,0,false,4.8)
  const limite=pasos
  citas.shift()({timeRemaining:()=>5})
  assert.equal(limite,pasos,'Una cita antigua avanzó otra cuadra')
  citas.shift()({timeRemaining:()=>2.5})
  assert.equal(limite,pasos,'Sin tiempo libre')
  sector.actualizar(0,0,false,4.8)
  const antes=pasos
  citas.shift()({timeRemaining:()=>5})
  assert.ok(pasos>antes&&pasos-antes<=3)
 }
 sector.sembrar(0)
 const base=pasos
 sector.actualizar(0,0,false,4.8)
 assert.ok(pasos-base>primero,'Cerca del jugador se debe recuperar el turno completo')
 assert.equal(citas.length,0)
 assert.equal(altas,0)
 for(let i=0;i<15&&!altas;i++)sector.actualizar(0,0,false,4.8)
 assert.equal(altas,1)
}
// Las fachadas más densas se reparten antes de llegar. Cerca del borde,
// el presupuesto vuelve a ser el de cualquier otro sector.
function medirTurno(i,j,distancia){
 pasos=tiempo=0
 const x=i*256-128-distancia,z=j*256-115
 const sector=obtener(construir,reloj,undefined,{Group:class{}},{add(){}},{shadowMap:{}},()=>{})
 sector.sembrar(i,j,x,z)
 sector.actualizar(x,z,false,4.8)
 return pasos
}
for(const [i,j] of [[1,4],[2,4],[1,5],[2,5],[4,5]]){
 assert.ok(medirTurno(i,j,75)<medirTurno(3,5,75))
 assert.equal(medirTurno(i,j,30),medirTurno(3,5,30))
}
const {T,scene,cargar,construirSector,limpiar}=await preparar()
try{
 const {Batch}=await cargar('render')
 const lote=n=>{
  const b=new Batch(new T.Group(),false)
  b.face('road',Array.from({length:n},(_,i)=>[i,i+1,2*i]),0xabcdef,new Float32Array(n*2))
  return b.finish().children[0].geometry
 }
 const vivas=[16,31,128,417].map(lote)
 const originales=vivas.map(g=>g.clone())
 for(let i=1;i<260;i++)lote(i+2).dispose()
 vivas.forEach((g,i)=>{
  const p=g.attributes.position
  assert.equal(p.getX(p.count-1),[15,30,127,416][i])
  for(const k in g.attributes)assert.deepEqual(g.attributes[k].array,originales[i].attributes[k].array)
  assert.deepEqual(g.index.array,originales[i].index.array)
 })
 const cam=new T.PerspectiveCamera(83,9/16,.085,17000)
 const corte=encuadre(T,scene,cam,true),anticipar=scene.userData.prepararEncuadre
 let pasosCaja=0
 scene.userData.prepararEncuadre=function*(sector){
  assert.equal(sector.parent,null)
  for(const _ of anticipar(sector)){pasosCaja++;yield}
 }
 const g=await construirSector('2_0',2)
 assert.ok(pasosCaja>g.children.length)
 scene.add(g);scene.updateMatrixWorld()
 const referencia=new T.Scene(),otro=encuadre(T,referencia,cam,true)
 const copia=new T.Group()
 copia.userData.calleFija=true
 for(const o of g.children)copia.add(o.clone())
 referencia.add(copia);referencia.updateMatrixWorld()
 for(let i=0;i<36;i++){
  cam.position.set(420,4,-140);cam.rotation.y=i*Math.PI/18;cam.updateMatrixWorld()
  corte.excluir(false);otro.excluir(false)
  g.children.forEach((o,j)=>{
   const par=referencia.children[0].children[j]
   assert.equal(o.visible,par.visible)
   assert.deepEqual(o.geometry.drawRange,par.geometry.drawRange)
   assert.deepEqual(o.geometry.index.array,par.geometry.index.array)
  })
  corte.restaurar();otro.restaurar()
 }
 console.log({pasosCaja,giros:36,turnos:true,reservas:true})
}finally{await limpiar()}
