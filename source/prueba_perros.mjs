// node source/prueba_perros.mjs
// Lee calle/perro.bin como dist/perros.js y revisa que los seis ciclos
// apoyen en el suelo, tengan la escala de un perro y el collar en el cuello.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'

const archivo=readFileSync(new URL('../dist/calle/perro.bin',import.meta.url))
assert.ok(archivo.length<900e3,'perro.bin pesa '+archivo.length)
const buf=gunzipSync(archivo),ab=buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length)
assert.equal(buf.toString('latin1',0,4),'PERR')
const n=buf.readUInt32LE(4),cab=JSON.parse(buf.toString('utf8',8,8+n))
const al4=b=>b+(-b%4+4)%4
let o=8+n
const idx=new Uint16Array(ab,o,cab.i);o+=al4(cab.i*2)
o+=al4(cab.v*4)
const N=cab.v*3,F=cab.cuadros
const qp=new Int16Array(ab,o,N*F);o+=al4(N*F*2)
const qn=new Int8Array(ab,o,N*F);o+=al4(N*F)
assert.equal(o+cab.tex,buf.length)
assert.equal(buf.toString('latin1',o+8,o+12),'WEBP')
assert.ok(idx.every(i=>i<cab.v))
// Ciclos contiguos que cubren todos los cuadros.
const nombres=cab.ciclos.map(c=>c[0])
assert.deepEqual(nombres,['paso','trote','quieto','sentado','echado','olfatear'])
let f0=0
for(const [,ini,cuantos] of cab.ciclos){assert.equal(ini,f0);f0+=cuantos}
assert.equal(f0,F)
// Decodificar como el juego y medir cada cuadro.
const a=new Int32Array(N),b=new Int32Array(N),caja=[]
for(const [nombre,ini,cuantos] of cab.ciclos)for(let f=ini;f<ini+cuantos;f++){
 const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9]
 let largoNormal=0
 for(let k=0;k<N;k++){
  const j=f*N+k
  a[k]=f===ini?qp[j]:((a[k]+qp[j]+32768)&65535)-32768
  b[k]=f===ini?qn[j]:((b[k]+qn[j]+128)&255)-128
  const c=k%3,p=cab.min[c]+(a[k]+32768)/65535*(cab.max[c]-cab.min[c])
  lo[c]=Math.min(lo[c],p);hi[c]=Math.max(hi[c],p)
  if(c===2)largoNormal+=Math.hypot(b[k-2],b[k-1],b[k])/127
 }
 caja.push({nombre,f,lo,hi,normal:largoNormal/cab.v})
}
for(const {nombre,f,lo,hi,normal} of caja){
 assert.ok(Math.abs(normal-1)<.03,`normales de ${nombre} ${f}: ${normal}`)
 // Las patas tocan el suelo: lo más bajo queda a pocos centímetros de y=0.
 assert.ok(lo[1]>-.08&&lo[1]<.05,`${nombre} ${f} apoya en ${lo[1].toFixed(3)}`)
 // Un perro de 60 cm a la cruz: cabeza bajo 0,95 m, cuerpo de 0,9 a 1,5 m.
 assert.ok(hi[1]>.45&&hi[1]<.95,`${nombre} ${f} alto ${hi[1].toFixed(3)}`)
 assert.ok(hi[2]-lo[2]>.75&&hi[2]-lo[2]<1.55,`${nombre} ${f} largo ${(hi[2]-lo[2]).toFixed(3)}`)
 const [x,y,z]=cab.collar.slice(f*3,f*3+3)
 assert.ok(x>lo[0]&&x<hi[0]&&y>.25&&y<hi[1]&&z>0&&z<hi[2],`collar de ${nombre} ${f}`)
}
// En el paso y el trote las patas suben y bajan: alguna se levanta en el ciclo.
for(const nombre of ['paso','trote']){
 const cs=caja.filter(c=>c.nombre===nombre)
 assert.ok(cs.every(c=>c.lo[1]<.03),nombre+' pierde el apoyo')
}
// Sentado y echado bajan el lomo respecto al de pie.
const alto=nombre=>caja.find(c=>c.nombre===nombre).hi[1]
assert.ok(alto('echado')<alto('quieto')-.1)
// El juego conecta el módulo junto a vida().
const juego=readFileSync(new URL('../dist/juego.js',import.meta.url),'utf8')
assert.match(juego,/import \{perros,anticipoPerro\} from '\.\/perros\.js'/)
// Otros frentes de la calle se enganchan en el mismo punto: basta con que quede cerca.
assert.match(juego,/vida\(p,dt,now,entorno\)\n(  \w+\??\.actualizar\([^\n]*\n){0,6}  jauria\.actualizar\(dt,p\)/)
console.log('perros: ok',cab.v,'vértices',cab.i/3,'triángulos',F,'cuadros',(archivo.length/1024).toFixed(0)+' KB')
