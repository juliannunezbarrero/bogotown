// Sede de Compensar de la Avenida 68: edificios en su lote, canchas a la medida, cerramiento cerrado
// salvo en las entradas y recorrido a pie por porterías y senderos.
//   node source/prueba_compensar.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import * as cercas from '../dist/cerramientos.js'
import {pasarelasZonas} from '../dist/crucesZonas.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const sede=await import('../dist/compensar.js').catch(()=>null)
assert.ok(sede,'La sede de Compensar no tiene módulo: siguen los predios genéricos')
const D=await import('../dist/compensarDatos.js'),{dentro}=sede
assert.match(await readFile(new URL('sedes.js',dist),'utf8'),/zona\(-17,-14,15,17\),\(\)=>import\('\.\/compensar\.js'\)/)
const vias=[],solidos=[],agua=[],vistos=new Set(),caras=[0,0,0],alturas={}
let turno=0
const materiales=new Set(['solid','glass','ladrilloFoto','cement','pavers','paving','road','grass','estanque'])
for(let i=-17;i<=-14;i++)for(let j=15;j<=17;j++){
 const id=i+'_'+j,d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/urbana/'+id+'.bin',dist))))
 for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 for(const z of d[2])z[1]=z[1].map(q=>[q[0]/10,q[1]/10])
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 await sede.prepararCelda(id)
 sede.arboladoOnce(id,d);const n0=JSON.stringify(d);sede.arboladoOnce(id,d);assert.equal(JSON.stringify(d),n0,'idempotente '+id)
 for(const v of d[0])for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100,v[2]])
 for(const p of d[1]){assert.ok(!D.reemplazados.has(p[0]),'sigue el predio viejo '+p[0]);solidos.push(p[3]);if(sede.sustituye(p[0]))vistos.add(p[0])}
 for(const [t,r] of d[2]){if(t===3)agua.push(r);assert.ok(t!==4||!D.globos.some(g=>r.length&&dentro(g,r.reduce((s,p)=>s+p[0]/r.length,0),r.reduce((s,p)=>s+p[1]/r.length,0))),'cancha genérica en '+id)}
 for(const [x,z] of d[3])for(const e of D.edificios)assert.ok(!dentro(e.p,x,z),'árbol en '+e.n)
 for(const m of [sede,cercas])m.murosInstitucionales(id,(x,z,w,l,f=0)=>{
  assert.ok([x,z,w,l,f].every(Number.isFinite)&&w>0&&l>0);solidos.push(D.rect(x,z,f,w,l))
 })
 for(const n of [0,1,2]){
  let c=0,antes=0
  const punto=p=>{assert.ok(p.every(Number.isFinite)&&p[1]>-6&&p[1]<32,id+' '+p);alturas[id]=Math.max(alturas[id]??0,p[1])}
  const b={face(m,p){assert.ok(materiales.has(m),m);assert.ok(p.length===3||p.length===4);p.forEach(punto);c+=p.length-2},
   box(m,k,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z]);c+=12},rod(m,k,a,q){punto(a);punto(q);assert.ok(Math.hypot(...a.map((v,i)=>v-q[i]))>1e-4,id+' barra nula');c+=12}}
  for(const _ of sede.dibujar(b,{id},n,d,altura,T,{estanque:1})){turno=Math.max(turno,c-antes);antes=c}
  caras[n]+=c
 }
}
assert.equal(vistos.size,D.edificios.length,'edificios sin celda')
// --- Nada sobre la calzada ni el andén: 2,2 m libres desde el borde de toda vía pública.
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const publicas=vias.filter(v=>v[3]!=='Vía de servicio'),holgura=p=>publicas.reduce((m,[a,b,w])=>Math.min(m,aSeg(p,a,b)-w),1e9)
const contorno=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
const enGlobo=(p,m=0)=>D.globos.some(g=>dentro(g,...p)||m&&g.some((a,i)=>aSeg(p,a,g[(i+1)%g.length])<m))
for(const e of D.edificios)for(const p of contorno(e.p)){assert.ok(enGlobo(p,1.5),e.n+' fuera del lote '+p);assert.ok(holgura(p)>2.2,e.n+' sobre el andén '+p)}
for(const [,,p] of D.pisos)for(const q of contorno(p))assert.ok(holgura(q)>2.2,'piso sobre el andén '+q)
// --- Canchas con medida real, separadas entre sí y de los edificios.
const medidas={futbol:[[100,110],[64,75]],tenis:[[34,37],[16,19]],tenisRojo:[[36,42],[18,21]],multiple:[[28,34],[14,16]],sintetica:[[25,42],[16,25]],prado:[[24,26],[15,18]],voley:[[12,14],[9,10]],tenisAzul:[[13,17],[10,13]]}
assert.equal(D.canchas.filter(c=>c[0]==='futbol').length,3)
assert.equal(D.canchas.filter(c=>c[0]==='multiple').length,4)
assert.equal(D.canchas.filter(c=>c[0].startsWith('tenis')).length,13)
const cajas=D.canchas.map(([t,x,z,f,l,w])=>{
 const [[a,b],[c,d]]=medidas[t];assert.ok(l>=a&&l<=b&&w>=c&&w<=d,t+' de '+l+' × '+w)
 const r=D.rect(x,z,f,l-.6,w-.6);for(const p of contorno(r)){assert.ok(enGlobo(p),t+' fuera de la sede '+p);assert.ok(holgura(p)>2.2,t+' sobre vía '+p)
  for(const e of D.edificios)assert.ok(!dentro(e.p,...p),t+' bajo '+e.n);for(const [w2,l2] of D.calles)for(let k=1;k<l2.length;k++)assert.ok(aSeg(p,l2[k-1],l2[k])>w2/2,t+' sobre una vía interna '+p)}
 return r
})
cajas.forEach((r,i)=>cajas.forEach((q,j)=>{if(i!==j)for(const p of contorno(r))assert.ok(!dentro(q,...p),'canchas '+i+' y '+j+' montadas')}))
for(const c of sede.cajones)assert.ok(holgura([c.x,c.z])>4&&!D.edificios.some(e=>dentro(e.p,c.x,c.z)),'cajón fuera de sitio '+c.x+','+c.z)
// --- Recorrido a pie: rejilla de 40 cm con el cuerpo de 28 cm de radio.
const X0=-4430,Z0=3750,P=.4,A=2050,B=1200,R=.28
const pintar=lista=>{const m=new Uint8Array(A*B);for(const r of lista){
 const xs=r.map(p=>p[0]),zs=r.map(p=>p[1]),a=Math.max(0,Math.floor((Math.min(...xs)-R-X0)/P)),b=Math.min(A-1,Math.ceil((Math.max(...xs)+R-X0)/P)),c=Math.max(0,Math.floor((Math.min(...zs)-R-Z0)/P)),d=Math.min(B-1,Math.ceil((Math.max(...zs)+R-Z0)/P))
 for(let i=a;i<=b;i++)for(let j=c;j<=d;j++){if(m[j*A+i])continue;const p=[X0+i*P,Z0+j*P];if(dentro(r,...p)||r.some((q,k)=>aSeg(p,q,r[(k+1)%r.length])<R))m[j*A+i]=1}}return m}
