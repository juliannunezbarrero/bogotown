// Centro de Alto Rendimiento, sede del IDRD y el potrero arbolado del Parque Simón Bolívar.
//   node source/parques/simonBolivar.mjs [--revisar]   aplica a las celdas urbanas
//   node source/parques/simonBolivar.mjs --bajar       vuelve a bajar OSM y el censo de árboles
//   node source/parques/simonBolivar.mjs --canchas     imprime las canchas y la pista para parquesSalitre.js
// Antes: OSM dibuja todo el recinto entre la Avenida Carrera 60, el canal del Salitre, el campo
// de golf de Los Novios, la Calle 63 y el corredor del canal como un solo "sports_centre"
// (vía 107333568, Centro de Alto Rendimiento) y el generador urbano no lo clasifica, así que
// las 70 ha que no son cancha, edificio o vía salían como concreto por defecto (mancha 23451).
// En la realidad es césped con alamedas entre las canchas, un potrero con hileras de acacias
// jóvenes y un bosque cerrado al oriente. El resto del Simón Bolívar (parque central, Virgilio
// Barco, Los Novios, Salitre) ya lo dibujan simonBolivar.js y parquesSalitre.js.
// Qué hace, en cada celda urbana que toca el recinto:
//  1. Quita lo que este guion haya puesto antes (tercer campo de zona y sexto de árbol 'parqueSB').
//  2. Cubre el recinto con pasto (tipo 1), dejando fuera los tres parqueaderos y la plazoleta
//     del sur, que siguen en concreto, con el contorno de OSM (ODbL).
//     También la franja del antiguo ferrocarril entre el recinto y Los Novios, que ninguna zona
//     cubría (datos/simonBolivar_trazos.json, 'corredor').
//  3. Pone como bosque (tipo 2) la masa cerrada del oriente, trazada a ojo (datos/simonBolivar_trazos.json).
//  4. Planta los árboles del censo del Jardín Botánico (alamedas e hileras reales) con la misma
//     regla de source/arbolado.py: altura, hábito y perfil por especie, sin pisar vías,
//     edificios, canchas ni parqueaderos. Dentro del bosque, que el censo casi no recorre,
//     completa con árboles de semilla fija.
// Las canchas con sus trazos y la pista atlética las dibuja parquesSalitre.js con estas canchas.
// Es idempotente: correrlo dos veces deja los mismos bytes. --revisar sólo informa.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {aJuego,aGeo} from '../vacios/aerea.mjs'

const raiz=join(dirname(fileURLToPath(import.meta.url)),'..','..')
const datos=join(raiz,'source','parques','datos')
const revisar=process.argv.includes('--revisar')
const ETIQUETA='parqueSB'
const RECINTO=107333568,PARQUEADEROS=[229900604,24559358,228762664],PLAZOLETA=229900184

