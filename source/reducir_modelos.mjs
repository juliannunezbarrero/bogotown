// Generador offline. Desde la raíz del repo, con meshoptimizer 0.25.0
// instalado en una carpeta temporal, pasar la ruta a su index.js.
// node source/reducir_modelos.mjs /ruta/node_modules/meshoptimizer/index.js
// La entrada siempre es V8.0.1, nunca la salida de una simplificación anterior.
import {execFileSync} from 'node:child_process'
import {writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
const {MeshoptSimplifier:opt}=await import(pathToFileURL(resolve(process.argv[2])))
await opt.ready
const leer=f=>execFileSync('git',['show','ced8cd0c9aafb2b1d8baaab4b959f71b7f673d5d:dist/'+f],{maxBuffer:8e6})
const crudo=n=>Buffer.from(gunzipSync(leer('calle/'+n+'.bin')))
const guardar=(nombre,data)=>writeFileSync('dist/calle/'+nombre+'.bin',gzipSync(data,{level:9}))
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength)
const u32=n=>bytes(Uint32Array.of(n))
const alinear=n=>(n+3)&~3
// Colapsar solo hacia vértices originales. Se conservan sus normales,
// UV y pesos. No se cruzan costuras de material ni bordes abiertos.
function reducir(idx,p,atributos,pesos,fraccion,error){
 const [caras,err]=opt.simplifyWithAttributes(Uint32Array.from(idx),p,3,atributos,pesos.length,pesos,null,
  3*Math.ceil(idx.length/3*fraccion),error,['LockBorder','ErrorAbsolute'])
 assert.ok(err<=error+1e-6&&caras.length>0)
 const usados=[...new Set(caras)].sort((a,b)=>a-b)
 const mapa=new Uint32Array(p.length/3)
 usados.forEach((v,i)=>mapa[v]=i)
 return {ids:usados,indices:Uint16Array.from(caras,v=>mapa[v])}
}
const vida=leer('vida.js').toString()
const patron=Function(vida.slice(vida.indexOf('const patronPrenda='),vida.indexOf('function relieveCara'))+';return patronPrenda')()
for(const [tipo,nombre] of ['casual-man','casual-woman','business-man','business-woman'].entries()){
 const src=crudo(nombre),end=20+src.readUInt32LE(12),doc=JSON.parse(src.subarray(20,end))
 const vistas=doc.bufferViews.map(({byteOffset=0,byteLength,byteStride})=>{
  assert.equal(byteStride,undefined)
  return src.subarray(end+8+byteOffset,end+8+byteOffset+byteLength)
 })
 const attr=i=>{
  const a=doc.accessors[i],v=vistas[a.bufferView],C={5126:Float32Array,5123:Uint16Array,5121:Uint8Array}[a.componentType]
  assert.equal(a.byteOffset??0,0)
  return new C(v.buffer,v.byteOffset,v.length/C.BYTES_PER_ELEMENT)
 }
 const piezas=doc.meshes[0].primitives
 for(const pieza of piezas){
  const {indices:i,attributes:a,material:m}=pieza
  const idx=attr(i)
  // La cara y las manos se esculpen en tiempo de ejecución. Mantener
  // intacta la topología de piel, corbata, camisa interior y detalles.
  if(m<2||idx.length<900)continue
  const p=attr(a.POSITION),nor=attr(a.NORMAL),uv=a.TEXCOORD_0==null?null:attr(a.TEXCOORD_0)
  const huesos=attr(a.JOINTS_0),w=attr(a.WEIGHTS_0)
  const joints=[...new Set(huesos)].sort((a,b)=>a-b)
  const pesos=[.012,.012,.012,.014,.014,...joints.map(()=>.045)]
  assert.ok(pesos.length<=32)
  const at=new Float32Array(p.length/3*pesos.length)
  for(let j=0;j<p.length/3;j++){
   const k=j*pesos.length
   at.set(nor.subarray(j*3,j*3+3),k);if(uv)at.set(uv.subarray(j*2,j*2+2),k+3)
   for(let l=4*j;l<4*j+4;l++)at[k+5+joints.indexOf(huesos[l])]+=w[l]
  }
  const {ids,indices}=reducir(idx,p,at,pesos,m===2?.65:.50,m===2?.0018:.0026)
  if(m===4){
   const cortes=patron[tipo].map(([v,z])=>[ids.findIndex(x=>x>=v),z])
   assert.ok(cortes.every(([v],j)=>j===0?v===0:v>cortes[j-1][0]))
   doc.asset.extras={...doc.asset.extras,patronPrenda:cortes}
  }
  const ia=doc.accessors[i]
  vistas[ia.bufferView]=bytes(indices);ia.count=indices.length
  for(const id of Object.values(a)){
   const ac=doc.accessors[id],old=attr(id),n=old.length/ac.count
   const val=new old.constructor(ids.length*n)
   ids.forEach((v,j)=>val.set(old.subarray(v*n,v*n+n),j*n))
   ac.count=ids.length;vistas[ac.bufferView]=bytes(val)
   if(ac.min||ac.max)for(let k=0;k<n;k++){
    const canal=val.filter((v,j)=>j%n===k)
    ac.min[k]=Math.min(...canal);ac.max[k]=Math.max(...canal)
   }
  }
 }
 let off=0
 doc.bufferViews.forEach((v,i)=>{v.byteOffset=off;v.byteLength=vistas[i].length;off+=alinear(v.byteLength)})
 doc.buffers[0].byteLength=off
 const bin=Buffer.alloc(off)
 vistas.forEach((v,i)=>v.copy(bin,doc.bufferViews[i].byteOffset))
 const json=Buffer.from(JSON.stringify(doc)),head=Buffer.alloc(alinear(json.length),32)
 json.copy(head)
 guardar(nombre,Buffer.concat([Buffer.from('glTF'),u32(2),u32(28+head.length+off),u32(head.length),Buffer.from('JSON'),head,u32(off),Buffer.from('BIN\0'),bin]))
 console.log(nombre,piezas.reduce((n,q)=>n+doc.accessors[q.indices].count/3,0),doc.asset.extras)
}

