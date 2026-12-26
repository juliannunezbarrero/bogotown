// Comprueba la compactación de atributos en Batch sobre un sector real:
// error máximo de normales (< 1e-4 por componente) y colores (< 2e-5),
// que toda malla sin uv use un material que no la lee, y que los muros
// diagonales usen Int16 (falla si se vuelve a Int8 sin la condición).
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {preparar} from './prueba_carga.mjs'

const render=await readFile(new URL('../dist/render.js',import.meta.url),'utf8')
const ciudad=await readFile(new URL('../dist/ciudad.js',import.meta.url),'utf8')
const i0=render.indexOf('export class Batch'),i1=render.indexOf('export function lighting',i0)
assert.ok(i0>=0&&i1>i0,'No se encontró Batch en dist/render.js')
const batchReal=render.slice(i0,i1)
const batchF32=batchReal.replace(
 'constructor(group=scene,split=true,compactar=true){',
 'constructor(group=scene,split=true,compactar=false){'
)
assert.notEqual(batchF32,batchReal,'No se pudo desactivar compactar en Batch')
// Constantes mínimas de render.js para ejecutar onBeforeCompile de los materiales en prueba_carga.
const entornoShader='const levels={value:0},radioCopas={value:476},muros=new Set(),vidrioGLSL="",camposMuro="",murosGLSL="",conectar=()=>{},conPatina=s=>s,conCortina=s=>s,solMovil={instalar(){}};\n'
const ciudadF32=ciudad.replace(/if\(recalcular&&!telefono&&!o\.userData\.geometriaCompartida\)yield\* Batch\.empacarNormal\([^)]*\)/,'')
assert.notEqual(ciudadF32,ciudad,'No se encontró Batch.empacarNormal en dist/ciudad.js')

const MAPAS=['map','normalMap','alphaMap','aoMap','bumpMap','emissiveMap','lightMap','roughnessMap','metalnessMap','specularMap','displacementMap','gradientMap']

function comprobarMaterialSinUV(T,m,nombre){
 assert.ok(!m.isShaderMaterial&&!m.isRawShaderMaterial,nombre+' es ShaderMaterial')
 assert.ok(!m.defines?.USE_UV,nombre+' activa USE_UV')
 for(const k of MAPAS)assert.ok(!m[k],nombre+' tiene '+k)
 if(typeof m.onBeforeCompile==='function'){
  const base=T.ShaderLib.phong
  const s={vertexShader:base.vertexShader,fragmentShader:base.fragmentShader,uniforms:{},defines:{}}
  m.onBeforeCompile(s,{})
  assert.ok(!s.defines?.USE_UV,nombre+' activa USE_UV en onBeforeCompile')
  const difV=s.vertexShader.replace(base.vertexShader,'')
  const difF=s.fragmentShader.replace(base.fragmentShader,'')
  for(const texto of [difV,difF]){
   assert.ok(!/\b(vUv|vMapUv|USE_UV)\b/.test(texto),nombre+' lee UV en su shader')
  }
 }
}

