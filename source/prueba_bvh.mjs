// node source/prueba_bvh.mjs
import assert from 'node:assert/strict'
import {Ray,Vector3} from '../dist/three.module.min.js'
import {construirBVH} from '../dist/bvh.js'

let semilla=240671
function azar(){
 semilla=(Math.imul(1664525,semilla)+1013904223)>>>0
 return semilla/4294967296
}
const bits=a=>new Uint32Array(a.buffer,a.byteOffset,a.length)
const vacio=new Float32Array()
assert.deepEqual(construirBVH(vacio),vacio)
assert.throws(()=>construirBVH(new Float32Array(11)),TypeError)
assert.throws(()=>construirBVH(new Float32Array(12).fill(NaN)),RangeError)

// Verificar el formato de cada rama independientemente de cómo se haya
// elegido la partición. Cada texel se debe visitar una sola vez en preorden.
function validar(original){
 const copia=bits(original).slice(),b=construirBVH(original)
 assert.ok(b instanceof Float32Array&&b.buffer.byteLength===b.byteLength)
 assert.deepEqual(bits(original),copia)
 assert.deepEqual(bits(b),bits(construirBVH(original)))
 const datos=bits(b),cuenta=original.length/12,vistos=new Set()
 function revisar(inicio,padre=-1){
  const base=4*inicio,siguiente=b[base+3],n=b[base+7]
  assert.ok(Number.isInteger(siguiente)&&inicio+2<siguiente&&siguiente<=b.length/4)
  assert.ok(Number.isInteger(n)&&n>=0&&n<=6)
  for(let e=0;e<3;e++){
   assert.ok(b[base+e]<=b[base+e+4])
   if(padre>=0){
    assert.ok(b[base+e]>=b[padre+e])
    assert.ok(b[base+4+e]<=b[padre+4+e])
   }
  }
  if(!n){
   const segundo=revisar(inicio+2,base)
   assert.ok(segundo<siguiente)
   assert.equal(revisar(segundo,base),siguiente)
  }else{
   assert.equal(siguiente,inicio+2+n*3)
   for(let i=0;i<n;i++){
    const p=base+8+i*12,id=b[p+3]
    assert.ok(Number.isInteger(id)&&id>=0&&id<cuenta&&!vistos.has(id))
    vistos.add(id)
    for(let k=0;k<12;k++){
     assert.equal(datos[p+k],copia[id*12+k])
     const e=k%4
     if(e!==3)assert.ok(b[base+e]<=b[p+k]&&b[p+k]<=b[base+e+4])
    }
   }
  }
  return siguiente
 }
 assert.equal(revisar(0),b.length/4)
 assert.equal(vistos.size,cuenta)
 return b
}

// Hoja de un único triángulo, umbral de subdivisión y centros coincidentes.
for(const n of [1,2,3,4,5,6,7,12,47,48,63,512]){
 const t=new Float32Array(n*12)
 for(let i=0;i<n;i++)t[i*12+3]=i
 validar(t)
}

// El orden de visita sigue al observador al cambiar de andén. La primera
// caja hija empieza en el tercer texel, independientemente del lado elegido.
for(const eje of [0,2]){
 const t=new Float32Array(12*8)
 for(let i=0;i<8;i++)for(let j=0;j<3;j++){
  const p=i*12+j*4
  t[p+eje]=i<4?-12:12
  t[p+1]=j===2?2:0
  t[p+2-eje]=j===1?1:0
  t[p+3]=i
 }
 for(const lado of [-1,1]){
  const b=construirBVH(t,eje===0?lado*10:0,eje===2?lado*10:0)
  assert.equal(b[7],0)
  assert.equal(Math.sign(b[8+eje]),lado)
  assert.equal(Math.sign(b[4*b[11]+eje]),-lado)
 }
}

