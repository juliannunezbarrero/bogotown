// Zona E de Salitre: edificios en su lote, nada sobre la calzada, cerramientos cerrados salvo en las
// entradas, porterías por donde se pasa y letreros que miran a la calle.
//   node source/prueba_salitreE.mjs   (SALITRE_E=ruta prueba una copia dañada)
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'
import * as T from '../dist/three.module.min.js'
import {sustituye as deSalitre} from '../dist/salitre.js'
import {celdas,porterias} from '../dist/cerramientosDatos.js'
import {compilar,validar} from './predios/cerramientos.mjs'
const raiz=new URL('../',import.meta.url)
const ruta=process.env.SALITRE_E?pathToFileURL(process.env.SALITRE_E):new URL('dist/salitreE.js',raiz)
assert(existsSync(ruta),'Falta el módulo de la zona E')
const m=await import(ruta)
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const aTramo=([x,z],a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-t*u,z-a[1]-t*v)}
const dentro=([x,z],r)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s}
const puntos=(r,paso=1)=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.max(1,Math.ceil(dist(a,b)/paso));return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
const abrir=id=>{const d=JSON.parse(gunzipSync(readFileSync(new URL('dist/ciudad/urbana/'+id+'.bin',raiz))));for(const r of [...d[0].map(v=>v[3]),...d[1].map(e=>e[3]),...d[2].map(z=>z[1])])for(const p of r){p[0]/=10;p[1]/=10}for(const a of d[3]){a[0]/=10;a[1]/=10}return d}
const datos=new Map(m.celdasSalitreE.map(id=>[id,abrir(id)]))
const vias=[...datos.values()].flatMap(d=>d[0].map(v=>[v[0]/100,v[3],v[2]]))
// calzada(p) es la distancia al borde de la calzada más cercana.
const calzada=p=>Math.min(...vias.map(([w,l])=>Math.min(...l.slice(1).map((b,i)=>aTramo(p,l[i],b)))-w))

// Cada predio está en el mapa, lo dibuja un solo módulo y tiene masa en sus dos niveles cercanos.
const enMapa=new Set([...datos.values()].flatMap(d=>d[1].map(e=>e[0])))
for(const id of m.prediosE){assert(enMapa.has(id),'No está en el mapa: '+id);assert(!deSalitre(id,'',2),'Lo dibujan dos módulos: '+id);assert(m.sustituye(id,'',2))}

// Colegio dentro de su lote de Catastro y todo lo macizo fuera de calzada.
const lote=[[-5034.5,5168.8],[-5001.9,5148],[-4783.7,5272.5],[-4779.5,5279.7],[-4783.4,5287.1],[-4908.6,5366.8]]
const colegio=m.huellasCentro(2210760192)
assert(colegio.length>=15)
for(const r of colegio)for(const p of puntos(r))assert(dentro(p,lote),'El colegio se sale del lote en '+p.map(Math.round))
for(const [que,rs] of Object.entries({colegio,zocalo:m.obras.zocalos,rincon:m.obras.rincones,casa:m.obras.casas,piscina:[m.obras.cubierta]}))
 for(const r of rs)for(const p of puntos(r))assert(calzada(p)>2,que+' sobre la vía en '+p.map(Math.round))
for(const p of [...m.obras.faroles,...m.obras.bancas,...m.obras.frontones])assert(calzada(p)>1,'Mobiliario en la vía: '+p)

// Árboles: ninguno en la calzada ni dentro de un edificio.
for(const a of m.siembra)assert(calzada(a)>.4,'Árbol en la calzada: '+a)
for(const [id,d] of datos){
 m.arboladoOnce(id,d)
 for(const a of d[3])assert(!colegio.some(r=>dentro(a,r)),'Árbol dentro del colegio: '+a)
}

// Cerramientos: compilados, sin pisar vía ni andén, y sin huecos distintos de las entradas.
const leer=n=>({archivo:n,datos:JSON.parse(readFileSync(new URL('source/predios/cerramientos/'+n+'.json',raiz)))})
const predios=['agustiniano','parqueSauzalito','salitreE'].map(leer),r=compilar(predios)
const cruces=validar(r.lineas).filter(a=>/vía|andén/.test(a));assert.deepEqual(cruces,[])
const corridas=Object.values(celdas).flat().map(([,,,...xy])=>xy.flatMap((v,i)=>i%2?[]:[[v,xy[i+1]]]))
const puertas=Object.values(porterias).flat()
const tapa=p=>Math.min(...corridas.map(l=>Math.min(...l.slice(1).map((b,i)=>aTramo(p,l[i],b)))),...puertas.map(g=>dist(p,[g.x,g.z])-g.ancho/2-.6))
const parque=[[-4848.6,5382.1],[-4695.2,5284.5],[-4669.6,5239.6],[-4628.2,5263.2],[-4609.7,5286.2],[-4599.9,5321.6],[-4625.5,5435.1]]
for(const [que,l,libre] of [['colegio',lote,colegio],['parque',parque,[]]])
 for(const p of puntos(l,2)){
  // El vestíbulo del colegio da directamente al andén: ahí no hay reja.
  const frente=que==='colegio'&&dist(p,m.colegio(94,112))<21
  assert(frente||tapa(p)<3.4||libre.some(r=>Math.min(...r.map((a,i)=>aTramo(p,a,r[(i+1)%r.length])))<3),que+': cerramiento abierto en '+p.map(Math.round))
 }
