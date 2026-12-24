// La subida a Monserrate: sendero de peregrinos, teleférico y funicular. Une los pisos y el choque a pie
// (capas de pisosCerro.js) con el dibujo por piezas y la gente del camino. Lo monta pisos.js.
//   monserrateSendero.js      losa, escalones, muros, puestos y avisos
//   monserrateLineas.js       ejes, marcha, andenes y viaje a bordo
//   monserrateEstaciones.js   estaciones, pilona, cables, riel, túnel, cabinas y vagones
//   monserrateMonte.js        matorral de la ladera junto al sendero, al riel y bajo el cable
//   monserrateGente.js        caminantes y vendedores
import {Batch,mobile} from './render.js'
import {cargarPagina} from './relieve.js'
import {registrarPaso} from './desniveles.js'
import {pisosCerro} from './pisosCerro.js'
import {vacios,excavaciones} from './monserrateLineasDatos.js'
import * as senda from './monserrateSendero.js'
import {capa,preparar as prepararPisos,lineas,lado,tel,fun,T as L1,F as L2,PILONA,macizos,tr} from './monserrateLineas.js'
import * as obra from './monserrateEstaciones.js'
import {dibujarMonte,losetas,LOSETA} from './monserrateMonte.js'
const {abs,atan,atan2,hypot,max,min}=Math
const {caja}=senda
const propias=[{...caja,solo:true,piso:senda.pisoSendero,choca:senda.chocaSendero,
 camara:(x,z,r,ojos)=>senda.enTunel(x,z,ojos-1.6)&&abs(senda.cercano(x,z,ojos-1.6)[1])+r>1.3,
 techo:()=>Infinity,
 letrero(p){const m=p.x>caja.x0&&p.x<caja.x1&&p.z>caja.z0&&p.z<caja.z1?senda.metro(p.x,p.z):null;return m===null?null:tr('Sendero de Monserrate · {m} m',{m:Math.round(m/10)*10})}},capa]
