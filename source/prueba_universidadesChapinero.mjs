// Universidades de Chapinero: volúmenes dentro de su lote y fuera de la calzada, entradas a las que se llega a pie, letreros
// completos y al derecho, un solo módulo por predio y tope de triángulos por celda frente a lo que había.
//   node source/prueba_universidadesChapinero.mjs   (UNIVERSIDADES=ruta prueba una copia dañada)
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
const raiz=new URL('../',import.meta.url)
globalThis.fetch=async r=>new Response(readFileSync(new URL(r,new URL('dist/',raiz))))
const ruta=process.env.UNIVERSIDADES?pathToFileURL(process.env.UNIVERSIDADES):new URL('dist/universidadesChapinero.js',raiz)
assert(existsSync(ruta),'Falta dist/universidadesChapinero.js')
const m=await import(ruta)
const aTramo=([x,z],a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-t*u,z-a[1]-t*v)}
const dentro=([x,z],r)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s}
const fuera=(p,r)=>dentro(p,r)?0:Math.min(...r.map((a,i)=>aTramo(p,a,r[(i+1)%r.length])))
const campus=JSON.parse(readFileSync(new URL('source/universidades_chapinero.json',raiz)))
const carpeta=id=>['urbana','norte','.'].find(c=>existsSync(new URL(`dist/ciudad/${c}/${id}.bin`,raiz)))
const abrir=id=>{const d=JSON.parse(gunzipSync(readFileSync(new URL(`dist/ciudad/${carpeta(id)}/${id}.bin`,raiz))));for(const r of [...d[0].map(v=>v[3]),...d[1].map(e=>e[3])])for(const p of r){p[0]/=10;p[1]/=10}for(const a of d[3]){a[0]/=10;a[1]/=10}return d}
const datos=new Map(m.celdasUniversidades.map(id=>[id,abrir(id)]))
const vias=[...datos.values()].flatMap(d=>d[0].map(v=>[v[0]/100,v[3]]))
const cajas=vias.map(([w,l])=>{const x=l.map(q=>q[0]),z=l.map(q=>q[1]);return [Math.min(...x)-w-2,Math.max(...x)+w+2,Math.min(...z)-w-2,Math.max(...z)+w+2]})
// Distancia al borde de la calzada; más allá de 2 m da igual cuánto.
const calzada=p=>{let d=2;vias.forEach(([w,l],k)=>{const c=cajas[k];if(p[0]>c[0]&&p[0]<c[1]&&p[1]>c[2]&&p[1]<c[3])for(let i=1;i<l.length;i++)d=Math.min(d,aTramo(p,l[i-1],l[i])-w)});return d}
for(const id of datos.keys()){const [i,j]=id.split('_').map(Number);for(const [a,b] of [[0,-115],[0,20],[0,-250],[-135,-115],[135,-115]])await cargarPagina(i*256+a,j*256+b)}

// Un predio, un módulo.
const lotes=new Map([...datos.values()].flatMap(d=>d[1].map(e=>[e[0],e[3]])))
for(const id of m.prediosUniversidades)assert(lotes.has(id),'No está en el mapa: '+id)
const otros=await Promise.all(['chapinero','centroIntegral','universidadesCentro','javeriana'].map(async n=>[n,(await import('../dist/'+n+'.js')).sustituye]))
for(const [id,d] of datos)for(const [p] of d[1])if(m.sustituye(p,id))for(const [n,f] of otros)assert(!f?.(p,id),'Lo dibuja también '+n+': '+p)
for(const c of readdirSync(new URL('source/edificios_foto/',raiz),{withFileTypes:true}))if(c.isDirectory())for(const id of m.prediosUniversidades)assert(!existsSync(new URL('source/edificios_foto/'+c.name+'/'+id+'.js',raiz)),'También hay modelo de foto: '+id)

