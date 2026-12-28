// node source/prueba_vendedores.mjs
// Vendedores ambulantes sobre una avenida sintética (calzada |x-3000|<5,
// fachadas desde 14 m): modelos finitos y livianos, puesto del paradero
// detrás de la franja peatonal y lejos de la cebra, misma esquina en dos
// partidas y mezcla según la hora.
import assert from 'node:assert/strict'
import {mkdtemp,copyFile,writeFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'

const base=new URL('../dist/',import.meta.url)
const tmp=await mkdtemp(join(tmpdir(),'vendedores-'))
const X=3000
const stubs={
 'package.json':'{"type":"module"}',
 'render.js':`import * as T from './three.module.min.js'
export {T}
export const scene=new T.Scene(),mobile=false
export let horaLocal=7
export const fijarHora=h=>{horaLocal=h}`,
 'espacio.js':`const X=${X}
export const calleCercana=(x,z)=>[Math.abs(x-X)-5,'Avenida Prueba',0]
export const bloqueo=(x,z,r)=>globalThis.__descargando?2:Math.abs(x-X)+r>14?1:0
export const carrilParalelo=()=>false`,
 'personajes.js':'export const sueloDePie=()=>.315,reposo=()=>()=>{}',
 'modelosPersonas.js':'export const modeloPersona=()=>new Promise(()=>{})',
 'cars.js':'export const traffic=[],cars=[]',
 'movilidad.js':'export const fase=()=>2'
}
try{
 await Promise.all([
  ...['vendedores','telefono','plazasVirrey','plazasMercadoDatos','corabastosGente','centrosRevisadosGente','BufferGeometryUtils','sanVictorinoGente','calle19Gente','calle34Gente','norteOrientalGente','iglesiasPueblosDatos','justiciaDatos','sanAndresitosAnden','centrosRestantesGente','three.module.min','three.core.min'].map(n=>copyFile(new URL(n+'.js',base),join(tmp,n+'.js'))),
  ...Object.entries(stubs).map(([n,s])=>writeFile(join(tmp,n),s))
 ])
 const cargar=n=>import(pathToFileURL(join(tmp,n+'.js')))
 const {vendedores}=await cargar('vendedores'),{scene,fijarHora}=await cargar('render')
 // Sector: avenida norte-sur, paradero al oriente en z=0 y cebra en z=14.
 const sector=[[[1000,1,'Avenida Prueba',[[X,-300],[X,300]]]],[],[],[],
  [[[X+5,-300],[X+5,300]],[[X-5,-300],[X-5,300]]],[[2,X+6,0]],null,[[X,14,0,5]],[]]
 const p={x:X-2,z:0,a:0}
 function correr(v,segundos=6){for(let t=0;t<segundos*60;t++)v.actualizar(1/60,p,[sector],t*1000/60)}
 // La calle puede terminar de cargar sin cambiar de sector ni de posición.
 const a=vendedores({altura:()=>0})
 const vecinas=[sector]
 globalThis.__descargando=true
 a.actualizar(1/60,p,vecinas,0)
 assert.equal(a.estado().puestos.length,0)
 delete globalThis.__descargando
 for(let i=1;i<=100;i++)a.actualizar(1/60,p,vecinas,i*1000/60)
 assert.ok(a.estado().puestos.some(q=>q.cat==='paradero'))
 correr(a)
 const lote=scene.getObjectByName('Vendedores')
 assert.ok(lote?.isBatchedMesh,'un solo BatchedMesh para todos los puestos')
 // Modelos: posiciones finitas, livianos y con alturas reales.
 let total=0
 for(let i=0;i<lote._geometryCount;i++){
  const {vertexStart,vertexCount}=lote._geometryInfo[i],pos=lote.geometry.attributes.position
  let alto=0
  for(let k=vertexStart;k<vertexStart+vertexCount;k++){
   assert.ok(Number.isFinite(pos.getX(k))&&Number.isFinite(pos.getY(k))&&Number.isFinite(pos.getZ(k)))
   alto=Math.max(alto,pos.getY(k))
  }
  assert.ok(vertexCount/3<4000,'modelo '+i+' con '+vertexCount/3+' triángulos')
  if(i<10)assert.ok(alto>.3&&alto<2.9,'modelo '+i+' de '+alto.toFixed(2)+' m')
  total+=vertexCount/3
 }
 assert.ok(total<25000,'todos los modelos suman '+total+' triángulos')
 const e=a.estado()
 const paradero=e.puestos.find(q=>q.cat==='paradero')
 assert.ok(paradero,'el paradero de la avenida tiene vendedor: '+JSON.stringify(e.puestos))
 const desdeSardinel=paradero.x-(X+5)
 assert.ok(desdeSardinel>=3.25&&desdeSardinel<=3.86,'detrás de la franja peatonal: '+desdeSardinel)
 assert.ok(Math.abs(paradero.z)>=5.5,'fuera del paradero')
 assert.ok(Math.hypot(paradero.x-X,paradero.z-14)>=9.5,'lejos de la cebra')
 assert.ok(['tinto','chaza'].includes(paradero.tipo),'en la mañana: '+paradero.tipo)
 // Otra partida deja el mismo puesto en la misma esquina.
 const b=vendedores({altura:()=>0})
 correr(b)
 assert.deepEqual(b.estado().puestos.map(q=>[q.x,q.z,q.tipo]),e.puestos.map(q=>[q.x,q.z,q.tipo]))
 // En la tarde cambia la mezcla, no el lugar.
 fijarHora(17);correr(a,.2)
 const tarde=a.estado().puestos.find(q=>q.cat==='paradero')
 assert.deepEqual([tarde.x,tarde.z],[paradero.x,paradero.z])
 assert.ok(['tinto','chaza','parrilla'].includes(tarde.tipo))
 // Lejos, se retiran todos los puestos.
 p.x=X+5000;correr(a,1)
 assert.equal(a.estado().puestos.length,0)
 // Las floristerías del Virrey se atienden sólo cerca del jugador.
 assert.equal(a.estado().floristas.length,0)
 p.x=80;p.z=511;correr(a,.2)
 assert.equal(a.estado().floristas.length,6)
 p.x=X+5000;correr(a,.2)
 assert.equal(a.estado().floristas.length,0)
 // La gente de Paloquemao aparece sólo cerca, con tope y con al menos una zorra andando.
 assert.equal(a.estado().plaza.length,0)
 p.x=-120;p.z=7630;correr(a,1)
 assert.equal(a.estado().plaza.length,14)
 p.x=X+5000;correr(a,1)
 assert.equal(a.estado().plaza.length,0)
 console.log({modelos:lote._geometryCount,triangulos:total,paradero:[paradero.tipo,desdeSardinel.toFixed(2),paradero.z],tarde:tarde.tipo})
}finally{await rm(tmp,{recursive:true,force:true})}
