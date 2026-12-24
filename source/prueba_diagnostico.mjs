import {registro} from '../dist/diagnostico.js'
import assert from 'node:assert/strict'
const d=registro(),p={x:235,z:-101,v:10},web='https://bogota.test'
d.cuadro(100,p)
d.medir('Movimiento',103)
d.medir('Cuadras',115)
d.fin(22)
d.espera()
d.evento('datos','1_0')
d.cuadro(180,p)
d.pausa();d.cuadro(95000,p)
d.fin(7)
d.cuadro(95016,p)
const e={name:web+'/ciudad/1_0.bin?v=1',startTime:92,responseStart:107,responseEnd:144,transferSize:1200,encodedBodySize:900}
d.recurso(e,web)
d.recurso({...e,name:web+'/calle/16sur.bin',transferSize:0,responseEnd:201},web)
d.recurso({...e,name:'https://otro.test/mapa.bin'},web)
d.recurso({...e,name:web+'/sala?jugador=x'},web)
const r=d.resultado()
assert.deepEqual(r.bucleMs,{p50:7,p95:22,p99:22})
assert.equal(r.p50,16)
assert.equal(r.p99,80)
assert.equal(r.cuadrosTotales,2)
assert.equal(r.picos50ms,1)
assert.equal(r.esperaMovimientoMs,80)
assert.equal(r.cuadros[0].fase,'Cuadras')
assert.equal(r.cuadros[0].mayorMs,12)
assert.deepEqual(r.cuadros[0].terminaron,['/ciudad/1_0.bin'])
assert.deepEqual(r.recursos.map(e=>e.cache),[false,true])
assert.equal(r.sectores[0].id,'1_0')
for(let i=0;i<19000;i++)d.cuadro(95032+16*i,p)
assert.equal(d.resultado().muestraP99,18000)
assert.equal(d.resultado().p99,16)
assert.equal(d.resultado().bucleMs.p99,0)
console.log('Registro de red, solapamiento con frames, pausas, privacidad y límite de memoria verificados.')

// La medición del dibujo debe coexistir con el pase de sombra gradual,
// conservar la métrica original y restaurar los métodos ante un fallo.
{
 const tiempos=registro()
 tiempos.cuadro(100,p)
 tiempos.medir('Escena',103)
 tiempos.detalle('Entorno',108)
 tiempos.detalle('Cubo',118)
 tiempos.medir('Reflejos',118)
 tiempos.medir('Sombras',119)
 tiempos.medir('Actualizar sol',120)
 tiempos.detalle('Encuadre',121)
 tiempos.medir('Dibujo',129)
 tiempos.fin(29)
 tiempos.cuadro(151,p)
 const [q]=tiempos.resultado().cuadros
 assert.equal(q.fase,'Reflejos')
 assert.equal(q.mayorMs,15)
 assert.deepEqual(q.detalleMs,{Entorno:5,Cubo:10,Encuadre:2})
 const entrada=performance.now()
 tiempos.pausa();tiempos.cuadro(entrada,p)
 const r={info:{programs:[]},shadowMap:{render(){assert.equal(this,r.shadowMap)}},
  renderBufferDirect(...args){assert.equal(this,r);assert.equal(args.length,6);return 17}}
 const sombra=r.shadowMap.render,directo=r.renderBufferDirect
 assert.throws(()=>tiempos.detalle.vista(r,()=>{
  r.shadowMap.render()
  assert.equal(r.renderBufferDirect({}, {},{attributes:{}},{},{},null),17)
  r.info.programs.push({})
  throw new Error('fallo de dibujo')
 }),/fallo de dibujo/)
 assert.equal(r.shadowMap.render,sombra)
 assert.equal(r.renderBufferDirect,directo)
 tiempos.cuadro(entrada+54,p)
 const ultimo=tiempos.resultado().cuadros.at(-1)
 assert.equal(ultimo.cambioProgramas,1)
 for(const k of ['Lista y atributos','Mapa de sombras','Vista'])assert.ok(ultimo.detalleMs[k]>=0)
}

{
 const d=registro(),tarea={startTime:110,duration:19,invokerType:'user-callback',invoker:'privado'}
 const evento={startTime:100,duration:72,blockingDuration:16,renderStart:132,styleAndLayoutStart:157,
  scripts:[{...tarea,sourceURL:web+'/juego.js?privado'},{...tarea,sourceURL:'https://privado.test/f.js'},
   {...tarea,sourceURL:web+'/privado/script.js'}, {...tarea,sourceURL:'privado'}]}
 for(let i=0;i<300;i++)d.animacion({...evento,startTime:i},web)
 const salida=d.resultado().animacionesLargas
 assert.equal(salida.length,250)
 assert.equal(salida[0].t,50)
 assert.deepEqual(salida[0].scripts.map(s=>s.modulo),['/juego.js',null,null,null])
 assert.ok(!JSON.stringify(salida).includes('privado'))
}
