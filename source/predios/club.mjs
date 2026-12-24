// Dos predios que salían como explanada de concreto (source/vacios/datos/clasificacion.json):
//  club   mancha 9231, Avenida Boyacá con Calle 147: Club de la Policía (golf corto), Centro de
//         Estudios Superiores, Escuela de Equitación, Colegio San Luis y el lago del suroccidente.
//  salle  mancha 3310, Calle 170 con Carrera 9: Colegio de La Salle. El lote en obra del norte
//         (Ciudad La Salle) no se toca: sigue en concreto.
//   node source/predios/club.mjs [--revisar]   aplica a las celdas y a los datos de dist/predioClub.js
//   node source/predios/club.mjs --bajar       vuelve a bajar OSM y los lotes de Catastro
// Qué hace:
//  1. Quita de cada celda lo que este guion haya puesto antes (etiqueta 'predioClub').
//  2. Cubre los dos lotes con pasto (tipo 1) y con bosque (tipo 2) la masa cerrada de copas.
//  3. Planta árboles donde la clasificación de la imagen (source/parques/cobertura.mjs) ve copas,
//     sin pisar vías, edificios, canchas, agua ni pisos duros.
//  4. Escribe en dist/predioClub.js, por celda, los pisos, vías internas, canchas, cupos, trampas de
//     arena, estanques y arcos: vías y canchas de OSM; lo que OSM no tiene, de datos/club_trazos.json.
//  5. Quita la huella catastral 2211120642, una casa que ya no existe: hoy es una cancha de tenis.
// Es idempotente: correrlo dos veces deja los mismos bytes.
// Fuentes: OpenStreetMap (ODbL), lotes de Catastro Distrital (CC BY 4.0) y clasificación y trazos
// propios mirando Esri World Imagery. Ninguna imagen entra al juego.
import {readFileSync,writeFileSync} from 'node:fs'
import {RAIZ,aJuego,leerCelda,escribirCelda,caja,celdaDe,Rejilla,leerCobertura,azar,simplificar,recortarLinea} from '../parques/comun.mjs'
const D=RAIZ+'source/predios/datos/',MODULO=RAIZ+'dist/predioClub.js',ETIQUETA='predioClub'
const revisar=process.argv.includes('--revisar')
const LINDERO=664528659,GOLF=402785401
const predios={
 club:{i:[-20,-17],j:[-20,-17],lotes:['009132004001'],caja:[-74.0765,4.7300,-74.0655,4.7405]},
 salle:{i:[-8,-6],j:[-33,-31],lotes:['008529003003']},
}
const HUELLA_VIEJA=2211120642

async function bajar(){
 const xml=await (await fetch('https://api.openstreetmap.org/api/0.6/map?bbox='+predios.club.caja.join(','),{headers:{'User-Agent':'bogotown-parques'}})).text()
 const nodos=new Map()
 for(const m of xml.matchAll(/<node id="(\d+)"[^>]*?lat="([-\d.]+)" lon="([-\d.]+)"/g))nodos.set(m[1],[+m[3],+m[2]])
 const vias=[]
 for(const m of xml.matchAll(/<way id="(\d+)"[^>]*>([\s\S]*?)<\/way>/g)){
  const tags=Object.fromEntries([...m[2].matchAll(/<tag k="([^"]*)" v="([^"]*)"\/>/g)].map(a=>[a[1],a[2]])),id=+m[1]
  if(id!==LINDERO&&id!==GOLF&&tags.highway!=='service'&&tags.leisure!=='pitch')continue
  vias.push({id,tags,geometria:[...m[2].matchAll(/<nd ref="(\d+)"/g)].map(a=>nodos.get(a[1])).filter(Boolean)})
 }
 const lindero=vias.find(v=>v.id===LINDERO)?.geometria.map(p=>aJuego(...p))
 if(!lindero)throw Error('Falta el lindero en OSM')
 const quedan=vias.filter(v=>{if(v.id===LINDERO)return true;const g=v.geometria.map(p=>aJuego(...p));return g.filter(p=>dentro(lindero,...p)).length>g.length/2})
 for(const v of quedan)for(const k of Object.keys(v.tags))if(!['highway','service','oneway','surface','leisure','sport','junction','name','barrier'].includes(k))delete v.tags[k]
 const hoy=new Date().toISOString().slice(0,10)
 writeFileSync(D+'club_osm.json',JSON.stringify({fuente:'OpenStreetMap, API 0.6, '+hoy,licencia:'ODbL 1.0, © colaboradores de OpenStreetMap',vias:quedan}))
 const lotes=Object.values(predios).flatMap(p=>p.lotes)
 const u='https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/catastro/lote/MapServer/0/query?where='+encodeURIComponent("LOTCODIGO IN ('"+lotes.join("','")+"')")+'&outFields=LOTCODIGO&outSR=4326&f=geojson'
 const g=await (await fetch(u)).json()
 if(g.features?.length!==lotes.length)throw Error('Faltan lotes de Catastro')
 writeFileSync(D+'club_lotes.json',JSON.stringify({fuente:'Catastro Distrital, capa Lote, '+hoy,licencia:'CC BY 4.0',
  lotes:Object.fromEntries(g.features.map(f=>[f.properties.LOTCODIGO,f.geometry.coordinates[0].map(p=>p.map(v=>+v.toFixed(7)))]))}))
 console.log('OSM',quedan.length,'vías; lotes',g.features.length)
}

