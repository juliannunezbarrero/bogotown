// node source/medir_indice_rayos.mjs a05bafb
// Compara el resultado del Worker con el mismo generador de BVH. La
// medición aísla la selección y excluye rasterización, red y mensajería.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {construirBVH} from '../dist/bvh.js'
import {iniciarIndice} from '../dist/indiceRayos.js'

const ref=process.argv[2]
assert.ok(ref,'Indica una revisión para comparar, por ejemplo a05bafb')
const raiz=new URL('../',import.meta.url)
const fuente=execFileSync('git',['show',`${ref}:dist/indiceRayos.js`],{cwd:raiz,encoding:'utf8'})
const antes=new Function(fuente.replace('export function','return function'))()
const fns=[antes,iniciarIndice],modos=['dispersos','empatados']
function crear(iniciar,constructor){
 let salida
 const puerto={postMessage:m=>{salida=m}}
 iniciar(puerto,constructor)
 return data=>{salida=null;puerto.onmessage({data});return salida}
}
function bloques(modo){
 const n=12000,cantidad=13,resultado=[]
 for(let id=0;id<cantidad;id++){
  const datos=new Float32Array(n*33),indices=new Uint32Array(n*3)
  for(let i=0;i<n;i++){
   const k=i+id*n,mezcla=modo==='dispersos'?k:0
   const x=(mezcla*1831%16001)*.009-72,z=(mezcla*6689%16001)*.009-72,y=mezcla%42
   const alto=1+mezcla%11*.3,ancho=.32+mezcla%8*.4,m=k*2089%577/700
   datos.set([x,y,z,m,m,0,0,0,7,0,0,x,y+alto,z,m,m,0,0,0,7,0,0,x,y+alto,z+ancho,m,m,0,0,0,7,0,0],i*33)
   indices[i*3]=i*3;indices[i*3+1]=i*3+1;indices[i*3+2]=i*3+2
  }
  resultado.push({tipo:'alta',id,datos,indices})
 }
 return resultado
}
for(const modo of modos){
 const datos=bloques(modo),medir=fns.map(fn=>crear(fn,f=>f)),verificar=fns.map(fn=>crear(fn,construirBVH))
 for(const op of [...medir,...verificar])for(const data of datos)op(data)
 let bytesEquivalentes=0
 for(const [x,z,radio,maximo] of [[0,0,134,45000],[0,0,175,75000],[-29,-41,73,8622],[-70,-70,12,4],[200,200,20,8],[0,0,12,0]]){
  const orden={tipo:'construir',x,z,radio,maximo,version:1}
  const [a,b]=verificar.map(op=>op(orden))
  assert.equal(a.total,b.total)
  assert.ok(Buffer.from(a.bvh.buffer).equals(Buffer.from(b.bvh.buffer)))
  bytesEquivalentes+=a.bvh.byteLength
 }
 const duraciones=[[],[]]
 for(let i=0;i<16;i++)for(const j of i%2?[1,0]:[0,1]){
  const inicio=process.threadCpuUsage()
  for(let paso=0;paso<12;paso++){
   const salida=medir[j]({tipo:'construir',x:paso*2.7,z:-paso*1.8,radio:175,maximo:paso%2?45000:75000,version:paso})
   assert.ok(salida.total>=45000)
  }
  const {user,system}=process.threadCpuUsage(inicio)
  if(i>=5)duraciones[j].push((user+system)/12000)
 }
 const mediana=a=>a.sort((a,b)=>a-b)[Math.floor(a.length/2)]
 console.log({modo,triangulos:156000,bytesEquivalentes,medianaMsSeleccion:duraciones.map(mediana)})
}

// Seguir la misma reserva al ampliar el radio, salir del área y regresar.
// Contar sólo Float32Array del selector, sin el árbol ni el resultado.
const fuentes=[fuente,await readFile(new URL('dist/indiceRayos.js',raiz),'utf8')]
const colocados=bloques('dispersos')
for(const [i,{datos}] of colocados.entries())for(let j=0;j<datos.length;j+=11){
 datos[j]+=Math.floor(i/4)*180
 datos[j+2]+=(i%4)*150
}
const ordenes=[]
for(let i=0;i<128;i++){
 if(i===42)ordenes.push({tipo:'baja',id:2})
 if(i===72)ordenes.push(colocados[2])
 const x=180+(i%43-21)*8.75,z=i%8===0?880:168+Math.sin(i/17)*82
 ordenes.push({tipo:'construir',x,z,radio:i%3===1?160:115,maximo:i%2===0?25000:45000,version:i})
}
const pesosReservados=[],huellas=[]
for(const src of fuentes){
 let bytes=0
 class Contable extends Float32Array{
  constructor(n){super(n);bytes+=this.byteLength}
 }
 const iniciar=new Function('Float32Array',src.replace('export function','return function'))(Contable)
 const op=crear(iniciar,f=>f)
 for(const data of colocados)op(data)
 let memoria=0
 const resultados=[]
 for(const data of ordenes){
  bytes=0
  const r=op(data)
  if(r){
   memoria+=bytes-r.bvh.byteLength
   resultados.push(createHash('sha256').update(r.bvh).digest('hex'))
  }
 }
 huellas.push(resultados);pesosReservados.push(memoria)
}
assert.deepEqual(huellas[0],huellas[1])
assert.ok(pesosReservados[1]<pesosReservados[0])
console.log({consultas:huellas[0].length,bytesReservadosPesos:pesosReservados})
