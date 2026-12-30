// node source/prueba_fichasChapinero.mjs — Carreras 7 y 13 entre calles 57 y 67
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {dibujar,sustituye} from '../dist/centroIntegral.js'
import {fichasChapinero,marcasChapinero,rasgosChapinero} from '../dist/fichasChapinero.js'
import {sustituye as otro} from '../dist/chapinero.js'
import {sustituye as enTrece} from '../dist/chapineroTrece.js'
import {esClub} from '../dist/clubesPlano.js'
import {rasgos} from '../dist/detalleCentro.js'
const leer=p=>readFile(new URL('../dist/'+p,import.meta.url))
globalThis.fetch=async ruta=>new Response(await leer(ruta))
// Se ejercita la creación, uso compartido y liberación de la textura por celda.
globalThis.document={createElement:()=>({getContext:()=>({
 measureText:t=>({width:t.length*36}),save(){},restore(){},translate(){},scale(){},fillRect(){},fillText(){}
})})}
const materiales=new Set(['urbano','glass','cement','brick','paving','pavers','clay','solid','steel','rotulosChapinero']),ids=new Set()
for(const l of rasgosChapinero.trim().split('\n'))assert.ok(rasgos(+l.split(' ')[0])?.length,l)
for(const [celda,fichas] of Object.entries(fichasChapinero)){
 const d=JSON.parse(gunzipSync(await leer('ciudad/urbana/'+celda+'.bin')))
 for(const p of d[1])for(const q of p[3]){q[0]/=10;q[1]/=10}
 const predios=new Map(d[1].map(p=>[p[0],p])),cuentas=[]
 for(const [x,z] of d[1].flatMap(p=>p[3]))await cargarPagina(x,z)
 for(const f of fichas){
  assert.ok(predios.has(f[0]),'Predio fuera de su celda '+f[0]);assert.ok(sustituye(f[0],celda));assert.ok(!otro(f[0],celda),'También lo dibuja chapinero.js '+f[0]);assert.ok(!ids.has(f[0]));ids.add(f[0])
  for(const r of f[15].rot??[]){const t=Array.isArray(r)?r[0]:r;assert.ok(marcasChapinero[t]||['Claro','Scotiabank Colpatria','Banco Caja Social'].includes(t),t)}
 }
 // Los que pasaron a chapineroTrece.js los cubre prueba_barrioChapinero.mjs; aquí, los que siguen con esta ficha.
 const propias=fichas.filter(f=>!enTrece(f[0],celda)&&!esClub(f[0]));if(!propias.length)continue
 const mats={urbano:true},clave='rotulosChapinero_'+celda,grupos=[]
 for(const n of [0,1,2]){
  let caras=0,alto=0,avisos=0
  const g=new T.Group()
  for(const _ of dibujar({g,face(m,p,c,uv){
   if(m===clave){avisos++;assert.ok(uv.every(v=>v>=0&&v<=1),celda)}
   caras++;assert.ok(m===clave||materiales.has(m),m);assert.match(c,/^#[0-9a-f]{6}$/);assert.ok(p.length===3||p.length===4)
   assert.ok(p.flat().every(Number.isFinite));assert.ok(!uv||uv.length===p.length*2&&uv.every(Number.isFinite));for(const v of p)alto=Math.max(alto,v[1]+altura(v[0],v[2]))
  }},{id:celda},n,d,altura,T,mats));
  assert.ok(!mats.rotulosInternacional)
  if(!n)assert.ok(!mats[clave]&&!avisos)
  else if(propias.some(f=>f[15]?.rot?.length)){
   assert.ok(avisos>0&&mats[clave].map.image.width<=1024,celda+' nivel '+n)
   grupos.push(g);assert.equal(mats[clave].userData.usuarios,grupos.length)
  }
  assert.ok(caras>0&&caras<26000,celda+' '+n+' '+caras);
  assert.ok(alto>2&&alto<130,celda+' alto '+alto);cuentas.push(caras)
 }
 if(grupos.length){
  const material=mats[clave]
  let libres=0
  material.map.addEventListener('dispose',()=>libres++)
  grupos[0].userData.liberarAvisosCentro()
  assert.equal(mats[clave],material);assert.equal(libres,0)
  grupos[1].userData.liberarAvisosCentro()
  assert.ok(!mats[clave]);assert.equal(libres,1)
 }
 console.log(celda,fichas.length,'predios',cuentas.join(' / '),'caras')
}
assert.equal(ids.size,238)
await cargarPagina(255,3210)
for(let x=208;x<=296;x+=2)for(let z=3190;z<=3260;z+=2){
 const h=altura(x,z)
 assert.ok(h>15&&h<22&&Math.abs(h-altura(x,z+2))<.35,[x,z,h])
}
console.log(ids.size,'predios')
