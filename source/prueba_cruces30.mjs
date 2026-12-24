// Cruces a desnivel de la Carrera 30: se recorren por arriba y por abajo, en los dos sentidos, con las
// reglas de nivel y de choque del juego, y ninguna calle queda cortada ni metida en una zanja.
//   node source/prueba_cruces30.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {existsSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
const D=new URL('../dist/',import.meta.url),{hypot,atan2,sin,cos,min,max,floor,abs,round}=Math
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],D)))
const {tableros,offsetPuente,permitePuente}=await import('../dist/viaductos.js')
const {asignarNiveles,offsetPaso,permitePaso}=await import('../dist/desniveles.js')
const {chocaPilar}=await import('../dist/apoyos.js')
const {altura,cargarPagina,cargarRelieve}=await import('../dist/relieve.js')
const {sectorUrbano}=await import('../dist/urbana.js')
const zona=await import('../dist/cruces30.js')
await cargarRelieve()
// Lo que hay en la realidad: cruce, punto, cuántas losas pasan por encima.
const CRUCES=[['Calle 63',-1240,3767,2],['Diagonal 61C',-1187,3860,1],['Calle 53',-855,4732,2],['Calle 45',-486,5566,1],['Carrera 28',-404,5714,1],['Carrera 33',-393,5784,1],
 ['Calle 19',-537,7598,2],['Calle 13',-669,8179,2],['Calle 6',-888,9239,2],['Avenida 68 sur',-3036,11954,2],['36 Sur sobre la 27',-2451,12241,1],['33 sobre la 27',-2487,12230,1]]
