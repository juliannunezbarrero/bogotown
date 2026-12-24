import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

// Aislar el recorrido del terreno y las texturas que requieren navegador.
const fuente=readFileSync(new URL('../dist/prueba.js',import.meta.url),'utf8')
const modulo=fuente.replace(/^import .*$/gm,'')+'\nconst cubosPintados=0,resumenCarga=()=>"CPU"'
const {perfilGPU,prueba}=await import('data:text/javascript;base64,'+Buffer.from(modulo).toString('base64'))

function contexto(){
 let activa=null,id=0
 const gl={
  vivas:new Set(),listas:true,disjoint:false,perdido:false,
  QUERY_RESULT_AVAILABLE:1,QUERY_RESULT:2,CURRENT_QUERY:3,
  getExtension:n=>n==='EXT_disjoint_timer_query_webgl2'?{TIME_ELAPSED_EXT:4,GPU_DISJOINT_EXT:5}:null,
  getQuery:()=>activa,isContextLost:()=>gl.perdido,
  createQuery(){const q={id:id++};gl.vivas.add(q);return q},
  beginQuery(t,q){assert.equal(t,4);assert.equal(activa,null);activa=q},
  endQuery(){assert.ok(activa);activa=null},
  deleteQuery(q){assert.notEqual(q,activa);assert.ok(gl.vivas.delete(q))},
  getParameter(t){assert.equal(t,5);const r=gl.disjoint;gl.disjoint=false;return r},
  getQueryParameter(q,t){
   if(t===1)return gl.listas
   assert.ok(gl.listas);assert.equal(t,2)
   return (q.id+1)*1e6
  }
 }
 return gl
}
const fases=['Movimiento','Cuadras','Calle','Escena','Reflejos','Sombras','Dibujo']
function cuadro(gpu){for(const f of fases)gpu.fase(f)}

test('espera sin leer resultados pendientes y limita la cola a ocho cuadros',()=>{
 const gl=contexto(),gpu=perfilGPU(gl)
 gl.listas=false
 for(let i=0;i<20;i++)cuadro(gpu)
 assert.equal(gl.vivas.size,24)
 assert.match(gpu.resultado(),/sin muestras/)
 gl.listas=true
 const r=gpu.resultado()
 assert.match(r,/8 cuadros/)
 assert.match(r,/Reflejos  10,00 \/ 22,00/)
 assert.match(r,/Sombra móvil  11,00 \/ 23,00/)
 assert.match(r,/Vista y filtros  12,00 \/ 24,00/)
 assert.equal(gl.vivas.size,0)
})
test('descarta las muestras pendientes al invalidarse el reloj',()=>{
 const gl=contexto(),gpu=perfilGPU(gl)
 cuadro(gpu);gl.disjoint=true
 assert.match(gpu.resultado(),/sin muestras/)
 cuadro(gpu)
 assert.match(gpu.resultado(),/Reflejos  4,00/)
 gpu.limpiar()
 assert.match(gpu.resultado(),/sin muestras/)
})
test('cancelación, pérdida de contexto y ausencia de extensión',()=>{
 const gl=contexto(),gpu=perfilGPU(gl)
 gpu.fase('Escena');gpu.limpiar()
 assert.equal(gl.vivas.size,0)
 cuadro(gpu);gl.perdido=true;cuadro(gpu)
 assert.equal(gl.vivas.size,0)
 assert.match(gpu.resultado(),/contexto perdido/)
 assert.match(perfilGPU({getExtension:()=>null}).resultado(),/no disponible/)
})
test('recorrido completo con reloj simulado, con y sin gpu=1',t=>{
 const gl=contexto(),salida={classList:{add(){},remove(){}}}
 const navegador={addEventListener(){},documentElement:{dataset:{version:'test'}}}
 for(const nombre of ['window','document','location'])globalThis[nombre]=navegador
 t.after(()=>{for(const nombre of ['window','document','location'])delete globalThis[nombre]})
 for(const activo of [false,true]){
  navegador.search=activo?'?gpu=1':''
  const renderer={domElement:{width:800,height:600},extensions:{has:()=>false},getContext(){assert.ok(activo);return gl}}
  const ruta=prueba(renderer,salida,{},()=>{},true)
  for(let ms=1000;ms<=47000;ms+=1000){
   ruta(ms)
   for(const f of fases)ruta.medir?.(f,ms)
   ruta.registrar?.(5)
  }
  assert.equal(salida.textContent.includes('GPU ms · P50 / P95 · 40 cuadros'),activo)
  assert.equal(gl.vivas.size,0)
 }
})

