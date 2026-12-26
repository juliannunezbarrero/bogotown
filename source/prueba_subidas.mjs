// node source/prueba_subidas.mjs
// Subida por tramos: cada atributo llega a la GPU en partes fuera de draw y,
// cuando Three crea su buffer, se copia dentro de la GPU sin transferir datos.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {repartirSubidas} from '../dist/subidas.js'
import {soltarAlSubir,plegarAlSubir} from '../dist/soltar.js'

const vivos=new Set(),domElement=new EventTarget(),llamadas=[]
const gl={
 COPY_WRITE_BUFFER:36663,COPY_READ_BUFFER:36662,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,
 STATIC_DRAW:35044,VERTEX_ARRAY_BINDING:34229,vao:'vao de Three',enlaces:{},
 createBuffer(){const b={tipo:null};vivos.add(b);return b},
 deleteBuffer(b){vivos.delete(b)},
 getParameter(k){assert.equal(k,this.VERTEX_ARRAY_BINDING);return this.vao},
 bindVertexArray(v){this.vao=v},
 bindBuffer(destino,b){
  if(destino===this.ELEMENT_ARRAY_BUFFER&&b&&!this.tres)assert.equal(this.vao,null,'nunca tocar el VAO de Three')
  if(b&&!b.tipo&&destino!==this.COPY_READ_BUFFER&&destino!==this.COPY_WRITE_BUFFER)b.tipo=destino
  this.enlaces[destino]=b
 },
 bufferData(destino,fuente,uso){
  const b=this.enlaces[destino]
  if(typeof fuente==='number'){b.datos=new Uint8Array(fuente);llamadas.push(['reserva',fuente]);return}
  b.datos=new Uint8Array(fuente.buffer.slice(fuente.byteOffset,fuente.byteOffset+fuente.byteLength))
  llamadas.push(['datos',fuente.byteLength])
 },
 bufferSubData(destino,desde,fuente,offset=0,n=fuente.length){
  const k=fuente.BYTES_PER_ELEMENT,b=this.enlaces[destino]
  assert.ok(n*k<=1024*1024,'tramo de más de 1 MiB')
  b.datos.set(new Uint8Array(fuente.buffer,fuente.byteOffset+offset*k,n*k),desde)
  llamadas.push(['tramo',n*k])
 },
 copyBufferSubData(a,b,x,y,n){
  const o=this.enlaces[a],d=this.enlaces[b]
  if(o.tipo===this.ELEMENT_ARRAY_BUFFER||d.tipo===this.ELEMENT_ARRAY_BUFFER)assert.equal(o.tipo,d.tipo,'índices con índices')
  d.datos.set(o.datos.subarray(x,x+n),y)
  llamadas.push(['copia',n])
 },
 isContextLost:()=>false
}
const scene=new T.Scene()
const q=repartirSubidas(T,scene,{getContext:()=>gl,domElement})
const geo=n=>{
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3).map((_,i)=>i%97),3))
 g.setIndex(new T.BufferAttribute(new Uint32Array(n).map((_,i)=>n-1-i),1))
 return g
}
// Three crea el buffer como en WebGLAttributes.createBuffer.
function tresSube(atributo,destino){
 const b=gl.createBuffer()
 gl.tres=true
 try{gl.bindBuffer(destino,b);gl.bufferData(destino,atributo.array,atributo.usage)}finally{gl.tres=false}
 return b
}
// 1. Dentro de una tarea por turnos: tramos de 256 KiB y copia en la GPU.
{
 const g=geo(200000),pos=g.attributes.position
 let pasos=0
 for(const _ of q.subir([g]))pasos++
 assert.ok(pasos>=Math.ceil(pos.array.byteLength/262144),'cede entre tramos')
 assert.ok(q.lista(g))
 llamadas.length=0
 const b=tresSube(pos,gl.ARRAY_BUFFER)
 assert.deepEqual(llamadas.map(l=>l[0]),['reserva','copia'],'Three no transfiere datos')
 assert.deepEqual(b.datos,new Uint8Array(pos.array.buffer))
 gl.vao='otro vao';llamadas.length=0
 const i=tresSube(g.index,gl.ELEMENT_ARRAY_BUFFER)
 // Three crea el índice con la pasada abierta: copiarlo en la GPU la cerraría.
 assert.deepEqual(llamadas.map(l=>l[0]),['datos'],'un índice normal no se copia en pleno dibujo')
 assert.deepEqual(i.datos,new Uint8Array(g.index.array.buffer))
 assert.equal(gl.vao,'otro vao')
 vivos.delete(b);vivos.delete(i)
 assert.equal(vivos.size,0,'los buffers de paso se liberan al copiarse')
}
// 2. En segundo plano: como máximo 1,5 MiB por cuadro y copia parcial.
{
 const g=geo(500000),pos=g.attributes.position
 q.encolar(null,g)
 llamadas.length=0
 q.comenzar()
 assert.ok(llamadas.filter(l=>l[0]==='tramo').reduce((s,l)=>s+l[1],0)<=1536*1024)
 llamadas.length=0
 // La cola empieza por el índice (2 MiB): quedó a medias.
 const b=tresSube(g.index,gl.ELEMENT_ARRAY_BUFFER)
 assert.deepEqual(llamadas.map(l=>l[0]),['reserva','copia','tramo'],'el resto sube como siempre')
 assert.deepEqual(b.datos,new Uint8Array(g.index.array.buffer))
 vivos.delete(b)
 g.dispose()
 assert.equal(vivos.size,0,'al liberar la geometría se borra lo que quedaba')
}
// 3. Un atributo que cambia después de subirse vuelve al camino de Three.
{
 const g=geo(50000),pos=g.attributes.position
 for(const _ of q.subir([g]));
 pos.array[0]=123;pos.needsUpdate=true
 llamadas.length=0
 const b=tresSube(pos,gl.ARRAY_BUFFER)
 assert.deepEqual(llamadas.map(l=>l[0]),['datos'])
 assert.equal(new Float32Array(b.datos.buffer)[0],123)
 vivos.delete(b);g.dispose()
}
// 5. Lo que su dueño sabe rehacer se suelta de JavaScript al terminar de subir, antes de que Three lo pida, y llega igual.
{
 const g=geo(50000),pos=g.attributes.position,antes=new Uint8Array(pos.array.buffer.slice(0)),cuenta=pos.count
 soltarAlSubir(T,g)
 q.encolar(null,g)
 while(!q.lista(g)){assert.equal(pos.array.length,cuenta*3,'a medio subir no se suelta');q.comenzar()}
 assert.equal(pos.array.length,0,'ya no ocupa JavaScript');assert.equal(pos.count,cuenta)
 assert.ok(q.lista(g))
 llamadas.length=0
 const b=tresSube(pos,gl.ARRAY_BUFFER)
 assert.deepEqual(llamadas.map(l=>l[0]),['reserva','copia'])
 assert.deepEqual(b.datos,antes)
 // El índice espera al primer dibujo: lo suelta Three al subirlo.
 assert.equal(g.index.array.length,50000);g.index.onUploadCallback();assert.equal(g.index.array.length,0)
 assert.ok(g.index.array instanceof Uint32Array)
 vivos.delete(b);g.dispose()
 assert.equal(vivos.size,0)
}
// 6. Normal y color de una cuadra quedan plegados al terminar de subir. Three recibe los mismos bytes, copiados en la GPU, y al
// perder los gráficos los vuelve a pedir idénticos, los haya dibujado ya o no.
for(const dibujada of [true,false]){
 const g=geo(50000),n=50000
 const caras=(Tipo,w,k)=>new Tipo(n*w).map((_,i)=>Math.floor(i/w/4)%k*(i%w+1))
 g.setAttribute('normal',new T.BufferAttribute(caras(Int16Array,4,6),4,true))
 g.setAttribute('color',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(caras(Uint16Array,4,90),4),3,0,true))
 const {normal,color,position}=g.attributes,fuentes=[normal,color.data],antes=fuentes.map(f=>f.array.slice())
 // La cola pudo subirlos antes de marcarlos.
 q.encolar(null,g);while(!q.lista(g))q.comenzar()
 assert.ok(fuentes.every(f=>f.array.length))
 plegarAlSubir(T,{geometry:g});for(const _ of q.subir([g]));
 assert.deepEqual(fuentes.map(f=>f.array.length),[0,0]);assert.equal(position.array.length,n*3)
 for(const f of fuentes)assert.ok(f.plegado.valores.byteLength+f.plegado.veces.byteLength<n*8*.4)
 assert.ok(q.lista(g))
 if(dibujada)for(const [i,f] of fuentes.entries()){
  llamadas.length=0;const b=tresSube(f,gl.ARRAY_BUFFER);assert.deepEqual(llamadas.map(l=>l[0]),['reserva','copia'])
  assert.deepEqual(b.datos,new Uint8Array(antes[i].buffer))
 }
 q.encolar(null,g);assert.ok(q.lista(g),'no se vuelve a registrar')
 domElement.dispatchEvent(new Event('webglcontextlost'))
 for(const [i,f] of fuentes.entries())assert.deepEqual(tresSube(f,gl.ARRAY_BUFFER).datos,new Uint8Array(antes[i].buffer))
 g.dispose();vivos.clear()
}
// 4. Atributos dinámicos y pequeños: no se tocan. Pérdida de contexto.
{
 const g=geo(50000)
 g.attributes.position.setUsage(T.DynamicDrawUsage)
 const chico=geo(100)
 for(const _ of q.subir([g,chico]));
 assert.equal(vivos.size,0,'ni el índice, que llega con el dibujo')
 domElement.dispatchEvent(new Event('webglcontextlost'))
 llamadas.length=0
 const b=tresSube(g.index,gl.ELEMENT_ARRAY_BUFFER)
 assert.deepEqual(llamadas.map(l=>l[0]),['datos'])
}
console.log('Subidas por tramos: copia en la GPU, índices, resto, cambios, liberación y contexto correctos.')