const comp=await preparar(false,entornoShader+batchReal)
const ref=await preparar(false,batchF32,{ciudad:ciudadF32})
try{
 const {T,mats,cargar}=comp
 const {Batch}=await cargar('render')
 // Todo material listado en Batch.sinUV debe carecer de mapas y de lectura de UV.
 for(const k of Batch.sinUV){
  assert.ok(mats[k],'Falta material '+k)
  comprobarMaterialSinUV(T,mats[k],'mats.'+k)
 }
 // Verificar que el comprobador rechaza materiales que sí leen UV o usan mapa.
 assert.throws(()=>comprobarMaterialSinUV(T,mats.glass,'mats.glass'))
 assert.throws(()=>comprobarMaterialSinUV(T,mats.brick,'mats.brick'))

 // Sector real 0_0: mezcla muros diagonales, ejes alineados, vidrio, suelos y pintura.
 const g=await comp.construirSector('0_0',2)
 const gRef=await ref.construirSector('0_0',2)
 assert.equal(g.children.length,gRef.children.length,'Cantidad de mallas distinta')

 let maxErrNormal=0,maxErrColor=0,mallasInt8=0,mallasInt16=0,mallasExactas=0,mallasColor16=0,mallasSinUV=0,mallasConUV=0,diagonalesEnSector=0
 for(let m=0;m<g.children.length;m++){
  const o=g.children[m],oRef=gRef.children[m]
  if(!o.isMesh||o.isInstancedMesh)continue
  const geo=o.geometry,geoRef=oRef.geometry
  const pos=geo.attributes.position,posRef=geoRef.attributes.position
  // Las esquinas repetidas se unen (prueba_esquinas_unidas.mjs): cada vértice se compara con el suyo a través de los índices.
  const I=geo.index.array,R=geoRef.index.array,suyo=new Uint32Array(pos.count).fill(0xffffffff)
  assert.equal(I.length,R.length,'Triángulos distintos en malla '+m)
  for(let i=0;i<I.length;i++)suyo[I[i]]=R[i]
  assert.ok(!suyo.includes(0xffffffff),'Vértice sin triángulo en malla '+m)

  // Normales: comprobar tipo y error por componente respecto a Float32 normalizado.
  const nor=geo.attributes.normal,norRef=geoRef.attributes.normal
  assert.ok(nor&&norRef,'Falta normal en malla '+m)
  const arr=nor.array,arrRef=norRef.array
  const es8=arr instanceof Int8Array,es16=arr instanceof Int16Array,es32=arr instanceof Float32Array
  assert.ok(es8||es16||es32,'Tipo inesperado de normal en malla '+m)
  if(es8)mallasInt8++
  else if(es16)mallasInt16++
  const div=es8?127:es16?32767:1,paso=es32?3:4
  let errMalla=0,errSiInt8=0
  for(let i=0;i<pos.count;i++){
   const j=suyo[i]*3,k=i*paso
   const rx=arrRef[j],ry=arrRef[j+1],rz=arrRef[j+2]
   const l2=rx*rx+ry*ry+rz*rz
   const inv=!es32&&l2>0?1/Math.sqrt(l2):1
   const ux=rx*inv,uy=ry*inv,uz=rz*inv
   const dx=arr[k]/div,dy=arr[k+1]/div,dz=arr[k+2]/div
   const err=Math.max(Math.abs(dx-ux),Math.abs(dy-uy),Math.abs(dz-uz))
   if(err>errMalla)errMalla=err
   if(!es32){
    const e8=Math.max(
     Math.abs(Math.round(ux*127)/127-ux),
     Math.abs(Math.round(uy*127)/127-uy),
     Math.abs(Math.round(uz*127)/127-uz)
    )
    if(e8>errSiInt8)errSiInt8=e8
   }
  }
  if(errMalla>maxErrNormal)maxErrNormal=errMalla
  assert.ok(errMalla<1e-4,`Error de normal ${errMalla} >= 1e-4 en malla ${m} (${arr.constructor.name})`)
  if(es16)assert.ok(errMalla<2e-5,`Error Int16 ${errMalla} >= 2e-5 en malla ${m}`)
  if(es32)assert.equal(errMalla,0,`Error Float32 distinto de 0 en malla ${m}`)
  if(errSiInt8>=1e-4){
   diagonalesEnSector++
   assert.ok(!es8,`Malla ${m} con error Int8=${errSiInt8.toFixed(5)} usó Int8`)
  }

  // Colores: Uint16 normalizado (< 2e-5) o Float32 exacto (si la malla tiene color de vértice).
  const col=geo.attributes.color,colRef=geoRef.attributes.color
  assert.equal(Boolean(col),Boolean(colRef),'Presencia de color distinta en malla '+m)
  if(col){
   if(col.isInterleavedBufferAttribute&&col.data.array instanceof Uint16Array)mallasColor16++
   const cRef=colRef.array,exacto=[...Batch.colorExacto].some(k=>mats[k]===o.material)
   mallasExactas+=exacto
   for(let i=0;i<pos.count;i++){
    const j=suyo[i]*3
    const err=Math.max(
     Math.abs(col.getX(i)-cRef[j]),
     Math.abs(col.getY(i)-cRef[j+1]),
     Math.abs(col.getZ(i)-cRef[j+2])
    )
    if(err>maxErrColor)maxErrColor=err
    if(exacto)assert.equal(err,0,'El sombreador saca datos de este color y llegó redondeado: malla '+m)
   }
  }

  // UV: toda malla sin uv debe usar un material que no la lee.
  if(!geo.attributes.uv){
   mallasSinUV++
   comprobarMaterialSinUV(T,o.material,'malla '+m)
  }else mallasConUV++

  geo.dispose();geoRef.dispose()
 }

 assert.ok(maxErrNormal<1e-4,'Error máximo de normales excede 1e-4: '+maxErrNormal)
 assert.ok(maxErrColor<2e-5,'Error máximo de colores excede 2e-5: '+maxErrColor)
 assert.ok(mallasInt8>=1,'Ninguna malla alineada usó Int8 en 0_0')
 assert.ok(mallasInt16>=1,'Ninguna malla diagonal usó Int16 en 0_0')
 assert.ok(mallasExactas>=1,'No hubo vidrio que comprobar en 0_0')
 assert.ok(mallasColor16>=1,'Ninguna malla usó Uint16 en color en 0_0')
 assert.ok(diagonalesEnSector>=1,'El sector 0_0 no tuvo mallas diagonales para validar Int8 vs Int16')
 assert.ok(mallasSinUV>=1&&mallasConUV>=1,'Deben coexistir mallas con y sin UV')

 // Casos directos en Batch: caja alineada (Int8), rotada (Int16), normal > 1 (Float32) y color HDR (Float32).
 const grp=new T.Group(),b=new Batch(grp,false)
 b.box('solid',0x8090a0,0,1,0,2,2,2,0)
 b.box('cement',0x8090a0,4,1,0,2,2,2,Math.PI/6)
 b.face('brick',[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],0xffffff,Batch.uv,[[0,1.8,0],[0,1.8,0],[0,1.8,0],[0,1.8,0]])
 b.face('steel',[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],new T.Color(1.5,0.5,0.2))
 b.finish()
 const porMat=new Map(grp.children.map(o=>[o.material,o.geometry]))
 assert.ok(porMat.get(mats.solid).attributes.normal.array instanceof Int8Array,'Caja alineada debe usar Int8')
 assert.ok(!porMat.get(mats.solid).attributes.uv,'solid no debe tener uv')
 assert.ok(porMat.get(mats.cement).attributes.normal.array instanceof Int16Array,'Caja rotada debe usar Int16')
 assert.ok(porMat.get(mats.brick).attributes.normal.array instanceof Float32Array,'Normal > 1 debe quedarse en Float32')
 assert.ok(porMat.get(mats.steel).attributes.color.array instanceof Float32Array,'Color HDR debe quedarse en Float32')
 for(const geo of porMat.values())geo.dispose()

 // Las fachadas de `urbano` y el color del vidrio llegan con los mismos bits, y sus esquinas repetidas se siguen uniendo.
 for(const [m,k] of [...[...Batch.normalExacta].map(m=>[m,'normal']),...[...Batch.colorExacto].map(m=>[m,'color'])]){
  const [unida,suelta]=[true,false].map(compactar=>{
   const g=new T.Group(),b=new Batch(g,false,compactar)
   for(let i=0;i<60;i++){const a=i%3*.37,c=Math.cos(a),s=Math.sin(a),P=(x,y)=>[x*c-3e3,y,x*s+13e3];b.face(m,[P(i,0),P(i+3,0),P(i+3,3),P(i,3)],new T.Color(.1+i%3*.137,.3,.7),[0,0,0,0,0,0,0,0])}
   b.finish();return g.children[0].geometry
  })
  const x=unida.attributes[k],y=suelta.attributes[k],I=unida.index.array,R=suelta.index.array
  assert.ok(x.array instanceof Float32Array&&x.itemSize===3,m);assert.ok(unida.attributes.position.count<suelta.attributes.position.count,m+' se sigue uniendo')
  for(let i=0;i<I.length;i++)for(let j=0;j<3;j++)assert.equal(x.array[3*I[i]+j],y.array[3*R[i]+j],m+' '+k)
 }

 console.log({mallasInt8,mallasInt16,mallasColor16,diagonalesEnSector,mallasSinUV,mallasConUV,maxErrNormal:+maxErrNormal.toExponential(2),maxErrColor:+maxErrColor.toExponential(2)})
}finally{
 await comp.limpiar()
 await ref.limpiar()
}