// --- Descarga -------------------------------------------------------------
// OSM por la API de edición (Overpass estaba saturado) y el censo del arbolado urbano del JBB
// (SIGAU). El servicio del JBB (geoportal.jbb.gov.co/agc/.../IDECA/CensoArbol) no respondía el
// 21-dic-2026; se usa la copia publicada en ArcGIS Online con los mismos campos.
const CAJA=[-74.0920,4.6510,-74.0760,4.6660]
const CENSO='https://services8.arcgis.com/GMS8EQ8cdBashx1Z/arcgis/rest/services/ARBOLADO_URBANO_BOGOTA/FeatureServer/0/query'
async function bajar(){
 const xml=await (await fetch('https://api.openstreetmap.org/api/0.6/map?bbox='+CAJA.join(','),{headers:{'User-Agent':'bogotown-parques'}})).text()
 const nodos=new Map()
 for(const m of xml.matchAll(/<node id="(\d+)"[^>]*?lat="([-\d.]+)" lon="([-\d.]+)"/g))nodos.set(m[1],[+m[3],+m[2]])
 const etiquetas=s=>Object.fromEntries([...s.matchAll(/<tag k="([^"]*)" v="([^"]*)"\/>/g)].map(m=>[m[1],m[2]]))
 const vias=[]
 for(const m of xml.matchAll(/<way id="(\d+)"[^>]*>([\s\S]*?)<\/way>/g)){
  const t=etiquetas(m[2]),id=+m[1]
  if(!(id===RECINTO||PARQUEADEROS.includes(id)||id===PLAZOLETA||t.leisure==='pitch'||t.leisure==='track'))continue
  const g=[...m[2].matchAll(/<nd ref="(\d+)"\/>/g)].map(n=>nodos.get(n[1])).filter(Boolean)
  vias.push({id,tags:t,geometria:g.map(([a,b])=>[+a.toFixed(7),+b.toFixed(7)])})
 }
 const recinto=vias.find(v=>v.id===RECINTO),corredor=JSON.parse(readFileSync(join(datos,'simonBolivar_trazos.json'),'utf8')).corredor
 if(!recinto||PARQUEADEROS.some(p=>!vias.some(v=>v.id===p)))throw Error('Falta el recinto o un parqueadero en OSM')
 // Sólo canchas dentro del recinto.
 const r=recinto.geometria.map(([a,b])=>aJuego(a,b))
 const quedan=vias.filter(v=>v.tags.leisure!=='pitch'&&v.tags.leisure!=='track'||v.geometria.every(([a,b])=>dentro(r,...aJuego(a,b))))
 writeFileSync(join(datos,'simonBolivar_osm.json'),JSON.stringify({fuente:'OpenStreetMap, API 0.6, '+new Date().toISOString().slice(0,10),licencia:'ODbL 1.0, © colaboradores de OpenStreetMap',vias:quedan}))
 const caja=[];for(const [x,z] of [...r,...corredor])caja.push(aGeo(x,z))
 const env=[Math.min(...caja.map(p=>p[0])),Math.min(...caja.map(p=>p[1])),Math.max(...caja.map(p=>p[0])),Math.max(...caja.map(p=>p[1]))]
 const arboles=[]
 for(let off=0;;){
  const q=`${CENSO}?geometry=${env.join(',')}&geometryType=esriGeometryEnvelope&inSR=4326&outSR=4326&spatialRel=esriSpatialRelIntersects&outFields=Codigo_Arb,Nombre_Esp,Altura_Tot&orderByFields=Codigo_Arb&resultOffset=${off}&resultRecordCount=2000&f=json`
  const j=await (await fetch(q)).json()
  if(j.error)throw Error(JSON.stringify(j.error))
  for(const f of j.features){const [x,z]=aJuego(f.geometry.x,f.geometry.y);if(dentro(r,x,z)||dentro(corredor,x,z))arboles.push([f.attributes.Codigo_Arb,+f.geometry.x.toFixed(7),+f.geometry.y.toFixed(7),+(+f.attributes.Altura_Tot).toFixed(2),f.attributes.Nombre_Esp||''])}
  if(!j.exceededTransferLimit||!j.features.length)break
  off+=j.features.length
 }
 arboles.sort((a,b)=>a[0]-b[0])
 writeFileSync(join(datos,'simonBolivar_arboles.json'),JSON.stringify({fuente:'Censo del arbolado urbano de Bogotá, Jardín Botánico José Celestino Mutis (SIGAU), copia ArcGIS Online ARBOLADO_URBANO_BOGOTA, '+new Date().toISOString().slice(0,10),licencia:'Datos Abiertos Bogotá, conjunto censo-arbolado-urbano, CC BY 4.0',campos:['codigo','lon','lat','altura_m','especie'],arboles}))
 console.log('OSM',quedan.length,'vías; censo',arboles.length,'árboles dentro del recinto')
}

