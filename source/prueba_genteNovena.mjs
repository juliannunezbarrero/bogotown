// Guardas, vecinos y visitantes de las porterías de la Carrera 9: puestos libres, vano despejado y guion completo.
import assert from 'node:assert/strict'
import {readFile,readdir} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
const G=await import('../dist/genteNovena.js'),D=await import('../dist/conjuntosNovenaDatos.js'),{dentro}=await import('../dist/almacenesMarcas.js'),C=await import('../dist/conjuntosNovena.js')
const dir=new URL('predios/cerramientos/',import.meta.url),vanos=[]
for(const f of await readdir(dir))if(f.startsWith('conjuntosNovena-'))vanos.push(...JSON.parse(await readFile(new URL(f,dir))).porterias)
assert.equal(vanos.length,G.porterias.length)
const predios=[],vias=[]
for(const id of C.celdasConjuntos){
 const d=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
 for(const l of [d[0].map(v=>v[3]),d[1].map(p=>p[3]),d[2].map(z=>z[1])])for(const r of l)for(const q of r){q[0]/=10;q[1]/=10}
 for(const t of d[3]){t[0]/=10;t[1]/=10}
 C.arboladoOnce(id,d);predios.push(...d[1]);vias.push(...d[0])
}
const aVia=([x,z],r)=>r.slice(1).reduce((m,q,i)=>{const a=r[i],u=q[0]-a[0],v=q[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)));return Math.min(m,Math.hypot(x-a[0]-u*t,z-a[1]-v*t))},1e9)
for(const g of G.porterias){
 assert.ok(vanos.some(v=>Math.hypot(v.x-g.p[0],v.z-g.p[1])<.3&&v.ancho>=g.medio*2-.01),'sin vano en '+g.id)
 const r=G.plan(g)
 for(const q of [...r.guarda,...r.charla,...r.camino]){
  for(const p of predios)assert.ok(!dentro(p[3],...q),g.id+': alguien dentro del edificio '+p[0]+' '+q)
  for(const v of vias)assert.ok(aVia(q,v[3])>2.4,g.id+': alguien en la calzada '+v[2]+' '+q)
 }
 // Del andén al patio se pasa por el vano, no por la reja.
 assert.ok(g.medio-1.7<g.medio-.5&&Math.abs(g.medio-1.7)<g.medio)
}
// Un rato junto a cada portería, un susto y retirada.
let vivos=0,max=0;const p={x:0,z:0},todos=[]
const s=G.crearGente({p,bloqueo:()=>false,despedir:()=>vivos--,llamar:o=>{vivos++;max=Math.max(max,vivos);const q={...o,vel:1.3,espera:false};todos.push(q);return q}})
for(const g of G.porterias){
 [p.x,p.z]=G.en(g,-9,3);todos.length=0
 for(let i=0;i<60*90;i++){s.actualizar(1/60);for(const q of todos)assert.ok(Number.isFinite(q.x+q.z+q.rumbo))}
 const a=s.activas.get(g);assert.ok(a,g.id);assert.ok(a.guarda.modelo==='vigilante01'&&Math.hypot(a.guarda.x-g.p[0],a.guarda.z-g.p[1])<6)
 assert.ok(todos.length>4,'no entra ni sale nadie en '+g.id)
 if(!g.solo){
  const q=a.gente[1],x=q.x,z=q.z;q.alarma={t:1,fin:5}
  for(let i=0;i<120;i++)s.actualizar(1/60)
  assert.ok(Math.hypot(q.x-x,q.z-z)>1.5,'no corre con el susto')
 }
}
p.x=p.z=0;s.actualizar(1);assert.equal(vivos,0);assert.ok(max<=8,'demasiada gente '+max)
console.log('Porterías de la Novena: '+G.porterias.length+', hasta '+max+' personas a la vez')
