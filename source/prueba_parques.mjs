import {gunzipSync} from 'node:zlib'
import {altos,hileras,farolesVirrey} from '../dist/farolesVirrey.js'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {parquesDatos} from '../dist/parquesDatos.js'
import {dibujarParques} from '../dist/parques.js'
const filas=String(await readFile(new URL('./parques.tsv',import.meta.url))).trim().split('\n').slice(1).map(s=>s.split('\t'))
const parques=new Set(filas.map(r=>r[0])),tipos=new Set(),centros=[]
assert.equal(parques.size,20)
assert.ok(!parques.has('Parque de la 93')&&parques.has('Parque El Virrey'))
assert.equal(filas.length,Object.values(parquesDatos).flat().length)
const virrey=filas.filter(r=>r[0]==='Parque El Virrey')
for(const [tipo,cantidad] of Object.entries({banca:22,mesa:4,cesta:11,luz:0,bici:8,juego:3,gym:2})){
 assert.equal(virrey.filter(r=>r[2]===tipo).length,cantidad,tipo)
}
assert.equal(new Set([...virrey.map(r=>r[1]),...Object.keys(hileras)]).size,11)
const radios={banca:1.05,mesa:1.8,cesta:.4,luz:.7,bici:1.6,juego:2.6,gym:1.6}
const calls=[]
const lote={box:(...a)=>calls.push(a),rod:(...a)=>calls.push(a),face:(...a)=>calls.push(a)}
for(const [id,piezas] of Object.entries(parquesDatos)){
 for(const n of [0,1])assert.equal([...dibujarParques(lote,id,n)].length,0)
 const iter=dibujarParques(lote,id,2)
 for(const [tipo,x,z,a] of piezas){
  const r=radios[tipo]
  assert.ok(r&&Number.isFinite(a)&&Math.abs(x)<2900&&Math.abs(z+115)<2900)
  assert.equal(id,Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256))
  const registro=filas.find(f=>f[1]===id&&f[2]===tipo&&+f[3]===x&&+f[4]===z)
  assert.ok(+registro[5]>r)
  for(const [X,Z,R] of centros)assert.ok(Math.hypot(X-x,Z-z)>R+r+1)
  centros.push([x,z,r]);tipos.add(tipo)
  const previo=calls.length
  assert.equal(iter.next().done,false)
  assert.ok(calls.length-previo>=5&&calls.length-previo<=40,tipo)
 }
 assert.equal(iter.next().done,true)
}
assert.equal(tipos.size,7)
assert.ok(calls.every(c=>c[0]==='solid'&&c.slice(1).flat(Infinity).every(Number.isFinite)))
console.log({parques:parques.size,piezas:centros.length,sectores:Object.keys(parquesDatos).length,tipos:tipos.size,primitivas:calls.length})

// Verificar el trazado publicado contra el mapa empaquetado y comprobar
// que los dos modelos se encienden sin sumar una luz dinámica por poste.
const ejes=[]
for(const id of Object.keys(hileras)){
 const [vias,,zonas]=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+id+'.bin',import.meta.url))))
 const agregar=(r,w,t)=>{
  for(let i=1;i<r.length;i++){
   const [x,z]=r[i-1],[X,Z]=r[i],u=X-x,v=Z-z
   if((u||v)&&Math.max(z,Z)>4000&&Math.min(z,Z)<5700)ejes.push([x,z,u,v,w,t])
  }
 }
 for(const [w,,,r] of vias)agregar(r,w/100,'vía')
 for(const [t,r] of zonas)if([6,7,9].includes(t))agregar(r,t===6?.87:t===7?1.18:3.32,t)
 for(const n of [0,1,2]){
  calls.length=0
  const pasos=farolesVirrey(lote,{id},n)
  for(const _ of pasos){}
  assert(calls.every(c=>c.slice(1).flat(Infinity).every(Number.isFinite)))
  const emisores=calls.filter(c=>c[0]==='difusorVirrey')
  const total=hileras[id].length+2*altos.filter(([x,z])=>id===Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)).length
  assert.equal(emisores.length,n?total:0)
 }
}
for(const [x,z] of Object.values(hileras).flat()){
 let distancia=Infinity
 for(const [a,b,u,v,w,t] of ejes){
  const X=x*10-a,Z=z*10-b,s=Math.max(0,Math.min(1,(X*u+Z*v)/(u*u+v*v)))
  const d=Math.hypot(X-u*s,Z-v*s)/10
  assert(d>w+.22,'base sobre '+t+' en '+x+','+z)
  if(t===6||t===7)distancia=Math.min(distancia,d)
 }
 assert(distancia<2.01,'poste sin sendero '+x+','+z)
}
