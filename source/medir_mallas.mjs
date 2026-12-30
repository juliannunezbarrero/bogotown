// Node 18+. Para medir el LOD cercano de la escena estática sin navegador:
// node source/medir_mallas.mjs salida.csv.gz [--dist ruta] [--solo i_j,nucleo]
// Celdas de 2x2 m en X,Z. El punto de cada fila es el centro de la celda.
// El área suma las superficies de las mallas, incluidas las que se ocultan entre sí.
// Las aristas coplanares del mismo material y tono se cancelan entre caras adyacentes.
// El manifiesto incluye los materiales y sectores para revisar ambas medidas.
//
// Regeneración local: ejecutar --solo con los mismos sectores en el dist anterior
// y en el nuevo. Actualizar por (x,z,categoria): total anterior - aporte anterior
// + aporte nuevo. Conservar el resto de cada fila compartida. Las caras pueden
// cruzar el límite del sector; nunca recortar la suma por el rectángulo del sector.
// Incluir nucleo si cambian barrio.js, los frentes del núcleo o calle/-1_-2.bin.
// Si un generador, material o dato de terreno común cambia en todo el mapa,
// volver a medir todos los sectores. El CSV redondea cada aporte a cuatro decimales.
//
// Comparación por calle: sumar aristas_m de la misma categoría dentro de la
// misma franja de cada tramo y dividir por el largo del eje. Comparar con esa
// densidad en la referencia. Si la referencia vale cero, informar la medida
// absoluta. El área acumulada sirve para revisar diferencias de cobertura.
import assert from 'node:assert/strict'
import {createWriteStream} from 'node:fs'
import {copyFile,mkdir,mkdtemp,readFile,readdir,rename,rm,writeFile} from 'node:fs/promises'
import {finished} from 'node:stream/promises'
import {dirname,join,resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {createGzip,gunzipSync} from 'node:zlib'

const [destino,...opciones]=process.argv.slice(2)
assert(destino,'Uso: node source/medir_mallas.mjs salida.csv.gz [--dist ruta] [--solo i_j,nucleo]')
function opcion(k,d){
 const i=opciones.indexOf(k)
 return i<0?d:opciones[i+1]
}
const base=resolve(opcion('--dist',fileURLToPath(new URL('../dist/',import.meta.url))))
const solo=opcion('--solo','').split(',').filter(Boolean)
assert(destino.endsWith('.csv.gz'),'La salida debe terminar en .csv.gz')
const leer=p=>readFile(join(base,p))
const mods=await readdir(base)
const scratch=resolve(opcion('--scratch',join(dirname(resolve(destino)),'mallas')))
await mkdir(scratch,{recursive:true})
const tmp=await mkdtemp(join(scratch,'js-'))
const cargar=n=>import(pathToFileURL(join(tmp,n+'.js')))
const SEPARACION=2
const categorias=['fachada','vidrio','cubierta','calzada','acera','marcas','mobiliario','jardin','comercio']
const filas=new Map()
const totales=Object.fromEntries(categorias.map(c=>[c,{area_m2:0,aristas_m:0,celdas:0}]))
const cobertura={sectores:[],predios:0,nucleo:0,calle:0,mallas:0,triangulos:0,vegetacion:0}
const vegetacion=new Set(['trunk','ash','oak','follaje'])
const vidrios=new Set(['glass','cristal16','espejoSur','vidrio15','ventana15','ahumado93','vitrina93','escaparates','balcony-vidrio'])
const pavimento=new Set(['paving','pavers','old','adoquin93','rojo93','losa93a'])
const mallasPorMaterial={}
const cuantizar=v=>Math.round(v*100)
const materialId=new Map()

function bloque(s,a,b){
 const i=s.indexOf(a),j=s.indexOf(b,i+1)
 assert(i>=0&&j>i,'Falta el bloque '+a)
 return s.slice(i,j)
}
function sustituir(s,a,b){
 assert(s.includes(a),'Falta el punto de medición '+a)
 return s.replace(a,b)
}
async function preparar(){
 const original=(await leer('render.js')).toString()
 let lote=bloque(original,'export class Batch','export function lighting')
 lote=sustituir(lote,' this.g=group;',' this.g=group;this.etapas=[];')
 lote=sustituir(lote,' face(m,p,c,',' etapa(nombre){this.etapas.push([nombre,Object.fromEntries(Object.entries(this.chunks).map(([k,o])=>[k,o.i.length]))])}\n face(m,p,c,')
 lote=sustituir(lote,'  const colores=Array.isArray(c)','  if(this.omitir)return\n  const colores=Array.isArray(c)')
 lote=sustituir(lote,'for(const o of Object.values(this.chunks))','for(const [clave,o] of Object.entries(this.chunks))')
 const banco=lote.includes('(this.materiales??mats)[o.m]')?'(this.materiales??mats)':'mats'
 const malla=lote.includes('new T.Mesh(g,mat)')?'mat':banco+'[o.m]'
 lote=sustituir(lote,'const mesh=new T.Mesh(g,'+malla+')','const mesh=new T.Mesh(g,'+malla+'||addMat(o.m));mesh.userData.medicion=[o.m,this.etapas.map(([e,p])=>[e,p[clave]||0])]')
 lote=sustituir(lote,'  this.chunks={}\n  return this.g','  this.chunks={};this.etapas=[]\n  return this.g')
 const render=`
 import * as T from './three.module.min.js'
 import {reflejar} from './metal.js'
import {materialRaya} from './rayas.js'
 ${original.includes('./brillo.js')?"import {brillo,darBrillo,corregirAlbedo,hojaClara,destelloGLSL} from './brillo.js'":''}
 export {T}
 export const scene=new T.Scene(),mobile=false,renderer={shadowMap:{}}
 const tex=new Proxy({},{get:()=>new T.Texture()})
 ${bloque(original,'export const $','export const mobile')}
 ${bloque(original,'export const mats','export async function setup')}
 mats.env=new T.CubeTexture()
 mats.sonda={value:mats.env}
 ${bloque(original,'mats.warm=new',"addMat('road'")}
 addMat('road')
 mats.follaje=new T.MeshBasicMaterial({name:'follaje'})
 ${lote}
 `
 let ciudad=(await leer('ciudad.js')).toString()
 ciudad=sustituir(ciudad,"import {registrar,retirar} from './espacio.js'","const registrar=()=>{},retirar=()=>{}")
 // Solo se etiqueta el origen de las caras. Se conserva la malla final, incluido el relieve.
 for(const [a,e] of [
  [' separadores(b,d,n,t.i,t.j)','verde'],[' if(!n&&t.i<2){','edificio'],
  [' yield* fasesSuelo(b,t.i,t.j,suelo,n,obra94)','suelo'],[' if(n===2)yield* jardines(b,suelo,t.i,t.j)','verde'],
  [' const ramas=arborizacion(b,suelo,n,true,t.id)','muebles'],[' cruces(b,d,n)','suelo'],
  [' if(n&&t.i>=2','espacio'],[' if(n===2&&locales','locales'],[' if(t.i===2&&t.j===0){','espacio']
 ])ciudad=sustituir(ciudad,'\n'+a,'\n b.etapa('+JSON.stringify(e)+')\n'+a)
 ciudad=sustituir(ciudad,' const lado=1+256/paso',' b.etapa("terreno")\n const lado=1+256/paso')
 ciudad=sustituir(ciudad,' // Cortar por metros y por cantidad',' b.etapa("suelo")\n // Cortar por metros y por cantidad')
 let barrio=(await leer('barrio.js')).toString()
 for(const [a,e] of [
  [' roads()','espacio'],[' for(let [id,lo,hi,r] of data){','edificio'],
  [' for(let [x,z,h,n] of inventory){','espacio'],[' accesoBalcony()','espacio'],
  [' // Forecourts and pedestrian fencing','espacio']
 ])barrio=sustituir(barrio,'\n'+a,'\n b.etapa('+JSON.stringify(e)+')\n'+a)
 barrio=sustituir(barrio," pad('paving',0xafa99f", " b.etapa('terreno')\n pad('paving',0xafa99f")
 barrio=sustituir(barrio,' for(let [cx,cz,w,d]', " b.etapa('espacio')\n for(let [cx,cz,w,d]")
 // Ejecutar el árbol del núcleo para conservar la secuencia aleatoria, pero omitir sus caras.
 barrio=sustituir(barrio,'function tree(x,z,h,kind){',
  'function tree(...p){b.omitir=true;try{return dibujarArbol(...p)}finally{b.omitir=false}}\nfunction dibujarArbol(x,z,h,kind){')
 let arbo=(await leer('arborizacion.js')).toString()
 // plantar() sigue corrigiendo posiciones para calcular alcorques, bancos y postes.
 arbo=sustituir(arbo,'  arbol(b,p[0],p[1],p[2],p[3],nivel,dato[2],lotes,origen,p[4])','')
 const transformados={'render.js':render,'barrio.js':barrio,'ciudad.js':ciudad+'\nexport {abrir,construir}\n','arborizacion.js':arbo}
 await Promise.all([
  writeFile(join(tmp,'package.json'),'{"type":"module"}'),
  ...mods.filter(f=>f.endsWith('.js')).map(f=>transformados[f]===undefined
   ?copyFile(join(base,f),join(tmp,f)):writeFile(join(tmp,f),transformados[f]))
 ])
 globalThis.Path2D=class{}
 globalThis.document={createElement(){
  const canvas={width:0,height:0}
  const ctx=new Proxy({canvas,measureText:t=>({width:t.length*14}),
   getTransform:()=>({e:0,f:0}),createLinearGradient:()=>({addColorStop(){}}),
   createRadialGradient:()=>({addColorStop(){}}),getImageData:(_x,_y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})},
   {get:(o,k)=>o[k]||(()=>{})})
  canvas.getContext=()=>ctx
  return canvas
 }}
 globalThis.fetch=async ruta=>new Response(await leer(ruta.split('?')[0]))
}

