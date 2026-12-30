// Rampas y orejas de los intercambios que OSM no marca como puente.
//
//   node source/accesos_viales.mjs     (reescribe dist/accesosViales.js)
//   node source/rasante_tableros.mjs   (siempre después: les da la cota)
//
// OSM sólo marca con bridge=yes la losa sobre los apoyos. viaductos.py bajaba
// a ras en ese punto y quedaban dos defectos:
//  1. En la Autopista con 116 la losa tocaba el piso sobre la glorieta
//     occidental y sobre la oreja oriental, que en la calle pasan por debajo.
//     Aquí el eje sigue por las rampas hasta donde se separan los enlaces.
//  3. La Carrera 50 sobre la Calle 26 no salía: viaductos.py sólo mira a 2.900 m del
//     origen. Son dos losas gemelas de cuatro carriles, con sus rampas.
//  2. En la 170, la 183 y la 80 con Boyacá las orejas quedaban planas y
//     terminaban contra la losa a 6 m de altura. Aquí son rampas propias que
//     suben desde la paralela y entregan a la cota del tablero.
// Ejes de source/datos/enlaces_osm.json (identificadores OSM).
import {readFile,writeFile} from 'node:fs/promises'
import {existsSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {sectorUrbano} from '../dist/urbana.js'
import {sectoresNorte} from '../dist/extensionNorte.js'
import {tableros as base} from '../dist/tableros.js'
import {tablerosTitan} from '../dist/titanVial.js'
import {tablerosPortalNorte} from '../dist/portalVial.js'

const {ceil,floor,hypot,max,min,round}=Math
globalThis.fetch=async p=>new Response(await readFile(new URL('../dist/'+String(p).split('?')[0],import.meta.url)))
const {altura,cargarPagina,cargarRelieve}=await import('../dist/relieve.js')
await cargarRelieve()
for(const [x,z] of [[-2190,5700],[-2240,5790],[-2300,5900]])await cargarPagina(x,z)
const osm=JSON.parse(await readFile(new URL('datos/enlaces_osm.json',import.meta.url)))
const igual=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])<.05
function cadena(ids){
 const r=[]
 for(const id of ids){
  const {eje}=osm[id]
  if(r.length&&!igual(r.at(-1),eje[0]))throw Error('No empalma '+id)
  r.push(...eje.slice(r.length?1:0))
 }
 return r
}
function medir(eje){
 const s=[0]
 for(let i=1;i<eje.length;i++)s.push(s[i-1]+hypot(eje[i][0]-eje[i-1][0],eje[i][1]-eje[i-1][1]))
 return s
}
function enEje(eje,s,d){
 let i=1
 while(i<eje.length-1&&s[i]<d)i++
 const t=(d-s[i-1])/(s[i]-s[i-1])
 return [eje[i-1][0]+(eje[i][0]-eje[i-1][0])*t,eje[i-1][1]+(eje[i][1]-eje[i-1][1])*t]
}
function cerca(eje,x,z){
 let d=Infinity,s=0,acum=0
 for(let i=1;i<eje.length;i++){
  const [a,b]=eje[i-1],u=eje[i][0]-a,v=eje[i][1]-b,L=hypot(u,v)||1e-9
  const t=max(0,min(1,((x-a)*u+(z-b)*v)/(L*L))),e=hypot(x-a-u*t,z-b-v*t)
  if(e<d){d=e;s=acum+t*L}
  acum+=L
 }
 return [d,s]
}
const suave=t=>{t=max(0,min(1,t));return t*t*(3-2*t)}
const mm=v=>round(v*1000)/1000

// Calzadas del juego, como las lee ciudad.js.
const sectores=new Map(),arboles=new Map()
function sector(id){
 if(!sectores.has(id)){
  const [i,j]=id.split('_').map(Number)
  const f=new URL('../dist/ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':'')+id+'.bin',import.meta.url)
  const d=existsSync(f)?JSON.parse(gunzipSync(readFileSync(f))):[[],,,[]]
  sectores.set(id,d[0]);arboles.set(id,d[3])
 }
 return sectores.get(id)
}
function sectoresDe(eje){
 const ids=new Set()
 for(const [x,z] of eje)for(const a of [-1,0,1])for(const b of [-1,0,1])ids.add((floor((x+128)/256)+a)+'_'+(floor((z+243)/256)+b))
 return [...ids]
}

