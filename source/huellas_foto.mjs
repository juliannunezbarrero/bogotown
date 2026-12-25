// Huella que choca de los edificios hechos con fotos.
//
//   node source/huellas_foto.mjs     (unos cuatro minutos: primero audita la ciudad sin las huellas de ahora)
//
// El modelo de fotos no siempre llena el lote del catastro, que es lo que chocaba: donde se quedaba corto había una pared
// invisible y donde se salía se atravesaba. Aquí se corta cada modelo a la altura del cuerpo, se llena por dentro y se
// guarda su contorno en dist/ciudad/huellas, sólo para los predios donde la diferencia se alcanza a pie.
import {createHash} from 'node:crypto'
import {mkdirSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {dentro,huellaDeCortes} from './huellas_foto_contorno.mjs'
process.env.PAREDES_SIN_HUELLAS='1'
let lista=process.argv[2]
if(!lista){lista=join(tmpdir(),'paredes-'+process.pid+'.json');execFileSync(process.execPath,[fileURLToPath(new URL('./auditar_paredes.mjs',import.meta.url)),lista],{stdio:'inherit'})}
const {armar,espacio,sedes:{conjuntoDe}}=await import('./auditar_paredes_mundo.mjs')
const casas=new Set([await import('../dist/casasPopulares.js'),await import('../dist/quintaCamacho.js')])
const aUnMetro=(r,x,z)=>dentro(r,x,z)||r.some(([a,b],i)=>{const [c,e]=r[(i+1)%r.length],u=c-a,v=e-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return Math.hypot(x-a-t*u,z-b-t*v)<1})
const {a,b,c}=JSON.parse(readFileSync(lista)),{floor,round}=Math
const celdas=new Map(),pedir=(c,f)=>{if(!celdas.has(c))celdas.set(c,[]);celdas.get(c).push(f)}
// Lo que queda a más de 15 m de una calzada es fondo de manzana: no paga su peso en el archivo.
for(const q of a)if(q.predio&&q.via<15)pedir(q.id,q)
for(const q of b)if(q.via<15&&/Foto|solid|glass|steel/.test(q.mat))pedir(q.id,q)
for(const q of c)pedir(q.id,{...q,grada:true})
if(!process.argv[2])rmSync(lista)
const salida={},cuenta={iguales:0,huella:0,unida:0,abierta:0,deModulo:0}
for(const [id,hallazgos] of [...celdas].sort()){
 const q=await armar(...id.split('_').map(Number))
 espacio.registrar(id,q.d)
 for(const p of q.d[1]){
  let cortes=q.deFoto.get(p[0]);const foto=!!cortes
  const xs=p[3].map(e=>e[0]),zs=p[3].map(e=>e[1]),m=foto?8:3,x0=Math.min(...xs)-m,x1=Math.max(...xs)+m,z0=Math.min(...zs)-m,z1=Math.max(...zs)+m
  const cerca=hallazgos.filter(h=>h.predio?h.predio===p[0]:h.x>x0&&h.x<x1&&h.z>z0&&h.z<z1)
  if(!cerca.length)continue
  if(!foto){
   // Un sitio hecho a mano sobre el lote: sus cortes son los que caen en él y en ningún otro. Si no lo hizo un módulo
   // (o el módulo ya da su huella), el lote se queda como está.
   if(!cerca.some(h=>h.predio&&h.largo>=4)||!(conjuntoDe(id)??[]).some(g=>g.mod.sustituye?.(p[0],id,2)&&!casas.has(g.mod)))continue
   const otros=q.d[1].filter(o=>o!==p&&o[3].some(([x,z])=>x>x0&&x<x1&&z>z0&&z<z1)).map(o=>o[3])
   cortes=q.muros.filter(([a,b,c,e])=>{const x=(a+c)/2,z=(b+e)/2;return x>x0&&x<x1&&z>z0&&z<z1&&aUnMetro(p[3],x,z)&&!otros.some(r=>dentro(r,x,z))})
  }
  // Al pie de una grada basta poca diferencia para quedar metido en ella.
  const h=huellaDeCortes(p[3],cortes,cerca.some(h=>h.grada)?.4:1.5,!foto,(x,z)=>espacio.calleCercana(x,z)[0]<2.2)
  if(!h){cuenta.iguales++;continue}
  if(h.modo==='nada'){console.log('Nada dibujado en',id,p[0],p[3][0].join(','));continue}
  cuenta[h.modo]++;if(!foto)cuenta.deModulo++
  // Decímetros: el primer punto en el mundo y los demás respecto al anterior.
  ;(salida[id]??={})[p[0]]=h.contornos.map(r=>{let X=0,Z=0;return r.flatMap(([x,z])=>{const a=round(x*10),c=round(z*10),o=[a-X,c-Z];X=a;Z=c;return o})})
 }
}
// Un archivo por bloque de 8 x 8 cuadras: con uno solo, entrar al juego bajaba las de toda la ciudad.
const carpeta=new URL('../dist/ciudad/huellas/',import.meta.url),bloques={}
rmSync(carpeta,{recursive:true,force:true});mkdirSync(carpeta,{recursive:true})
for(const id in salida){const b=id.split('_').map(v=>floor(v/8)).join('_');(bloques[b]??={})[id]=salida[id]}
const sellos={}
for(const b in bloques){const t=JSON.stringify(bloques[b]);sellos[b]=createHash('sha1').update(t).digest('hex').slice(0,8);writeFileSync(new URL(b+'.json',carpeta),t)}
writeFileSync(new URL('../dist/huellasFoto.js',import.meta.url),`// Lo escribe source/huellas_foto.mjs: contorno que choca de los edificios hechos con fotos cuyo modelo no coincide con
// el lote del catastro. Por cuadra y predio, en decímetros y por diferencias; un archivo por bloque de 8 x 8 cuadras.
const sellos=${JSON.stringify(sellos)}
export const celdasHuellas=new Set('${Object.keys(salida).join(' ')}'.split(' '))
const cuadras={},pedidos=new Map()
export function traerHuellas(id){
 const b=id.split('_').map(v=>Math.floor(v/8)).join('_')
 if(!pedidos.has(b))pedidos.set(b,fetch('ciudad/huellas/'+b+'.json?v='+sellos[b]).then(r=>{if(!r.ok)throw Error('Huellas '+b);return r.json()}).then(d=>{Object.assign(cuadras,d)})
  // Sin el archivo choca el lote del catastro, como siempre: no vale la pena detener la cuadra.
  .catch(e=>{pedidos.delete(b);console.warn('Sin huellas de fotos',e)}))
 return pedidos.get(b)
}
// Los contornos que reemplazan el lote de un predio (murosSector, en sedes.js).
export function huellasFoto(predio,id){
 return cuadras[id]?.[predio]?.map(v=>{const c=[];let x=0,z=0;for(let i=0;i<v.length;i+=2)c.push([(x+=v[i])/10,(z+=v[i+1])/10]);return c})
}
`)
console.log(cuenta,Object.keys(salida).length,'cuadras')
process.exit()
