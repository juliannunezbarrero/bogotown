// Cuántos triángulos puede gastar cada celda en la orilla de sus pisos, de lejos y en media -> dist/calle13Cupo.js
//   node source/calle13/presupuesto.mjs
// pesos_antes.json es lo que pesaba cada celda sin nada de la 13 (source/peso_teatros.mjs). Una celda liviana puede subir hasta el
// promedio de sus vecinas; las demás, 2 %. De ahí se descuenta lo que ya gastan remolques, cercas y frentes.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
const D=new URL('../../dist/',import.meta.url),A=JSON.parse(readFileSync(new URL('pesos_antes.json',import.meta.url)))
globalThis.fetch=async r=>new Response(readFileSync(new URL(String(r).split('?')[0],D)))
const T=await import('../../dist/three.module.min.js'),R=await import('../../dist/relieve.js'),M=await import('../../dist/calle13.js'),{frentes13}=await import('../../dist/calle13Frentes.js'),{suelo}=await import('../../dist/calle13Suelo.js')
await R.cargarRelieve();const sale={}
for(const id of Object.keys(suelo)){
 const a=A[id];if(!a)throw Error('falta el peso de '+id+': correr peso_teatros.mjs sobre la base')
 const [i,j]=id.split('_').map(Number),v=[-1,0,1].flatMap(p=>[-1,0,1].map(q=>p||q?A[(i+p)+'_'+(j+q)]:null)).filter(Boolean)
 for(const p of [-1,0,1])for(const q of [-1,0,1])await R.cargarPagina(i*256+p*200,j*256-115+q*200).catch(()=>{})
 const d=JSON.parse(gunzipSync(readFileSync(new URL(`ciudad/urbana/${id}.bin`,D))));for(const p of d[1])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 sale[id]=[0,1].map(n=>{
  let c=0;const b={face(m,p){c+=p.length-2},rod(m,k,a,q,r,s,N=7){c+=2*N}};for(const _ of M.dibujar(b,{id},n,d,R.altura,T));
  // Un frente propio reemplaza al genérico, que pesa parecido: no descuenta.
  if(d[1].some(p=>frentes13.has(p[0])))c=Math.min(c,a[n]*.01)
  const m=v.length?v.reduce((s,q)=>s+q[n],0)/v.length:0
  return Math.max(24,Math.round(Math.max(a[n]*.02,m-a[n])-c))
 })
}
writeFileSync(new URL('calle13Cupo.js',D),'// Lo escribe source/calle13/presupuesto.mjs. Triángulos que cada celda puede gastar en la orilla de sus pisos: [lejos, media].\nexport const cupoOrilla='+JSON.stringify(sale)+'\n')
const l=Object.values(sale);console.log(l.length,'celdas; mediana de lejos y media',[0,1].map(n=>l.map(q=>q[n]).sort((a,b)=>a-b)[l.length>>1]))
