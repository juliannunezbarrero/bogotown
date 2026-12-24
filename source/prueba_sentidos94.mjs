import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {enCarrilTM} from '../dist/carrilTM.js'
import {hueco94,offset94} from '../dist/hundido.js'
import {plano94} from '../dist/ramales94.js'
import {viasTransito94} from '../dist/sentidos94.js'

const sectores=['-3_0','-3_-1','-2_0','-2_-1','-2_-2','-1_0','-1_-1','-1_-2','-1_-3','0_-1']
const datos=await Promise.all(sectores.map(async id=>{
 const comprimido=await readFile(new URL(`../dist/ciudad/${id}.bin`,import.meta.url))
 const [vias]=JSON.parse(gunzipSync(comprimido))
 return [vias.map(([ancho,tipo,nombre,eje,sentido])=>
  [ancho,tipo,nombre,eje.map(p=>p.map(v=>v/10)),sentido])]
}))
assert.equal(Array.from(viasTransito94([])).length,0)
const corregidas=Array.from(viasTransito94(datos))
assert.ok(corregidas.some(via=>datos[0][0].includes(via)),'Los ejes fuera del deprimido conservan su referencia')

const clave=([x,z])=>`${Math.round(x*10)},${Math.round(z*10)}`
const nodos=new Map(),tramos=[]
function nodo(p){
 const k=clave(p)
 if(!nodos.has(k))nodos.set(k,{p,in:[],out:[]})
 return nodos.get(k)
}
for(const [,,,eje,unico,subterraneo] of corregidas){
 if(subterraneo)assert.equal(unico,1,'Toda arista del deprimido tiene un solo sentido')
 for(let i=1;i<eje.length;i++){
  const a=nodo(eje[i-1]),b=nodo(eje[i])
  const dx=b.p[0]-a.p[0],dz=b.p[1]-a.p[1],l=Math.hypot(dx,dz)
  assert.ok(l>=.05,`Segmento degenerado en ${a.p}`)
  const [x,z]=a.p
  if(enCarrilTM(x+.18*dx,z+.18*dz)&&enCarrilTM(x+.82*dx,z+.82*dz)){
   assert.ok(!subterraneo,'Una ruta subterránea cae en la troncal reservada')
   continue
  }
  for(const [inicio,fin,sentido] of unico?[[a,b,1]]:[[a,b,1],[b,a,-1]]){
   const tramo={inicio,fin,subterraneo:!!subterraneo,u:sentido*dx/l,v:sentido*dz/l,l}
   inicio.out.push(tramo);fin.in.push(tramo);tramos.push(tramo)
  }
 }
}
const subterraneos=tramos.filter(t=>t.subterraneo)
for(const {inicio,fin,l,u,v} of subterraneos){
 assert.ok(!fin.out.some(t=>t.inicio===fin&&t.fin===inicio),`Contravía desde ${fin.p}`)
 for(let d=.18;d<l-.18;d+=1.25){
  const x=inicio.p[0]+u*d,z=inicio.p[1]+v*d
  assert.ok(hueco94(x,z),`Eje subterráneo fuera de la excavación en ${x},${z}`)
 }
}

const puntosAnillo=plano94.rasantes.filter(([,anillo])=>anillo).flatMap(([, ,puntos])=>puntos)
const marcas=new Set(puntosAnillo.map(clave))
const segmentosAnillo=plano94.rasantes.filter(([,anillo])=>anillo).flatMap(([, ,puntos])=>
 puntos.slice(1).map((b,i)=>[puntos[i],b]))
