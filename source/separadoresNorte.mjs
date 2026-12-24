// node source/separadoresNorte.mjs desde la raíz. Cruzar calzadas de
// sectores vecinos antes de simplificar, sin recortes por celda en el juego.
import {sectorUrbano} from '../dist/urbana.js'
import {sectoresNorte} from '../dist/extensionNorte.js'
import {interiorAutonorte} from '../dist/medianaNorte.js'
import {asignarNiveles} from '../dist/desniveles.js'
import {rutas} from '../dist/redTM.js'
import {calzadasDistritales} from '../dist/operacionTM.js'
import {estacionesDistritales} from '../dist/estacionesTM.js'
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'

const cortes=new Map()
const eje=z=>.32*z-705
function agregar(puntos,w,tipo){
 for(let i=1;i<puntos.length;i++){
  const [x,z]=puntos[i-1],[X,Z]=puntos[i]
  if(Math.min(Math.abs(x-eje(z)),Math.abs(X-eje(Z)))>90+Math.abs(X-x)+Math.abs(Z-z))continue
  const l=Math.hypot(X-x,Z-z)
  if(!l)continue
  const u=(X-x)/l,v=(Z-z)/l
  // Intersecar la sección horizontal con el rectángulo de la vía y
  // las dos tapas circulares de la junta. Reservar también los conectores.
  for(let k=Math.ceil(Math.min(z,Z)-w);k<=Math.max(z,Z)+w;k++){
   let a=Infinity,b=-Infinity
   for(const [p,q] of [[x,z],[X,Z]]){
    if(Math.abs(k-q)>w)continue
    const r=Math.sqrt(w*w-(k-q)**2)
    a=Math.min(a,p-r);b=Math.max(b,p+r)
   }
   if(v)for(const lado of [-w,w]){
    const t=(k-z-lado*u)/v
    if(t<0||t>l)continue
    const p=x+u*t-v*lado
    a=Math.min(a,p);b=Math.max(b,p)
   }
   if(b<=a||b<eje(k)-65||a>eje(k)+65)continue
   if(!cortes.has(k))cortes.set(k,[])
   cortes.get(k).push({a,b,tipo:tipo==='ramal'&&Math.abs(v)<.85?'cruce':tipo})
  }
 }
}
for(let j=-61;j<=6;j++){
 const centro=Math.round(eje(256*j-115)/256)
 for(let i=centro-1;i<=centro+1;i++){
  const id=i+'_'+j,ruta='dist/ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':'')+id+'.bin'
  if(!existsSync(ruta))continue
  const [vias,,zonas]=JSON.parse(gunzipSync(readFileSync(ruta)))
  asignarNiveles(vias,id)
  const metros=r=>r.map(([x,z])=>[x/10,z/10])
  for(const [w,,nombre,r,,,nivel] of vias){
   if(Math.abs(nivel||0)>=2)continue
   agregar(metros(r),w/100,/^Avenida Carrera (20|45)$/.test(nombre)?'auto':nombre==='Conector'?'ramal':'cruce')
  }
  for(const [tipo,r] of zonas)if(tipo>=6&&tipo<=8)agregar(metros(r),[1,1.35,2.6][tipo-6],'cruce')
 }
}
for(const [p,c] of calzadasDistritales)agregar(p,c===2?3.17:1.69,'tm')
for(const {puntos,tramos} of rutas){
 let inicio=0
 for(const [fin,c,t] of tramos){
  if(t==='superficie')agregar(puntos.slice(inicio,fin+1),c===2?3.17:1.69,'tm')
  inicio=fin
 }
}
const estaciones=rutas[0].paradas.map(({z})=>[z,59])
for(const [,,x,z,,tipo,l] of estacionesDistritales){
 if(interiorAutonorte(x,z))estaciones.push([z,tipo===1?205:l*.5+22])
}
const franjas=[]
let ultimas=[]
for(let z=-15525;z<=1358;z++){
 const filas=[]
 for(const r of (cortes.get(z)??[]).sort((p,q)=>p.a-q.a)){
  const fin=filas.at(-1)
  if(!fin||r.a>fin.b+.03)filas.push({...r,izq:r.tipo})
  else if(r.b>fin.b){fin.b=r.b;fin.tipo=r.tipo}
 }
 const nuevas=[]
 for(let i=1;i<filas.length;i++){
  const {b:a,tipo:u}=filas[i-1],{a:b,izq:v}=filas[i],medio=(a+b)*.5
  if(!interiorAutonorte(medio,z)||!interiorAutonorte(a+.2,z)||!interiorAutonorte(b-.2,z))continue
  const centro=u==='tm'&&v==='tm',mixto=(u==='tm'||v==='tm')&&!centro
  if(u==='ramal'&&v==='ramal'||u==='cruce'||v==='cruce'||b-a<.08||b-a>82)continue
  if(centro&&estaciones.some(([k,r])=>Math.abs(k-z)<r))continue
  // Parches de pavimento donde la losa de TM no alcanza la calzada
  // mixta. Las paralelas y el separador central conservan pasto.
  const tipo=mixto&&b-a<5?'p':centro||mixto||z< -7450||z>980||b-a>28?'c':medio<eje(z)?'o':'e'
  if(tipo!=='p'&&b-a<1.5)continue
  const anterior=ultimas.find(t=>{
   const [,x,y]=t.p.at(-1)
   return t.tipo===tipo&&Math.max(Math.abs(a-x),Math.abs(b-y))<1.25&&t.p.at(-1)[0]<z
  })
  const tramo=anterior??{tipo,p:[]}
  if(!anterior)franjas.push(tramo)
  tramo.p.push([z,a,b]);nuevas.push(tramo)
 }
 ultimas=nuevas
}
function reducir(p,a,b,r){
 let max=.079,k
 for(let i=a+1;i<b;i++)for(let j=1;j<=2;j++){
  const e=Math.abs(p[i][j]-p[a][j]-(p[b][j]-p[a][j])*(i-a)/(b-a))
  if(e>max){max=e;k=i}
 }
 if(k){reducir(p,a,k,r);reducir(p,k,b,r)}
 else r.push(p[a])
}
const lineas=[],metros={}
for(const {tipo,p} of franjas){
 if(p.length<(tipo==='p'?4:10))continue
 const r=[]
 reducir(p,0,p.length-1,r);r.push(p.at(-1))
 const datos=r.map(([z,a,b])=>[z,Math.round(a*100),Math.round(b*100)])
 metros[tipo]=(metros[tipo]||0)+p.length-1
 lineas.push(JSON.stringify([tipo,...datos]))
}
const archivo='dist/medianaNorte.js'
writeFileSync(archivo,readFileSync(archivo,'utf8').replace(/const franjas=\[[^;]*;/,'const franjas=[\n'+lineas.join(',\n')+'\n];'))
console.log(lineas.length,'franjas',metros)