// Muestra de paramentos ortogonales, suelo y triángulos oblicuos.
// La vista empieza en un byteOffset distinto de cero y contiene bits de
// material que no corresponden necesariamente a un número de coma flotante.
const cantidad=1584
const malla=new Float32Array(12*cantidad+11).subarray(7,7+12*cantidad),crudo=bits(malla)
for(let i=0;i<cantidad;i++){
 const x=azar()*100-50,y=azar()*25,z=azar()*100-50
 const a=azar()*7+.1,b=azar()*6+.1
 const eje=i%4,v=i*12
 if(eje===0)malla.set([x,y,z,i,x+a,y,z,0,x,y+b,z,0],v)
 if(eje===1)malla.set([x,y,z,i,x,y,z+a,0,x,y+b,z,0],v)
 if(eje===2)malla.set([x,0,z,i,x+a,0,z,0,x,0,z+b,0],v)
 if(eje===3)malla.set([x,y,z,i,x-a,y+2,z-b,0,x,y+b,z+a,0],v)
 crudo[v+7]=0x7fc00000+i
 crudo[v+11]=0x80000000+i
}
const bvh=validar(malla)
const v=new Vector3(),a=new Vector3(),b=new Vector3(),c=new Vector3()
const rayo=new Ray()
function fuerzaBruta(limite){
 for(let p=0;p<malla.length;p+=12){
  a.fromArray(malla,p);b.fromArray(malla,p+4);c.fromArray(malla,p+8)
  if(!rayo.intersectTriangle(a,b,c,false,v))continue
  const d=v.distanceTo(rayo.origin)
  if(d>.001&&d<limite)limite=d
 }
 return limite
}
const ab=new Vector3(),ac=new Vector3(),rel=new Vector3(),h=new Vector3(),q=new Vector3()
let candidatos=0
function recorrer(limite){
 const {origin:o,direction:d}=rayo
 for(let texel=0;texel<bvh.length/4;){
  const p=texel*4,n=bvh[p+7]
  let cerca=.001,lejos=limite
  for(let e=0;e<3;e++){
   const pos=o.getComponent(e),dir=d.getComponent(e)
   const lo=bvh[p+e]-pos,hi=bvh[p+4+e]-pos
   if(dir===0){
    if(lo>0||hi<0){lejos=-1;break}
   }else{
    cerca=Math.max(cerca,(dir>0?lo:hi)/dir)
    lejos=Math.min(lejos,(dir>0?hi:lo)/dir)
   }
  }
  if(cerca<=lejos){
   if(!n){texel+=2;continue}
   candidatos+=n
   for(let j=p+8;j<p+8+12*n;j+=12){
    a.fromArray(bvh,j)
    ab.fromArray(bvh,j+4).sub(a);ac.fromArray(bvh,j+8).sub(a)
    h.crossVectors(d,ac)
    const det=ab.dot(h)
    if(Math.abs(det)<1e-12)continue
    rel.subVectors(o,a)
    const u=rel.dot(h)/det
    if(u<0||u>1)continue
    q.crossVectors(rel,ab)
    const w=d.dot(q)/det
    if(w<0||w+u>1)continue
    const t=ac.dot(q)/det
    if(t>.001&&t<limite)limite=t
   }
  }
  texel=bvh[p+3]
 }
 return limite
}
const rayos=4096
let impactos=0
for(let i=0;i<rayos;i++){
 rayo.origin.set(azar()*108-54,azar()*26,azar()*108-54)
 if(i%5===0)rayo.direction.set(0,0,0).setComponent(i%3,i%2?1:-1)
 else rayo.direction.set(azar()-.5,azar()-.5,azar()-.5).normalize()
 const limite=i%7===0?8:120
 const esperado=fuerzaBruta(limite),obtenido=recorrer(limite)
 if(esperado!==limite)impactos++
 assert.ok(Math.abs(esperado-obtenido)<1e-7,JSON.stringify({i,esperado,obtenido}))
}
assert.ok(impactos>500&&impactos<rayos-500)
assert.ok(candidatos<rayos*cantidad*.1)
console.log({rayos,impactos,cantidad,texeles:bvh.length/4,triangulosPorRayo:candidatos/rayos})