function categoria(etapa,m,y,vertical,v){
 if(m==='road')return 'calzada'
 if(m==='paint')return 'marcas'
 if(vidrios.has(m))return 'vidrio'
 if(etapa==='locales'||m==='rotulos')return 'comercio'
 if(pavimento.has(m))return 'acera'
 if(etapa==='verde'||m==='grass')return 'jardin'
 if(etapa==='edificio'||etapa==='balcony'){
  if(!vertical&&y>2&&(m==='balcony-opaco'||m!=='urbano'||v<-.5))return 'cubierta'
  return 'fachada'
 }
 if(etapa==='suelo'&&y<.55)return 'acera'
 return 'mobiliario'
}
function sumar(x,z,c,k,q){
 const i=Math.floor(x/SEPARACION),j=Math.floor(z/SEPARACION)
 const clave=((i+4096)*8192+(j+4096))*16+c
 let fila=filas.get(clave)
 if(!fila)filas.set(clave,fila=[0,0])
 fila[k]+=q
}
// Subdividir solo para repartir el área, conservando su suma. Las mallas verticales
// usan la misma ponderación por área real. En bordes de celda se aproxima a 25 cm.
function superficie(c,ax,az,bx,bz,cx,cz,area){
 const minX=Math.min(ax,bx,cx),maxX=Math.max(ax,bx,cx)
 const minZ=Math.min(az,bz,cz),maxZ=Math.max(az,bz,cz)
 if((Math.floor(minX/2)===Math.floor(maxX/2)&&Math.floor(minZ/2)===Math.floor(maxZ/2))||
    (maxX-minX<.25&&maxZ-minZ<.25)){
  sumar((ax+bx+cx)/3,(az+bz+cz)/3,c,0,area)
  return
 }
 const ab=(ax-bx)**2+(az-bz)**2,bc=(bx-cx)**2+(bz-cz)**2,ca=(cx-ax)**2+(cz-az)**2
 if(bc>ab&&bc>=ca)return superficie(c,bx,bz,cx,cz,ax,az,area)
 if(ca>ab)return superficie(c,cx,cz,ax,az,bx,bz,area)
 const x=(ax+bx)/2,z=(az+bz)/2
 superficie(c,ax,az,x,z,cx,cz,area/2)
 superficie(c,x,z,bx,bz,cx,cz,area/2)
}
function registrarArista(a,b,c,nx,ny,nz,ma,color,P,claves,aristas){
 if(claves[a]===claves[b])return
 const k=claves[a]<claves[b]?claves[a]+' '+claves[b]:claves[b]+' '+claves[a]
 const anterior=aristas.get(k)
 if(anterior){
  if(Math.abs(anterior.nx*nx+anterior.ny*ny+anterior.nz*nz)<.955||
     anterior.ma!==ma||Math.abs(anterior.color-color)>.09)anterior.visible=true
  anterior.cuenta++
  return
 }
 const A=a*3,B=b*3,ax=P[A],ay=P[A+1],az=P[A+2],bx=P[B],by=P[B+1],bz=P[B+2]
 const largo=Math.hypot(bx-ax,by-ay,bz-az)
 if(largo>=.10)aristas.set(k,{ax,az,bx,bz,c,nx,ny,nz,ma,color,largo,visible:false,cuenta:1})
}
function medir(grupo,altura,local=false){
 const aristas=new Map()
 grupo.updateMatrixWorld(true)
 grupo.traverse(o=>{
  if(!o.isMesh||!o.visible)return
  const [m,etapas]=o.userData.medicion||[o.material.name||'rotulo',[[local?'balcony':'espacio',0]]]
  if(vegetacion.has(m)){cobertura.vegetacion++;return}
  cobertura.mallas++
  const ma=materialId.get(m)??materialId.set(m,materialId.size).get(m)
  const g=o.geometry,{position,color,uv}=g.attributes
  const P=new Float64Array(position.count*3),claves=[]
  const [e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,e10,e11,e12,e13,e14]=o.matrixWorld.elements
  for(let j=0;j<position.count;j++){
   const x=position.getX(j),y=position.getY(j),z=position.getZ(j),k=j*3
   P[k]=e0*x+e4*y+e8*z+e12
   P[k+1]=e1*x+e5*y+e9*z+e13
   P[k+2]=e2*x+e6*y+e10*z+e14
   claves[j]=cuantizar(P[k])+':'+cuantizar(P[k+1])+':'+cuantizar(P[k+2])
  }
  const ix=g.index?.array,fin=ix?.length??position.count
  const info=mallasPorMaterial[m]??={triangulos:0,area_m2:0}
  let fase=0
  for(let j=0;j<fin;j+=3){
   while(fase+1<etapas.length&&j>=etapas[fase+1][1])fase++
   if(etapas[fase]?.[0]==='terreno')continue
   const a=ix?ix[j]:j,b=ix?ix[j+1]:j+1,c=ix?ix[j+2]:j+2
   const A=a*3,B=b*3,C=c*3,ax=P[A],ay=P[A+1],az=P[A+2],bx=P[B],by=P[B+1],bz=P[B+2],cx=P[C],cy=P[C+1],cz=P[C+2]
   const u=bx-ax,v=by-ay,w=bz-az,s=cx-ax,t=cy-ay,r=cz-az
   const nx=v*r-w*t,ny=w*s-u*r,nz=u*t-v*s,mag=Math.hypot(nx,ny,nz)
   if(!(mag>.0002))continue
   const y=(ay+by+cy)/3-altura((ax+bx+cx)/3,(az+bz+cz)/3)
   // Se mide la escena a altura peatonal. Los techos/losas bajos también cuentan.
   if(y>12||y<-.45)continue
   const etiqueta=categoria(etapas[fase]?.[0],m,y,Math.abs(ny/mag)<.73,uv?.getY(a))
   const k=categorias.indexOf(etiqueta)
   const area=mag*.5
   cobertura.triangulos++;info.triangulos++;info.area_m2+=area
   superficie(k,ax,az,bx,bz,cx,cz,area)
   const tono=color?(color.getX(a)*.2126+color.getY(a)*.7152+color.getZ(a)*.0722):.5
   const X=nx/mag,Y=ny/mag,Z=nz/mag
   registrarArista(a,b,k,X,Y,Z,ma,tono,P,claves,aristas)
   registrarArista(b,c,k,X,Y,Z,ma,tono,P,claves,aristas)
   registrarArista(c,a,k,X,Y,Z,ma,tono,P,claves,aristas)
  }
  g.dispose()
 })
 for(const e of aristas.values())if(e.cuenta===1||e.visible){
  const pasos=Math.max(1,Math.ceil(4*Math.hypot(e.bx-e.ax,e.bz-e.az)))
  for(let p=0;p<pasos;p++){
   const f=(p+.5)/pasos
   sumar(e.ax+(e.bx-e.ax)*f,e.az+(e.bz-e.az)*f,e.c,1,e.largo/pasos)
  }
 }
}