// --- Geometría -----------------------------------------------------------
function dentro(r,x,z){let s=false;for(let a=0,b=r.length-1;a<r.length;b=a++){const [xa,za]=r[a],[xb,zb]=r[b];if((za>z)!==(zb>z)&&x<(xb-xa)*(z-za)/(zb-za)+xa)s=!s}return s}
const area=r=>{let s=0;for(let k=0;k<r.length;k++){const [a,b]=r[k],[c,d]=r[(k+1)%r.length];s+=a*d-c*b}return s/2}
const ccw=r=>area(r)<0?r.slice().reverse():r
const distSeg=(x,z,[a,b],[c,d])=>{const dx=c-a,dz=d-b,l=dx*dx+dz*dz,t=l?Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/l)):0;return Math.hypot(x-a-t*dx,z-b-t*dz)}
const distAnillo=(r,x,z)=>{let m=Infinity;for(let k=0;k<r.length;k++)m=Math.min(m,distSeg(x,z,r[k],r[(k+1)%r.length]));return m}
const distLinea=(l,x,z)=>{let m=Infinity;for(let k=1;k<l.length;k++)m=Math.min(m,distSeg(x,z,l[k-1],l[k]));return m}
// Sutherland-Hodgman contra la caja de la celda (convexa): sirve para anillos cóncavos.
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
const dm=r=>{const s=[];for(const [x,z] of r){const q=[Math.round(x*10),Math.round(z*10)];if(!s.length||q[0]!==s.at(-1)[0]||q[1]!==s.at(-1)[1])s.push(q)}
 while(s.length>1&&s[0][0]===s.at(-1)[0]&&s[0][1]===s.at(-1)[1])s.pop();return s}
// Índice del vértice del anillo más cercano a un punto.
const cercano=(r,[x,z])=>{let k=0,m=Infinity;r.forEach(([a,b],i)=>{const d=(a-x)**2+(b-z)**2;if(d<m){m=d;k=i}});return k}
// Azar con semilla (mulberry32).
function azar(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

// --- Árboles: misma forma y perfil que source/arbolado.py y perfiles_arbolado.py ---------
const PERFILES={1:['urapan'],2:['eucalipto'],3:['sauce'],4:['roble','nogal','cedro'],5:['caucho'],6:['acacia','leucaena','carbonero'],7:['liquidambar','estoraque'],
 8:['guayacan'],9:['magnolio','magnolia','eugenia','holly'],10:['yarumo','schefflera','pategallina'],11:['sangregao','higuerillo','drago'],12:['cerezo','aliso','arrayan','laurel','jazmin'],
 13:['cipres','tuya'],15:['araucaria','pino candelabro'],14:['pino','romeron'],16:['palma de cera','palma blanca'],17:['palma yuca','palmiche'],18:['chicala','chirlobirlo'],
 19:['fucsia','cayeno','siete cueros','abutilon'],20:['cajeto'],21:['falso pimiento'],22:['alcaparro','canafistula'],23:['sauco']}
const ascii=s=>s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'')
const perfil=n=>{const a=ascii(n);for(const k of [1,2,3,4,5,6,7,8,9,10,11,12,13,15,14,16,17,18,19,20,21,22,23])if(PERFILES[k].some(t=>a.includes(t)))return k;return 0}
function forma(h,nombre){
 const n=nombre.toLowerCase()
 if(h<3)return 8
 if(n.includes('palma')||n.includes('palmiche'))return 6
 if(['ciprés','pino','araucaria','conífera'].some(t=>n.includes(t)))return 7
 if(['eucalipto','urapán','sauce','chopo','álamo'].some(t=>n.includes(t)))return 4
 if(['caucho','roble','guayacan','acacia','flamboyan','nogal'].some(t=>n.includes(t)))return 5
 return 3
}


