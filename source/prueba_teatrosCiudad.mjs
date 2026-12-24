// Teatros del resto de la ciudad: dentro de su lote y fuera de la calzada, puertas a las que se llega a pie, letreros con
// su placa detrás, un solo modelo por predio y peso bajo tope.
//   node source/prueba_teatrosCiudad.mjs   (TEATROS=ruta prueba una copia dañada)
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
const raiz=new URL('../',import.meta.url)
globalThis.fetch=async r=>new Response(readFileSync(new URL(r,new URL('dist/',raiz))))
const ruta=process.env.TEATROS?pathToFileURL(process.env.TEATROS):new URL('dist/teatrosCiudad.js',raiz)
assert(existsSync(ruta),'Falta dist/teatrosCiudad.js: los teatros siguen siendo volúmenes genéricos')
const m=await import(ruta)
const aTramo=([x,z],a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-t*u,z-a[1]-t*v)}
const dentro=([x,z],r)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s}
const fuera=(p,r)=>dentro(p,r)?0:Math.min(...r.map((a,i)=>aTramo(p,a,r[(i+1)%r.length])))
const archivo=id=>['urbana/','norte/',''].map(k=>new URL('dist/ciudad/'+k+id+'.bin',raiz)).find(existsSync)
const abrir=id=>{const d=JSON.parse(gunzipSync(readFileSync(archivo(id))));for(const r of [...d[0].map(v=>v[3]),...d[1].map(e=>e[3])])for(const p of r){p[0]/=10;p[1]/=10}for(const a of d[3]){a[0]/=10;a[1]/=10}return d}
const datos=new Map(m.celdasTeatros.map(id=>[id,abrir(id)]))
const vias=[...datos.values()].flatMap(d=>d[0].map(v=>[v[0]/100,v[3]]))
const calzada=p=>Math.min(99,...vias.map(([w,l])=>Math.min(...l.slice(1).map((b,i)=>aTramo(p,l[i],b)))-w))
for(const id of datos.keys()){const [i,j]=id.split('_').map(Number);for(const a of [-120,120])for(const c of [-235,5])await cargarPagina(i*256+a,j*256+c)}