// --- Geometría -----------------------------------------------------------
function dentro(r,x,z){let s=false;for(let a=0,b=r.length-1;a<r.length;b=a++){const [xa,za]=r[a],[xb,zb]=r[b];if((za>z)!==(zb>z)&&x<(xb-xa)*(z-za)/(zb-za)+xa)s=!s}return s}
const area=r=>{let s=0;for(let k=0;k<r.length;k++){const [a,b]=r[k],[c,d]=r[(k+1)%r.length];s+=a*d-c*b}return s/2}
const red=v=>Math.round(v*10)/10
const media=r=>r.reduce(([a,b],[x,z])=>[a+x/r.length,b+z/r.length],[0,0])
// Sutherland-Hodgman contra la caja de la celda.
function recortar(r,id){
 const [X,Z]=caja(id)
 let s=r
 for(const [e,v,g] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]]){
  const n=[]
  for(let k=0;k<s.length;k++){
   const p=s[(k+s.length-1)%s.length],q=s[k],a=(p[e]-v)*g>=0,b=(q[e]-v)*g>=0
   if(a!==b){const t=(v-p[e])/(q[e]-p[e]);n.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])}
   if(b)n.push(q)
  }
  s=n
  if(!s.length)break
 }
 const o=[]
 for(const [x,z] of s){const q=[red(x),red(z)];if(!o.length||q[0]!==o.at(-1)[0]||q[1]!==o.at(-1)[1])o.push(q)}
 while(o.length>1&&o[0][0]===o.at(-1)[0]&&o[0][1]===o.at(-1)[1])o.pop()
 return o.length>2&&Math.abs(area(o))>1?o:null
}
const dm=r=>r.map(([x,z])=>[Math.round(x*10),Math.round(z*10)])
const m=r=>r.map(([x,z])=>[x/10,z/10])

