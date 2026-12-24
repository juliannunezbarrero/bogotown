// Escuela de Cadetes de Policía General Santander (predio C, mancha 42053).
//   node source/predios/policia.mjs [--revisar]   celdas urbanas y dist/predioPoliciaDatos.js
//   node source/predios/policia.mjs --bajar       vuelve a bajar OSM, los lotes y el censo de árboles
//   node source/predios/policia.mjs --copas       vuelve a sacar las copas de la imagen aérea
// Antes: OSM dibuja el recinto como un solo "amenity=police" que el generador no clasifica, y sus
// vías son "access=private", así que las 60 ha salían en concreto por defecto. En la realidad es
// césped con pista atlética, campo de paradas con tribuna, canchas, calles arboladas y masas de
// eucalipto. Sólo se representa lo que se ve por fuera en mapas públicos.
// Qué hace, en cada celda urbana que toca el recinto:
//  1. Quita lo que este guion haya puesto antes (etiqueta 'policia' en zonas y árboles).
//  2. Pone el contorno en pasto (tipo 1) para el mapa y el lindero, y los senderos peatonales de OSM (tipo 6).
//  3. Planta el censo del Jardín Botánico y completa las masas que el censo no recorre con las
//     copas vistas en la aérea (datos/policia_copas.json), sin pisar vías, canchas ni edificios.
// Lo demás (calles internas, parqueaderos, canchas, pista, tribuna) va por celda a
// dist/predioPoliciaDatos.js y lo dibuja dist/predioPolicia.js.
// Es idempotente: correrlo dos veces deja los mismos bytes. --revisar sólo informa.
import {readFileSync,writeFileSync,existsSync,rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {aJuego,aGeo,RAIZ,leerCelda,escribirCelda,rutaCelda,celdaDe,caja,recortarLinea,leerCobertura,Rejilla,azar} from '../parques/comun.mjs'

const D=RAIZ+'source/predios/datos/',ETIQUETA='policia'
const revisar=process.argv.includes('--revisar')
const RECINTO=1014450141,ESTACION=642708401
const CELDAS=[];for(let i=-15;i<=-12;i++)for(let j=48;j<=52;j++)CELDAS.push(i+'_'+j)
const leer=n=>JSON.parse(readFileSync(D+n,'utf8'))
const trazos=leer('policia_trazos.json')

// --- Geometría -----------------------------------------------------------
const dentro=(r,x,z)=>{let s=false;for(let a=0,b=r.length-1;a<r.length;b=a++){const [xa,za]=r[a],[xb,zb]=r[b];if((za>z)!==(zb>z)&&x<(xb-xa)*(z-za)/(zb-za)+xa)s=!s}return s}
const area=r=>{let s=0;for(let k=0;k<r.length;k++){const [a,b]=r[k],[c,d]=r[(k+1)%r.length];s+=a*d-c*b}return s/2}
const distSeg=(x,z,[a,b],[c,d])=>{const dx=c-a,dz=d-b,l=dx*dx+dz*dz,t=l?Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/l)):0;return Math.hypot(x-a-t*dx,z-b-t*dz)}
const distLinea=(l,x,z)=>{let m=Infinity;for(let k=1;k<l.length;k++)m=Math.min(m,distSeg(x,z,l[k-1],l[k]));return m}
const cerrar=r=>[...r,r[0]]
// Sutherland-Hodgman contra la caja de la celda.
function recortar(r,id,[X,Z,l]=[...caja(id),256]){
 const lados=[[0,X,1],[0,X+l,-1],[1,Z,1],[1,Z+l,-1]]
 let s=r
 for(const [e,v,g] of lados){
  const n=[],ok=p=>(p[e]-v)*g>=0,corte=(p,q)=>{const t=(v-p[e])/(q[e]-p[e]),c=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];c[e]=v;return c}
  for(let k=0;k<s.length;k++){const p=s[(k+s.length-1)%s.length],q=s[k]
   if(ok(q)){if(!ok(p))n.push(corte(p,q));n.push(q)}else if(ok(p))n.push(corte(p,q))}
  s=n;if(!s.length)break
 }
 return s
}
// Parte una cinta por celda. Donde el borde la corta en diagonal, el tramo se alarga lo que haga
// falta para que las dos mitades se encimen y no quede una cuña de pasto en la calzada.
function tramosCinta(l,w,id){
 const [X,Z]=caja(id),borde=(v,o)=>Math.abs(v-o)<.11||Math.abs(v-o-256)<.11
 return recortarLinea(l,id).map(t=>{
  const p=t.map(q=>q.map(v=>v/10)),n=p.length
  for(const [e,v] of [[0,1],[n-1,n-2]]){
   const [x,z]=p[e],dx=x-p[v][0],dz=z-p[v][1],L=Math.hypot(dx,dz)
   if([l[0],l.at(-1)].some(q=>Math.hypot(q[0]-x,q[1]-z)<.2))continue
   const k=Math.min(w,w/2*(borde(x,X)?Math.abs(dz/dx):borde(z,Z)?Math.abs(dx/dz):0))/L
   p[e]=r2([x+dx*k,z+dz*k])
  }
  return p
 })
}
const r2=p=>p.map(v=>Math.round(v*100)/100)
const dm=r=>r.map(p=>p.map(v=>Math.round(v*10)))
const limpio=r=>r.filter((p,k)=>{const q=r[(k+r.length-1)%r.length];return Math.hypot(p[0]-q[0],p[1]-q[1])>.1})

