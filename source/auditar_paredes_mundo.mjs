// La ciudad de espacio.js (lo que choca) junto a la de ciudad.js (lo que se dibuja), sin navegador ni GPU.
// Lo usan auditar_paredes.mjs y prueba_paredes.mjs. De cada cuadra se guardan sólo los cortes horizontales
// de lo dibujado a unas pocas alturas sobre el terreno: basta para saber si hay algo a la altura del cuerpo.
import {readFile} from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
import {existsSync,readFileSync} from 'node:fs'
import {registerHooks} from 'node:module'
import {fileURLToPath} from 'node:url'
import {gunzipSync} from 'node:zlib'
const dist=new URL('../dist/',import.meta.url)
// Con PAREDES_REV=<confirmación> el código sale de git: sirve para comparar con lo de antes sin otra copia. Los datos son los de aquí.
const REV=process.env.PAREDES_REV
const leer=n=>REV?execFileSync('git',['show',REV+':dist/'+n],{cwd:fileURLToPath(dist),maxBuffer:1<<28,encoding:'utf8'}):readFileSync(new URL(n,dist),'utf8')
const parte=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);if(i<0||j<i)throw Error('Cambió '+a);return s.slice(i,j)}
const cambiar=(s,a,b)=>{if(!s.includes(a))throw Error('Cambió '+a);return s.replace(a,()=>b)}
export const CORTES=[.3,.6,1,1.6]
const cambios={
 'render.js':()=>{const r=leer('render.js');return `
import * as T from './three.module.min.js'
import {reflejar} from './metal.js'
import {brillo,darBrillo,corregirAlbedo,hojaClara,destelloGLSL} from './brillo.js'
export {T}
export const scene=new T.Scene(),mobile=false,renderer={shadowMap:{},capabilities:{getMaxAnisotropy:()=>1}},camera=null,hour=.5
const tex=new Proxy({},{get:()=>new T.Texture({width:256,height:256})})
${parte(r,'export const $','export const mobile')}
${parte(r,'export const mats','export async function setup')}
mats.env=new T.CubeTexture();mats.sonda={value:mats.env}
${parte(r,'mats.warm=new',"addMat('road'")}
addMat('road')
${parte(r,'export class Batch','export function lighting')}
// Las caras de la cuadra se cortan al vuelo, sin armar mallas; los moldes que un módulo repite sí se arman.
const {face,terminar}=Batch.prototype,deCuadra=b=>b.g?.name?.startsWith('Sector')
Batch.prototype.face=function(m,p,...r){deCuadra(this)?globalThis.recibirCara?.(m,p):face.call(this,m,p,...r)}
Batch.prototype.terminar=function*(){if(!deCuadra(this))return yield* terminar.call(this);this.chunks={};return this.g}`},
 'ciudad.js':()=>{
  let c=leer('ciudad.js')
  // Del suelo, los árboles y los jardines no sale ningún muro, y son casi todo el tiempo de armado.
  c=cambiar(c,' yield* fasesSuelo(b,t.i,t.j,suelo,n,obra94)','')
  c=cambiar(c," if(n===2)yield* jardines(b,suelo,t.i,t.j)",'')
  c=cambiar(c,' const ramas=arborizacion(b,suelo,n,true,t.id)',' const ramas=null')
  // De qué predio es cada cara de un edificio hecho con fotos: lo usa huellas_foto.mjs.
  c=cambiar(c,'{yield* catalogo.dibujarFoto(local,fotos,predio[0],n,prepararProgramas?.aviso,b);yield;continue}','{globalThis.predioFoto=predio[0];yield* catalogo.dibujarFoto(local,fotos,predio[0],n,prepararProgramas?.aviso,b);globalThis.predioFoto=null;yield;continue}')
  return c+'\nexport {abrir,construir}\n'
 },
 // Las matas son láminas cruzadas de la misma carpintería que las rejas: marcarlas para no contarlas como muro.
 'casasMedia.js':()=>cambiar(leer('casasMedia.js'),"b.face('carpinteria'+f,[[X-p*r","b.face('mata',[[X-p*r"),
 'quintaCamacho.js':()=>cambiar(leer('quintaCamacho.js'),"cara('carpinteria'+f,[[X-p*r","cara('mata',[[X-p*r"),
 'espacio.js':()=>leer('espacio.js')+'\nexport {celdas,bloqueoFijo,toca}\n',
 // Para rehacer las huellas de los edificios de fotos hay que medir contra el lote del catastro, no contra ellas.
 ...process.env.PAREDES_SIN_HUELLAS&&{'huellasFoto.js':()=>'export const celdasHuellas=new Set(),huellasFoto=()=>{},traerHuellas=()=>{}'},
 'cars.js':()=>'export const cars=[],traffic=[],ubicarAuto=()=>{},enlazarNivel=()=>{}',
 'barrio.js':()=>'export const walls=[],obstacles=[],parked=[],nearRoad=()=>[100,""],streetX=()=>0'
}
registerHooks({load(url,ctx,sigue){
 const n=url.startsWith(dist.href)&&url.slice(dist.href.length).split('?')[0]
 if(cambios[n])return {format:'module',source:cambios[n](),shortCircuit:true}
 return REV&&n&&n.endsWith('.js')?{format:'module',source:leer(n),shortCircuit:true}:sigue(url,ctx)
}})
const lienzo=()=>{const canvas={width:0,height:0},degradado={addColorStop(){}},ctx=new Proxy({canvas,measureText:t=>({width:14*String(t).length}),getTransform:()=>({e:0,f:0}),
 createLinearGradient:()=>degradado,createRadialGradient:()=>degradado,createImageData:(w,h)=>({width:w,height:h,data:new Uint8ClampedArray(w*h*4)}),getImageData:(_x,_y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})},
 {get:(o,k)=>o[k]||(()=>{}),set:()=>true});canvas.getContext=()=>ctx;return canvas}