for(const p of predios){
 const suyas=r.lineas.filter(l=>l.porteria&&l.lugar.startsWith(p.datos.predio))
 assert(suyas.some(l=>l.porteria.abierta),'Sin entrada: '+p.datos.predio)
 for(const {porteria:g,lugar} of suyas)if(g.abierta)for(const d of [-1.5,1.5]){
  const q=[g.x-g.uz*d,g.z+g.ux*d]
  assert(!colegio.concat(m.obras.zocalos,m.obras.rincones,m.obras.casas).some(c=>dentro(q,c)),'Entrada tapada: '+lugar)
 }
}

// La cercanía a la calle está al día: un dígito por cara, en el orden en que se dibujan.
const {caras}=await import('../dist/salitreCalle.js')
for(const d of datos.values())for(const [p,,,r] of d[1]){const l=m.carasDe(p,r);if(l)assert.equal(caras[p]?.length,l.length,p+': correr source/salitre/calle.mjs')}

// Geometría en los tres niveles, con relieve inclinado.
const pluma=[],nombre=[]
let masa=0
// Tope de triángulos de cerca por cuadra: el detalle fino va sólo donde pasa la calle (salitreCalle.js).
const topes={'-19_21':30600,'-18_21':6000,'-20_21':3800,'-20_20':4600,'-19_20':4600}
for(const [id,d] of datos)for(const n of [0,1,2]){
 const ver=(x,y,z)=>assert([x,y,z].every(Number.isFinite)&&x> -5110&&x< -4590&&z>5000&&z<5450&&y> -7&&y<42,'Vértice fuera de lugar '+id+' '+[x,y,z])
 let tri=0
 const b={chunks:{},
  face(k,p,c){for(const v of p)ver(...v);masa++;tri+=p.length-2;if(c===0x1d1b1a)pluma.push(p);if(c===0x1e1f1f)nombre.push(p)},
  box(k,c,x,y,z,w,h,l,a=0){ver(x,y,z);assert(w>0&&h>0&&l>0&&Number.isFinite(a));masa++;tri+=12},
  rod(k,c,a,z,p,q=p,N=7){ver(...a);ver(...z);assert(p>0&&q>0);masa++;tri+=2*N}
 }
 for(const _ of m.dibujar(b,{id},n,d,(x,z)=>.01*(x+4850)+.008*(z-5250),T));
 if(n===2)assert(tri<=topes[id],`${id}: ${tri} triángulos de cerca, tope ${topes[id]}`)
}
assert(masa>20000)
// Letrero del vestíbulo: completo, sobre la fachada y con la cara hacia la Calle 23C.
const normal=([a,b,c])=>{const u=b.map((v,i)=>v-a[i]),w=c.map((v,i)=>v-a[i]);return [u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]}
const revisar=(caras,minimo,ancho,hacia,que)=>{
 assert(caras.length>minimo,que+': faltan trazos, '+caras.length)
 const xs=caras.flat();let L=0;for(const p of xs)L=Math.max(L,dist([p[0],p[2]],[xs[0][0],xs[0][2]]))
 assert(L>ancho[0]&&L<ancho[1],que+': ancho '+L.toFixed(1))
 let bien=0;for(const p of caras){const k=normal(p);if(k[0]*hacia[0]+k[2]*hacia[1]>0)bien++}
 assert(bien>caras.length*.97,que+': letras al revés, '+bien+' de '+caras.length)
}
revisar(pluma,500,[5,13],[.8386,-.5447],'Agustiniano')
revisar(nombre,20,[1.5,3.2],[-.49,.87],'Almadía')
console.log('Zona E de Salitre: '+m.prediosE.length+' predios, '+colegio.length+' cuerpos del colegio, '+masa+' piezas y '+pluma.length+' trazos de letrero')
