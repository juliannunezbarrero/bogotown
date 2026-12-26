// node source/prueba_personas_apretadas.mjs
// Las personas viajan apretadas en dist/calle/gente (source/personas/apretar.mjs). Al abrirlas sale, byte por byte, el GLB que sigue
// en dist/calle para las partidas que quedaron abiertas desde antes.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {abrirPersona,realistas} from '../dist/modelosPersonas.js'
import {abrir,apretar,estaApretada} from './personas/apretar.mjs'
const calle=new URL('../dist/calle/',import.meta.url),suelto=b=>b.buffer.slice(b.byteOffset,b.byteOffset+b.length)
let n=0
for(const f of readdirSync(calle).filter(f=>/^[a-z-]+(\d\d)?\.bin$/.test(f))){
 const viejo=readFileSync(new URL(f,calle)),original=viejo[0]===31?gunzipSync(viejo):viejo;assert.ok(!estaApretada(original),f+': un lector viejo no abre esto')
 if(original.toString('latin1',0,4)!=='glTF')continue
 const crudo=readFileSync(new URL('gente/'+f,calle)),b=gunzipSync(crudo);assert.ok(estaApretada(b),f)
 const g=abrir(crudo);assert.ok(g.equals(original),f+' al día: node source/comprimir.mjs dist/calle')
 assert.ok(apretar(g).equals(b),f)
 const nj=g.readUInt32LE(12),J=JSON.parse(g.toString('utf8',20,20+nj)),base=28+nj
 for(const {primitives} of J.meshes)for(const p of primitives){
  const I=J.accessors[p.indices],P=J.accessors[p.attributes.POSITION],vi=J.bufferViews[I.bufferView],vp=J.bufferViews[P.bufferView]
  for(let i=0;i<I.count;i++)assert.ok(g.readUInt16LE(base+(vi.byteOffset??0)+2*i)<P.count)
  // Los límites que declara el archivo son los de sus vértices.
  for(let k=0;k<3;k++){let a=Infinity,z=-Infinity;for(let i=0;i<P.count;i++){const x=g.readFloatLE(base+(vp.byteOffset??0)+12*i+4*k);a=Math.min(a,x);z=Math.max(z,x)}assert.ok(Math.abs(a-P.min[k])<1e-6&&Math.abs(z-P.max[k])<1e-6,f)}
 }
 assert.throws(()=>abrirPersona(suelto(b.subarray(0,b.length-1))))
 n++
}
assert.ok(n>=27)
for(const [k] of realistas)assert.ok(readdirSync(new URL('gente/',calle)).includes(k+'.bin'),'Falta '+k)
const glb=abrir(readFileSync(new URL('hombre07.bin',calle)));assert.ok(Buffer.from(abrirPersona(suelto(glb))).equals(glb),'un GLB suelto pasa igual')
// -0 y un dato que no es decimal corto: se conservan bit a bit.
{
 const g=Buffer.from(glb),nj=g.readUInt32LE(12),J=JSON.parse(g.toString('utf8',20,20+nj)),a=J.accessors[J.meshes[0].primitives[0].attributes.POSITION],de=28+nj+(J.bufferViews[a.bufferView].byteOffset??0)
 g.writeFloatLE(-0,de+12);assert.ok(abrir(apretar(g)).equals(g));g.writeFloatLE(Math.PI,de+24);assert.ok(abrir(apretar(g)).equals(g))
}
console.log(n,'personas abren idénticas')
