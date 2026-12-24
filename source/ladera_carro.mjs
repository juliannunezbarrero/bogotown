// Un carro del juego (control.js, choques.js y el relieve de verdad, sin pantalla) recorre un trazo a la velocidad pedida.
// Devuelve lo que se siente al volante: si choca o se queda, el ladeo, el cabeceo, el salto del cabeceo y cuánto queda en el aire una rueda.
import {copyFile,mkdtemp,readdir,readFile,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'
const base=new URL('../dist/',import.meta.url),{hypot,max,min,abs,atan2,sin,cos,round,PI}=Math
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const render=`import * as T from './three.module.min.js'
export {T}
export const scene=new T.Scene(),camera=new T.OrthographicCamera(-1000,1000,1000,-1000,-2000,2000),renderer={shadowMap:{}},mobile=true
export class Batch{}
export const mats={},PI=Math.PI,clamp=T.MathUtils.clamp,hour=0
export const V=(...p)=>new T.Vector3(...p),col=c=>new T.Color(c),tone=(c,v)=>col(c).multiplyScalar(v)
export const rnd=Math.random,rand=(a,b)=>a+(b-a)*rnd(),pick=a=>a[0],addMat=()=>{},semillaArbolado=()=>{}`
export async function pista(celdas,paginas){
 const tmp=await mkdtemp(join(tmpdir(),'ladera-carro-')),de=n=>import(pathToFileURL(join(tmp,n+'.js'))),previo=globalThis.fetch
 await Promise.all((await readdir(base)).filter(n=>n.endsWith('.js')&&n!=='render.js').map(n=>copyFile(new URL(n,base),join(tmp,n))))
 await Promise.all([writeFile(join(tmp,'package.json'),'{"type":"module"}'),writeFile(join(tmp,'render.js'),render)])
 globalThis.fetch=async k=>new Response(await readFile(new URL(String(k).split('?')[0].replace(/^.*\/dist\//,''),base)))
 const [gfx,control,espacio,autos,pasos,relieve,sedes]=await Promise.all(['render','control','espacio','cars','pisos','relieve','sedes'].map(de))
 await relieve.cargarRelieve();for(const p of paginas)await relieve.cargarPagina(...p)
 for(const c of celdas){let d;for(const k of ['urbana/','','norte/'])try{d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+k+c+'.bin',base))));break}catch{}
  await sedes.prepararSede(c);const m=l=>l.map(p=>p.map(v=>v/10));espacio.registrar(c,[d[0].map(v=>[...v.slice(0,3),m(v[3]),v[4]]),d[1].map(e=>[...e.slice(0,3),m(e[3])]),[],d[3].map(a=>[a[0]/10,a[1]/10,...a.slice(2)])])}
 const p=control.actor,piso=pasos.infraestructura(gfx.T,gfx.scene,p,true),{altura}=relieve
 function correr(l,kmh){
  autos.cars.length=autos.traffic.length=0;const q=[];let s=0
  for(let i=1;i<l.length;i++){const [a,b]=l[i-1],L=hypot(l[i][0]-a,l[i][1]-b);for(;s<L;s+=.5)q.push([a+(l[i][0]-a)*s/L,b+(l[i][1]-b)*s/L]);s-=L}
  const c={obj:new gfx.T.Group(),id:0},a0=atan2(q[6][0]-q[0][0],-(q[6][1]-q[0][1]));autos.ubicarAuto(c,...q[0],a0);autos.cars.push(c)
  Object.assign(p,{x:q[0][0]+2*cos(a0),z:q[0][1]+2*sin(a0),a:a0,pitch:0,v:0,steer:0,seat:null});piso.instalar();const aviso=control.enter(piso);if(p.seat!==c)return {error:aviso}
  const meta=kmh/3.6,r={choca:0,ladeo:0,cabeceo:0,salto:0,aire:0,desvio:0,lenta:99,segundos:0,llega:false};let k=0,antes=c.obj.rotation.x;p.v=meta
  for(let i=0;i<9000;i++){
   while(k<q.length-1&&hypot(q[k+1][0]-p.x,q[k+1][1]-p.z)<hypot(q[k][0]-p.x,q[k][1]-p.z))k++
   if(k>=q.length-4){r.llega=true;break}
   const m=q[min(q.length-1,k+round(7+p.v*.9))],giro=atan2(m[0]-p.x,-(m[1]-p.z))-p.a,e=atan2(sin(giro),cos(giro))
   if(control.step(.01,p.v<meta?1:0,max(-1,min(1,e*2.6)),p.v>meta+1.2,false,piso)){r.choca++;r.donde??=[p.x,p.z].map(v=>+v.toFixed(1));if(r.choca>50)break}
   const o=c.obj.rotation,g=v=>v*180/PI,u=sin(p.a),v=cos(p.a),h=(f,l)=>altura(p.x+f*u+l*v,p.z-f*v+l*u)
   if(abs(g(o.z))>r.ladeo){r.ladeo=abs(g(o.z));r.ladeoEn=[p.x,p.z].map(round)};r.cabeceo=max(r.cabeceo,abs(g(o.x)));if(i>5)r.salto=max(r.salto,abs(g(o.x-antes))/.01);antes=o.x
   // Alabeo del suelo bajo las cuatro ruedas: lo que le falta a la que no toca.
   r.aire=max(r.aire,abs(h(1.39,.7)-h(1.39,-.7)-h(-1.42,.7)+h(-1.42,-.7))/2);r.desvio=max(r.desvio,hypot(q[k][0]-p.x,q[k][1]-p.z));if(i>30)r.lenta=min(r.lenta,p.v*3.6);r.segundos+=.01}
  for(const n of ['ladeo','cabeceo','salto','aire','desvio','lenta','segundos'])r[n]=+r[n].toFixed(2);return r
 }
 return {correr,altura,limpiar:async()=>{globalThis.fetch=previo;await rm(tmp,{recursive:true,force:true})}}
}
