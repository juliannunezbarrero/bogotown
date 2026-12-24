// Rasante, accesos y estribos de los tableros viales.
//
//   node source/rasante_tableros.mjs        (reescribe dist/rasantesTableros.js)
//
// Los ejes de tableros.js (source/viaductos.py), titanVial.js, portalVial.js y
// boyaca.js guardan la cota de la losa relativa al MDT de cada estación. Así la
// losa copiaba cada ondulación del terreno de debajo: sobre la Séptima la 100
// bajaba 10 m en 30 m. Este posproceso fija, sin tocar esos archivos:
//  1. Accesos: la rampa de cada extremo libre no pasa del 8,5 % relativo y
//     empieza con un acuerdo vertical parabólico de 14 m (envolvente).
//  2. Rasante: la cota absoluta (MDT + h) sigue el terreno suavizado (gaussiana
//     de 25 a 45 m, extremos fijos) en vez del terreno crudo. En los primeros
//     metros de cada rampa la losa sigue a ras la calle donde empalma.
//  3. Gálibo: donde una calzada a ras cruza bajo el tablero se conserva al menos
//     la altura original (se levanta con una joroba suave si la rasante bajó).
//  4. Calzadas de TransMilenio pegadas a un tablero mixto toman su misma cota
//     absoluta: sin escalón entre las dos losas.
//  5. Estribos: desde cada extremo libre, la rampa es terraplén con muros
//     hasta que la losa pasa de 4,2 m (o el 70 % de su altura), salvo que una
//     calzada a ras cruce antes por debajo.
// El undécimo dato, [i, j], son las estaciones hasta donde llega el terraplén por cada lado (visto en foto).
// Un tablero con 'fijo' en el décimo dato (source/cruces) trae su cota medida: sólo se le ponen estribos y pilas.
// Salida: por tablero (clave grupo|nombre|x,z inicial) la lista de cotas h y
// los índices del último muro de estribo en cada extremo (-1 sin estribo) y,
// para los tableros que no traían pilas, las pilas nuevas [estación, lados].
import {readFile,writeFile} from 'node:fs/promises'
import {existsSync,readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {tablerosOriginales,claveTablero} from '../dist/viaductos.js'
import {grupoRincon} from '../dist/boyaca.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'
import {sectoresNorte} from '../dist/extensionNorte.js'
import {asignarNiveles} from '../dist/desniveles.js'
import {pasosInferiores} from '../dist/crucesZonas.js'
function distanciaEje(x,z,eje){
 let d=Infinity
 for(let i=1;i<eje.length;i++){
  const [a,b]=eje[i-1],[c,e]=eje[i],dx=c-a,dz=e-b,L=dx*dx+dz*dz||1
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/L))
  d=Math.min(d,Math.hypot(x-a-t*dx,z-b-t*dz))
 }
 return d
}

const dist=new URL('../dist/',import.meta.url)
// MDT original: los rellenos (rellenar_deprimidos, el de la 94 y
// rellenar_puentes) guardan en source/datos/mdt_*_original.json las cotas que
// cambiaron. Las h de los ejes de origen se diseñaron sobre ese MDT original,
// así que se reconstruye en memoria y cada tablero conserva su cota absoluta
// (h + MDT original) aunque debajo se haya rellenado. Sin esos archivos, el
// MDT original es el actual.
const datosDir=new URL('../source/datos/',import.meta.url)
const originales={}
if(existsSync(datosDir))for(const f of readdirSync(datosDir).filter(f=>/^mdt_.*original.*\.json$/.test(f)))
 Object.assign(originales,JSON.parse(readFileSync(new URL(f,datosDir),'utf8')))
const N=103
function reconstruir(ruta,b){
 const m=/mdt\/(-?\d+)_(-?\d+)\.bin/.exec(ruta)
 if(!m)return b
 const u=+m[1],v=+m[2]
 let a=new Uint8Array(b)
 if(a[0]===31&&a[1]===139)a=gunzipSync(a)
 const d=new Int16Array(a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength)),q=new Int32Array(N*N)
 for(let j=0;j<N;j++){let acum=0;for(let i=0,k=j*N;i<N;i++,k++){acum+=d[k];q[k]=acum+(j?q[k-N]:0)}}
 let cambios=0
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const o=originales[(i-51+u*96)+','+(j-51+v*96)]
  if(o!==undefined&&q[j*N+i]!==o){q[j*N+i]=o;cambios++}
 }
 if(!cambios)return b
 const r=new Int16Array(N*N)
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;r[k]=q[k]-(i?q[k-1]:0)-(j?q[k-N]:0)+(i&&j?q[k-N-1]:0)}
 return r.buffer
}
let modoOriginal=false
globalThis.fetch=async p=>{
 const ruta=String(p).split('?')[0],b=await readFile(new URL(ruta,dist))
 return new Response(modoOriginal?reconstruir(ruta,b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)):b)
}
await cargarRelieve()
const relieveOriginal=await import('../dist/relieve.js?original')
modoOriginal=true
await relieveOriginal.cargarRelieve()
modoOriginal=false
async function cargarAmbas(x,z){
 await cargarPagina(x,z)
 modoOriginal=true
 await relieveOriginal.cargarPagina(x,z)
 modoOriginal=false
}
const {abs,ceil,exp,floor,hypot,max,min}=Math
const limite=(a,b,c)=>max(b,min(c,a))
const suave=t=>{t=limite(t,0,1);return t*t*(3-2*t)}