// Avenida Calle 116 sobre la Autopista: una estructura con dos calzadas.
// La losa va un poco más angosta que la calle para que quepa la ciclorruta entre las dos calzadas.
// Los primeros metros van a ras: ahí se separan los enlaces que siguen al lado (enlaces116.mjs).
const L116=6.25,rampa116=112,ras116=14
function calzada116(ids,inicial){
 const eje=cadena(ids),s=medir(eje),L=s.at(-1),n=ceil(L/3.8),puntos=[]
 for(let k=0;k<=n;k++){
  const d=L*k/n,[x,z]=enEje(eje,s,d),orilla=suave(min(d,L-d)/30)
  puntos.push([mm(x),mm(z),k&&k<n?mm(L116*suave((min(d,L-d)-ras116)/(rampa116-ras116))):0,mm(3.6-.3*orilla)])
 }
 const vieja=base.find(t=>t[0]==='Avenida Calle 116'&&t[7][0][0]===inicial)
 if(!vieja)throw Error('Falta el tablero '+inicial)
 return {eje,clave:'Avenida Calle 116|Avenida Calle 116|'+vieja[7][0][0]+','+vieja[7][0][1],
  tablero:['Avenida Calle 116','Avenida Calle 116',2,3.3,1,false,true,puntos,[]]}
}
// La ciclorruta sube por la mitad, como parte del puente: una losa que llena el espacio entre las dos calzadas, a su altura.
// Valor 3 en los bordes: sin baranda propia, la separan los muros de las calzadas. En las puntas sigue el sendero del separador.
function ciclo116([a,b]){
 const A=a.tablero[7],B=b.tablero[7],puntos=[]
 for(const [x,z,h,w] of A){
  let m=null
  for(let i=1;i<B.length;i++){
   const [c,d,H,W]=B[i-1],[e,f,g,q]=B[i],u=e-c,v=f-d,t=max(0,min(1,((x-c)*u+(z-d)*v)/(u*u+v*v||1))),D=hypot(x-c-u*t,z-d-v*t)
   if(!m||D<m.D)m={D,x:c+u*t,z:d+v*t,h:H+(g-H)*t,w:W+(q-W)*t}
  }
  const alto=(h+m.h)/2
  puntos.push([mm((x+m.x)/2),mm((z+m.z)/2),mm(alto),mm(1.18+(m.D/2-max(w,m.w)-.17-1.18)*suave(alto/.25)),3])
 }
 const uno=puntos.findIndex(p=>p[2]>.01),otro=puntos.findLastIndex(p=>p[2]>.01),r=puntos.slice(uno-1,otro+2)
 r[0][2]=r.at(-1)[2]=0;r[0][3]=r.at(-1)[3]=1.18
 return ['Avenida Calle 116','Ciclorruta central',1,1.18,1,false,true,r,[]]
}
const reemplazos=[calzada116([89439183,29979599,29979596],-1296.05),calzada116([89986481,24234035,1333094050],-1445.81)]

// Oreja de la NQS con 92: sube, salta sobre el enlace de la 92 y vuelve al
// piso antes de pasar bajo la NQS elevada. OSM sólo marca la curva del medio.
const lazo92=(()=>{
 const vieja=base.find(t=>t[0]==='NQS · Calle 92'&&t[1]==='Enlace vial'&&hypot(t[7][0][0]+650.18,t[7][0][1]-286.61)<.1)
 if(!vieja)throw Error('Falta el lazo de la 92')
 const eje=cadena([24730522,661062292,390463524]),s=medir(eje),a=14,b=170,cruce=81,alto=5.15,ac=12
 const n=ceil((b-a)/3.6),puntos=[]
 const subida=(d,D)=>{const g=alto/(D-ac);return d<ac?g*d*d/(2*ac):d>D-ac?alto-g*(D-d)**2/(2*ac):g*(d-ac/2)}
 for(let k=0;k<=n;k++){
  const d=a+(b-a)*k/n,[x,z]=enEje(eje,s,d)
  puntos.push([mm(x),mm(z),k&&k<n?mm(d<cruce-5?subida(d-a,cruce-5-a):d>cruce+5?subida(b-d,b-cruce-5):alto):0,2.4])
 }
 return {eje,s,a,b,clave:'NQS · Calle 92|Enlace vial|'+vieja[7][0][0]+','+vieja[7][0][1],tablero:['NQS · Calle 92','Enlace vial',1,2.4,1,false,true,puntos,[]]}
})()