// Un predio, un módulo; y el juego lo carga en su celda.
const lotes=new Map([...datos.values()].flatMap(d=>d[1].map(e=>[e[0],e[3]])))
for(const id of m.prediosTeatros)assert(lotes.has(id),'No está en el mapa: '+id)
const sedes=readFileSync(new URL('dist/sedes.js',raiz),'utf8').split('\n').find(l=>l.includes("'./teatrosCiudad.js'"))
for(const id of m.celdasTeatros)assert(new RegExp("[' ]"+id+"[' ]").test(sedes??''),'sedes.js no lo carga en '+id)
const aMano=readFileSync(new URL('dist/edificiosFoto.js',raiz),'utf8').match(/aMano=new Set\(\[(.*?)\]/)?.[1]??''
for(const c of readdirSync(new URL('source/edificios_foto/',raiz),{withFileTypes:true}))if(c.isDirectory())for(const id of m.prediosTeatros)assert(aMano.includes(id)||!existsSync(new URL('source/edificios_foto/'+c.name+'/'+id+'.js',raiz)),'También hay modelo de foto: '+id)

// Puertas libres.
const solidos=[]
const caja=(x,z,a,l,g=0)=>{const u=Math.cos(g),v=Math.sin(g),p=(s,d)=>[x+u*s-v*d,z+v*s+u*d];solidos.push([p(-a/2,-l/2),p(a/2,-l/2),p(a/2,l/2),p(-a/2,l/2)])}
for(const [id,d] of datos){m.murosInstitucionales(id,caja);for(const [p,,,r] of d[1])solidos.push(...(m.huellasNacional(p)??[r]))}
for(const [que,p] of m.accesos)assert(!solidos.some(r=>fuera(p,r)<.3),'No se llega a la puerta: '+que)

// Geometría en los tres niveles; fuera del lote sólo sale lo declarado: [frente, t0, t1, s0, s1, desde qué altura].
const local=(f,x,z)=>[(x-f.o[0])*f.d[0]+(z-f.o[1])*f.d[1],(x-f.o[0])*f.n[0]+(z-f.o[1])*f.n[1]]
const permitido=(x,y,z)=>m.salientes.some(([f,t0,t1,s0,s1,h=-9])=>{const [t,s]=local(f,x,z);return t>=t0&&t<=t1&&s>=s0&&s<=s1&&y>=h})
const cuenta={},letras={}
for(const [id,d] of datos){
 m.arboladoOnce(id,d)
 const suyos=d[1].filter(e=>m.sustituye(e[0],id)).map(e=>e[3])
 for(const a of d[3])assert(!suyos.some(r=>dentro(a,r)),'Árbol dentro de un teatro: '+a)
 for(const n of [0,1,2]){
  let tri=0
  const ver=(x,y,z)=>{
   assert([x,y,z].every(Number.isFinite),'Vértice inválido')
   assert(y>-5&&y<38,'Altura fuera de lugar en '+[x,y,z])
   const g=Math.min(...suyos.map(r=>fuera([x,z],r)));assert(g<.75||permitido(x,y,z),id+' se sale '+g.toFixed(2)+' m del lote en '+[x,y,z].map(v=>+v.toFixed(1)))
   if(y<4.6)assert(calzada([x,z])>0,'Sobre la calzada en '+[x,y,z].map(v=>+v.toFixed(1)))
  }
  const b={
   face(k,p,c,uv){assert(p.length===3||p.length===4,'Cara de '+p.length+' puntos');assert.equal(uv.length,p.length*2);for(const v of p)ver(...v);tri+=p.length-2;if(n===2)(letras[c]??=[]).push(p)},
   box(k,c,x,y,z,w,h,l){ver(x,y,z);tri+=12},
   rod(k,c,a,z,r,q=r,l=6){ver(...a);ver(...z);tri+=l*4}
  }
  for(const _ of m.dibujar(b,{id},n,d,altura,T));
  cuenta[id+' n'+n]=tri
  assert(tri<=m.topes[id][n],`${id} nivel ${n}: ${tri} triángulos, tope ${m.topes[id][n]}`)
 }
}
// Letreros: ancho real, mirando a la calle y con su placa detrás.
const normal=([a,b,c])=>{const u=b.map((v,i)=>v-a[i]),w=c.map((v,i)=>v-a[i]);return [u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]}
for(const [que,letra,placa,f,ancho] of m.letrerosTeatros){
 const s=p=>(p[0]-f.o[0])*f.n[0]+(p[2]-f.o[1])*f.n[1],t=p=>(p[0]-f.o[0])*f.d[0]+(p[2]-f.o[1])*f.d[1]
 const cerca=p=>Math.abs(t(p[0]))<f.l&&Math.abs(s(p[0]))<6
 const alFrente=letras[letra]?.filter(p=>{const k=normal(p);return cerca(p)&&Math.abs(k[0]*f.n[0]+k[2]*f.n[1])>.9*Math.hypot(...k)})??[]
 assert(alFrente.length>15,que+': faltan trazos '+alFrente.length)
 assert(alFrente.every(p=>{const k=normal(p);return k[0]*f.n[0]+k[2]*f.n[1]>0}),que+': letras al revés')
 const v=alFrente.flat(),w=Math.max(...v.map(t))-Math.min(...v.map(t));assert(w>ancho[0]&&w<ancho[1],que+': ancho '+w.toFixed(2))
 const fondo=(letras[placa]??[]).filter(p=>cerca(p)&&Math.min(...p.map(t))<Math.max(...v.map(t))&&Math.max(...p.map(t))>Math.min(...v.map(t))).flat().map(s).filter(x=>x<Math.max(...v.map(s)))
 assert(fondo.length&&Math.min(...v.map(s))-Math.max(...fondo)<.25,que+': sin placa detrás')
}
// Gradas: el peatón sube por donde se ve subir y el juego consulta ese piso ahí.
const zonas=['control.js','pisos.js'].map(f=>{const l=readFileSync(new URL('dist/'+f,raiz),'utf8').split('\n').find(q=>q.includes('teatros de la ciudad'));assert(l,'Falta la zona de gradas en '+f);return new Function('p','return '+l.match(/if\((.*?)\)\{/)[1])})
for(const [que,[x,z],alto,[u,v]] of m.subidas){
 const h=m.pisoMuelle(x,z);assert(h>alto&&h<alto+1.2,que+': piso a '+h);assert.equal(m.pisoMuelle(u,v),null,que+': realce en el andén')
 for(const f of zonas)assert(f({x,z}),que+': el juego no consulta sus gradas')
}
// Los que ya tenían modelo: nada de letras en cuadritos.
const fuente=f=>readFileSync(new URL('dist/'+f,raiz),'utf8')
assert(!/rotulo\(/.test(fuente('julioMario.js')),'El dintel del Teatro Mayor sigue en cuadritos')
assert(!fuente('nacional.js').includes('LEON DE GREIFF'),'El León de Greiff sigue con el nombre en cuadritos')
assert(!fuente('campin.js').includes("palabra('MOVISTAR ARENA')"),'El Movistar Arena sigue con el nombre en cuadritos')
console.log('Teatros de la ciudad:',m.prediosTeatros.length,'predios, triángulos',JSON.stringify(cuenta))
process.exit(0)
