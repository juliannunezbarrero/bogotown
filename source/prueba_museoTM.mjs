// node source/prueba_museoTM.mjs
import assert from 'node:assert/strict'
import {arboladoOnce,celdasMuseoTM,descensos,dibujar,murosInstitucionales,nivelMuseo} from '../dist/museoTM.js'

assert.deepEqual(descensos.map(({id})=>id),celdasMuseoTM)
const resumen={}
for(const e of descensos){
 const punto=(s,v)=>[e.x+s*e.ux+v*e.uz,e.z+s*e.uz-v*e.ux]
 const altura=(s,v)=>nivelMuseo(...punto(s,v))
 const celda=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
 assert.ok(Math.abs(Math.hypot(e.ux,e.uz)-1)<1e-12)
 for(const s of [0,e.largo])for(const v of [-e.ancho/2,e.ancho/2])assert.equal(celda(...punto(s,v)),e.id)
 for(const [s,v] of [[-.01,0],[e.largo+.01,0],[5,e.ancho/2+.01],[5,-e.ancho/2-.01]])assert.equal(altura(s,v),null)
 for(const v of [-2.5,0,2.5]){
  let y=0
  for(let s=.02;s<e.largo;s+=.05){
   const h=altura(s,v)
   assert.ok(Number.isFinite(h)&&y>=h&&h-y>=-.15)
   y=h
  }
  assert.equal(y,-4.15)
 }
 const conservado=[...punto(2,7.2),4,3]
 const d=[null,null,null,[[...punto(3,1),7,3],conservado]]
 arboladoOnce(e.id,d)
 arboladoOnce(e.id,d)
 assert.deepEqual(d[3],[conservado])
 const muros=[]
 murosInstitucionales(e.id,(...p)=>muros.push(p))
 assert.equal(muros.length,3)
 assert.ok(muros.flat().every(Number.isFinite))
 const conteos=[]
 for(const nivel of [0,1,2]){
  let operaciones=0,rendimientos=0,peldaños=0,techos=0,rotulos=0
  const b={
   face(m,p,c,uv){
    assert.ok(p.flat().concat(uv).every(Number.isFinite))
    const [a,d,f]=p
    const nx=(d[2]-a[2])*(f[0]-a[0])-(d[0]-a[0])*(f[2]-a[2])
    if(m==='glass'&&p.every(q=>q[1]>2.8)){assert.ok(nx>0,'normal superior de cubierta');techos++}
    if(c==='#94958f'||c==='#a1a19b'){assert.ok(nx>0,'normal superior de peldaños');peldaños++}
    if(c==='#faf6e6')rotulos++
    operaciones++
   },
   box(m,c,x,y,z,w,h,l,a){
    assert.ok([x,y,z,w,h,l,a].every(Number.isFinite)&&w>0&&h>0&&l>0)
    operaciones++
   },
   rod(m,c,p,q,r,s,n){
    assert.ok(p.concat(q,r,s,n).every(Number.isFinite)&&r>0&&s>0&&n>2)
    assert.ok(Math.hypot(...q.map((x,i)=>x-p[i]))>.001)
    operaciones++
   }
  }
  for(const _ of dibujar(b,{id:e.id},nivel))rendimientos++
  assert.ok(rendimientos>=16&&operaciones<1000,JSON.stringify({nivel,operaciones,rendimientos,rotulos}))
  assert.equal(peldaños,[7,14,28][nivel])
  assert.ok(techos>0&&(!nivel||rotulos>=140))
  conteos.push(operaciones)
 }
 assert.ok(conteos[0]<conteos[1]&&conteos[1]<conteos[2])
 resumen[e.id]=conteos
}
assert.deepEqual([...dibujar(null,{id:'0_0'},2)],[])
console.log({geometría:resumen,rutas:descensos.length*3})
