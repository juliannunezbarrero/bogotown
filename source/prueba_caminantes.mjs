// Rutas generadas sobre el trazado real. Aislamos la disponibilidad del
// espacio de circulación, sin simular otros peatones, puertas o vehículos.
import assert from 'node:assert/strict'
import {readFile,readdir} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {carriles,rutaPeatonal} from '../dist/carriles.js'
const {registrar,retirar,paralelo}=carriles()
registrar('prueba',[[7,[[0,0],[55,0]]]])
assert.ok(paralelo(32,.2,1,0))
assert.ok(!paralelo(12,.2,0,1))
assert.ok(!paralelo(12,2,1,0))
const recto=rutaPeatonal(0,0,1,0,1,20,.82,()=>false,paralelo)
assert.ok(recto.ancho>1.5&&recto.fin-recto.start>18)
retirar('prueba')
assert.ok(!paralelo(32,.2,1,0))
const base=new URL('../dist/ciudad/',import.meta.url)
const sectores=new Map()
for(const archivo of await readdir(base)){
 if(!/^-?\d+_-?\d+\.bin$/.test(archivo))continue
 const d=JSON.parse(gunzipSync(await readFile(new URL(archivo,base))))
 for(const r of [...d[4],...d[2].map(z=>z[1])])for(const p of r){p[0]/=10;p[1]/=10}
 registrar(archivo,d[2]);sectores.set(archivo,d[4])
}
let total=0,antes=0,despues=0,anuladas=0,desviadas=0
const libre=()=>false
for(const bordes of sectores.values())for(const r of bordes)for(let i=1;i<r.length;i++){
 const [x,z]=r[i-1],[X,Z]=r[i],L=Math.hypot(X-x,Z-z)
 if(L<14)continue
 const n=Math.ceil(L/31),u=(X-x)/L,v=(Z-z)/L
 for(let h=0;h<n;h++){
  const semilla=Math.abs(Math.round(x*437-z*89+h*211)),pareja=semilla%6===0
  const a=h*L/n+1.64,b=(h+1)*L/n-1.64
  const ancho=pareja?.76:.89+semilla%5*.185
  const A=x-v*ancho,B=z+u*ancho
  if(Math.abs(A+a*u)<132&&Math.abs(B+a*v+115)<157||Math.abs(A+a*u-415)<42&&Math.abs(B+a*v+140)<12)continue
  const d=rutaPeatonal(x,z,u,v,a,b,ancho,libre,paralelo)
  const conflicto=(X,Z,start,fin)=>{
   for(let t=start;t<=fin;t+=.18)if(paralelo(X+t*u,Z+t*v,u,v))return 1
   return 0
  }
  total++;antes+=conflicto(A,B,a,b)
  if(d.fin-d.start<5.5){anuladas++;continue}
  if(d.ancho!==ancho)desviadas++
  despues+=conflicto(d.A,d.B,d.start,d.fin)
 }
}
console.log({sectores:sectores.size,total,antes,despues,anuladas,desviadas})
assert.equal(sectores.size,529)
assert.ok(despues<antes*.02&&desviadas>0)
for(const key of sectores.keys())retirar(key)
