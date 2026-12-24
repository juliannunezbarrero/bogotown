// Barrido medible de todos los tableros viales (viaductos.js).
//
//   node source/barrido_tableros.mjs [--json salida.json] [--top 25]
//
// Para cada tablero mide sobre el MDT del juego y las calzadas a ras de las
// celdas de ciudad/:
//  - largo y altura máxima sobre el terreno;
//  - pendiente máxima relativa (dh/ds) y absoluta (rasante real, MDT + h);
//  - quiebres: mayor cambio de pendiente entre dos tramos consecutivos y
//    radio vertical mínimo (sin acuerdo vertical si R < 150 m);
//  - en cada extremo libre: escalón entre la losa y la calzada a ras, y si
//    el extremo cae fuera de toda calzada (la rampa acaba en el vacío);
//  - superficie doble: metros donde la losa a ras coincide (<3 cm) con una
//    calzada a ras de otra vía (parpadeo);
//  - acceso que flota: metros de rampa con hueco visible bajo la viga
//    (h > 0,77 m) sin muro de estribo y antes de la primera pila;
//  - gálibo mínimo sobre calzadas a ras que cruzan por debajo (< 4,5 m);
//  - pilas sobre calzadas a ras.
// La gravedad suma esos defectos con pesos fijos para ordenar la tabla.
import {readFile,writeFile} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as V from '../dist/viaductos.js'
const {tableros,apoyosViaducto}=V
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'
import {sectoresNorte} from '../dist/extensionNorte.js'
import {asignarNiveles} from '../dist/desniveles.js'

const arg=Object.fromEntries(process.argv.slice(2).join(' ').split(/\s*--/).filter(Boolean).map(s=>{
 const i=s.indexOf(' ');return i<0?[s,'1']:[s.slice(0,i),s.slice(i+1).trim()]
}))
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],dist)))
await cargarRelieve()
const {abs,atan2,floor,hypot,max,min}=Math

// Calzadas a ras por celda de 256 m (las mismas que pinta ciudad.js).
const celdas=new Map()
async function vias(i,j){
 const id=i+'_'+j
 if(celdas.has(id))return celdas.get(id)
 const carpeta=sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':''
 const ruta=new URL('ciudad/'+carpeta+id+'.bin',dist)
 let lista=[]
 if(existsSync(ruta)){
  const [v]=JSON.parse(gunzipSync(await readFile(ruta)))
  // Igual que ciudad.js: las copias de los tableros (nivel 2 o más) no se pintan a ras.
  asignarNiveles(v,id)
  for(const [cm,clase,nombre,path] of v.filter(q=>Math.abs(q[6]||0)<2)){
   const w=cm/100
   for(let k=1;k<path.length;k++){
    const [x,z]=path[k-1].map(n=>n/10),[X,Z]=path[k].map(n=>n/10)
    if(x===X&&z===Z)continue
    lista.push({x,z,dx:X-x,dz:Z-z,w,nombre})
   }
  }
 }
 celdas.set(id,lista)
 return lista
}
async function calzadas(x,z){
 const i=floor((x+128)/256),j=floor((z+243)/256),r=[]
 for(const a of [-1,0,1])for(const b of [-1,0,1])r.push(...await vias(i+a,j+b))
 return r
}
// Distancia con signo al borde de la calzada más cercana (negativa dentro).
function borde(lista,x,z){
 let mejor={d:Infinity}
 for(const s of lista){
  const l2=s.dx*s.dx+s.dz*s.dz,t=max(0,min(1,((x-s.x)*s.dx+(z-s.z)*s.dz)/l2))
  const d=hypot(x-s.x-s.dx*t,z-s.z-s.dz*t)-s.w
  if(d<mejor.d)mejor={d,s}
 }
 return mejor
}

