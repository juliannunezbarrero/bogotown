// Teatros de Chapinero y Teusaquillo: cada uno dentro de su lote y fuera de la calzada, puertas a las que se llega
// a pie, letreros completos con su placa detrás y reemplazo de un solo módulo.
//   node source/prueba_teatrosChapinero.mjs   (TEATROS=ruta prueba una copia dañada)
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
const raiz=new URL('../',import.meta.url)
globalThis.fetch=async r=>new Response(readFileSync(new URL(r,new URL('dist/',raiz))))
const ruta=process.env.TEATROS?pathToFileURL(process.env.TEATROS):new URL('dist/teatrosChapinero.js',raiz)
assert(existsSync(ruta),'Falta dist/teatrosChapinero.js')
const m=await import(ruta)
const aTramo=([x,z],a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-t*u,z-a[1]-t*v)}
const dentro=([x,z],r)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s}
const fuera=(p,r)=>dentro(p,r)?0:Math.min(...r.map((a,i)=>aTramo(p,a,r[(i+1)%r.length])))
const archivo=id=>['urbana/','norte/',''].map(k=>new URL('dist/ciudad/'+k+id+'.bin',raiz)).find(existsSync)
const abrir=id=>{const d=JSON.parse(gunzipSync(readFileSync(archivo(id))));for(const r of [...d[0].map(v=>v[3]),...d[1].map(e=>e[3])])for(const p of r){p[0]/=10;p[1]/=10}for(const a of d[3]){a[0]/=10;a[1]/=10}return d}
const datos=new Map(m.celdasTeatros.map(id=>[id,abrir(id)]))
const vias=[...datos.values()].flatMap(d=>d[0].map(v=>[v[0]/100,v[3]]))
const calzada=p=>Math.min(...vias.map(([w,l])=>Math.min(...l.slice(1).map((b,i)=>aTramo(p,l[i],b)))-w))
for(const id of datos.keys()){const [i,j]=id.split('_').map(Number);await cargarPagina(i*256,j*256-115);await cargarPagina(i*256,j*256+13)}

// Un predio, un módulo.
const lotes=new Map([...datos.values()].flatMap(d=>d[1].map(e=>[e[0],e[3]])))
for(const id of m.prediosTeatros)assert(lotes.has(id),'No está en el mapa: '+id)
const {sustituye:chapinero}=await import('../dist/chapinero.js'),{sustituye:teusaquillo}=await import('../dist/teusaquillo.js'),{sustituye:integral}=await import('../dist/centroIntegral.js')
for(const [id,d] of datos)for(const [p] of d[1])if(m.sustituye(p,id))for(const f of [chapinero,teusaquillo,integral])assert(!f?.(p,id),'Lo dibujan dos módulos: '+p)
for(const c of readdirSync(new URL('source/edificios_foto/',raiz),{withFileTypes:true}))if(c.isDirectory())for(const id of m.prediosTeatros)assert(!existsSync(new URL('source/edificios_foto/'+c.name+'/'+id+'.js',raiz)),'También hay modelo de foto: '+id)

// Colisiones: las puertas quedan libres y lo demás es macizo.
const solidos=[]
const caja=(x,z,a,l,g=0)=>{const u=Math.cos(g),v=Math.sin(g),p=(s,d)=>[x+u*s-v*d,z+v*s+u*d];solidos.push([p(-a/2,-l/2),p(a/2,-l/2),p(a/2,l/2),p(-a/2,l/2)])}
for(const [id,d] of datos){m.murosInstitucionales(id,caja);for(const [p,,,r] of d[1])solidos.push(...(m.huellasNacional(p)??[r]))}
for(const [que,p] of m.accesos)assert(!solidos.some(r=>fuera(p,r)<.3),'No se llega a la puerta: '+que)

