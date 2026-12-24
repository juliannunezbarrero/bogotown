// Humedal Jaboque (Engativá) en las celdas urbanas del juego.
//   node source/parques/jaboque.mjs [--revisar]
// Antes: OSM etiqueta casi todo el interior del humedal como "lago" (water=lake), así que el
// juego lo pintaba como un espejo de agua abierto y continuo de 3 km, y la franja entre ese
// "lago" y el lindero del humedal quedaba en concreto por defecto. En la realidad el agua
// abierta es poca: la laguna con su isla al occidente, unas charcas y canales; lo demás es
// junco y pasto alto de humedal, con árboles en los bordes.
// Qué hace, en cada celda urbana que toca el humedal:
//  1. Quita las zonas de agua (tipo 3) cuyo centroide cae dentro del lindero del humedal (el
//     "lago" de OSM) y todo lo que haya puesto este guion antes (tercer campo 'jaboque').
//  2. Cubre el lindero (relación OSM 8462264, ODbL) con zona tipo 2: la vegetación densa del
//     humedal, verde oscuro, sin material nuevo.
//  3. Pone el agua abierta (con un lecho verde del mismo contorno) trazada a ojo sobre Esri (datos/jaboque_trazos.json) y el canal del
//     sureste de OSM como tipo 3, y los canales como línea tipo 9.
//  4. Reemplaza los árboles que caían dentro del lindero por matas de humedal (variante 8) y
//     árboles de borde (sauce, aliso, eucalipto, acacia, sangregao). Con semilla fija.
// Es idempotente: correrlo dos veces deja los mismos bytes. --revisar sólo informa.
// Datos en source/parques/datos/:
//  jaboque_osm.json: Overpass 2026-12-21, relación 8462264 y lo que hay dentro (© OSM, ODbL).
//  jaboque_idrd.geojson: capa parquesyescenarios/MapServer/1 de Catastro/IDRD (CC BY 4.0),
//    parques 10-300, 10-323, 10-029 y 10-822; sólo de referencia, el lindero sale de OSM.
//  jaboque_trazos.json: agua abierta y canales trazados a ojo sobre Esri (ver su "fuente").
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {aJuego} from '../vacios/aerea.mjs'

const raiz=join(dirname(fileURLToPath(import.meta.url)),'..','..')
const datos=join(raiz,'source','parques','datos')
const revisar=process.argv.includes('--revisar')
const ETIQUETA='jaboque'

// --- Geometría -----------------------------------------------------------
const area=r=>{let s=0;for(let k=0;k<r.length;k++){const [a,b]=r[k],[c,d]=r[(k+1)%r.length];s+=a*d-c*b}return s/2}
const ccw=r=>area(r)<0?r.slice().reverse():r
const dentro=(r,x,z)=>{let s=false;for(let a=0,b=r.length-1;a<r.length;b=a++){const [xa,za]=r[a],[xb,zb]=r[b];if((za>z)!==(zb>z)&&x<(xb-xa)*(z-za)/(zb-za)+xa)s=!s}return s}
const centroide=r=>{let x=0,z=0,A=0;for(let k=0;k<r.length;k++){const [a,b]=r[k],[c,d]=r[(k+1)%r.length],f=a*d-c*b;A+=f;x+=(a+c)*f;z+=(b+d)*f}
 if(Math.abs(A)<1e-9){const n=r.length;return [r.reduce((s,p)=>s+p[0],0)/n,r.reduce((s,p)=>s+p[1],0)/n]}return [x/(3*A),z/(3*A)]}
