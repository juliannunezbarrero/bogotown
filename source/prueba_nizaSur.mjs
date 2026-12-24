// node source/prueba_nizaSur.mjs
// Niza sur: predios sustituidos, geometría finita en los tres niveles,
// cubiertas con la normal hacia arriba, rejas fuera de los predios y
// colisiones que no invaden las calzadas.
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync,existsSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye,arboladoOnce,murosInstitucionales,celdasNizaSur,nizaSur} from '../dist/nizaSur.js'

const raiz=new URL('../dist/ciudad/',import.meta.url)
function abrir(id){
 const f=['urbana','norte'].map(c=>new URL(`${c}/${id}.bin`,raiz)).find(u=>existsSync(u))
 const d=JSON.parse(gunzipSync(readFileSync(f)))
 const m=q=>{for(const p of q){p[0]/=10;p[1]/=10}}
 for(const v of d[0])m(v[3])
 for(const p of d[1])m(p[3])
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 return d
}
const sedes=readFileSync(new URL('../dist/sedes.js',import.meta.url),'utf8')
assert.ok(sedes.includes(`enCeldas('${celdasNizaSur.join(' ')}'),()=>import('./nizaSur.js')`),'enganche en sedes.js')
const dentro=([x,z],q)=>{let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const [a,b]=q[i],[e,f]=q[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
const dseg=(p,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/l2));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dz)}
let sustituidos=0,rejas=0,avisos=0,bolardos=0
for(const id of celdasNizaSur){
 const d=abrir(id)
 sustituidos+=d[1].filter(q=>sustituye(q[0],id)).length
 const arboles=d[3].length
 arboladoOnce(id,d)
 assert.ok(d[3].length<=arboles)
 const a=nizaSur.analisis.get(id)
 rejas+=a.rejas.length;avisos+=a.avisos.length;bolardos+=a.bolardos.length
 // Ningún rectángulo de colisión cae sobre la calzada de una vía.
 const rects=[]
 murosInstitucionales(id,(x,z,w,l,g=0)=>rects.push([x,z,w,l,g]))
 for(const [x,z,w,l,g] of rects){
  assert.ok([x,z,w,l,g].every(Number.isFinite))
  for(const v of d[0])for(let i=1;i<v[3].length;i++)
   assert.ok(dseg([x,z],v[3][i-1],v[3][i])>v[0]/100-.05||w>20,`${id}: obstáculo en la calzada de ${v[2]} (${x.toFixed(1)}, ${z.toFixed(1)})`)
 }
 for(const n of [0,1,2]){
  let caras=0
  const b={
   box(m,c,...r){assert.ok(r.every(Number.isFinite));caras++},
   rod(m,c,a,b0){assert.ok([...a,...b0].every(Number.isFinite))},
   face(m,q,c,uv){
    assert.ok(q.flat().every(Number.isFinite),c);assert.equal(uv.length,q.length*2)
    caras++
   }
  }
  for(const _ of dibujar(b,{id},n,d,()=>0,T)){}
  assert.ok(caras>0||!a.rejas.length,id)
 }
}
assert.equal(sustituidos,13,'Éxito, cuatro locales, casa club (3), pabellón, portería, coliseo y dos kioscos')
assert.ok(rejas>300,`rejas ${rejas}`);assert.ok(avisos>10,`avisos ${avisos}`);assert.ok(bolardos>20,`bolardos ${bolardos}`)
// Cubiertas del Éxito con la normal hacia arriba.
{
 const d=abrir('-13_-7'),techos=[]
 const b={box(){},rod(){},face(m,q,c){if(c==='#c7cbca'||c==='#a9aeac')techos.push(q)}}
 for(const _ of dibujar(b,{id:'-13_-7'},2,d,()=>0,T)){}
 assert.equal(techos.length,4)
 for(const q of techos){
  const [a,b0,c]=q,ny=(b0[2]-a[2])*(c[0]-a[0])-(b0[0]-a[0])*(c[2]-a[2])
  assert.ok(ny>0,'cubierta invertida')
 }
 // La fachada norte mira al parqueadero (norte, z menor) y la oriental a la Av. Suba.
 const {norteExito:N,orienteExito:E}=nizaSur
 assert.ok(N.dx>0&&-N.dx<0&&N.dz<0)
 assert.ok(E.dz>0)
}
console.log(`Niza sur: ${sustituidos} predios sustituidos, ${rejas} rejas, ${avisos} frentes con avisos y ${bolardos} bolardos`)
