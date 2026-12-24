// Universidades del centro: volúmenes dentro de su campus y fuera de la calzada, entradas a las que se llega a pie,
// letreros completos y al derecho, y cada predio dibujado por un solo módulo.
//   node source/prueba_universidadesCentro.mjs   (UNIVERSIDADES=ruta prueba una copia dañada)
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
const raiz=new URL('../',import.meta.url)
globalThis.fetch=async r=>new Response(readFileSync(new URL(r,new URL('dist/',raiz))))
const ruta=process.env.UNIVERSIDADES?pathToFileURL(process.env.UNIVERSIDADES):new URL('dist/universidadesCentro.js',raiz)
assert(existsSync(ruta),'Falta dist/universidadesCentro.js')
const m=await import(ruta)
const aTramo=([x,z],a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-t*u,z-a[1]-t*v)}
const dentro=([x,z],r)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s}
const fuera=(p,r)=>dentro(p,r)?0:Math.min(...r.map((a,i)=>aTramo(p,a,r[(i+1)%r.length])))
// Linderos de cada campus, de OpenStreetMap.
const campus=JSON.parse(readFileSync(new URL('source/universidades_centro.json',raiz)))
const carpeta=id=>['urbana','norte','.'].find(c=>existsSync(new URL(`dist/ciudad/${c}/${id}.bin`,raiz)))
const abrir=id=>{const d=JSON.parse(gunzipSync(readFileSync(new URL(`dist/ciudad/${carpeta(id)}/${id}.bin`,raiz))));for(const r of [...d[0].map(v=>v[3]),...d[1].map(e=>e[3])])for(const p of r){p[0]/=10;p[1]/=10}for(const a of d[3]){a[0]/=10;a[1]/=10}return d}
const datos=new Map(m.celdasUniversidades.map(id=>[id,abrir(id)]))
const vias=[...datos.values()].flatMap(d=>d[0].map(v=>[v[0]/100,v[3]]))
const calzada=p=>Math.min(...vias.map(([w,l])=>Math.min(...l.slice(1).map((b,i)=>aTramo(p,l[i],b)))-w))
for(const id of datos.keys()){const [i,j]=id.split('_').map(Number);for(const [a,b] of [[0,-115],[0,20],[0,-250],[-135,-115],[135,-115]])await cargarPagina(i*256+a,j*256+b)}

// Un predio, un módulo.
const lotes=new Map([...datos.values()].flatMap(d=>d[1].map(e=>[e[0],e[3]])))
for(const id of m.prediosUniversidades)assert(lotes.has(id),'No está en el mapa: '+id)
const otros=await Promise.all(['nieves','centroIntegral','internacional','uniandes','septimaPeatonal'].map(async n=>[n,(await import('../dist/'+n+'.js')).sustituye]))
for(const [id,d] of datos)for(const [p] of d[1])if(m.sustituye(p,id))for(const [n,f] of otros)assert(!f?.(p,id),'Lo dibuja también '+n+': '+p)
for(const c of readdirSync(new URL('source/edificios_foto/',raiz),{withFileTypes:true}))if(c.isDirectory())for(const id of m.prediosUniversidades)assert(!existsSync(new URL('source/edificios_foto/'+c.name+'/'+id+'.js',raiz)),'También hay modelo de foto: '+id)

// Colisiones: las entradas quedan libres.
const solidos=[...datos.values()].flatMap(d=>d[1].flatMap(([p,,,r])=>m.huellasNacional(p)??[r]))
for(const [que,p] of m.accesos)assert(!solidos.some(r=>fuera(p,r)<.35),'No se llega a: '+que)
for(const p of m.sueltos){assert(calzada(p)>.1,'Bolardo en la calzada: '+p);assert(!solidos.some(r=>dentro(p,r)),'Bolardo dentro de un predio: '+p)}

// Vale el lindero de OSM o el del predio de Catastro.
const suelos=[...campus.map(c=>c.lindero),...m.prediosUniversidades.map(p=>lotes.get(p))]
for(const p of m.sembrados)assert(calzada(p)>.4,'Árbol sembrado en la calzada: '+p)
const cuenta={},trazos={}
for(const [id,d] of datos){
 m.arboladoOnce(id,d)
 for(const a of d[3])for(const p of m.prediosUniversidades)for(const r of m.huellasNacional(p)??[])assert(!dentro(a,r),'Árbol dentro de un edificio: '+a)
 for(const n of [0,1,2]){
  let tri=0
  const ver=(x,y,z)=>{
   assert([x,y,z].every(Number.isFinite),'Vértice inválido')
   assert(y>-9&&y<90,'Altura fuera de lugar en '+[x,y,z])
   if(m.sueltos.some(b=>Math.hypot(b[0]-x,b[1]-z)<.4))return
   const g=Math.min(...suelos.map(r=>fuera([x,z],r)));assert(g<1.2,id+' se sale '+g.toFixed(2)+' m del campus en '+[x,y,z].map(v=>+v.toFixed(1)))
   if(y<4.6)assert(calzada([x,z])>.3,'Sobre la calzada en '+[x,y,z].map(v=>+v.toFixed(1)))
  }
  const b={
   face(k,p,c,uv){assert(p.length===3||p.length===4,'Cara de '+p.length+' puntos');assert.equal(uv.length,p.length*2);for(const v of p)ver(...v);tri+=p.length-2;if(n===2)(trazos[id+c]??=[]).push(p)},
   box(k,c,x,y,z,w,h,l){for(const a of [-1,1])for(const e of [-1,1])ver(x+a*w/2,y,z+e*l/2);assert(w>0&&h>0&&l>0);tri+=12},
   rod(k,c,a,z,r,q=r,l=6){ver(...a);ver(...z);tri+=l*4}
  }
  for(const _ of m.dibujar(b,{id},n,d,altura,T));
  cuenta[id+' n'+n]=tri
 }
 assert(cuenta[id+' n0']<2500&&cuenta[id+' n1']<9000&&cuenta[id+' n2']<30000,'Demasiados triángulos '+JSON.stringify(cuenta))
}
const normal=([a,b,c])=>{const u=b.map((v,i)=>v-a[i]),w=c.map((v,i)=>v-a[i]);return [u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]}
for(const [id,que,color,hacia,ancho] of m.letreros){
 const v=trazos[id+color]??[];assert(v.length>25,que+': faltan trazos')
 assert(v.every(p=>{const k=normal(p);return k[0]*hacia[0]+k[2]*hacia[1]>.8*Math.hypot(...k)}),que+': letras al revés')
 const t=v.flat().map(p=>-p[0]*-hacia[1]+-p[2]*hacia[0]),w=Math.max(...t)-Math.min(...t);assert(w>ancho[0]&&w<ancho[1],que+': ancho '+w.toFixed(2))
}
console.log('Universidades del centro:',m.prediosUniversidades.length,'predios, triángulos',JSON.stringify(cuenta))
process.exit(0)