// --- Descarga ------------------------------------------------------------
const CENSO='https://services8.arcgis.com/GMS8EQ8cdBashx1Z/arcgis/rest/services/ARBOLADO_URBANO_BOGOTA/FeatureServer/0/query'
const LOTES='https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/catastro/lote/MapServer/0/query'
async function bajar(){
 const hoy=new Date().toISOString().slice(0,10),env='-74.1370,4.5840,-74.1270,4.5950'
 const xml=await (await fetch('https://api.openstreetmap.org/api/0.6/map?bbox='+env,{headers:{'User-Agent':'bogotown-predios'}})).text()
 const nodos=new Map();for(const m of xml.matchAll(/<node id="(\d+)"[^>]*?lat="([-\d.]+)" lon="([-\d.]+)"/g))nodos.set(m[1],[+m[3],+m[2]])
 const todas=[...xml.matchAll(/<way id="(\d+)"[^>]*>([\s\S]*?)<\/way>/g)].map(m=>({id:+m[1],
  tags:Object.fromEntries([...m[2].matchAll(/<tag k="([^"]*)" v="([^"]*)"\/>/g)].map(t=>[t[1],t[2]])),
  geometria:[...m[2].matchAll(/<nd ref="(\d+)"\/>/g)].map(n=>nodos.get(n[1])).filter(Boolean)}))
 const lotes=await (await fetch(LOTES+"?where=LOTCODIGO+IN+('002405001001','002405001002','002405001003')&outFields=LOTCODIGO&outSR=4326&f=geojson")).json()
 if(lotes.features?.length!==3)throw Error('Catastro no devolvió los tres lotes')
 const L=lotes.features.map(f=>({codigo:f.properties.LOTCODIGO,anillo:(f.geometry.type==='Polygon'?f.geometry.coordinates:f.geometry.coordinates[0])[0]}))
 const recinto=todas.find(v=>v.id===RECINTO);if(!recinto)throw Error('Falta el recinto en OSM')
 const zonas=[recinto.geometria,...L.map(l=>l.anillo)].map(r=>r.map(p=>aJuego(...p)))
 const en=p=>{const [x,z]=aJuego(...p);return zonas.some(r=>dentro(r,x,z))}
 const vias=todas.filter(v=>v.id===RECINTO||(v.tags.highway||v.tags.leisure||v.tags.amenity==='parking'||v.tags.barrier||v.id===ESTACION)&&v.geometria.filter(en).length>=v.geometria.length*.5)
 writeFileSync(D+'policia_osm.json',JSON.stringify({fuente:'OpenStreetMap, API 0.6, '+hoy,licencia:'ODbL 1.0, © colaboradores de OpenStreetMap',vias}))
 writeFileSync(D+'policia_lotes.json',JSON.stringify({fuente:'UAECD, catastro/lote, '+hoy,licencia:'Datos Abiertos Bogotá, CC BY 4.0',lotes:L}))
 const j=await (await fetch(`${CENSO}?geometry=${env}&geometryType=esriGeometryEnvelope&inSR=4326&outSR=4326&spatialRel=esriSpatialRelIntersects&outFields=Codigo_Arb,Nombre_Esp,Altura_Tot&orderByFields=Codigo_Arb&resultRecordCount=2000&f=json`)).json()
 if(j.error||j.exceededTransferLimit)throw Error('Censo incompleto: '+JSON.stringify(j.error))
 const arboles=j.features.filter(f=>en([f.geometry.x,f.geometry.y])).map(f=>[f.attributes.Codigo_Arb,+f.geometry.x.toFixed(7),+f.geometry.y.toFixed(7),+(+f.attributes.Altura_Tot).toFixed(2),f.attributes.Nombre_Esp||''])
 writeFileSync(D+'policia_arboles.json',JSON.stringify({fuente:'Censo del arbolado urbano de Bogotá, Jardín Botánico José Celestino Mutis (SIGAU), copia ArcGIS Online ARBOLADO_URBANO_BOGOTA, '+hoy,licencia:'Datos Abiertos Bogotá, CC BY 4.0',campos:['codigo','lon','lat','altura_m','especie'],arboles}))
 console.log('OSM',vias.length,'vías; censo',arboles.length,'árboles')
}
// Copas de la aérea: círculos separados, de la más ancha a la más estrecha. Usa la clasificación de
// source/parques/cobertura.mjs y sólo guarda centros y radios.
function copas(){
 const f=RAIZ+'source/parques/datos/cobertura_policia.json'
 if(!existsSync(f))execFileSync(process.execPath,[RAIZ+'source/parques/cobertura.mjs','policia',CELDAS.join(',')],{stdio:'inherit'})
 const c=leerCobertura('policia'),R=new Rejilla(CELDAS,1),{recinto,estacion}=base()
 const m=R.nueva();for(let k=0;k<m.g.length;k++)m.g[k]=c.clase[k]>=2?1:0
 // Las sombras de los edificios también son oscuras: se quita la huella y tres metros alrededor.
 const ed=R.nueva()
 for(const id of CELDAS)for(const e of leerCelda(id)?.[1]??[])ed.poligono([e[3].map(([x,z])=>[x/10,z/10])],k=>ed.g[k]=1)
 ed.g=ed.dilatar_(ed.g,3);for(let k=0;k<m.g.length;k++)if(ed.g[k])m.g[k]=0
 m.abrir(1)
 const d=m.distancia(),orden=[];for(let k=0;k<d.length;k++)if(d[k]>=2.5)orden.push(k)
 orden.sort((a,b)=>d[b]-d[a]||a-b)
 const lista=[]
 for(const k of orden){
  const [x,z]=R.centro(k),r=Math.min(5,Math.max(2.4,d[k]*.9))
  if(!dentro(recinto,x,z)&&!dentro(estacion,x,z)||lista.some(q=>Math.hypot(q[0]-x,q[1]-z)<(q[2]+r)*.95))continue
  lista.push([x,z,Math.round(r*10)/10])
 }
 writeFileSync(D+'policia_copas.json',JSON.stringify({fuente:c.fuente,campos:['x','z','radio'],copas:lista}))
 rmSync(f);console.log('copas',lista.length)
}
function base(){
 const osm=new Map(leer('policia_osm.json').vias.map(v=>[v.id,v]))
 const linea=id=>{const v=osm.get(id);if(!v)throw Error('Falta la vía '+id);return v.geometria.map(p=>aJuego(...p))}
 const anillo=id=>{const r=linea(id);if(Math.hypot(r[0][0]-r.at(-1)[0],r[0][1]-r.at(-1)[1])<.5)r.pop();return r}
 return {osm,linea,anillo,recinto:anillo(RECINTO),estacion:anillo(ESTACION)}
}

