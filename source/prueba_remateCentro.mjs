// node source/prueba_remateCentro.mjs [carpeta dist]
// Cerramientos vistos de los lotes abiertos del Centro Internacional (remate,
// source/cotejo_centro/remate.json) con la colisión real de espacio.js:
// cada tramo de muro detiene al peatón que lo cruza y cada acceso deja pasar
// a pie (radio 0,29 m) y en carro (radio 0,91 m), de la calle al interior.
// Con otra carpeta dist (el estado de partida) informa en lugar de afirmar.
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {mkdtemp,readFile,copyFile,writeFile,rm,readdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {pathToFileURL,fileURLToPath} from 'node:url'

const propia=!process.argv[2]
const base=propia?new URL('../dist/',import.meta.url):pathToFileURL(resolve(process.argv[2])+'/')
const tmp=await mkdtemp(join(tmpdir(),'remate-centro-'))
const cargar=nombre=>import(pathToFileURL(join(tmp,nombre+'.js')))
const remate=JSON.parse(await readFile(new URL('./cotejo_centro/remate.json',import.meta.url),'utf8'))
// Lotes de la prioridad: las 8 tapias altas del cierre y City Parking.
const celdaDe={2220115462:'5_29',2220115459:'5_29',2220115460:'5_29',2220115487:'5_29',2220353115:'6_26',
 2220361243:'6_28',2220361242:'6_28',1140825069:'7_27',1091297184:'7_28',1972941841:'7_28',1442256322:'7_28'}
const stubs={
 'package.json':'{"type":"module"}',
 'render.js':`import * as T from './three.module.min.js'
export {T}
export const scene=new T.Scene(),mats={urbano:{},env:null},mobile=true
export const renderer={shadowMap:{}},addMat=()=>{}
export class Batch{constructor(g){this.g=g}box(){}rod(){}face(){}finish(){}}`,
 'barrio.js':'export const walls=[],obstacles=[],nearRoad=()=>[100,""]',
 'cars.js':'export const cars=[],traffic=[],ubicarAuto=()=>{}',
 'autosReales.js':'export const autoReal=()=>null,medioAuto=()=>null,autoListo=()=>false,placasReales=()=>null,datosAuto=()=>undefined,prepararModeloAuto=async()=>{},teñir=()=>{},tintaInstancia=()=>0,separarTinta=()=>[]'
}
let fallas=0
const comprobar=(ok,msg)=>{if(propia)assert.ok(ok,msg);else if(!ok){fallas++;console.log('  partida:',msg)}}
try{
 const dir=propia?fileURLToPath(new URL('../dist/',import.meta.url)):resolve(process.argv[2])
 for(const n of await readdir(dir))if(n.endsWith('.js')&&!stubs[n])await copyFile(join(dir,n),join(tmp,n))
 for(const [n,s] of Object.entries(stubs))await writeFile(join(tmp,n),s)
 const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}}),measureText:t=>({width:t.length*15})},{get:(o,k)=>o[k]||(()=>{})})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 globalThis.requestAnimationFrame=setImmediate
 globalThis.fetch=async p=>new Response(await readFile(new URL(p,base)))
 const {bloqueo,registrar,retirar}=await cargar('espacio')
 const sedes=await cargar('sedes')
 const datos={}
 for(const celda of new Set(Object.values(celdaDe))){
  const [i,j]=celda.split('_').map(Number)
  const {sectorUrbano}=await cargar('urbana')
  const d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+(sectorUrbano(i,j)?'urbana':'norte')+'/'+celda+'.bin',base))))
  for(const p of d[1])p[3]=p[3].map(([x,z])=>[x/10,z/10])
  datos[celda]=d
  await sedes.prepararSede(celda)
  registrar(celda,[[],d[1],[],[]])
 }
 const anillo=id=>datos[celdaDe[id]][1].find(p=>p[0]===id)[3]
 const dentro=(p,x,z)=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)r=!r}return r}
 // Recorrido perpendicular al lado i en la abscisa u, de 'fuera' m por fuera a 'adentro' m por dentro.
 function recorrido(ring,i,u,fuera=2,adentro=2.5){
  const a=ring[i],c=ring[(i+1)%ring.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]),ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L
  const lado=dentro(ring,a[0]+ux*u-uz*.6,a[1]+uz*u+ux*.6)?1:-1
  const pts=[]
  for(let d=-fuera;d<=adentro+1e-9;d+=.1)pts.push([a[0]+ux*u-uz*d*lado,a[1]+uz*u+ux*d*lado])
  return pts
 }
 // Distancia de un punto a los tramos de muro (cuadriláteros) del propio lote.
 const {huellasCentro}=await cargar('centroIntegral')
 const dSeg=(x,z,[a,b],[c,d])=>{const dx=c-a,dz=d-b,t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));return Math.hypot(a+t*dx-x,b+t*dz-z)}
 const tocaMuro=(id,ring,x,z,r)=>(huellasCentro(id,ring)??[]).some(q=>dentro(q,x,z)||q.some((v,k)=>dSeg(x,z,v,q[(k+1)%q.length])<r))
 let muros=0,accesos=0
 for(const [id,k] of Object.entries(remate.cerramientos)){
  const ring=anillo(+id),n=ring.length
  for(const i of k.lados){
   const a=ring[i],c=ring[(i+1)%n],L=Math.hypot(c[0]-a[0],c[1]-a[1])
   const vanos=k.vanos.filter(v=>v[0]===i)
   // Muro: muestras cada 0,5 m lejos de los vanos (margen del radio peatonal).
   for(let u=.5;u<L-.4;u+=.5){
    if(vanos.some(([,v0,v1])=>u>v0-.5&&u<v1+.5))continue
    const cruza=recorrido(ring,i,u).some(([x,z])=>bloqueo(x,z,.29,null,false))
    comprobar(cruza,'muro atravesable '+id+' lado '+i+' a '+u.toFixed(1)+' m')
    muros++
   }
   for(const [,v0,v1] of vanos){
    const m=(v0+v1)/2
    // A pie: tres líneas dentro del vano; en carro: el eje del vano con radio de auto.
    // Eje del vano con la colisión completa, 2,5 m adentro; sus bordes cruzan
    // el lindero (0,6 m) y se miden contra los muros del
    // propio lote: junto a una medianera vecina en diagonal (1140825069, City
    // Parking) la huella del vecino estrecha el paso, no el cerramiento.
    for(const [u,propio] of [[m,false],[v0+.45,true],[v1-.45,true]]){
     const choca=propio?(x,z)=>+tocaMuro(+id,ring,x,z,.29):(x,z)=>bloqueo(x,z,.29,null,false)
     const perfil=recorrido(ring,i,u,2,propio?.6:2.5).map(([x,z])=>choca(x,z)).join('')
     comprobar(!/[^0]/.test(perfil),'acceso a pie cerrado '+id+' lado '+i+' a '+u.toFixed(1)+' m (de fuera a dentro cada 0,1 m: '+perfil+')')
    }
    // El carro cruza el portón de la calzada a 2 m dentro del lote. En
    // 2220361242 el acceso da al bolsillo abierto a la Cl 28: el carro baja
    // por él y gira al poniente.
    if(+id===2220361242){
     const pts=[]
     for(let z=6927;z<=6933.2;z+=.1)pts.push([1620,z])
     for(let x=1620;x>=1614.5;x-=.1)pts.push([x,6933.2])
     const perfil=pts.map(([x,z])=>bloqueo(x,z,.91,null,false)).join('')
     comprobar(!/[^0]/.test(perfil),'acceso en carro cerrado '+id+' por el bolsillo ('+perfil+')')
    }else if(v1-v0>=2.9){
     const perfil=recorrido(ring,i,m,3,2).map(([x,z])=>bloqueo(x,z,.91,null,false)).join('')
     comprobar(!/[^0]/.test(perfil),'acceso en carro cerrado '+id+' lado '+i+' ('+perfil+')')
    }
    accesos++
   }
  }
 }
 // Reasignados: la casa naranja (2220115459) y la caseta (2220361243) son
 // volúmenes macizos; el lote de pasto de la esquina (2220115460) se recorre.
 const centro=p=>p.reduce(([x,z],[a,c])=>[x+a/p.length,z+c/p.length],[0,0])
 for(const id of [2220115459,2220361243])comprobar(bloqueo(...centro(anillo(id)),.29,null,false)===1,'volumen sin colisión '+id)
 {
  const p=anillo(2220115460);let libres=0,total=0
  for(const [x,z] of p.map((q,i)=>{const c=centro(p);return [c[0]*.6+q[0]*.4,c[1]*.6+q[1]*.4]})){total++;if(!bloqueo(x,z,.29,null,false))libres++}
  comprobar(libres===total,'lote de pasto bloqueado '+libres+'/'+total)
 }
 // Revisión: la rampa de 1442256322 (lado 5, Cl 28) es el acceso; sus
 // costados (lados 0 y 4) son muros. Del andén a 12 m dentro, a pie y en carro.
 if(propia){
  const r=anillo(1442256322),a=r[5],c=r[0],m=[(a[0]+c[0])/2,(a[1]+c[1])/2]
  const fondo=[(r[4][0]+r[1][0])/2,(r[4][1]+r[1][1])/2]
  const dx=fondo[0]-m[0],dz=fondo[1]-m[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L
  for(const radio of [.29,.91]){
   const perfil=[];for(let t=-2;t<=Math.min(12,L);t+=.25)perfil.push(bloqueo(m[0]+ux*t,m[1]+uz*t,radio,null,false))
   comprobar(!perfil.some(Boolean),'rampa de 1442256322 cerrada con radio '+radio+' ('+perfil.join('')+')')
  }
  accesos++
 }
 // Revisión: cerramientos sin predio (reja oriental de City Parking y
 // tapia con portada de arco de la Cra 13). Cruces perpendiculares cada 0,5 m.
 let libresMuros=0
 const {cerramientosLibres,hojasPortones}=await cargar('centroIntegral')
 if(cerramientosLibres)for(const q of cerramientosLibres){
  if(!datos[q.celda]){
   const [i,j]=q.celda.split('_').map(Number),{sectorUrbano}=await cargar('urbana')
   const d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+(sectorUrbano(i,j)?'urbana':'norte')+'/'+q.celda+'.bin',base))))
   for(const p of d[1])p[3]=p[3].map(([x,z])=>[x/10,z/10])
   datos[q.celda]=d;await sedes.prepararSede(q.celda);registrar(q.celda,[[],d[1],[],[]])
  }
  const [ax,az]=q.a,[cx,cz]=q.c,L=Math.hypot(cx-ax,cz-az),ux=(cx-ax)/L,uz=(cz-az)/L
  for(let u=.5;u<L-.4;u+=.5){
   const pts=[];for(let d=-2;d<=2;d+=.1)pts.push([ax+ux*u-uz*d,az+uz*u+ux*d])
   comprobar(pts.some(([x,z])=>bloqueo(x,z,.29,null,false)),'cerramiento sin predio atravesable '+q.tipo+' a '+u.toFixed(1)+' m')
   libresMuros++
  }
 }
 comprobar(!propia||(cerramientosLibres?.length===2&&hojasPortones?.length>=1),'cerramientos sin predio y hojas de portón')
 for(const celda of Object.keys(datos))retirar(celda)
 console.log(propia?'remate: '+muros+' muestras de muro detienen, '+libresMuros+' de cerramientos sin predio, y '+accesos+' accesos libres a pie y en carro':'partida: '+fallas+' fallas de '+(muros+accesos*3+3)+' comprobaciones')
}finally{
 delete globalThis.document
 await rm(tmp,{recursive:true,force:true})
}