async function ejecutar(){
 await preparar()
 const [{T,scene,mats},{altura,cargarRelieve,cargarPagina,asentar},{abrir,construir},
  {prepararSede},{locales},{build},{montarThree},{construir:fachada}]=await Promise.all(
  ['render','relieve','ciudad','sedes','cerramientos','cerramientosDatos','cerramientosIndice','lotesParqueoIndice','patioMercado','patioMercadoDatos','casasIndice','huellasFoto','casasPiezas','casasPieles','casasBarrios','casasComercio','casasZonas','casasFranjas','fontibonCalles','fontibonCallesDatos','fontibonGente','fontibonHumedales','fontibonHumedalesDatos','fontibonSitios','fontibonSitiosDatos','fontibonRonda','fontibonRondaDatos','sanCristobalComercio','sanCristobalCalles','subaCalles','subaGente','subaOccidente','subaOccidenteDatos','subaConejera','subaConejeraDatos','subaTorres','calle80Comercio','portal80Comercio','norteComercio','kennedyOccidenteComercio','kennedyOccidenteCalles','tunjuelitoLetras','tunjuelitoOccidenteCalles','tunjuelitoOccidenteLadera','tunjuelitoOccidenteLaderaDatos','tunjuelitoOccidenteComercio','tunjuelitoComercio','tunjuelitoLetras','casasBase','casasCalle','casasPlana','casasLadera','casasObrero','casasMedia','casasAntiguas','casasConjuntos','subaOrienteLetras','subaOrienteVivienda','subaOrienteComercio','colinaCasasDatos','colinaRecetas','colinaComercio','colinaComercioDatos','colinaCedritos','colinaCedritosDatos','cedritosLocales','zonaTMarcas','calle63Marcas','chapineroTreceMarcas','casasNorte','bosaOccidenteRecetas','bosaOccidenteConjuntos','bosaOccidenteComercio','bosaOccidenteComercioDatos','bosaOrienteComercio','bosaOrienteGente','bosaOriente','bosaOrienteDatos','bosaOrientePiezas','bosaOrienteTerminal','casasSimonBolivar','simonBolivarComercio','simonBolivarComercioDatos','casasSantafe','letrasCalle','cedritosComercio','cedritosComercioDatos','cedritosLocales','cedritos','cedritosDatos','cedritosTorres','calle63Marcas','chapineroTreceMarcas','zonaTMarcas','campinComercio','campinComercioDatos','puenteArandaRecetas','puenteArandaNaves','puenteArandaTableros','puenteArandaComercio','puenteArandaComercioDatos','puenteArandaHitos','puenteArandaHitosDatos','puenteArandaGrafiti','puenteArandaMurosDatos','candelariaBarrio','candelariaComercio','candelariaComercioDatos','letrasCalle','bolivarComercio','bolivarCalles','bosaOccidenteComercio','bosaOccidenteComercioDatos','kennedyOrienteComercio','kennedyOrienteCalles','rafaelUribeCasas','ciudadTunalFachadas','ciudadTunalConjuntos','rafaelUribeCalles','rafaelUribeConjuntosDatos','bosaOccidenteComercio','bosaOccidenteComercioDatos','martiresComercio','martiresComercioDatos','narinoLamina','narinoComercio','narinoComercioDatos','narinoVitrinas','narinoSitios','engativaComercioDatos','engativaComercio','usmeSurComercio','usmeSurEjes','casasPopulares','locales','barrio','chico','geometria','bosaComercio'].map(cargar))
 await cargarRelieve()
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)await cargarPagina(i*768,j*768-115)
 const construirDatos=p=>leer(p).then(b=>JSON.parse(gunzipSync(b)))
 if(!solo.length||solo.includes('nucleo')){
  const [data,ids]=await Promise.all(['barrio.json','ciudad/nucleo.json'].map(p=>leer(p).then(JSON.parse)))
  data[0]=data[0].filter(([id])=>ids.includes(id))
  cobertura.nucleo=data[0].length
  build(data)
  for(const o of scene.children)asentar(o)
  const [f,m,c]=await Promise.all(['-1_-2','balcony93-m','balcony93-c'].map(k=>construirDatos('calle/'+k+'.bin')))
  const detalles=new T.Group()
  for(const ficha of f){
   const geometria=fachada(ficha,m,c)
   montarThree(T,detalles,mats.env,altura,mats.sonda,mats.ash)(ficha,2,geometria)
   const o=detalles.children.at(-1)
   for(const [i,mesh] of o.children.entries())mesh.userData.medicion=[['balcony-opaco','balcony-vidrio','ash'][i],[['balcony',0]]]
   cobertura.calle++
  }
  medir(scene,altura)
  medir(detalles,altura,true)
  scene.clear()
  console.error('Núcleo',cobertura.nucleo,'fichas de fachada',cobertura.calle,'celdas de 2 m',filas.size)
 }
 const calles=mods.includes('calles.js')?(await cargar('calles')).calles:null
 const lista=(await readdir(join(base,'ciudad'))).filter(f=>/^-?\d+_-?\d+\.bin$/.test(f)).sort()
 for(const id of solo)assert(id==='nucleo'||lista.includes(id+'.bin'),'Sector desconocido '+id)
 for(const file of lista){
  const id=file.slice(0,-4)
  if(solo.length&&!solo.includes(id))continue
  const [i,j]=id.split('_').map(Number)
  await Promise.all([prepararSede(id),calles?.preparar(id)])
  const d=abrir(await construirDatos('ciudad/'+file),id)
  const grupo=new T.Group()
  try{for(const _ of construir({id,i,j},d,2,locales,grupo,null,null,calles?.modelo(id))){}}
  catch(e){throw new Error('Generador del sector '+id,{cause:e})}
  medir(grupo,altura)
  cobertura.sectores.push(id);cobertura.predios+=d[1].length
  if(cobertura.sectores.length%25===0)console.error('Sectores',cobertura.sectores.length,'/',lista.length,'celdas de 2 m',filas.size)
 }
 assert(cobertura.nucleo||cobertura.sectores.length,'No se midieron sectores')
 if(!solo.length)assert.equal(cobertura.sectores.length,lista.length)
}