// Pista atlética alrededor de la cancha 1535726796: reglamentaria de 400 m (rectas de 84,39 m,
// radio interior 36,5 m, ocho carriles de 1,22 m), centrada en la cancha y en su eje largo.
// OSM no la tiene; la aérea muestra el óvalo rojo con esas medidas. parquesSalitre.js la dibuja.
const PISTA=1535726796
function ejeCancha(r){
 const c=[r.reduce((s,p)=>s+p[0],0)/r.length,r.reduce((s,p)=>s+p[1],0)/r.length]
 const l1=Math.hypot(r[1][0]-r[0][0],r[1][1]-r[0][1]),l2=Math.hypot(r[2][0]-r[1][0],r[2][1]-r[1][1])
 const [a,b]=l1>=l2?[r[0],r[1]]:[r[1],r[2]]
 return [c,Math.atan2(b[1]-a[1],b[0]-a[0])]
}
function estadio([cx,cz],f,r){
 const at=(u,v)=>[cx+u*Math.cos(f)-v*Math.sin(f),cz+u*Math.sin(f)+v*Math.cos(f)],p=[]
 for(let i=0;i<=16;i++){const a=-Math.PI/2+Math.PI*i/16;p.push(at(42.195+r*Math.cos(a),r*Math.sin(a)))}
 for(let i=0;i<=16;i++){const a=Math.PI/2+Math.PI*i/16;p.push(at(-42.195+r*Math.cos(a),r*Math.sin(a)))}
 return p
}
// Entradas de datos para parquesSalitre.js (canchas con trazos y la pista), por celda del centroide.
// Canchas duras del Centro de Alto Rendimiento, vistas en la aérea; las demás de tenis son de arcilla.
const duras=new Set([229900170,229900187,229900188,229900189,229900190,229900192])
function canchas(){
 const osm=JSON.parse(readFileSync(join(datos,'simonBolivar_osm.json'),'utf8')).vias,salida={}
 for(const v of osm){
  if(v.tags.leisure!=='pitch'||!['soccer','tennis','basketball','archery'].includes(v.tags.sport))continue
  const r=v.geometria.map(([a,b])=>aJuego(a,b));r.pop()
  if(r.length!==4)continue
  const cx=r.reduce((s,p)=>s+p[0],0)/4,cz=r.reduce((s,p)=>s+p[1],0)/4,id=Math.floor((cx+128)/256)+'_'+Math.floor((cz+243)/256)
  ;(salida[id]??={canchas:[]}).canchas.push([v.tags.sport==='tennis'?(duras.has(v.id)?'dura':'arcilla'):v.tags.sport,r.map(([x,z])=>[+x.toFixed(2),+z.toFixed(2)])])
  if(v.id===PISTA){const [c,f]=ejeCancha(r);salida[id].atletismo=[[+c[0].toFixed(2),+c[1].toFixed(2),+f.toFixed(4)]]}
 }
 for(const id of Object.keys(salida).sort())console.log(JSON.stringify(id)+':'+JSON.stringify(salida[id])+',')
}

