// node source/prueba_calle26.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {celdasCalle26,dibujar,sustituye} from '../dist/calle26.js'
import {pasarelasCalle26} from '../dist/calle26Vial.js'
import {accesoPasarela,cotaPasarela,datosPasarelas} from '../dist/pasarelasDatos.js'
import {nivelPasarela} from '../dist/perfilPasarela.js'
import {pasarelas} from '../dist/pasarelas.js'
import {cargarRelieve,cargarPagina,altura} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'

const leer=ruta=>readFile(new URL('../dist/'+ruta,import.meta.url))
globalThis.fetch=async ruta=>new Response(await leer(ruta))
const celda=(x,z)=>[Math.floor((x+128)/256),Math.floor((z+243)/256)]
const clave=(i,j)=>i+'_'+j
function cerca(x,z,r=16){
 const [i,j]=celda(x-r,z-r),[a,b]=celda(x+r,z+r)
 const ids=[]
 for(let k=i;k<=a;k++)for(let l=j;l<=b;l++)ids.push(clave(k,l))
 return ids
}
const mezcla=(a,b,t)=>a+(b-a)*t
const distancia=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
function* puntos(a,b,paso){
 const n=Math.max(1,Math.ceil(distancia(a,b)/paso))
 for(let i=0;i<=n;i++){
  const f=i/n
  yield [mezcla(a[0],b[0],f),mezcla(a[1],b[1],f),f]
 }
}
const ids=new Set(celdasCalle26)
for(const [,,,piezas] of pasarelasCalle26){
 for(const [,,q] of piezas)for(const [x,z] of q)for(const id of cerca(x,z,26))ids.add(id)
}
const datos=new Map()
const carreteras=new Map()
await cargarRelieve()
await Promise.all([...ids].map(async id=>{
 const [i,j]=id.split('_').map(Number)
 const carpeta=sectorUrbano(i,j)?'urbana/':'norte/'
 const d=JSON.parse(gunzipSync(await leer('ciudad/'+carpeta+id+'.bin')))
 for(const fila of d[0])fila[3]=fila[3].map(([x,z,previo,calculado,desnivel,tipo])=>[x/10,z/10])
 for(const predio of d[1])predio[3]=predio[3].map(([x,z,previo,calculado,desnivel,tipo])=>[x/10,z/10])
 datos.set(id,d)
 const tramos=[]
 for(const [cm,,,q,,,nivel=0] of d[0]){
  if(Math.abs(nivel)>=2)continue
  for(let u=1;u<q.length;u++){
   const [x,z]=q[u-1],dx=q[u][0]-x,dz=q[u][1]-z
   const largo=Math.hypot(dx,dz)
   if(largo>.02)tramos.push({x,z,ux:dx/largo,uz:dz/largo,largo,ancho:cm/100})
  }
 }
 carreteras.set(id,tramos)
 await cargarPagina(i*256,j*256-115)
}))
function enCalzada(x,z,margen=0){
 for(const id of cerca(x,z,16))for(const a of carreteras.get(id)??[]){
  const u=(x-a.x)*a.ux+(z-a.z)*a.uz
  if(u<-.33||u>a.largo+.33)continue
  const v=(x-a.x)*a.uz-(z-a.z)*a.ux
  if(Math.abs(v)<a.ancho+margen)return true
 }
 return false
}

const caras=[0,0,0]
let predios=0,tandas=0,maximo=0
for(const id of celdasCalle26){
 const d=datos.get(id)
 const propios=d[1].filter(([i])=>sustituye(i,id))
 assert.ok(propios.length,id+' sin predios')
 predios+=propios.length
 for(let n=0;n<3;n++){
  let total=0
  const b={face(m,q,c,uv){
   assert.ok(c&&m)
   assert.ok(q.length===3||q.length===4)
   assert.ok(q.flat().every(Number.isFinite),id+' con vértice inválido')
   assert.ok(uv?.every(Number.isFinite)??true)
   assert.ok(q.every(([x,,z])=>!enCalzada(x,z,-.15)),id+' invade la calzada '+JSON.stringify(q.filter(([x,,z])=>enCalzada(x,z,-.15))))
   total++
  }}
  for(const _ of dibujar(b,{id},n,d,altura,T)){
   tandas++
   maximo=Math.max(maximo,total)
   caras[n]+=total
   total=0
  }
  assert.equal(total,0)
 }
}
assert.ok(caras[0]<caras[1]&&caras[1]<caras[2],caras)
assert.ok(maximo<1800,maximo)

const puente=pasarelas(T,new T.Scene(),altura)
let apoyos=0,muestras=0,muestrasEnCalzada=0,muestrasDePiso=0,minimo=Infinity
for(const p of pasarelasCalle26){
 const [nombre,,refs,piezas]=p
 assert.ok(datosPasarelas.includes(p),'Pasarela ausente en motor · '+nombre)
 const techo=cotaPasarela(refs,altura)
 const acceso=accesoPasarela(refs)
 const y=p=>nivelPasarela(p,techo,acceso,altura)
 for(const [tipo,w,q,soportes] of piezas){
  for(const i of soportes){
   assert.ok(!enCalzada(q[i][0],q[i][1],1.25),'Apoyo en calzada · '+nombre+' '+q[i])
   apoyos++
  }
  for(let i=1;i<q.length;i++){
   const a=q[i-1],b=q[i],longitud=distancia(a,b)
   const lateral=[(b[1]-a[1])/longitud,(a[0]-b[0])/longitud]
   let previo=y(a)-altura(a[0],a[1])
   for(const [x,z,f] of puntos(a,b,.10)){
    const piso=mezcla(y(a),y(b),f)
    const calculado=puente.piso(x,z,previo)
    const desnivel=piso-altura(x,z)
    assert.ok(Math.abs(calculado-desnivel)<.55,'Piso interrumpido · '+nombre+' '+[x,z,previo,calculado,desnivel,tipo])
    previo=desnivel
    muestrasDePiso++
    for(const offset of [-w*.47,0,w*.47]){
     const X=x+offset*lateral[0],Z=z+offset*lateral[1]
     if(enCalzada(X,Z,-.12)){
      const libre=piso-altura(X,Z)-.36-.185
      assert.ok(libre>=4.65,'Gálibo insuficiente · '+nombre+' · '+tipo+' '+[X,Z,libre])
      minimo=Math.min(minimo,libre)
      muestrasEnCalzada++
     }
     muestras++
    }
   }
  }
 }
}
console.log({sectores:celdasCalle26.length,predios,caras,tandas,maximo,pasarelas:pasarelasCalle26.length,
 apoyos,muestras,muestrasEnCalzada,muestrasDePiso,gáliboMínimo:Number(minimo.toFixed(2))})
