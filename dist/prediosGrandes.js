// Predios grandes: Escuela Militar José María Córdova, parque y estadio Olaya Herrera y Zona Franca de Bogotá.
// Las plantas, los estilos y los linderos llegan de prediosGrandesDatos.js (source/predios/prediosGrandes.py); las rejas
// y las porterías corrientes, de source/predios/cerramientos.
// Tres niveles: de lejos, muro y cubierta; a media distancia, una franja de ventanas por piso; de cerca, cada
// ventana. Marcos y antepechos sólo en las caras que dan a la calle.
import {borde,desde,entre,herramientas,horario} from './nacional.js'
import {cancha,explanada} from './predioPolicia.js'
import {tools} from './parquesSalitre.js'
import {cargarPagina} from './relieve.js'
import {aLinea,cota,cubierta,dentro,mezcla,recortar} from './prediosGrandesPiezas.js'
import * as D from './prediosGrandesDatos.js'
import {dibujarEscuela,murosEscuela,libreEscuela,plazoleta,entrada} from './prediosGrandesEscuela.js'
import {dibujarOlaya,murosOlaya,libreOlaya} from './prediosGrandesOlaya.js'
import {bodega,dibujarZona,murosZona,ocupadoZona} from './prediosGrandesZona.js'
const {hypot,floor,max,min}=Math
const vidrio='#3c484c',LAD='ladrilloFoto'
export const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
// ---------- Estilos ----------
// c: muro. m: material. v: [ancho, alto, antepecho, módulo] de la ventana. zoc: [alto, color]. techo: agua, dos, boveda,
// plano o punta. tc: color de cubierta. al: alza (pendiente). piso: alto de cada piso. alero: color del cielo raso.
const estilos={
 cuartel:{c:'#e7e4da',v:[1.7,1.35,.95,2.9],zoc:[.85,'#a4583f'],techo:'agua',tc:'#96533c',al:.4,piso:3.3,alero:'#33584a'},
 rojo:{c:'#e4ddcf',v:[1.8,1.2,1.4,3.4],zoc:[.9,'#a4583f'],techo:'agua',tc:'#9c3f35',al:.3,piso:3.6,alero:'#7a322b'},
 nave:{c:'#a9604a',m:LAD,v:[2.6,1,3.6,5.2],techo:'dos',tc:'#858781',al:.16,piso:6,alero:'#6d6f6b'},
 boveda:{c:'#a9604a',m:LAD,v:[3,1.4,3.4,5.4],techo:'boveda',tc:'#c3c8c8',piso:4.4,alero:'#8f9594'},
 capilla:{c:'#9f5a43',m:LAD,techo:'dos',tc:'#96503b',al:.55,piso:8.4,alero:'#7d4332'},
 aula:{c:'#a35741',m:LAD,v:[1.1,3.2,1.2,4],techo:'punta',tc:'#a2453b',piso:6.4,alto:3.4,alero:'#7a322b'},
 casino:{c:'#e9e7df',v:[2.5,1.6,.95,2.9],zoc:[.9,'#a4583f'],techo:'agua',tc:'#96533c',al:.36,piso:3.6,alero:'#33584a'},
 alcazar:{c:'#ebe8de',v:[1.7,1.9,.9,3.1],zoc:[1,'#a4583f'],techo:'agua',tc:'#914b36',al:.42,piso:4.3,alero:'#33584a'},
 taquilla:{c:'#b3443a',v:[1.6,1,1.2,3.4],zoc:[.5,'#e2ded3'],techo:'plano',tc:'#a89a8c',piso:3.4,alero:'#7a322b'},
 quiosco:{c:'#3f7d62',v:[1.8,1,1.1,3],techo:'plano',tc:'#6f8f80',piso:2.7,alero:'#2f5f4b'},
 porteria:{c:'#ecebe5',v:[1.7,1.2,1.15,2.6],zoc:[1.1,'#a9593f'],techo:'agua',tc:'#8f5a45',al:.42,piso:3.3,alero:'#33584a'}
}
const sitios={
 // calle: tramo del lindero que da a la Avenida Calle 80 y a la Carrera 50 (en el juego, Avenida Carrera 50).
 escuela:{...D.escuela,dibujar:dibujarEscuela,muros:murosEscuela,libre:libreEscuela,calle:D.escuela.contorno.slice(11,27),pisos:[[undefined,plazoleta]],despejes:[plazoleta,entrada]},
 olaya:{...D.olaya,dibujar:dibujarOlaya,muros:murosOlaya,libre:libreOlaya,calle:[...D.olaya.contorno,D.olaya.contorno[0]]},
 zona:{...D.zona,edificio:bodega,dibujar:dibujarZona,muros:murosZona,ocupado:ocupadoZona,libre:()=>true}
}

