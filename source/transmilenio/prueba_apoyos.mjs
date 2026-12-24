// Asentar las instancias reales con el MDT detallado de cada sector.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../../dist/three.module.min.js'
import {estacionesDistritales,enlacesTM} from '../../dist/estacionesTM.js'
import {fabricaInfraestructuraTM,familiaEstacionTM} from '../../dist/infraestructuraTM.js'
import {altura,cargarPagina,cargarRelieve} from '../../dist/relieve.js'
const {sin,cos,ceil,max,abs}=Math
const crear=fabricaInfraestructuraTM(T),matriz=new T.Matrix4(),p=new T.Vector3()
let muestras=0,peor=-Infinity,sede,modulosTotales=0,anteriores=0
const fetchOriginal=globalThis.fetch
globalThis.fetch=async ruta=>new Response(readFileSync(new URL('../../dist/'+ruta,import.meta.url)))
try{
 await cargarRelieve()
 for(const [id,nombre,x,z,a,tipo,largo,ancho,modulos,corredor,anexos] of estacionesDistritales){
  const zona=new Set()
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const X=x+i*180,Z=z+j*180,k=Math.round(X/768)+','+Math.round((Z+115)/768)
   if(!zona.has(k))await cargarPagina(X,Z)
   zona.add(k)
  }
  const h=(u,v)=>altura(x+cos(a)*u-sin(a)*v,z+sin(a)*u+cos(a)*v)-altura(x,z)
  const {grupo,asentar}=crear({nombre,ancho,largo,modulos,anexos,enlaces:enlacesTM[id],estilo:familiaEstacionTM(tipo,corredor)})
  asentar(()=>4)
  asentar(h)
  const pendiente=(h(0,10)-h(0,-10))/20
  let volaba=false
  for(const mesh of grupo.children){
   if(!mesh.isInstancedMesh)continue
   const g=mesh.geometry.attributes.position
   // Primera caja del vagón, la cimentación. Medir ambos bordes y el eje.
   const w=abs(g.getX(0)),l=abs(g.getZ(0)),n=ceil(l*2)
   const bajo=Math.min(...Array.from({length:24},(_,i)=>g.getY(i)))
   for(let i=0;i<mesh.count;i++){
    mesh.getMatrixAt(i,matriz)
    modulosTotales++
    for(const u of [-w,0,w])for(let j=0;j<=n;j++){
     p.set(u,bajo,l*(2*j/n-1)).applyMatrix4(matriz)
     const terreno=h(p.x,p.z),hueco=p.y-terreno
     if(hueco>peor){peor=hueco;sede=nombre}
     if(p.z*pendiente-terreno>.15)volaba=true
     muestras++
    }
   }
  }
  if(volaba)anteriores++
 }
}finally{globalThis.fetch=fetchOriginal}
console.log({modulosTotales,muestras,anteriores,peor,sede})
assert.ok(modulosTotales>=127&&muestras>10000)
assert.ok(peor<=.01,sede+' sin apoyo')
