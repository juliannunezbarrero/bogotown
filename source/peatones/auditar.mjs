// node source/peatones/auditar.mjs [x0 z0 x1 z1] [--todo]
// Zonas peatonales del mapa sin gente: plazas (tipo 5) y vías peatonales (tipo 8) de las celdas, y los pisos peatonales
// de los módulos (pisos.mjs). Usa las rutas de verdad de vida.js, con los andenes y `d.paseos` de cada celda y sus choques.
// Una zona está servida si a menos de 12 m de sus puntos pasa una ruta; se lista si le falta a más de la mitad.
import {cargarCelda,soltarCelda,espacio,vida,celdas} from './comun.mjs'
import {pisosModulos,gentePropia} from './pisos.mjs'
import {fileURLToPath} from 'node:url'
const {hypot,min,max,floor,ceil,round,abs}=Math
const args=process.argv.slice(2).filter(a=>!a.startsWith('--')).map(Number),todo=process.argv.includes('--todo')
const zona=args.length===4?args:[-9500,-7000,4000,16500]
export const CERCA=12
const plaza=a=>a===undefined||a==='losa'||a==='patio'
const dentro=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
// Puntos de una zona cada 4 m: a lo largo de una peatonal, en cuadrícula en una plaza.
export function puntos(t,r){
 const P=[]
 if(t===8){for(let i=1;i<r.length;i++){const [x,z]=r[i-1],[X,Z]=r[i],n=max(1,ceil(hypot(X-x,Z-z)/4));for(let k=i===1?0:1;k<=n;k++)P.push([x+(X-x)*k/n,z+(Z-z)*k/n])}return P}
 const xs=r.map(p=>p[0]),zs=r.map(p=>p[1])
 for(let x=min(...xs)+2;x<max(...xs);x+=4)for(let z=min(...zs)+2;z<max(...zs);z+=4)if(dentro(r,x,z))P.push([x,z])
 return P
}
export const largo=r=>r.reduce((s,p,i)=>i?s+hypot(p[0]-r[i-1][0],p[1]-r[i-1][1]):0,0)
export function rutasDe(vecinas,x,z){
 const vistas=new Set()
 for(const u of [-64,64])for(const v of [-64,64])for(const q of vida.aceras(vecinas,{x:x+u,z:z+v}))vistas.add(q)
 return [...vistas]
}
export const aSeg=(x,z,q)=>{const u=q.u-q.x,v=q.v-q.z,t=max(0,min(1,((x-q.x)*u+(z-q.z)*v)/(u*u+v*v)));return hypot(x-q.x-t*u,z-q.z-t*v)}
// `visitar(id,sinGente,rutas,vecinas)` recibe cada celda con sus zonas sin gente, mientras sigue cargada (construir.mjs).
export async function auditar([x0,z0,x1,z1],{visitar,preparar}={}){
 const lista=[],[I0,J0]=[floor((x0+128)/256),floor((z0+243)/256)],[I1,J1]=[floor((x1+128)/256),floor((z1+243)/256)]
 let zonas=0
 for(let i=I0;i<=I1;i++){
  for(let j=J0;j<=J1;j++){
   const d=await cargarCelda(i,j);if(!d)continue
   const id=i+'_'+j,propias=[...d[2].filter(([t,,a])=>t===8||t===5&&plaza(a)).map(([t,r])=>[t,r,'']),...pisosModulos(id)]
    .filter(([t,r])=>t===8?largo(r)>=24:puntos(t,r).length>=20)
   if(!propias.length)continue
   const vecinas=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const e=await cargarCelda(i+a,j+b);if(e)vecinas.push(preparar?.(e)??e)}
   const rutas=rutasDe(vecinas,i*256,j*256-115)
   const antes=lista.length
   for(const [t,r,nombre] of propias){
    const P=puntos(t,r),libre=P.map(p=>!rutas.some(q=>aSeg(...p,q)<CERCA)&&!gentePropia.some(([x,z])=>hypot(x-p[0],z-p[1])<CERCA))
    const n=libre.filter(Boolean).length;zonas++
    if(!todo&&n<=P.length/2)continue
    const c=P[floor(P.length/2)]
    lista.push({id,tipo:t,nombre,x:round(c[0]),z:round(c[1]),sin:round(100*n/P.length),medida:round(t===8?largo(r):P.length*16),calle:espacio.calleCercana(...c)[1],r})
   }
   if(visitar&&lista.length>antes)await visitar(id,lista.slice(antes),rutas,vecinas)
  }
  for(const id of [...celdas.keys()])if(+id.split('_')[0]<i)soltarCelda(id)
 }
 return {zonas,lista}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const {zonas,lista}=await auditar(zona)
 lista.sort((a,b)=>b.medida-a.medida)
 for(const q of lista)console.log([q.id,q.tipo,q.nombre,q.x+','+q.z,q.sin+'%',q.medida+(q.tipo===8?' m':' m2'),q.calle].join('\t'))
 console.log(JSON.stringify({zonas,sinGente:lista.length}))
}
