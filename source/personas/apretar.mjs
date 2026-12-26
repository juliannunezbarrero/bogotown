// Aprieta una persona (GLB) antes del gzip, sin perder nada. La abre abrirPersona, en dist/modelosPersonas.js: queda el mismo archivo,
// byte por byte. convertir.py redondea posiciones, normales y láminas a pocos decimales: se guardan como enteros, y cada uno como la
// diferencia con el de otro vértice de su triángulo. Lo que no se deje escribir así va tal cual.
import {gunzipSync} from 'node:zlib'
import {abrirPersona,firmaPersona,recorrer} from '../../dist/modelosPersonas.js'
export const estaApretada=b=>b.length>=12&&b.readUInt32LE(0)===firmaPersona
const TAM={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},doble=d=>d<0?-2*d-1:2*d
// El GLB de un archivo de dist/calle, venga como venga.
export function abrir(b){
 const d=b[0]===31&&b[1]===139?gunzipSync(b):b
 return Buffer.from(abrirPersona(d.buffer.slice(d.byteOffset,d.byteOffset+d.length)))
}
export function apretar(b){
 if(b.toString('latin1',0,4)!=='glTF')return b
 const nj=b.readUInt32LE(12),J=JSON.parse(b.toString('utf8',20,20+nj)),base=28+nj,mallas=[],flujos=[],tapado=[]
 const lugar=(i,tipo)=>{const a=J.accessors[i],v=J.bufferViews[a.bufferView];return a.componentType===tipo&&!v.byteStride&&!a.sparse?{de:base+(v.byteOffset??0)+(a.byteOffset??0),n:a.count,k:TAM[a.type]}:null}
 for(const {primitives} of J.meshes)for(const p of primitives){
  const I=lugar(p.indices,5123),nv=J.accessors[p.attributes.POSITION].count;if(!I||I.n%3||(p.mode??4)!==4||nv>65535)continue
  const ind=Uint16Array.from({length:I.n},(_,i)=>b.readUInt16LE(I.de+2*i)),bajo=Buffer.alloc(I.n),alto=Buffer.alloc(I.n)
  for(let i=0;i<I.n;i++){const z=doble((ind[i]-(i?ind[i-1]:0))<<16>>16);bajo[i]=z;alto[i]=z>>8}
  const {orden,de}=recorrer(ind,nv),campos=[];flujos.push(bajo,alto);tapado.push([I.de,2*I.n])
  for(const nombre of ['POSITION','NORMAL','TEXCOORD_0']){
   const A=p.attributes[nombre]===undefined?null:lugar(p.attributes[nombre],5126);if(!A)continue
   const f=Float32Array.from({length:A.n*A.k},(_,i)=>b.readFloatLE(A.de+4*i))
   for(const paso of [1e3,1e4,1e5]){
    const q=Array.from(f,x=>Math.round(x*paso)),menosCero=[]
    if(!q.every((x,i)=>{const y=Math.fround(x/paso);if(Object.is(f[i],-0)){menosCero.push(i);return true}return y===f[i]}))continue
    const planos=[0,1,2].map(()=>Buffer.alloc(A.n*A.k));let cabe=true
    for(let e=0,m=0;e<A.k;e++)for(let i=0;i<A.n;i++,m++){const z=doble(q[orden[i]*A.k+e]-(i?q[de[i]*A.k+e]:0));if(z>0xffffff)cabe=false;planos[0][m]=z;planos[1][m]=z>>8;planos[2][m]=z>>16}
    if(!cabe)break
    flujos.push(...planos);tapado.push([A.de,4*A.n*A.k]);campos.push([A.de,A.k,paso,menosCero.map((x,i)=>x-(menosCero[i-1]??0))]);break
   }
  }
  mallas.push([I.de,I.n,nv,campos])
 }
 if(!mallas.length)return b
 tapado.sort((x,y)=>x[0]-y[0]);const crudos=[];let i=0
 for(const [d,n] of tapado){if(d<i)return b;crudos.push(b.subarray(i,d));i=d+n}
 crudos.push(b.subarray(i))
 const h=Buffer.from(JSON.stringify(mallas)),c=Buffer.alloc(12);c.writeUInt32LE(firmaPersona,0);c.writeUInt32LE(b.length,4);c.writeUInt32LE(h.length,8)
 return Buffer.concat([c,h,...crudos,...flujos])
}
