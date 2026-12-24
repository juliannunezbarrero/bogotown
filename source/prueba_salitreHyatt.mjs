// node source/prueba_salitreHyatt.mjs
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye,celdasHyatt,arboladoOnce,murosInstitucionales,hyatt} from '../dist/salitreHyatt.js'
import {sustituye as calle26} from '../dist/calle26.js'
import {sustituye as salitre} from '../dist/salitre.js'
import {cargarRelieve,cargarPagina,altura} from '../dist/relieve.js'

const leer=s=>readFile(new URL('../dist/'+s.split('?')[0],import.meta.url))
globalThis.fetch=async s=>new Response(await leer(s))
await cargarRelieve()
for(let i=-13;i<=-10;i++)for(let j=21;j<=24;j++)await cargarPagina(i*256,j*256-115)
const vias=[],datos={}
for(const id of [...celdasHyatt,'-11_22']){
 const d=datos[id]=JSON.parse(gunzipSync(await leer('ciudad/urbana/'+id+'.bin')))
 for(const v of d[0])v[3]=v[3].map(([x,z])=>[x/10,z/10])
 for(const e of d[1])e[3]=e[3].map(([x,z])=>[x/10,z/10])
 for(const a of d[3]){a[0]/=10;a[1]/=10}
 for(const [cm,,,q,,,nivel=0] of d[0])if(!nivel)for(let i=1;i<q.length;i++)vias.push([q[i-1],q[i],cm/100])
}
const enCalzada=(x,z)=>vias.some(([a,b,r])=>{
 const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)))
 return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)<r-.15
})
const esperados={'-12_22':8,'-12_23':6,'-11_23':3},resumen={}
for(const id of celdasHyatt){
 const d=datos[id],propios=d[1].filter(([p])=>sustituye(p,id))
 assert.equal(propios.length,esperados[id],id)
 for(const [p] of propios)for(const n of [0,1,2])assert.ok(!calle26(p,id)&&!salitre(p,id,n),p+' dibujado dos veces')
 arboladoOnce(id,d)
 const caras=[0,0,0]
 let cima=0,maximo=0
 for(const n of [0,1,2]){
  let turno=0
  const b={
   face(m,q,c,uv){
    assert.ok(m&&c&&q.length>2&&q.length<5)
    assert.ok(q.flat().every(Number.isFinite),id+' '+m)
    assert.ok(!uv||uv.length===q.length*2&&uv.every(Number.isFinite),'UV '+m)
    for(const [x,y,z] of q){cima=Math.max(cima,y);if(y<4.5)assert.ok(!enCalzada(x,z),`${id} invade la calzada en ${x.toFixed(1)},${z.toFixed(1)}`)}
    caras[n]++;turno++
   },
   box(m,c,...r){assert.ok(r.every(Number.isFinite));caras[n]+=6;turno+=6},
   rod(m,c,a,e){assert.ok([...a,...e].every(Number.isFinite));caras[n]+=5;turno+=5}
  }
  for(const _ of dibujar(b,{id},n,d,altura,T)){maximo=Math.max(maximo,turno);turno=0}
  maximo=Math.max(maximo,turno)
 }
 assert.ok(caras[0]<caras[1]&&caras[1]<caras[2],id+' '+caras)
 assert.ok(maximo<1800,'turno '+maximo)
 if(propios.some(([p])=>p===hyatt))assert.ok(cima>62&&cima<80,'altura '+cima)
 const muros=[];murosInstitucionales(id,(...r)=>muros.push(r))
 for(const [x,z,w,l,g] of muros){
  assert.ok([x,z,w,l,g].every(Number.isFinite))
  for(const [s,t] of [[-1,-1],[1,-1],[1,1],[-1,1]])assert.ok(!enCalzada(x+(s*w*Math.cos(g)-t*l*Math.sin(g))/2,z+(s*w*Math.sin(g)+t*l*Math.cos(g))/2),'colisión en calzada')
 }
 resumen[id]={predios:propios.length,caras,cima:+cima.toFixed(1),maximo,muros:muros.length}
}
console.log(resumen)