const distSeg=(x,z,[a,b],[c,d])=>{const dx=c-a,dz=d-b,l=dx*dx+dz*dz,t=l?Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/l)):0;return Math.hypot(x-a-t*dx,z-b-t*dz)}
const distAnillo=(r,x,z)=>{let m=Infinity;for(let k=0;k<r.length;k++)m=Math.min(m,distSeg(x,z,r[k],r[(k+1)%r.length]));return m}
// Sutherland-Hodgman contra la caja de la celda (convexa): sirve para anillos cóncavos; las
// piezas separadas quedan unidas por aristas de área nula sobre el borde, como un ojo de cerradura.
function recortar(r,x0,x1,z0,z1){
 const lados=[[p=>p[0]>=x0,(p,q)=>[x0,p[1]+(q[1]-p[1])*(x0-p[0])/(q[0]-p[0])]],[p=>p[0]<=x1,(p,q)=>[x1,p[1]+(q[1]-p[1])*(x1-p[0])/(q[0]-p[0])]],
  [p=>p[1]>=z0,(p,q)=>[p[0]+(q[0]-p[0])*(z0-p[1])/(q[1]-p[1]),z0]],[p=>p[1]<=z1,(p,q)=>[p[0]+(q[0]-p[0])*(z1-p[1])/(q[1]-p[1]),z1]]]
 let s=r
 for(const [ok,corte] of lados){
  if(!s.length)break
  const e=[]
  for(let k=0;k<s.length;k++){const p=s[(k+s.length-1)%s.length],q=s[k]
   if(ok(q)){if(!ok(p))e.push(corte(p,q));e.push(q)}else if(ok(p))e.push(corte(p,q))}
  s=e
 }
 return s
}
// Línea recortada a la caja (Liang-Barsky por tramo); devuelve tramos continuos.
function recortarLinea(l,x0,x1,z0,z1){
 const salida=[];let actual=null
 for(let k=1;k<l.length;k++){
  const [a,b]=l[k-1],[c,d]=l[k],dx=c-a,dz=d-b;let t0=0,t1=1,ok=true
  for(const [p,q] of [[-dx,a-x0],[dx,x1-a],[-dz,b-z0],[dz,z1-b]]){
   if(p===0){if(q<0)ok=false;continue}
   const t=q/p;if(p<0){if(t>t1)ok=false;else if(t>t0)t0=t}else{if(t<t0)ok=false;else if(t<t1)t1=t}
  }
  if(!ok){actual=null;continue}
  const P=[a+t0*dx,b+t0*dz],Q=[a+t1*dx,b+t1*dz]
  if(!actual||t0>0){actual=[P];salida.push(actual)}
  actual.push(Q)
  if(t1<1)actual=null
 }
 return salida
}
const dm=r=>{const s=[];for(const [x,z] of r){const q=[Math.round(x*10),Math.round(z*10)];if(!s.length||q[0]!==s.at(-1)[0]||q[1]!==s.at(-1)[1])s.push(q)}
 while(s.length>1&&s[0][0]===s.at(-1)[0]&&s[0][1]===s.at(-1)[1])s.pop();return s}

// --- Fuentes -------------------------------------------------------------
const osm=JSON.parse(readFileSync(join(datos,'jaboque_osm.json'),'utf8')).elements
const trazos=JSON.parse(readFileSync(join(datos,'jaboque_trazos.json'),'utf8'))
const geo=g=>g.map(p=>aJuego(p.lon,p.lat))
const relacion=osm.find(e=>e.type==='relation'&&e.id===8462264)
const linderos=relacion.members.filter(m=>m.role==='outer').map(m=>{
 const r=geo(m.geometry)
 if(Math.hypot(r[0][0]-r.at(-1)[0],r[0][1]-r.at(-1)[1])>.5)throw Error('Anillo abierto en la relación '+m.ref)
 return ccw(r.slice(0,-1))
})
const enHumedal=(x,z)=>linderos.some(r=>dentro(r,x,z))
// Píxel de un recorte norte arriba -> juego (misma regla que el .json de aerea.mjs).
const pixel=(nombre,[u,v])=>{
 const {centroJuego:[x,z],medioLadoM:m,px}=trazos.recortes[nombre]
 const [lon,lat]=aGeoLocal(x,z),dLat=m/110585,dLon=m/110954
 return aJuego(lon-dLon+u/px*2*dLon,lat+dLat-v/px*2*dLat)
}
function aGeoLocal(x,z){const a=.889*x-.4579*z,b=-.4579*x-.889*z;return [a/110954-74.0526848,b/110585+4.6771797]}
// Las zonas no llevan huecos: cada hueco se une al anillo por un puente de ancho nulo (ojo de
// cerradura), escogiendo el par de vértices más cercano cuyo puente no corta ninguna arista.
// Así la laguna rodea su isla, y el verde del humedal no queda debajo del agua: dos capas
// sobre el relieve se trianguan distinto y la de abajo asoma por la de arriba.
const corta=([a,b],[c,d],[e,f],[g,h])=>{
 const o=(px,pz,qx,qz,rx,rz)=>Math.sign((qx-px)*(rz-pz)-(qz-pz)*(rx-px))
 return o(a,b,c,d,e,f)*o(a,b,c,d,g,h)<0&&o(e,f,g,h,a,b)*o(e,f,g,h,c,d)<0
}
function conHuecos(ext,huecos){
 let anillo=ccw(ext)
 const resto=huecos.map(h=>ccw(h).reverse()).sort((a,b)=>Math.max(...b.map(p=>p[0]))-Math.max(...a.map(p=>p[0])))
 while(resto.length){
  const h=resto.shift(),aristas=[]
  for(const r of [anillo,h,...resto])for(let k=0;k<r.length;k++)aristas.push([r[k],r[(k+1)%r.length]])
  const pares=[]
  for(let a=0;a<anillo.length;a++)for(let b=0;b<h.length;b++)pares.push([Math.hypot(anillo[a][0]-h[b][0],anillo[a][1]-h[b][1]),a,b])
  pares.sort((p,q)=>p[0]-q[0])
  const par=pares.find(([,a,b])=>!aristas.some(([p,q])=>p!==anillo[a]&&q!==anillo[a]&&p!==h[b]&&q!==h[b]&&corta(anillo[a],h[b],p,q)))
  if(!par)throw Error('Sin puente para un hueco')
  const [,a,b]=par
  anillo=[...anillo.slice(0,a+1),...h.slice(b),...h.slice(0,b+1),...anillo.slice(a)]
 }
 return anillo
}
const contornos=trazos.agua.map(t=>ccw(t.exterior.map(p=>pixel(t.recorte,p))))
const aguas=trazos.agua.map((t,k)=>t.isla?conHuecos(contornos[k],[t.isla.map(p=>pixel(t.recorte,p))]):contornos[k])
const islas=trazos.agua.filter(t=>t.isla).map(t=>t.isla.map(p=>pixel(t.recorte,p)))
const canalSureste=osm.find(e=>e.type==='way'&&e.id===944010248)
aguas.push(ccw(geo(canalSureste.geometry).slice(0,-1)))
const canales=trazos.canales.map(t=>t.linea.map(p=>pixel(t.recorte,p)))
// Agua abierta para decidir dónde no van matas (el anillo con isla cuenta la isla como tierra).
const enAgua=(x,z)=>aguas.some(r=>dentro(r,x,z))