// Se llega a pie a las entradas.
const solidos=[...datos.values()].flatMap(d=>d[1].flatMap(([p,,,r])=>m.huellasNacional(p)??[r]))
for(const [que,p] of m.accesos)assert(!solidos.some(r=>fuera(p,r)<.35),'No se llega a: '+que)
const suelos=[...campus.map(c=>c.lindero),...m.prediosUniversidades.map(p=>lotes.get(p))]
for(const p of m.sembrados)assert(calzada(p)>.4,'Árbol sembrado en la calzada: '+p)
const propios=m.prediosUniversidades.map(p=>lotes.get(p)),trazos={};let suelo=suelos[0]
for(const [id,d] of datos){
 m.arboladoOnce(id,d)
 for(const a of d[3])for(const p of m.prediosUniversidades)for(const r of m.huellasNacional(p)??[])assert(!dentro(a,r),'Árbol dentro de un edificio: '+a)
 for(const n of [0,1,2]){
  const ver=(x,y,z)=>{
   assert([x,y,z].every(Number.isFinite),'Vértice inválido')
   assert(y>-16&&y<90,'Altura fuera de lugar en '+[x,y,z])
   if(fuera([x,z],suelo)>=1.9)suelo=suelos.find(r=>fuera([x,z],r)<1.9)??suelo
   const g=fuera([x,z],suelo);assert(g<1.9,id+' se sale '+g.toFixed(2)+' m del lote en '+[x,y,z].map(v=>+v.toFixed(1)))
   // Dentro del lote de Catastro vale: hay vías internas del campus trazadas a ras de los edificios.
   if(y<4.3&&!propios.some(r=>fuera([x,z],r)<.1))assert(calzada([x,z])>.3,'Sobre la calzada en '+[x,y,z].map(v=>+v.toFixed(1)))
  }
  const b={
   face(k,p,c,uv){assert(p.length===3||p.length===4,'Cara de '+p.length+' puntos');assert.equal(uv.length,p.length*2);if(n<2)assert(k==='urbano'||n&&k==='glass','Material de más lejos: '+k);for(const v of p)ver(...v);if(n===2)(trazos[id+c]??=[]).push(p)},
   box(k,c,x,y,z,w,h,l){for(const a of [-1,1])for(const e of [-1,1])ver(x+a*w/2,y,z+e*l/2);assert(w>0&&h>0&&l>0)},
   rod(k,c,a,z){ver(...a);ver(...z)}
  }
  for(const _ of m.dibujar(b,{id},n,d,altura,T));
 }
}
const normal=([a,b,c])=>{const u=b.map((v,i)=>v-a[i]),w=c.map((v,i)=>v-a[i]);return [u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]}
for(const [id,que,color,hacia,ancho] of m.letreros){
 const v=trazos[id+color]??[];assert(v.length>20,que+': faltan trazos')
 assert(v.every(p=>{const k=normal(p);return k[0]*hacia[0]+k[2]*hacia[1]>.8*Math.hypot(...k)}),que+': letras al revés')
 const t=v.flat().map(p=>p[0]*hacia[1]-p[2]*hacia[0]),w=Math.max(...t)-Math.min(...t);assert(w>ancho[0]&&w<ancho[1],que+': ancho '+w.toFixed(2))
}

// La 3_18 comparte cuadra con los hitos del centro: sola quedaba en 11753 y 28547.
// Triángulos de la celda armada, de lejos a cerca: antes (casas genéricas) y topes del encargo: 3 %, 3 % y 20 %.
const antes={'4_14':[9025,19655,89566],'4_15':[12752,26000,113754],'7_16':[12581,25650,91285],'7_17':[7755,15585,56310],'0_8':[7833,22418,72322],'1_8':[9149,22847,62783],'3_9':[11429,25157,104608],'3_18':[11830,28780,100235],'2_20':[10940,25181,69123],'2_6':[5413,13223,69909],
 '-4_13':[9414,24690,92695],'-3_13':[7234,20119,68234],'6_18':[7959,17689,71275],'6_14':[11483,23545,87484],'2_13':[18646,38938,87914],'0_10':[7183,15751,81401],'4_23':[12848,28652,95708]}
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{construirSector}=await preparar(false),cuenta={}
for(const id of m.celdasUniversidades){
 const r=[];for(const n of [0,1,2]){let t=0;(await construirSector(id,n)).traverse(o=>{if(o.isMesh){const q=o.geometry;t+=(q.index?q.index.count:q.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)}});r.push(Math.round(t))}
 assert(antes[id],'Falta el peso anterior de '+id)
 r.forEach((v,n)=>assert(v<=antes[id][n]*[1.03,1.03,1.2][n],id+' nivel '+n+' pesa de más: '+antes[id][n]+' → '+v))
 cuenta[id]=r.map((v,n)=>(100*(v/antes[id][n]-1)).toFixed(1)+' %').join(' ')
}
console.log('Universidades de Chapinero:',m.prediosUniversidades.length,'predios; cambio lejos, medio y cerca:',JSON.stringify(cuenta))
process.exit(0)
