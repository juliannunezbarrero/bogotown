import {preparar} from './prueba_carga.mjs'
// Las huellas salen de los mismos generadores que dibujan la ciudad.
// Se omiten el follaje y las fachadas. No se crea contexto WebGL.
// node source/extraer_andenes.mjs <directorio> [inventario_por_sector.json]
// Metros del juego, ejes X,Z. Accesos: x,z,u,v,semiancho,largo,giro,garaje.
// Postes: x,z,radio. Bancos: x,z,ancho,fondo,ángulo por listón.
// Garajes, rampas y táctiles: polígonos de 4 vértices [x,z].
import {mkdir,readFile,readdir,writeFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {join} from 'node:path'
import assert from 'node:assert/strict'
const base=new URL('../dist/',import.meta.url)
const desdeLejos=process.argv.includes('--desde-lejos')
const [destino,detalle]=process.argv.slice(2).filter(a=>a!=='--desde-lejos')
assert(destino,'Falta el directorio de destino')
const leer=p=>readFile(new URL(p,base))
// Usar los mismos módulos que las pruebas del motor. Derivar fragmentos
// con Function omitía las dependencias de los nuevos edificios y andenes.
const ciudad=(await leer('ciudad.js')).toString()+'\nexport {suelo}'
const arbo=(await leer('arborizacion.js')).toString()
const inicio=arbo.indexOf('function arbol('),fin=arbo.indexOf('function segmentos(',inicio)
assert(inicio>0&&fin>inicio)
const {cargar,limpiar}=await preparar(true,null,{
 ciudad,arborizacion:arbo.slice(0,inicio)+'function arbol(){}\n'+arbo.slice(fin)
})
try{
 await extraer()
}finally{
 await limpiar()
}
async function extraer(){
const {abrir,suelo}=await cargar('ciudad')
const {prepararSede}=await cargar('sedes')
const {cargarPagina}=await cargar('relieve')
const {edificios}=await cargar('edificios')
const {arborizacion}=await cargar('arborizacion')
const ignorar=()=>{}
const lista=(await readdir(new URL('ciudad/',base))).filter(a=>/^-?\d+_-?\d+\.bin$/.test(a)).sort()
const resultados=[],totales={}
for(const file of lista){
 const id=file.slice(0,-4),[i,j]=id.split('_').map(Number)
 const [bytes]=await Promise.all([leer('ciudad/'+file),cargarPagina(i*256,j*256-115),prepararSede(id)])
 const d=abrir(JSON.parse(gunzipSync(bytes)),id)
 const out={i,j,origen:d[3].map(p=>p.slice()),arboles:d[3],pasos:d[7]||[],ciclos:d[2].filter(z=>z[0]===7).map(z=>z[1]),predios:d[1].map(a=>[a[0],a[3]]),bordes:d[4],postes:[],bancos:[],alcorques:[],garajes:[],rampas:[],tactiles:[],entradas:[],losas:[]}
 const xy=ps=>ps.map(([x,y,z])=>[x,z])
 let muebles=false
 const b={
  g:{userData:{}},
  chunks:{},
  face(m,pts,c){
   if(m==='paving'){
    const o=this.chunks[m]??={pos:[],i:[],u:[],c:[],n:[]},a=o.pos.length/3
    for(const p of pts)o.pos.push(...p)
    o.i.push(a,a+1,a+2);if(pts.length===4)o.i.push(a,a+2,a+3)
    if(c===0xacb8c6)out.garajes.push(xy(pts))
    if(c===0xc0cedf)out.rampas.push(xy(pts))
    if(c===0xedbd68)out.tactiles.push(xy(pts))
    if(c===0xa9a195||c===0xc5b9a6)out.entradas.push(xy(pts))
   }
   if(m==='solid'&&c===0x77746c&&muebles)out.alcorques.push(pts)
   if(m==='solid'&&(c===0xffc43b||c===0x343532))out.losas.push(xy([pts[0],pts[3]]))
   if(m==='solid'&&Array.isArray(c)){
    // Caras del bordillo y del corte posterior de la misma losa.
    if(c[0]===0x615f58)out.losas.push(xy([pts[0],pts[3]]))
    if(c[0]===0x615b51)out.losas.at(-1).push(...xy([pts[0],pts[3]]))
   }
  },
  rod(m,c,a,p,r){
   if(m==='solid'&&a[1]<.2)out.postes.push([a[0],a[2],r])
  },
  box(m,c,x,y,z,w,h,l,g){
   if(m==='solid'&&(c===0x895c3b||c===0x8c9090)&&y<1)out.bancos.push([x,z,w,l,g])
  }
 }
 // Una celda guardada en caché puede tener sus árboles ya alineados.
 if(desdeLejos)arborizacion(b,d,0,false,id)
 edificios({face:ignorar,alCompletar:ignorar},d[1],2,d[6],d,b)
 suelo(b,i,j,d,2)
 muebles=true
 arborizacion(b,d,2,false,id)
 if(detalle){
  const posiciones=d[3].map(p=>p.slice())
  arborizacion(b,d,0,false,id)
  assert.deepEqual(d[3],posiciones,'Doble desplazamiento en '+file)
 }
 out.accesos=b.accesos||[]
 for(const [clave,f] of Object.entries(out))if(Array.isArray(f))totales[clave]=(totales[clave]||0)+f.length
 resultados.push(out)
}
console.log(resultados.length,totales)
await mkdir(destino,{recursive:true})
for(const k of ['arboles','accesos','postes','bancos','garajes','rampas','tactiles']){
 await writeFile(join(destino,k+'.json'),JSON.stringify(resultados.flatMap(d=>d[k])))
}
if(detalle)await writeFile(detalle,JSON.stringify(resultados))
}
