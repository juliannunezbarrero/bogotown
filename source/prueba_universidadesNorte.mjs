// Universidades del norte, el occidente y el sur: edificios en su lote, nada sobre la calzada, porterías por donde se entra a pie, árboles sin
// estorbos, letreros con su placa detrás y tope de triángulos por celda.
//   node source/prueba_universidadesNorte.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura} from '../dist/relieve.js'
import * as cercas from '../dist/cerramientos.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const sede=await import('../dist/universidadesNorte.js').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND')return null;throw e})
assert.ok(sede,'Las universidades del norte no tienen módulo: siguen los predios genéricos')
const {dentro,edificios,celdasUniversidades,universidades=[]}=sede
for(const id of ['militar','libre','uniminuto','agustiniana','compensar','monserrate','tecnologica','sena','santarosa','perdomo'])assert.ok(universidades.some(c=>c.id===id),'Falta el campus '+id+': siguen los predios genéricos')
const linea=(await readFile(new URL('sedes.js',dist),'utf8')).split('\n').find(l=>l.includes("import('./universidadesNorte.js')"))
for(const id of celdasUniversidades)assert.ok(linea?.match(/'([^']+)'/)[1].split(' ').includes(id),'sedes.js no carga el módulo en '+id)
// Triángulos propios del módulo por celda: [lejos, media, cerca]. Medidos con construirSector contra lo que había
// (cerca, menos de 20 % más; media y lejos, sin subir).
const tope=JSON.parse(await readFile(new URL('universidades/tope.json',import.meta.url)))
const vias=[],solidos=[],vistos=new Set(),quita=new Set(universidades.flatMap(c=>c.quita)),porCelda={},fallas=[]
const materiales=new Set(['solid','glass','urbano','ladrilloFoto','cement','pavers','paving','road','grass'])
const centro=r=>[0,1].map(k=>r.reduce((s,p)=>s+p[k],0)/r.length)
const rect=(x,z,f,l,w)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*l/2*Math.cos(f)-b*w/2*Math.sin(f),z+a*l/2*Math.sin(f)+b*w/2*Math.cos(f)])
for(const id of celdasUniversidades){
 const d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/urbana/'+id+'.bin',dist)).catch(()=>readFile(new URL('ciudad/'+id+'.bin',dist)))))
 for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 for(const z of d[2])z[1]=z[1].map(q=>[q[0]/10,q[1]/10])
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 await sede.prepararCelda(id)
 sede.arboladoOnce(id,d);const n0=JSON.stringify(d);sede.arboladoOnce(id,d);assert.equal(JSON.stringify(d),n0,'idempotente '+id)
 for(const v of d[0])if(v[2]!=='Vía de servicio')for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100])
 for(const p of d[1]){assert.ok(!quita.has(p[0]),'sigue el predio viejo '+p[0]);solidos.push(p[3]);if(sede.sustituye(p[0]))vistos.add(p[0]);else for(const e of edificios)if(dentro(e.p,...centro(p[3])))fallas.push('edificio genérico '+p[0]+' dentro de uno de '+e.campus)}
 for(const [t,r] of d[2])assert.ok(t!==4||!r.length||!universidades.some(c=>dentro(c.lindero,...centro(r))),'cancha genérica en '+id)
 for(const [x,z] of d[3])for(const e of edificios)assert.ok(!dentro(e.p,x,z),'árbol dentro de un edificio de '+e.campus)
 for(const m of [sede,cercas])m.murosInstitucionales(id,(x,z,w,l,f=0)=>{assert.ok([x,z,w,l,f].every(Number.isFinite)&&w>0&&l>0);solidos.push(rect(x,z,f,w,l))})
 for(const n of [0,1,2]){
  let c=0
  const punto=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-8&&p[1]<80,id+' '+p)
  const b={face(m,p){assert.ok(materiales.has(m),m);assert.ok(p.length===3||p.length===4,'cara de '+p.length);p.forEach(punto);c+=p.length-2},
   box(m,k,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z]);c+=12},rod(m,k,a,q,r,s,l=6){punto(a);punto(q);c+=2*l}}
  for(const _ of sede.dibujar(b,{id},n,d,altura,T));
  (porCelda[id]??=[])[n]=c
 }
 for(const n of [0,1,2])if(!(porCelda[id][n]<=tope[id]?.[n]))fallas.push('triángulos de '+id+' en el nivel '+n+': '+porCelda[id][n]+' contra '+tope[id]?.[n])
}
for(const e of edificios)assert.ok(vistos.has(e.id),'edificio sin celda en '+e.campus)
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const contorno=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/3)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
const holgura=p=>vias.reduce((m,[a,b,w])=>Math.min(m,aSeg(p,a,b)-w),1e9)
for(const c of universidades){
 const alBorde=p=>Math.min(...c.lindero.map((a,i)=>aSeg(p,a,c.lindero[(i+1)%c.lindero.length])))
 // El piso puede salir hasta el andén; lo demás, no.
 for(const [n,r] of [...c.edificios.map((e,i)=>['edificio '+i,e.p]),...c.canchas.map(q=>['cancha '+q[0],q[1]]),...c.pisos.map((q,i)=>['piso '+i,q[1]]),...c.anillos.map(q=>['pista',q[0]])])for(const p of contorno(r)){
  if(!dentro(c.lindero,...p)&&alBorde(p)>(n.startsWith('piso')?5:2.5)){fallas.push(c.id+': '+n+' fuera del lote '+p.map(Math.round));break}
  if(holgura(p)<1.5){fallas.push(c.id+': '+n+' a menos de 1,5 m de la calzada '+p.map(Math.round));break}
 }
 // Por cada portería se pasa caminando, de tres metros afuera a ocho adentro.
 for(const [x,z] of c.puertas){
  let m;c.lindero.forEach((a,i)=>{const b=c.lindero[(i+1)%c.lindero.length],d=aSeg([x,z],a,b);if(!m||d<m.d)m={d,a,b}})
  const l=Math.hypot(m.b[0]-m.a[0],m.b[1]-m.a[1]);let n=[-(m.b[1]-m.a[1])/l,(m.b[0]-m.a[0])/l]
  if(!dentro(c.lindero,x+n[0]*6,z+n[1]*6))n=[-n[0],-n[1]]
  for(let s=-3;s<=8;s+=.5){const p=[x+n[0]*s,z+n[1]*s];if(solidos.some(r=>dentro(r,...p))){fallas.push(c.id+': portería tapada en '+p.map(v=>v.toFixed(1)));break}}
 }
}
console.log(edificios.length,'edificios; triángulos por celda (lejos/media/cerca)',Object.entries(porCelda).map(([k,v])=>k+' '+v.join('/')).join(', '))
assert.deepEqual(fallas,[])
console.log('ok')
