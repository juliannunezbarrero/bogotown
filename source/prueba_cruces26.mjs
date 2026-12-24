// node source/prueba_cruces26.mjs
// Calle 26 de la Carrera 3 a la 30: se recorre por arriba y por abajo, en los dos sentidos, con las funciones del juego.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
globalThis.fetch=async p=>new Response(await readFile(new URL('../dist/'+String(p).split('?')[0],import.meta.url)))
const {altura,cargarPagina,cargarRelieve}=await import('../dist/relieve.js')
const {asignarNiveles,bordillosEnSuperficie,excavado,offsetPaso,offsetPasoBus,pasoDeRuta,permitePaso}=await import('../dist/desniveles.js')
const {offsetPuente,permitePuente,tableros}=await import('../dist/viaductos.js'),{chocaPilar}=await import('../dist/apoyos.js')
const {sectorUrbano}=await import('../dist/urbana.js'),{sectoresNorte}=await import('../dist/extensionNorte.js')
const zona=await import('../dist/cruces26.js'),datos=JSON.parse(readFileSync(new URL('cruces/datos/26.json',import.meta.url)))
const {abs,atan2,ceil,cos,floor,hypot,max,min,round,sin}=Math,fallas=[],mal=(...t)=>fallas.push(t.join(' '))
await cargarRelieve()
// 0. Una cuadra se arma con sólo su página de relieve. En el borde con la vecina la cota debe ser la misma: en la Carrera 5
// (x 1920) el suelo quedaba hasta 1,4 m más alto y tapaba todas las calzadas de la 26.
const bordes_=[]
for(const [X,Z,x,z] of [[1536,7565,1920,0],[2304,7565,1919.9,0],[1536,6797,1152,0],[768,6797,384,0],[0,6797,383.9,0],[1536,7565,0,7181],[768,6797,0,7180.9],[0,6029,0,6412.9],[-768,6029,-384.1,0]]){
 const m=await import('../dist/relieve.js?solo='+bordes_.length);await m.cargarRelieve();await m.cargarPagina(X,Z)
 for(let k=-380;k<=380;k+=4)for(const d of [0,2,8,14]){const a=x?x+d*Math.sign(x-X):X+k,b=z?z+d*Math.sign(z-Z):Z+k;bordes_.push([a,b,m.altura(a,b)])}
}
for(let x=-900;x<=2600;x+=300)for(let z=5900;z<=7900;z+=300)await cargarPagina(x,z)
{const q=bordes_.map(([x,z,y])=>[x,z,abs(y-altura(x,z))]).filter(q=>q[2]>.002).sort((a,b)=>b[2]-a[2]);if(q.length)mal(`borde de página: ${q.length} cotas distintas, la peor ${q[0][2].toFixed(2)} m en ${q[0][0].toFixed(0)},${q[0][1].toFixed(0)}`)}
const largo=e=>{const s=[0];for(let i=1;i<e.length;i++)s.push(s[i-1]+hypot(e[i][0]-e[i-1][0],e[i][1]-e[i-1][1]));return s}
function andar(eje,paso,ver){
 const s=largo(eje);let i=1
 for(let d=0;d<s.at(-1);d+=paso){
  while(s[i]<d)i++
  const t=(d-s[i-1])/(s[i]-s[i-1]||1),[x,z]=eje[i-1],[X,Z]=eje[i]
  if(ver(x+(X-x)*t,z+(Z-z)*t,atan2(X-x,z-Z),d)===false)return
 }
}
const cerca=(p,x,z)=>{let r=Infinity;for(let i=1;i<p.length;i++){const [a,b]=p[i-1],u=p[i][0]-a,v=p[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));r=min(r,hypot(x-a-u*t,z-b-v*t))}return r}