// Avenida Carrera 50 sobre la Calle 26. La 26 y TransMilenio pasan a nivel entre
// los metros `a` y `b` de cada losa; la cota se fija en absoluto y se resta el
// terreno, que baja casi dos metros hacia el sur.
const cruce50=[['calzada occidental',[1016732854,24021989,1014466121],62,164],['calzada oriental',[1014466120,89755114,1016732853],66,165]].map(([lado,ids,a,b])=>{
 const eje=cadena(ids),s=medir(eje),L=s.at(-1),n=ceil(L/3.8),alto=7.35
 const suelo=d=>altura(...enEje(eje,s,d)),A=suelo(0),B=suelo(L),puntos=[]
 for(let k=0;k<=n;k++){
  const d=L*k/n,[x,z]=enEje(eje,s,d),y=d<a?A+(alto-A)*suave(d/a):d>b?B+(alto-B)*suave((L-d)/(L-b)):alto
  puntos.push([mm(x),mm(z),k&&k<n?mm(max(0,y-suelo(d))):0,6.2])
 }
 return {eje,s,a:0,b:L,tablero:['Carrera 50 · Calle 26','Avenida Carrera 50, '+lado,4,6.2,1,false,true,puntos,[]]}
})

// Orejas: [nombre, vías OSM en el sentido de circulación, extremo bajo (0 al
// comienzo, 1 al final), nodo desde el que ya puede subir].
const madres=[...tablerosPortalNorte,...tablerosTitan].filter(t=>!t[5])
const orejas=[
 ['Calle 170 · oreja nororiental',[25123212],0],
 ['Calle 170 · oreja suroriental',[25123214],1],
 ['Calle 170 · oreja noroccidental',[25123219],1],
 ['Calle 170 · oreja suroccidental',[25123220],0,5],
 ['Calle 183 · enlace nororiental',[43325417],1,5],
 ['Calle 183 · oreja noroccidental',[42141634],1],
 ['Calle 183 · enlace noroccidental',[28302006,1017947680],0],
 ['Calle 183 · oreja suroccidental',[41012755],0],
 ['Calle 183 · enlace suroccidental',[72908307],1],
 ['Calle 80 · oreja noroccidental',[24170738],1],
 ['Calle 80 · oreja suroccidental',[905128060,372378013],0],
].map(([nombre,ids,bajo,nodo])=>{
 let eje=cadena(ids)
 if(bajo)eje.reverse()
 const s=medir(eje),L=s.at(-1),fin=eje.at(-1)
 const madre=madres.reduce((m,t)=>cerca(t[7],...fin)[0]<cerca(m[7],...fin)[0]?t:m)
 if(cerca(madre[7],...fin)[0]>1)throw Error(nombre+' no llega a su tablero')
 const propias=[],otras=[]
 for(const id of sectoresDe(eje))for(const v of sector(id)){
  const p=v[3].map(([x,z])=>[x/10,z/10])
  if(v[2]!=='TransMilenio'&&p.every(q=>cerca(eje,...q)[0]<.35)&&p.some(q=>cerca(eje,...q)[1]>1&&cerca(eje,...q)[1]<L-1||p.length===2))propias.push([id,v,p])
  else otras.push([v[0]/100,p])
 }
 if(!propias.length)throw Error(nombre+' sin calzada')
 const carriles=osm[ids[0]].carriles,ancho=max(2.4,...propias.map(q=>q[1][0]/100))
 // El pie empieza donde la calzada ya salió de la vía de la que se desprende.
 let pie=nodo?(bajo?L-medir(cadena(ids))[nodo]:s[nodo]):4
 while(pie<L*.5&&otras.some(([w,p])=>cerca(p,...enEje(eje,s,pie))[0]<w+ancho+.35))pie+=.5
 pie=round(pie*2)/2+2
 // Termina cuando toda su sección está dentro del tablero.
 const borde=q=>madre[7].reduce((m,e)=>hypot(e[0]-q[0],e[1]-q[1])<hypot(m[0]-q[0],m[1]-q[1])?e:m)[3]??madre[3]
 let tope=L-.5
 while(tope>pie){const q=enEje(eje,s,tope-.5);if(cerca(madre[7],...q)[0]>borde(q)-ancho-.1)break;tope-=.5}
 const n=ceil((tope-pie)/3.6),alto=6,puntos=[]
 for(let k=0;k<=n;k++){
  const [x,z]=enEje(eje,s,pie+(tope-pie)*k/n)
  puntos.push([mm(x),mm(z),mm(alto*suave(k/n)),mm(ancho)])
 }
 if(bajo)puntos.reverse()
 return {nombre,eje,s,L,pie,tope,bajo,propias,
  tablero:['Orejas',nombre,carriles,mm(ancho),1,false,true,puntos,[]]}
})

