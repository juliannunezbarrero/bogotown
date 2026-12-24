// Hospitales del centro: cuerpos dentro de su lote y fuera de vías y andenes, letreros con pared detrás,
// caras de tres o cuatro puntos y recorrido a pie desde la calle hasta las puertas.
//   node source/prueba_hospitalesCentro.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura} from '../dist/relieve.js'
import * as cercas from '../dist/cerramientos.js'
import {horario,centro,borde,desde} from '../dist/nacional.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const H=await import('../dist/hospitalesCentro.js').catch(()=>null)
assert.ok(H,'Los hospitales del centro no tienen módulo: siguen los predios genéricos')
const D=await import('../dist/hospitalesCentroDatos.js'),{dentro}=H,sedes=await readFile(new URL('sedes.js',dist),'utf8')
const fila=sedes.match(/enCeldas\('([^']+)'\),\(\)=>import\('\.\/hospitalesCentro\.js'\)/)
assert.ok(fila,'falta en sedes.js');assert.deepEqual(new Set(fila[1].split(' ')),new Set(H.celdasHospitales),'celdas de sedes.js')
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const vias=[],solidos=[],quedan=new Set(),tri={}
const materiales=new Set(['solid','glass','ladrilloFoto','cement','pavers','paving','road','grass'])
for(const id of H.celdasHospitales){
 const d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/urbana/'+id+'.bin',dist))))
 for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 for(const z of d[2])z[1]=z[1].map(q=>[q[0]/10,q[1]/10])
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 await H.prepararCelda(id)
 H.arboladoOnce(id,d);const n0=JSON.stringify(d);H.arboladoOnce(id,d);assert.equal(JSON.stringify(d),n0,'idempotente '+id)
 for(const v of d[0])for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100,v[2]])
 for(const p of d[1]){assert.ok(!D.retirados.has(p[0]),'sigue '+p[0]);if(H.sustituye(p[0])){quedan.add(p[0]);solidos.push(...H.huellasNacional(p[0]))}else solidos.push(p[3])}
 for(const [x,z] of d[3])for(const e of D.edificios)for(const c of e.cuerpos)assert.ok(!dentro(c[0],x,z),'árbol dentro de '+e.nombre)
 for(const m of [H,cercas])m.murosInstitucionales(id,(x,z,w,l,f=0)=>{assert.ok([x,z,w,l,f].every(Number.isFinite)&&w>0&&l>0);solidos.push(D.rect(x,z,f,w,l))})
 tri[id]=[]
 for(const n of [0,1,2]){
  let c=0,antes=0,turno=0
  const pt=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-9&&p[1]<48,id+' '+p)
  const b={face(m,p){assert.ok(materiales.has(m),m);assert.ok(p.length===3||p.length===4,'cara de '+p.length);p.forEach(pt);c+=p.length-2},box(m,k,x,y,z){pt([x,y,z]);c+=12},rod(m,k,a,q,r,s,N=7){pt(a);pt(q);assert.ok(Math.hypot(...a.map((v,i)=>v-q[i]))>1e-4,'barra nula '+id);c+=N*2}}
  for(const _ of H.dibujar(b,{id},n,d,altura,T)){turno=Math.max(turno,c-antes);antes=c}
  tri[id].push(c);assert.ok(turno<2600,'paso de '+turno+' triángulos en '+id)
 }
}
assert.equal(quedan.size,D.edificios.length,'edificios sin su predio: '+D.edificios.filter(e=>!quedan.has(e.id)).map(e=>e.id+' '+e.nombre))
// --- Cada cuerpo en su lote, sin pisar vías: 1 m libre desde el borde de toda vía pública.
const publicas=vias.filter(v=>v[3]!=='Vía de servicio'),holgura=p=>publicas.reduce((m,[a,b,w])=>Math.min(m,aSeg(p,a,b)-w),1e9)
const contorno=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
for(const e of D.edificios)for(const c of e.cuerpos)for(const p of contorno(c[0]))assert.ok(holgura(p)>1,e.nombre+' sobre la vía '+p.map(v=>v.toFixed(1))+' '+holgura(p).toFixed(1))
for(const [,,p] of D.pisos)for(const q of contorno(p))assert.ok(holgura(q)>2,'piso sobre el andén '+q)
for(const a of D.arboles)assert.ok(holgura(a)>.6,'árbol en la calzada '+a)
// --- Letreros: caben en la pared que llevan detrás y ninguna letra falta en el alfabeto dibujado.
assert.ok(H.anchoLetras('HOSPITAL SANTA CLARA',.42,.26)<Math.hypot(D.muroClara[0][0]-D.muroClara[1][0],D.muroClara[0][1]-D.muroClara[1][1])-.4,'el rótulo de Santa Clara se sale del muro')
for(const t of ['HOSPITAL','SAN JUAN','DE DIOS'])assert.ok(H.anchoLetras(t,1.5)<11.5,t+' no cabe en el remate de la torre')
// --- A pie: rejilla de 50 cm con el cuerpo de 28 cm de radio, desde la acera hasta cada puerta.
const R=.28,P=.5
export function llegar(desde0,[X0,X1,Z0,Z1]){
 const A=Math.round((X1-X0)/P),B=Math.round((Z1-Z0)/P),m=new Uint8Array(A*B),v=new Uint8Array(A*B)
 for(const r of solidos){
  const xs=r.map(p=>p[0]),zs=r.map(p=>p[1]),a=Math.max(0,Math.floor((Math.min(...xs)-R-X0)/P)),b=Math.min(A-1,Math.ceil((Math.max(...xs)+R-X0)/P)),c=Math.max(0,Math.floor((Math.min(...zs)-R-Z0)/P)),d=Math.min(B-1,Math.ceil((Math.max(...zs)+R-Z0)/P))
  for(let i=a;i<=b;i++)for(let j=c;j<=d;j++)if(!m[j*A+i]){const p=[X0+i*P,Z0+j*P];if(dentro(r,...p)||r.some((q,k)=>aSeg(p,q,r[(k+1)%r.length])<R))m[j*A+i]=1}
 }
 const celda=([x,z])=>Math.round((z-Z0)/P)*A+Math.round((x-X0)/P),pila=[celda(desde0)];assert.ok(!m[pila[0]],'arranca dentro de un sólido');v[pila[0]]=1
 while(pila.length){const c=pila.pop(),i=c%A;for(const n of [i?c-1:-1,i<A-1?c+1:-1,c-A,c+A])if(n>=0&&n<A*B&&!v[n]&&!m[n]){v[n]=1;pila.push(n)}}
 return p=>{const c=celda(p);for(const a of [0,1,-1,2,-2])for(const b of [0,1,-1,2,-2])if(v[c+a+b*A])return true;return false}
}
const frentePuerta=(e,[i,nx,nz])=>{const g=horario(e.cuerpos[i][0]).map((a,k,p)=>borde(a,p[(k+1)%p.length])).reduce((a,g)=>(g.uz*nx-g.ux*nz)*(g.largo>3?1:.3)>(a.uz*nx-a.ux*nz)*(a.largo>3?1:.3)?g:a);return desde(g,g.largo/2,1.2)}
let puertas=0
for(const [nombre,ini,zona,ids] of D.recorridos){
 const llega=llegar(ini,zona)
 for(const e of D.edificios)if(ids.includes(e.celda)&&dentro([[zona[0],zona[2]],[zona[1],zona[2]],[zona[1],zona[3]],[zona[0],zona[3]]],...centro(e.cuerpos[0][0])))for(const q of e.puertas){const p=frentePuerta(e,q);assert.ok(llega(p),nombre+': no se llega a '+e.nombre+' '+p.map(v=>v.toFixed(1)));puertas++}
}
console.log('Hospitales del centro:',D.edificios.length,'edificios,',D.edificios.reduce((s,e)=>s+e.cuerpos.length,0),'cuerpos,',puertas,'puertas a pie. Triángulos por celda (lejos, media, cerca):',Object.entries(tri).map(([k,v])=>k+' '+v.join('/')).join(' · '))
