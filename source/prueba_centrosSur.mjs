// Centros comerciales del sur: cada uno en su lote, puertas alcanzables a pie, nada sobre la calzada
// y cada aviso con fachada detrás.
//   node source/prueba_centrosSur.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura} from '../dist/relieve.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const M=await import('../dist/centrosSur.js').catch(()=>null)
assert.ok(M,'Los centros del sur no tienen módulo: siguen los predios genéricos')
const D=await import('../dist/centrosSurDatos.js'),{dentro}=M
const sedes=await readFile(new URL('sedes.js',dist),'utf8'),lista=sedes.match(/enCeldas\('([^']+)'\),\(\)=>import\('\.\/centrosSur\.js'\)/)
assert.ok(lista,'sedes.js no carga el módulo');assert.deepEqual(lista[1].split(' ').sort(),[...M.celdasSur].sort(),'celdas de sedes.js')
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const alBorde=(p,r)=>r.reduce((m,a,i)=>Math.min(m,aSeg(p,a,r[(i+1)%r.length])),1e9)
const contorno=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
const area=r=>Math.abs(r.reduce((s,p,i)=>{const q=r[(i+1)%r.length];return s+p[0]*q[1]-p[1]*q[0]},0)/2)
const leidas=new Map()
async function leer(id){
 if(!leidas.has(id)){
  const d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/urbana/'+id+'.bin',dist))))
  for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
  leidas.set(id,d)
 }
 return leidas.get(id)
}
const vecinas=id=>{const [i,j]=id.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].map(b=>(i+a)+'_'+(j+b)))}
// Las vías de servicio entran a los parqueaderos: rozan la fachada.
const vias=[],predios=[]
for(const id of new Set(M.celdasSur.flatMap(vecinas))){
 const d=await leer(id);predios.push(...d[1])
 for(const v of d[0])for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100-(v[2]==='Vía de servicio'?1.3:0)])
}
// Del borde de la calzada más cercana al punto.
const holgura=p=>vias.reduce((m,[a,b,w])=>Math.min(m,aSeg(p,a,b)-w),1e9)
const informe={},entorno=[...D.jardineras,...D.plazoletas,...D.fuentes,...D.parqueos,...D.postes.map(([x,z,w])=>({p:[[x-w,z-w],[x+w,z-w],[x+w,z+w],[x-w,z+w]]}))]
for(const c of D.centros){
 if(!c.obra)continue
 const d=await leer(c.celda),predio=d[1].find(e=>e[0]===c.id);assert.ok(predio,c.obra+': el predio '+c.id+' no está en '+c.celda)
 assert.ok(M.sustituye(c.id,c.celda)&&!M.sustituye(c.id,'0_0'));await M.prepararCelda(c.celda)
 // Donde el edificio creció después de Catastro manda la planta nueva, y no puede pisar a ningún vecino.
 const ring=c.crece?c.borde:predio[3],lotes=c.lotes??[ring],enLote=(p,m)=>lotes.some(r=>dentro(r,...p)||alBorde(p,r)<m),choque=M.huellasCentro(c.id)??[ring],vuelo=c.vuelo??2.4
 for(const r of choque)for(const p of contorno(r)){assert.ok(enLote(p,c.margen??1.2),c.obra+': choque fuera del lote '+p);assert.ok(holgura(p)>1.5,c.obra+': choque sobre la calle '+p);assert.ok(!predios.some(e=>e[0]!==c.id&&!c.ajenos?.includes(e[0])&&dentro(e[3],...p)&&alBorde(p,e[3])>.6),c.obra+': choque dentro de un vecino '+p)}
 assert.ok(choque.reduce((s,r)=>s+area(r),0)>area(ring)*.75,c.obra+': el choque no cubre el edificio')
 const caras=[0,0,0]
 for(const n of [0,1,2]){
  const base=[];let turno=0,antes=0,tope=0
  const punto=([x,h,z])=>{
   assert.ok([x,h,z].every(Number.isFinite)&&h>-6&&h<75,c.obra+' altura '+h);tope=Math.max(tope,h)
   if(!entorno.some(j=>dentro(j.p,x,z)||alBorde([x,z],j.p)<2)){assert.ok(enLote([x,z],vuelo),c.obra+': fuera del lote '+[x,z,h]);if(h<4.5)base.push([x,z])}
  }
  const b={face(m,p){assert.ok(['solid','glass','cement','ladrilloFoto','pavers','road'].includes(m),m);p.forEach(punto);caras[n]+=p.length-2},rod(m,k,a,q){punto(a);punto(q);caras[n]+=12},box(m,k,x,y,z){punto([x,y,z]);caras[n]+=12}}
  for(const _ of M.dibujar(b,{id:c.celda},n,{1:[predio]},altura,T)){turno=Math.max(turno,caras[n]-antes);antes=caras[n]}
  for(const p of base)assert.ok(holgura(p)>1.2,c.obra+': sobre la calzada '+p)
  assert.ok(tope>c.minimo,c.obra+': muy bajo '+tope);assert.ok(turno<2600,c.obra+': pico por turno '+turno)
 }
 assert.ok(caras[0]<=caras[1]&&caras[1]<=caras[2]&&(c.menor||caras[0]<caras[1]&&caras[1]<caras[2])&&caras[0]<3200&&caras[2]<32000,c.obra+' triángulos '+caras)
 if(c.menor){informe[c.obra]={triangulos:caras};continue}
 // Puertas: pegadas al choque y con tres metros libres por delante.
 const puertas=c.puertas();assert.ok(puertas.length)
 for(const [p,q] of puertas){
  const l=Math.hypot(q[0]-p[0],q[1]-p[1]);assert.ok(Math.min(...choque.map(r=>alBorde(p,r)))<1.2,c.obra+': puerta sin fachada '+p)
  for(let s=.6;s<=3.2;s+=.4){const x=p[0]+(q[0]-p[0])*s/l,z=p[1]+(q[1]-p[1])*s/l;assert.ok(!choque.some(r=>dentro(r,x,z)),c.obra+': puerta tapada '+p);assert.ok(!predios.some(e=>e[0]!==c.id&&dentro(e[3],x,z)),c.obra+': puerta contra un vecino '+p)}
 }
 // Avisos: enteros sobre el muro que los recibe.
 const avisos=c.avisos();assert.ok(avisos.length>1)
 for(const a of avisos)assert.ok(a.s-a.ancho/2>-.05&&a.s+a.ancho/2<a.largo+.05&&a.h-a.alto/2>a.bajo-.05&&a.h+a.alto/2<a.tope+.05,c.obra+': aviso sin placa '+JSON.stringify(a))
 informe[c.obra]={triangulos:caras,puertas:puertas.length,avisos:avisos.length}
}
const cuerpo=e=>M.huellasCentro(e[0])??[e[3]]
for(const j of D.jardineras)for(const p of contorno(j.p)){assert.ok(holgura(p)>1.5,'jardinera sobre la calle '+p);assert.ok(!predios.some(e=>cuerpo(e).some(r=>dentro(r,...p))),'jardinera dentro de un edificio '+p)}
// Puentes peatonales: rampas, escaleras y pilas fuera de la calzada y de los edificios.
const {pasarelasZonas}=await import('../dist/crucesZonas.js'),puentes=pasarelasZonas.filter(p=>D.puentes.includes(p[0]));assert.equal(puentes.length,D.puentes.length,'puentes peatonales')
for(const [nombre,,refs,piezas] of puentes){
 for(const p of refs)assert.ok(holgura(p)<0,nombre+': referencia fuera de la calzada '+p)
 for(const [tipo,w,eje,pilas] of piezas){
  for(const i of pilas)assert.ok(holgura(eje[i])>.6,nombre+': pila sobre la calzada '+eje[i])
  for(let i=1;i<eje.length;i++)for(let t=0;t<=1;t+=.1){const f=eje[i-1][2]+(eje[i][2]-eje[i-1][2])*t,p=[0,1].map(k=>eje[i-1][k]+(eje[i][k]-eje[i-1][k])*t);if(f<.95)assert.ok(holgura(p)>w/2,nombre+': '+tipo+' baja sobre la calzada '+p);assert.ok(!predios.some(e=>cuerpo(e).some(r=>dentro(r,...p))),nombre+': contra un edificio '+p)}
 }
}
for(const c of [...D.plazoletas,...D.fuentes,...D.parqueos,...D.postes.map(([x,z,w])=>({p:[[x-w,z-w],[x+w,z-w],[x+w,z+w],[x-w,z+w]]}))])for(const p of contorno(c.p))assert.ok(holgura(p)>.4&&!predios.some(e=>e[1]>0&&cuerpo(e).some(r=>dentro(r,...p)&&alBorde(p,r)>1.5)),'plazoleta fuera de sitio '+p)
for(const [x,z] of D.postes)assert.ok(holgura([x,z])>3,'poste en la calle '+[x,z]);
let muros=0;for(const id of M.celdasSur)M.murosInstitucionales(id,(x,z,w,l,f)=>{assert.ok([x,z,w,l,f].every(Number.isFinite)&&w>0&&l>0);muros++})
assert.ok(muros>0);console.log(JSON.stringify({...informe,jardineras:D.jardineras.length}))