// 1. Por abajo: cada calzada, de calle a calle, sin perder el piso, sin muros y a no más del 15 %.
let km=0
for(const r of datos.rutas)for(const [a,b] of r.tramos)for(const vuelta of [false,true]){
 const eje=r.eje.slice(a,b+1);if(vuelta)eje.reverse()
 let n=null,antes=null,hondo=0
 andar(eje,1,(x,z,A,d)=>{
  const previo=n??pasoDeRuta(x,z,A,!!r.bus)
  n=r.bus?offsetPasoBus(x,z,A,previo):offsetPaso(x,z,A,previo);km+=.001;hondo=min(hondo,n)
  const y=altura(x,z)+n
  if(antes!==null&&abs(y-antes)>.42){mal(r.nombre,vuelta?'(de vuelta)':'',`escalón de ${(y-antes).toFixed(2)} m en ${x.toFixed(0)},${z.toFixed(0)}`);return false}
  if(!r.bus&&!permitePaso(x,z,A,n)){mal(r.nombre,'trancada en',x.toFixed(0),z.toFixed(0));return false}
  antes=y
 })
 if(hondo>-.4)mal(r.nombre,'no baja:',hondo.toFixed(1))
}
// 2. Techo: 4 m libres o más bajo cada losa, medidos en el eje y con el suelo del juego (de 5 a 5,5 en casi todas).
for(const [nombre,rutas] of zona.pasos)for(const [,,,e,s,eje,,,sep] of rutas)if(!sep)for(let i=e+1;i<=s;i++){
 const [x,z,h]=eje[i],libre=min(altura(x,z)-.18-(altura(x,z)+h+.186),5.5)
 if(libre<4)mal(nombre,`${libre.toFixed(1)} m libres en ${x},${z}`)
}
// 3. Por arriba: las calles que cruzan la zanja sobre su losa, a ras y sin toparse con el muro.
const ARRIBA={'Avenida Calle 34':[[20,6586],[60,6572],[95,6545],[112,6512]],'Avenida Caracas, occidente':[[1127.5,7050],[1127.6,7125]],'Avenida Caracas, oriente':[[1154,7060],[1155,7135]],
 'Carrera 13':[[1399,7212],[1401.9,7228.2],[1410.1,7280.8],[1409,7294]],'Carrera 10 al sur':[[1510.5,7262],[1507.3,7285.3],[1500.2,7326.5],[1494,7355]],'Carrera 10 al norte':[[1516,7350],[1519,7332],[1525,7287.2],[1526,7270]],
 'Carrera 7':[[1628,7296],[1634.3,7323.1],[1641.9,7355.1],[1650,7385]],'Carrera 1 Este':[[2189,7505.5],[2208.9,7521.9],[2230.9,7538.9],[2244,7549]],'Carrera 3 sobre la conectante':[[2222,7598],[2219,7587.3],[2213.6,7561.4],[2213.9,7557]]}