function cercaDelAnillo([x,z]){
 if(marcas.has(clave([x,z])))return true
 return segmentosAnillo.some(([[a,b],[c,d]])=>{
  const dx=c-a,dz=d-b,t=((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)
  return t>0&&t<1&&Math.hypot(x-a-t*dx,z-b-t*dz)<.17
 })
}
const anillo=subterraneos.filter(({inicio,fin})=>cercaDelAnillo(inicio.p)&&cercaDelAnillo(fin.p))
const porInicio=new Map(anillo.map(t=>[t.inicio,t]))
assert.equal(porInicio.size,anillo.length,'Cada nodo del anillo tiene una sola continuación por la glorieta')
const comienzo=anillo[0].inicio,recorrido=new Set()
let nodoAnillo=comienzo,area=0
do{
 assert.ok(!recorrido.has(nodoAnillo),'El anillo contiene un ciclo parcial')
 recorrido.add(nodoAnillo)
 const siguiente=porInicio.get(nodoAnillo)?.fin
 assert.ok(siguiente,`Discontinuidad del anillo en ${nodoAnillo.p}`)
 area+=nodoAnillo.p[0]*siguiente.p[1]-siguiente.p[0]*nodoAnillo.p[1]
 nodoAnillo=siguiente
}while(nodoAnillo!==comienzo)
assert.equal(recorrido.size,anillo.length)
assert.ok(area<0,'El anillo sigue el sentido antihorario en la vista de planta')

const bocas=plano94.bocas.map((p,i)=>{
 const n=nodos.get(clave(p))
 assert.ok(n,`Falta conectar la boca ${i+1}`)
 assert.equal(n.in.length,1,`Continuidad antes de la boca ${i+1}`)
 assert.equal(n.out.length,1,`Continuidad después de la boca ${i+1}`)
 assert.notEqual(n.in[0].subterraneo,n.out[0].subterraneo,`Cambio de rasante en la boca ${i+1}`)
 assert.ok(Math.abs(offset94(...n.p,0,-5.8))<.04,`La boca ${i+1} debe llegar a ras`)
 return n
})
const conjuntoBocas=new Set(bocas)
for(const n of nodos.values()){
 const vecinos=[...n.in,...n.out]
 if(vecinos.some(t=>t.subterraneo)){
  assert.ok(n.in.length&&n.out.length,`Falta continuidad en ${n.p}`)
  if(vecinos.some(t=>!t.subterraneo))
   assert.ok(conjuntoBocas.has(n),`Cambio de nivel fuera de una boca en ${n.p}`)
 }
}

// El conector a la Carrera 19 pasa sobre el ramal de Calle 94 en este cruce.
function tramo(a,b){
 const inicio=nodos.get(clave(a)),fin=nodos.get(clave(b))
 const t=inicio?.out.find(t=>t.fin===fin)
 assert.ok(t,`Falta el tramo de ${a} a ${b}`)
 return t
}
const arriba=tramo([-374.1,-308.6],[-340.2,-349.2])
const abajo=tramo([-359.8,-315.8],[-369.3,-313.5])
assert.ok(!arriba.subterraneo&&abajo.subterraneo)
const [x,z]=arriba.inicio.p,[X,Z]=abajo.inicio.p
const d=((X-x)*abajo.v-(Z-z)*abajo.u)/(arriba.u*abajo.v-arriba.v*abajo.u)
assert.ok(d>0&&d<arriba.l)
const cruce=[x+d*arriba.u,z+d*arriba.v]
assert.ok(!nodos.has(clave(cruce)), 'El cruce de los ejes ocurre entre nodos')
assert.equal(offset94(...cruce,0,0),0)
assert.ok(offset94(...cruce,0,-5.8)<-4)

// Los índices siguen el orden de las bocas en el plano. Cada entrada permite
// un subconjunto de salidas según su posición y sus conexiones con el anillo.
const rutas=new Map([[1,[0,3,5]],[2,[0,3,5,6,7]],[4,[0,3,5]],[8,[0,3,5]],[9,[6]]])
const recorridos=new Set(),salidasAlcanzadas=new Set()
for(const [i,boca] of bocas.entries()){
 const acceso=boca.out[0].subterraneo
 assert.equal(acceso,rutas.has(i),`Sentido incorrecto en boca ${i+1}`)
 if(!acceso)continue
 const vistos=new Set(),alcanzadas=[]
 const pendientes=[boca.out[0]]
 while(pendientes.length){
  const tramo=pendientes.pop()
  if(vistos.has(tramo))continue
  vistos.add(tramo);recorridos.add(tramo)
  const {fin}=tramo
  if(conjuntoBocas.has(fin)){
   alcanzadas.push(bocas.indexOf(fin));salidasAlcanzadas.add(fin)
  }
  for(const t of fin.out){
   const dot=tramo.u*t.u+tramo.v*t.v
   if(t.subterraneo&&t.fin!==tramo.inicio&&dot>=-.22)pendientes.push(t)
  }
 }
 assert.deepEqual(alcanzadas.sort((a,b)=>a-b),rutas.get(i),`Salidas por el deprimido desde la boca ${i+1}`)
}
assert.equal(recorridos.size,subterraneos.length,'Todos los ramales reciben tráfico de un acceso')
assert.equal(salidasAlcanzadas.size,bocas.length-rutas.size,'Todas las salidas son alcanzables')

console.log({anillo:anillo.length,tramosSubterraneos:subterraneos.length,entradas:rutas.size,salidas:salidasAlcanzadas.size})
