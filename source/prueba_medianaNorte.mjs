import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
import * as T from '../dist/three.module.min.js'
import {carrilTM,enCarrilTM,realceTM} from '../dist/carrilTM.js'
import {interiorAutonorte,andenesExteriores,cotaSeparador,tocaDefensa,dibujarSeparadoresNorte} from '../dist/medianaNorte.js'
import {sectorUrbano} from '../dist/urbana.js'
import {sectoresNorte} from '../dist/extensionNorte.js'

// Una línea que cruza ambas paralelas conserva los dos extremos externos.
const [a,b]=andenesExteriores([[[-1250,-1500],[-1120,-1500]]])
assert.deepEqual(a[0],[-1250,-1500])
assert.deepEqual(b.at(-1),[-1120,-1500])
assert.ok(a.at(-1)[0]<-1220&&b[0][0]>-1150)
for(const [x,z] of [[-1173,-1500],[-2439,-5480],[-431,810],[-1664,-3015],[-3730,-9500]])assert.ok(interiorAutonorte(x,z))
for(const [x,z] of [[-1130,-1500],[-1240,-1500],[-751,160],[-221,1530],[0,0]])assert.ok(!interiorAutonorte(x,z))

// Calzada, bordillo, defensa y corona del talud a la altura de la 106.
assert.equal(cotaSeparador(-1179.2,-1520),null)
assert.ok(Math.abs(cotaSeparador(-1173.69,-1520)-.332)<.001)
assert.ok(tocaDefensa(-1173.15,-1520,.16))
assert.ok(cotaSeparador(-1164.8,-1520)>.65)
assert.ok(cotaSeparador(-1699,-3110)>.45)
assert.equal(cotaSeparador(-2445.4,-5480),.185)
assert.equal(cotaSeparador(-1188.76,-1495.93),null)

// Cada defensa se dibuja una sola vez y tiene colisión en sus soportes.
const postes=new Set()
const lote={
 face(){},
 box(m,c,x,y,z){
  assert.ok(tocaDefensa(x,z,.1),[x,z].join())
  const clave=x.toFixed(3)+'/'+z.toFixed(3)
  assert.ok(!postes.has(clave),clave)
  postes.add(clave)
 }
}
// Segregadores sobre una pendiente. Comprobar la malla final y el apoyo
// en los centros de las caras superiores, incluidas las juntas de la losa.
const escena=new T.Scene(),altura=(x,z)=>.01*x+.02*z
carrilTM(T,escena,altura).actualizar(-2445,-5480)
let bloques=0,apoyos=0
for(const m of escena.children[0].children){
 const {position:p}=m.geometry.attributes
 for(let i=0;i<p.count;i+=4){
  let x=0,z=0,h=Infinity
  for(let k=i;k<i+4;k++){
   const u=p.getX(k),v=p.getZ(k)
   x+=u/4;z+=v/4
   h=Math.min(h,p.getY(k)-altura(u,v))
  }
  if(h<.33)continue
  assert.ok(h<.335&&!enCarrilTM(x,z))
  bloques++
  if(realceTM(x,z)>.14)apoyos++
 }
}
assert.ok(bloques>250)
assert.equal(apoyos,bloques)
// Recorrer toda la troncal, incluidos los retornos que estrechan la
// losa. La misma superficie debe sostener pies y ruedas en ambos extremos.
const troncal=new T.Scene(),via=carrilTM(T,troncal,()=>0),visitadas=new WeakSet()
let carasTM=0
for(let z=-15530;z<1550;z+=160){
 via.actualizar(.32*z-705,z)
 for(const m of troncal.children[0].children){
  if(visitadas.has(m))continue
  visitadas.add(m)
  const p=m.geometry.attributes.position
  for(let i=0;i<p.count;i+=4){
   if(Math.min(p.getY(i),p.getY(i+1),p.getY(i+2),p.getY(i+3))<.33)continue
   carasTM++
   for(const t of [.05,.5,.95]){
    const punto=k=>((p[k](i)+p[k](i+1))*(1-t)+(p[k](i+2)+p[k](i+3))*t)/2
    const x=punto('getX'),v=punto('getZ')
    assert.ok(interiorAutonorte(x,v)&&realceTM(x,v)>.14&&realceTM(x,v,.105)>.14,'Bloque sin apoyo '+[x,v])
   }
  }
 }
}
// Junto a las estaciones el carril se ensancha y ahí ya no hay segregadores.
assert.ok(carasTM>10500)
console.log({carasTM})

let muestras=0
const {cargar,limpiar}=await preparar()
let celdas=0,quitados=0,conservados=0,interiores=0
try{
 const {abrir}=await cargar('ciudad')
 const {bordillosEnSuperficie}=await cargar('desniveles')
 for(let j=-61;j<=6;j++){
  const centro=Math.round((.32*(256*j-115)-705)/256)
  for(let i=centro-1;i<=centro+1;i++){
   for(const _ of dibujarSeparadoresNorte(lote,i,j)){}
   const id=i+'_'+j,ruta=new URL('../dist/ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':'')+id+'.bin',import.meta.url)
   if(!existsSync(ruta))continue
   const raw=JSON.parse(gunzipSync(readFileSync(ruta)))
   const original=bordillosEnSuperficie(raw[4],id,raw[8]).map(r=>r.map(([x,z])=>[x/10,z/10]))
   const [vias,,,,bordes]=abrir(raw,id)
   if(!vias.sinAnden)continue
   celdas++
   for(const [w,,,r,,,nivel] of vias){
    if(Math.abs(nivel||0)>=2)continue
    for(let k=1;k<r.length;k++){
     const [x,z]=r[k-1],dx=r[k][0]-x,dz=r[k][1]-z,l=Math.hypot(dx,dz)
     for(let t=.25;t<l;t+=.75){
      const u=x+t*dx/l,v=z+t*dz/l
      if(!interiorAutonorte(u,v))continue
      muestras++
      assert.ok(!tocaDefensa(u,v,w/100-.15),[id,u,v,w].join())
      assert.ok(!(cotaSeparador(u,v)>.19),[id,u,v].join())
     }
    }
   }
   const exteriores=new Set(bordes.map(r=>JSON.stringify(r)))
   for(const r of original){
    if(exteriores.has(JSON.stringify(r)))conservados++
    else quitados++
   }
   for(const r of bordes)for(let k=1;k<r.length;k++){
    const [x,z]=r[k-1],dx=r[k][0]-x,dz=r[k][1]-z,l=Math.hypot(dx,dz)
    for(let t=.6;t<l-.6;t+=.8){
     if(interiorAutonorte(x+(dx*t-1.285*dz)/l,z+(dz*t+1.285*dx)/l))interiores++
    }
   }
  }
 }
}finally{await limpiar()}
assert.ok(muestras>30000&&postes.size>500)
console.log({muestras,postes:postes.size,bloques,apoyos,celdas,quitados,conservados,interiores})
assert.ok(celdas>100&&quitados>200&&conservados>200)
assert.equal(interiores,0)
