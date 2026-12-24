// node source/prueba_pabloSexto.mjs
// Pablo VI: predios sustituidos, plantas de la primera etapa, geometría finita en los tres
// niveles, techos hacia arriba y casetas y fuente fuera de la calzada y de los edificios.
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye,arboladoOnce,murosInstitucionales,celdasPabloSexto,planta,pabloSexto} from '../dist/pabloSexto.js'
const abrir=id=>{
 const d=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url)))),m=q=>{for(const p of q){p[0]/=10;p[1]/=10}}
 for(const v of d[0])m(v[3]);for(const p of d[1])m(p[3]);for(const z of d[2])m(z[1]);for(const p of d[3]){p[0]/=10;p[1]/=10}
 return d
}
const sedes=readFileSync(new URL('../dist/sedes.js',import.meta.url),'utf8')
assert.ok(sedes.includes(`enCeldas('${celdasPabloSexto.join(' ')}'),()=>import('./pabloSexto.js')`),'enganche en sedes.js')
const dentro=([x,z],q)=>{let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const [a,b]=q[i],[e,f]=q[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
const dseg=(p,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dz)}
const vistos=new Set(),caras=[0,0,0]
let muros=0,canchas=0
for(const id of celdasPabloSexto){
 const d=abrir(id)
 for(const [n,,,q] of d[1])if(sustituye(n)){
  assert.ok(!vistos.has(n));vistos.add(n)
  if(!pabloSexto.grupo.has(n))continue
  const {cuerpos,escaleras}=planta(q)
  assert.ok(cuerpos.length>=1&&cuerpos.length<=6,`${n}: ${cuerpos.length} cuerpos`)
  for(const c of cuerpos){
   assert.ok(c.v1-c.v0>10&&c.v1-c.v0<14.5,`${n}: fondo ${(c.v1-c.v0).toFixed(1)}`)
   assert.ok(c.u1-c.u0>13&&c.u1-c.u0<85,`${n}: largo ${(c.u1-c.u0).toFixed(1)}`)
  }
  if(process.argv.includes('--plantas'))console.log(id,n,cuerpos.map(c=>[c.u1-c.u0,c.v1-c.v0].map(v=>v.toFixed(1)).join('x')+'/'+c.salientes.length+'/'+(c.puntas?.filter(Boolean).length??0)).join(' '),'escaleras',escaleras.length)
 }
 const antes=d[2].filter(z=>z[0]===4).length
 arboladoOnce(id,d);canchas+=antes-d[2].filter(z=>z[0]===4).length
 const rects=[];murosInstitucionales(id,(...r)=>rects.push(r));muros+=rects.length
 for(const [x,z,w,l] of rects){
  assert.ok([x,z,w,l].every(Number.isFinite))
  for(const v of d[0])for(let i=1;i<v[3].length;i++)assert.ok(dseg([x,z],v[3][i-1],v[3][i])>v[0]/100+Math.min(w,l)/2-.05,`${id}: obstáculo en ${v[2]} (${x.toFixed(1)}, ${z.toFixed(1)})`)
  for(const e of d[1])assert.ok(!dentro([x,z],e[3]),`${id}: obstáculo dentro de ${e[0]}`)
 }
 for(const n of [0,1,2]){
  const b={
   box(m,c,...r){assert.ok(r.every(Number.isFinite));caras[n]+=6},
   rod(m,c,a,f){assert.ok([...a,...f].every(Number.isFinite));caras[n]+=5},
   face(m,q,c,uv){
    assert.ok(q.flat().every(Number.isFinite),c);assert.ok(q.length===3||q.length===4,'el motor sólo recibe caras de 3 o 4 vértices');assert.equal(uv.length,q.length*2);caras[n]++
    if(c==='#9d9a90'&&m==='cement'){const [a,e,f]=q;assert.ok((e[2]-a[2])*(f[0]-a[0])-(e[0]-a[0])*(f[2]-a[2])>0,'techo invertido')}
   }
  }
  for(const _ of dibujar(b,{id},n,d,()=>0,T)){}
 }
}
assert.equal(vistos.size,pabloSexto.propios.size,'predios que faltan: '+[...pabloSexto.propios].filter(x=>!vistos.has(x)))
assert.ok(muros===11,`fuente, cinco materas y cinco casetas: ${muros}`)
assert.ok(caras[0]<caras[1]&&caras[1]<caras[2]&&caras[2]<130000,`caras ${caras}`)
assert.equal(canchas,2,'los dos recortes de la cancha de fútbol pasan a pasto')
// Poses de revisión: a pie, fuera de edificios.
for(const [x,z] of [[-1986,4452],[-1998,4540],[-2060,4608],[-2262,4461]])for(const id of celdasPabloSexto)
 for(const e of abrir(id)[1])assert.ok(!dentro([x,z],e[3]),`pose ${x},${z} dentro de ${e[0]}`)
console.log(`Pablo VI: ${vistos.size} predios, caras por nivel ${caras.join(' / ')}`)
