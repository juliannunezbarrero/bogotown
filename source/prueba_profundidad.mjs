// node source/prueba_profundidad.mjs
// La vista principal guarda la profundidad al revés. Comprueba la cuenta, la precisión
// que se gana de lejos y que todo quede como estaba al terminar.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
import {profundidadInvertida} from '../dist/profundidad.js'
const llamadas=[]
const z={reves:false,borrado:1,setClear(v){this.borrado=this.reves?1-v:v},setReversed(v){this.reves=v;this.setClear(this.borrado);llamadas.push('reves '+v)},getReversed(){return this.reves}}
const orden={opaco:null,claro:null}
const gl={polygonOffset:(f,u)=>llamadas.push(`calca ${f} ${u}`)}
let sombraConReves=null
const renderer={extensions:{get:n=>n==='EXT_clip_control'?{}:null},state:{buffers:{depth:z}},getContext:()=>gl,
 shadowMap:{render(){sombraConReves=z.reves}},setOpaqueSort:f=>orden.opaco=f,setTransparentSort:f=>orden.claro=f}
const pintar=profundidadInvertida(T,renderer),cam=new T.PerspectiveCamera(71,1.7,.085,26000)
assert.ok(pintar)
const antes=cam.projectionMatrix.clone(),lectura=d=>cam.near*cam.far/(cam.near-d*(cam.near-cam.far))
let peorReves=0,peorDirecta=0
pintar(cam,()=>{
 assert.ok(z.reves);assert.equal(z.borrado,0,'Se borra a lo más lejano');assert.equal(z.getReversed(),false,'three no debe compilar otra variante')
 for(const m of [.2,3,80,600,1500,8000]){
  const p=new T.Vector4(0,0,-m,1).applyMatrix4(cam.projectionMatrix),d=Math.fround(p.z/p.w)
  assert.ok(d>=0&&d<=1)
  // Los sombreadores usan la misma fórmula con los planos intercambiados.
  assert.ok(Math.abs(lectura(d)/m-1)<1e-5,m+' m')
  if(m===1500){
   const q=Math.fround(d);let sig=new Float32Array([q]);new Uint32Array(sig.buffer)[0]--
   peorReves=lectura(sig[0])-lectura(q)
   const paso=2**-24,D=cam.far*(m-cam.near)/(m*(cam.far-cam.near)),l=v=>cam.near*cam.far/(cam.far-v*(cam.far-cam.near))
   peorDirecta=l(D+paso)-l(D)
  }
 }
 assert.ok(orden.opaco({z:.9,material:{id:1}},{z:.1,material:{id:1}})<0,'Lo cercano primero')
 assert.ok(orden.claro({z:.9,material:{id:1}},{z:.1,material:{id:1}})>0,'Lo transparente, de atrás hacia adelante')
 gl.polygonOffset(-2,-4);assert.equal(llamadas.at(-1),'calca 2 4')
 renderer.shadowMap.render();assert.equal(sombraConReves,false,'El sol conserva la convención corriente');assert.ok(z.reves)
})
assert.ok(peorDirecta>1&&peorReves<.001,`A 1,5 km: ${peorDirecta.toFixed(2)} m antes, ${(peorReves*1000).toFixed(3)} mm ahora`)
assert.equal(z.borrado,1);assert.ok(!z.reves&&orden.opaco===null&&orden.claro===null&&cam.projectionMatrix.equals(antes))
assert.throws(()=>pintar(cam,()=>{throw Error('x')}));assert.ok(!z.reves&&cam.projectionMatrix.equals(antes))
assert.equal(profundidadInvertida(T,{extensions:{get:()=>null}}),null,'Sin la extensión, como siempre')
// El fondo dibujado como geometría debe caer en el lado lejano de las dos convenciones.
for(const f of ['nubes.js','nubesPlanas.js']){const s=readFileSync(new URL('../dist/'+f,import.meta.url),'utf8');assert.ok(!s.includes('.xyww;')||s.includes('projectionMatrix[2][2]>-.5'),f)}
console.log(`Profundidad: a 1,5 km distingue ${(peorReves*1000).toFixed(2)} mm (antes ${peorDirecta.toFixed(2)} m)`)