// --- Aplicación ----------------------------------------------------------
// Especies por parches de 20 m, para que una hilera sea de un solo árbol: [perfil, forma, peso].
// Perfiles y formas de source/arbolado.py: urapán, eucalipto, acacia, pino, ciprés, caucho.
const especies={club:[[14,7,.24],[13,7,.2],[2,4,.16],[6,5,.22],[1,4,.18]],salle:[[1,4,.32],[14,7,.2],[2,4,.14],[6,5,.18],[5,5,.16]]}
const TOPE=420
function aplicar(){
 const trazos=JSON.parse(readFileSync(D+'club_trazos.json','utf8'))
 const osm=JSON.parse(readFileSync(D+'club_osm.json','utf8')).vias.map(v=>({...v,g:v.geometria.map(p=>aJuego(...p))}))
 const lotes=JSON.parse(readFileSync(D+'club_lotes.json','utf8')).lotes
 const salida={},resumen=[]
 let cambian=0
 for(const [nombre,p] of Object.entries(predios)){
  const t=trazos[nombre],celdas=[]
  for(let i=p.i[0];i<=p.i[1];i++)for(let j=p.j[0];j<=p.j[1];j++)celdas.push(i+'_'+j)
  const lote=p.lotes.map(l=>simplificar(lotes[l].slice(0,-1).map(q=>aJuego(...q)),.35))
  const terreno=nombre==='club'?[...lote,osm.find(v=>v.id===LINDERO).g.slice(0,-1)]:[recorteSalle(lote[0]),t.franjaSur]
  // Vías internas de OSM: calzada, y andén de concreto a los lados en las asfaltadas largas.
  const lineas=[]
  if(nombre==='club')for(const v of osm){
   if(v.tags.highway!=='service'||v.tags.service==='parking_aisle')continue
   const [cx,cz]=media(v.g),largo=v.g.reduce((s,q,i)=>i?s+Math.hypot(q[0]-v.g[i-1][0],q[1]-v.g[i-1][1]):0,0)
   const recebo=cx<-4880&&cz<-4930||cz<-5020,ancho=recebo?5:v.id===268663391?9:v.tags.oneway==='yes'?6.4:largo<25?4.6:6.8
   if(!recebo&&largo>60)lineas.push(['anden',ancho+3,v.g])
   lineas.push([recebo?'recebo':'asfalto',ancho,v.g])
  }
  lineas.push(...t.lineas)
  const canchas=[...t.canchas]
  if(nombre==='club')for(const v of osm)if(v.tags.leisure==='pitch'&&v.g.length===5&&['soccer','tennis'].includes(v.tags.sport))
   canchas.push([v.tags.sport==='tennis'?'arcilla':'soccer',v.g.slice(0,4).map(q=>q.map(red))])
  // Lo duro, donde no va árbol ni bosque.
  const R=new Rejilla(celdas,1),duro=R.nueva(),propio=R.nueva(),base={}
  for(const r of terreno)propio.poligono([r],k=>propio.g[k]=1)
  for(const [,r] of t.pisos)duro.poligono([r],k=>duro.g[k]=1)
  for(const r of [...canchas,...(t.multiples??[]),...(t.pintadas??[])].map(c=>c.at(-1)))duro.poligono([r],k=>duro.g[k]=1)
  for(const r of t.estanques??[])duro.poligono([r],k=>duro.g[k]=1)
  for(const [x,z,r] of [...(t.greens??[]),...(t.bunkers??[])])duro.banda([[x,z],[x+.1,z]],r+.5,k=>duro.g[k]=1)
  for(const [,w,l] of lineas)duro.banda(l,w/2+.6,k=>duro.g[k]=1)
  if(t.pista)duro.banda(t.pista,3.6,k=>duro.g[k]=1)
  for(const id of celdas){
   const d=leerCelda(id);if(!d)continue
   base[id]=d
   d[1]=d[1].filter(e=>e[0]!==HUELLA_VIEJA)
   d[2]=d[2].filter(z=>z[2]!==ETIQUETA)
   d[3]=d[3].filter(a=>a[5]!==ETIQUETA)
   for(const v of d[0])duro.banda(m(v[3]),v[0]/100+2.5,k=>duro.g[k]=1)
   for(const e of d[1])if(Array.isArray(e[3])&&e[3].length>2){const r=m(e[3]);duro.poligono([r],k=>duro.g[k]=1);duro.banda([...r,r[0]],1.2,k=>duro.g[k]=1)}
   for(const [c,r] of d[2]){
    if(c>=3&&c<=5)duro.poligono([m(r)],k=>duro.g[k]=1)
    if(c>=6)duro.banda(m(r),2,k=>duro.g[k]=1)
   }
  }
  // Copas de la imagen; en La Salle las sombras cerradas entre árboles se clasificaron como agua.
  const cob=leerCobertura(nombre==='club'?'club':'lasalle')
  if(cob.X0!==R.X0||cob.Z0!==R.Z0||cob.W!==R.W||cob.H!==R.H)throw Error('La cobertura no cubre las celdas de '+nombre)
  const copa=R.nueva(),monte=R.nueva()
  for(let k=0;k<copa.g.length;k++){const c=cob.clase[k];copa.g[k]=(c===2||nombre==='salle'&&c===3)&&propio.g[k]&&!duro.g[k]?1:0}
  monte.g.set(copa.g);monte.cerrar(2).abrir(4)
  for(let k=0;k<copa.g.length;k++)if(!propio.g[k]||duro.g[k])monte.g[k]=0
  // En el golf el suelo es prado cortado también bajo los árboles.
  if(nombre==='club')monte.poligono([osm.find(v=>v.id===GOLF).g],k=>monte.g[k]=0)
  // Árboles de la copa más ancha a la más estrecha.
  const dist=copa.distancia(),lejos=R.nueva();for(let k=0;k<lejos.g.length;k++)lejos.g[k]=duro.g[k]?0:1
  const claro=lejos.distancia(),orden=[]
  for(let k=0;k<dist.length;k++)if(dist[k]>=1.8&&claro[k]>=2)orden.push(k)
  orden.sort((a,b)=>dist[b]-dist[a]||a-b)
  const nuevos={},indice=new Map(),clave=(x,z)=>Math.floor(x/12)+','+Math.floor(z/12)
  const anotar=q=>{const c=clave(q[0],q[1]);indice.has(c)||indice.set(c,[]);indice.get(c).push(q)}
  const golf=nombre==='club'?osm.find(v=>v.id===GOLF).g.slice(0,-1):null,ajeno=a=>golf&&dentro(golf,a[0]/10,a[1]/10)
  const quedan={};for(const id in base){quedan[id]=base[id][3].filter(a=>!ajeno(a));for(const a of quedan[id])anotar([a[0]/10,a[1]/10,2.6])}
  let puestos=0
  for(const [x,z,h,f,e] of t.arboles??[]){anotar([x,z,2.5]);(nuevos[celdaDe(x,z)]??=[]).push([Math.round(x*10),Math.round(z*10),h,f,e,ETIQUETA])}
  for(const k of orden){
   const [x,z]=R.centro(k),id=celdaDe(x,z),r=Math.min(4.6,Math.max(2,dist[k]*.85))
   if(!base[id]||quedan[id].length+(nuevos[id]?.length??0)>=TOPE)continue
   let libre=true
   for(let a=-1;a<=1&&libre;a++)for(let b=-1;b<=1&&libre;b++)for(const q of indice.get((Math.floor(x/12)+a)+','+(Math.floor(z/12)+b))??[])
    if(Math.hypot(q[0]-x,q[1]-z)<(q[2]+r)*.92){libre=false;break}
   if(!libre)continue
   anotar([x,z,r])
   const rnd=azar(Math.round(x*10)*73856093^Math.round(z*10)*19349663)
   let e=azar(Math.floor(x/20)*83492791^Math.floor(z/20)*2971215073)(),especie=especies[nombre][0]
   for(const s of especies[nombre]){if(e<s[2]){especie=s;break}e-=s[2]}
   const h=Math.round(Math.min(17,4.4+r*1.9+rnd()*2.6)*2)/2
   ;(nuevos[id]??=[]).push([Math.round((x+rnd()-.5)*10),Math.round((z+rnd()-.5)*10),h,especie[1],especie[0],ETIQUETA]);puestos++
  }
  // Celdas.
  for(const id in base){
   const d=base[id]
   for(const r of terreno){const q=recortar(r,id);if(q)d[2].push([1,dm(q),ETIQUETA])}
   for(const r of monte.contornos(id,220,1.4))d[2].push([2,r,ETIQUETA])
   d[3].push(...(nuevos[id]??[]))
   if(revisar?JSON.stringify(leerCelda(id))!==JSON.stringify(d):escribirCelda(id,d))cambian++
   resumen.push([id,'árboles',nuevos[id]?.length??0,'de',d[3].length,'monte',d[2].filter(z=>z[0]===2&&z[2]===ETIQUETA).length].join(' '))
  }
  // Datos del módulo, por celda.
  const poner=(id,k,v)=>{if(base[id])((salida[id]??={})[k]??=[]).push(v)}
  const porCentro=(k,v,r)=>poner(celdaDe(...media(r)),k,v)
  for(const id in base){
   for(const r of terreno){const q=recortar(r,id);if(q)poner(id,'prado',q)}
   if(golf){const q=recortar(golf,id);if(q)poner(id,'golf',q)}
   for(const [c,r] of t.pisos){const q=recortar(r,id);if(q)poner(id,'pisos',[c,q])}
   for(const r of t.estanques??[]){const q=recortar(r,id);if(q)poner(id,'estanques',q)}
   if(t.losaAzul){const q=recortar(t.losaAzul,id);if(q)poner(id,'pisos',['azul',q])}
   for(const [c,w,l] of lineas)for(const q of recortarLinea(l,id))poner(id,'lineas',[c,red(w),m(q)])
   if(t.pista)for(const q of recortarLinea(t.pista,id))poner(id,'pista',m(q))
  }
  for(const c of canchas)porCentro('canchas',c,c[1])
  for(const c of t.multiples??[])porCentro('multiples',c,c[2])
  for(const c of t.pintadas??[])porCentro('pintadas',c,c[2])
  for(const c of t.cupos)porCentro('cupos',c,[c[0],c[1]])
  for(const c of t.arcos)porCentro('arcos',c,c)
  for(const c of t.bunkers??[])poner(celdaDe(c[0],c[1]),'bunkers',c)
  for(const c of t.greens??[])poner(celdaDe(c[0],c[1]),'greens',c)
  for(const c of t.banderas??[])poner(celdaDe(...c),'banderas',c)
  for(const c of t.juegosInfantiles??[])poner(celdaDe(...c),'juegos',c)
  if(t.tablero)porCentro('tablero',t.tablero,t.tablero)
  if(t.cupula)poner(celdaDe(...t.cupula),'cupula',t.cupula)
  resumen.push(nombre+': '+puestos+' árboles de '+orden.length+' candidatos')
 }
 // Los datos van entre dos marcas del módulo.
 const texto=readFileSync(MODULO,'utf8'),[a,b]=['const datos={ // generado por source/predios/club.mjs','} // fin de los datos generados']
 const i=texto.indexOf(a),j=texto.indexOf(b)
 if(i<0||j<i)throw Error('Faltan las marcas de datos en dist/predioClub.js')
 const filas=Object.keys(salida).sort().map(id=>JSON.stringify(id)+':'+JSON.stringify(salida[id])+',')
 const nuevo=texto.slice(0,i)+a+'\n'+filas.join('\n')+'\n'+texto.slice(j)
 const modulo=nuevo!==texto
 if(modulo&&!revisar)writeFileSync(MODULO,nuevo)
 console.log(resumen.join('\n'))
 console.log('celdas del módulo:',Object.keys(salida).sort().join(' '))
 console.log('celdas que cambian',cambian,'| módulo',modulo?'cambia':'igual',revisar?'(sin escribir)':'')
}
// El lote de La Salle trae al norte una lengua de la futura Carrera 10 dentro de la obra: el
// colegio termina en su muro, sobre la línea que une (-1757.6,-8429.4) con (-1931.6,-8342.9).
function recorteSalle(r){
 const A=[-1757.6,-8429.4],B=[-1931.6,-8342.9],lado=([x,z])=>(B[0]-A[0])*(z-A[1])-(B[1]-A[1])*(x-A[0])<.6*Math.hypot(B[0]-A[0],B[1]-A[1])
 const q=[]
 for(let k=0;k<r.length;k++){
  const a=r[(k+r.length-1)%r.length],b=r[k],s=lado(a),t=lado(b)
  if(s!==t){let u=0,v=1;for(let n=0;n<30;n++){const c=(u+v)/2,p=[a[0]+(b[0]-a[0])*c,a[1]+(b[1]-a[1])*c];if(lado(p)===s)u=c;else v=c}
   q.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u])}
  if(t)q.push(b)
 }
 return q
}
if(process.argv.includes('--bajar'))await bajar()
else aplicar()