globalThis.document??={createElement:lienzo}
globalThis.Path2D??=class{}
globalThis.createImageBitmap??=async()=>({width:256,height:256,close(){}})
globalThis.requestAnimationFrame??=setImmediate
globalThis.fetch=async r=>{const u=new URL(String(r).split('?')[0],dist);return existsSync(fileURLToPath(u))?new Response(await readFile(u)):new Response('',{status:404})}
const m=n=>import(new URL(n+'.js',dist))
export const espacio=await m('espacio'),relieve=await m('relieve'),{T,scene,mats}=await m('render'),sedes=await m('sedes')
const {abrir,construir}=await m('ciudad'),{sectorUrbano}=await m('urbana'),{sectoresNorte}=await m('extensionNorte'),{calles}=await m('calles'),fotos=await m('edificiosFoto')
await relieve.cargarRelieve()
const {abs,floor,hypot,max,min}=Math,{altura}=relieve
export const carpeta=(i,j)=>sectorUrbano(i,j)?'urbana/':sectoresNorte.has(i+'_'+j)?'norte/':''
export const existe=(i,j)=>existsSync(fileURLToPath(new URL('ciudad/'+carpeta(i,j)+i+'_'+j+'.bin',dist)))
export const fallas=new Map()
// Corte de un triángulo con el plano y=h, como tramo en planta.
function cortar(h,a,b,c,m,sale){
 let n=0,x0,z0,x1,z1
 for(const [p,q] of [[a,b],[b,c],[c,a]]){
  if((p[1]>h)===(q[1]>h))continue
  const t=(h-p[1])/(q[1]-p[1]),x=p[0]+t*(q[0]-p[0]),z=p[2]+t*(q[2]-p[2])
  if(n++){x1=x;z1=z}else{x0=x;z0=z}
 }
 if(n===2)sale(x0,z0,x1,z1,m)
}
// Quién dibujó una cara (sólo con globalThis.conPila): archivo y línea de las tres llamadas propias.
const deDonde=()=>Error().stack.split('\n').map(l=>/dist\/(\w+)\.js:(\d+)/.exec(l)).filter(m=>m&&!/^(render|ciudad)$/.test(m[1])).slice(0,3).map(m=>m[1]+':'+m[2]).join(' < ')
// Arma una cuadra de cerca, como ciudad.js, y devuelve {d, muros:[[x0,z0,x1,z1,material,corte]], planos:[[puntos,material]]}.
export async function armar(i,j){
 const id=i+'_'+j,ruta=new URL('ciudad/'+carpeta(i,j)+id+'.bin',dist)
 await Promise.all([sedes.prepararSede(id),calles.preparar(id),relieve.cargarPagina(i*256,j*256-115),fotos.prepararFotos(id)])
 const d=abrir(JSON.parse(gunzipSync(await readFile(ruta))),id),g=new T.Group(),muros=[],planos=[],deFoto=new Map()
 globalThis.recibirCara=(mat,p)=>{
  const pila=globalThis.conPila&&deDonde()
  let y0=Infinity,y1=-Infinity
  for(const q of p){if(q[1]<y0)y0=q[1];if(q[1]>y1)y1=q[1]}
  if(y1-y0<.03){if(y1>.3&&y1<6)planos.push([p.map(q=>[q[0],q[1],q[2]]),mat,pila]);return}
  for(let k=0;k<4;k++){const h=CORTES[k];if(y1<=h||y0>=h)continue
   const pf=globalThis.predioFoto;let lf=null;if(pf){lf=deFoto.get(pf);if(!lf)deFoto.set(pf,lf=[])}
   const sale=(a,b,c,e)=>{muros.push(pila?[a,b,c,e,mat,k,pila]:[a,b,c,e,mat,k]);lf?.push([a,b,c,e])}
   cortar(h,p[0],p[1],p[2],mat,sale);if(p.length>3)cortar(h,p[0],p[2],p[3],mat,sale)}
 }
 try{for(const _ of construir({id,i,j,n:2},d,2,null,g,null,null,calles.modelo(id),fotos.celdasFoto.has(id)?fotos:null));}
 catch(e){fallas.set(id,String(e.stack).split('\n').slice(0,3).join(' | '))}
 // Las mallas que un módulo cuelga del grupo ya traen la cota del terreno.
 g.updateMatrixWorld(true)
 const M=new T.Matrix4(),v=new T.Vector3()
 g.traverse(o=>{
  const P=o.isMesh&&o.geometry?.attributes?.position;if(!P)return
  const ix=o.geometry.index,total=ix?ix.count:P.count
  for(let k=0;k<(o.isInstancedMesh?o.count:1);k++){
   if(o.isInstancedMesh){o.getMatrixAt(k,M);M.premultiply(o.matrixWorld)}else M.copy(o.matrixWorld)
   const Q=[];for(let a=0;a<P.count;a++){v.fromBufferAttribute(P,a).applyMatrix4(M);Q.push([v.x,v.y-altura(v.x,v.z),v.z])}
   for(let a=0;a<total;a+=3)globalThis.recibirCara(o.material?.name||'malla',[0,1,2].map(e=>Q[ix?ix.getX(a+e):a+e]))
  }
 })
 globalThis.recibirCara=null
 return {id,i,j,d,muros,planos,deFoto}
}