// --- Aplicación ----------------------------------------------------------
// Tope de árboles por celda. El núcleo usa 294 (source/arbolado.py); las celdas urbanas ya
// llegan a 600 en los cerros. 420 deja el bosque y las alamedas sin pasar de ese rango.
const MAX_CELDA=420
function aplicar(){
 const osm=JSON.parse(readFileSync(join(datos,'simonBolivar_osm.json'),'utf8')).vias
 const censo=JSON.parse(readFileSync(join(datos,'simonBolivar_arboles.json'),'utf8')).arboles
 const trazos=JSON.parse(readFileSync(join(datos,'simonBolivar_trazos.json'),'utf8'))
 const anillo=id=>{const r=osm.find(w=>w.id===id).geometria.map(([a,b])=>aJuego(a,b));if(Math.hypot(r[0][0]-r.at(-1)[0],r[0][1]-r.at(-1)[1])<.5)r.pop();return ccw(r)}
 const parqueaderos=[...PARQUEADEROS.map(anillo),anillo(PLAZOLETA)]
 // El parqueadero del IDRD queda dentro del pasto: se resta como hueco unido al borde oriental
 // por una arista doble de ancho nulo (ojo de cerradura), que la triangulación del juego acepta.
 const exterior=ccw(trazos.pasto),hueco=ccw(anillo(PARQUEADEROS[2])).reverse()
 // El borde oriental del recinto va de (-2156.4,3793.6) a (-1851.6,3440.1); se busca en el sentido del anillo.
 const kh=cercano(hueco,[-2084,3596]),i0=cercano(exterior,[-2156.4,3793.6]),i1=cercano(exterior,[-1851.6,3440.1])
 const n=exterior.length,borde=(i0+1)%n===i1?i0:(i1+1)%n===i0?i1:-1
 if(borde<0)throw Error('No se encuentra el borde oriental del recinto')
 const [a,b]=[exterior[borde],exterior[(borde+1)%n]],h0=hueco[kh]
 const dx=b[0]-a[0],dz=b[1]-a[1],t=((h0[0]-a[0])*dx+(h0[1]-a[1])*dz)/(dx*dx+dz*dz),puente=[a[0]+t*dx,a[1]+t*dz]
 if(!(t>0&&t<1))throw Error('El puente del hueco no cae sobre el borde oriental')
 const anillado=[...hueco.slice(kh),...hueco.slice(0,kh),h0]
 const pasto=[...exterior.slice(0,borde+1),puente,...anillado,puente,...exterior.slice(borde+1)]
 const bosque=ccw(trazos.bosque),corredor=ccw(trazos.corredor)
 // Celdas urbanas que toca el recinto.
 const xs=[...exterior,...corredor].map(p=>p[0]),zs=[...exterior,...corredor].map(p=>p[1]),celdas=[]
 for(let i=Math.floor((Math.min(...xs)+128)/256);i<=Math.floor((Math.max(...xs)+128)/256);i++)
  for(let j=Math.floor((Math.min(...zs)+243)/256);j<=Math.floor((Math.max(...zs)+243)/256);j++){
   const f=join(raiz,'dist','ciudad','urbana',i+'_'+j+'.bin')
   if(existsSync(f))celdas.push({i,j,f,d:JSON.parse(gunzipSync(readFileSync(f)))})
  }
 const celdaDe=(x,z)=>celdas.find(c=>x>=c.i*256-128&&x<c.i*256+128&&z>=c.j*256-243&&z<c.j*256+13)
 // Obstáculos para el arbolado en metros, de todas las celdas (un árbol cerca del borde ve los de al lado).
 const vias=[],predios=[],ocupadas=[]
 for(const c of celdas){
  c.d[2]=c.d[2].filter(z=>z[2]!==ETIQUETA)
  c.d[3]=c.d[3].filter(a=>a[5]!==ETIQUETA)
  for(const v of c.d[0])if(Array.isArray(v[3]))vias.push([v[0]/200,v[3].map(([x,z])=>[x/10,z/10])])
  for(const e of c.d[1])if(Array.isArray(e[3])&&Array.isArray(e[3][0]))predios.push(e[3].map(([x,z])=>[x/10,z/10]))
  for(const [k,r] of c.d[2]){
   if(k>=3&&k<=5)ocupadas.push(r.map(([x,z])=>[x/10,z/10]))
   else if(k>=6&&k<=8)vias.push([[.45,.6,1.25,.66][k-6],r.map(([x,z])=>[x/10,z/10])])
  }
 }
 const cajas=l=>{let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity;for(const [x,z] of l){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}return [x0,x1,z0,z1]}
 const conCaja=l=>l.map(e=>[cajas(Array.isArray(e[1])&&Array.isArray(e[1][0])?e[1]:e),e])
 const pista=osm.find(w=>w.id===PISTA).geometria.map(([a,b])=>aJuego(a,b));pista.pop()
 const [cp,fp]=ejeCancha(pista)
 const V=conCaja(vias),P=conCaja(predios),O=conCaja([...ocupadas,...parqueaderos,estadio(cp,fp,36.5+8*1.22+1)])
 const cerca=([x0,x1,z0,z1],x,z,m)=>x>x0-m&&x<x1+m&&z>z0-m&&z<z1+m
 const libre=(x,z,radio)=>{
  if(!(dentro(exterior,x,z)&&!dentro(hueco,x,z)||dentro(corredor,x,z)))return false
  for(const [c,[w,l]] of V)if(cerca(c,x,z,w+radio+2)&&distLinea(l,x,z)<w+radio+1)return false
  for(const [c,r] of P)if(cerca(c,x,z,radio+2)&&(dentro(r,x,z)||distAnillo(r,x,z)<radio+1))return false
  for(const [c,r] of O)if(cerca(c,x,z,radio+2)&&(dentro(r,x,z)||distAnillo(r,x,z)<radio*.5+.8))return false
  return true
 }
 // Separación mínima entre copas (perfiles_arbolado/arbolado.py: 1,5 a 3,6 m según la altura).
 const rejilla=new Map(),clave=(x,z)=>Math.floor(x/4)+','+Math.floor(z/4)
 const ocupar=(x,z)=>{const k=clave(x,z);if(!rejilla.has(k))rejilla.set(k,[]);rejilla.get(k).push([x,z])}
 const vecino=(x,z,r)=>{for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)for(const [a,b] of rejilla.get((Math.floor(x/4)+u)+','+(Math.floor(z/4)+v))??[])if((a-x)**2+(b-z)**2<r*r)return true;return false}
 for(const c of celdas)for(const [x,z] of c.d[3])ocupar(x/10,z/10)
 const nuevos=new Map(celdas.map(c=>[c,[]])),conteo=c=>c.d[3].length+nuevos.get(c).length
 const plantar=(x,z,h,t,k)=>{
  const c=celdaDe(x,z);if(!c||conteo(c)>=MAX_CELDA)return false
  nuevos.get(c).push([Math.round(x*10),Math.round(z*10),Math.min(34,Math.round(h*2)/2),t,k,ETIQUETA]);ocupar(x,z);return true
 }
 const medidos=censo.map(([cod,lon,lat,h,n])=>{const [x,z]=aJuego(lon,lat);return {cod,x,z,h,n}}).filter(a=>a.h>=1.35)
 medidos.sort((p,q)=>q.h-p.h||p.cod-q.cod)
 let delCenso=0,descartados=0,delBosque=0
 const censar=a=>{
  const radio=Math.min(5.5,Math.max(1.4,a.h*.21))
  if(!libre(a.x,a.z,radio*.5)||vecino(a.x,a.z,Math.min(3.6,Math.max(1.5,1.3+a.h*.13)))){descartados++;return}
  if(plantar(a.x,a.z,a.h,forma(a.h,a.n),perfil(a.n)))delCenso++
 }
 // Primero los ejemplares de 5 m o más, luego el bosque y al final los arbolitos y arbustos.
 for(const a of medidos)if(a.h>=5)censar(a)
 // El bosque cerrado casi no está en el censo: copas de 9 a 15 m cada 6,5 m como mínimo,
 // con las especies de los bosques plantados de los parques de la ciudad.
 const rnd=azar(23451),[bx0,bx1,bz0,bz1]=cajas(bosque),especies=[[2,4,.3],[1,4,.2],[6,5,.25],[14,7,.15],[13,7,.1]]
 for(let n=0;n<6000;n++){
  const x=bx0+rnd()*(bx1-bx0),z=bz0+rnd()*(bz1-bz0),h=9+Math.floor(rnd()*13)/2
  let e=rnd(),esp=especies[0];for(const s of especies){if(e<s[2]){esp=s;break}e-=s[2]}
  if(!dentro(bosque,x,z)||!libre(x,z,1.5)||vecino(x,z,6.5))continue
  if(plantar(x,z,h,esp[1],esp[0]))delBosque++
 }
 for(const a of medidos)if(a.h<5)censar(a)
 // Zonas por celda.
 let cambios=0
 const zonasNuevas=[]
 for(const c of celdas){
  const x0=c.i*256-128,x1=c.i*256+128,z0=c.j*256-243,z1=c.j*256+13
  for(const [k,r] of [[1,pasto],[1,corredor],[2,bosque]]){
   const q=dm(recortar(r,x0,x1,z0,z1))
   if(q.length>=3&&Math.abs(area(q))>100){c.d[2].push([k,q,ETIQUETA]);zonasNuevas.push([c.i+'_'+c.j,k,Math.round(Math.abs(area(q))/100)])}
  }
  c.d[3].push(...nuevos.get(c))
  const antes=gunzipSync(readFileSync(c.f)).toString(),despues=JSON.stringify(c.d)
  if(antes!==despues){cambios++;if(!revisar)writeFileSync(c.f,gzipSync(despues,{level:9}))}
 }
 console.log('celdas',celdas.map(c=>c.i+'_'+c.j+':'+nuevos.get(c).length+'/'+c.d[3].length).join(' '))
 console.log('zonas',zonasNuevas.map(z=>z.join(':')).join(' '))
 console.log('censo plantados',delCenso,'descartados',descartados,'| bosque',delBosque,'| celdas que cambian',cambios,revisar?'(sin escribir)':'')
}

if(process.argv.includes('--bajar'))await bajar()
else if(process.argv.includes('--canchas'))canchas()
else aplicar()