// Geometría en los tres niveles. Fuera del lote sólo sale lo que cada teatro declara: [frente, t0, t1, s0, s1, desde qué altura].
const local=(f,x,z)=>[(x-f.o[0])*f.d[0]+(z-f.o[1])*f.d[1],(x-f.o[0])*f.n[0]+(z-f.o[1])*f.n[1]]
const permitido=(x,y,z)=>m.salientes.some(([f,t0,t1,s0,s1,h=-9])=>{const [t,s]=local(f,x,z);return t>=t0&&t<=t1&&s>=s0&&s<=s1&&y>=h})
const cuenta={},letras={}
for(const [id,d] of datos){
 m.arboladoOnce(id,d)
 const suyos=d[1].filter(e=>m.sustituye(e[0],id)).map(e=>e[3])
 for(const a of d[3])assert(!suyos.some(r=>dentro(a,r)),'Árbol dentro de un teatro: '+a)
 for(const [x,z,,,,nombre] of d[6]??[])assert(!suyos.some(r=>fuera([x/10,z/10],r)<1),'Local genérico encima: '+nombre)
 for(const n of [0,1,2]){
  let tri=0
  const ver=(x,y,z,h=0)=>{
   assert([x,y,z].every(Number.isFinite),'Vértice inválido')
   assert(y+h>-4.5&&y<38,'Altura fuera de lugar en '+[x,y,z])
   const g=Math.min(...suyos.map(r=>fuera([x,z],r)));assert(g<(y>5?1.2:.75)||permitido(x,y,z),id+' se sale '+g.toFixed(2)+' m del lote en '+[x,y,z].map(v=>+v.toFixed(1)))
   if(y<4.6)assert(calzada([x,z])>0,'Sobre la calzada en '+[x,y,z].map(v=>+v.toFixed(1)))
  }
  const b={
   face(k,p,c,uv){assert(p.length===3||p.length===4,'Cara de '+p.length+' puntos');assert.equal(uv.length,p.length*2);for(const v of p)ver(...v);tri+=p.length-2;if(n===2)(letras[c]??=[]).push(p)},
   box(k,c,x,y,z,w,h,l){ver(x,y,z);assert(w>0&&h>0&&l>0);tri+=12},
   rod(k,c,a,z,r,q=r,l=6){ver(...a);ver(...z);assert(r>0&&q>0);tri+=l*4}
  }
  for(const _ of m.dibujar(b,{id},n,d,altura,T));
  cuenta[id+' n'+n]=tri
 }
 assert(cuenta[id+' n0']<1500&&cuenta[id+' n2']<26000,'Demasiados triángulos '+JSON.stringify(cuenta))
}
// Letreros: ancho real, por delante de su placa y mirando a la calle.
const normal=([a,b,c])=>{const u=b.map((v,i)=>v-a[i]),w=c.map((v,i)=>v-a[i]);return [u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]}
for(const [que,letra,placa,f,ancho] of m.letrerosTeatros){
 const s=p=>(p[0]-f.o[0])*f.n[0]+(p[2]-f.o[1])*f.n[1],t=p=>(p[0]-f.o[0])*f.d[0]+(p[2]-f.o[1])*f.d[1]
 const cerca=p=>Math.abs(t(p[0]))<f.l&&Math.abs(s(p[0]))<6
 const alFrente=letras[letra]?.filter(p=>{const k=normal(p);return cerca(p)&&Math.abs(k[0]*f.n[0]+k[2]*f.n[1])>.9*Math.hypot(...k)})??[]
 assert(alFrente.length>25,que+': faltan trazos')
 assert(alFrente.every(p=>{const k=normal(p);return k[0]*f.n[0]+k[2]*f.n[1]>0}),que+': letras al revés')
 const v=alFrente.flat(),w=Math.max(...v.map(t))-Math.min(...v.map(t));assert(w>ancho[0]&&w<ancho[1],que+': ancho '+w.toFixed(2))
 const fondo=(letras[placa]??[]).filter(p=>cerca(p)&&Math.min(...p.map(t))<Math.max(...v.map(t))&&Math.max(...p.map(t))>Math.min(...v.map(t))).flat().map(s).filter(x=>x<Math.max(...v.map(s)))
 assert(fondo.length&&Math.min(...v.map(s))-Math.max(...fondo)<.2,que+': sin placa detrás')
}
// Gradas: el peatón sube por donde se ve subir y el juego consulta ese piso ahí.
const lee=f=>readFileSync(new URL('dist/'+f,raiz),'utf8').split('\n')
const zonaPiso=(f)=>{const l=lee(f),i=l.findIndex(q=>q.includes('teatros de Chapinero'));assert(i>=0,'Falta la zona de gradas en '+f);return new Function('p','return '+l[i].match(/if\((.*?)\)\{/)[1])}
const zonas=['control.js','pisos.js'].map(zonaPiso)
for(const [que,[x,z],alto,[u,v]] of m.subidas){
 const h=m.pisoMuelle(x,z);assert(h>alto&&h<alto+1.6,que+': piso a '+h);assert.equal(m.pisoMuelle(u,v),null,que+': realce en el andén')
 for(const f of zonas)assert(f({x,z}),que+': el juego no consulta sus gradas')
}
console.log('Teatros de Chapinero:',m.prediosTeatros.length,'predios, triángulos',JSON.stringify(cuenta))
process.exit(0)
