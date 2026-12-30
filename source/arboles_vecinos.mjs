// Árboles que caen bajo el techo de un edificio de una celda vecina. Al cargar una cuadra sólo se conocen sus propios
// edificios, así que la lista se saca aquí de una vez. Correr después de cambiar árboles o edificios de las celdas.
//   node source/arboles_vecinos.mjs      escribe dist/arbolesVecinos.js
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {gunzipSync} from 'node:zlib'
const DIST=new URL('../dist/',import.meta.url)
export function celdas(){
 const C=new Map()
 for(const d of ['ciudad/','ciudad/norte/','ciudad/urbana/'])for(const n of readdirSync(new URL(d,DIST))){
  const m=/^(-?\d+_-?\d+)\.bin$/.exec(n);if(!m)continue
  const q=JSON.parse(gunzipSync(readFileSync(new URL(d+n,DIST))))
  if(Array.isArray(q?.[1])&&Array.isArray(q[3]))C.set(m[1],{edificios:q[1].map(e=>e[3]).filter(Array.isArray),arboles:q[3]})
 }
 return C
}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
export function buscar(C){
 const lista={}
 for(const [id,q] of C){
  const [i,j]=id.split('_').map(Number),x0=(i*256-128)*10-5,x1=x0+2570,z0=(j*256-243)*10-5,z1=z0+2570,techos=[]
  for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)if(u||v)for(const r of C.get((i+u)+'_'+(j+v))?.edificios??[])
   if(r.some(([x,z])=>x>x0&&x<x1&&z>z0&&z<z1))techos.push(r)
  const malos=techos.length?q.arboles.filter(([x,z])=>techos.some(r=>dentro(r,x,z))).map(([x,z])=>[x/10,z/10]):[]
  if(malos.length)lista[id]=malos
 }
 return lista
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const lista=buscar(celdas())
 writeFileSync(new URL('arbolesVecinos.js',DIST),'// Generado por source/arboles_vecinos.mjs: árboles bajo el techo de un edificio de la celda vecina, en metros.\nexport const vecinos='+JSON.stringify(lista)+'\n')
 console.log(Object.values(lista).flat().length+' árboles en '+Object.keys(lista).length+' celdas')
}
