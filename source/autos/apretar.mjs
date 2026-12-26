// Aprieta la malla cercana de un auto antes del gzip, sin perder nada. Lo abre abrirMalla, en dist/autosReales.js.
// Los vértices se renumeran por orden de aparición en los triángulos (la malla es la misma) y cada dato se guarda como la diferencia
// con el de otro vértice del mismo triángulo; la normal, con la de la cara. Los triángulos conservan su orden.
//   node source/autos/apretar.mjs --abrir <clave>    escribe por la salida la malla abierta de dist/autos (mirar.py)
import {readFileSync,writeSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'
import {abrirMalla,firmaApretada,normalCara,vecino} from '../../dist/autosReales.js'
export const estaApretada=b=>b.length>=8&&b.readUInt32LE(0)===firmaApretada
// La misma malla con los vértices en orden de aparición: lo que debe salir al abrir.
export function ordenar(b,tablas){
 const s=Buffer.alloc(b.length),usado=new Uint8Array(b.length)
 for(const [desde,nv,ni] of Object.values(tablas)){
  const nuevo=new Int32Array(nv).fill(-1),fin=desde+nv*16
  let hay=0
  for(let i=0;i<ni;i++){
   const k=b.readUInt16LE(fin+2*i)
   if(nuevo[k]<0){b.copy(s,desde+16*hay,desde+16*k,desde+16*k+16);nuevo[k]=hay++}
   s.writeUInt16LE(nuevo[k],fin+2*i)
  }
  if(hay!==nv||ni%3)throw Error('Vértices sin usar o triángulos incompletos')
  usado.fill(1,desde,fin+2*ni)
 }
 for(let i=0;i<b.length;i++)if(!usado[i]&&b[i])throw Error('Hay datos fuera de la tabla')
 return s
}
export function apretar(crudo,tablas){
 const b=ordenar(crudo,tablas),lista=Object.values(tablas),NV=lista.reduce((s,t)=>s+t[1],0),NI=lista.reduce((s,t)=>s+t[2],0)
 const indices=Buffer.alloc(2*NI),repite=Buffer.alloc(2*NV),normales=Buffer.alloc(3*NV),resto=Buffer.alloc(7*NV),puntos=[[],[],[]],cara=[0,0,0]
 const doble=d=>(d<<1^d>>31)
 let vi=0,ii=0
 for(const [desde,nv,ni] of lista){
  const I=new Uint16Array(ni),P=new Int32Array(3*nv),ultimo=new Map()
  for(let i=0;i<ni;i++)I[i]=b.readUInt16LE(desde+16*nv+2*i)
  for(let i=0;i<nv;i++)for(let q=0;q<3;q++)P[3*i+q]=b.readInt16LE(desde+16*i+2*q)
  let hay=0
  for(let t=0;t<ni;t+=3){
   const primero=hay
   for(let e=0;e<3;e++,ii++){const d=hay-I[t+e];indices[ii]=d;indices[NI+ii]=d>>8;if(!d)hay++}
   normalCara(P,3*I[t],3*I[t+1],3*I[t+2],cara)
   for(let x=primero;x<hay;x++){
    const r=vecino(I,t,x),o=desde+16*x,p=desde+16*r,m=vi+x,clave=P.subarray(3*x,3*x+3).join(),antes=ultimo.get(clave)
    const d=antes===undefined?0:x-antes
    repite[m]=d;repite[NV+m]=d>>8;ultimo.set(clave,x)
    if(!d)for(let q=0;q<3;q++)puntos[q].push(doble((P[3*x+q]-(x?P[3*r+q]:0))<<16>>16)&65535)
    for(let q=0;q<3;q++)normales[q*NV+m]=doble((b.readInt8(o+6+q)-cara[q])<<24>>24)
    for(let q=0;q<7;q++)resto[q*NV+m]=b[o+9+q]-(x?b[p+9+q]:0)
   }
  }
  vi+=nv
 }
 const cabeza=Buffer.alloc(8);cabeza.writeUInt32LE(firmaApretada,0);cabeza.writeUInt32LE(b.length,4)
 return Buffer.concat([cabeza,indices,repite,...puntos.flatMap(l=>[Buffer.from(l.map(v=>v&255)),Buffer.from(l.map(v=>v>>8))]),normales,resto])
}
if(process.argv[2]==='--abrir'&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const raiz=new URL('../../dist/autos/',import.meta.url),b=gunzipSync(readFileSync(new URL(process.argv[3]+'.bin',raiz))),tabla=JSON.parse(readFileSync(new URL('indice.json',raiz)))[process.argv[3]].cerca
 const s=Buffer.from(await abrirMalla(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),tabla))
 for(let i=0;i<s.length;)i+=writeSync(1,s,i)
}
