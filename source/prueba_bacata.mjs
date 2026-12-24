import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye} from '../dist/bacata.js'
import {altura,cargarPagina} from '../dist/relieve.js'

const archivo=p=>readFile(new URL('../dist/'+p,import.meta.url))
globalThis.fetch=async p=>new Response(await archivo(p))
const id='7_32'
const datos=JSON.parse(gunzipSync(await archivo('ciudad/urbana/'+id+'.bin')))
assert.deepEqual(datos[1].map(p=>p[0]).filter(p=>sustituye(p,id)),[2220615188])
assert.equal(sustituye(2220615188,'7_33'),false)
assert.equal([...dibujar(null,{id:'7_33'},2,null,null)].length,0)
for(const x of [1875,1900,1925,1950])for(const z of [7940,7975,8010,8035])await cargarPagina(x,z)

const ox=1884.45,oz=7949.1,giro=.068
const base=altura(ox+54-giro*41,oz+41+giro*54)
function local(x,z){
 return [((x-ox)+giro*(z-oz))/(1+giro*giro),((z-oz)-giro*(x-ox))/(1+giro*giro)]
}

const mats={env:new T.CubeTexture()}
const conteo=[]
let material
for(const n of [0,1,2]){
 let caras=0,altoNorte=-Infinity,altoSur=-Infinity,rotulo=0,rotuloBlanco=0,sofitos=0,obra=0,acera=0
 const terrazasNorte=new Set(),terrazasSur=new Set(),puentes=new Set()
 const b={face(m,pts,c,uv){
  caras++
  assert.match(c,/^#[0-9a-f]{6}$/)
  assert.equal(uv.length,pts.length*2)
  assert.ok(uv.every(Number.isFinite))
  const puntos=pts.map(([x,y,z])=>new T.Vector3(x,y+altura(x,z)-base,z))
  const [a,f,g]=puntos
  const normal=f.clone().sub(a).cross(g.clone().sub(a))
  assert.ok(normal.lengthSq()>1e-10,'Cara no degenerada')
  const alturaMax=Math.max(...puntos.map(p=>p.y))
  const alturaMin=Math.min(...puntos.map(p=>p.y))
  const [u,v]=local(a.x,a.z)
  if(alturaMax>90){
   if(v<35)altoNorte=Math.max(altoNorte,alturaMax)
   else altoSur=Math.max(altoSur,alturaMax)
  }
  if(m==='paving'){
   acera++
   assert.ok(pts.every(p=>p[1]>=.1149&&p[1]<=.1201))
   assert.ok(normal.y>0,'Andén visible desde arriba')
  }
  if(c==='#d6b365')rotulo++
  if(c==='#eae6db')rotuloBlanco++
  if(c==='#373c3c'){
   sofitos++
   assert.ok(normal.y<0,'El cierre del retranqueo se ve desde el andén')
  }
  if(m==='solid'&&c==='#838687'&&alturaMax>175&&v>44)obra++
  if(m==='solid'&&c==='#555a5b'&&alturaMin>40&&normal.y>0){
   const terrazas=v<35?terrazasNorte:terrazasSur
   terrazas.add(Math.round(alturaMax))
  }
  if(m==='cristalBacata'&&v>22.96&&v<44.26&&u>39.9&&u<44.7&&alturaMin>46&&alturaMax<85){
   puentes.add(Math.round(alturaMin))
  }
  if(m==='cristalBacata'&&alturaMin>=14.2&&(v<23||v>44.24)){
   assert.ok(Math.abs(normal.y)<1e-7,'Vidrio vertical')
   if(puntos.every(p=>Math.abs(local(p.x,p.z)[1]-57.73)<.001))
    assert.ok(normal.z>0,'Vidrio sur con normal exterior')
  }
 }}
 const etapas=[...dibujar(b,{id},n,datos,altura,T,mats)]
 material??=mats.cristalBacata
 assert.ok(material.isMeshPhongMaterial&&material.vertexColors)
 assert.equal(material,mats.cristalBacata,'Cristal compartido por los tres niveles de detalle')
 assert.ok(etapas.length>=64)
 assert.ok(Math.abs(altoNorte-187)<1e-6,'Torre norte de 187 metros')
 assert.ok(Math.abs(altoSur-216)<1e-6,'Torre sur de 216 metros')
 assert.equal(terrazasNorte.size,7)
 assert.equal(terrazasSur.size,7)
 assert.ok(puentes.has(47)&&puentes.has(82))
 assert.ok(obra>10&&acera>=4)
 assert.equal(sofitos,2)
 assert.ok(n===2?rotulo>50&&rotuloBlanco>50:rotulo===0&&rotuloBlanco===0)
 assert.ok(caras<5500)
 conteo.push(caras)
}
assert.ok(conteo[0]<conteo[1]&&conteo[1]<conteo[2])
console.log('BD Bacatá · 2 torres, 14 terrazas, 2 pasarelas y andenes · '+conteo.join(' / ')+' caras')

const shader={vertexShader:'#include <uv_vertex>',fragmentShader:'#include <opaque_fragment>'}
material.onBeforeCompile(shader)
assert.match(shader.vertexShader,/panoBD=uv/)
assert.match(shader.fragmentShader,/fwidth\(panoBD\)/)
assert.match(shader.fragmentShader,/panoBD.x>=0\./)