// --- Árboles: misma forma y perfil que source/arbolado.py y simonBolivar.mjs ----------------
const PERFILES=[[1,'urapan'],[2,'eucalipto'],[3,'sauce'],[4,'roble','nogal','cedro'],[5,'caucho'],[6,'acacia','leucaena','carbonero'],[7,'liquidambar','estoraque'],
 [8,'guayacan'],[9,'magnolio','magnolia','eugenia','holly'],[10,'yarumo','schefflera','pategallina'],[11,'sangregao','higuerillo','drago'],[12,'cerezo','aliso','arrayan','laurel','jazmin'],
 [13,'cipres','tuya'],[15,'araucaria','pino candelabro'],[14,'pino','romeron'],[16,'palma de cera','palma blanca'],[17,'palma','palmiche'],[18,'chicala','chirlobirlo'],
 [19,'fucsia','cayeno','sietecueros','siete cueros','abutilon'],[20,'cajeto'],[21,'falso pimiento'],[22,'alcaparro','canafistula'],[23,'sauco']]
const ascii=s=>s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'')
const perfil=n=>{const a=ascii(n);for(const [k,...t] of PERFILES)if(t.some(q=>a.includes(q)))return k;return 0}
function forma(h,nombre){
 const n=ascii(nombre)
 if(h<3)return 8
 if(n.includes('palm'))return 6
 if(['cipres','pino','araucaria','conifera'].some(t=>n.includes(t)))return 7
 if(['eucalipto','urapan','sauce','chopo','alamo'].some(t=>n.includes(t)))return 4
 if(['caucho','roble','guayacan','acacia','flamboyan','nogal'].some(t=>n.includes(t)))return 5
 return 3
}
const MAX_CELDA=420

