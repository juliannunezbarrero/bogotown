// Plazoletas, cebras, cuadrículas y puestos entre los conjuntos de la Carrera 9.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
const P=await import('../dist/parquesNovena.js'),D=await import('../dist/parquesNovenaDatos.js'),{dentro}=await import('../dist/almacenesMarcas.js')
const c=q=>q.reduce((s,p)=>[s[0]+p[0]/q.length,s[1]+p[1]/q.length],[0,0]);let cambiados=0
const predios=[],vias=[]
for(const id of P.celdasParquesNovena){
 const d=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
 for(const l of [d[0].map(v=>v[3]),d[1].map(p=>p[3]),d[2].map(z=>z[1])])for(const r of l)for(const q of r){q[0]/=10;q[1]/=10}
 for(const t of d[3]){t[0]/=10;t[1]/=10}
 const antes=JSON.stringify(d[2]);P.arboladoOnce(id,d);if(JSON.stringify(d[2])!==antes)cambiados++
 predios.push(...d[1]);vias.push(...d[0])
}
assert.equal(cambiados,1,'los senderos del parque no se movieron')
const via=(q,r)=>r.slice(1).reduce((m,b,i)=>{const a=r[i],u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((q[0]-a[0])*u+(q[1]-a[1])*v)/(u*u+v*v)));return Math.min(m,Math.hypot(q[0]-a[0]-u*t,q[1]-a[1]-v*t))},1e9)
const aVia=q=>Math.min(...vias.map(v=>via(q,v[3])))
for(const [p] of D.suelos)for(const e of predios)assert.ok(!dentro(p,...c(e[3])),'adoquín bajo '+e[0])
for(const [x,z] of D.puestos){assert.ok(aVia([x,z])>3.4,'puesto en la calzada');for(const e of predios)assert.ok(!dentro(e[3],x,z))}
for(const b of D.cebras){const l=P.barras(b);assert.ok(l.length>=4&&l.length<=12,'cebra de '+l.length);for(const q of l)assert.ok(aVia(c(q))<6.5,'cebra por fuera '+aVia(c(q)))}
for(const q of D.cruces){const l=P.cuadricula(q);assert.ok(l.length>10&&l.length<50);for(const t of l)for(const v of t)assert.ok(Math.min(...q.map((a,i)=>via(v,[a,q[(i+1)%q.length]])))<.2||dentro(q,...v),'raya por fuera')}
const choques=[];for(const id of P.celdasParquesNovena)P.obstaculosFerroviarios(id,(...r)=>choques.push(r));assert.equal(choques.length,2)
// La línea amarilla va por el eje de la 11A y se corta en los cruces; y toda la pintura queda por encima de la calzada.
const linea=P.lineaOnce();assert.ok(linea.length>100);for(const q of linea){assert.ok(aVia(c(q))<.6,'línea fuera del eje '+aVia(c(q)));assert.ok(!D.cruces.some(r=>dentro(r,...c(q))),'línea sobre la cuadrícula')}
assert.ok(+(await readFile(new URL('../dist/parquesNovena.js',import.meta.url),'utf8')).match(/PINTURA=([.\d]+)/)[1]>.185,'la calzada tapa la pintura')
// Las caras se dan sobre el terreno: en un piso a 12 m, la sombrilla queda igual de baja que en uno plano.
const {herramientas}=await import('../dist/nacional.js'),THREE=await import('../dist/three.module.min.js')
const topes=[0,12].map(h=>{let t=0;const v=(m,p)=>{for(const q of p)t=Math.max(t,q[1])},b={face:v,rod(){}};P.puesto({...herramientas(b,()=>h,THREE),T:THREE,n:2},D.puestos[0]);return t})
assert.ok(Math.abs(topes[0]-topes[1])<.01&&topes[1]<3.2,'sombrilla volando a '+topes)
console.log('Parques de la Novena:',D.suelos.length,'pisos,',D.cebras.length,'cebras,',D.cruces.length,'cuadrículas')