for(const [nombre,eje] of Object.entries(ARRIBA))for(const e of [eje,[...eje].reverse()])andar(e,1,(x,z,a)=>{
 const h=offsetPaso(x,z,a,0)
 if(h< -.3||!permitePaso(x,z,a,0)||excavado(x,z)){mal(nombre,'cortada en',x.toFixed(0),z.toFixed(0));return false}
})
// 4. Tableros: de punta a punta, en los dos sentidos, a no más del 13 % y sin pilas ni estribos en la vía.
for(const t of zona.tableros){
 const real=tableros.find(q=>q[0]===t[0]&&q[1]===t[1]&&hypot(q[7][0][0]-t[7][0][0],q[7][0][1]-t[7][0][1])<1)
 if(!real){mal(t[1],'no está');continue}
 for(const eje of [real[7],[...real[7]].reverse()]){
  let n=eje[0][2],antes=null
  andar(eje,1,(x,z,a)=>{
   n=offsetPuente(x,z,a,n);const y=altura(x,z)+n
   if(antes!==null&&abs(y-antes)>.3){mal(t[1],`escalón de ${(y-antes).toFixed(2)} m en ${x.toFixed(0)},${z.toFixed(0)}`);return false}
   if(!permitePuente(x,z,a,n)){mal(t[1],'se acaba en',x.toFixed(0),z.toFixed(0));return false}
   antes=y
  })
 }
}
// 5. Vías: ninguna calzada a ras queda pintada sobre la zanja ni bajo su tablero; las que bajan conservan sus empalmes.
const celdas=new Set([...Object.keys(zona.niveles),...Object.keys(zona.bordillos),...Object.keys(zona.excavaciones),'-1_25','0_26','4_28','5_28','6_29','7_29','8_29'])
const troncal=JSON.parse(/const T ?= ?(\[.*?\n\])/s.exec(readFileSync(new URL('../dist/recorridosTM.js',import.meta.url),'utf8'))[1]).map(([c,,v])=>{let [x,z]=v;const p=[[x/100,z/100]];for(let i=2;i<v.length;i+=2){x+=v[i];z+=v[i+1];p.push([x/100,z/100])}return [c,p]})
let bordes=0
for(const id of celdas){
 const [i,j]=id.split('_').map(Number),f=new URL('../dist/ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':'')+id+'.bin',import.meta.url)
 const d=JSON.parse(gunzipSync(readFileSync(f)));asignarNiveles(d[0],id)
 const m=v=>v[3].map(([x,z])=>[x/10,z/10]),ras=d[0].filter(v=>v[6]!==3&&!v[6]).map(v=>[v[0]/100,m(v),v[2]]),movidas=d[0].filter(v=>v[6]&&v[6]!==3).map(v=>[v[0]/100,m(v)])
 for(const [,p,n] of ras)andar(p,3,(x,z)=>{if(excavado(x,z)){mal(n,'a ras sobre la zanja en',x.toFixed(0),z.toFixed(0));return false}})
 for(const v of d[0].filter(v=>v[6]<0&&v[6]!==3))andar(m(v),4,(x,z,a)=>{if(pasoDeRuta(x,z,a)>=0&&altura(x,z)&&v[6]===-2){mal(v[2],'sin piso abajo en',x.toFixed(0),z.toFixed(0));return false}})
 // 6. Sardineles: ni en medio de una calzada a ras, ni flotando en la zanja, ni cruzando el carril de TransMilenio donde sólo había una vía que se movió.
 for(const l of bordillosEnSuperficie(d[4],id,d[8]))for(let k=1;k<l.length;k++){
  const x=(l[k-1][0]+l[k][0])/20,z=(l[k-1][1]+l[k][1])/20,u=l[k][0]-l[k-1][0],v=l[k][1]-l[k-1][1],L=hypot(u,v)||1;bordes++
  const suelto=movidas.some(([w,p])=>cerca(p,x,z)<w+1.2)&&!ras.some(([w,p])=>cerca(p,x,z)<w+1)
  if(suelto)mal('sardinel suelto en',x.toFixed(0),z.toFixed(0))
  else if(excavado(x,z,-.5))mal('sardinel sobre la zanja en',x.toFixed(0),z.toFixed(0))
  else{
   // El centro de su andén, 1,3 m más adentro.
   const X=x-v/L*1.3,Z=z+u/L*1.3,junto=movidas.some(([w,p])=>cerca(p,x,z)<w+3)
   if(junto&&ras.some(([w,p])=>cerca(p,x,z)<w-.8))mal('sardinel en la calzada en',x.toFixed(0),z.toFixed(0))
   else if(junto&&ras.some(([w,p])=>cerca(p,X,Z)<w-.85))mal('andén en la calzada en',X.toFixed(0),Z.toFixed(0))
   else if(troncal.some(([c,p])=>c===0&&cerca(p,X,Z)<1.55))mal('andén en el carril de TransMilenio en',X.toFixed(0),Z.toFixed(0))
  }
 }
}
// 8. Huecos: todo lo que se abre en el suelo tiene piso debajo, y todo costado sin muro da a otra calzada o a un separador.
{
 const z=await import('../dist/crucesZonas.js'),tm=await import('../dist/estructurasTM.js'),{descensos}=await import('../dist/museoTM.js')
 const G=new Map(),llave=(x,z)=>floor(x/8)*1e5+floor(z/8)
 const anotar=lista=>{for(const [,rutas] of lista)for(const r of rutas)for(let i=1;i<r[5].length;i++){
  const a=r[5][i-1],b=r[5][i],L=hypot(b[0]-a[0],b[1]-a[1]);if(!L)continue
  const w=a[4]??r[0],W=b[4]??r[0],m=max(w,W)+1,s=[r,a[0],a[1],(b[0]-a[0])/L,(b[1]-a[1])/L,L,w,W]
  for(let u=floor((min(a[0],b[0])-m)/8);u<=floor((max(a[0],b[0])+m)/8);u++)for(let v=floor((min(a[1],b[1])-m)/8);v<=floor((max(a[1],b[1])+m)/8);v++){const k=u*1e5+v;if(!G.has(k))G.set(k,[]);G.get(k).push(s)}
 }}
 anotar(z.pasosInferiores);anotar(z.pasosAjenosTM(tm.pasosTM))
 const piso=(x,q,m,menos)=>!!G.get(llave(x,q))?.some(([r,a,b,u,v,L,w,W])=>{if(r===menos)return false;const p=x-a,s=q-b,t=p*u+s*v;return t>-m&&t<L+m&&abs(p*v-s*u)<w+(W-w)*max(0,min(1,t/L))+m})
 const museo=descensos.find(e=>e.id==='6_28'),propio=(x,q)=>{const t=(x-museo.x)*museo.ux+(q-museo.z)*museo.uz,l=(x-museo.x)*museo.uz-(q-museo.z)*museo.ux;return t>-1&&t<museo.largo+1&&abs(l)<museo.ancho/2+.5}
 const huecos=[];let vistos=0
 for(const o of [z.excavacionesCiudad,z.excavacionesAjenasTM(tm.excavacionesTM,tm.pasosTM)])for(const [X,Z,w,,t] of Object.values(o))for(let q=0;q<t.length;q+=2){
  const j=floor(t[q]/w),b=Z+(j+.5)/4;if(j%2||b<6000||b>7750)continue
  for(let k=t[q]+t[q]%2;k<t[q]+t[q+1];k+=2){const a=X+(k-j*w+.5)/4;if(a<-700||a>2400)continue;vistos++;if(!piso(a,b,.45)&&!propio(a,b))huecos.push([a,b])}
 }
 if(vistos<1e5)mal('sólo',vistos,'puntos de excavación')
 if(huecos.length>30)mal(huecos.length,'puntos abiertos sin piso, por ejemplo en',huecos.filter((_,i)=>i%ceil(huecos.length/6)===0).map(p=>p.map(v=>v.toFixed(0)).join(',')).join(' · '))
 for(const [nombre,rutas] of zona.pasos)for(const r of rutas)if(!r[8]&&!r[7])for(const [s,bit] of [[-1,1],[1,2]]){
  let corrido=0
  for(let i=1;i<r[5].length;i++){
   const a=r[5][i-1],b=r[5][i],L=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L
   if(min(a[2],b[2])>-.3||!((a[3]|b[3])&bit)){corrido=0;continue}
   for(let t=.25;t<L;t+=.5){
    const w=a[4]+(b[4]-a[4])*t/L+.45,x=a[0]+u*t-s*v*w,q=a[1]+v*t+s*u*w
    corrido=piso(x,q,.12,r)?0:corrido+.5
    if(corrido===1.5)mal(nombre,'sin muro ni vecino en',x.toFixed(0),q.toFixed(0))
   }
  }
 }
}
// 9. La cuadra de verdad: en cada calzada a ras, lo de más arriba es el asfalto y no el suelo. Celdas de los bordes de página,
// armadas como en el juego, cada una con su propia página de relieve.
{
 globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
 globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
 const {preparar}=await import('./prueba_carga.mjs'),{construirSector,mats}=await preparar(false)
 const suelos=new Set(['grass','solid','paving','old','pavers'].map(n=>mats[n]));let puntos=0
 for(const id of ['7_29','4_28','5_29','1_26','-2_26']){
  const g=await construirSector(id,2,undefined,undefined,()=>{}),[i,j]=id.split('_').map(Number)
  const d=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':'')+id+'.bin',import.meta.url))));asignarNiveles(d[0],id)
  const P=[],G=new Map();g.updateMatrixWorld(true)
  for(const v of d[0])if(!v[6]&&v[2]!=='TransMilenio')andar(v[3].map(([x,z])=>[x/10,z/10]),1.7,(x,z)=>{if(abs(x-i*256)<128&&abs(z+115-j*256)<128){const p=[x+.013,z+.017,-1e9,-1e9,v[2]],k=floor(x/4)*1e5+floor(z/4);P.push(p);if(!G.has(k))G.set(k,[]);G.get(k).push(p)}})
  g.traverse(o=>{
   const calle=o.material===mats.road;if(!o.isMesh||o.isInstancedMesh||!calle&&!suelos.has(o.material))return
   const p=o.geometry.attributes.position,ix=o.geometry.index,e=o.matrixWorld.elements,N=ix?ix.count:p.count
   for(let k=0;k<N;k+=3){
    const [a,b,c]=[0,1,2].map(j=>{const i=ix?ix.getX(k+j):k+j;return [p.getX(i)+e[12],p.getY(i)+e[13],p.getZ(i)+e[14]]}),D=(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0]);if(abs(D)<1e-6)continue
    for(let u=floor(min(a[0],b[0],c[0])/4);u<=floor(max(a[0],b[0],c[0])/4);u++)for(let v=floor(min(a[2],b[2],c[2])/4);v<=floor(max(a[2],b[2],c[2])/4);v++)for(const q of G.get(u*1e5+v)??[]){
     const s=((q[0]-a[0])*(c[2]-a[2])-(q[1]-a[2])*(c[0]-a[0]))/D,t=((b[0]-a[0])*(q[1]-a[2])-(b[2]-a[2])*(q[0]-a[0]))/D;if(s<0||t<0||s+t>1)continue
     const y=a[1]+s*(b[1]-a[1])+t*(c[1]-a[1]),n=calle?2:3
     if(y<altura(q[0],q[1])+2.5)q[n]=max(q[n],y)
    }
   }
  })
  puntos+=P.length
  const tapados=P.filter(q=>q[3]>q[2]+.01)
  // Una esquina de andén puede caer sobre la punta de un eje.
  if(tapados.length>2)mal(id,`${tapados.length} de ${P.length} puntos de calzada bajo el suelo, por ejemplo ${tapados[0][4]} en`,tapados[0][0].toFixed(0),tapados[0][1].toFixed(0))
 }
 if(puntos<2000)mal('sólo',puntos,'puntos de calzada')
}
// 10. La flota: ningún articulado va por el aire sobre su propio carril hundido, ni al aparecer cerca del jugador ni al
// acercársele después de haber rodado lejos.
{
 const {flotaTM}=await import('../dist/flotaTM.js'),obj=()=>({visible:false,parent:null,removeFromParent(){},position:{set(){}},rotation:{set(){}}})
 const nivel=(x,z,a,previo)=>offsetPasoBus(x,z,a,previo)||(previo===-Infinity?0:offsetPuente(x,z,a,max(0,previo)))
 const F=flotaTM({add(){}},()=>({grupo:obj(),animar(){},interior(){}}),altura,nivel),aire=new Set();let abajo=0
 for(const [x,z] of [[1150,7090],[1650,7340],[100,6550],[1150,6620],[1150,7090],[2200,7560]]){
  const p={x,z,nivel:3}
  for(let i=0;i<360;i++){
   F.actualizar(p,1/15,[])
   for(const q of F.vehiculos)if(q.disponible&&q.x>-700&&q.x<2400&&q.z>6000&&q.z<7750&&pasoDeRuta(q.x,q.z,q.a,true)<-.6){if(q.offset>-.3)aire.add(`${q.r.ruta} en ${(q.x/20).toFixed(0)*20},${(q.z/20).toFixed(0)*20}`);else abajo++}
  }
 }
 if(aire.size)mal(aire.size,'articulados en el aire:',[...aire].slice(0,6).join(' · '))
 if(abajo<200)mal('sólo',abajo,'pasos de articulados por la zanja')
}
// 11. Todas las rutas de TransMilenio de la caja, metro a metro y con su arrimo a las estaciones: sin saltos de cota y siempre
// con losa, calzada, tablero o paso hundido debajo, a la altura del bus.
let kmTM=0
{
 const {recorridosTM}=await import('../dist/recorridosTM.js'),{corredor,posar}=await import('../dist/marchaTM.js'),{invasionTM}=await import('../dist/carrilTM.js')
 const nivel=(x,z,a,previo)=>offsetPasoBus(x,z,a,previo)||(previo===-Infinity?0:offsetPuente(x,z,a,max(0,previo)))
 const calles=new Map(),calle=(x,z)=>{
  for(const [dx,dz] of [[0,0],[9,0],[-9,0],[0,9],[0,-9]]){
   const i=floor((x+dx+128)/256),j=floor((z+dz+243)/256),id=i+'_'+j
   if(!calles.has(id)){const d=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':'')+id+'.bin',import.meta.url))))[0];asignarNiveles(d,id);calles.set(id,d.filter(v=>!v[6]).map(v=>[v[0]/100,v[3].map(([x,z])=>[x/10,z/10])]))}
   if(calles.get(id).some(([w,p])=>cerca(p,x,z)<w))return true
  }
 }
 const tablero=(x,z)=>tableros.some(t=>cerca(t[7],x,z)<t[3]),malos=new Map(),q={}
 for(const c of recorridosTM.map(corredor)){
  let n=null,Y=null
  for(let s=0;s<c.largo;s++){
   posar(c,s,q);const {x,z,a}=q
   if(!(x>-700&&x<2400&&z>6000&&z<7750)){n=Y=null;continue}
   n=nivel(x,z,a,n??-Infinity)||0;const y=altura(x,z)+n,hondo=pasoDeRuta(x,z,a,true);let falla=null
   if(Y!==null&&abs(y-Y)>.35)falla='salta de cota'
   Y=y;kmTM+=.001
   if(!falla&&s%2===0){
    if(n<-.3)falla=abs(hondo-n)>.4&&'va hundido sin paso'
    else if(n>.3)falla=!tablero(x,z)&&'va elevado sin tablero'
    else if(hondo<-.4)falla='va por encima de su paso'
    else if(excavado(x,z)&&hondo>-.05)falla='va sobre una zanja'
    else falla=!invasionTM(x,z)&&!hondo&&!tablero(x,z)&&!calle(x,z)&&'va sin losa'
   }
   if(falla){const k=`${falla} en ${round(x/20)*20},${round(z/20)*20}`;if(!malos.has(k))malos.set(k,new Set());malos.get(k).add(c.ruta)}
  }
 }
 for(const [k,r] of malos)mal('TransMilenio',[...r].slice(0,4).join(' '),k)
 if(kmTM<60)mal('sólo',kmTM.toFixed(0),'km de rutas')
}
// 7. Las transversales de la franja: había 8 hondonadas de más de 1,2 m con el suelo de antes; las 6 que quedan ya estaban.
const {medir}=await import('./cruces/26_transversales.mjs'),franja=await medir()
if(franja.hondas.length>6)mal(franja.hondas.length,'hondonadas:',franja.hondas.map(q=>q.slice(0,2).map(v=>v.toFixed(0)).join(',')).join(' · '))
console.log({kmTransMilenio:+kmTM.toFixed(0),calzadasHundidas:datos.rutas.length,kmPorAbajo:+km.toFixed(1),losas:Object.keys(ARRIBA).length,tableros:zona.tableros.length,sardineles:bordes,transversales:franja.calles,hondonadas:franja.hondas.length})
if(fallas.length){console.error(fallas.length,'fallas');for(const f of fallas.slice(0,60))console.error(' ',f);process.exit(1)}
console.log('Cruces de la 26 verificados')