// --- Aplicación ----------------------------------------------------------
function aplicar(){
 const {osm,linea,anillo,recinto,estacion}=base()
 const lotes=leer('policia_lotes.json').lotes.map(l=>l.anillo.slice(0,-1).map(p=>aJuego(...p)))
 const forma4=q=>Array.isArray(q)?q:anillo(q).filter((p,i,r)=>{const a=r[(i+r.length-1)%r.length],b=r[(i+1)%r.length]
  // OSM parte algunos lados con un vértice intermedio: dejar sólo las esquinas.
  return Math.abs((p[0]-a[0])*(b[1]-p[1])-(p[1]-a[1])*(b[0]-p[0]))>8})
 const datos=Object.fromEntries(CELDAS.map(id=>[id,{}]))
 const poner=(id,k,v)=>{if(!datos[id])throw Error('Fuera de las celdas: '+k+' '+id);(datos[id][k]??=[]).push(v)}
 const medio=q=>[q.reduce((s,p)=>s+p[0],0)/q.length,q.reduce((s,p)=>s+p[1],0)/q.length]
 const obstaculos=[],suelo=[] // [linea, radio] y anillos que el arbolado no pisa
 // Calles internas.
 const calles=[...Object.entries(trazos.anchos).map(([id,w])=>[w,linea(+id)]),...trazos.vias.map(v=>[v.ancho,v.puntos])]
 for(const [w,l] of calles){
  obstaculos.push([l,w/2+1])
  for(const id of CELDAS)for(const t of tramosCinta(l,w,id))poner(id,'vias',[w,t])
 }
 const pisos=[...trazos.asfalto.map(r=>['road',r]),...trazos.parqueaderosOSM.map(i=>['road',anillo(i)]),...trazos.adoquin.map(r=>['pavers',r]),
  ...trazos.cemento.map(r=>['paving',r]),...trazos.tierra.map(r=>['tierra',r]),['arcilla',trazos.baseArcilla]]
 for(const [m,r] of pisos){
  if(m!=='tierra')suelo.push(r)
  for(const id of CELDAS){const q=limpio(recortar(r,id));if(q.length>=3&&Math.abs(area(q))>2)poner(id,'pisos',[m,q.map(r2)])}
 }
 {const {via,ancho}=trazos.alameda,l=linea(via);obstaculos.push([l,ancho/2]);for(const id of CELDAS)for(const t of tramosCinta(l,ancho,id))poner(id,'alameda',[ancho,t])}
 for(const [a,b] of trazos.bahias)poner(celdaDe(...medio([a,b])),'bahias',[a,b])
 // Deporte.
 for(const [tipo,lista] of Object.entries(trazos.canchas))for(const q of lista){const r=forma4(q);if(r.length!==4)throw Error('Cancha de '+r.length+' esquinas: '+q);suelo.push(r);poner(celdaDe(...medio(r)),'canchas',[tipo,r.map(r2)])}
 for(const q of trazos.fronton){const r=forma4(q);suelo.push(r);poner(celdaDe(...medio(r)),'fronton',r.map(r2))}
 for(const {centro,rumbo,largo,ancho} of trazos.futbol){
  const c=Math.cos(rumbo),s=Math.sin(rumbo),at=(u,v)=>r2([centro[0]+u*c-v*s,centro[1]+u*s+v*c])
  const r=[at(-largo/2,-ancho/2),at(largo/2,-ancho/2),at(largo/2,ancho/2),at(-largo/2,ancho/2)];suelo.push(r)
  poner(celdaDe(...centro),'canchas',['futbol',r])
 }
 {const {centro,rumbo}=trazos.pista,c=Math.cos(rumbo),s=Math.sin(rumbo),e=[-42.195,42.195].map(u=>[centro[0]+u*c,centro[1]+u*s])
  obstaculos.push([e,36.5+8*1.22+1]);poner(celdaDe(...centro),'pista',[...centro,rumbo])}
 {const l=linea(trazos.obstaculos.via);obstaculos.push([l,3])
  poner(celdaDe(...medio(l)),'obstaculos',{linea:l.map(r2),piezas:trazos.obstaculos.piezas})}
 // La pista del colegio Nuestra Señora de Fátima: anillo entre sus dos trazos de OSM.
 {const f=anillo(255361147),i=anillo(69094507);poner(celdaDe(...medio(f)),'anillo',[f.map(r2),i.map(r2)]);suelo.push(f)}
 for(const t of trazos.tribuna){poner('-13_49','tribuna',t);suelo.push([...t.campo,...t.calle.slice().reverse()])}
 for(const t of trazos.gradas){poner(celdaDe(...medio(t.campo)),'gradas',t);suelo.push([...t.campo,...t.calle.slice().reverse()])}
 poner(celdaDe(...medio(trazos.carpa)),'carpa',trazos.carpa);suelo.push(trazos.carpa)
 poner(celdaDe(...medio(trazos.marquesina)),'marquesina',trazos.marquesina)
 {const {centro,radio}=trazos.rotonda;poner(celdaDe(...centro),'rotonda',[...centro,radio]);obstaculos.push([[centro,centro],radio+1])}
 suelo.push(...trazos.claros,...trazos.sinArboles)

 // Interior de la pista: el generador había repartido árboles al azar en esa cancha.
 const ovalo=[]
 {const {centro,rumbo}=trazos.pista,R=47;for(const g of [1,-1])for(let i=0;i<=8;i++){const a=g*-Math.PI/2+Math.PI*i/8*1,u=g*42.195+R*Math.cos(a),v=R*Math.sin(a);ovalo.push(r2([centro[0]+u*Math.cos(rumbo)-v*Math.sin(rumbo),centro[1]+u*Math.sin(rumbo)+v*Math.cos(rumbo)]))}}
 // Árboles.
 const celdas=new Map(CELDAS.filter(rutaCelda).map(id=>[id,leerCelda(id)])),predios=[]
 for(const d of celdas.values()){
  d[2]=d[2].filter(z=>z[2]!==ETIQUETA&&z[3]!==ETIQUETA);d[3]=d[3].filter(a=>a[5]!==ETIQUETA)
  for(const v of d[0])obstaculos.push([v[3].map(([x,z])=>[x/10,z/10]),v[0]/200+1.5])
  for(const e of d[1])predios.push(cerrar(e[3].map(([x,z])=>[x/10,z/10])))
  for(const [k,r] of d[2])if(k===3||k===4||k===5)suelo.push(r.map(([x,z])=>[x/10,z/10]));else if(k>=6&&k<=8)obstaculos.push([r.map(([x,z])=>[x/10,z/10]),[.45,.6,1.25][k-6]+.6])
 }
 const senderos=[...osm.values()].filter(v=>v.tags.highway==='footway').map(v=>linea(v.id))
 for(const l of senderos)obstaculos.push([l,1.4])
 const conCaja=(l,f)=>l.map(e=>{const p=f(e);let a=1/0,b=-1/0,c=1/0,d=-1/0;for(const [x,z] of p){a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,z);d=Math.max(d,z)}return [a,b,c,d,e]})
 const O=conCaja(obstaculos,e=>e[0]),P=conCaja(predios,e=>e),S=conCaja(suelo.map(cerrar),e=>e)
 const toca=([a,b,c,d],x,z,m)=>x>a-m&&x<b+m&&z>c-m&&z<d+m
 // La reja y su seto corren por el lindero: los troncos quedan a más de 1,8 m.
 const enPredio=(x,z)=>(dentro(recinto,x,z)||dentro(estacion,x,z))
 const linde=[cerrar(recinto),cerrar(estacion)]
 const libre=(x,z,r)=>{
  if(!enPredio(x,z)&&!lotes.some(l=>dentro(l,x,z))||linde.some(l=>distLinea(l,x,z)<1.8))return false
  for(const q of O)if(toca(q,x,z,q[4][1]+r)&&distLinea(q[4][0],x,z)<q[4][1]+r*.4)return false
  for(const q of P)if(toca(q,x,z,r+2)&&(dentro(q[4],x,z)||distLinea(q[4],x,z)<r*.6+.8))return false
  for(const q of S)if(toca(q,x,z,2)&&(dentro(q[4],x,z)||distLinea(q[4],x,z)<1))return false
  return true
 }
 const rejilla=new Map(),clave=(u,v)=>u+','+v
 const ocupar=(x,z)=>{const k=clave(Math.floor(x/6),Math.floor(z/6));rejilla.has(k)?rejilla.get(k).push([x,z]):rejilla.set(k,[[x,z]])}
 const vecino=(x,z,r)=>{const u=Math.floor(x/6),v=Math.floor(z/6);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const q of rejilla.get(clave(u+a,v+b))??[])if(Math.hypot(q[0]-x,q[1]-z)<r)return true;return false}
 for(const d of celdas.values())for(const [x,z] of d[3])ocupar(x/10,z/10)
 const cuenta={censo:0,copas:0,viveros:0,sinSitio:0}
 const plantar=(que,x,z,h,t,k,sep,r)=>{
  const d=celdas.get(celdaDe(x,z))
  if(!d||d[3].length>=MAX_CELDA||!libre(x,z,r)||vecino(x,z,sep)){cuenta.sinSitio++;return}
  d[3].push([Math.round(x*10),Math.round(z*10),Math.min(34,Math.round(h*2)/2),t,k,ETIQUETA]);ocupar(x,z);cuenta[que]++
 }
 const censo=leer('policia_arboles.json').arboles.map(([cod,lo,la,h,n])=>[...aJuego(lo,la),h,n,cod]).filter(a=>a[2]>=1.35).sort((a,b)=>b[2]-a[2]||a[4]-b[4])
 for(const [x,z,h,n] of censo)plantar('censo',x,z,h,forma(h,n),perfil(n),Math.min(3.6,Math.max(1.5,1.3+h*.13)),Math.min(2.5,h*.12))
 // Copas de la aérea. La especie no se ve: eucaliptos en las masas altas (fotos de calle de la
 // Transversal 42) y mezcla de urapán, acacia y pino en los demás.
 for(const [x,z,r] of leer('policia_copas.json').copas){
  const rnd=azar(Math.round(x*10)*73856093^Math.round(z*10)*19349663),e=rnd()
  const [k,t]=r>=4?(e<.65?[2,4]:e<.85?[1,4]:[14,7]):e<.3?[2,4]:e<.55?[1,4]:e<.8?[6,5]:[14,7]
  plantar('copas',x,z,5+r*2.1+rnd()*2.5,t,k,3.2+r*.35,r*.7)
 }
 // Arbolitos recién plantados que se ven como puntos en hilera.
 for(const {paso,puntos} of trazos.viveros){
  const rnd=azar(42053),[x0,x1]=[0,1].map(s=>Math[s?'max':'min'](...puntos.map(p=>p[0]))),[z0,z1]=[0,1].map(s=>Math[s?'max':'min'](...puntos.map(p=>p[1])))
  for(let x=x0;x<x1;x+=paso)for(let z=z0;z<z1;z+=paso){const X=x+(rnd()-.5)*2,Z=z+(rnd()-.5)*2,h=1.6+rnd()*1.3;if(dentro(puntos,X,Z))plantar('viveros',X,Z,h,8,12,3,.6)}
 }
 // Zonas. El colegio y la estación quedan en su pavimento.
 let cambios=0;const resumen=[]
 for(const [id,d] of celdas){
  const q=dm(limpio(recortar(recinto,id)));let n=0
  if(q.length>=3&&Math.abs(area(q))>400){
   n=Math.round(Math.abs(area(q))/100)
   // El contorno entero es para el mapa ('mapa': ciudad.js no lo dibuja en 3D). El pasto lo pone el
   // piso base (sinAnden en predioPolicia.js), que sigue el terreno sin asomarse sobre las canchas;
   // en los cuadros de 16 m que corta el lindero se completa con el pedazo exacto.
   d[2].push([1,q,'mapa',ETIQUETA])
   const [X,Z]=caja(id)
   for(let u=0;u<16;u++)for(let v=0;v<16;v++){
    const t=limpio(recortar(recinto,id,[X+u*16,Z+v*16,16])),a=t.length>2?Math.abs(area(t)):0
    if(a>4&&(a<255||!Object.keys(datos[id]).length))d[2].push([1,dm(t),ETIQUETA])
   }
  }
  for(const l of senderos)for(const t of recortarLinea(l,id))d[2].push([6,t,ETIQUETA])
  if(revisar?JSON.stringify(leerCelda(id))!==JSON.stringify(d):escribirCelda(id,d))cambios++
  resumen.push(id+':'+n+'m²/'+d[3].length)
 }
 const texto='// Generado por source/predios/policia.mjs. No editar a mano.\n// Vías, canchas y parqueaderos: © colaboradores de OpenStreetMap (ODbL); lo demás, trazado propio.\nexport const datos={\n'+
  Object.entries(datos).filter(([,v])=>Object.keys(v).length).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n}\nexport const claros='+JSON.stringify([...trazos.claros,ovalo,...datos[celdaDe(...trazos.futbol[1].centro)].canchas.filter(c=>c[0]==='futbol').map(c=>c[1])])+'\nexport const recinto='+JSON.stringify(recinto.map(r2))+'\n'
 const f=RAIZ+'dist/predioPoliciaDatos.js'
 if(!revisar&&(!existsSync(f)||readFileSync(f,'utf8')!==texto)){writeFileSync(f,texto);cambios++}
 console.log(resumen.join(' '));console.log(cuenta,'archivos que cambian',cambios,revisar?'(sin escribir)':'')
}
if(process.argv.includes('--bajar'))await bajar()
else if(process.argv.includes('--copas'))copas()
else aplicar()
