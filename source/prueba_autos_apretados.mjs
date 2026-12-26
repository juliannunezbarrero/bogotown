// node source/prueba_autos_apretados.mjs
// Las mallas cercanas viajan apretadas (source/autos/apretar.mjs). Al abrirlas sale el archivo original, byte por byte. También cuenta
// el orden de los vértices: el reflejo y la sombra de un carro (simplificar, en moviles.js) se quedan con el primero de cada casilla. Las originales siguen en dist/autos con el formato de siempre, para las partidas ya abiertas.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {abrirMalla,abrirPorPiezas} from '../dist/autosReales.js'
import {apretar,estaApretada} from './autos/apretar.mjs'
const suelto=b=>b.buffer.slice(b.byteOffset,b.byteOffset+b.length)
const abrir=(b,t)=>Buffer.from(abrirMalla(suelto(b),t))
// Lo que dibuja la GPU: los datos de cada esquina de cada triángulo.
const leido=(b,tablas)=>Buffer.concat(Object.values(tablas).flatMap(([d,nv,ni])=>Array.from({length:ni},(_,i)=>{const k=b.readUInt16LE(d+16*nv+2*i);return b.subarray(d+16*k,d+16*k+16)})))
// Malla de mentira con lo difícil: extremos de 16 bits, triángulos sin área, posiciones repetidas y vértices en desorden.
{
 let s=7;const azar=n=>(s=Math.imul(s,1664525)+1013904223>>>0)%n
 const tablas={},partes=[];let desde=0
 for(const [pieza,nv,ni] of [['a',400,3000],['b',3,3],['c',1500,6000]]){
  const b=Buffer.alloc(Math.ceil((nv*16+ni*2)/4)*4)
  for(let i=0;i<nv;i++){for(let q=0;q<3;q++)b.writeInt16LE([-32768,32767,azar(65536)-32768,azar(40)][azar(4)],i*16+2*q);for(let q=6;q<16;q++)b[i*16+q]=azar(256);if(i&&azar(3)===0)b.copy(b,i*16,azar(i)*16,0);if(i>5&&azar(3)===0){const k=azar(i);b.copy(b,i*16,k*16,k*16+6)}}
  for(let i=0;i<ni;i++)b.writeUInt16LE(i<nv?nv-1-i:azar(nv),nv*16+2*i)
  tablas[pieza]=[desde,nv,ni];partes.push(b);desde+=b.length
 }
 const crudo=Buffer.concat(partes),n=apretar(crudo,tablas)
 assert.ok(estaApretada(n));const abierto=abrir(n,tablas);assert.ok(leido(abierto,tablas).equals(leido(crudo,tablas)))
 // Por piezas: cada llamada deja lista una, y nada más.
 const {datos,pieza}=abrirPorPiezas(suelto(n),tablas),[d,nv,ni]=tablas.b;pieza();assert.ok(Buffer.from(datos,d,nv*16+ni*2).every(x=>!x));pieza();assert.ok(Buffer.from(datos,d,nv*16+ni*2).equals(abierto.subarray(d,d+nv*16+ni*2)))
 assert.ok(abrir(crudo,tablas).equals(crudo),'una malla sin firma pasa igual')
 assert.throws(()=>abrir(n.subarray(0,n.length-1),tablas),/incompleta/)
}
// Las publicadas: completas y con lo mismo que su original, que se queda donde la buscan los lectores viejos y sin la firma nueva.
const raiz=new URL('../dist/autos/',import.meta.url),indice=JSON.parse(readFileSync(new URL('indice.json',raiz)))
let abiertas=0
for(const [k,m] of Object.entries(indice)){
 const b=gunzipSync(readFileSync(new URL('cerca/'+k+'.bin',raiz))),original=gunzipSync(readFileSync(new URL(k+'.bin',raiz)));assert.ok(estaApretada(b),k)
 assert.ok(!estaApretada(original),k+': un lector viejo no abre esto');assert.equal(original.length,Math.max(...Object.values(m.cerca).map(([d,nv,ni])=>Math.ceil((d+nv*16+ni*2)/4)*4)),k)
 const a=abrir(b,m.cerca);assert.ok(a.equals(original),k+' no abre igual a su original: node source/comprimir.mjs dist/autos')
 for(const [d,nv,ni] of Object.values(m.cerca))for(let i=0;i<ni;i++)assert.ok(a.readUInt16LE(d+16*nv+2*i)<nv)
 assert.ok(apretar(a,m.cerca).equals(b),k);abiertas++
}
console.log(abiertas,'mallas de autos abren idénticas')
