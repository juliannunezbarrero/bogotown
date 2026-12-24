// Grandes almacenes del centro y el sur: volumen en su lote, nada sobre la calzada, logos con su placa detrás y cupos libres.
//   node source/prueba_almacenesSur.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const {altura}=await import('../dist/relieve.js')
const A=await import('../dist/almacenesSur.js').catch(()=>null)
assert.ok(A,'Los almacenes no tienen módulo: siguen los predios genéricos')
const D=await import('../dist/almacenesSurDatos.js'),M=await import('../dist/almacenesMarcas.js'),{dentro,celdaDe}=M
const sedes=await readFile(new URL('sedes.js',dist),'utf8'),celdas=sedes.match(/enCeldas\('([^']+)'\),\(\)=>import\('\.\/almacenesSur\.js'\)/)?.[1].split(' ')??[]
assert.deepEqual([...A.celdasAlmacenes].sort(),[...celdas].sort(),'celdas de sedes.js')
// Logos: piezas convexas de tres o cuatro puntos; lo que va encima cae sobre la placa.
for(const [f,suelto] of [['logoAlkosto'],['logoExito',1],['logoJumbo'],['logoEasy'],['logoHomecenter',1],['logoConstructor',1],['logoPriceSmart'],['logoMakro',1],['logoDecathlon'],['logoSmartFit'],['logoDollarcity'],['logoMetro']])for(const n of [0,1,2]){
 const l=M[f](n);assert.ok(l.length&&l.every(([c,p])=>/^#[0-9a-f]{6}$/.test(c)&&(p.length===3||p.length===4)&&p.flat().every(Number.isFinite)),f)
 assert.ok(l.reduce((s,[,p])=>s+p.length-2,0)<800,f+' pesado')
 if(suelto||!n)continue
 const caja=q=>[0,1].flatMap(i=>[Math.min(...q.flatMap(([,p])=>p.map(v=>v[i]))),Math.max(...q.flatMap(([,p])=>p.map(v=>v[i])))]),a=caja(l.filter(p=>!p[2])),b=caja(l.filter(p=>p[2]))
 assert.ok(b[0]>a[0]&&b[1]<a[1]&&b[2]>=a[2]&&b[3]<=a[3],f+' se sale de su placa')
}
const vias=[],solidos=[],caras={},vistos=new Set(),materiales=new Set(['solid','glass','road','paving','ladrilloFoto','grass'])
const crudas=new Set(celdas.flatMap(c=>{const [i,j]=c.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].map(b=>i+a+'_'+(j+b)))}))
const celda=async id=>{for(const c of ['urbana/','','norte/'])try{return await readFile(new URL('ciudad/'+c+id+'.bin',dist))}catch{}throw Error('sin celda '+id)}
for(const id of crudas){
 const d=JSON.parse(gunzipSync(await celda(id)))
 for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 for(const v of d[0])for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100,v[2]])
 if(!celdas.includes(id)){for(const p of d[1]){assert.ok(!(p[0] in D.predios),'el predio '+p[0]+' vive en '+id+' y nadie lo quita');solidos.push(p)}continue}
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 await A.prepararCelda(id);A.arboladoOnce(id,d);const n0=JSON.stringify(d);A.arboladoOnce(id,d);assert.equal(JSON.stringify(d),n0,'idempotente '+id)
 for(const p of d[1]){solidos.push(p);if(A.sustituye(p[0]))vistos.add(p[0])}
 for(const [x,z] of d[3])for(const p of Object.values(D.predios))assert.ok(!p||!dentro(p,x,z),'árbol dentro de un almacén')
 for(const n of [0,1,2]){
  let c=0
  const punto=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-7&&p[1]<75,id+' '+p)
  const b={face(m,p){assert.ok(materiales.has(m),m);assert.ok(p.length===3||p.length===4,'cara de '+p.length);p.forEach(punto);c+=p.length-2},box(m,k,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z]);c+=12},rod(m,k,a,q,r,s,N=7){punto(a);punto(q);c+=N*2}}
  for(const _ of A.dibujar(b,{id},n,d,altura,T,null));
  (caras[id]??=[])[n]=c
 }
}
const ids=Object.keys(D.predios).filter(i=>D.predios[i]).map(Number)
assert.deepEqual([...vistos].sort(),ids.sort(),'huellas sin celda')
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const contorno=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
const holgura=p=>vias.reduce((m,[a,b,w,s])=>{const h=aSeg(p,a,b)-w;return h<m[0]?[h,s]:m},[1e9])
const revisar=(p,que,minimo)=>{const [h,q,v]=contorno(p).map(q=>{const [h,v]=holgura(q);return [h,q,v]}).sort((a,b)=>a[0]-b[0])[0];if(process.env.VER)console.log(que,h.toFixed(1),q.map(v=>v.toFixed(0)).join(','),v);else assert.ok(h>minimo,que+' a '+h.toFixed(1)+' m de '+v+' en '+q)}
for(const i of ids)revisar(D.predios[i],'predio '+i,1.2)
for(const l of D.lotes)l.pisos.forEach((p,i)=>revisar(p,l.id+' piso '+i,.8))
// Cada cupo en su piso, sin edificio encima ni otro cupo pisándolo.
for(const l of D.lotes){
 assert.ok(l.cupos.length>40,l.id)
 for(const [i,c] of l.cajones.entries()){
  assert.ok(l.pisos.some(p=>dentro(p,c.x,c.z)),l.id+' cupo fuera del asfalto '+c.x+','+c.z)
  for(const p of solidos)assert.ok(!dentro(p[3],c.x,c.z),l.id+' cupo bajo el predio '+p[0])
  for(const o of l.cajones.slice(i+1))assert.ok(Math.hypot(o.x-c.x,o.z-c.z)>2.3,l.id+' cupos encimados')
 }
}
// Las huellas no se enciman con otros predios.
for(const i of ids)for(const p of solidos)if(p[0]!==i&&!ids.includes(p[0]))for(const q of p[3])assert.ok(!dentro(D.predios[i],...q),'el predio '+p[0]+' entra en '+i)
for(const [id,[a,b,c]] of Object.entries(caras))assert.ok(a<900&&b<2800&&c<7600,id+' pesa '+[a,b,c])
// El borde del asfalto no lleva pasto y la marca de cada tienda llega al dibujo.
{const d=[[],[],[],[]];A.arboladoOnce('-36_54',d);assert.ok(d[0].sinAnden(-9240,13665)&&!d[0].sinAnden(-9201.5,13658),'borde del parqueadero')}
console.log('Almacenes: '+ids.length+' volúmenes, '+D.lotes.reduce((s,l)=>s+l.cupos.length,0)+' cupos; triángulos lejos/medio/cerca',JSON.stringify(caras))
process.exit(0)