const propios=tableros.filter(t=>t[0].startsWith('Carrera 30 · ')&&!t[1].startsWith('Andén'))
const cerca=(e,x,z)=>{let m=[Infinity,0];for(let i=1;i<e.length;i++){const [a,b]=e[i-1],u=e[i][0]-a,v=e[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),d=hypot(x-a-u*t,z-b-v*t);if(d<m[0])m=[d,e[i-1][2]+(e[i][2]-e[i-1][2])*t]}return m}
for(const [n,x,z,losas] of CRUCES){
 const arriba=propios.filter(t=>{const [d,h]=cerca(t[7],x,z);return d<16&&h>4.9})
 assert.ok(arriba.length>=losas,`${n}: ${arriba.length} losas altas de ${losas}`)
}
const celdas=new Map(),usosViejos=new Map()
function vias(id){
 if(!celdas.has(id)){
  const f=new URL('ciudad/'+(sectorUrbano(...id.split('_').map(Number))?'urbana/':'')+id+'.bin',D),v=existsSync(f)?JSON.parse(gunzipSync(readFileSync(f)))[0]:[]
  for(const q of v)for(const p of q[3])usosViejos.set(p.join(),(usosViejos.get(p.join())??0)+1)
  asignarNiveles(v,id);celdas.set(id,v.filter(q=>q[6]!==3).map(q=>({w:q[0]/100,n:q[2],p:q[3].map(p=>[p[0]/10,p[1]/10]),un:q[4],nivel:q[6]||0})))
 }
 return celdas.get(id)
}
const alrededor=e=>{const r=new Set();for(const [x,z] of e)for(const a of [-60,0,60])for(const b of [-60,0,60])r.add(floor((x+a+128)/256)+'_'+floor((z+b+243)/256));return [...r]}
// Un carro con las reglas de pisos.js: toma el nivel de puente o de paso y se detiene en muros y pilas.
const radio=.94,cuerpo=[0,1.33,-1.33]
async function andar(ruta,n=0){
 let peor=0,donde
 for(let i=1;i<ruta.length;i++){
  const [x,z]=ruta[i-1],[X,Z]=ruta[i],l=hypot(X-x,Z-z),a=atan2(X-x,z-Z)
  for(const q of [[x,z],[X,Z]])await cargarPagina(...q)
  for(let d=0;d<l;d+=.25){
   const u=x+(X-x)*d/l,v=z+(Z-z)*d/l
   if(!permitePuente(u,v,a,n)||n<.28&&!permitePaso(u,v,a,min(0,n)))return {freno:'borde',u,v,n}
   if(cuerpo.some(q=>chocaPilar(u+sin(a)*q,v-cos(a)*q,radio,n)))return {freno:'muro o pila',u,v,n}
   const antes=n+altura(u,v);n=n<-.02?offsetPaso(u,v,a,n):offsetPuente(u,v,a,n)||offsetPaso(u,v,a,n)
   const salto=abs(n+altura(u,v)-antes);if(salto>peor){peor=salto;donde=[round(u),round(v)]}
  }
 }
 return {n,peor,donde}
}
let subidas=0,cruzadas=0
for(const t of propios){
 for(const e of [t[7],[...t[7]].reverse()]){
  if(e[0][2]>.05)continue
  const cima=max(...e.map(p=>p[2])),r=await andar(e)
  assert.ok(!r.freno,`${t[0]} ${t[1]}: ${r.freno} en ${round(r.u)},${round(r.v)}`)
  assert.ok(r.peor<.35,`${t[1]}: escalón de ${r.peor.toFixed(2)} m en ${r.donde}`)
  assert.ok(abs(r.n-e.at(-1)[2])<.35&&cima>.5,t[1]+' no llega al otro lado');subidas++
 }
 // Por abajo: cada calle a ras que cruza se recorre 40 m a cada lado, en los dos sentidos.
 const vistas=new Set()
 for(const id of alrededor(t[7]))for(const v of vias(id)){
  if(v.nivel)continue
  for(let i=1;i<v.p.length;i++){
   const [x,z]=v.p[i-1],[X,Z]=v.p[i],l=hypot(X-x,Z-z);let m=null
   for(let d=0;d<l;d+=2){const q=[x+(X-x)*d/l,z+(Z-z)*d/l],[c,h]=cerca(t[7],...q);if(c<1.2&&h>3){m=[d,q,h];break}}
   if(!m||vistas.has(v.n+round(m[1][0]/12)))continue
   vistas.add(v.n+round(m[1][0]/12))
   assert.ok(m[2]-.17-1.35+.186>4||m[2]>5.2,`${v.n} bajo ${t[1]}: ${(m[2]-1.35).toFixed(1)} m libres`)
   const tramo=[[max(0,m[0]-40),min(l,m[0]+40)]].map(([a,b])=>[[x+(X-x)*a/l,z+(Z-z)*a/l],[x+(X-x)*b/l,z+(Z-z)*b/l]])[0]
   for(const s of [tramo,[...tramo].reverse()]){const r=await andar(s);assert.ok(!r.freno&&abs(r.n)<.3,`${v.n} bajo ${t[1]}: ${r.freno??'nivel '+r.n} en ${round(r.u??s[1][0])},${round(r.v??s[1][1])}`)}
   cruzadas++
  }
 }
}
// Deprimido de la 27.
for(const [nombre,rutas] of zona.pasos)for(const r of rutas)if(!r[2])for(const e of [r[5],[...r[5]].reverse()]){
 const q=await andar(e);assert.ok(!q.freno&&abs(q.n)<.1,`${nombre}: ${q.freno??'sale a '+q.n} en ${round(q.u)},${round(q.v)}`)
 assert.ok(min(...e.map(p=>p[2]))<-5,nombre+' sin fondo')
}
// El de TransMilenio bajo la 19 sólo lo usan buses: su cota es la del eje en todo el recorrido.
const {pasoDeRuta}=await import('../dist/desniveles.js'),buses=zona.pasos.flatMap(([,r])=>r.filter(q=>q[2]))
assert.ok(buses.length>=1,'falta el deprimido de TransMilenio de la 19')
for(const r of buses)for(let i=2;i<r[5].length-2;i++){const [x,z,h]=r[5][i],[X,Z]=r[5][i+1];await cargarPagina(x,z);assert.ok(abs(pasoDeRuta(x,z,atan2(X-x,z-Z),true)-h)<.1,`TransMilenio en ${round(x)},${round(z)}`)}
// Las calzadas repuestas empalman: ningún extremo queda suelto, salvo los que ya morían ahí.
const nodos=new Map(),clave=p=>round(p[0]*10)+','+round(p[1]*10)
const zonas=new Set(Object.keys(zona.ejes).flatMap(id=>{const [i,j]=id.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].map(b=>(i+a)+'_'+(j+b)))}))
for(const id of zonas)for(const v of vias(id))for(const p of v.p)nodos.set(clave(p),(nodos.get(clave(p))??0)+1)
let sueltos=0
for(const lista of Object.values(zona.ejes))for(const v of lista)for(const p of [v[3][0],v[3].at(-1)])if((nodos.get(p.join())??0)<2&&usosViejos.get(p.join())!==1){sueltos++;console.log('suelto',v[2],p.map(q=>q/10).join())}
assert.equal(sueltos,0,'calzadas cortadas')
// Ningún bordillo de la vía que subió cruza lo de abajo: ni una calzada a ras, ni un carril de TransMilenio, ni un deprimido.
const {bordillosEnSuperficie}=await import('../dist/desniveles.js')
const tm=JSON.parse(/const T ?= ?(\[.*?\n\])/s.exec(readFileSync(new URL('recorridosTM.js',D),'utf8'))[1]).filter(t=>t[0]===0).map(([,,v])=>{let [x,z]=v;const p=[[x/100,z/100]];for(let i=2;i<v.length;i+=2){x+=v[i];z+=v[i+1];p.push([x/100,z/100])}return p})
const plano=e=>e.map(p=>[p[0],p[1],0]),losas=propios.map(t=>[t[7].map(p=>[p[0],p[1],p[2]]),t[3]+3]),fosos=zona.pasos.flatMap(([,r])=>r.map(q=>[q[5],q[0]+.2])),atravesados=[]
for(const id of new Set(Object.keys(zona.niveles).concat(Object.keys(zona.excavaciones)))){
 const [i,j]=id.split('_').map(Number),f=new URL('ciudad/'+(sectorUrbano(i,j)?'urbana/':'')+id+'.bin',D),d=JSON.parse(gunzipSync(readFileSync(f)))
 const aqui=e=>e.some(p=>abs(p[0]-i*256)<220&&abs(p[1]-j*256+115)<220),abajo=[...vias(id).filter(v=>!v.nivel).map(v=>[plano(v.p),v.w-.5,v.n]),...tm.filter(aqui).map(p=>[plano(p),1.4,'TransMilenio'])],L=losas.filter(l=>aqui(l[0])),F=fosos.filter(l=>aqui(l[0]))
 for(const b of bordillosEnSuperficie(d[4]??[],id,d[8]))for(let k=1;k<b.length;k++)for(const t of [.25,.5,.75]){
  const x=(b[k-1][0]+(b[k][0]-b[k-1][0])*t)/10,z=(b[k-1][1]+(b[k][1]-b[k-1][1])*t)/10
  const foso=F.some(([e,w])=>{const [q,h]=cerca(e,x,z);return q<w&&h<-.3}),q=foso?['','','un deprimido']:L.some(([e,w])=>{const [q,h]=cerca(e,x,z);return q<w&&h>.6})&&abajo.find(([e,w])=>cerca(e,x,z)[0]<w)
  if(q)atravesados.push(`${q[2]} en ${round(x)},${round(z)}`)
 }
}
assert.equal(atravesados.length,0,'bordillos atravesados: '+[...new Set(atravesados)].slice(0,8).join(' · '))
// Pendientes conocidos al sumar la ladera de la Séptima, La Calera y Guaymaral: calles que bajan a una quebrada o a un vallado, de 1,3 a 3,3 m.
const conocidas=JSON.parse(await readFile(new URL('cruces/datos/hondonadas_conocidas.json',import.meta.url)))
const {hondonadas,TOPE}=await import('./cruces/hondonadas.mjs'),h=(await hondonadas(undefined,z=>!z.startsWith('ciudad'))).filter(([x,z,d])=>!(x>-700&&x<2500&&z>6000&&z<7800)&&!conocidas.some(([a,b,y])=>Math.hypot(a-x,b-z)<40&&d<=y+.3)) // esa caja es de la 26
assert.equal(h.length,0,`calles metidas más de ${TOPE} m en una zanja: ${JSON.stringify(h.slice(0,4))}`)
console.log(`Carrera 30: ${CRUCES.length} cruces, ${subidas} recorridos por arriba y ${cruzadas} calles por abajo en los dos sentidos`)
// El canal que corre pegado a la 30 hundía el relieve y ladeaba la calzada hasta 25 % (bajo la 53).
{
 const ladeos=[]
 for(let z=3850;z<=5000;z+=25)for(const lado of [18,26,34]){
  // Paralelas a la 30 por el oriente del canal, en el eje del cauce (-730,5039) a (-1260,3792).
  const t=(5039-z)/1247,x=-730-530*t,L=Math.hypot(530,1247),u=1247/L,v=530/L
  const [a,b]=[lado-3.6,lado+3.6].map(d=>[x+u*d,z-v*d]);await cargarPagina(a[0],a[1]);await cargarPagina(b[0],b[1])
  ladeos.push(Math.abs(altura(...a)-altura(...b))/7.2)
 }
 const malos=ladeos.filter(v=>v>.06).length
 assert.ok(malos<=2,'Calzada de la 30 ladeada junto al canal: '+malos+' puntos, hasta '+(100*Math.max(...ladeos)).toFixed(0)+' %')
}
// Entre la 68 y la 63 el río va hundido al lado: sus orillas quedan a la cota de la calle (30_relieve.mjs) y el cauce sigue abajo.
{
 const EJE=[[-1443,3350],[-1479,3262],[-1550,3076],[-1579,2983],[-1603,2842],[-1633,2687],[-1662,2560]];let malos=0,peor=0,cauce=0,n=0
 for(let i=1;i<EJE.length;i++){const [a,b]=EJE[i-1],[c,e]=EJE[i],L=Math.hypot(c-a,e-b),u=(c-a)/L,v=(e-b)/L
  for(let s=10;s<L;s+=20)for(const k of [-1,1]){const p=async d=>{const x=a+u*s-v*d*k,z=b+v*s+u*d*k;await cargarPagina(x,z);return altura(x,z)},q=Math.abs(await p(14)-await p(24.4))/10.4;n++;peor=Math.max(peor,q);if(q>.08)malos++;cauce+=await p(22)-await p(0)}}
 assert.ok(malos<=n*.12,`La 30 ladeada junto al río: ${malos} de ${n}, hasta ${(100*peor).toFixed(0)} %`);assert.ok(cauce/n>3,'El río quedó tapado')
}
