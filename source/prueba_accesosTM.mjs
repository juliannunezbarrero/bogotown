// Camina desde la calle hasta dentro de cada estación con puente, con el MDT real.
//   node source/prueba_accesosTM.mjs [--detalle] [--rutas salida.json]
// Por cada boca: camino más corto sobre los tramos desde las salidas de los dos
// lados, a pasos de 0,16 m; continuidad, pendiente, gálibo, altura libre bajo
// otros tramos y pilas fuera de calzadas, carriles y estaciones.
import assert from 'node:assert/strict'
import {readFile,writeFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
import {pasarelas} from '../dist/pasarelas.js'
import {nivelPasarela} from '../dist/perfilPasarela.js'
import {accesoPasarela,cotaPasarela,datosPasarelas} from '../dist/pasarelasDatos.js'
import {crucesTM,pasarelasTM,ramalesTM,reemplazadasTM} from '../dist/accesosTM.js'
import {contiene,cotaPiso,estacionesTM,pisoTM} from '../dist/pisoTM.js'
import {ferrocarrilPorSector} from '../dist/crucesEspecialesDatos.js'
import {sectorUrbano} from '../dist/urbana.js'
import {rutas} from '../dist/redTM.js'
const {abs,ceil,cos,floor,hypot,max,min,sin}=Math
const detalle=process.argv.includes('--detalle')
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(String(r).split('?')[0],dist)))
await cargarRelieve()
// Límites, en metros y como fracción.
const PASO=.16,RAMPA=.155,ESCALERA=.68,GALIBO=4.95,LIBRE=1.8,CUBIERTA=4.3
const fallas=[],falla=(e,tipo,texto)=>fallas.push({e,tipo,texto})
const bocas=estacionesTM.filter(e=>e.abierta).flatMap(e=>e.entradas.map((q,i)=>({e,q,i}))).filter(b=>b.q[4])
const d2=(p,a,b)=>{
 const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((p[0]-a[0])*u+(p[1]-a[1])*v)/(u*u+v*v||1)))
 return [hypot(p[0]-a[0]-t*u,p[1]-a[1]-t*v),t]
}
// Redes nuevas, y las pasarelas previas vecinas porque completan el camino al otro andén.
const propias=datosPasarelas.filter(p=>pasarelasTM.includes(p)||ramalesTM.some(r=>r[0]===p[0])||p[3].some(([,,q])=>bocas.some(({q:b})=>hypot(q[0][0]-b[0],q[0][1]-b[1])<170)))
const nuevasPiezas=new Set([...pasarelasTM.flatMap(p=>p[3]),...ramalesTM.flatMap(r=>r[2])])
for(const p of propias)for(const [,,q] of p[3])for(const [x,z] of q)await cargarPagina(x,z)
for(const {e} of bocas)for(let x=e.caja[0]-20;x<e.caja[2]+400;x+=380)for(let z=e.caja[1]-20;z<e.caja[3]+400;z+=380)await cargarPagina(min(x,e.caja[2]+20),min(z,e.caja[3]+20))
const puente=pasarelas(T,new T.Scene(),altura)
const tramos=[]
propias.forEach((p,s)=>{
 const acceso=accesoPasarela(p[2]),alto=cotaPasarela(p[2],altura)
 for(const pieza of p[3]){
  const [tipo,ancho,q,pilas]=pieza
  for(let i=1;i<q.length;i++)tramos.push({s,p,tipo,ancho,nueva:nuevasPiezas.has(pieza),a:q[i-1],b:q[i],
   ya:nivelPasarela(q[i-1],alto,acceso,altura),yb:nivelPasarela(q[i],alto,acceso,altura),largo:hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1])})
 }
})
// Pendiente de lo nuevo.
let peorRampa=0,peorEscalera=0
for(const t of tramos)if(t.nueva&&t.largo>.35){
 const m=abs(t.ya-t.yb)/t.largo,e=t.tipo==='steps'
 if(e)peorEscalera=max(peorEscalera,m);else peorRampa=max(peorRampa,m)
 if(m>(e?ESCALERA:RAMPA))falla(t.p[0],'pendiente',`${(m*100).toFixed(1)} % en ${t.tipo} ${t.a.slice(0,2)}`)
}
// Calzadas dibujadas y carriles exclusivos.
const celda=(x,z)=>[floor((x+128)/256),floor((z+243)/256)],ids=new Set()
for(const t of tramos)if(t.nueva){const [i,j]=celda(...t.a);for(let k=-1;k<2;k++)for(let l=-1;l<2;l++)ids.add((i+k)+'_'+(j+l))}
const calzadas=new Map(),clave=(x,z)=>floor(x/24)+','+floor(z/24)
const anota=(a,b,w,clase)=>{
 const c=[a,b,w,clase]
 for(let i=floor((min(a[0],b[0])-w-2)/24);i<=floor((max(a[0],b[0])+w+2)/24);i++)for(let j=floor((min(a[1],b[1])-w-2)/24);j<=floor((max(a[1],b[1])+w+2)/24);j++){
  const k=i+','+j;if(!calzadas.has(k))calzadas.set(k,[]);calzadas.get(k).push(c)
 }
}
for(const id of ids){
 const [i,j]=id.split('_').map(Number)
 for(const d of ['','norte/','urbana/']){
  if(d==='urbana/'&&!sectorUrbano(i,j))continue
  let datos;try{datos=await readFile(new URL('ciudad/'+d+id+'.bin',dist))}catch{continue}
  if(datos[0]===31)datos=gunzipSync(datos)
  for(const [cm,clase,,q,,,nivel=0] of JSON.parse(datos)[0])if(!(nivel>0||nivel< -1))
   for(let k=1;k<q.length;k++)anota([q[k-1][0]/10,q[k-1][1]/10],[q[k][0]/10,q[k][1]/10],cm/100,clase)
 }
}
for(const r of rutas)for(let k=1;k<r.puntos.length;k++)anota(r.puntos[k-1],r.puntos[k],1.75,'TM')
const calzada=(x,z,m)=>(calzadas.get(clave(x,z))??[]).find(([a,b,w])=>d2([x,z],a,b)[0]<w+m)
// Caminos. Nodos: extremos de tramo; se unen por contacto y altura.
const nodos=[],rejilla=new Map(),k2=(x,z)=>floor(x/4)+','+floor(z/4)
function nodo(x,z,y){
 for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const n of rejilla.get((floor(x/4)+i)+','+(floor(z/4)+j))??[])if(hypot(n.x-x,n.z-z)<.06&&abs(n.y-y)<.08)return n
 const n={x,z,y,v:[]};nodos.push(n);const k=k2(x,z);if(!rejilla.has(k))rejilla.set(k,[]);rejilla.get(k).push(n);return n
}
const une=(a,b)=>{const l=hypot(a.x-b.x,a.z-b.z);if(a!==b){a.v.push([b,l]);b.v.push([a,l])}}
for(const t of tramos){t.A=nodo(t.a[0],t.a[1],t.ya);t.B=nodo(t.b[0],t.b[1],t.yb);une(t.A,t.B)}
for(const n of nodos)n.punta=n.v.length===1
// Tramos a menos de 7 m de recorrido: vueltas y arranques comunes, donde los bordes se tocan.
function cercanos(t,o){
 const cola=[[t.A,0],[t.B,0]],D=new Map()
 while(cola.length){
  const [n,d]=cola.pop();if(d>7||D.get(n)<=d)continue
  if(n===o.A||n===o.B)return true
  D.set(n,d);for(const [m,l] of n.v)cola.push([m,d+l])
 }
 return false
}
// Gálibo sobre calzada, cubiertas de estación y altura libre entre tramos.
let galibo=99,libre=99
const porCelda=new Map()
for(const t of tramos)for(let i=floor((min(t.a[0],t.b[0])-3)/24);i<=floor((max(t.a[0],t.b[0])+3)/24);i++)for(let j=floor((min(t.a[1],t.b[1])-3)/24);j<=floor((max(t.a[1],t.b[1])+3)/24);j++){
 const k=i+','+j;if(!porCelda.has(k))porCelda.set(k,[]);porCelda.get(k).push(t)
}
const vistas=new Set(),una=(k,...f)=>{if(!vistas.has(k)){vistas.add(k);falla(...f)}}
for(const t of tramos)if(t.nueva)for(let i=0,n=max(1,ceil(t.largo/1.2));i<=n;i++){
 const u=i/n,x=t.a[0]+(t.b[0]-t.a[0])*u,z=t.a[1]+(t.b[1]-t.a[1])*u,y=t.ya+(t.yb-t.ya)*u,g=altura(x,z),s=Math.round(x/12)+','+Math.round(z/12)
 const c=calzada(x,z,-.35)
 if(c){
  const h=y-.505-g-.188
  if(h<GALIBO)una('g'+t.p[0]+s,t.p[0],c[3]==='TM'?'gálibo sobre carril TM':'gálibo',`${h.toFixed(2)} m en ${x.toFixed(1)},${z.toFixed(1)} clase ${c[3]} ancho ${c[2]}`)
  else galibo=min(galibo,h)
 }
 if(t.a[3]>0&&t.b[3]>0)continue
 for(const e of estacionesTM)if(x>e.caja[0]&&x<e.caja[2]&&z>e.caja[1]&&z<e.caja[3])for(const p of e.piezas)if(contiene(p.puntos,x,z)){
  const q=p.entrada
  if(q&&hypot(x-q[0],z-q[1])<.6)continue
  const h=y-.505-cotaPiso(e,p,x,z,altura)
  if(h<(p.tipo===5?6.5:CUBIERTA)-.05)una('c'+e.id+s,t.p[0],'atraviesa la estación',`${h.toFixed(2)} m sobre la pieza ${p.i} en ${x.toFixed(1)},${z.toFixed(1)}`)
 }
 for(const o of porCelda.get(clave(x,z))??[]){
  if(o===t)continue
  const [d,v]=d2([x,z],o.a,o.b)
  if(d>o.ancho/2)continue
  const h=o.ya+(o.yb-o.ya)*v-.505-y
  if(h> .2&&h<LIBRE&&o.s===t.s&&!cercanos(t,o))una('l'+t.p[0]+s,t.p[0],'altura libre',`${h.toFixed(2)} m en ${x.toFixed(1)},${z.toFixed(1)}`)
  if(h>=LIBRE)libre=min(libre,h)
 }
}
// Pilas.
let pilas=0
const rieles=Object.values(ferrocarrilPorSector).flat()
const enRiel=(x,z)=>rieles.some(r=>abs(r[0][0]-x)<300&&abs(r[0][1]-z)<300&&r.some((p,i)=>i&&d2([x,z],r[i-1],p)[0]<1.6))
for(const p of propias)for(const pieza of p[3])if(nuevasPiezas.has(pieza))for(const i of pieza[3]){
 const [x,z]=pieza[2][i],c=calzada(x,z,.45);pilas++
 if(c)falla(p[0],'pila en calzada',`${x},${z} ${c[3]}`)
 if(enRiel(x,z))falla(p[0],'pila en la vía férrea',`${x},${z}`)
 if(estacionesTM.some(e=>e.piezas.some(p=>contiene(p.puntos,x,z))))falla(p[0],'pila en estación',`${x},${z}`)
}
// Una punta puede nacer a mitad de otro tramo (ramal sobre tablero previo).
for(const n of nodos)for(const t of porCelda.get(clave(n.x,n.z))??[]){
 if(t.A===n||t.B===n)continue
 const [d,u]=d2([n.x,n.z],t.a,t.b)
 if(d<.4&&abs(t.ya+(t.yb-t.ya)*u-n.y)<.12){une(n,t.A);une(n,t.B)}
}
function corto(desde){
 const D=new Map([[desde,0]]),previo=new Map(),cola=[[0,desde]]
 while(cola.length){
  let i=0;for(let k=1;k<cola.length;k++)if(cola[k][0]<cola[i][0])i=k
  const [d,n]=cola.splice(i,1)[0];if(d>D.get(n))continue
  for(const [m,l] of n.v)if(d+l<(D.get(m)??Infinity)){D.set(m,d+l);previo.set(m,n);cola.push([d+l,m])}
 }
 return [D,previo]
}
const caminos={}
let caminadas=0,recorridas=0,metros=0,mayorSalto=0,mayorEscalon=0;const interiores=[]
for(const {e,q,i} of bocas){
 const nombre=`${e.id}.${i} ${e.nombre}`,en=s=>[q[0]+sin(q[2])*s,q[1]-cos(q[2])*s]
 const [x,z]=en(-.4),pieza=e.piezas[q[5]],y=cotaPiso(e,pieza,x,z,altura),[X,Z]=en(.05)
 // Las dos cotas coinciden y se solapan 0,4 m en planta.
 const h=puente.piso(x,z,y-altura(x,z)),H=pisoTM(x,z,h,altura)
 if(!h||!H||abs(h-H)>.05){falla(nombre,'solape',`puente ${h.toFixed(3)} estación ${H.toFixed(3)}`);continue}
 mayorEscalon=max(mayorEscalon,abs(h-H))
 const meta=nodos.filter(n=>hypot(n.x-q[0],n.z-q[1])<.12&&abs(n.y-y)<.4)[0]
 if(!meta){falla(nombre,'sin punta','');continue}
 const [D,previo]=corto(meta)
 const salidas=[...D.keys()].filter(n=>n.y-altura(n.x,n.z)<.4&&n.punta&&n!==meta).sort((a,b)=>D.get(a)-D.get(b))
 if(!salidas.length){interiores.push({e,q,nombre});continue}
 // Un andén a cada lado del eje de la troncal.
 const lado=n=>(n.x-q[0])*cos(e.a)+(n.z-q[1])*sin(e.a)>0
 const elegidas=[salidas.find(lado),salidas.find(n=>!lado(n))].filter(Boolean)
 let bien=true
 for(const s of elegidas){
  const ruta=[];for(let n=s;n!==meta;n=previo.get(n))ruta.push([+n.x.toFixed(2),+n.z.toFixed(2)])
  ;(caminos[e.id+'.'+i]??=[]).push([...ruta,...[-.4,-2.5].map(en)])
  let n=s,previoH=s.y-altura(s.x,s.z);previoH=puente.piso(s.x,s.z,previoH)
  while(n!==meta&&bien){
   const m=previo.get(n),l=hypot(m.x-n.x,m.z-n.z),k=max(1,ceil(l/PASO))
   for(let j=1;j<=k;j++){
    const x=n.x+(m.x-n.x)*j/k,z=n.z+(m.z-n.z)*j/k
    if(!puente.permite(x,z,previoH)){falla(nombre,'camino',`cortado en ${x.toFixed(1)},${z.toFixed(1)}`);bien=false;break}
    const h=puente.piso(x,z,previoH),ref=n.y+(m.y-n.y)*j/k-altura(x,z)
    mayorSalto=max(mayorSalto,abs(h-previoH))
    if(abs(h-previoH)>.2||abs(h-ref)>.3){falla(nombre,'camino',`salto ${abs(h-previoH).toFixed(2)} desvío ${abs(h-ref).toFixed(2)} en ${x.toFixed(1)},${z.toFixed(1)}`);bien=false;break}
    previoH=h
   }
   metros+=l;n=m
  }
  // Los últimos pasos ya son de la estación: se entra dos metros.
  for(let s=0;s<=2&&bien;s+=PASO){
   const [x,z]=en(-s),b=pisoTM(x,z,previoH,altura)||puente.piso(x,z,previoH)
   if(!b||abs(b-previoH)>.2){falla(nombre,'entrada',`a ${s.toFixed(2)} m`);bien=false}
   previoH=b
  }
  if(bien)recorridas++
 }
 if(bien)caminadas++
 if(elegidas.length<2)interiores.push({e,q,nombre,lado:1})
}
// Bocas que solo salen a la calle por dentro de otra plataforma de la estación.
const porDentro=interiores.filter(b=>!b.lado).map(b=>b.nombre),unLado=interiores.filter(b=>b.lado).map(b=>b.nombre)
const tipos={};for(const f of fallas)tipos[f.tipo]=(tipos[f.tipo]??0)+1
if(detalle)for(const f of fallas)console.log(f.e,'·',f.tipo,'·',f.texto)
console.log({bocas:bocas.length,caminadas,recorridas,porDentro,unLado,km:+(metros/1000).toFixed(1),mayorSalto:+mayorSalto.toFixed(3),mayorEscalon:+mayorEscalon.toFixed(3),
 peorRampa:+(peorRampa*100).toFixed(1),peorEscalera:+(peorEscalera*100).toFixed(1),galibo:+galibo.toFixed(2),libre:+libre.toFixed(2),pilas,reemplazadas:reemplazadasTM.length,cruces:crucesTM?.length,tipos})
const ir=process.argv.indexOf('--rutas');if(ir>0)await writeFile(process.argv[ir+1],JSON.stringify(caminos))
assert.equal(fallas.length,0,'Accesos con fallas; ver --detalle')