test('ignora reloj absoluto espurio aunque disjoint sea falso',()=>{
 const gl=contexto(),gpu=perfilGPU(gl),leer=gl.getQueryParameter
 gl.getQueryParameter=(q,t)=>q.id===0&&t===gl.QUERY_RESULT?3014246748870:leer(q,t)
 cuadro(gpu);cuadro(gpu)
 const r=gpu.resultado()
 assert.match(r,/Reflejos  4,00 \/ 4,00/)
 assert.match(r,/Sombra móvil  5,00 \/ 5,00/)
 assert.equal(gl.vivas.size,0)
})

test('una lectura nula invalida la terna sin introducir un cero falso',()=>{
 const gl=contexto(),gpu=perfilGPU(gl),leer=gl.getQueryParameter
 gl.getQueryParameter=(q,t)=>q.id===1&&t===gl.QUERY_RESULT?null:leer(q,t)
 cuadro(gpu);cuadro(gpu)
 const r=gpu.resultado()
 assert.match(r,/Reflejos  4,00 \/ 4,00/)
 assert.match(r,/Sombra móvil  5,00 \/ 5,00/)
 assert.match(r,/Vista y filtros  6,00 \/ 6,00/)
 assert.equal(gl.vivas.size,0)
})

test('descarta etapas fuera de orden y no interfiere con una consulta ajena',()=>{
 const gl=contexto(),gpu=perfilGPU(gl)
 for(const f of ['Escena','Sombras','Reflejos','Dibujo'])gpu.fase(f)
 assert.match(gpu.resultado(),/sin muestras/)
 assert.equal(gl.vivas.size,0)
 const otra=gl.createQuery()
 gl.beginQuery(4,otra)
 cuadro(gpu)
 assert.equal(gl.getQuery(),otra)
 gl.endQuery()
 gl.deleteQuery(otra)
 cuadro(gpu)
 assert.match(gpu.resultado(),/GPU ms/)
 assert.equal(gl.vivas.size,0)
})

test('la vista con actualización solar reutiliza sólo las ternas marcadas y válidas',()=>{
 const gl=contexto(),gpu=perfilGPU(gl)
 function solar(){
  for(const f of ['Escena','Reflejos','Sombras','Actualizar sol','Dibujo'])gpu.fase(f)
 }
 cuadro(gpu);solar();cuadro(gpu);solar();cuadro(gpu)
 assert.ok(gpu.resultado().includes('Vista al actualizar sol (2)  6,00 / 12,00'))
 gpu.limpiar()
 solar();gl.disjoint=true;cuadro(gpu)
 assert.doesNotMatch(gpu.resultado(),/actualizar sol/)
 assert.equal(gl.vivas.size,0)
})

test('informe de 40 s separa la GPU de filtros y escena y registra cambios de resolución',t=>{
 const gl=contexto(),n=new EventTarget()
 Object.assign(n,{search:'?gpu=1',documentElement:{dataset:{version:'test'}}})
 for(const k of ['window','document','location'])globalThis[k]=n
 t.after(()=>{for(const k of ['window','document','location'])delete globalThis[k]})
 const renderer={domElement:{width:900,height:600},extensions:{has:()=>true},getContext:()=>gl}
 const informe={detalle(){},completo(){this.listo=true}}
 const tick=prueba(renderer,{classList:{add(){},remove(){}}},{},()=>{},true,informe)
 tick(1)
 for(let i=0;i<=40;i++){
  if(i===20)renderer.domElement.width=800
  let ms=6001+i*1000
  tick(ms)
  if(i===40)break
  for(const f of fases){
   if(f==='Dibujo')informe.detalle.filtro()
   tick.medir(f,++ms)
  }
  tick.registrar(7)
 }
 assert.ok(informe.listo)
 const r=JSON.parse(JSON.stringify(informe.recorrido))
 assert.equal(r.cuadrosMs.n,40)
 assert.equal(r.gpuMs.Vista.p99,159)
 assert.equal(r.gpuMs.Filtros.p99,160)
 assert.deepEqual(r.resoluciones.map(v=>v.ancho),[900,800])
 assert.equal(r.hiloMs.p99,7)
 assert.equal(gl.vivas.size,0)
})