// ---------- Datos de cada celda ----------
const lista=Object.values(sitios),porCelda=new Map(),propios=new Map(),retirados=new Set()
for(const s of lista){
 for(const id of s.celdas)porCelda.set(id,[...porCelda.get(id)??[],s])
 for(const e of s.edificios){if(e[1])propios.set(e[1],e);(s.porCelda??={})[e[0]]??=[];s.porCelda[e[0]].push(e)}
 for(const i of s.quitar)retirados.add(i)
}
export const celdasPredios=[...porCelda.keys()]
export const sustituye=id=>propios.has(id)
export const huellasNacional=id=>propios.has(id)?[propios.get(id)[4]]:undefined
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
const caja=id=>{const [i,j]=id.split('_').map(Number);return [i*256-128,i*256+128,j*256-243,j*256+13]}
// Tramos de una línea que caen dentro de la celda.
export function cortar(l,[a,b,c,d]){
 const out=[];let t=[]
 for(let i=1;i<l.length;i++){
  const p=l[i-1],q=l[i];let u=0,v=1
  for(const [k,lo,hi] of [[0,a,b],[1,c,d]]){const g=q[k]-p[k];if(!g){if(p[k]<lo||p[k]>=hi)u=2;continue}const m=(lo-p[k])/g,n=(hi-p[k])/g;u=max(u,min(m,n));v=min(v,max(m,n))}
  if(u>=v){if(t.length>1)out.push(t);t=[];continue}
  if(!t.length)t.push(entre(p,q,u))
  t.push(entre(p,q,v))
  if(v<1){out.push(t);t=[]}
 }
 if(t.length>1)out.push(t)
 return out
}
export function arboladoOnce(id,d){
 for(const s of porCelda.get(id)??[]){
  if(d[2].some(z=>z[3]===s))continue
  const lados=caja(id),mio=(x,z)=>dentro(s.contorno,x,z)
  d[1]=d[1].filter(p=>!retirados.has(p[0]))
  // Prados, sendas y canchas sueltos del mapa: van un prado continuo y lo que se ve en la aérea.
  d[2]=d[2].filter(([t,r])=>{if(!r.length||!(s.quita??[1,2,4,6,8]).includes(t))return true;const x=r.reduce((a,p)=>a+p[0],0)/r.length,z=r.reduce((a,p)=>a+p[1],0)/r.length;return !mio(x,z)})
  const r=s.pasto===false?[]:recortar(s.contorno,lados)
  d[2].push([1,r,'mapa',s])
  for(const [w,l] of s.vias??[])for(const t of cortar(l,lados))d[0].push([w*50,0,'Vía de servicio',t,0])
  for(const [m,l] of s.pisos??[]){const q=recortar(l,lados);if(q.length>2)d[2].push([5,q,m,s])}
  for(const q of s.prados??[]){const m=recortar(q,lados);if(m.length>2)d[2].push([1,m,undefined,s])}
  for(const [,l] of s.sendas??[])for(const t of cortar(l,lados))d[2].push([6,t,undefined,s])
  if(r.length){const previo=d[0].sinAnden;d[0].sinAnden=(x,z)=>previo?.(x,z)||mio(x,z);d[0].tonoPasto=0x99d49d}
  d[3]=d[3].filter(([x,z])=>(s.pasto===false?!s.ocupado(x,z):!mio(x,z))&&!s.despejes?.some(q=>dentro(q,x,z)))
  for(const a of s.arboles)if(celdaDe(a)===id&&(s.libre(a)||dentro(s.despejes?.[0]??[],...a)))d[3].push([...a])
 }
}
// Patios de asfalto y recebo: el piso base de la celda los pinta por bloques, sin caras de más.
export const patioAsfalto=id=>(porCelda.get(id)??[]).flatMap(s=>s.patios?.map(([m,q])=>[5,q,m])??[])
export function murosInstitucionales(id,poner){
 for(const s of porCelda.get(id)??[]){
  const pon=(x,z,...r)=>{if(celdaDe([x,z])===id)poner(x,z,...r)}
  s.muros(pon)
  // Los edificios que Catastro no trae chocan por sus rectángulos.
  for(const e of s.edificios)if(!e[1])for(const q of e[5]){const g=borde(q[0],q[1]),w=hypot(q[2][0]-q[1][0],q[2][1]-q[1][1]);pon(...entre(q[0],q[2],.5),g.largo,w,Math.atan2(g.uz,g.ux))}
 }
}