try{
 await ejecutar()
 const ruta=resolve(destino),parcial=ruta+'.tmp'
 const salida=createGzip({level:3}),archivo=createWriteStream(parcial)
 salida.pipe(archivo)
 let texto='x,z,categoria,area_m2,aristas_m\n'
 for(const [clave,[a,l]] of filas){
  const c=clave%16,indice=(clave-c)/16
  const j=indice%8192-4096,i=Math.floor(indice/8192)-4096
  const nombre=categorias[c],f=totales[nombre]
  f.area_m2+=a;f.aristas_m+=l;f.celdas++
  texto+=i*2+1+','+(j*2+1)+','+nombre+','+a.toFixed(4)+','+l.toFixed(4)+'\n'
  if(texto.length>=65536){
   if(!salida.write(texto))await new Promise(r=>salida.once('drain',r))
   texto=''
  }
 }
 salida.end(texto)
 await finished(archivo)
 await rename(parcial,ruta)
 await writeFile(ruta.replace(/\.csv\.gz$/,'.json'),JSON.stringify({base,separacion_m:SEPARACION,altura_m:[-.45,12],
   metodo:{
    area:'suma de caras con centroide en la banda de altura, sin oclusión; repartida por superficie en cada celda',
    aristas:'aristas de al menos 10 cm abiertas o con discontinuidad de material, color o normal; tolerancia de unión 1 cm'
   },
   exclusiones:['retícula base del terreno','árboles','geometría animada','detalle exclusivo de texturas y shaders'],
   cobertura,totales,mallasPorMaterial},null,2)+'\n')
 console.error('Medición completa',cobertura.sectores.length,'sectores',filas.size,'filas')
}finally{
 await rm(tmp,{recursive:true,force:true})
}
