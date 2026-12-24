// Portal 80, Unicentro de Occidente, Diverplaza, Nuestro Bogotá y Cedritos 151: cada centro en su lote, nada sobre la
// calzada, entradas a las que se llega caminando y letreros con muro detrás.
//   node source/prueba_centrosNorte.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const M=await import('../dist/centrosNorte.js').catch(()=>null)
assert.ok(M,'Los cinco centros no tienen módulo: siguen los predios genéricos')
await cargarRelieve()
const sedes=await readFile(new URL('sedes.js',dist),'utf8'),linea=sedes.split('\n').find(l=>l.includes('./centrosNorte.js'))
assert.ok(linea,'sedes.js no carga el módulo')
const leer=async id=>{const d=JSON.parse(gunzipSync(await readFile(new URL(`ciudad/urbana/${id}.bin`,dist))));for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10]);for(const p of d[3]){p[0]/=10;p[1]/=10}return d}
const aSeg=(x,z,[a,b],[c,d])=>{const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return Math.hypot(x-a-t*u,z-b-t*v)}
const dentro=(q,x,z)=>{let si=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const [a,b]=q[i],[c,d]=q[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)si=!si}return si}
const materiales=new Set(['solid','glass','steel','cement','pavers','grass','ladrilloFoto']),informe={}
let obstaculos=0
for(const [nombre,c] of Object.entries(M.centros)){
 const [ci,cj]=c.celda.split('_').map(Number),d=await leer(c.celda),vias=[...d[0]]
 assert.ok(linea.includes(c.celda),nombre+' sin su celda en sedes.js')
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(i||j)vias.push(...(await leer((ci+i)+'_'+(cj+j))).at(0))
 const huellas=d[1].filter(p=>M.sustituye(p[0],c.celda)).map(p=>p[3])
 assert.equal(huellas.length,c.ids.length,nombre+': falta un predio')
 for(const q of huellas)for(const [x,z] of q)await cargarPagina(x,z)
 const aCalzada=(x,z)=>vias.reduce((m,v)=>v[3].slice(1).reduce((m,b,i)=>Math.min(m,aSeg(x,z,v[3][i],b)-v[0]/100),m),1e9)
 const fuera=(x,z)=>huellas.some(q=>dentro(q,x,z))?0:Math.min(...huellas.flatMap(q=>q.map((a,i)=>aSeg(x,z,a,q[(i+1)%q.length]))))
 // El puente de Occidente es lo único que pasa sobre la calle, con 4,5 m libres.
 const base=c.nivel.reduce((s,q)=>s+altura(...q)/c.nivel.length,0)
 for(const n of [0,1,2]){
  const tri=[],lotes=new Set();let total=0,turno=0,antes=0
  const mira=(m,[x,y,z])=>{
   assert.ok(Number.isFinite(x+y+z)&&y>-9&&y<34,`${nombre} ${m} ${[x,y,z]}`);assert.ok(fuera(x,z)<(y<2.6?22:13),`${nombre}: ${m} a ${fuera(x,z).toFixed(1)} m del lote ${[x,z]}`)
   if(y>.05&&y<4.5)assert.ok(aCalzada(x,z)>1,`${nombre}: ${m} sobre la calzada ${[x,y,z].map(v=>v.toFixed(1))}`)
  }
  const b={logos:[],
   face(m,p,k,uv){assert.ok(materiales.has(m),m);lotes.add(m);p.forEach(q=>mira(m,q));assert.ok(!uv||uv.length===2*p.length);total+=p.length-2
    const v=p.map(q=>new T.Vector3(...q)),N=v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0]));if(m==='pavers'||m==='grass')assert.ok(N.y>0,'piso boca abajo')
    if(n===2)for(let i=2;i<v.length;i++)tri.push([v[0],v[i-1],v[i]])},
   box(m,k,x,y,z,w,h,l){lotes.add(m);mira(m,[x,y,z]);assert.ok(w>0&&h>0&&l>0);total+=12},rod(m,k,a,q,r,s,N){lotes.add(m);mira(m,a);mira(m,q);total+=2*N}}
  for(const _ of M.dibujar(b,{id:c.celda},n,d,altura,T)){turno=Math.max(turno,total-antes);antes=total}
  // Ningún letrero queda en el aire: 1 m hacia adentro hay muro en los dos bordes y en el centro.
  const ray=new T.Ray(),p=new T.Vector3()
  if(n===2)for(const [logo,...rayos] of b.logos)for(const [q,r] of rayos){
   ray.origin.set(...q);ray.direction.set(...r).sub(ray.origin);const L=ray.direction.length();ray.direction.normalize()
   assert.ok(tri.some(t=>ray.intersectTriangle(...t,false,p)&&p.distanceTo(ray.origin)<L),`${nombre}: ${logo} sin muro detrás`)
  }
  if(n===2)assert.ok(b.logos.length,nombre+' sin logo')
  assert.ok(turno<2600,`${nombre}: turno de ${turno}`)
  informe[nombre+' n'+n]=`${total} tri, ${lotes.size} materiales, turno ${turno}`+(n===2?`, base ${base.toFixed(1)}`:'')
 }
 const muros=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)M.murosInstitucionales((ci+i)+'_'+(cj+j),(...o)=>muros.push(o))
 for(const [x,z,w,l,g] of muros){obstaculos++;for(const i of [-1,0,1])for(const j of [-1,0,1]){const u=i*w/2,v=j*l/2;assert.ok(aCalzada(x+u*Math.cos(g)-v*Math.sin(g),z+u*Math.sin(g)+v*Math.cos(g))>1.2,`obstáculo sobre la calzada ${[x,z]}`)}}
 // Cada entrada se alcanza caminando desde el andén, sin choques y sin saltos de más de 25 cm.
 const suyas=M.entradas.filter(([,p])=>fuera(...p)<12);assert.ok(suyas.length>1,nombre+' sin entradas')
 for(const [e,p,q] of suyas){
  assert.ok(aCalzada(...q)>0,e+' empieza en la calzada');let previo
  for(let t=0;t<=1;t+=.02){
   const x=q[0]+(p[0]-q[0])*t,z=q[1]+(p[1]-q[1])*t,y=M.pisoMuelle(x,z,.3)??.19
   assert.ok(!huellas.some(h=>dentro(h,x,z)),`${e}: el camino entra al muro en ${[x,z]}`)
   assert.ok(!muros.some(([a,b,w,l,g])=>{const u=(x-a)*Math.cos(g)+(z-b)*Math.sin(g),v=(z-b)*Math.cos(g)-(x-a)*Math.sin(g);return Math.abs(u)<w/2+.3&&Math.abs(v)<l/2+.3}),`${e}: choca en ${[x.toFixed(1),z.toFixed(1)]}`)
   assert.ok(previo===undefined||Math.abs(y-previo)<.25,`${e}: salto de ${Math.abs(y-previo)}`);previo=y
  }
  assert.ok(fuera(...p)<11,`${e} lejos de la puerta: ${fuera(...p)}`)
 }
}
// El potrero de la Carrera 90 es prado y no pisa la vía; dos llamadas dejan lo mismo.
for(const id of ['-26_10','-26_11']){
 const d=await leer(id),n=d[2].length;M.arboladoOnce(id,d);M.arboladoOnce(id,d);assert.equal(d[2].length,n+1,'potrero en '+id)
 for(const [x,z] of d[2].at(-1)[1])assert.ok(d[0].every(v=>v[3].slice(1).every((b,i)=>aSeg(x,z,v[3][i],b)>v[0]/100+2)),`potrero sobre el andén ${[x,z]}`)
}
assert.equal(obstaculos,M.obstaculos.length,'hay obstáculos fuera de las celdas vecinas')
console.log(informe,{obstaculos})