// Niveles: la calzada original de cada tramo cubierto no se pinta a ras. Las
// de las orejas se parten en el pie de la rampa.
const niveles={}
const clave=v=>`${v[0]}/${v[1]}/${v[3][0]}/${v[3].at(-1)}`
for(const {eje} of reemplazos)for(const id of sectoresDe(eje))for(const v of sector(id)){
 if(v[2]==='Avenida Calle 116'&&v[3].every(([x,z])=>cerca(eje,x/10,z/10)[0]<.35))(niveles[id]??={})[clave(v)]=0
}
for(const {eje} of cruce50)for(const id of sectoresDe(eje))for(const v of sector(id)){
 if(v[2]==='Avenida Carrera 50'&&v[3].every(([x,z])=>cerca(eje,x/10,z/10)[0]<.35))(niveles[id]??={})[clave(v)]=0
}
for(const id of sectoresDe(lazo92.eje))for(const v of sector(id)){
 const {eje,s,a,b}=lazo92,q=v[3].map(([x,z])=>cerca(eje,x/10,z/10))
 if(q.some(([e])=>e>.35)||q.every(([,d])=>d<a)||q.every(([,d])=>d>b))continue
 const d=q.map(([,d])=>d),c=[a,b].find(c=>min(...d)<c-.5&&max(...d)>c+.5)
 if(c===undefined){(niveles[id]??={})[clave(v)]=0;continue}
 const sube=d[0]<d.at(-1),i=d.findIndex(e=>sube?e>c:e<c),[x,z]=enEje(eje,s,c).map(v=>round(v*10))
 ;(niveles[id]??={})[clave(v)]=[i,x,z,sube===(c===a)?1:0]
}
for(const o of orejas){
 const corte=enEje(o.eje,o.s,o.pie).map(v=>round(v*10))
 for(const [id,v,p] of o.propias){
  const d=p.map(q=>cerca(o.eje,...q)[1]),lo=min(...d),hi=max(...d)
  if(hi<=o.pie+.5)continue
  if(lo>=o.pie-.5){(niveles[id]??={})[clave(v)]=0;continue}
  // Índice del primer punto que queda después del corte, en el orden de la vía.
  const sube=d[0]<d.at(-1),i=d.findIndex(q=>sube?q>o.pie:q<o.pie)
  ;(niveles[id]??={})[clave(v)]=[i,corte[0],corte[1],sube?1:0]
 }
}
// Árboles del inventario que quedarían dentro de la rampa o con la copa encima.
const talados={}
for(const [eje,margen] of [...[...reemplazos,lazo92].map(q=>[q.tablero[7],1.2]),...cruce50.map(q=>[q.tablero[7],4.6]),...orejas.map(o=>[o.tablero[7],2.6])]){
 for(const id of sectoresDe(eje)){
  sector(id)
  for(const [x,z] of arboles.get(id)??[])if(cerca(eje,x/10,z/10)[0]<eje[floor(eje.length/2)][3]+margen)(talados[id]??=new Set()).add(x/10+','+z/10)
 }
}
const J=v=>JSON.stringify(v)
let r='// Generado por source/accesos_viales.mjs. Metros del juego; niveles en decímetros.\n'
r+="import {tablerosPortalNorte} from './portalVial.js'\nimport {tablerosTitan} from './titanVial.js'\n"
r+='// Tableros que reemplazan a los de tableros.js, con sus rampas completas.\nexport const reemplazos={\n'
r+=[...reemplazos,lazo92].map(q=>J(q.clave)+':'+J(q.tablero)).join(',\n')+'\n}\n'
r+='// Rampas de las orejas que suben hasta un tablero.\nexport const tablerosOrejas=[\n'+orejas.map(o=>J(o.tablero)).join(',\n')+'\n]\n'
r+='// Losas que tableros.js no trae.\nexport const tablerosNuevos=[\n'+[...cruce50.map(o=>o.tablero),ciclo116(reemplazos)].map(J).join(',\n')+'\n]\n'
r+='// Calzadas cubiertas por esos tableros: 0, entera; [i,x,z,sube], partida en x,z.\nconst niveles='+J(niveles)+'\n'
r+='// Árboles del inventario dentro de una rampa.\nconst talados='+J(Object.fromEntries(Object.entries(talados).map(([k,v])=>[k,[...v]])))+'\n'
r+=`// Postes, señales y mobiliario no van dentro de la huella de estos tableros.
const huellas=[...Object.values(reemplazos),...tablerosOrejas,...tablerosNuevos,...tablerosPortalNorte,...tablerosTitan.filter(t=>!t[5])].map(t=>{
 const xs=t[7].map(p=>p[0]),zs=t[7].map(p=>p[1])
 return [t,Math.min(...xs)-10,Math.min(...zs)-10,Math.max(...xs)+10,Math.max(...zs)+10]
})
// Los del borde sí se conservan: alumbran la rampa y sus enlaces.
export function bajoAcceso(x,z){
 return huellas.some(([t,a,b,c,d])=>x>a&&x<c&&z>b&&z<d&&t[7].some(([X,Z,h,w],i,e)=>{
  if(!i||Math.max(h,e[i-1][2])<.3)return false
  const [u,v]=e[i-1],p=X-u,q=Z-v,k=Math.max(0,Math.min(1,((x-u)*p+(z-v)*q)/(p*p+q*q||1)))
  return Math.hypot(x-u-k*p,z-v-k*q)<(w??t[3])+.1
 }))
}
`
r+=`export const arbolesSinRampas=(id,lista)=>talados[id]?lista.filter(([x,z])=>!talados[id].includes(x+','+z)):lista
export function nivelAccesos(vias,id){
 const lista=niveles[id]
 if(!lista)return
 vias.bajoTablero??=bajoAcceso
 for(const via of vias.slice()){
  const [w,k,,p]=via,corte=lista[\`\${w}/\${k}/\${p[0]}/\${p.at(-1)}\`]
  if(corte===undefined)continue
  if(!corte){via[6]=2;continue}
  const [i,x,z,sube]=corte,otra=[...via]
  via[3]=[...p.slice(0,i),[x,z]]
  otra[3]=[[x,z],...p.slice(i)]
  ;(sube?otra:via)[6]=2
  vias.push(otra)
 }
}
`
await writeFile(new URL('../dist/accesosViales.js',import.meta.url),r)
for(const o of orejas)console.log(o.nombre,{L:round(o.L),pie:o.pie,tope:o.tope,w:o.tablero[3],propias:o.propias.length})
console.log('árboles',Object.fromEntries(Object.entries(talados).map(([k,v])=>[k,v.size])))
console.log(Object.fromEntries(Object.entries(niveles).map(([k,v])=>[k,Object.values(v).length])))
