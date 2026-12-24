import {vadoParqueo93} from '../dist/parqueo93.js'
// node source/prueba_jardines14a.mjs
import assert from 'node:assert/strict'
import {mkdtemp,readFile,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'

const temporal=await mkdtemp(join(tmpdir(),'chico-jardines14a-'))
try{
 const fuente=await readFile(new URL('./medir_mallas.mjs',import.meta.url),'utf8')
 const fin=fuente.indexOf('function categoria(')
 assert(fin>0&&fuente.includes('process.argv.slice(2)'))
 const dist=fileURLToPath(new URL('../dist/',import.meta.url))
 const args=[join(temporal,'salida.csv.gz'),'--dist',dist]
 const cabecera=fuente.slice(0,fin).replace('process.argv.slice(2)',JSON.stringify(args))
 // El núcleo se mide aparte para comparar los obstáculos que existían antes.
 const archivo=join(temporal,'montaje.mjs')
 await writeFile(archivo,cabecera+`
  export async function montar(){
   await preparar()
   const ruta=join(tmp,'barrio.js'),original=(await readFile(ruta)).toString()
   await writeFile(ruta,original.replace(/^ *jardines14a\\(espacio\\) *$/m,'')+'\\nexport {b,pad}\\n')
   const [{T,scene,mats,Batch},{altura,cargarRelieve,cargarPagina,asentar},{abrir,construir},
    {prepararSede},{build,obstacles,b,pad},{jardines14a}]=await Promise.all(
    ['render','relieve','ciudad','sedes','barrio','jardines14a'].map(cargar))
   await cargarRelieve()
   await cargarPagina(256,-115)
   const [data,ids]=await Promise.all(['barrio.json','ciudad/nucleo.json'].map(p=>leer(p).then(JSON.parse)))
   data[0]=data[0].filter(([id])=>ids.includes(id))
   build(data)
   for(const o of scene.children)asentar(o)
   await prepararSede('1_0')
   const sector=new T.Group(),d=abrir(JSON.parse(gunzipSync(await leer('ciudad/1_0.bin'))),'1_0')
   for(const _ of construir({id:'1_0',i:1,j:0},d,2,null,sector)){}
   scene.add(sector)
   const anteriores=obstacles.slice()
   const posicion=scene.children.length
   const nuevos=[]
   jardines14a({b,pad,circle:(...c)=>nuevos.push(c)})
   b.finish()
   const objetos=scene.children.splice(posicion)
   for(const o of objetos)asentar(o)
   scene.updateMatrixWorld(true)
   const rayo=new T.Raycaster()
   const suelo=(x,z)=>{
    const nivel=altura(x,z)
    rayo.set(new T.Vector3(x,nivel+.68,z),new T.Vector3(0,-1,0))
    const choque=rayo.intersectObjects(scene.children,true)[0]
    return [choque?.point.y-nivel,choque?.object.material===mats.paving]
   }
   return {nuevos,anteriores,arboles:d[3],objetos,suelo}
  }`)
 const {montar}=await import(pathToFileURL(archivo))
 const {nuevos,anteriores,arboles,objetos,suelo}=await montar()
 assert.equal(nuevos.length,26)
 const [px,pz,u,v]=vadoParqueo93
 const piso=(s,d)=>suelo(px+s*u-d*v,pz+s*v+d*u)[0]
 // Muestreo del sardinel real del sector 1_0, por delante de la reja.
 for(const s of [-1.7,0,1.7]){
  assert.ok(piso(s,.09)>.19&&piso(s,.09)<.225)
  assert.ok(piso(s,.09)<piso(s,.30)&&piso(s,.30)<piso(s,.61))
  for(const d of [.61,1.71,2.46,2.75])assert.ok(Math.abs(piso(s,d)-.29)<.01)
 }
 for(const s of [-3,3])assert.ok(piso(s,.09)>.28)
 for(const [x,z,r] of nuevos){
  assert.ok(anteriores.every(([a,b,w])=>Math.hypot(x-a,z-b)>r+w),`mobiliario existente en ${x}, ${z}`)
  assert.ok(arboles.every(([a,b])=>Math.hypot(x-a,z-b)>r+.5),`árbol existente en ${x}, ${z}`)
 }
 // El corredor de la 14A mantiene dos líneas de paso, a ambos lados de los alcorques existentes.
 for(const esquina of [-4.65,-128.7])for(let z=esquina-3.72;z<=esquina+3.72;z+=.16){
  for(const x of [183.17,184.79]){
   assert.ok(nuevos.every(([a,b,r])=>Math.hypot(x-a,z-b)>r+.43),`obstáculo en andén ${x}, ${z}`)
   const [y,pavimento]=suelo(x,z)
   assert.ok(y>.196&&y<.335&&pavimento,`andén en ${x}, ${z}: ${y}, pavimento ${pavimento}`)
  }
 }
 let triangulos=0
 for(const {geometry:{attributes,index}} of objetos){
  triangulos+=index.count/3
  for(const atributo of Object.values(attributes)){
   assert.equal(atributo.count,attributes.position.count)
   assert.ok(atributo.array.every(Number.isFinite))
  }
 }
 assert.ok(triangulos>1000&&triangulos<2200,`${triangulos} triángulos`)
 console.log(`Dos jardineras, dos cipreses, dos hidrantes y dos farolas · ${triangulos} triángulos · andén libre hacia la 14A`)
}finally{
 await rm(temporal,{recursive:true,force:true})
}