const celda=([x,z])=>Math.round((z-Z0)/P)*A+Math.round((x-X0)/P)
const andar=(m,desde)=>{const v=new Uint8Array(A*B),pila=[celda(desde)];assert.ok(!m[pila[0]],'arranca dentro de un sólido '+desde);v[pila[0]]=1
 while(pila.length){const c=pila.pop(),i=c%A;for(const n of [i?c-1:-1,i<A-1?c+1:-1,c-A,c+A])if(n>=0&&n<A*B&&!v[n]&&!m[n]){v[n]=1;pila.push(n)}}return v}
const cerca=JSON.parse(await readFile(new URL('predios/cerramientos/compensar.json',import.meta.url)))
const pozo=pintar(agua),mapa=pintar(solidos)
for(let c=0;c<A*B;c++)if(pozo[c]&&sede.pisoMuelle(X0+c%A*P,Z0+Math.floor(c/A)*P,R)===null)mapa[c]=1
const libre=andar(mapa,[-3666,4075])
const llega=p=>{const c=celda(p);for(const a of [0,1,-1,2,-2])for(const b of [0,1,-1,2,-2])if(libre[c+a+b*A])return true;return false}
for(const g of cerca.porterias)assert.ok(llega([g.x,g.z]),'no se pasa por '+g.nombre)
let puntos=0
for(const [,,l] of D.senderos)for(let k=1;k<l.length;k++){const n=Math.ceil(Math.hypot(l[k][0]-l[k-1][0],l[k][1]-l[k-1][1])/1.5)
 for(let t=0;t<=n;t++){const p=[l[k-1][0]+(l[k][0]-l[k-1][0])*t/n,l[k-1][1]+(l[k][1]-l[k-1][1])*t/n];assert.ok(llega(p),'sendero tapado en '+p.map(v=>v.toFixed(1)));puntos++}}
for(const [,x,z] of D.canchas)assert.ok(llega([x,z+1]),'cancha sin acceso '+x+','+z)
assert.ok(llega([D.eventos[0]+3,D.eventos[1]]),'la plaza de eventos no se puede cruzar')
// Con las porterías cerradas no hay por dónde colarse.
const tapado=mapa.slice(),tapas=pintar(cerca.porterias.map(g=>D.rect(g.x,g.z,0,g.ancho+2.4,g.ancho+2.4)));for(let i=0;i<tapado.length;i++)tapado[i]|=tapas[i]
const afuera=andar(tapado,[-3666,4075])
for(const p of [[-3950,3965],[-3745,3940],[-3730,4140],[-4260,4000],[-4390,4020],[-4100,3880]])assert.ok(!afuera[celda(p)],'cerramiento abierto: de la calle se llega a '+p)
// --- Puente de la 69: libra la calzada y sus escaleras caen fuera de ella.
const puente=pasarelasZonas.find(p=>p[0]==='Carrera 69 Compensar');assert.ok(puente,'falta el puente peatonal')
for(const [,,l] of puente[3])for(const [x,z,f] of l)if(!f)assert.ok(holgura([x,z])>2.2&&llega([x,z]),'escalera en '+x+','+z)
assert.ok(caras[0]<caras[1]&&caras[1]<caras[2],'niveles '+caras);assert.ok(turno<2200,'pico por turno '+turno)
assert.ok(alturas['-15_16']>18,'faltan las torres de la sede')
console.log(JSON.stringify({edificios:D.edificios.length,canchas:D.canchas.length,cajones:sede.cajones.length,senderos:puntos,triangulos:caras,turno}))