// ---------- Edificios ----------
const lados=p=>p.map((a,i)=>borde(a,p[(i+1)%p.length]))
function* edificio(k,[,,nombre,pisos,planta,cubiertas,placas],s){
 const e=estilos[nombre],r=horario(planta),y=cota(k,r),n=k.n,H=e.piso*(e.techo==='dos'||e.techo==='punta'?1:pisos),q=e.techo==='dos'||e.techo==='punta'?1:pisos
 let turno=0
 for(const g of lados(r)){
  if(g.largo<.3)continue
  const L=g.largo,calle=n===2&&aLinea(desde(g,L/2,1),s.calle)<42
  k.paño(g,0,L,y-2,H+2,e.c,e.m)
  if(e.zoc&&n&&L>1)k.paño(g,0,L,y-2,e.zoc[0]+2,e.zoc[1],calle?LAD:'solid',.04)
  if(!e.v||L<2.4)continue
  const [w,h,a,m]=e.v
  if(n<2){
   if(n)for(let f=0;f<q;f++)k.paño(g,.7,L-.7,y+f*e.piso+a,h,mezcla(e.c,vidrio,min(.8,w/m)),'solid',.05)
   continue
  }
  const c=max(1,floor((L-.8)/m)),paso=L/c
  for(let f=0;f<q;f++){
   const b=y+f*e.piso+a
   if(calle&&f)k.paño(g,.3,L-.3,b-a-.1,.22,'#cfcabd','solid',.06)
   for(let i=0;i<c;i++){
    const u=(i+.5)*paso
    if(calle){k.paño(g,u-w/2-.12,u+w/2+.12,b-.12,h+.24,'#f1efe8','solid',.06);k.paño(g,u-w/2,u+w/2,b,h,vidrio,'glass',.09);k.paño(g,u-.035,u+.035,b,h,'#f1efe8','solid',.11)}
    else k.paño(g,u-w/2,u+w/2,b,h,vidrio,'solid',.05)
    if(++turno%24===0)yield
   }
  }
 }
 yield
 yield* cubierta(k,e,r,cubiertas,y+H,placas)
}
export function* dibujar(b,t,n,d,altura,T){
 const suelo=tools(b,altura,T,n),k={...herramientas(b,altura,T),n,T}
 for(const s of porCelda.get(t.id)??[]){
  for(const e of s.porCelda?.[t.id]??[]){yield* (s.edificio??edificio)(k,e,s,edificio);yield}
  yield* s.dibujar(k,suelo,t.id,s,{cancha,explanada,estilos})
 }
}
export {parqueaderosZona as parqueaderos} from './prediosGrandesZona.js'