const detallados=new Set(['NQS · Calle 92','Avenida Calle 100','Avenida Carrera 30','Avenida Carrera 68','Avenida Carrera 15'])
const filas=[]
const estribos=V.estribosViaducto??(()=>null)
for(const [indice,[grupo,nombre,carriles,ancho,capa,bus,,eje,pilares]] of tableros.entries()){
 const xs=eje.map(p=>p[0]),zs=eje.map(p=>p[1])
 const cx=(min(...xs)+max(...xs))/2,cz=(min(...zs)+max(...zs))/2
 for(const [x,z] of [eje[0],eje.at(-1),[cx,cz]])await cargarPagina(x,z)
 const lista=await calzadas(cx,cz)
 if(hypot(max(...xs)-min(...xs),max(...zs)-min(...zs))>400)for(const [x,z] of eje.filter((_,k)=>k%40===0))lista.push(...await calzadas(x,z))
 const s=[0]
 for(let k=1;k<eje.length;k++)s.push(s[k-1]+hypot(eje[k][0]-eje[k-1][0],eje[k][1]-eje[k-1][1]))
 const largo=s.at(-1),hmax=max(...eje.map(p=>p[2]))
 const y=eje.map(([x,z,h])=>altura(x,z)+h)
 let pRel=0,pAbs=0,dPend=0,curv=0,quiebres=0
 const pend=[]
 for(let k=1;k<eje.length;k++){
  const L=s[k]-s[k-1]
  if(L<.05){pend.push(pend.at(-1)??0);continue}
  pRel=max(pRel,abs(eje[k][2]-eje[k-1][2])/L)
  const g=(y[k]-y[k-1])/L
  if(max(eje[k][2],eje[k-1][2])>.02)pAbs=max(pAbs,abs(g))
  pend.push(g)
 }
 for(let k=1;k<pend.length;k++){
  if(max(eje[k][2],eje[k+1]?.[2]??0)<.02)continue
  const d=abs(pend[k]-pend[k-1]),L=(s[k+1]-s[k-1])/2
  dPend=max(dPend,d)
  if(L>.5)curv=max(curv,d/L)
  if(d>.02)quiebres++
 }
 // Extremos libres: los que no empalman con otro tablero.
 const extremos=[]
 for(const k of [0,eje.length-1]){
  const [x,z,h]=eje[k]
  if(h>=.28){extremos.push({empalme:true,h});continue}
  const b=borde(lista,x,z)
  const losa=altura(x,z)+h+.186,calle=altura(x,z)+.185
  extremos.push({h,dentro:b.d<0,distancia:+b.d.toFixed(2),escalon:+(b.d<0?losa-calle:losa-altura(x,z)).toFixed(3),via:b.s?.nombre})
 }
 // Superficie doble y gálibo.
 let doble=0,galibo=Infinity,galiboVia='',galiboMetros=0
 const fondo=detallados.has(grupo)||grupo==='Avenida Carrera 11'||grupo==='Avenida Calle 116'||grupo==='Avenida Calle 80'
 for(let k=1;k<eje.length;k++){
  const L=s[k]-s[k-1]
  const [x,z,h]=eje[k],u=eje[k][0]-eje[k-1][0],v=eje[k][1]-eje[k-1][1],n=hypot(u,v)||1
  const b=borde(lista,x,z)
  if(b.d< -.3&&h<.03)doble+=L
  if(b.d<0&&h>=.5){
   const c=abs((u*b.s.dx+v*b.s.dz)/n/hypot(b.s.dx,b.s.dz))
   if(c<.8){
    const libre=h+.186-(fondo&&h>5.45?1.35:.91)-.185
    if(libre<4.5){galiboMetros+=L;(globalThis.__cruces??=[]).push([indice,+s[k].toFixed(0),+largo.toFixed(0),b.s.nombre,+h.toFixed(2)])}
    if(libre<galibo){galibo=libre;galiboVia=b.s.nombre}
   }
  }
 }
 // Acceso que flota: desde el extremo libre hasta la primera pila (o estribo).
 const apoyados=new Set(pilares.map(p=>p[0]))
 const muro=estribos(indice)
 let flota=0,huecoMax=0,vanoMax=0
 for(const sentido of [1,-1]){
  const ini=sentido>0?0:eje.length-1
  if(eje[ini][2]>=.28)continue
  for(let k=ini+sentido;k>=0&&k<eje.length;k+=sentido){
   if(apoyados.has(k))break
   const h=eje[k][2],L=abs(s[k]-s[k-sentido])
   if(muro&&muro[k]>=h-.01)continue
   if(h>.774){flota+=L;huecoMax=max(huecoMax,h-.724)}
  }
 }
 const pos=[...apoyados].sort((a,b)=>a-b).map(k=>s[k])
 for(let k=1;k<pos.length;k++)vanoMax=max(vanoMax,pos[k]-pos[k-1])
 // Pilas sobre calzadas a ras.
 // Pila sobre calzada a ras con el criterio de prueba_titan: centro a menos
 // de ancho + 0,81 m del eje. Se separan las que ya traía el eje de origen.
 let pilasEnVia=0,pilasEnViaNuevas=0
 const original=V.tablerosOriginales?.[indice],desde=original?original[7].findIndex(p=>p[0]===eje[0][0]&&p[1]===eje[0][1]):0
 const deOrigen=new Set((original?.[8]??pilares).map(p=>p[0]))
 for(const a of apoyosViaducto)if(a.tablero===indice&&borde(lista,a.x,a.z).d< .81){
  pilasEnVia++
  if(!deOrigen.has(a.estacion+desde))pilasEnViaNuevas++
 }
 const libres=extremos.filter(e=>!e.empalme)
 const escalon=bus?0:max(0,...libres.map(e=>abs(e.escalon)))
 // Las calzadas de TransMilenio empalman con carrilTM, no con las celdas.
 const sinCalle=bus?0:libres.filter(e=>!e.dentro&&e.distancia>1.5).length
 const R=curv?1/curv:Infinity
 const gravedad=10*max(0,pAbs-.08)*100+ (R<150?(150-R)/10:0)+flota/5+huecoMax*3+
  (galibo<4.5?(4.5-galibo)*10+galiboMetros/4:0)+doble/4+sinCalle*4+escalon*40+pilasEnVia*5
 filas.push({indice,grupo,nombre,capa,bus,largo:+largo.toFixed(1),hmax:+hmax.toFixed(2),
  pRel:+(pRel*100).toFixed(1),pAbs:+(pAbs*100).toFixed(1),dPend:+(dPend*100).toFixed(2),R:R===Infinity?null:+R.toFixed(0),quiebres,
  flota:+flota.toFixed(1),huecoMax:+huecoMax.toFixed(2),vanoMax:+vanoMax.toFixed(1),
  galibo:galibo===Infinity?null:+galibo.toFixed(2),galiboVia,galiboMetros:+galiboMetros.toFixed(1),pilasEnViaNuevas,
  doble:+doble.toFixed(1),sinCalle,escalon:+escalon.toFixed(3),pilasEnVia,extremos,gravedad:+gravedad.toFixed(1)})
}
filas.sort((a,b)=>b.gravedad-a.gravedad)
const resumen={
 tableros:filas.length,
 pendienteAbs8:filas.filter(f=>f.pAbs>8).length,
 pendienteAbs10:filas.filter(f=>f.pAbs>10).length,
 radioMenor150:filas.filter(f=>f.R!==null&&f.R<150).length,
 conQuiebres:filas.filter(f=>f.quiebres).length,
 flotanMetros:+filas.reduce((n,f)=>n+f.flota,0).toFixed(0),
 tablerosQueFlotan:filas.filter(f=>f.flota>0).length,
 galiboBajo:filas.filter(f=>f.galibo!==null&&f.galibo<4.5).length,
 dobleMetros:+filas.reduce((n,f)=>n+f.doble,0).toFixed(0),
 extremosSinCalle:filas.reduce((n,f)=>n+f.sinCalle,0),
 escalonMax:max(...filas.map(f=>f.escalon)),
 pilasEnVia:filas.reduce((n,f)=>n+f.pilasEnVia,0),
 pilasEnViaNuevas:filas.reduce((n,f)=>n+f.pilasEnViaNuevas,0)
}
console.log(resumen)
const top=Number(arg.top||25)
console.log('gravedad | # | grupo · nombre | largo | hmax | pAbs% | pRel% | dPend% | R | flota m (hueco) | gálibo (vía, m) | doble m | sinCalle | escalón')
for(const f of filas.slice(0,top))console.log([f.gravedad,f.indice,f.grupo+' · '+f.nombre+(f.bus?' (TM)':''),f.largo,f.hmax,f.pAbs,f.pRel,f.dPend,f.R,
 f.flota+' ('+f.huecoMax+')',f.galibo===null?'-':f.galibo+' ('+f.galiboVia+', '+f.galiboMetros+')',f.doble,f.sinCalle,f.escalon].join(' | '))