const celdas=new Map()
async function vias(i,j){
 const id=i+'_'+j
 if(celdas.has(id))return celdas.get(id)
 const carpeta=sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':''
 const ruta=new URL('ciudad/'+carpeta+id+'.bin',dist),lista=[]
 if(existsSync(ruta)){
  const [v]=JSON.parse(gunzipSync(await readFile(ruta)))
  // Igual que ciudad.js: las copias de los tableros (nivel 2 o más) no se pintan a ras.
  asignarNiveles(v,id)
  for(const [cm,,nombre,path,,,nivel] of v.filter(q=>Math.abs(q[6]||0)<2))for(let k=1;k<path.length;k++){
   const [x,z]=path[k-1].map(n=>n/10),[X,Z]=path[k].map(n=>n/10)
   if(x!==X||z!==Z)lista.push({x,z,dx:X-x,dz:Z-z,w:cm/100,nombre})
  }
 }
 celdas.set(id,lista)
 return lista
}
async function calzadasCerca(eje){
 const ids=new Set()
 for(const [x,z] of eje)for(const a of [-1,0,1])for(const b of [-1,0,1])ids.add((floor((x+128)/256)+a)+'_'+(floor((z+243)/256)+b))
 const r=[]
 for(const id of ids)r.push(...await vias(...id.split('_').map(Number)))
 return r
}
// ¿Cruza una calzada a ras bajo la estación k? (ángulo de más de 37°)
function cruce(lista,eje,k){
 const [x,z]=eje[k],a=eje[max(0,k-1)],b=eje[min(eje.length-1,k+1)]
 const u=b[0]-a[0],v=b[1]-a[1],n=hypot(u,v)||1
 for(const s of lista){
  const l2=s.dx*s.dx+s.dz*s.dz,t=limite(((x-s.x)*s.dx+(z-s.z)*s.dz)/l2,0,1)
  if(hypot(x-s.x-s.dx*t,z-s.z-s.dz*t)>s.w+1)continue
  if(abs((u*s.dx+v*s.dz)/n/Math.sqrt(l2))<.8)return s
 }
 return null
}
function gauss(valores,s,sigma){
 // Extensión impar en los dos extremos: el resultado vale 0 donde la entrada vale 0.
 const n=valores.length,L=s.at(-1),r=[]
 for(let i=0;i<n;i++){
  let suma=0,peso=0
  for(let j=0;j<n;j++){
   for(const [d,signo] of [[s[j]-s[i],1],[-s[j]-s[i],-1],[2*L-s[j]-s[i],-1]]){
    if(abs(d)>3*sigma)continue
    const w=exp(-d*d/(2*sigma*sigma))
    suma+=w*valores[j]*signo;peso+=w
   }
  }
  r.push(peso?suma/peso:0)
 }
 return r
}

