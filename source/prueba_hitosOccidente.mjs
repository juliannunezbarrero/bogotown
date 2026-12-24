// node source/prueba_hitosOccidente.mjs
// Cada hito: volumen en su lote y fuera de la calzada, un solo dibujo por predio, puertas a las que se llega
// caminando, letreros con su muro detrás y triángulos por nivel.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
const D=new URL('../dist/',import.meta.url),leer=f=>readFile(new URL(f,D))
globalThis.fetch=async p=>new Response(await leer(String(p).split('?')[0].replace(/^\.\//,'')))
const modulos=[await import('../dist/hitosOccidente.js'),await import('../dist/hitosOccidenteMundo.js')],{altura}=await import('../dist/relieve.js'),tunal=await import('../dist/tunal.js')
const M={coloresLetrero:modulos.flatMap(m=>m.coloresLetrero??[])},sitios=modulos.flatMap(m=>m.sitios),celdasHitos=modulos.flatMap(m=>m.celdasHitos),de=id=>modulos.filter(m=>m.celdasHitos.includes(id))
assert.equal(new Set(celdasHitos).size,celdasHitos.length,'una celda la dibujan dos módulos')
const sustituye=id=>modulos.some(m=>m.sustituye(id)),huellasCentro=id=>modulos.map(m=>m.huellasCentro(id)).find(Boolean),prepararCelda=id=>de(id)[0].prepararCelda(id)
const murosInstitucionales=(id,f)=>de(id)[0].murosInstitucionales(id,f),arboladoOnce=(id,d)=>de(id)[0].arboladoOnce(id,d),dibujar=(b,t,...r)=>de(t.id)[0].dibujar(b,t,...r)
const pisoMuelle=(...q)=>{for(const m of modulos){const y=m.pisoMuelle(...q);if(y!=null)return y}return null}
const celdas={}
for(const id of celdasHitos){
 await prepararCelda(id);const [i,j]=id.split('_').map(Number)
 for(const [a,c] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){
  const q=(i+a)+'_'+(j+c);if(celdas[q])continue
  const d=JSON.parse(gunzipSync(await leer(`ciudad/urbana/${q}.bin`)))
  for(const r of [...d[0].map(v=>v[3]),...d[1].map(e=>e[3]),...d[2].map(z=>z[1])])for(const p of r){p[0]/=10;p[1]/=10}
  for(const p of d[3]){p[0]/=10;p[1]/=10}
  celdas[q]=d
 }
}
const vias=Object.values(celdas).flatMap(d=>d[0]).filter(v=>!v[6])
const aCalzada=([x,z])=>{let m=1e9;for(const [w,,,r] of vias)for(let i=1;i<r.length;i++){const [a,b]=r[i-1],u=r[i][0]-a,v=r[i][1]-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=Math.min(m,Math.hypot(x-a-t*u,z-b-t*v)-w/100)}return m}
const predios=Object.values(celdas).flatMap(d=>d[1].map(e=>e[0]))
for(const p of sitios.flatMap(s=>s.predios)){assert(predios.includes(p),'no existe el predio '+p);assert(sustituye(p)&&huellasCentro(p).length===0)}
assert(!tunal.sustituye(2215364102,'-9_56',2),'tunal.js sigue dibujando la biblioteca')

const muros=[],elevados=[]
for(const id of celdasHitos)murosInstitucionales(id,(...r)=>{assert(r.slice(0,5).every(Number.isFinite));(r[8]?elevados:muros).push(r)})
const choca=(p,m=.25,lista=muros)=>lista.some(([x,z,w,l,g])=>{const c=Math.cos(g),s=Math.sin(g),a=p[0]-x,b=p[1]-z;return Math.abs(a*c+b*s)<w/2+m&&Math.abs(b*c-a*s)<l/2+m})
for(const [x,z,w,l,g] of muros)for(const i of [-1,0,1])for(const j of [-1,0,1])assert(aCalzada([x+i*w/2*Math.cos(g)-j*l/2*Math.sin(g),z+i*w/2*Math.sin(g)+j*l/2*Math.cos(g)])>.3,`choque sobre la calzada en ${x.toFixed(0)},${z.toFixed(0)}`)
for(const s of sitios)for(const [a,c] of s.puertas??[])for(let t=0;t<=1;t+=1/60){
 const p=s.m.p(a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t);assert(!choca(p),`${s.nombre}: no se llega a la puerta ${c}: estorba algo en ${s.m.local(p).map(v=>v.toFixed(1))}`)
}
const cuenta={},tablero=[]
for(const id of celdasHitos)for(const n of [0,1,2]){
 const d=structuredClone(celdas[id]);arboladoOnce(id,d)
 let tri=0,turno=0,antes=0;const paredes=[],letras=[]
 const v=(m,[x,y,z])=>{
  assert([x,y,z].every(Number.isFinite),m)
  assert(y>-9&&y<60,`${m} a ${y.toFixed(1)} m en ${x.toFixed(0)},${z.toFixed(0)}`)
  if(y<4.4&&y>-.3)assert(aCalzada([x,z])>-.05,`${m} sobre la calzada en ${x.toFixed(1)},${z.toFixed(1)}`)
 }
 const b={
  face(m,p,c,uv,normas){
   tri+=p.length-2;assert(p.length===3||p.length===4,'cara de '+p.length);for(const q of p)v(m,q)
   if(uv)assert.equal(uv.length,p.length*2)
   if(n===2&&id==='-33_34'&&m==='pavers'&&p.length===4)tablero.push(p.map(q=>[q[0],q[1]+altura(q[0],q[2]),q[2]]))
   const [A,B,C]=p.map(q=>new T.Vector3(...q)),N=B.clone().sub(A).cross(C.clone().sub(A)),L=N.length()
   assert(L>1e-7,`cara sin área ${m} ${JSON.stringify(p)}`)
   if(['pavers','paving','grass','estanque'].includes(m)&&Math.abs(N.y)>.5*L)assert(N.y>0,m+' boca abajo')
   if(n===2&&Math.abs(N.y)<.2*L){(L>3?paredes:letras).push([p.map(q=>[q[0],q[1]+altura(q[0],q[2]),q[2]]),N.clone().normalize(),m,c])}
  },
  box(m,c,x,y,z,w,h,l,a){tri+=12;v(m,[x,y,z])},
  rod(m,c,p,q,r,s=r,N=7){tri+=2*N;v(m,p);v(m,q)}
 }
 for(const _ of dibujar(b,{id},n,d,altura,T,{estanque:1})){turno=Math.max(turno,tri-antes);antes=tri}
 // Letras y escudos: piezas chicas de color de letrero con una pared a menos de 20 cm.
 if(n===2)for(const [p,N,m,c] of letras){
  if(!M.coloresLetrero.includes(c))continue
  const o=[0,1,2].map(i=>p.reduce((s,q)=>s+q[i],0)/p.length)
  assert(paredes.some(([q,K])=>{
   if(Math.abs(N.x*K.x+N.z*K.z)<.99)return false
   const e=(o[0]-q[0][0])*K.x+(o[2]-q[0][2])*K.z,y=q.map(a=>a[1]),t=q.map(a=>a[0]*K.z-a[2]*K.x),k=o[0]*K.z-o[2]*K.x
   return e>0&&e<.2&&o[1]>Math.min(...y)&&o[1]<Math.max(...y)&&k>Math.min(...t)&&k<Math.max(...t)
  }),`letra en el aire en ${o.map(v=>v.toFixed(1))}`)
 }
 cuenta[id+' n'+n]=[tri,turno];assert(turno<9000,'turno de '+turno)
}
// Las puertas quedan al alcance del pie: el piso que se camina no salta más de 0,45 m.
for(const s of sitios)if(s.pisar)for(const [a,c] of s.puertas??[]){
 let y0=null
 for(let t=0;t<=1;t+=1/120){const q=s.m.p(a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t),y=altura(...q)+(pisoMuelle(...q)??.19);if(y0!==null)assert(Math.abs(y-y0)<.45,`${s.nombre}: escalón de ${(y-y0).toFixed(2)} m hacia ${c}`);y0=y}
}
// Las gradas de Banderas no pisan el carril de TransMilenio.
{const {invasionTM}=await import('../dist/carrilTM.js'),{m}=sitios.find(s=>s.nombre==='Monumento a las Banderas');for(let i=0;i<360;i++)assert(!invasionTM(...m.p(45*Math.cos(i*Math.PI/180),45*Math.sin(i*Math.PI/180))),'las gradas pisan TransMilenio a '+i+'°')}
// Rampa de El Tintal: se sube y se baja caminando, la baranda detiene arriba y por debajo del puente se pasa.
{
 const {m}=sitios.find(s=>s.nombre==='Biblioteca El Tintal'),fuentes=(await Promise.all(['control.js','pisos.js'].map(leer))).map(String)
 const ventanas=fuentes.map(f=>{const c=/p\.x< -4965[^{]*?p\.z<8533/.exec(f);assert(c,'falta la ventana de la rampa');return new Function('p','return '+c[0])})
 const libre=q=>!choca(q,.29)&&!(choca(q,.29,elevados)&&pisoMuelle(...q,.29)==null)
 // Camina en línea recta; devuelve hasta dónde llegó y el suelo que pisó en cada paso.
 const andar=(a,c)=>{
  const pasos=Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/.1),suelos=[];let u=a
  for(let i=0;i<=pasos;i++){
   const w=[a[0]+(c[0]-a[0])*i/pasos,a[1]+(c[1]-a[1])*i/pasos],q=m.p(...w)
   if(!libre(q))break
   const y=pisoMuelle(...q);if(y!=null)for(const v of ventanas)assert(v({x:q[0],z:q[1]}),'la rampa se sale de la ventana de control.js o pisos.js en '+w)
   u=w;suelos.push([w,y,y==null?altura(...q)+.19:altura(...q)+y])
  }
  return {u,suelos}
 }
 const dibujado=(q,y)=>Math.min(...tablero.map(p=>{
  let d=false;for(let i=0,j=3;i<4;j=i++){const [a,,b]=p[i],[c,,e]=p[j];if((b>q[1])!==(e>q[1])&&q[0]<(c-a)*(q[1]-b)/(e-b)+a)d=!d}
  if(!d)return 9
  const [A,B,C]=p,N=new T.Vector3(B[0]-A[0],B[1]-A[1],B[2]-A[2]).cross(new T.Vector3(C[0]-A[0],C[1]-A[1],C[2]-A[2]));return Math.abs(A[1]-(N.x*(q[0]-A[0])+N.z*(q[1]-A[2]))/N.y-y)}))
 for(const [a,c] of [[[56.7,-110],[56.7,-40.2]],[[56.7,-40.2],[56.7,-110]]]){
  const r=andar(a,c);assert(Math.hypot(r.u[0]-c[0],r.u[1]-c[1])<.2,'la rampa se corta en '+r.u)
  let antes=null;for(const [w,y,s] of r.suelos){if(antes!==null)assert(Math.abs(s-antes)<.12,`brinco de ${(s-antes).toFixed(2)} en ${w}`);antes=s;if(w[1]>-100.5){assert(y!=null,'sin piso en '+w);assert(dibujado(m.p(...w),s)<.06,'el piso no coincide con el tablero en '+w)}}
  assert(Math.max(...r.suelos.map(q=>q[1]??0))>4,'no se llega arriba')
 }
 andar([56.7,-110],[56.7,-62]);assert(andar([56.7,-62],[70,-62]).u[0]<60,'se atraviesa la baranda')
 const bajo=andar([40,-55],[70,-55]);assert(bajo.u[0]>69.8,'no se pasa debajo del puente: '+bajo.u);assert(bajo.suelos.every(q=>q[1]==null),'por debajo se sube solo al tablero')
 andar([40,-55],[54.5,-55]);assert(andar([54.5,-55],[54.5,-70]).u[1]>-60.5,'la pila no estorba')
}
console.log('Hitos de occidente:',sitios.length,'sitios ·',muros.length,'choques · triángulos y mayor turno',cuenta)
