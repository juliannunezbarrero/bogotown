import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {celdasPortalNorte,dibujar,murosInstitucionales,sustituye} from '../dist/portalNorte.js'
import {nivelVialPortalNorte,pasarelaCalle187,tablerosPortalNorte} from '../dist/portalVial.js'

const {T,cargar,construirSector,limpiar}=await preparar()
const bruto=async id=>JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
try{
 const {abrir}=await cargar('ciudad')
 const {altura,cargarPagina}=await cargar('relieve')
 let sustituidos=0,caras=0,cortes=0,maximo=0
 for(const id of celdasPortalNorte){
  const [i,j]=id.split('_').map(Number)
  await cargarPagina(i*256,j*256-115)
  const d=abrir(await bruto(id),id),copia=structuredClone(d[1])
  sustituidos+=d[1].filter(([pid])=>sustituye(pid,id)).length
  const obstaculos=[]
  murosInstitucionales(id,(...q)=>obstaculos.push(q))
  assert.ok(obstaculos.every(q=>q.every(Number.isFinite)&&q[2]>0&&q[3]>0),id)
  if(id==='-15_-34')assert.equal(obstaculos.filter(q=>q[2]===1.77&&q[3]===4.24).length,8)
  const niveles=[]
  for(let n=0;n<3;n++){
   let cuenta=0
   const colores=new Set(),materiales=new Set()
   const b={
    face(m,p,c){
     materiales.add(m)
     assert.ok((p.length===3||p.length===4)&&p.flat().every(Number.isFinite),id)
     colores.add(c)
     cuenta++
    },
    box(m,c,x,y,z,w,h,d,giro){
     assert.ok([x,y,z,w,h,d,giro].every(Number.isFinite)&&w>0&&h>0&&d>0,id)
     colores.add(c)
     cuenta++
    },
    rod(m,c,a,b,r,s,n){
     assert.ok([...a,...b,r,s,n].every(Number.isFinite)&&r>0&&s>0&&n>=3,id)
     cuenta++
    }
   }
   let partes=0
   for(const _ of dibujar(b,{id,i,j},n,d,altura,T))partes++
   assert.ok(cuenta>=1&&partes>=1,id)
   if(id==='-14_-33')assert.ok(colores.has('#2a3035')&&materiales.has('marcaSantafe'))
   niveles.push(cuenta)
  }
  assert.ok(niveles[0]<=niveles[1]&&niveles[1]<=niveles[2],id+' '+niveles)
  caras+=niveles[2]
  assert.deepEqual(d[1],copia,'Huellas de colisión intactas en '+id)
  const g=await construirSector(id,2,ms=>{cortes++;maximo=Math.max(maximo,ms)})
  assert.ok(g.children.length,id)
  for(const {geometry} of g.children){
   assert.ok(geometry.index.count%3===0&&Number.isFinite(geometry.boundingSphere.radius),id)
   for(const a of Object.values(geometry.attributes))assert.ok(a.array.every(Number.isFinite),id)
   geometry.dispose()
  }
 }
 assert.equal(sustituidos,2)
 // Los tramos elevados retiran exactamente sus duplicados a nivel de suelo.
 for(const [id,cantidad] of Object.entries({'-14_-33':6,'-13_-33':5,'-13_-29':6,'-12_-29':6})){
  const [vias]=await bruto(id)
  nivelVialPortalNorte(vias,id)
  const elegidas=vias.filter(v=>v[6]===2)
  assert.equal(elegidas.length,cantidad,id)
  assert.ok(elegidas.every(([,k,n])=>k===2&&/^Avenida Calle (170|183)$/.test(n)),id)
 }
 const {offsetPuente,permitePuente}=await cargar('viaductos')
 for(const [nombre,,carriles,w,,bus,,eje,pilares] of tablerosPortalNorte){
  assert.ok(carriles>=3&&w>=5.18&&!bus,nombre)
  assert.equal(eje[0][2],0,nombre)
  assert.equal(eje.at(-1)[2],0,nombre)
  assert.ok(eje.every(q=>q.every(Number.isFinite)),nombre)
  assert.ok(pilares.every(([i])=>eje[i][2]>=2.9),nombre)
  await Promise.all(eje.map(([x,z])=>cargarPagina(x,z)))
  for(const ruta of [eje,[...eje].reverse()]){
   let previo=0,max=0
   for(let i=1;i<ruta.length;i++){
    const [x,z]=ruta[i-1],[X,Z]=ruta[i],giro=Math.atan2(X-x,z-Z)
    const n=Math.ceil(Math.hypot(X-x,Z-z)/.22)
    for(let j=1;j<=n;j++){
     const a=x+(X-x)*j/n,b=z+(Z-z)*j/n
     assert.ok(permitePuente(a,b,giro,previo),nombre+' conexión')
     const h=offsetPuente(a,b,giro,previo)
     assert.ok(Math.abs(h-previo)<.32,nombre+' continuidad')
     previo=h
     max=Math.max(max,h)
    }
   }
   assert.ok(max>6&&previo<.1,nombre+' llegada a ras')
  }
 }
 assert.equal(pasarelaCalle187[3].length,5)
 console.log(`Portal Norte y Santafé. ${celdasPortalNorte.length} celdas, ${sustituidos} huellas conservadas, ${caras} llamadas a geometría en LOD alto y ${cortes} cortes. Paso máximo ${maximo.toFixed(2)} ms. Cuatro tableros recorridos en ambos sentidos.`)
}finally{await limpiar()}