const gMax=.085,acuerdo=14
const resultado={},informe=[]
const {tableros:deViaductosPy}=await import('../dist/tableros.js')
const generados=deViaductosPy.length
const datos=[]
for(const [indice,t] of tablerosOriginales.entries()){
 const [grupo,nombre,,ancho,,bus]=t
 let eje=t[7],desde=0,hasta=eje.length-1
 // Empalme con un deprimido: si el extremo libre del tablero sigue por
 // dentro de la zanja (a menos del ancho + 1,5 m del eje de una ruta que ya
 // va 0,3 m o más bajo el terreno), el tablero se corta en la boca y desde
 // ahí sigue la rasante del deprimido (TM de Héroes en x -217, z 1548).
 const enZanja=([x,z])=>pasosInferiores.some(([,rutas])=>rutas.some(r=>{
  if(r[7])return false
  let mejor=Infinity,h=0
  for(const p of r[5]){const e=hypot(p[0]-x,p[1]-z);if(e<mejor){mejor=e;h=p[2]}}
  return mejor<r[0]+1.5&&h< -.3
 }))
 if(eje[0][2]<.28)while(desde<hasta-2&&enZanja(eje[desde]))desde++
 if(eje.at(-1)[2]<.28)while(hasta>desde+2&&enZanja(eje[hasta]))hasta--
 if(desde||hasta<eje.length-1){
  eje=eje.slice(desde,hasta+1).map((p,k,a)=>k===0&&desde||k===a.length-1&&hasta<t[7].length-1?[p[0],p[1],0,...p.slice(3)]:p)
 }
 for(const k of [0,floor(eje.length/2),eje.length-1])await cargarAmbas(eje[k][0],eje[k][1])
 for(let k=0;k<eje.length;k+=20)await cargarAmbas(eje[k][0],eje[k][1])
 const s=[0]
 for(let k=1;k<eje.length;k++)s.push(s[k-1]+hypot(eje[k][0]-eje[k-1][0],eje[k][1]-eje[k-1][1]))
 const T=eje.map(([x,z])=>altura(x,z))
 // Los perfiles a mano (El Dorado, El Rincón, Titán, Portal Norte) se
 // dibujaron sobre el MDT original compensando su relieve: conservan su cota
 // absoluta (h + MDT original) aunque debajo se haya rellenado. Los de
 // viaductos.py son h relativa a cualquier terreno (6,25 m constantes sobre el
 // valle de la Novena): siguen relativos al MDT actual, ya rellenado.
 const aMano=indice>=generados
 const h0=eje.map(([x,z,h],k)=>aMano?max(0,h+relieveOriginal.altura(x,z)-T[k]):h)
 // ¿Cruza sobre un deprimido? Entonces es la calle a ras sobre la losa.
 const sobreZanja=pasosInferiores.some(([,rutas])=>rutas.some(r=>!r[7]&&eje.some(([x,z])=>distanciaEje(x,z,r[5])<r[0]+2)))
 datos.push({indice,t,grupo,nombre,ancho,bus,eje,s,T,h0,sobreZanja,desde,hasta,oreja:grupo==='Orejas'})
}
// 1-3: rasante propia de cada tablero.
for(const d of datos){
 const {grupo,eje,s,T,h0}=d,n=eje.length,L=s.at(-1)
 if(d.oreja){d.h=[...h0];d.Y=h0.map((v,k)=>v+T[k]);continue}
 const fijo=grupo==='Aeropuerto El Dorado'||d.t[9]==='fijo'
 let h=[...h0]
 const libreA=h0[0]<.28,libreB=h0[n-1]<.28
 // Pie de cada rampa: el último punto a ras contado desde el extremo libre
 // (algunos ejes siguen varios metros a ras antes de empezar a subir).
 let pieA=0,pieB=n-1
 while(libreA&&pieA<n-1&&h0[pieA+1]<.05)pieA++
 while(libreB&&pieB>0&&h0[pieB-1]<.05)pieB--
 // Una calzada que cruza a ras sobre el arranque de la rampa (losa a menos
 // de 0,5 m) es un cruce a nivel: la rampa empieza después de ella.
 const listaPie=await calzadasCerca(eje)
 for(let k=pieA+1;libreA&&k<n&&h0[k]<.5;k++)if(cruce(listaPie,eje,k))pieA=k
 for(let k=pieB-1;libreB&&k>=0&&h0[k]<.5;k--)if(cruce(listaPie,eje,k))pieB=k
 // El Rincón trae perfiles a mano: sólo se le quitan los escalones.
 const gEnv=grupo===grupoRincon?.2:gMax
 const envolvente=d=>gEnv*(d<acuerdo?d*d/(2*acuerdo):d-acuerdo/2)
 const relativa=()=>{
  if(fijo)return
  for(let k=0;k<n;k++){
   if(libreA)h[k]=min(h[k],k<=pieA?h0[k]:h0[pieA]+envolvente(s[k]-s[pieA]))
   if(libreB)h[k]=min(h[k],k>=pieB?h0[k]:h0[pieB]+envolvente(s[pieB]-s[k]))
  }
 }
 relativa()
 if(!fijo&&grupo!==grupoRincon&&L<80&&libreA&&libreB){
  // Puentes cortos (canales, quebradas): cuerda entre las dos calles con una
  // flecha parabólica pequeña, no una joroba de 1,3 m.
  const flecha=d.sobreZanja?0:min(max(...h0),.02*L)
  h=s.map((q,k)=>max(0,T[0]+(T[n-1]-T[0])*q/L+4*flecha*q*(L-q)/(L*L)-T[k]))
 }else if(!fijo&&grupo!==grupoRincon&&L>20){
  const cuerda=s.map(q=>T[0]+(T[n-1]-T[0])*q/L)
  const sigma=limite(L/5,25,45)
  const S=gauss(T.map((v,k)=>v-cuerda[k]),s,sigma).map((v,k)=>v+cuerda[k])
  const nueva=h.map((v,k)=>max(0,v+suave(v/1.2)*(S[k]-T[k])))
  h=nueva
  // Pendiente absoluta: desde cada extremo libre la rasante sube a lo sumo
  // un 10 % (o 4 puntos sobre la calle si la calle ya sube más).
  for(const [libre,inicio,paso] of [[libreA,pieA,1],[libreB,pieB,-1]]){
   if(!libre)continue
   let j=inicio+paso,recorrido=0
   while(j>=0&&j<n&&recorrido<40){recorrido=abs(s[j]-s[inicio]);j+=paso}
   const calle=(T[j-paso]-T[inicio])/(recorrido||1)
   const g=max(.10,calle+.04),E=d=>g*(d<acuerdo?d*d/(2*acuerdo):d-acuerdo/2)
   for(let k=inicio+paso;k>=0&&k<n;k+=paso)h[k]=max(0,min(h[k],T[inicio]+h0[inicio]+E(abs(s[k]-s[inicio]))-T[k]))
  }
  // Gálibo sobre cada calzada que cruza por debajo: la losa vuelve a su altura
  // original y, como mínimo, a 4,5 m libres (5,5 m de rodadura; 5,95 m con
  // vigas). Una envolvente inferior del 12 % baja hacia cada extremo libre;
  // si el extremo está tan cerca que no alcanza, se levanta lo posible y el
  // cruce queda en la lista de cortos.
  const lista=await calzadasCerca(eje)
  const detallado=['NQS · Calle 92','Avenida Calle 100','Avenida Carrera 30','Avenida Carrera 68','Avenida Carrera 15','Avenida Carrera 11','Avenida Calle 116','Avenida Calle 80'].includes(grupo)
  const req=detallado?5.95:5.5,gC=.15,ac=14,Ec=d=>gC*(d<ac?d*d/(2*ac):d-ac/2)
  const objetivos=[]
  for(let k=1;k<n-1;k++){
   if(h0[k]<.5||!cruce(lista,eje,k))continue
   const dA=libreA?s[k]-s[pieA]:Infinity,dB=libreB?s[pieB]-s[k]:Infinity
   // En cota absoluta: la rasante baja a lo sumo un 15 % hasta el pie.
   const alcanzable=min(libreA?Ec(max(0,dA-6))+T[pieA]-T[k]:Infinity,libreB?Ec(max(0,dB-6))+T[pieB]-T[k]:Infinity)
   const meta=min(max(h0[k],req),alcanzable)
   if(meta<req)(d.cortos??=[]).push([k,+s[k].toFixed(0),+meta.toFixed(2)])
   if(meta>h[k])objetivos.push([k,meta])
  }
  for(const [k,meta] of objetivos){
   for(let j=0;j<n;j++)h[j]=max(h[j],T[k]+meta-Ec(max(0,abs(s[j]-s[k])-6))-T[j])
   ;(d.levantados??=new Set()).add(k)
  }
 }
 // Acuerdos: las envolventes y los levantes se cortan en ángulo. Una gaussiana
 // de 6 m sobre la cota absoluta redondea esos quiebres sin mover los extremos.
 if(!fijo&&grupo!==grupoRincon&&L>20){
  const Y=h.map((v,k)=>v+T[k]),cuerda=s.map(q=>Y[0]+(Y[n-1]-Y[0])*q/L)
  const Ys=gauss(Y.map((v,k)=>v-cuerda[k]),s,6).map((v,k)=>v+cuerda[k])
  h=Ys.map((v,k)=>max(0,v-T[k]))
 }
 // Entre el extremo y el pie (a ras o cruce a nivel) se conserva el perfil.
 if(!fijo&&!d.sobreZanja){
  for(let k=0;libreA&&k<=pieA;k++)h[k]=h0[k]
  for(let k=n-1;libreB&&k>=pieB;k--)h[k]=h0[k]
 }
 if(libreA)h[0]=0
 if(libreB)h[n-1]=0
 d.h=h;d.Y=h.map((v,k)=>v+T[k])
}
// 4: TransMilenio pegado a un tablero mixto.
const mixtos=datos.filter(d=>!d.bus)
for(const d of datos.filter(d=>d.bus&&d.t[9]!=='fijo')){
 const n=d.eje.length,delta=new Array(n).fill(0)
 let pares=0
 for(let k=0;k<n;k++){
  const [x,z]=d.eje[k]
  let mejor=null,dist=Infinity
  for(const m of mixtos){
   const r=m.ancho+d.ancho+1.2
   for(let j=0;j<m.eje.length;j++){
    const e=hypot(m.eje[j][0]-x,m.eje[j][1]-z)
    if(e<r&&e<dist&&abs(m.Y[j]-d.Y[k])<1.2){dist=e;mejor=[m,j]}
   }
  }
  if(mejor&&d.h[k]>.05){delta[k]=mejor[0].Y[mejor[1]]-d.Y[k];pares++}
 }
 if(!pares)continue
 const suavizado=gauss(delta,d.s,4)
 d.h=d.h.map((v,k)=>k===0||k===n-1?v:max(0,v+suavizado[k]))
 d.Y=d.h.map((v,k)=>v+d.T[k])
 d.pares=pares
}
// Dos accesos cortos pierden su acuerdo al volver a imponer el pie original.
// Trabajar en cota absoluta. Sólo se prolonga la rampa si el tramo adicional
// está libre de cruces a nivel, conservando ambos extremos de cada tablero.
for(const d of datos){
 const clave=claveTablero(d.t)
 const nqs=clave==='NQS · Calle 92|Avenida Carrera 45|-708.59,32.35'
 const calle80=clave==='Avenida Calle 80|TransMilenio|-4704.93,58.84'
 if(!nqs&&!calle80)continue
 const {T,Y,s,eje,h0}=d,n=s.length,L=s[n-1],lista=await calzadasCerca(eje)
 const perfil=Y.slice()
 if(calle80){
  // El estribo oriental puede continuar hasta la viga si no hay cruce.
  d.topeB=5.45
  // Mantener la altura de la losa sobre la 72 y repartir la bajada en
  // el tramo recto restante del carril exclusivo de TransMilenio.
  for(let k=1;k<n-1;k++){
   if(s[k]<230||h0[k]<5.95||!cruce(lista,eje,k))continue
   // Margen de 7 cm para el acuerdo vertical tras suavizar.
   const cota=T[k]+h0[k]+.07
   for(let j=1;j<n-1;j++)perfil[j]=max(perfil[j],cota-.11*max(0,abs(s[j]-s[k])-5))
  }
 }else{
  // En la NQS el terreno vuelve a subir al final. Evitar la depresión
  // artificial justo antes de la unión con la calle.
  for(let k=n-2;k>0;k--)perfil[k]=max(perfil[k],perfil[k+1]-.109*(s[k+1]-s[k]))
  for(let k=1;k<n-1;k++)perfil[k]=max(perfil[k],perfil[k-1]-.109*(s[k]-s[k-1]))
 }
 const cuerda=s.map(q=>Y[0]+(Y[n-1]-Y[0])*q/L)
 const ajuste=gauss(perfil.map((v,k)=>v-cuerda[k]),s,5)
 for(let k=1;k<n-1;k++){
  if(calle80?s[k]<200:s[k]>48&&L-s[k]>48)continue
  if(h0[k]<.5&&cruce(lista,eje,k))continue
  d.h[k]=max(d.h[k],ajuste[k]+cuerda[k]-T[k])
  Y[k]=T[k]+d.h[k]
 }
}
// El suavizado previo todavía puede dejar una arista donde se juntan
// dos envolventes o donde cambia el vecino de un carril de TransMilenio.
// Minimizar en cota absoluta los cambios de pendiente entre estaciones,
// conservando los empalmes y el espacio libre sobre cada cruce inferior.
// Se resuelve una vez al generar los datos, nunca durante la partida.
for(const d of datos){
 const {grupo,eje,s,T,Y,h}=d,n=eje.length
 if(s[n-1]<40||d.oreja||d.t[9]==='fijo'||grupo===grupoRincon||grupo==='Aeropuerto El Dorado')continue
 const vias=await calzadasCerca(eje)
 const base=Y.slice()
 const limites=h.map((v,k)=>{
  if(k===0||k===n-1||v<=.025)return [Y[k],Y[k]]
  const cruceInferior=cruce(vias,eje,k)
  const suelo=cruceInferior?v:max(min(.12,v),v-.65)
  const techo=cruceInferior&&v<.5?v:cruceInferior&&v<=5.45?min(5.45,v+.85):v+.85
  return [T[k]+suelo,T[k]+techo]
 })
 // Cada paso reparte una corrección entre tres estaciones. Usar las
 // distancias reales evita sesgar el perfil en los tramos cortos.
 for(let iter=0;iter<240;iter++){
  for(let j=1;j<n-1;j++){
   const k=iter%2?j:n-1-j
   const a=s[k]-s[k-1],b=s[k+1]-s[k]
   if(min(a,b)<.01)continue
   const u=b/(a+b),v=1-u
   const delta=.48*(u*Y[k-1]+v*Y[k+1]-Y[k])
   Y[k-1]-=u*delta;Y[k]+=delta;Y[k+1]-=v*delta
   for(let i=k-1;i<=k+1;i++)Y[i]=limite(Y[i],limites[i][0],limites[i][1])
  }
  for(let j=1;j<n;j++){
   const k=iter%2?j:n-j,L=s[k]-s[k-1],dy=Y[k]-Y[k-1]
   // Penalizar rampas por encima del 9 % sin recortar el gálibo.
   const d=.09*(dy-limite(dy,-.09*L,.09*L))
   Y[k-1]=limite(Y[k-1]+d,...limites[k-1])
   Y[k]=limite(Y[k]-d,...limites[k])
  }
  for(let k=1;k<n-1;k++)Y[k]+=.001*(base[k]-Y[k])
 }
 // Si el acceso es demasiado corto, conservar su perfil anterior antes
 // que concentrar una pendiente mayor en el pie de la rampa.
 const maximos=y=>{
  let pendiente=0,quiebre=0,g
  for(let k=1;k<n;k++){
   const l=s[k]-s[k-1]
   if(l<.05)continue
   const p=(y[k]-y[k-1])/l
   if(max(h[k],h[k-1])>.02){
    pendiente=max(pendiente,abs(p))
    if(g!=null)quiebre=max(quiebre,abs(p-g))
   }
   g=p
  }
  return [pendiente,quiebre]
 }
 const antes=maximos(base)
 if(maximos(Y).some((v,i)=>v>antes[i]+.0003))d.Y=base
 else d.h=Y.map((y,k)=>y-T[k])
}
// Ramales cortos que se desprenden de la mitad de un tablero (salida de la 92
// a la NQS). Cada uno suavizó su perfil aparte y el nodo común quedaba con dos
// cotas: un escalón entre carriles. El ramal arranca a la cota del tablero.
for(const d of datos){
 if(d.bus||d.oreja||d.grupo===grupoRincon)continue
 const n=d.eje.length
 for(const k of [0,n-1]){
  if(d.h[k]<.05||d.h[n-1-k]>.05)continue
  for(const m of datos){
   if(m===d||m.bus||m.oreja)continue
   const j=m.eje.findIndex(([x,z])=>hypot(x-d.eje[k][0],z-d.eje[k][1])<.05)
   if(j<1||j>=m.eje.length-1||abs(m.h[j]-d.h[k])<.03)continue
   console.log(d.grupo,d.nombre,'ramal',d.h[k].toFixed(2),'→',m.h[j].toFixed(2))
   const r=m.h[j]/d.h[k]
   d.h=d.h.map(v=>v*r);d.Y=d.h.map((v,i)=>v+d.T[i])
   break
  }
 }
}
// Orejas (accesos_viales.mjs): suben del pie a la cota final de su tablero con
// una cúbica en cota absoluta que llega con la pendiente de éste. Donde la
// sección ya está sobre la losa van 1 cm por debajo: manda la losa. Las dos
// barandas se abren en el tramo compartido.
const hermite=(a,b,p,q,L,t)=>(2*t**3-3*t*t+1)*a+(t**3-2*t*t+t)*L*p+(3*t*t-2*t**3)*b+(t**3-t*t)*L*q
function sobreEje(d,x,z){
 let r=null
 for(let k=1;k<d.eje.length;k++){
  const [a,b]=d.eje[k-1],u=d.eje[k][0]-a,v=d.eje[k][1]-b,L=hypot(u,v)||1e-9
  const t=limite(((x-a)*u+(z-b)*v)/(L*L),0,1),e=hypot(x-a-u*t,z-b-v*t)
  if(!r||e<r.e)r={e,k,t,Y:d.Y[k-1]+(d.Y[k]-d.Y[k-1])*t,h:d.h[k-1]+(d.h[k]-d.h[k-1])*t,
   ancho:d.eje[k][3]??d.ancho,g:(d.Y[k]-d.Y[k-1])/L,u:u/L,v:v/L,extremo:k===1&&t===0||k===d.eje.length-1&&t===1}
 }
 return r
}
const anchoDe=(d,k)=>d.eje[k][3]??d.ancho
function orillas(d,k){
 const n=d.eje.length,[a,b]=d.eje[max(0,k-1)],[X,Z]=d.eje[min(n-1,k+1)],L=hypot(X-a,Z-b)||1,u=-(Z-b)/L,v=(X-a)/L,w=anchoDe(d,k)
 return [[1,d.eje[k][0]-u*w,d.eje[k][1]-v*w],[2,d.eje[k][0]+u*w,d.eje[k][1]+v*w]]
}
for(const d of datos.filter(d=>d.oreja)){
 const {eje,s,T}=d,n=eje.length,L=s[n-1],alFinal=d.h0[n-1]>d.h0[0],alto=alFinal?n-1:0,vecino=alFinal?n-2:1
 const pieza=(m,k)=>sobreEje(m,eje[k][0],eje[k][1])
 const madre=datos.filter(m=>!m.bus&&!m.oreja).reduce((a,b)=>!a||pieza(b,alto).e<pieza(a,alto).e?b:a,null)
 const q=pieza(madre,alto)
 if(q.e>madre.ancho)throw Error('Oreja sin tablero: '+d.nombre)
 const dx=(eje[alto][0]-eje[vecino][0]),dz=(eje[alto][1]-eje[vecino][1]),l=hypot(dx,dz),g=q.g*(dx*q.u+dz*q.v)/l
 const pie=alFinal?0:n-1,D=k=>abs(s[k]-s[pie])
 // Pendiente de la calle en el pie, sobre los primeros 20 m.
 let j=pie;while(D(j)<20)j+=alFinal?1:-1
 const g0=limite((T[j]-T[pie])/D(j),-.05,.05)
 d.Y=s.map((_,k)=>hermite(T[pie],q.Y,g0,g,L,D(k)/L))
 d.madre=madre;d.dentro=new Set()
 // Al entrar en diagonal a una losa inclinada, cada borde se encuentra a
 // distinta cota. Proyectar la pendiente de la losa sobre el eje transversal
 // de la oreja y entrar gradualmente en ese plano antes del primer contacto.
 const toca=[...eje.keys()].filter(k=>{const p=pieza(madre,k);return p.e<=p.ancho+anchoDe(d,k)&&D(k)>L/2})
 const primero=toca.reduce((a,k)=>D(k)<D(a)?k:a)
 const plano=k=>pieza(madre,k).Y-.01,falta=plano(primero)-d.Y[primero]
 d.peraltes={}
 for(let k=0;k<n;k++){
  const antes=D(primero)-D(k)
  if(toca.includes(k)){d.Y[k]=plano(k);const p=pieza(madre,k);if(p.e<p.ancho)d.dentro.add(k)}
  else d.Y[k]+=falta*suave(1-antes/24)
  // Transición en 12 m. Limitar el bombeo al 3 % para evitar balanceos.
  if(antes>=12)continue
  const [[,x,z],[,X,Z]]=orillas(d,k)
  const peralte=(sobreEje(madre,X,Z).Y-sobreEje(madre,x,z).Y)/(2*anchoDe(d,k))
  d.peraltes[k+d.desde]=+(limite(peralte,-.03,.03)*suave(1-antes/12)).toFixed(5)
 }
 d.h=d.Y.map((y,k)=>max(0,y-T[k]));d.h[pie]=0
 d.Y=d.h.map((v,k)=>v+T[k])
 const abrir=(a,b)=>{
  for(let k=0;k<a.eje.length;k++)for(const [bit,x,z] of orillas(a,k)){
   const p=sobreEje(b,x,z)
   if(p.e<p.ancho+.05&&!(p.extremo&&b!==d)&&abs(p.Y-a.Y[k])<.9){a.lados??={};a.lados[k]=(a.lados[k]??0)|bit}
  }
 }
 abrir(d,madre);abrir(madre,d)
 let gm=0;for(let k=1;k<n;k++)gm=max(gm,abs(d.Y[k]-d.Y[k-1])/(s[k]-s[k-1]))
 console.log(d.nombre,'sube',+(q.Y-T[pie]).toFixed(1),'m en',Math.round(L),'m, máx',(gm*100).toFixed(1)+' %, abre',JSON.stringify(Object.keys(madre.lados??{}).length))
}
// Un ramal nace a la cota de su madre, pero plano a lo ancho: si la madre va en bajada y él sale en ángulo, sus bordes quedaban
// hasta 15 cm por encima o por debajo de ella. Arranca con la inclinación de la madre, hasta 3 % como las orejas, y la suelta al separarse.
const fijos=datos.filter(d=>d.t[9]==='fijo'&&!d.bus&&d.nombre!=='Plataforma')
for(const d of fijos)for(const lado of [0,d.eje.length-1]){
 if(d.h[lado]<.28)continue
 const p=lado?-1:1,madre=fijos.map(m=>m!==d&&m.grupo===d.grupo?[m,sobreEje(m,...d.eje[lado])]:null).filter(q=>q&&q[1].e<.6&&!q[1].extremo&&abs(q[1].Y-d.Y[lado])<.12)[0]?.[0]
 if(!madre)continue
 let fin=null
 for(let k=lado;k>=0&&k<d.eje.length;k+=p){
  const e=sobreEje(madre,...d.eje[k]),fuera=(e.e-e.ancho)/anchoDe(d,k)
  if(fuera>1&&fin===null)fin=d.s[k]
  const w=fin===null?1-.65*limite(fuera,0,1):.35*(1-abs(d.s[k]-fin)/10);if(w<=0)break
  const [[,x,z],[,X,Z]]=orillas(d,k),g=(sobreEje(madre,X,Z).Y-sobreEje(madre,x,z).Y)/(2*anchoDe(d,k))
  if(abs(g)<.012)continue
  d.peraltes??={};d.peraltes[k+d.desde]=+(limite(g*w,-.03,.03)).toFixed(5)
 }
}
// Dos losas sobre agua que se juntan (un conector que entra a la avenida): cada una traía su propia cuerda y quedaba un
// escalón entre las dos. En lo compartido la angosta toma la cota de la ancha, y la suelta en 24 m.
const losas=datos.filter(d=>d.t[9]==='losa'&&!d.bus)
for(const d of losas)for(const m of losas){
 if(m===d||m.grupo!==d.grupo||m.ancho<d.ancho||m.ancho===d.ancho&&m.indice>d.indice)continue
 const n=d.eje.length,dentro=[]
 for(let k=1;k<n-1;k++){const q=sobreEje(m,...d.eje[k]);if(!q.extremo&&q.e<m.ancho+d.ancho-.3)dentro.push([k,q.Y-d.Y[k]])}
 if(!dentro.length)continue
 const Y=d.Y.map((y,k)=>{if(!k||k===n-1)return y;const [j,falta]=dentro.reduce((a,b)=>abs(b[0]-k)<abs(a[0]-k)?b:a);return y+falta*suave(1-abs(d.s[k]-d.s[j])/24)})
 console.log(d.grupo,d.nombre,'se empareja con',m.nombre,max(...dentro.map(q=>abs(q[1]))).toFixed(2),'m')
 d.h=Y.map((y,k)=>k&&k<n-1?max(0,y-d.T[k]):d.h[k]);d.Y=d.h.map((v,k)=>v+d.T[k])
}
// 5: estribos.
for(const d of datos){
 const {grupo,eje,h,bus}=d,n=eje.length
 d.estribos=[-1,-1]
 if(grupo===grupoRincon||grupo==='Aeropuerto El Dorado')continue
 if(d.t[10]){d.estribos=d.t[10].map(k=>k<0?k:k-d.desde);continue}
 const lista=await calzadasCerca(eje),tope=min(4.2,.7*max(...h))
 if(d.oreja){
  // Terraplén en toda la oreja, hasta la viga del tablero que la recibe.
  const libres=h.map((_,k)=>k).filter(k=>!d.dentro.has(k))
  if(d.h0[0]<.28)d.estribos[0]=libres.at(-1);else d.estribos[1]=libres[0]
  continue
 }
 for(const [lado,inicio,paso] of [[0,0,1],[1,n-1,-1]]){
  if(d.h0[inicio]>=.28)continue
  let ultimo=-1
  for(let k=inicio+paso;k>=0&&k<n;k+=paso){
   if(h[k]>=(lado===1?d.topeB??tope:tope))break
   if(cruce(lista,eje,k)||cruce(lista,eje,min(n-1,max(0,k+paso)))){ultimo=-1;break}
   ultimo=k
  }
  if(ultimo>=0&&h[ultimo]>.8)d.estribos[lado]=ultimo
 }
}
// 6: pilas. Los tableros de TransMilenio de la 80 no traían ninguna y en la
// 170 y la 183 quedaban vanos de hasta 135 m con una losa de 0,9 m. Donde el
// vano entre apoyos (pila o estribo) pasa de 32 m se añaden pilas cada 24 m,
// sólo donde la losa pasa de 2,1 m y fuera de las calzadas a ras.
for(const d of datos){
 const {t,eje,h,s,ancho,estribos}=d,n=eje.length
 d.pilas=null
 if(d.oreja||d.t[9]==='losa'||d.t[11]==='claro'||max(...h)<2.5||d.grupo===grupoRincon||d.grupo==='Aeropuerto El Dorado')continue
 const muro=k=>estribos[0]>=0&&k<=estribos[0]||estribos[1]>=0&&k>=estribos[1]
 const lista=await calzadasCerca(eje)
 const lados=k=>{
  // Misma posición que viaductos.js (ancho por estación si el eje lo trae).
  const [a,b]=eje[k-1],[X,Z]=eje[k+1],L=hypot(X-a,Z-b),u=-(Z-b)/L,v=(X-a)/L,m=max(.65,(eje[k][3]??ancho)-.9)
  let mascara=0
  for(const [bit,signo] of [[1,-1],[2,1]]){
   const x=eje[k][0]+u*m*signo,z=eje[k][1]+v*m*signo
   if(lista.every(q=>{
    const l2=q.dx*q.dx+q.dz*q.dz,t=limite(((x-q.x)*q.dx+(z-q.z)*q.dz)/l2,0,1)
    // El mismo margen que prueba_titan: centro de la pila a más de ancho + 0,81 m.
    return hypot(x-q.x-q.dx*t,z-q.z-q.dz*t)>q.w+.86
   })&&!pasosInferiores.some(([,rutas])=>rutas.some(r=>distanciaEje(x,z,r[5])<r[0]+1.5)))mascara|=bit
  }
  return mascara
 }
 const pilas=t[8].filter(([k])=>!muro(k)&&h[k]>=2.1).map(p=>[...p])
 const apoyos=new Set(pilas.map(p=>p[0]))
 for(let k=0;k<n;k++)if(muro(k)&&(k===estribos[0]||k===estribos[1]))apoyos.add(k)
 let previo=null
 for(let k=1;k<n-1;k++){
  if(h[k]<2.1){previo=null;continue}
  if(previo===null){previo=apoyos.has(k)?k:k;
   // Un ramal que nace ya en alto se apoya en su calzada madre: una pila ahí subiría por dentro de ella.
   if(!apoyos.has(k)&&!muro(k-1)&&!(t[9]==='fijo'&&k<3&&h[0]>2.1)){const m=lados(k);if(m){pilas.push([k,m]);apoyos.add(k)}}continue}
  if(apoyos.has(k)){previo=k;continue}
  const siguiente=[...apoyos].filter(j=>j>k).sort((x,y)=>x-y)[0]
  const vano=(siguiente!==undefined&&h.slice(k,siguiente+1).every(v=>v>=2.1)?s[siguiente]:Infinity)-s[previo]
  if(vano>32&&s[k]-s[previo]>=24){
   const m=lados(k)
   if(m){pilas.push([k,m]);apoyos.add(k);previo=k}
  }
 }
 if(pilas.length!==t[8].length||pilas.some((p,i)=>p[0]!==t[8][i]?.[0]))d.pilas=pilas.sort((x,y)=>x[0]-y[0])
}
for(const d of datos){
 // El río Bogotá (bordeVial.js) y las troncales (estructuras.py) traen su propia rasante.
 if(d.grupo==='Río Bogotá'||d.grupo==='Troncal')continue
 // Las estaciones recortadas (dentro de una zanja) van como null; índices de
 // estribos y pilas en la numeración original del eje.
 const N0=d.t[7].length,h=Array.from({length:N0},(_,k)=>k<d.desde||k>d.hasta?null:+d.h[k-d.desde].toFixed(3))
 const mover=k=>k<0?k:k+d.desde
 const perfil=[h,mover(d.estribos[0]),mover(d.estribos[1])]
 if(d.pilas||d.lados||d.peraltes)perfil.push(d.pilas?.map(([k,m])=>[k+d.desde,m])??null)
 if(d.lados||d.peraltes)perfil.push(d.lados?Object.fromEntries(Object.entries(d.lados).map(([k,v])=>[+k+d.desde,v])):null)
 if(d.peraltes)perfil.push(d.peraltes)
 resultado[claveTablero(d.t)]=perfil
}
let salida='// Generado por source/rasante_tableros.mjs. Cota h relativa al MDT por estación\n'
salida+='// y último índice con muro de estribo en cada extremo (-1 sin estribo).\nexport const rasantes={\n'
salida+=Object.entries(resultado).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n}\n'
await writeFile(new URL('rasantesTableros.js',dist),salida)
console.log('Cruces demasiado cerca del extremo para 4,5 m libres:',JSON.stringify(datos.filter(d=>d.cortos).map(d=>[d.indice,d.nombre,d.cortos.length,d.cortos[0]])))
console.log({tableros:datos.length,levantados:datos.filter(d=>d.levantados).length,conEstribo:datos.filter(d=>d.estribos.some(e=>e>=0)).length,busEmparejados:datos.filter(d=>d.pares).length})