// --- Vegetación con semilla fija -----------------------------------------
function azar(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rnd=azar(8462264)
const plantas=[]
let caja=[Infinity,Infinity,-Infinity,-Infinity]
for(const r of linderos)for(const [x,z] of r)caja=[Math.min(caja[0],x),Math.min(caja[1],z),Math.max(caja[2],x),Math.max(caja[3],z)]
// Matas de junco y arbustos en macollas de 2 a 4, una macolla por cuadro de 25 m con
// desplazamiento (~1 mata cada 250 m²); siempre junto a la orilla del agua abierta y
// ninguna sobre el agua.
const mata=(X,Z,h)=>{if(enHumedal(X,Z)&&!enAgua(X,Z))plantas.push([X,Z,+h.toFixed(1),8])}
for(let x=caja[0];x<caja[2];x+=25)for(let z=caja[1];z<caja[3];z+=25){
 const X=x+rnd()*25,Z=z+rnd()*25,p=rnd(),n=2+Math.floor(rnd()*3)
 if(!enHumedal(X,Z)||enAgua(X,Z))continue
 const orilla=aguas.some(r=>distAnillo(r,X,Z)<12)
 if(p>(orilla?.98:.78))continue
 for(let k=0;k<n;k++){const a=rnd()*6.283,d=k?1.6+rnd()*3:0;mata(X+d*Math.cos(a),Z+d*Math.sin(a),1.2+rnd()*2)}
}
// Árboles de borde: cada ~16 m a lo largo del lindero, de 3 a 12 m hacia adentro.
const especies=[3,12,12,2,6,11,3,12]
for(const r of linderos)for(let k=0;k<r.length;k++){
 const [a,b]=r[k],[c,d]=r[(k+1)%r.length],l=Math.hypot(c-a,d-b)
 if(!l)continue
 const u=(c-a)/l,v=(d-b)/l
 for(let s=rnd()*16;s<l;s+=16){
  if(rnd()<.42)continue
  const w=3+rnd()*9,X=a+u*s-v*w,Z=b+v*s+u*w // anillo antihorario: la izquierda es adentro
  if(!enHumedal(X,Z)||enAgua(X,Z))continue
  plantas.push([X,Z,Math.round(6+rnd()*6),3,especies[Math.floor(rnd()*especies.length)]])
 }
}
// Isla de la laguna: matorral alto y unos pocos árboles.
for(const isla of islas){
 let bx=[Infinity,Infinity,-Infinity,-Infinity]
 for(const [x,z] of isla)bx=[Math.min(bx[0],x),Math.min(bx[1],z),Math.max(bx[2],x),Math.max(bx[3],z)]
 for(let n=0;n<60;n++){
  const X=bx[0]+rnd()*(bx[2]-bx[0]),Z=bx[1]+rnd()*(bx[3]-bx[1])
  if(!dentro(isla,X,Z)||distAnillo(isla,X,Z)<3)continue
  plantas.push(rnd()<.3?[X,Z,Math.round(6+rnd()*5),3,rnd()<.5?3:12]:[X,Z,+(1.6+rnd()*1.8).toFixed(1),8])
 }
}

// VOLCAR=archivo.json deja la geometría en lon/lat para revisarla sobre la imagen aérea.
if(process.env.VOLCAR){
 const ll=r=>r.map(([x,z])=>aGeoLocal(x,z))
 writeFileSync(process.env.VOLCAR,JSON.stringify({linderos:linderos.map(ll),aguas:aguas.map(ll),canales:canales.map(ll),plantas:plantas.map(([x,z,h,t])=>[...aGeoLocal(x,z),t])}))
}

// --- Celdas --------------------------------------------------------------
const propias=new Set(plantas.map(([x,z])=>Math.round(x*10)+','+Math.round(z*10)))
// Humedal: cada lindero sin el agua trazada que cae completa dentro de él. Islas aparte.
const humedal=linderos.map(r=>conHuecos(r,contornos.filter(c=>c.every(([x,z])=>dentro(r,x,z)))))
// Bajo cada espejo va un lecho tipo 1 con el mismo anillo: se triangula igual que el agua y
// queda 1 cm debajo, así el piso base (concreto en las celdas con predios) no se ve gris a
// través del agua translúcida. Va antes del agua para que el plano lo pinte debajo.
const zonasNuevas=[...humedal.map(r=>[2,r]),...islas.map(r=>[2,ccw(r)]),...aguas.flatMap(r=>[[1,r],[3,r]])]
const lineasNuevas=canales.map(l=>[9,l])
const informe=[]
let cambiadas=0
const i0=Math.floor((caja[0]+128)/256),i1=Math.floor((caja[2]+128)/256),j0=Math.floor((caja[1]+243)/256),j1=Math.floor((caja[3]+243)/256)
for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){
 const archivo=join(raiz,'dist','ciudad','urbana',i+'_'+j+'.bin')
 const x0=i*256-128,x1=x0+256,z0=j*256-243,z1=z0+256
 const toca=linderos.some(r=>recortar(r,x0,x1,z0,z1).length>2)
 if(!toca)continue
 if(!existsSync(archivo)){informe.push(i+'_'+j+' sin celda');continue}
 const crudo=readFileSync(archivo),d=JSON.parse(gunzipSync(crudo))
 const [vias,edificios]=d
 const antes={z:d[2].length,a:d[3].length}
 // 1. Limpiar: lo propio de una corrida anterior y el "lago" de OSM dentro del lindero.
 let quitadas=0
 d[2]=d[2].filter(([t,r,etq])=>{
  if(etq===ETIQUETA){quitadas++;return false}
  if(t===3){const [x,z]=centroide(r.map(([a,b])=>[a/10,b/10]));if(enHumedal(x,z)){quitadas++;return false}}
  return true
 })
 // Los propios se reconocen también por su posición en decímetros: al redondear, una mata
 // del borde puede quedar unos centímetros fuera del lindero.
 const fuera=([x,z])=>!enHumedal(x/10,z/10)&&!propias.has(x+','+z)
 const arbolesQuitados=d[3].filter(a=>!fuera(a)).length
 d[3]=d[3].filter(fuera)
 // 2-3. Zonas propias recortadas a la celda.
 let nuevas=0
 for(const [t,r] of zonasNuevas){
  const c=recortar(r,x0,x1,z0,z1)
  if(c.length<3||Math.abs(area(c))<14)continue
  const p=dm(ccw(c))
  if(p.length>2){d[2].push([t,p,ETIQUETA]);nuevas++}
 }
 for(const [t,l] of lineasNuevas)for(const s of recortarLinea(l,x0,x1,z0,z1)){
  const p=dm(s);if(p.length>1&&Math.hypot(s[0][0]-s.at(-1)[0],s[0][1]-s.at(-1)[1])>.55){d[2].push([t,p,ETIQUETA]);nuevas++}
 }
 // 4. Plantas de esta celda, lejos de calzadas y fuera de edificios.
 const ejes=vias.map(([cm,,,r])=>[cm/200+1.5,r.map(([a,b])=>[a/10,b/10])])
 const predios=edificios.map(e=>e[3].map(([a,b])=>[a/10,b/10]))
 let puestas=0
 for(const p of plantas){
  const [x,z]=p
  if(x<x0||x>=x1||z<z0||z>=z1)continue
  if(ejes.some(([w,r])=>r.some((q,k)=>k&&distSeg(x,z,r[k-1],q)<w)))continue
  if(predios.some(r=>dentro(r,x,z)))continue
  d[3].push([Math.round(x*10),Math.round(z*10),...p.slice(2)]);puestas++
 }
 informe.push(`${i}_${j}: zonas ${antes.z}->${d[2].length} (quitadas ${quitadas}, nuevas ${nuevas}); árboles ${antes.a}->${d[3].length} (quitados ${arbolesQuitados}, puestos ${puestas})`)
 const salida=gzipSync(Buffer.from(JSON.stringify(d)),{level:6})
 if(!salida.equals(crudo)){cambiadas++;if(!revisar)writeFileSync(archivo,salida)}
}
console.log(informe.join('\n'))
console.log((revisar?'Cambiarían ':'Cambiadas ')+cambiadas+' celdas. Plantas generadas: '+plantas.length)