// Trama de 0,5 m con lo dibujado: un bit por corte. Va por posición y no por dueño, porque un muro puede salirse de su cuadra.
export const PASO=.5
const N=512,tramas=new Map(),llave=(i,j)=>i*4096+j
export function apuntar(x,z,bit){
 const i=floor((x+128)/256),j=floor((z+243)/256),k=llave(i,j)
 let t=tramas.get(k);if(!t)tramas.set(k,t=new Uint8Array(N*N))
 t[floor((x+128-i*256)/PASO)*N+floor((z+243-j*256)/PASO)]|=bit
}
export function dibujado(x,z){
 const i=floor((x+128)/256),j=floor((z+243)/256),t=tramas.get(llave(i,j))
 return t?t[floor((x+128-i*256)/PASO)*N+floor((z+243-j*256)/PASO)]:0
}
export function algoCerca(x,z,r){
 const n=Math.ceil(r/PASO);let b=0
 for(let a=-n;a<=n;a++)for(let c=-n;c<=n;c++)if(hypot(a,c)*PASO<=r+.05)b|=dibujado(x+a*PASO,z+c*PASO)
 return b
}
export function tramar(muros){
 for(const [a,b,c,e,,k] of muros){const n=max(1,Math.ceil(hypot(c-a,e-b)/.3));for(let t=0;t<=n;t++)apuntar(a+(c-a)*t/n,b+(e-b)*t/n,1<<k)}
}
export function olvidar(i){for(const k of tramas.keys())if(Math.round(k/4096)<i-1)tramas.delete(k)}
export const lugar=(x,z)=>{const d=espacio.calleCercana(x,z)[0];return d<0?'calzada':d<5?'andén':'adentro'}
