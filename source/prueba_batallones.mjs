// Batallones y cantones: volúmenes en su lote, nada sobre calzadas ni andenes, caras de tres o cuatro puntos, portones cerrados,
// sin letreros ni nada que identifique lo de adentro, y topes de peso por celda armada.
//   node source/prueba_batallones.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'
import {porterias} from '../dist/cerramientosDatos.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const M=await import('../dist/batallones.js').catch(()=>null)
assert.ok(M,'Los batallones no tienen módulo: siguen las cajas genéricas sin muro')
const D=await import('../dist/batallonesDatos.js'),{dentro}=await import('../dist/prediosGrandesPiezas.js')
const fila=(await readFile(new URL('sedes.js',dist),'utf8')).match(/enCeldas\('([^']+)'\),\(\)=>import\('\.\/batallones\.js'\)/)
assert.ok(fila,'falta en sedes.js');assert.deepEqual(new Set(fila[1].split(' ')),new Set(M.celdasBatallones),'celdas de sedes.js')
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const vias=[],vistos=new Set(),mios=Object.values(D).flatMap(s=>s.edificios)
for(const id of M.celdasBatallones){
 const [i,j]=id.split('_').map(Number),d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+(sectorUrbano(i,j)?'urbana/':'')+id+'.bin',dist))))
 for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 for(const z of d[2])z[1]=z[1].map(q=>[q[0]/10,q[1]/10])
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 await M.prepararCelda(id);M.arboladoOnce(id,d);const n0=JSON.stringify([d[0].length,d[1].length,d[2].length,d[3]]);M.arboladoOnce(id,d)
 assert.equal(JSON.stringify([d[0].length,d[1].length,d[2].length,d[3]]),n0,'idempotente '+id)
 for(const v of d[0])if(v[2]!=='Vía de servicio')for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100])
 for(const p of d[1])if(M.sustituye(p[0]))vistos.add(p[0])
 for(const s of Object.values(D))if(s.suelo)for(const v of d[0])assert.ok(v[2]!=='Vía de servicio'||v[3].filter(q=>s.contornos.some(c=>dentro(c,...q))).length*2<v[3].length,'calle interna en '+id)
 for(const n of [0,1,2]){
  let c=0,antes=0
  // Bajo tierra hasta 28 m: en la ladera la base sigue el punto más bajo del lote.
  const pt=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-28&&p[1]<40,id+' '+p)
  const b={face(m,p){assert.ok(p.length===3||p.length===4,'cara de '+p.length);p.forEach(pt);c+=p.length-2},box(m,k,x,y,z){pt([x,y,z]);c+=12},rod(m,k,a,q){pt(a);pt(q);c+=14}}
  for(const _ of M.dibujar(b,{id},n,d,altura,T)){assert.ok(c-antes<2600,'paso de '+(c-antes)+' en '+id);antes=c}
 }
}
for(const e of mios)if(e[1])assert.ok(vistos.has(e[1]),'predio que no está en su celda: '+e[1])
const holgura=p=>vias.reduce((m,[a,b,w])=>Math.min(m,aSeg(p,a,b)-w),1e9)
for(const e of mios)for(const p of e[5])assert.ok(holgura(p)>.5,'edificio '+e[1]+' sobre la vía '+p)
for(const s of Object.values(D))for(const a of s.arboles){assert.ok(holgura(a)>1,'árbol en la calzada '+a);assert.ok(!s.edificios.some(e=>dentro(e[5],...a)),'árbol dentro de un edificio '+a)}
for(const q of M.cuerpos46)for(const p of q)assert.ok(holgura(p)>.5,'portada sobre la vía '+p)
// --- Todas las entradas de estos predios están cerradas: no se recorre su interior.
const fichas=['caldas','canton-norte','canton-sur','guardia','mantenimiento'],puertas=Object.values(porterias).flat();let cerradas=0
for(const f of fichas)for(const g of JSON.parse(await readFile(new URL(`../source/predios/cerramientos/batallon-${f}.json`,import.meta.url),'utf8')).porterias){
 const p=puertas.find(p=>p.ancho===g.ancho&&Math.hypot(p.x-g.x,p.z-g.z)<9);assert.ok(p&&!p.abierta,'portón abierto o sin compilar en '+f);cerradas++}
// --- Límite del encargo: sin letreros y sin datos que identifiquen lo de adentro.
for(const f of ['batallones','batallonesDatos'])assert.ok(!/rotulo\(|fillText|escribe\(|polvor|armament|dep[oó]sito|antena|garita|c[aá]mara|helipuerto|tanque/i.test(await readFile(new URL(f+'.js',dist),'utf8')),'detalle no permitido en '+f)
// --- Peso de la celda completa: [lejos, media y cerca antes de este módulo].
const antes={'5_-5':[7376,18226,69393],'5_-4':[10347,28043,91771],'6_38':[15051,30205,93334],'-10_27':[4306,11539,32562],'-9_29':[5145,14429,51569],'-1_64':[2997,8202,22488],'5_47':[12506,27251,100885]}
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{construirSector}=await preparar(false),peso=[]
for(const [id,v] of Object.entries(antes))for(const [n,tope] of [[0,v[0]*1.02],[1,v[1]*1.02],[2,v[2]*1.2]]){
 const g=await construirSector(id,n);let t=0
 g.traverse(o=>{if(o.isMesh&&o.geometry?.attributes.position)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)})
 assert.ok(t<=tope,id+' nivel '+n+': '+Math.round(t)+' triángulos, tope '+Math.round(tope));peso.push(id+'/'+n+' '+Math.round(t))
}
console.log('Batallones:',mios.length,'volúmenes,',M.celdasBatallones.length,'celdas,',cerradas,'portones cerrados. Triángulos:',peso.join(' · '))
process.exit(0)