if(arg.cruces)console.log(JSON.stringify(globalThis.__cruces))
if(arg.json)await writeFile(arg.json,JSON.stringify({resumen,filas},null,1))

// --verificar comprueba sobre la geometría final, después de sincronizar
// TransMilenio, suavizar, redondear las cotas y construir los estribos.
if(arg.verificar){
 const {default:assert}=await import('node:assert/strict')
 const buscar=clave=>{
  const fila=filas.find(f=>V.claveTablero(V.tablerosOriginales[f.indice])===clave)
  assert(fila&&fila.galibo!==null,'Falta el cruce de '+clave)
  assert(fila.pAbs<=12&&fila.dPend<=5,'Rampa con pendiente o quiebre excesivo en '+clave)
  assert.equal(fila.pilasEnViaNuevas,0)
  return fila
 }
 const tm=buscar('Avenida Calle 80|TransMilenio|-4704.93,58.84')
 assert(tm.galibo>=5.5&&tm.galiboMetros===0,'Altura insuficiente sobre la 72')
 const nqs=buscar('NQS · Calle 92|Avenida Carrera 45|-708.59,32.35')
 // La salida del conector aún es baja. Proteger el avance local sin
 // clasificar el cruce como resuelto en el total de gálibos menores a 4,5 m.
 assert(nqs.galibo>=3.26&&nqs.galiboMetros<=7.4,'Empeoró el gálibo del conector')
}
