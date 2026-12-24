// node source/prueba_tamano.mjs
// Contar reservas y comprobar el recorte sin exigir una GPU de prueba.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {readFile} from 'node:fs/promises'
import {film} from '../dist/film.js'
import {resolucion} from '../dist/escala.js'
const s=await readFile(new URL('../dist/render.js',import.meta.url),'utf8')
const inicio=s.indexOf('export function resize()')
const fin=s.indexOf('resize();window',inicio)
assert.ok(inicio>0&&fin>inicio)
const invocar=Function('T','camera','renderer','escala','mirror','mobile','innerWidth','innerHeight','devicePixelRatio','angular','ahorro',
 'const encuadre=0,limiteTextura=16384,maxVistaX=16384,maxVistaY=16384;'+s.slice(inicio,fin).replace('export function','function')+';resize()')
function prueba(movil,w,h,dpr){
 const camera=new T.PerspectiveCamera(71,w/h,.085,17000)
 const sun=new T.DirectionalLight()
 const escena=new T.Scene(),mirror=new T.WebGLRenderTarget(2,2)
 let consultas=0,redimensiones=0,descartados=0,destino=null,ok=true
 let ratio=1,x=300,y=150,domElement={width:300,height:150}
 const destinos=new Set(),vistos=new Set()
 const gl={FRAMEBUFFER:1,FRAMEBUFFER_COMPLETE:2,checkFramebufferStatus(f){
  assert.equal(f,1);consultas++;return ok?2:0
 }}
 const renderer={
  domElement,extensions:{has:()=>true},getContext:()=>gl,
  getSize:v=>v.set(x,y),getPixelRatio:()=>ratio,
  setDrawingBufferSize(a,b,r){
   redimensiones++;x=a;y=b;ratio=r
   domElement.width=Math.floor(x*r);domElement.height=Math.floor(y*r)
  },
  getRenderTarget:()=>destino,
  setRenderTarget(v){
   if(v&&!destinos.has(v)){
    v.addEventListener('dispose',()=>descartados++)
    destinos.add(v)
   }
   destino=v
  },
  render(o){
   const {width:a,height:b}=domElement
   if(destino){
    assert.ok(destino.width>=a&&destino.height>=b)
    assert.deepEqual(destino.viewport.toArray(),[0,0,a,b])
    assert.deepEqual(destino.scissor.toArray(),[0,0,a,b])
    assert.equal(destino.scissorTest,destino.width!==a||destino.height!==b)
   }
   if(o===escena)return
   const u=o.children[0].material.uniforms
   assert.deepEqual(u.stepUV.value.toArray(),[1/a,1/b])
   const reserva=u.frameTex?.value??u.imagen.value
   const {width:W,height:H}=reserva.image
   assert.deepEqual(u.marcoUV.value.toArray(),[a/W,b/H,(a-.5)/W,(b-.5)/H])
   if(!destino)return
   assert.equal(u.valido.value,Number(vistos.has(a)))
  }
 }
 const vista=film(renderer,camera,movil,sun)
 let ahorro=false
 const cambiar=()=>invocar(T,camera,renderer,e,mirror,movil,w,h,dpr,false,ahorro)
 const e=resolucion(false,movil,cambiar)
 function presentar(){
  const a=domElement.width
  vistos.clear()
  vista(escena,0)
  vistos.add(a)
  vista(escena,0)
  assert.equal(destino,null)
  assert.ok(vista.activo)
 }
 cambiar()
 presentar()
 for(let i=0;i<5;i++)invocar(T,camera,renderer,e,mirror,movil,w,h,dpr,!!(i%2))
 assert.equal(redimensiones,1)
 // Recorrer los cuatro niveles y volver dos veces. La reserva no cambia.
 for(let j=0;j<2;j++)for(const ms of [57,16.67])for(let i=0;i<3;i++){
  const inicio=redimensiones
  for(let k=0;k<1000&&inicio===redimensiones;k++)e.medir(ms)
  assert.equal(redimensiones,inicio+1)
  presentar()
 }
 assert.equal(redimensiones,13)
 assert.equal(consultas,2)
 assert.equal(destinos.size,3)
 assert.equal(descartados,0)
 const estable={movil,redimensiones,consultas,destinos:destinos.size,descartados}
 ;[w,h]=[h,w]
 cambiar();presentar()
 assert.equal(consultas,4)
 assert.equal(descartados,3)
 vista.activar(false)
 vista(escena,0)
 assert.ok(!vista.activo)
 ok=false;vista.activar(true);vista(escena,0)
 assert.ok(!vista.activo)
 assert.equal(destino,null)
 ahorro=true
 cambiar()
 assert.ok(domElement.width*domElement.height<=1250000)
 e.fijar(true)
 assert.equal(domElement.width,Math.floor(w*dpr))
 assert.equal(domElement.height,Math.floor(h*dpr))
 for(let i=0;i<500;i++)e.medir(40)
 assert.equal(ratio,dpr)
 e.fijar(false)
 assert.ok(ratio<dpr)
 return estable
}
console.log('Tamaños, reserva, recorte y respaldo espacial verificados.',
 prueba(true,442,775,3),prueba(false,1728,997,2))