pisosCerro.push(...propias)
// Suelo abierto en los fosos de las estaciones y en la boca del túnel (sin rutas: el piso es el de las capas).
for(const [id,m] of Object.entries(excavaciones))registrarPaso('Monserrate '+id,[],{celda:id,excavacion:m})
export const enFoso=(x,z)=>vacios.some(([l,t0,t1,d0,d1])=>{const [t,d]=(l==='T'?L1:L2).td(x,z);return t>t0&&t<t1&&d>d0&&d<d1})
// Árboles que no caben: sobre la losa, en las estaciones y en la vía.
export function estorbaSubida(x,z,mata=false){
 if(x<2760||x>3540||z<6690||z>7745)return false
 if(senda.sobreSendero(x,z,1.1))return true
 for(const [l,t0,t1,d0,d1] of vacios){const [t,d]=(l==='T'?L1:L2).td(x,z);if(t>t0-3&&t<t1+3&&d>d0-2&&d<d1+2)return true}
 for(const [L,t0,t1,d0,d1] of macizos){const [t,d]=L.td(x,z);if(t>t0-1.5&&t<t1+1.5&&d>d0-1.5&&d<d1+1.5)return true}
 const [t,d]=L2.td(x,z);if(!mata&&t>0&&t<420&&abs(d)<3.6)return true
 const [a,b]=L1.td(x,z);return a>0&&a<30&&abs(b)<5.5||abs(a-PILONA.t)<5&&abs(b)<5
}
// Piezas fijas: [x, z, radio a la vista, dibujo]. Los tramos del sendero y del riel, sólo cerca.
const CERCA=mobile?110:190
export function piezas(altura){
 const r=[]
 for(let k=0;k*senda.TRAMO<senda.LARGO;k++){const [x,z]=senda.punto(min(senda.LARGO,(k+.5)*senda.TRAMO));r.push([x,z,CERCA,b=>senda.dibujarTramo(b,k,altura)])}
 for(let k=0;k<obra.TRAMOS_RIEL;k++){const [x,z]=L2.xz((k+.5)*obra.TRAMO_RIEL,0);r.push([x,z,mobile?200:420,b=>obra.dibujarRiel(b,k,altura)])}
 r.push([2966,7709,mobile?260:520,b=>obra.dibujarAbajo(b,altura)],[...L1.xz(624,3),mobile?300:700,b=>obra.dibujarTelArriba(b,altura)],
  [...L2.xz(638,5),mobile?300:700,b=>obra.dibujarFunArriba(b,altura)],[...L1.xz(PILONA.t,0),mobile?700:1500,b=>obra.dibujarPilona(b,altura)],
  [3170,7500,1100,b=>obra.dibujarCables(b,altura)])
 return r
}
// Donde puede nacer una mata: fuera de vías, estaciones, predios y de los pisos y muros de la cumbre.
export const sitioLibre=(altura,bloqueo)=>(x,z,r,bajo=false)=>{
 if(estorbaSubida(x,z,bajo)||bloqueo?.(x,z,min(r,1.2),null,false,0,true)===1)return false
 for(const c of pisosCerro){
  if(propias.includes(c)||x<c.x0-3||x>c.x1+3||z<c.z0-3||z>c.z1+3)continue
  const y=altura(x,z)+.25,g=r+.5
  for(const [a,b] of [[0,0],[g,0],[-g,0],[0,g],[0,-g]])if(c.piso(x+a,z+b,altura(x+a,z+b)+.25)!==null)return false
  if(c.choca(x,z,g,y))return false
 }
 return true
}
// Matorral: detalle completo a menos de DETALLE metros, sencillo hasta MONTE.
const DETALLE=mobile?32:56,MONTE=mobile?90:200
const PAGINAS=[[3072,6797],[2816,7100],[2816,7565],[3584,7565]]
// Coloca un coche: origen en el centro del piso, x hacia arriba de la línea.
export function ubicar(o,c){
 const {L}=c.q,[x,z]=L.xz(c.t,c.d)
 o.position.set(x,c.y,z);o.rotation.set(0,-atan2(L.v,L.u),atan(c.m),'YXZ')
}
export function subidaMonserrate(T,scene,altura,{estatica=false,bloqueo=null}={}){
 let listo=null,abierto=false,lista=null,monte=null,coches=null,gente=null,pedida=false,cuadro=0
 function alistar(){return listo??=Promise.all(PAGINAS.map(([x,z])=>cargarPagina(x,z))).then(()=>{prepararPisos(altura);lista=piezas(altura).map(([x,z,r,f])=>({x,z,r,f,g:null}));monte=losetas().map(([i,j])=>({i,j,x:(i+.5)*LOSETA,z:(j+.5)*LOSETA,nivel:0,g:null}));abierto=true}).catch(e=>{listo=null;console.warn('Monserrate pendiente',e)})}
 const lejos=(x,z)=>hypot(max(2790-x,0,x-3480),max(6700-z,0,z-7720))
 function montar(f,sombra){
  const g=new T.Group(),b=new Batch(g,false);f(b);b.finish()
  for(const o of g.children){o.castShadow=sombra&&!['paving','pavers','warm'].some(k=>o.material?.name===k);o.matrixAutoUpdate=false}
  return g
 }
 function quitar(q){scene.remove(q.g);for(const o of q.g.children)o.geometry.dispose();q.g=null}
 // La loseta más cercana que falte o esté en otro nivel; una por turno.
 const libre=sitioLibre(altura,bloqueo)
 function sembrar(q,nivel){
  if(q.g)quitar(q)
  q.nivel=nivel;if(nivel){q.g=montar(b=>dibujarMonte(b,q.i,q.j,nivel,altura,libre),nivel===2);scene.add(q.g)}
 }
 function crecer(x,z,todo=false){
  let mejor=null,m=Infinity
  for(const q of monte){
   const l=hypot(x-q.x,z-q.z),n=l<DETALLE+(q.nivel===2?9:0)?2:l<MONTE+(q.nivel?25:0)?1:0
   if(n===q.nivel)continue
   if(todo||!n)sembrar(q,n);else if(l<m){m=l;mejor=[q,n]}
  }
  if(mejor)sembrar(...mejor)
 }
 function armarCoches(){
  coches=lineas.flatMap(q=>q.coches.map(c=>{
   const g=montar(q===tel?obra.dibujarCabina:obra.dibujarVagon,true);g.name=q===tel?'Cabina de Monserrate':'Vagón de Monserrate'
   let hoja=null
   if(q===fun)hoja=[-1,1].map(e=>{const h=montar(b=>obra.dibujarPuertasVagon(b,e),false);for(const o of h.children)o.matrixAutoUpdate=true;h.userData.e=e;g.add(h);return h})
   if(q===tel){const s=c.k?-1:1;hoja=[-1,1].map(e=>{const h=montar(b=>obra.dibujarPuertaCabina(b,s),false);for(const o of h.children)o.matrixAutoUpdate=true;h.userData.e=e;g.add(h);return h})}
   scene.add(g);return {c,g,hoja}
  }))
 }
 function actualizar(p,dt){
  const d=lejos(p.x,p.z)
  if(d>2600){if(coches)for(const q of coches)q.g.visible=false;return}
  if(!abierto){void alistar();return}
  // Una pieza (unos 5 ms) cada cuatro cuadros; al llegar de un viaje se arman todas en preparar().
  let turno=+(++cuadro%4===0)
  for(const q of lista){
   const l=hypot(p.x-q.x,p.z-q.z)
   if(!q.g&&l<q.r&&turno){turno--;q.g=montar(q.f,q.r<800);scene.add(q.g)}
   else if(q.g&&l>q.r*1.2+20)quitar(q)
  }
  if(turno)crecer(p.x,p.z)
  if(!coches)armarCoches()
  for(const {c,g,hoja} of coches){
   g.visible=d<2200;if(!g.visible)continue
   ubicar(g,c)
   // En el vagón sólo abren las del andén: a la derecha abajo, a la izquierda arriba.
   if(hoja)for(const h of hoja)h.position.x=c.q===tel?h.userData.e*(.27+.52*c.q.apertura):h.userData.e===lado(c)?-.98*c.q.apertura:0
  }
  // La gente del camino se descarga al acercarse, no con el juego.
  if(!estatica&&!pedida&&d<150){pedida=true;import('./monserrateGente.js').then(m=>{gente=m.genteSendero(T,scene)}).catch(e=>{pedida=false;console.warn('Gente de Monserrate pendiente',e)})}
  gente?.(p,dt)
 }
 async function preparar(x,z){
  if(lejos(x,z)>900)return
  await alistar();if(!abierto)return
  for(const q of lista)if(!q.g&&hypot(x-q.x,z-q.z)<min(q.r,260)){q.g=montar(q.f,q.r<800);scene.add(q.g)}
  crecer(x,z,true)
 }
 return {actualizar,preparar,get abierto(){return abierto}}
}
