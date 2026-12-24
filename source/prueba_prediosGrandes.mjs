// Predios grandes: cada edificio con su modelo, nada sobre calzadas públicas ni andenes, caras de tres o cuatro puntos,
// recorrido a pie desde la calle y topes de peso por celda armada.
//   node source/prueba_prediosGrandes.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'
import * as cercas from '../dist/cerramientos.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const M=await import('../dist/prediosGrandes.js').catch(()=>null)
assert.ok(M,'Los predios grandes no tienen módulo: siguen las cajas genéricas')
const D=await import('../dist/prediosGrandesDatos.js'),{dentro}=await import('../dist/prediosGrandesPiezas.js')
const sedes=await readFile(new URL('sedes.js',dist),'utf8'),fila=sedes.match(/enCeldas\('([^']+)'\),\(\)=>import\('\.\/prediosGrandes\.js'\)/)
assert.ok(fila,'falta en sedes.js');assert.deepEqual(new Set(fila[1].split(' ')),new Set(M.celdasPredios),'celdas de sedes.js')
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const rect=(x,z,f,w,l)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+Math.cos(f)*a*w/2-Math.sin(f)*b*l/2,z+Math.sin(f)*a*w/2+Math.cos(f)*b*l/2])
const vias=[],internas=[],propios=[],solidos=[],vistos=new Set(),mios=new Map(Object.values(D).flatMap(s=>s.edificios.filter(e=>e[1]).map(e=>[e[1],e]))),quitados=new Set(Object.values(D).flatMap(s=>s.quitar))
for(const id of M.celdasPredios){
 const [i,j]=id.split('_').map(Number),d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+(sectorUrbano(i,j)?'urbana/':'')+id+'.bin',dist))))
 for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 for(const z of d[2])z[1]=z[1].map(q=>[q[0]/10,q[1]/10])
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 for(const v of d[0])if(!/^(Vía de servicio|Zona Franca)/.test(v[2]))for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100])
 for(const v of d[0])if(/^Zona Franca/.test(v[2]))for(let k=1;k<v[3].length;k++)internas.push([v[3][k-1],v[3][k],v[0]/100])
 await M.prepararCelda(id);M.arboladoOnce(id,d)
 const n0=JSON.stringify([d[0].length,d[2].length,d[3]]);M.arboladoOnce(id,d);assert.equal(JSON.stringify([d[0].length,d[2].length,d[3]]),n0,'idempotente '+id)
 for(const p of d[1]){assert.ok(!quitados.has(p[0]),'sigue '+p[0]);if(M.sustituye(p[0])){vistos.add(p[0]);solidos.push(...M.huellasNacional(p[0]))}else solidos.push(p[3])}
 for(const [x,z] of d[3])for(const e of mios.values())if(e[0]===id)assert.ok(!dentro(e[4],x,z),'árbol dentro de '+e[1])
 for(const m of [M,cercas])m.murosInstitucionales(id,(x,z,w,l,f=0)=>{assert.ok([x,z,w,l,f].every(Number.isFinite)&&w>0&&l>0,'muro '+[x,z,w,l,f]);solidos.push(rect(x,z,f,w,l));if(m===M)propios.push(rect(x,z,f,w,l))})
 for(const n of [0,1,2]){
  let c=0,antes=0
  const pt=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-9&&p[1]<48,id+' '+p)
  const b={face(m,p){assert.ok(p.length===3||p.length===4,'cara de '+p.length);p.forEach(pt);c+=p.length-2},box(m,k,x,y,z){pt([x,y,z]);c+=12},rod(m,k,a,q){pt(a);pt(q);assert.ok(Math.hypot(...a.map((v,i)=>v-q[i]))>1e-4,'barra nula '+id);c+=14}}
  for(const _ of M.dibujar(b,{id},n,d,altura,T,{})){assert.ok(c-antes<2600,'paso de '+(c-antes)+' triángulos en '+id);antes=c}
 }
}
assert.equal(vistos.size,mios.size,'predios que no están en su celda')
// --- Ningún edificio modelado pisa una calzada pública.
const holgura=p=>vias.reduce((m,[a,b,w])=>Math.min(m,aSeg(p,a,b)-w),1e9)
for(const s of Object.values(D)){
 for(const e of s.edificios)for(const p of e[4])assert.ok(holgura(p)>.5,'edificio '+e[1]+' sobre la vía '+p+' '+holgura(p).toFixed(1))
 for(const a of s.arboles)assert.ok(holgura(a)>.5,'árbol en la calzada '+a)
}
// --- Los cupos de carros caben fuera de sólidos y calles internas.
for(const l of M.parqueaderos)for(const c of l.cupos){assert.ok(!solidos.some(r=>dentro(r,c.x,c.z)),'cupo dentro de un sólido '+[c.x,c.z]);assert.ok(internas.every(([u,v,w])=>aSeg([c.x,c.z],u,v)>w+1),'cupo en la calle '+[c.x,c.z])}
// --- Nada de lo propio (camiones, columnas, muros, porterías) queda sobre las calles internas de la Zona Franca.
for(const r of propios)for(const [i,a] of r.entries()){
 const b=r[(i+1)%4],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1]));for(let k=0;k<n;k++){const p=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],h=internas.reduce((m,[u,v,w])=>Math.min(m,aSeg(p,u,v)-w),1e9);assert.ok(h>.15,'sobre la calle interna '+p.map(v=>v.toFixed(1))+' '+h.toFixed(1))}
}
// --- A pie: rejilla de 50 cm con el cuerpo de 28 cm de radio.
const R=.28,P=.5
function llegar(ini,[X0,X1,Z0,Z1]){
 const A=Math.round((X1-X0)/P),B=Math.round((Z1-Z0)/P),m=new Uint8Array(A*B),v=new Uint8Array(A*B)
 for(const r of solidos){
  const xs=r.map(p=>p[0]),zs=r.map(p=>p[1]),a=Math.max(0,Math.floor((Math.min(...xs)-R-X0)/P)),b=Math.min(A-1,Math.ceil((Math.max(...xs)+R-X0)/P)),c=Math.max(0,Math.floor((Math.min(...zs)-R-Z0)/P)),d=Math.min(B-1,Math.ceil((Math.max(...zs)+R-Z0)/P))
  for(let i=a;i<=b;i++)for(let j=c;j<=d;j++)if(!m[j*A+i]){const p=[X0+i*P,Z0+j*P];if(dentro(r,...p)||r.some((q,k)=>aSeg(p,q,r[(k+1)%r.length])<R))m[j*A+i]=1}
 }
 const celda=([x,z])=>Math.round((z-Z0)/P)*A+Math.round((x-X0)/P),pila=[celda(ini)];assert.ok(!m[pila[0]],'arranca dentro de un sólido '+ini);v[pila[0]]=1
 while(pila.length){const c=pila.pop(),i=c%A;for(const n of [i?c-1:-1,i<A-1?c+1:-1,c-A,c+A])if(n>=0&&n<A*B&&!v[n]&&!m[n]){v[n]=1;pila.push(n)}}
 return p=>!!v[celda(p)]
}
const recorridos=[
 ['Escuela Militar',[-1444,1000],[-1720,-1395,690,1010],[[-1480,964],[-1492,944],[-1640,790],[-1680,730]]],
 ['Estadio Olaya Herrera',[-745,11941],[-850,-500,11790,12175],[[-655,11965],[-712,11962],[-705,12068],[-640,12062],[-777,12045],[-752,11985],[-590,11875]]],
 ['Zona Franca, norte',[-9946,5238],[-10010,-9890,5195,5420],[[-9956,5266],[-9990,5345],[-9978,5300]]],
 ['Zona Franca, oriente',[-9850,5718],[-9930,-9780,5570,5800],[[-9866,5712],[-9860,5698],[-9850,5600]]]
]
for(const [nombre,ini,zona,metas] of recorridos){const llega=llegar(ini,zona);for(const p of metas)assert.ok(llega(p),nombre+': no se llega a '+p)}
// --- Peso de la celda completa: [de cerca y a media distancia antes de estos modelos].
// Donde pasan ya la 13, la 68 u otras obras, medido con ellas y sin prediosGrandes.js.
const antes={'-7_3':[41673,8389],'-6_3':[37743,8279],'-6_4':[72107,14948],'-8_4':[75653,16718],'-7_4':[57407,12729],'-3_47':[100092,27242],'-3_48':[92319,26398],'-2_47':[70442,20928],'-2_48':[89520,28154],'-38_22':[48493,16148],'-39_21':[48368,15716],'-39_22':[20917,6967],'-39_23':[31563,8899],'-40_22':[20039,5577],'-40_23':[21419,6578],'-41_23':[16977,5233],'-41_24':[17766,5781]}
// La reja del canal y la de la Carrera 50 pasan por dos celdas de casas: ahí la media distancia sube 3,6 y 3,7 %.
const holgado={'-6_2':[91635,16365],'-5_3':[112372,21003]}
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{construirSector}=await preparar(false),peso=[]
for(const [id,[cerca,media]] of Object.entries({...antes,...holgado}))for(const [n,tope] of [[1,media*(holgado[id]?1.04:1.03)],[2,cerca*1.2]]){
 const g=await construirSector(id,n);let t=0
 g.traverse(o=>{if(o.isMesh&&o.geometry?.attributes.position)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)})
 assert.ok(t<=tope,id+' nivel '+n+': '+Math.round(t)+' triángulos, tope '+Math.round(tope));peso.push(id+'/'+n+' '+Math.round(t))
}
// --- El logo se dibuja con caras propias y ninguna letra de texto llega a los módulos.
for(const f of ['prediosGrandes','prediosGrandesEscuela','prediosGrandesOlaya','prediosGrandesZona','prediosGrandesPiezas'])assert.ok(!/rotulo\(|fillText/.test(await readFile(new URL(f+'.js',dist),'utf8')),'letrero con texto en '+f)
console.log('Predios grandes:',mios.size,'edificios,',M.celdasPredios.length,'celdas,',recorridos.length,'recorridos a pie. Triángulos:',peso.join(' · '))
process.exit(0)
