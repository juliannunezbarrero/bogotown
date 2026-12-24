// La ciudad como la ve quien camina, sin navegador: carga las celdas de
// dist/ciudad con las mismas correcciones de ciudad.js y consulta los módulos
// del juego. Lo usan caminos.mjs y prueba_caminosTM.mjs.
import {readFile} from 'node:fs/promises'
import {registerHooks} from 'node:module'
import {gunzipSync} from 'node:zlib'
const dist=new URL('../../dist/',import.meta.url)
// Los tres módulos que piden una pantalla se cambian por lo que usa espacio.js.
const tapas={
 'render.js':`import * as T from '${new URL('three.module.min.js',dist)}'
export {T};export const scene=new T.Scene(),mats={urbano:{},env:null},mobile=false,renderer={shadowMap:{}},addMat=(key,map,props)=>mats[key]=new T.MeshPhongMaterial(props),hour=.5,camera=null,V=null,rnd=()=>.5,semillaArbolado=()=>{},rand=()=>.5,pick=l=>l[0],col=0,tone=0,PI=Math.PI,clamp=(a,b,c)=>Math.max(b,Math.min(c,a));export class Batch{}`,
 'barrio.js':'export const walls=[],obstacles=[],parked=[],nearRoad=()=>[100,""],streetX=()=>0',
 'cars.js':'export const cars=[],traffic=[],ubicarAuto=()=>{},enlazarNivel=()=>{}'
}
registerHooks({resolve(que,ctx,sigue){
 const n=que.split('/').pop()
 if(tapas[n]&&ctx.parentURL?.startsWith(dist.href))return {url:'data:text/javascript,'+encodeURIComponent(tapas[n]),format:'module',shortCircuit:true}
 return sigue(que,ctx)
}})
globalThis.fetch=async r=>new Response(await readFile(new URL(String(r).split('?')[0],dist)))
const degradado={addColorStop(){}},lienzo=new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(4*w*h)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(4*w*h)}),createLinearGradient:()=>degradado,createRadialGradient:()=>degradado,measureText:t=>({width:t.length*15})},{get:(o,k)=>o[k]||(()=>{})})
globalThis.document??={createElement:()=>({getContext:()=>lienzo})}
globalThis.requestAnimationFrame??=setImmediate
const m=n=>import(new URL(n+'.js',dist))
export const espacio=await m('espacio'),relieve=await m('relieve')
const {asignarNiveles,bordillosEnSuperficie,excavado}=await m('desniveles'),{sectorUrbano}=await m('urbana'),{sectoresNorte}=await m('extensionNorte')
const {despejarTM}=await m('despejeTM'),{andenesExteriores,interiorAutonorte,tocaDefensa}=await m('medianaNorte'),{invasionTM}=await m('carrilTM')
const {arbolesSinObras}=await m('obras'),{arbolesFueraDeObra,sustituyePredioMetro}=await m('metro'),{chocaPilar}=await m('apoyos')
const {prepararSede}=await m('sedes'),{hueco94}=await m('hundido'),{bloqueoTM}=await m('pisoTM'),{crucesTM}=await m('accesosTM')
await relieve.cargarRelieve()
const {abs,cos,floor,hypot,max,min,sin}=Math
export const celdas=new Map()
// Vías, predios, zonas, árboles, bordillos, nodos y cebras de una celda, en metros.
export async function cargarCelda(i,j){
 const id=i+'_'+j;if(celdas.has(id))return celdas.get(id)
 let b;try{b=await readFile(new URL('ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':'')+id+'.bin',dist))}catch{celdas.set(id,null);return null}
 const d=JSON.parse(b[0]===31?gunzipSync(b):b),metros=p=>{for(const q of p){q[0]/=10;q[1]/=10}}
 asignarNiveles(d[0],id);d[0]=d[0].filter(v=>v[6]!==3)
 d[4]=bordillosEnSuperficie(d[4],id,d[8])
 for(const v of d[0])metros(v[3])
 for(const p of d[1])metros(p[3])
 for(const z of d[2])metros(z[1])
 metros(d[3]);for(const p of d[4])metros(p)
 d[1]=d[1].filter(p=>!sustituyePredioMetro(p[0]))
 d[3]=arbolesSinObras(id,arbolesFueraDeObra(id,d[3]))
 for(const p of d[7]??[]){p[0]/=10;p[1]/=10;p[2]/=1000;p[3]/=100}
 for(const p of d[5]??[]){p[1]/=10;p[2]/=10}
 despejarTM(id,d)
 if(j>=-61&&j<=6&&abs(i*256-.32*(j*256-115)+705)<300)d[4]=andenesExteriores(d[4])
 // Los predios hechos a mano traen sus propios muros.
 await prepararSede(id)
 espacio.registrar(id,d);await relieve.cargarPagina(i*256,j*256-115)
 celdas.set(id,d);return d
}
export async function cargarZona(x0,z0,x1,z1){
 for(let i=floor((x0+128)/256);i<=floor((x1+128)/256);i++)for(let j=floor((z0+243)/256);j<=floor((z1+243)/256);j++)await cargarCelda(i,j)
}
// Cebras de la ciudad (barras de 2,34 m a lo largo de la vía) y las de las estaciones.
const cebras=new Map(),clave=(x,z)=>floor(x/32)*65536+floor(z/32),vistas=new Set()
function indexarCebras(){
 const poner=(x,z,r,c)=>{for(let i=floor((x-r)/32);i<=floor((x+r)/32);i++)for(let j=floor((z-r)/32);j<=floor((z+r)/32);j++){const k=i*65536+j;if(!cebras.has(k))cebras.set(k,[]);cebras.get(k).push(c)}}
 for(const [id,d] of celdas)if(d&&!vistas.has(id)){vistas.add(id);for(const [x,z,a,w] of d[7]??[])poner(x,z,w+3,[x,z,cos(a),sin(a),1.17,w+.7])}
 if(!vistas.has('TM')){vistas.add('TM');for(const [x,z,X,Z,ancho] of crucesTM){const l=hypot(X-x,Z-z)||1;poner((x+X)/2,(z+Z)/2,l/2+3,[(x+X)/2,(z+Z)/2,-(Z-z)/l,(X-x)/l,ancho/2-.15,l/2+.5])}}
}
export function enCebra(x,z){
 indexarCebras()
 for(const [a,b,u,v,l,w] of cebras.get(clave(x,z))??[]){const X=x-a,Z=z-b;if(abs(X*u+Z*v)<l&&abs(Z*u-X*v)<w)return true}
 return false
}
export const calzada=(x,z,m=0)=>espacio.calleCercana(x,z)[0]<m||invasionTM(x,z,max(0,m))
// Lo que estorba a un cuerpo de .3 m de radio, sin contar carros. `nivel` es la altura de los pies sobre el terreno: quien va
// por un puente vial no choca con las pilas ni las zanjas que tiene debajo.
export const solido=(x,z,r=.3,nivel=.29)=>nivel>1.5?!!espacio.bloqueo(x,z,r,null,false)||chocaPilar(x,z,r,nivel):espacio.bloqueo(x,z,r,null,false)||bloqueoTM(x,z,r)||excavado(x,z,.38,.07)||hueco94(x,z)||tocaDefensa(x,z,r)||chocaPilar(x,z,r,.29)
export {interiorAutonorte,invasionTM}
