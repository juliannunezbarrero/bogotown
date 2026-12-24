// node source/prueba_bebes.mjs
// Revisa la malla compacta del coche de bebé (dist/bebes/coche.bin, de
// source/bebes/convertir.py) y que el juego llame al módulo junto a vida().
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync,statSync} from 'node:fs'

const ruta=new URL('../dist/bebes/coche.bin',import.meta.url)
assert.ok(statSync(ruta).size<100000,'el coche pesa menos de 100 KB')
const b=gunzipSync(readFileSync(ruta)),buf=b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)
const h=new Float32Array(buf,0,19),nv=h[0],ni=h[1],q=h[2]
assert.ok(Number.isInteger(nv)&&Number.isInteger(ni)&&ni%3===0)
assert.ok(ni/3<6000,'menos de 6000 triángulos: '+ni/3)
let o=76
const al=n=>{const i=o;o+=n+(-n&3);return i}
const pos=new Int16Array(buf,al(nv*6),nv*3);al(nv*3)
const col=new Uint8Array(buf,al(nv*4),nv*4),rue=new Uint8Array(buf,al(nv),nv),ind=new Uint16Array(buf,o,ni)
assert.equal(o+ni*2,buf.byteLength,'el archivo termina con los índices')
for(const i of ind)assert.ok(i<nv)
const min=[1e9,1e9,1e9],max=[-1e9,-1e9,-1e9]
for(let i=0;i<nv;i++)for(let k=0;k<3;k++){const v=pos[3*i+k]*q;min[k]=Math.min(min[k],v);max[k]=Math.max(max[k],v)}
// Medidas de un coche de bebé real: ~1,2 m de alto con la capota, <0,65 m de
// ancho y ~1 m de largo; las ruedas pisan y=0 y el puño queda atrás (z<0,1).
assert.ok(Math.abs(min[1])<.01,'las ruedas pisan el piso: '+min[1])
assert.ok(max[1]>1.05&&max[1]<1.3,'alto '+max[1])
assert.ok(max[0]-min[0]<.65,'ancho '+(max[0]-min[0]))
assert.ok(max[2]-min[2]>.85&&max[2]-min[2]<1.2,'largo '+(max[2]-min[2]))
assert.ok(min[2]>-.05,'nada detrás del puño')
// Cuatro ruedas apoyadas: centro a la altura de su radio.
for(let i=0;i<4;i++){
 const [x,y,z,r]=h.slice(3+4*i,7+4*i)
 assert.ok(Math.abs(y-r)<.01&&r>.1&&r<.2,'rueda '+i)
 assert.ok(Math.abs(Math.abs(x)-.26)<.03&&z>.3,'rueda '+i+' en su esquina')
}
const telas=new Set(),ruedas=new Set()
for(let i=0;i<nv;i++){telas.add(col[4*i+3]);ruedas.add(rue[i])}
assert.deepEqual([...telas].sort(),[0,1,2],'tela fija, tela del coche y cobija')
assert.deepEqual([...ruedas].sort(),[0,1,2,3,4])

const juego=readFileSync(new URL('../dist/juego.js',import.meta.url),'utf8')
assert.match(juego,/import \{bebes\} from '\.\/bebes\.js'/)
assert.match(juego,/vida\(p,dt,now,entorno\)\n  coches\.actualizar\(dt,p,entorno,!cargaInicial\.hidden\)/)
assert.match(juego,/coches\.actualizar\(0,p,entorno,true\)/)
console.log('bebés: coche de',ni/3,'triángulos,',nv,'vértices')