// Cupé. Generar la silueta original una vez, en vez de agrupar los
// vértices de la carrocería en el hilo principal al caminar junto al auto.
const coches=leer('cars.js').toString()
const dec=Function(vida.slice(vida.indexOf('function decodificar'),vida.indexOf('let iniciado'))+';return decodificar')()
const modelo=Function('T','negro',coches.slice(coches.indexOf('function silueta('),coches.indexOf('function mostrarDeportivo('))+';return silueta')(T,0x101316)
const info=JSON.parse(leer('coupe.json')),data=dec(info,crudo('coupe'))
const g=modelo(info,data),a=g.attributes
assert.ok(g.index.array instanceof Uint16Array)
const partes=[Buffer.from('CPE2'),u32(a.position.count),u32(g.index.count),
 bytes(a.position.array),bytes(a.normal.array),bytes(a.color.array),bytes(g.index.array)]
let offset=0
const compactas=[]
function delta(vector){
 const b=Buffer.alloc(2*vector.length)
 for(let i=0;i<vector.length;i++){
  const d=vector[i]-(i?vector[i-1]:0)
  b[i]=d;b[i+vector.length]=d>>8
 }
 partes.push(b)
}
// En estas tres piezas cada triángulo tiene un gemelo inverso. Verificar
// las tres posiciones y las normales opuestas, incluso en costuras duras.
function unaCara(v,idx){
 const key=(i,k)=>[...v.subarray(i*6,i*6+6)].map((x,j)=>j<3?x:x*k).join(',')
 const signo=(i,j,k,s)=>[key(i,s),key(j,s),key(k,s)].join('|')
 const pendientes=new Map(),out=[]
 for(let h=0;h<idx.length;h+=3){
  const i=idx[h],j=idx[h+1],k=idx[h+2]
  const match=[signo(i,k,j,-1),signo(k,j,i,-1),signo(j,i,k,-1)].find(x=>pendientes.has(x))
  if(match){
   const n=pendientes.get(match)
   if(n===1)pendientes.delete(match)
   else pendientes.set(match,n-1)
  }else{
   const a=signo(i,j,k,1)
   pendientes.set(a,(pendientes.get(a)??0)+1)
   out.push(i,j,k)
  }
 }
 assert.equal(pendientes.size,0)
 return Uint16Array.from(out)
}
for(const [nombre,eje,off,n,len] of info){
 const v=new Int16Array(data,off,n*6),idx=new Uint16Array(data,off+n*12,len)
 let ids=Array.from({length:n},(_,i)=>i),indices=idx
 if(len>900){
  const p=new Float32Array(n*3),nor=new Float32Array(n*3)
  for(let i=0;i<n*3;i++){
   const k=(i/3|0)*6+i%3
   p[i]=v[k]/10000;nor[i]=v[k+3]/32766
  }
  const exterior=['body','glass','lights_red'].includes(nombre)
  const originales=exterior?unaCara(v,idx):idx
  const r=reducir(originales,p,nor,[.008,.008,.008],exterior?.42:.52,exterior?.0016:.0022)
  ids=r.ids;indices=r.indices
 }
 for(let k=0;k<3;k++)delta(ids.map(i=>v[i*6+k]))
 delta(indices)
 for(let k=3;k<6;k++)partes.push(Buffer.from(ids.map(i=>Math.round(v[i*6+k]*127/32766))))
 compactas.push([nombre,eje,offset,ids.length,indices.length])
 offset+=12*ids.length+2*indices.length
}
guardar('coupe',Buffer.concat(partes))
writeFileSync('dist/coupe.json',JSON.stringify(compactas))
console.log('Cupé',compactas.reduce((a,x)=>a+x[4]/3,0),'silueta',g.index.count/3)
