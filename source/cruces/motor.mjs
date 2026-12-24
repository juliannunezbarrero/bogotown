// Puentes y deprimidos de una zona, a partir de sus ejes.
//
//   node source/cruces/motor.mjs <zona>  (escribe dist/cruces<Zona>.js; `30` y `ciudad` hoy)
//   node source/rasante_tableros.mjs     (siempre después: acuerdos, estribos y pilas)
//
// Lee source/cruces/datos/<zona>.json. Cada tablero va de pie a pie de rampa, no sólo la losa que OSM
// marca como puente. Las calzadas del juego que quedan encima se retiran (nivel 3) y se reponen por
// `ejes`: a ras hasta el pie y, desde ahí, por el tablero (nivel 2), con los mismos nodos en los
// empalmes para que el tráfico siga de largo.
// La 30 trae a mano el ancho y el corrimiento de cada tablero. En `ciudad`, que escribe ciudad_datos.py, los
// tableros llevan `auto`: aquí se calculan el ancho libre entre vecinas, la rasante más tendida que libra cada
// calzada de abajo, los ramales a la cota de su tablero y las pilas, y lo que no cabe se imprime.
import {readFile,writeFile} from 'node:fs/promises'
import {existsSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {sectorUrbano} from '../../dist/urbana.js'
import {sectoresNorte} from '../../dist/extensionNorte.js'
const DIST=new URL('../../dist/',import.meta.url),{abs,ceil,floor,hypot,max,min,round}=Math
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],DIST)))
const {altura,cargarPagina,cargarRelieve}=await import('../../dist/relieve.js')
await cargarRelieve()
const {pasosInferiores:deprimidosDeSiempre}=await import('../../dist/desnivelesDatos.js')
const {tableros:deSiempre}=await import('../../dist/tableros.js')
const {tablerosTM,pasosTM,calzadasRas}=await import('../../dist/estructurasTM.js')
const ZONA=process.argv[2]??'30',D=JSON.parse(readFileSync(new URL(`datos/${ZONA}.json`,import.meta.url)))
const PREFIJO=D.prefijo??'Carrera 30 · ',tituloDe=t=>t.grupo?t.grupo+(t.bus&&t.auto?' · carril':''):PREFIJO+t.cruce
const mm=v=>round(v*1000)/1000,suave=t=>{t=max(0,min(1,t));return t*t*(3-2*t)}
const PENDIENTE=.078,ACUERDO=16,PASO=3.8

function cadena(ids){
 const r=[]
 for(const id of ids){
  const e=id>0?D.vias[id]:[...D.vias[-id]].reverse()
  if(r.length&&hypot(r.at(-1)[0]-e[0][0],r.at(-1)[1]-e[0][1])>.05)throw Error('No empalma '+id)
  r.push(...e.slice(r.length?1:0))
 }
 return r
}
function medir(e){const s=[0];for(let i=1;i<e.length;i++)s.push(s[i-1]+hypot(e[i][0]-e[i-1][0],e[i][1]-e[i-1][1]));return s}
function cerca(e,x,z){
 let d=Infinity,s=0,a=0
 for(let i=1;i<e.length;i++){
  const u=e[i][0]-e[i-1][0],v=e[i][1]-e[i-1][1],L=hypot(u,v)||1e-9,t=max(0,min(1,((x-e[i-1][0])*u+(z-e[i-1][1])*v)/(L*L)))
  const q=hypot(x-e[i-1][0]-u*t,z-e[i-1][1]-v*t)
  if(q<d){d=q;s=a+t*L}
  a+=L
 }
 return [d,s]
}
const sectores=new Map()
function sector(id){
 if(!sectores.has(id)){
  const [i,j]=id.split('_').map(Number),f=new URL('ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':'')+id+'.bin',DIST)
  sectores.set(id,existsSync(f)?JSON.parse(gunzipSync(readFileSync(f))):null)
 }
 return sectores.get(id)
}
function celdasDe(e){
 const r=new Set()
 for(const [x,z] of e)for(const a of [-20,0,20])for(const b of [-20,0,20])r.add(floor((x+a+128)/256)+'_'+floor((z+b+243)/256))
 return [...r]
}

// ---- Tableros
// planta: [metro, corrimiento a la derecha del eje de OSM, semiancho], con paso suave entre datos.
// OSM trae las dos calzadas de un puente más juntas de lo que caben, y las paralelas metidas en la rampa.
function preparar(t){
 const e=t.eje??cadena(t.vias),s=medir(e),L=s.at(-1),P=t.planta??[[0,0,t.semi]]
 const dato=(d,c)=>{
  const i=P.findIndex(q=>q[0]>=d)
  if(i<1)return i?P.at(-1)[c]:P[0][c]
  const [p,q]=[P[i-1],P[i]];return p[c]+(q[c]-p[c])*suave((d-p[0])/(q[0]-p[0]))
 }
 const en=d=>{
  let i=1
  while(i<e.length-1&&s[i]<d)i++
  const u=(e[i][0]-e[i-1][0])/(s[i]-s[i-1]),v=(e[i][1]-e[i-1][1])/(s[i]-s[i-1]),c=dato(d,1)
  return [e[i-1][0]+u*(d-s[i-1])-v*c,e[i-1][1]+v*(d-s[i-1])+u*c]
 }
 return {...t,e,s,L,P,semi0:P[0][2],a:t.pie?.[0]??0,b:t.pie?.[1]??L,en,semi:d=>dato(d,2),ancho:max(...P.map(q=>q[2]))}
}
// Un deprimido de TransMilenio va por donde pasan los buses del juego, corridos hasta 3 m del eje de OSM.
const tramosTM=JSON.parse(/const T ?= ?(\[.*?\n\])/s.exec(readFileSync(new URL('recorridosTM.js',DIST),'utf8'))[1]).map(([c,,v])=>{let [x,z]=v;const p=[[x/100,z/100]];for(let i=2;i<v.length;i+=2){x+=v[i];z+=v[i+1];p.push([x/100,z/100])}p.clase=c;return p})
function pegarTM(e){
 const cerca0=tramosTM.filter(p=>p.some(([x,z])=>e.some(q=>hypot(q[0]-x,q[1]-z)<260))),r=[]
 for(let i=0;i<e.length;i++){
  const n=i?ceil(hypot(e[i][0]-e[i-1][0],e[i][1]-e[i-1][1])/4):1
  for(let k=i?1:0;k<=(i?n:0);k++){
   const q=i?[e[i-1][0]+(e[i][0]-e[i-1][0])*k/n,e[i-1][1]+(e[i][1]-e[i-1][1])*k/n]:e[0],a=e[max(0,i-1)],b=e[max(1,i)],l=hypot(b[0]-a[0],b[1]-a[1])
   let m=[3.2,0,0]
   for(const p of cerca0)for(let j=1;j<p.length;j++){
    const [x,z]=p[j-1],u=p[j][0]-x,v=p[j][1]-z,L=hypot(u,v)||1e-9
    if(abs(u*(b[0]-a[0])+v*(b[1]-a[1]))/L/l<.94)continue
    const t=max(0,min(1,((q[0]-x)*u+(q[1]-z)*v)/(L*L))),d=hypot(q[0]-x-u*t,q[1]-z-v*t);if(d<m[0])m=[d,x+u*t-q[0],z+v*t-q[1]]
   }
   r.push([q[0],q[1],m[1],m[2]])
  }
 }
 return r.map((q,i)=>{const v=r.slice(max(0,i-3),i+4);return [q[0]+v.reduce((s,p)=>s+p[2],0)/v.length,q[1]+v.reduce((s,p)=>s+p[3],0)/v.length]})
}
for(const t of [...D.tableros,...(D.pasos??[])])if((t.auto||t.losa)&&t.bus)t.eje=pegarTM(t.eje)
const obras=D.tableros.map(preparar),pasos=(D.pasos??[]).map(t=>({...preparar(t),hondo:true})),calzadas=(D.calzadas??[]).map(t=>({...preparar(t),ras:true})),todas=[...obras,...pasos,...calzadas]
// relieve.js guarda 96 páginas y con toda la ciudad son más: cada obra trae las suyas justo antes de medirse.
const traer=async o=>{for(let d=0;d<=o.L;d+=60)await cargarPagina(...o.en(d));await cargarPagina(...o.en(o.L))}

// Calzadas a ras que cruzan por debajo de cada tablero, para medir el gálibo.
const propias=new Map()   // celda → vía del juego → obra
for(const o of todas)if(!o.bus)for(const id of celdasDe(o.e))for(const v of sector(id)?.[0]??[]){
 if(v[2]==='TransMilenio')continue
 const q=v[3].map(([x,z])=>cerca(o.e,x/10,z/10)),m=[]
 for(let i=1;i<v[3].length;i++)for(const f of [.25,.5,.75]){const [x,z]=v[3][i-1],[X,Z]=v[3][i];m.push(cerca(o.e,(x+(X-x)*f)/10,(z+(Z-z)*f)/10)[0])}
 if(q.some(([d])=>d>.6)||m.some(d=>d>.7))continue
 const S=q.map(p=>p[1]),lo=min(...S),hi=max(...S)
 if(hi-lo<.3||hi<o.a+.5||lo>o.b-.5)continue
 if(!propias.has(id))propias.set(id,new Map())
 if(!propias.get(id).has(v))propias.get(id).set(v,{o,S})
}
// Una zona `auto` admite que OSM haya corrido la vía después de armar las celdas: hasta 2,8 m, con el mismo nombre
// y sólo contra la obra más cercana.
const flexible=o=>(o.auto||o.losa&&o.eje_vial)&&!o.bus
for(const id of new Set([...obras,...pasos].filter(flexible).flatMap(o=>celdasDe(o.e))))for(const v of sector(id)?.[0]??[]){
 if(v[2]==='TransMilenio'||propias.get(id)?.has(v))continue
 let m=null
 for(const o of [...obras,...pasos])if(flexible(o)&&o.nombre===v[2]&&abs(o.e[0][0]-v[3][0][0]/10)<1300&&abs(o.e[0][1]-v[3][0][1]/10)<1300){
  const q=v[3].map(([x,z])=>cerca(o.e,x/10,z/10)),d=max(...q.map(p=>p[0]));if(d>2.8||m&&d>=m.d)continue
  const S=q.map(p=>p[1]),lo=min(...S),hi=max(...S),[x,z]=v[3][0],[X,Z]=v[3].at(-1)
  if(hi-lo<.3||hi<o.a+.5||lo>o.b-.5||hi-lo<.93*hypot(X-x,Z-z)/10)continue
  m={d,o,S}
 }
 if(m){if(!propias.has(id))propias.set(id,new Map());propias.get(id).set(v,{o:m.o,S:m.S})}
}
const aRas=[]
const anotar=(v,w,n)=>{for(let i=1;i<v.length;i++){const [x,z]=v[i-1],[X,Z]=v[i];aRas.push({x,z,u:X-x,v:Z-z,l2:(X-x)**2+(Z-z)**2||1e-9,w,n})}}
for(const id of new Set([...obras,...pasos.filter(o=>o.auto)].flatMap(o=>celdasDe(o.e))))for(const v of sector(id)?.[0]??[])if(!propias.get(id)?.has(v))anotar(v[3].map(p=>p.map(n=>n/10)),v[0]/100,v[2])
for(const o of calzadas)for(let d=0;d<o.L;d+=8)anotar([o.en(d),o.en(min(o.L,d+8))],o.semi(d+4),'calzada corrida')
// Carriles de TransMilenio a ras: no están en las celdas. Sólo cuentan en las zonas con tableros `auto`.
const carrilesTM=JSON.parse(/const T ?= ?(\[.*?\n\])/s.exec(readFileSync(new URL('recorridosTM.js',DIST),'utf8'))[1]).filter(t=>t[0]===0).map(([,,v])=>{let [x,z]=v;const p=[[x/10,z/10]];for(let i=2;i<v.length;i+=2){x+=v[i];z+=v[i+1];p.push([x/10,z/10])}return p})
if([...obras,...pasos].some(o=>o.auto)){
 const suyas=new Set([...obras,...pasos].flatMap(o=>celdasDe(o.e)))
 for(const p of carrilesTM)if(p.some(([x,z])=>suyas.has(floor((x/10+128)/256)+'_'+floor((z/10+243)/256))))anotar(p.map(q=>[q[0]/10,q[1]/10]),1.75,'TransMilenio')
}
// Reja de 32 m: con la ciudad entera, recorrer todas las calles por cada estación no termina.
const reja=new Map()
for(const q of aRas){const m=q.w+12;for(let a=floor((min(q.x,q.x+q.u)-m)/32);a<=floor((max(q.x,q.x+q.u)+m)/32);a++)for(let b=floor((min(q.z,q.z+q.v)-m)/32);b<=floor((max(q.z,q.z+q.v)+m)/32);b++){const k=a*4096+b;if(!reja.has(k))reja.set(k,[]);reja.get(k).push(q)}}
const vecinas=(x,z)=>reja.get(floor(x/32)*4096+floor(z/32))??[]
const bajo=(x,z,u,v,tope=.8,m=1)=>vecinas(x,z).filter(q=>{
 const t=max(0,min(1,((x-q.x)*q.u+(z-q.z)*q.v)/q.l2))
 return hypot(x-q.x-q.u*t,z-q.z-q.v*t)<q.w+m&&abs((u*q.u+v*q.v)/Math.sqrt(q.l2))<tope
})
if(process.argv.includes('--holgura'))for(const o of obras){
 // Metros libres a cada lado del eje de OSM hasta el borde de la calzada a ras más cercana.
 const f=[];for(let d=o.a;d<=o.b;d+=12){
  const [x,z]=o.en(d),[X,Z]=o.en(d+.5),l=hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l,r={izq:99,der:99};let ni='',nd=''
  for(const c of aRas){const t=max(0,min(1,((x-c.x)*c.u+(z-c.z)*c.v)/c.l2)),a=c.x+c.u*t-x,b=c.z+c.v*t-z,q=hypot(a,b)
   if(abs((u*c.u+v*c.v)/Math.sqrt(c.l2))<.8||abs(a*u+b*v)>3)continue
   const k=b*u-a*v>0?'der':'izq';if(q-c.w<r[k]){r[k]=q-c.w;k==='der'?nd=c.n:ni=c.n}}
  f.push(round(d)+' '+(r.izq<20?r.izq.toFixed(1)+ni.slice(0,4):'-')+'|'+(r.der<20?r.der.toFixed(1)+nd.slice(0,4):'-'))
 }
 console.log('HOLGURA',o.cruce,o.nombre,f.join('  '))
}
const tableros=[],reemplazos={}
// ---- Tableros `auto`
const gauss=(Y,s,sg)=>Y.map((_,i)=>{const L=s.at(-1);let a=0,b=0;for(let j=0;j<Y.length;j++)for(const [d,c,m] of [[s[j]-s[i],0,1],[2*s[0]-s[j]-s[i],2*Y[0],-1],[2*L-s[j]-s[i],2*Y.at(-1),-1]])if(abs(d)<3*sg){const g=Math.exp(-d*d/(2*sg*sg));a+=g*(c+m*Y[j]);b+=g}return a/b})
// La cuerda más tendida que pasa por encima de todas las cotas mínimas: envolvente convexa superior.
function tensar(s,lo){
 const c=[]
 for(let i=0;i<s.length;i++){
  while(c.length>1){const [a,b]=c.slice(-2);if((lo[b]-lo[a])*(s[i]-s[a])>(lo[i]-lo[a])*(s[b]-s[a]))break;c.pop()}
  c.push(i)
 }
 const Y=[lo[0]];for(let k=1;k<c.length;k++)for(let i=c[k-1];i<=c[k];i++)Y[i]=lo[c[k-1]]+(lo[c[k]]-lo[c[k-1]])*(s[i]-s[c[k-1]])/(s[c[k]]-s[c[k-1]])
 return Y
}
const autos=obras.filter(o=>o.auto),porId=new Map(autos.map(o=>[o.id,o]))
const pariente=(o,p)=>o.nace===p.id||o.muere===p.id||p.nace===o.id||p.muere===o.id
const rumbo=(o,d)=>{const [a,b]=[o.en(max(0,d-.5)),o.en(min(o.L,d+.5))],l=hypot(b[0]-a[0],b[1]-a[1]);return [(b[0]-a[0])/l,(b[1]-a[1])/l]}
// Ancho y corrimiento: OSM trae las calzadas paralelas más juntas de lo que caben. Cada estación mira cuánto hay
// libre a lado y lado, contra las demás losas y, en las rampas, contra las calles a ras.
for(const o of autos){
 const w0=o.semi0,wm=min(w0,o.carriles*1.5+.15),L=[]
 const antes=o.cruces.length?min(...o.cruces)-14:0,luego=o.cruces.length?max(...o.cruces)+14:o.L
 for(let d=o.a;d<=o.b+.01;d+=4){
  const [x,z]=o.en(d),[u,v]=rumbo(o,d),r=[99,99],quien=['','']
  const mira=(X,Z,U,V,l2,n,gap)=>{
   const t=max(0,min(1,((x-X)*U+(z-Z)*V)/l2)),p=X+U*t-x,q=Z+V*t-z,lat=q*u-p*v
   if(abs(p*u+q*v)>3||abs(U*u+V*v)/Math.sqrt(l2)<.9)return
   const g=gap(abs(lat));if(g!==null){const k=lat>0?1:0;if(g<r[k]){r[k]=g;quien[k]=n}}
  }
  if((d<antes||d>luego)&&d-o.a>25&&o.b-d>25)for(const q of vecinas(x,z))mira(q.x,q.z,q.u,q.v,q.l2,q.n,l=>l<1.5?null:l-q.w-.45)
  for(const p of autos)if(p!==o&&p.cruce===o.cruce&&!pariente(o,p))for(let k=1;k<p.e.length;k++)if(p.s[k]>p.a&&p.s[k-1]<p.b){
   const [X,Z]=p.e[k-1],U=p.e[k][0]-X,V=p.e[k][1]-Z
   mira(X,Z,U,V,U*U+V*V||1e-9,'losa '+p.id,l=>l<1?null:l*w0/(w0+p.semi0)-.24)
  }
  const suma=r[0]+r[1],w=suma>=2*w0?w0:max(wm,suma/2)
  L.push([d,suma<2*w?(r[1]-r[0])/2:r[1]<w?r[1]-w:r[0]<w?w-r[0]:0,w,suma/2,quien.join(' | ')])
 }
 const s=L.map(q=>q[0]),W=L.map((_,i)=>min(...L.slice(max(0,i-2),i+3).map(q=>q[2]))),C=gauss(L.map(q=>q[1]),s,9),G=gauss(W,s,7)
 o.nueva=L.map((q,i)=>[q[0],mm(C[i]*(o.nace||o.anillo?1:suave((q[0]-o.a)/28))*(o.muere||o.anillo?1:suave((o.b-q[0])/28))),mm(G[i])])
 const mal=L.filter(q=>q[3]<wm-.05)
 if(mal.length){const p=mal.reduce((a,b)=>b[3]<a[3]?b:a);console.log('ESTRECHO',o.cruce,o.nombre,o.id,mal.length*4+' m; peor',round(p[0])+':',o.en(p[0]).map(round).join(),'falta',(wm-p[3]).toFixed(1),p[4])}
}
for(const o of autos){o.P.splice(0,o.P.length,...o.nueva);o.ancho=max(...o.P.map(q=>q[2]))}
// Rasante. Primero los que no nacen de otro; un ramal toma la cota de su tablero mientras las dos losas se pisan.
const ALTO=5.85,orden=[]
while(orden.length<autos.length){const l=autos.filter(o=>!orden.includes(o)&&[o.nace,o.muere].every(i=>!porId.has(i)||orden.includes(porId.get(i))));if(!l.length)throw Error('Ramales en círculo: '+autos.filter(o=>!orden.includes(o)).map(o=>o.id));orden.push(...l)}
const cotaEn=(m,at)=>{const j=max(1,m.est.findIndex(e=>e.d>=at-.01)),e=m.est[j-1],f=m.est[j];return e.h+e.T+(f.h+f.T-e.h-e.T)*max(0,min(1,(at-e.d)/(f.d-e.d)))}
// Un deprimido del mismo cruce, de su zanja plena (60 m adentro de cada boca) o de boca a boca.
const enZanja=(cruce,x,z,margen,dentro=0)=>pasos.some(p=>{if(!p.auto||p.cruce!==cruce||p.anillo)return false;const [d,at]=cerca(p.e,x,z);return d<p.semi0+margen&&at>p.a+dentro&&at<p.b-dentro})
function autoPerfil(o){
 const n=ceil((o.b-o.a)/(o.fino?2.2:5.2)),est=[],madres=[o.nace,o.muere].map(i=>porId.get(i))
 for(let k=0;k<=n;k++){const d=o.a+(o.b-o.a)*k/n,[x,z]=o.en(d),[u,v]=rumbo(o,d);est.push({d,x,z,u,v,T:altura(x,z),cruza:[]})}
 const s=est.map(q=>q.d),lo=est.map(q=>q.T),fijas=new Map()
 for(const [m,i,p] of [[madres[0],0,1],[madres[1],n,-1]])if(m)for(let k=i;k>=0&&k<=n;k+=p){
  const q=est[k],e=m.est.map(e=>[e.x,e.z]),[c,at]=cerca(e,q.x,q.z)
  if(k!==i&&c>m.semi(m.a+at)+o.semi(q.d)*.55)break
  fijas.set(k,cotaEn(m,m.a+at/medir(e).at(-1)*(m.b-m.a)))
 }
 const [v0,v1]=o.vano
 est.forEach((q,k)=>{
  if(o.anillo){lo[k]=max(...est.map(p=>p.T))+(o.alto??ALTO);return}
  if(fijas.has(k)||o.ramal||q.d<v0-3||q.d>v1+3)return
  q.cruza=bajo(q.x,q.z,q.u,q.v,1.01,o.semi(q.d)-.3).filter(c=>abs((q.u*c.u+q.v*c.v)/Math.sqrt(c.l2))<.94||q.d-o.a>70&&o.b-q.d>70)
  // Una calle que toca el pie de la rampa se cruza a nivel.
  const lejos=k=>o.estribo?.includes(k)?9:38
  if(!madres[0]&&q.d-o.a<lejos(0)||!madres[1]&&o.b-q.d<lejos(1))q.cruza=[]
  // Tampoco pasa por debajo la que nace o muere en el propio eje.
  q.cruza=q.cruza.filter(c=>![[c.x,c.z],[c.x+c.u,c.z+c.v]].some(p=>{const [d,at]=cerca(o.e,...p);return d<.4&&abs(at-q.d)<30&&o.e.some(e=>hypot(e[0]-p[0],e[1]-p[1])<.4)}))
  // Lo que ya va hundido debajo no pide gálibo otra vez.
  const hundido=q.cruza.length&&q.cruza.every(c=>{const t=max(0,min(1,((q.x-c.x)*c.u+(q.z-c.z)*c.v)/c.l2));return enZanja(o.cruce,c.x+c.u*t,c.z+c.v*t,-1,60)})
  if(hundido){lo[k]=q.T+1.3;return}
  // En ladera las dos calles quedan amarradas al terreno: ahí basta 4,5 m libres.
  if(q.cruza.length)lo[k]=q.T+(o.alto??(o.estribo?5.42:ALTO))
 })
 // Segundo nivel: también libra los tableros que ya van por encima de la calle.
 if(o.capa>1)est.forEach((q,k)=>{if(!fijas.has(k))for(const p of autos)if(p!==o&&p.est&&p.cruce===o.cruce&&(p.capa??1)<o.capa&&!pariente(o,p)){const e=p.est.map(e=>[e.x,e.z]),[c,at]=cerca(e,q.x,q.z);if(c<p.semi0+o.semi0-.5&&at>1&&at<medir(e).at(-1)-1){const y=cotaEn(p,p.a+at/medir(e).at(-1)*(p.b-p.a))+ALTO;if(y>lo[k]){lo[k]=y;q.cruza.push({n:'tablero '+p.nombre})}}}})
 // En ladera el suelo se cae de golpe: la losa se despega un poco antes, para que el carro ya vaya sobre ella.
 for(const k of o.estribo??[])est.forEach((q,i)=>{const d=k?o.b-q.d:q.d-o.a;if(d>8&&d<16)lo[i]=max(lo[i],q.T+.45)})
 const pide=lo.slice(),tenso=()=>{const m=lo.slice();for(const [k,y] of fijas)m[k]=y;let i=0,j=n;while(fijas.has(i)&&fijas.has(i+1))i++;while(fijas.has(j)&&fijas.has(j-1))j--;const Y=m.slice();if(j>i)tensar(s.slice(i,j+1),m.slice(i,j+1)).forEach((y,k)=>{Y[i+k]=y});return Y}
 let Y
 for(let v=0;v<8;v++){
  Y=gauss(tenso(),s,7);for(const [k,y] of fijas)Y[k]=y
  let falta=0;est.forEach((q,k)=>{const f=pide[k]-Y[k];if(q.cruza.length&&f>.01){lo[k]+=f;falta=max(falta,f)}})
  if(falta<.03)break
 }
 // Un ramal que baja y se aplana de golpe al entrar en su madre: si el quiebre pasa de 6 puntos, se redondea en 16 m.
 for(const [m,p] of [[madres[0],1],[madres[1],-1]])if(m){
  let i=p>0?0:n;while(fijas.has(i+p))i+=p
  const j=i+p,dentro=fijas.has(i-p)?(Y[i]-Y[i-p])/(s[i]-s[i-p]):0;if(!(j>0&&j<n))continue
  let f=j;while(f>0&&f<n&&abs(s[f]-s[i])<16)f+=p
  const L=s[f]-s[i],fuera=(Y[f]-Y[f-p])/(s[f]-s[f-p]);if(abs((Y[j]-Y[i])/(s[j]-s[i])-dentro)<.06)continue
  const curva=[]
  for(let k=j;k!==f;k+=p){const t=(s[k]-s[i])/L;curva.push([k,(2*t**3-3*t*t+1)*Y[i]+(t**3-2*t*t+t)*L*dentro+(3*t*t-2*t**3)*Y[f]+(t**3-t*t)*L*fuera])}
  if(curva.every(([k,y])=>!est[k].cruza.length||y>min(Y[k]-.02,est[k].T+5.45)))for(const [k,y] of curva)Y[k]=y // sin bajar de 4,4 m libres
 }
 est.forEach((q,k)=>{q.h=!o.anillo&&(!madres[0]&&!k||!madres[1]&&k===n)?0:max(0,Y[k]-q.T);if(q.h<.012)q.h=0})
 o.est=est;o.Y=Y
 let g=0,gd=0;for(let k=2;k<=n;k++){const p=abs(est[k].h+est[k].T-est[k-2].h-est[k-2].T)/(est[k].d-est[k-2].d);if(p>g){g=p;gd=est[k-1].d}}
 console.log(o.cruce,'·',o.nombre,o.id,`largo ${round(o.b-o.a)} hMax ${max(...est.map(q=>q.h)).toFixed(1)} ancho ${min(...o.P.map(p=>p[2])).toFixed(1)}-${o.ancho.toFixed(1)} corre ${max(...o.P.map(p=>abs(p[1]))).toFixed(1)} pendiente ${(100*g).toFixed(1)} % en ${round(gd)}`,g>.1?'EMPINADO':'','| cruza',[...new Set(est.flatMap(q=>q.cruza.map(c=>c.n)))].join(', ')||'NADA')
}
// Por niveles, pero nunca un ramal antes que la calzada de la que nace o en la que muere.
for(let cola=orden.sort((a,b)=>!!a.bus-!!b.bus||(a.capa??1)-(b.capa??1));cola.length;){const i=max(0,cola.findIndex(o=>[o.nace,o.muere].every(m=>!porId.get(m)?.auto||porId.get(m).est)));await traer(cola[i]);autoPerfil(cola.splice(i,1)[0])}
// Los carriles de TransMilenio van a la cota de la losa mixta que tienen al lado: en la realidad es un solo puente.
for(const o of autos)if(o.bus){
 const D=o.est.map(q=>{
  const l=autos.filter(p=>!p.bus&&p.cruce===o.cruce).flatMap(p=>{const e=p.est.map(e=>[e.x,e.z]),[c,at]=cerca(e,q.x,q.z);return c<16&&at>1&&at<medir(e).at(-1)-1?[cotaEn(p,p.a+at/medir(e).at(-1)*(p.b-p.a))]:[]})
  return l.length?l.reduce((a,b)=>a+b)/l.length-q.h-q.T:null
 })
 if(!D.some(v=>v!==null))continue
 const s=o.est.map(q=>q.d),lleno=D.map((v,k)=>{if(v!==null)return v;let m=[1e9,0];D.forEach((w,j)=>{if(w!==null&&abs(s[j]-s[k])<m[0])m=[abs(s[j]-s[k]),w]});return m[1]*max(0,1-m[0]/60)}),G=gauss(lleno,s,8)
 o.est.forEach((q,k)=>{q.h=(!o.nace&&!k||!o.muere&&k===D.length-1)?0:max(0,q.h+G[k]);if(q.h<.012)q.h=0})
}
// Hasta dónde va el terraplén con muros. En un estribo de ladera no hay: el suelo se cae y el tablero queda libre.
function muro(o,lado){
 if(o.estribo?.includes(lado))return -1
 const e=o.est,tope=min(4.2,.7*max(...e.map(q=>q.h)));let r=-1
 if(o[lado?'muere':'nace'])return -1
 for(let k=lado?e.length-2:1;k>0&&k<e.length-1&&e[k].h<tope;k+=lado?-1:1){if(enZanja(o.cruce,e[k].x,e[k].z,o.semi(e[k].d)+1))return r;if(bajo(e[k].x,e[k].z,e[k].u,e[k].v,.8).length)return -1;r=k}
 return r
}
// Pilas de los tableros `auto`: pórtico completo cada 26 m, fuera de calzadas y carriles de TransMilenio; si no cabe,
// una sola columna. rasante_tableros.mjs quita las que caen dentro del terraplén.
function pilas(o){
 const e=o.est,alto=e.findIndex(q=>q.h>2.6),bajo=e.findLastIndex(q=>q.h>2.6),r=[]
 if(alto<0)return r
 const libre=(x,z)=>vecinas(x,z).every(q=>{const t=max(0,min(1,((x-q.x)*q.u+(z-q.z)*q.v)/q.l2));return hypot(x-q.x-q.u*t,z-q.z-q.v*t)>q.w+.95})&&!enZanja(o.cruce,x,z,1.3)&&
  autos.every(p=>p===o||p.cruce!==o.cruce||p.est.every((q,k)=>!k||q.h>4.4&&!pariente(o,p)||q.h<.05||cerca([[p.est[k-1].x,p.est[k-1].z],[q.x,q.z]],x,z)[0]>p.semi(q.d)+.7))
 // `claro`: el puente real salva el río de un solo vano; sus pilas van en las orillas.
 const fondo=o.claro?min(...e.map(q=>q.T))+1.5:-1e9
 const lados=e.map((q,k)=>k<alto||k>bajo||!k||k===e.length-1||q.T<fondo?0:[-1,1].reduce((m,g,i)=>{const w=max(.65,o.semi(q.d)-.9);return m|(libre(q.x-q.v*w*g,q.z+q.u*w*g)?1<<i:0)},0))
 let u=e[alto].d
 while(e[bajo].d-u>20){
  const entre=(f,p,q)=>lados.map((_,k)=>k).filter(k=>f(lados[k])&&e[k].d-u>=p&&e[k].d-u<=q).reduce((a,k)=>a<0||abs(e[k].d-u-26)<abs(e[a].d-u-26)?k:a,-1)
  let k=entre(m=>m===3,14,32);if(k<0)k=entre(m=>m>0,14,32);if(k<0)k=lados.findIndex((m,k)=>m&&e[k].d-u>32)
  if(k<0)break
  r.push([k,lados[k]]);u=e[k].d
 }
 return r
}
for(const o of obras){
 await traer(o)
 if(o.auto)continue
 const n=ceil((o.b-o.a)/PASO),est=[]
 for(let k=0;k<=n;k++){const d=o.a+(o.b-o.a)*k/n,[x,z]=o.en(d);est.push({d,x,z,T:altura(x,z)})}
 const [gA,gB]=o.pendiente??[PENDIENTE,PENDIENTE],sube=(d,g)=>g*(d<ACUERDO?d*d/(2*ACUERDO):d-ACUERDO/2)
 est.forEach((q,k)=>{const p=est[max(0,k-1)],r=est[min(n,k+1)],l=hypot(r.x-p.x,r.z-p.z);q.u=(r.x-p.x)/l;q.v=(r.z-p.z)/l;q.cruza=bajo(q.x,q.z,q.u,q.v,o.oblicuo)})
 if(o.losa){
  // Puente corto sobre el canal: de borde a borde; rasante_tableros.mjs le da la cuerda.
  est.forEach((q,k)=>{q.h=k&&k<n?.6:0});o.est=est;continue
 }
 // Techo: `alto` sobre la calzada más alta de las que cruza ya lejos de los pies.
 const cruces=est.filter(q=>q.cruza.length&&q.d-o.a>40&&(o.pie[1]===null&&!o.raso||o.b-q.d>40))
 const techo=max(...cruces.map(q=>q.T))+o.alto
 let Y=est.map(q=>min(techo,est[0].T+sube(q.d-o.a,gA),o.pie[1]===null&&!o.raso?Infinity:est[n].T+sube(o.b-q.d,gB)))
 // Una sola losa con el carril de TransMilenio de al lado: su misma cota, y a ras en los pies.
 if(o.como){
  const e=tablerosTM.filter(t=>t[1].startsWith(o.como)).flatMap(t=>t[7]),Q=e.map(p=>[p[0],p[1],altura(p[0],p[1])+p[2]])
  Y=est.map(q=>{const c=Q.map((p,i)=>[hypot(p[0]-q.x,p[1]-q.z),i]).sort((a,b)=>a[0]-b[0]).slice(0,2),[[a,i],[b,j]]=c;return q.T+(Q[i][2]+(Q[j][2]-Q[i][2])*a/(a+b)-q.T)*suave(min(q.d-o.a,o.b-q.d)/16)})
 }
 // Acuerdo vertical en la cima.
 if(!o.como)Y=Y.map((_,k)=>{let p=0,r=0;for(let j=0;j<=n;j++){const g=Math.exp(-((est[j].d-est[k].d)**2)/(2*49));p+=g;r+=g*Y[j]}return k&&k<n?min(Y[k],r/p):Y[k]})
 o.est=est;o.Y=Y
 est.forEach((q,k)=>{q.h=k&&(k<n||o.pie[1]===null&&!o.raso)?max(0,Y[k]-q.T):0})
 const corto=cruces.filter(q=>q.h<5.45)
 console.log(o.cruce,'·',o.nombre,{largo:round(o.b-o.a),techo:+techo.toFixed(1),hMax:+max(...est.map(q=>q.h)).toFixed(2),cruza:[...new Set(cruces.flatMap(q=>q.cruza.map(c=>c.n)))].join(', '),cortos:corto.map(q=>round(q.d)+':'+q.h.toFixed(1)+' '+q.cruza[0].n).slice(0,6)})
}
// Un tablero que entra a otro (la 33 a la 28) termina en una estación suya y a su cota; la baranda
// se abre donde las dos losas se pisan.
for(const o of obras)if(!o.auto&&o.pie[1]===null&&!o.raso){
 const fin=o.est.at(-1),m=obras.filter(p=>p!==o).reduce((a,b)=>cerca(b.e,fin.x,fin.z)[0]<cerca(a.e,fin.x,fin.z)[0]?b:a)
 const q=m.est.reduce((a,b)=>hypot(b.x-fin.x,b.z-fin.z)<hypot(a.x-fin.x,a.z-fin.z)?b:a)
 q.x=fin.x;q.z=fin.z;o.madre=m
 const falta=q.h+q.T-fin.h-fin.T
 for(const p of o.est){const t=suave((p.d-o.a)/(o.b-o.a));p.h=max(0,p.h+falta*t)}
 fin.h=q.h
}
const enLosa=(o,x,z)=>o.est.some((q,k)=>{
 if(!k)return false
 const p=o.est[k-1],u=q.x-p.x,v=q.z-p.z,t=max(0,min(1,((x-p.x)*u+(z-p.z)*v)/(u*u+v*v)))
 return hypot(x-p.x-u*t,z-p.z-v*t)<o.semi(q.d)+.05
})
for(const o of obras){
 const eje=o.est.map(q=>{
  let lados=o.abre??0
  for(const [bit,s] of [[1,-1],[2,1]])if(obras.some(p=>(p===o.madre||p.madre===o||o.auto&&p.auto&&pariente(o,p)||p!==o&&(o.horquilla||o.losa&&p.losa&&ZONA!=='30')&&p.cruce===o.cruce)&&enLosa(p,q.x-s*o.semi(q.d)*q.v,q.z+s*o.semi(q.d)*q.u)))lados|=bit
  return [mm(q.x),mm(q.z),mm(q.h),mm(o.semi(q.d)),...(lados?[lados]:[])]
 })
 // Donde ya había un tablero de viaductos.py, éste ocupa su lugar.
 // Si eran varias piezas, la primera la ocupa y las demás se retiran.
 const viejos=o.reemplaza?deSiempre.filter(t=>!!t[5]===!!o.bus&&t[7].filter(p=>{const [d,at]=cerca(o.e,p[0],p[1]);return d<3&&at>o.a-12&&at<o.b+12}).length>t[7].length*.6).map(t=>t[0]+'|'+t[1]+'|'+t[7][0][0]+','+t[7][0][1]).filter(k=>!(k in reemplazos)):[]
 const lista=viejos.length?{push:t=>viejos.forEach((k,i)=>{reemplazos[k]=i?null:t})}:tableros
 if(o.reemplaza)console.log('REEMPLAZA',o.cruce,o.nombre,o.id,viejos.join(' ')||'NO HABÍA')
 lista.push([tituloDe(o),o.nombre,o.carriles,o.ancho,1,!!o.bus,true,eje,o.auto?pilas(o):[],...(o.losa?ZONA==='30'?[]:['losa',[-1,-1]]:['fijo']),...(o.macizo?[o.macizo.map(d=>o.est.findIndex(q=>q.d>=d))]:o.estribo||o.auto&&o.est.some(q=>q.h>.6&&enZanja(o.cruce,q.x,q.z,o.semi(q.d)+1))?[[0,1].map(k=>muro(o,k))]:o.claro?[null]:[]),...(o.claro?['claro']:[])])
}

// Un terraplén no puede comerse la calzada a ras de al lado.
for(const o of obras.filter(o=>!o.losa)){
 const roces=o.est.flatMap(q=>q.h>.6&&q.h<4.6?vecinas(q.x,q.z).flatMap(c=>{
  const t=max(0,min(1,((q.x-c.x)*c.u+(q.z-c.z)*c.v)/c.l2)),d=hypot(q.x-c.x-c.u*t,q.z-c.z-c.v*t)-c.w-o.semi(q.d)-.15
  return d<.35?[[round(q.d),+d.toFixed(1),(c.x+c.u*t-q.x)*-q.v+(c.z+c.v*t-q.z)*q.u>0?'der':'izq',c.n]]:[]
 }):[])
 const peor={};for(const r of roces){const k=r[2]+' '+r[3];if(!peor[k]||r[1]<peor[k][1])peor[k]=[r[0],r[1],roces.filter(x=>x[2]+' '+x[3]===k).length]}
 if(roces.length)console.log('ROCE',o.cruce,o.nombre,JSON.stringify(peor))
}

// ---- Andenes pegados a un tablero, a su misma cota, y puentes peatonales.
const costado=(o,d,lado,ancho)=>{const [x,z]=o.en(d),[X,Z]=o.en(d+.4),l=hypot(X-x,Z-z),c=lado*(o.semi(d)+.35+ancho);return [x-(Z-z)/l*c,z+(X-x)/l*c]}
const enCota=(o,d)=>{const i=max(1,o.est.findIndex(q=>q.d>=d)),p=o.est[i-1],q=o.est[i];return p.h+p.T+(q.h+q.T-p.h-p.T)*(d-p.d)/(q.d-p.d)}
const buscarObra=t=>obras.find(o=>o.cruce===t.cruce&&o.nombre===t.de)
const estorba=(p,ancho,nombre)=>{const c=aRas.flatMap(q=>{const t=max(0,min(1,((p[0]-q.x)*q.u+(p[1]-q.z)*q.v)/q.l2)),d=hypot(p[0]-q.x-q.u*t,p[1]-q.z-q.v*t)-q.w-ancho;return d<.2?[q.n+' '+d.toFixed(1)]:[]});if(c.length)console.log('ESTORBA',nombre,p.map(round).join(),c[0])}
for(const t of D.andenes??[]){
 const o=buscarObra(t);await traer(o)
 const [a,b]=t.tramo,n=ceil((b-a)/PASO),eje=[]
 for(let k=0;k<=n;k++){
  const d=a+(b-a)*k/n,[x,z]=costado(o,d,t.lado,t.ancho),h=max(0,enCota(o,d)-altura(x,z))
  eje.push([mm(x),mm(z),k&&k<n?mm(h*suave(min(k,n-k)/3)):0]);if(h>.6&&h<4.8)estorba([x,z],t.ancho+.15,t.cruce+' '+t.nombre)
 }
 tableros.push([tituloDe(t),t.nombre,1,t.ancho,1,false,true,eje,[],'fijo'])
}
// Separador relleno entre dos terraplenes: de borde a borde, apenas por debajo de las dos losas.
for(const t of D.separadores??[]){
 const [A,B]=[t.a,t.b].map(n=>obras.find(o=>o.cruce===t.cruce&&o.nombre===n)),[a,b]=t.tramo,n=ceil((b-a)/PASO),eje=[]
 for(let k=0;k<=n;k++){
  const d=a+(b-a)*k/n,p=costado(A,d,-1,-.35),q=B.est.reduce((m,e)=>hypot(e.x-p[0],e.z-p[1])<hypot(m.x-p[0],m.z-p[1])?e:m),r=costado(B,q.d,-1,-.35)
  const x=(p[0]+r[0])/2,z=(p[1]+r[1])/2,h=min(enCota(A,d),q.h+q.T)-altura(x,z)-.1
  eje.push([mm(x),mm(z),mm(max(0,h)),mm(hypot(p[0]-r[0],p[1]-r[1])/2+.12),3])
 }
 tableros.push([tituloDe(t),t.nombre,1,mm(max(...eje.map(q=>q[3]))),1,false,true,eje,[],'fijo',[n,-1]])
}
// Losa entre los dos carriles de TransMilenio, bajo una estación que va sobre el puente.
const estacionesElevadas={}
const laderas=obras.filter(o=>o.fino).map(o=>o.est.filter((q,k)=>!(k%4)||k===o.est.length-1).map(q=>[mm(q.x),mm(q.z)]))
const sendas=obras.filter(o=>o.senda).map(o=>o.est.map(q=>[mm(q.x),mm(q.z)]))
const cauces=ZONA==='30'?[]:[...new Set(obras.filter(o=>o.losa||o.cauce).flatMap(o=>{const [x,z]=o.en((o.a+o.b)/2);return [[-90,-90],[-90,90],[90,-90],[90,90]].map(([u,v])=>floor((x+u+128)/256)+'_'+floor((z+v+243)/256))}))].sort()
for(const t of D.plataformas??[]){
 await traer(porId.get(t.a))
 const [A,B]=[t.a,t.b].map(i=>porId.get(i)),n=ceil((A.b-A.a)/PASO),eje=[]
 for(let k=0;k<=n;k++){
  const d=A.a+(A.b-A.a)*k/n,p=costado(A,d,-1,-.35),q=B.est.reduce((m,e)=>hypot(e.x-p[0],e.z-p[1])<hypot(m.x-p[0],m.z-p[1])?e:m),r=costado(B,q.d,-1,-.35),w=hypot(p[0]-r[0],p[1]-r[1])/2
  const x=(p[0]+r[0])/2,z=(p[1]+r[1])/2,h=(enCota(A,d)+q.h+q.T)/2-altura(x,z)
  if(h>.25&&w<9&&w>.2)eje.push([mm(x),mm(z),mm(h-.03),mm(w+.1),3])
 }
 tableros.push([tituloDe(A),'Plataforma',1,mm(max(...eje.map(q=>q[3]))),1,true,true,eje,[],'fijo',[-1,-1]])
 estacionesElevadas[t.estacion]=eje.map(q=>q.slice(0,3))
}
// Salida a pie de una estación que va sobre un puente: la cebra cruza la calzada mixta arriba, llega a un andén en el borde
// del tablero y por él se baja hasta donde el puente toca la calle. Trae el relleno entre los dos tableros bajo la cebra.
const salidasElevadas={}
for(const t of D.salidas_elevadas??[]){
 const [tm,o]=[t.tm,t.mixta].map(i=>porId.get(i)),s=t.lado,[A,B]=t.cebra,l=hypot(B[0]-A[0],B[1]-A[1]),en=v=>[A[0]+(B[0]-A[0])*v/l,A[1]+(B[1]-A[1])*v/l]
 await traer(o)
 const w=1.2,punto=(d,c)=>{const [x,z]=o.en(d),[X,Z]=o.en(d+.4),L=hypot(X-x,Z-z);return [x-(Z-z)/L*c,z+(X-x)/L*c]},fila=q=>tableros.find(f=>f[0]===tituloDe(q)&&f[1]===q.nombre&&f[7].length===q.est.length&&hypot(f[7][3][0]-q.est[3].x,f[7][3][1]-q.est[3].z)<.1)[7]
 // El andén monta 75 cm sobre el borde de la calzada, 4 cm más alto: así se pasa de una a otro sin rendija.
 const eje=d=>o.semi(d)+w-.75,llega=o.a+cerca(o.est.map(q=>[q.x,q.z]),...B)[1],bit=v=>v>0?2:1,abre=(q,b,a,z)=>fila(q).forEach((f,k)=>{if(q.est[k].d>=a&&q.est[k].d<=z){f[3]??=mm(q.semi0);f[4]=(f[4]??0)|b}})
 const n=ceil((o.b-llega+4)/PASO),anden=[]
 for(let k=0;k<=n;k++){const d=llega-4+(o.b-llega+4)*k/n,[x,z]=punto(d,s*eje(d));anden.push([mm(x),mm(z),mm(max(0,enCota(o,d)-altura(x,z))+(k<n?.04:0)),w,bit(-s)])}
 tableros.push([tituloDe(o),'Andén de la estación',1,w,1,false,true,anden,[],'fijo',[-1,-1]])
 // Frente a la boca, la losa de la estación entra 80 cm bajo el carril, por lo mismo.
 for(const f of tableros)if(f[1]==='Plataforma'&&f[0]===tituloDe(tm))for(const q of f[7])if(hypot(q[0]-t.boca[0],q[1]-t.boca[1])<9)q[3]=mm(q[3]+.8)
 abre(o,bit(s),llega-7,o.b);abre(o,bit(-s),llega-9,llega+9)
 // El relleno monta 80 cm bajo cada tablero para que se pueda pasar de uno a otro.
 const relleno=[];for(const v of [-7,-4,-1,1,4,7]){
  const d=llega+v,p=punto(d,-s*o.semi(d)),[c,at]=cerca(tm.est.map(q=>[q.x,q.z]),...p),hueco=max(0,c-tm.semi(tm.a+at)),[x,z]=punto(d,-s*(o.semi(d)+hueco/2))
  relleno.push([mm(x),mm(z),mm(max(0,enCota(o,d)-altura(x,z)-.06)),mm(hueco/2+.8),3])
  if(!v||v===1){const i=tm.est.findIndex(q=>q.d>=tm.a+at),q=tm.est[max(1,i)],r=tm.est[max(1,i)-1],lado=(q.x-r.x)*(p[1]-r.z)-(q.z-r.z)*(p[0]-r.x);abre(tm,bit(lado),tm.a+at-9,tm.a+at+9)}
 }
 tableros.push([tituloDe(o),'Relleno',1,mm(max(...relleno.map(q=>q[3]))),1,true,true,relleno,[],'fijo',[-1,-1]])
 // [x,z,altura sobre el suelo,medio ancho,suelo del tramo que sigue: 2 andén, 3 calzada con cebra]
 // La altura sale de la losa que de verdad hay ahí, no de la rasante teórica.
 const alto=(x,z,d)=>{
  const h=max(0,enCota(o,d)-altura(x,z));let r=null
  for(const f of tableros)if(f[0].startsWith(tituloDe(o)))for(let k=1;k<f[7].length;k++){const p=f[7][k-1],q=f[7][k],u=q[0]-p[0],v=q[1]-p[1],t=max(0,min(1,((x-p[0])*u+(z-p[1])*v)/(u*u+v*v||1)));if(hypot(x-p[0]-u*t,z-p[1]-v*t)<(p[3]??f[3])){const A=altura(p[0],p[1])+p[2],y=A+(altura(q[0],q[1])+q[2]-A)*t-altura(x,z);if(abs(y-h)<.5&&(r===null||y>r))r=y}}
  return mm(r??h)
 },ruta=[],[x0,z0]=t.boca;ruta.push([mm(x0),mm(z0),alto(x0,z0,llega),.6,2])
 for(let k=0;k<t.tramos.length;k+=2)for(const [v,k2] of [[t.tramos[k],3],[t.tramos[k+1],2]]){const [x,z]=en(v);ruta.push([mm(x),mm(z),alto(x,z,llega),k2===3?1:.6,k2])}
 const m=max(2,ceil((o.b-llega)/9));for(let k=0;k<=m;k++){const d=llega+.6+(o.b-llega-.6)*k/m,[x,z]=punto(d,s*eje(d));ruta.push([mm(x),mm(z),alto(x,z,d),.5,2])}
 ruta.at(-1)[2]=0 // ahí la losa toca la calle
 salidasElevadas[t.estacion]=ruta
}
const pasarelas=(D.pasarelas??[]).map(p=>{
 let eje=p.eje
 if(p.junto){const {tramo:[a,b],lado}=p.junto,o=buscarObra(p.junto),alto=[];for(let k=0;k<=5;k++)alto.push([...costado(o,a+(b-a)*k/5,lado,p.ancho/2),1]);eje=[...p.antes,...alto,...p.despues]}
 const puntos=[[...eje[0]]]
 for(let i=1;i<eje.length;i++){const [x,z,f]=eje[i-1],[X,Z,F]=eje[i],n=ceil(hypot(X-x,Z-z)/4);for(let k=1;k<=n;k++)puntos.push([x+(X-x)*k/n,z+(Z-z)*k/n,f+(F-f)*k/n].map(mm))}
 const s=medir(puntos),apoyos=[];let ultimo=-9
 for(let k=1;k<puntos.length-1;k++){
  const [x,z,f]=puntos[k]
  if(f<.43||s[k]-ultimo<13||aRas.some(q=>{const t=max(0,min(1,((x-q.x)*q.u+(z-q.z)*q.v)/q.l2));return hypot(x-q.x-q.u*t,z-q.z-q.v*t)<q.w+.75})||obras.some(o=>o.est.some(q=>q.h<4.5&&hypot(q.x-x,q.z-z)<o.ancho+2)))continue
  apoyos.push(k);ultimo=s[k]
 }
 for(const q of puntos)if(q[2]<.7)estorba(q,p.ancho/2,p.nombre)
 for(const o of obras){let m=99;for(const q of puntos){const [d,at]=cerca(o.est.map(e=>[e.x,e.z]),q[0],q[1]);const e=o.est.reduce((a,b)=>abs(b.d-o.a-at)<abs(a.d-o.a-at)?b:a);if(e.h>.4)m=min(m,d-o.semi(e.d)-p.ancho/2)}if(m<.15)console.log('ESTORBA',p.nombre,'tablero',o.nombre,m.toFixed(1))}
 console.log('PASARELA',p.nombre,'largo',round(s.at(-1)),'apoyos',apoyos.length)
 return [p.nombre,false,p.cruza.map(([x,z])=>[x,z,5.72,1]),[['footway',p.ancho,puntos,apoyos]]]
})

// ---- Deprimidos: [semiancho,carriles,bus,entrada,salida,eje [x,z,h]] y su hueco en el suelo.
const rutas=[],mascaras=new Map(),HONDO=5.35
// Hueco en el suelo de un tramo abierto entre dos estaciones.
function abrir([x,z,h],[X,Z,H],semi){
 const dx=X-x,dz=Z-z,L=hypot(dx,dz),m=semi+(ZONA==='30'?.12:.24) // con el revestimiento de desniveles.js, los dientes de 25 cm quedan dentro del muro
 if(L<.003||min(h,H)>-.07)return
 for(let v=floor((min(z,Z)-m)*4);v<=ceil((max(z,Z)+m)*4);v++)for(let u=floor((min(x,X)-m)*4);u<=ceil((max(x,X)+m)*4);u++){
  const a=(u+.5)/4,b=(v+.5)/4,t=((a-x)*dx+(b-z)*dz)/(L*L)
  if(t<0||t>1.02||abs((a-x)*dz-(b-z)*dx)/L>m)continue
  const I=floor((a+128)/256),J=floor((b+243)/256),id=I+'_'+J
  if(!mascaras.has(id))mascaras.set(id,new Uint8Array(1024*1024))
  mascaras.get(id)[(v-(J*256-243)*4)*1024+u-(I*256-128)*4]=1
 }
}
// Deprimidos `auto`: el mismo criterio de los tableros, al revés. Techo donde les cruza algo a ras por encima.
// Una losa baja de las de siempre (la 80 se levanta menos de 3 m sobre los buses) cuenta como calle: se pasa por debajo de ella.
const bajas=[]
if(pasos.some(o=>o.auto)){
 const {tableros:hoy}=await import('../../dist/viaductos.js'),mios=new Set([...D.tableros,...D.pasos].map(tituloDe))
 for(const t of hoy)if(!mios.has(t[0])&&max(...t[7].map(q=>q[2]))<4.2)for(let i=1;i<t[7].length;i++){const [x,z,h]=t[7][i-1],[X,Z,H]=t[7][i];if(max(h,H)>.03)bajas.push({x,z,u:X-x,v:Z-z,l2:(X-x)**2+(Z-z)**2||1e-9,w:t[7][i][3]??t[3],n:t[1],h:min(h,H)})}
}
const encima=(x,z,u,v,m)=>[...bajo(x,z,u,v,1.01,m).filter(q=>!q.suya),...bajas.filter(q=>{const t=max(0,min(1,((x-q.x)*q.u+(z-q.z)*q.v)/q.l2));return hypot(x-q.x-q.u*t,z-q.z-q.v*t)<q.w+m&&abs((u*q.u+v*q.v)/Math.sqrt(q.l2))<.94})]
// Los carriles a ras que ya son del propio paso no le pasan por encima.
if(pasos.some(o=>o.auto&&o.bus))for(const q of aRas)if(q.n==='TransMilenio'&&pasos.some(o=>o.auto&&o.bus&&[.2,.5,.8].every(t=>{const [d,at]=cerca(o.e,q.x+q.u*t,q.z+q.v*t);return d<3.4&&at>o.a-1&&at<o.b+1})))q.suya=true
const hondos=pasos.filter(o=>o.auto),hondoId=new Map(hondos.map(o=>[o.id,o])),ordenH=[]
while(ordenH.length<hondos.length){const l=hondos.filter(o=>!ordenH.includes(o)&&[o.nace,o.muere].every(i=>!hondoId.has(i)||ordenH.includes(hondoId.get(i))));if(!l.length)throw Error('Deprimidos en círculo');ordenH.push(...l)}
for(const o of ordenH){
 await traer(o)
 const n=ceil((o.b-o.a)/2.2),madres=[o.nace,o.muere].map(i=>hondoId.get(i)),est=[]
 for(let k=0;k<=n;k++){const d=o.a+(o.b-o.a)*k/n,[x,z]=o.en(d),[u,v]=rumbo(o,d);est.push({d,x,z,u,v,T:altura(x,z)})}
 const s=est.map(q=>q.d),hi=est.map(q=>q.T),fijas=new Map()
 for(const [m,i,p] of [[madres[0],0,1],[madres[1],n,-1]])if(m)for(let k=i;k>=0&&k<=n;k+=p){
  const e=m.est.map(e=>[e.x,e.z]),[c,at]=cerca(e,est[k].x,est[k].z)
  if(k!==i&&c>m.semi0+o.semi0*.55)break
  fijas.set(k,cotaEn(m,m.a+at/medir(e).at(-1)*(m.b-m.a)))
 }
 est.forEach((q,k)=>{
  if(o.anillo){hi[k]=min(...est.map(p=>p.T))-(o.hondo??4.6);q.sobre=[];return}
  q.sobre=encima(q.x,q.z,q.u,q.v,o.semi0+.2).filter(c=>{const p=abs((q.u*c.u+q.v*c.v)/Math.sqrt(c.l2));if(p<.94)return true;const t=max(0,min(1,((q.x-c.x)*c.u+(q.z-c.z)*c.v)/c.l2)),d=hypot(q.x-c.x-c.u*t,q.z-c.z-c.v*t);return d>1&&d<c.w+o.semi0-.5&&!(o.bus&&c.n==='TransMilenio')})
  const lejos=min(madres[0]?99:q.d-o.a,madres[1]?99:o.b-q.d)
  if(q.sobre.length&&lejos<45){if(lejos>14&&q.sobre.some(c=>abs((q.u*c.u+q.v*c.v)/Math.sqrt(c.l2))<.94))if(!est.some(p=>p!==q&&p.aviso&&abs(p.d-q.d)<25))console.log('CORTA LA BOCA',o.cruce,o.nombre,o.id,round(q.d),q.sobre[0].n,[q.x,q.z].map(round).join());q.aviso=1;q.sobre=[]}
  // `techo` [desde, hasta]: por encima va una plazoleta u otra cosa que el juego no tiene como calle.
  if(o.techo&&q.d>=o.techo[0]&&q.d<=o.techo[1])q.sobre.push({n:'plazoleta',u:-q.v,v:q.u,l2:1,x:q.x,z:q.z,w:1})
  // Lo que el juego no tiene como calle se pide a mano: [x, z, metros].
  for(const [x,z,m] of o.pide??[])if(hypot(q.x-x,q.z-z)<6)hi[k]=min(hi[k],q.T-m)
  if(q.sobre.length&&!fijas.has(k))hi[k]=min(hi[k],q.T-HONDO+min(...q.sobre.map(c=>c.h??0)))
 })
 const pide=hi.slice();let Y
 for(let v=0;v<8;v++){
  const m=hi.slice();for(const [k,y] of fijas)m[k]=y
  let i=0,j=n;while(fijas.has(i)&&fijas.has(i+1))i++;while(fijas.has(j)&&fijas.has(j-1))j--
  Y=m.slice();if(j>i)tensar(s.slice(i,j+1),m.slice(i,j+1).map(y=>-y)).forEach((y,k)=>{Y[i+k]=-y})
  Y=gauss(Y,s,6);for(const [k,y] of fijas)Y[k]=y
  let falta=0;est.forEach((q,k)=>{const f=Y[k]-pide[k];if(q.sobre.length&&f>.01){hi[k]-=f;falta=max(falta,f)}});if(falta<.03)break
 }
 est.forEach((q,k)=>{q.h=!o.anillo&&(!madres[0]&&!k||!madres[1]&&k===n)?0:min(0,Y[k]-q.T);if(q.h>-.03)q.h=0})
 o.est=est
 let g=0;for(let k=2;k<=n;k++)g=max(g,abs(est[k].h+est[k].T-est[k-2].h-est[k-2].T)/(est[k].d-est[k-2].d))
 // Techo: lo que cruza por encima y un metro más a cada lado; los huecos de menos de 8 m se tapan.
 const tapa=est.map((q,k)=>q.h<-4.2&&est.some((p,j)=>p.sobre.length&&abs(p.d-q.d)<1.3))
 for(let k=0;k<=n;k++)if(!tapa[k]){let j=k;while(j<=n&&!tapa[j])j++;if(k&&j<=n&&est[j].d-est[k-1].d<8)for(let i=k;i<j;i++)tapa[i]=true;k=j}
 const tramos=[];for(let k=0;k<=n;k++)if(tapa[k]){let j=k;while(j<n&&tapa[j+1])j++;tramos.push([k,j]);k=j}
 o.tramos=tramos.length?tramos:[[0,0]]
 console.log('DEPRIMIDO',o.cruce,o.nombre,o.id,`largo ${round(o.b-o.a)} fondo ${min(...est.map(q=>q.h)).toFixed(1)} pendiente ${(100*g).toFixed(1)} %`,g>.1?'EMPINADO':'','techos',tramos.map(([i,j])=>round(est[i].d)+'-'+round(est[j].d)).join(' ')||'ninguno','| encima',[...new Set(est.flatMap(q=>q.sobre.map(c=>c.n)))].join(', ')||'NADA')
}
// Lados sin muro: donde el deprimido de al lado va a la misma cota. 1 es la izquierda y 2 la derecha.
const abiertos=(o,q)=>{let b=0;for(const [bit,s] of [[1,-1],[2,1]]){const [X,Z]=[q.x-s*o.semi0*q.v,q.z+s*o.semi0*q.u];if(q.h<-.06&&hondos.some(p=>p!==o&&p.est.some((r,j)=>{if(!j||hypot(r.x-X,r.z-Z)>6)return false;const e=p.est[j-1];return cerca([[e.x,e.z],[r.x,r.z]],X,Z)[0]<p.semi0+.1&&abs(r.h+r.T-q.h-q.T)<1.3})))b|=bit};return b}
// El muro sigue 0,8 m más allá de donde un ramal entra en el otro: sin esa estación la punta de la isleta quedaba abierta.
const puntas=hondos.map(o=>{const n=[];o.est.forEach((q,k)=>{
 const p=o.est[k-1];if(!p)return
 const A=abiertos(o,p),B=abiertos(o,q),en=t=>{const m={...p,sobre:[]};for(const c of ['x','z','h','T','d'])m[c]=p[c]+(q[c]-p[c])*t;return m}
 for(const bit of [1,2])if((A^B)&bit){let a=0,b=1;for(let i=0;i<9;i++){const t=(a+b)/2;if((abiertos(o,en(t))&bit)===(A&bit))a=t;else b=t}
  const l=q.d-p.d,m=en(A&bit?max(.02,b-.8/l):min(.98,a+.8/l));m.cierra=bit;n.push(m)}
});return n})
hondos.forEach((o,i)=>{for(const m of puntas[i]){const k=o.est.findIndex(q=>q.d>m.d);o.est.splice(k,0,m);o.tramos=o.tramos.map(([a,b])=>b>a?[a>=k?a+1:a,b>=k?b+1:b]:[a,b])}})
for(const o of hondos){
 await traer(o)
 const w=o.semi0
 const eje=o.est.map(q=>{
  const b=abiertos(o,q)&~(q.cierra??0)
  return [mm(q.x),mm(q.z),q.h?mm(q.h):0,...(b?[b]:[])]
 })
 // Un metro a ras antes de cada boca, sobre el asfalto de la calle.
 let corre=0
 if(!hondoId.has(o.nace)&&!o.anillo){const [x,z]=o.en(o.a-1);eje.unshift([mm(x),mm(z),0]);corre=1}
 if(!hondoId.has(o.muere)&&!o.anillo){const [x,z]=o.en(o.b+1);eje.push([mm(x),mm(z),0])}
 const piezas=[];let desde=0
 o.tramos.forEach(([i,j],k)=>{const sig=o.tramos[k+1],hasta=sig?floor((j+sig[0])/2)+corre:eje.length-1;piezas.push([w,o.carriles,!!o.bus,j>i?i+corre-desde:0,j>i?j+corre-desde:0,eje.slice(desde,hasta+1)]);desde=hasta})
 rutas.push([tituloDe(o),piezas])
 for(const [,,,i,j,e] of piezas)for(let k=1;k<e.length;k++)if(!(k>i&&k<=j))abrir(e[k-1],e[k],w)
}
for(const o of pasos){
 if(o.auto)continue
 await traer(o)
 const piso=d=>{const P=o.piso,i=max(1,P.findIndex(q=>q[0]>=d));return P[i-1][1]+(P[i][1]-P[i-1][1])*(d-P[i-1][0])/(P[i][0]-P[i-1][0])}
 const cortes=[o.a,...o.techado,o.b],est=[o.a]
 for(let k=1;k<cortes.length;k++){const n=ceil((cortes[k]-cortes[k-1])/1.9);for(let j=1;j<=n;j++)est.push(cortes[k-1]+(cortes[k]-cortes[k-1])*j/n)}
 // Un metro a ras antes de cada boca: monta sobre el asfalto de la calle y no deja ver el andén en la junta.
 est.unshift(o.a-1);est.push(o.b+1)
 const eje=est.map((d,k)=>{const [x,z]=o.en(d),h=piso(d)-altura(x,z);return [mm(x),mm(z),k>1&&k<est.length-2&&h<-.05?mm(h):0]})
 const i=est.indexOf(o.techado[0]),j=est.indexOf(o.techado[1])
 rutas.push([o.nombre,[[o.ancho,o.carriles,!!o.bus,i,j,eje]]])
 console.log('PASO',o.nombre,eje.map((q,k)=>round(est[k])+':'+q[2].toFixed(1)).filter((_,k)=>k%4===0).join(' '))
 for(let k=1;k<eje.length;k++)if(!(k>i&&k<=j))abrir(eje[k-1],eje[k],o.ancho)
}
// Lo que estructuras.py ya traía en el mismo sitio se retira (crucesZonas.js decide por el punto más hondo de cada obra),
// y con ello las losas a ras que quedaban pintadas sobre la zanja.
const cajasTM=[...(D.sin_tm??[])],calzadasTMQuitar=[]
if(hondos.some(o=>o.bus)){
 const ejesH=hondos.filter(o=>o.bus).map(o=>o.est.filter(q=>q.h<-.6).map(q=>[q.x,q.z])).filter(e=>e.length>1)
 for(const [,rs] of [...pasosTM,...deprimidosDeSiempre])for(const r of rs)if(r[2]){
  const p=r[5].reduce((a,b)=>b[2]<a[2]?b:a);if(p[2]>-1)continue
  if(ejesH.some(e=>cerca(e,p[0],p[1])[0]<2.6))cajasTM.push([p[0]-1,p[1]-1,p[0]+1,p[1]+1].map(mm))
 }
 const {calzadasDistritales}=await import('../../dist/operacionTM.js'),{calzadasFaltantes}=await import('../../dist/recorridosTM.js')
 for(const [p] of [...calzadasDistritales,...calzadasFaltantes,...calzadasRas])for(let i=1;i<p.length;i++){
  const [a,b]=[p[i-1],p[i]],L=hypot(b[0]-a[0],b[1]-a[1]);if(L<.05)continue
  let n=0;for(const t of [.1,.3,.5,.7,.9]){const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;if(hondos.some(o=>o.bus&&o.est.some((q,k)=>k&&q.h<-.6&&hypot(q.x-x,q.z-z)<6&&!o.tramos.some(([i,j])=>j>i&&k>=i&&k<=j)&&cerca([[o.est[k-1].x,o.est[k-1].z],[q.x,q.z]],x,z)[0]<o.semi0+1.2)))n++}
  if(n<3)continue
  // Del segmento queda lo que todavía va a ras: «desde:hasta», de 0 a 1.
  const m=ceil(L/.5),ras=[];let desde=null
  for(let k=0;k<=m;k++){
   const x=a[0]+(b[0]-a[0])*k/m,z=a[1]+(b[1]-a[1])*k/m
   const bajo=hondos.some(o=>o.bus&&o.est.some((q,j)=>{if(!j||hypot(q.x-x,q.z-z)>9)return false;const p=o.est[j-1],u=q.x-p.x,v=q.z-p.z,t=max(0,min(1,((x-p.x)*u+(z-p.z)*v)/(u*u+v*v||1)));return hypot(x-p.x-u*t,z-p.z-v*t)<o.semi0+1.2&&p.h+(q.h-p.h)*t<-.08}))
   if(!bajo)desde??=k
   if(desde!==null&&(bajo||k===m)){const hasta=bajo?k-1:k;if((hasta-desde)*L/m>1.5)ras.push(mm(desde/m)+':'+mm(hasta/m));desde=null}
  }
  calzadasTMQuitar.push([a.join(),b.join(),...ras].join('|'))
 }
}
const excavaciones={}
for(const [id,m] of mascaras){
 let a=1024,b=1024,c=-1,d=-1
 for(let k=0;k<m.length;k++)if(m[k]){const x=k&1023,y=k>>10;a=min(a,x);b=min(b,y);c=max(c,x);d=max(d,y)}
 const [u,v]=id.split('_').map(Number),w=c-a+1,tiras=[]
 for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)if(m[y*1024+x]){let n=x;while(n<=c&&m[y*1024+n])n++;tiras.push((y-b)*w+x-a,n-x);x=n-1}
 excavaciones[id]=[u*256-128+a/4,v*256-243+b/4,w,d-b+1,tiras]
}

// ---- Calzadas: se retiran las cubiertas y se reponen partidas en el pie.
const niveles={},ejes={},bordillos={},dm=([x,z])=>[round(x*10),round(z*10)]
for(const [id,lista] of propias)for(const [v,{o,S}] of lista){
 const [w,k,n,p]=v,sube=S.at(-1)>S[0],lo=min(...S),hi=max(...S)
 ;(niveles[id]??={})[`${w}/${k}/${n}/${p[0]},${p.at(-1)}`]=3
 const pieza=(a,b,nivel)=>{
  if(b-a<.3)return
  // Donde empalman las demás vías se conserva el nodo exacto: siempre fuera de la obra, y dentro si no se corrió.
  const pto=d=>{
   const i=S.reduce((m,q,k)=>abs(q-d)<abs(S[m]-d)?k:m,0),q=dm(o.en(d)),lejos=hypot(p[i][0]-q[0],p[i][1]-q[1])
   return abs(S[i]-d)<1.2&&(lejos<14&&lejos<=10*abs(S[i]-d)+6||!nivel&&!o.ras&&(d<o.a-1.2||d>o.b+1.2))?p[i]:q
  }
  const c=nivel||o.ras?(()=>{const m=ceil((b-a)/9);return Array.from({length:m+1},(_,i)=>pto(a+(b-a)*i/m))})():
   [pto(a),...S.map((q,i)=>[q,p[i]]).filter(([q])=>q>a+.2&&q<b-.2).sort((x,y)=>x[0]-y[0]).map(q=>q[1]),pto(b)]
  if(!sube)c.reverse()
  ;(ejes[id]??=[]).push([nivel?round(o.ancho*100)-20:o.ras?round(o.semi((a+b)/2)*100):w,k,n,c,v[4],null,nivel])
 }
 if(o.ras){const cortes=[lo,...o.planta.map(q=>q[0]).filter(d=>d>lo+3&&d<hi-3),hi];cortes.slice(1).forEach((d,i)=>pieza(cortes[i],d,0));continue}
 pieza(lo,min(hi,o.a),0);pieza(max(lo,o.a),min(hi,o.b),o.hondo?-2:2);pieza(max(lo,o.b),hi,0)
}
// Bordillos y jardines que quedaban en el borde de una calzada retirada (mismo criterio de desniveles.py).
const dSeg=(s,x,z)=>{const t=max(0,min(1,((x-s.x)*s.u+(z-s.z)*s.v)/s.l2));return hypot(x-s.x-s.u*t,z-s.z-s.v*t)}
// Lo que además se quita: bordillo que queda bajo una losa o sobre un deprimido y se mete en una calzada
// a ras o en un carril de TransMilenio.
const segs=(v,w)=>v.slice(1).map(([X,Z],i)=>{const [x,z]=v[i];return {x:x/10,z:z/10,u:(X-x)/10,v:(Z-z)/10,l2:((X-x)**2+(Z-z)**2)/100||1e-9,w}})
const huella=(id,m)=>{const [i,j]=id.split('_').map(Number);return s=>abs(s.x-i*256)<200+m&&abs(s.z-j*256+115)<200+m}
const bajoLosa=obras.flatMap(o=>o.est.slice(1).flatMap((q,k)=>max(q.h,o.est[k].h)>.6?segs([[o.est[k].x*10,o.est[k].z*10],[q.x*10,q.z*10]],o.semi(q.d)+3):[]))
const zanjas=rutas.flatMap(([,[r]])=>r[5].slice(1).flatMap((q,k)=>min(q[2],r[5][k][2])<-.07?segs([r[5][k],q].map(p=>[p[0]*10,p[1]*10]),r[0]+.4):[]))
for(const id of new Set([...propias.keys(),...mascaras.keys()])){
 const d=sector(id),de=propias.get(id)??new Map(),alto=[...de.keys()].flatMap(v=>segs(v[3],v[0]/100+1.5))
 const suelo=[...d[0].filter(v=>!de.has(v)),...(ejes[id]??[]).filter(v=>!v[6])].flatMap(v=>segs(v[3],v[0]/100+.36))
 const invade=[...[...d[0].filter(v=>!de.has(v)),...(ejes[id]??[]).filter(v=>!v[6])].flatMap(v=>segs(v[3],v[0]/100-.5)),...carrilesTM.flatMap(p=>segs(p,1.4))].filter(huella(id,60))
 const losas=bajoLosa.filter(huella(id,60)),fosos=zanjas.filter(huella(id,60)),cortes={},vivos=[]
 ;(d[4]??[]).forEach((b,i)=>{for(let j=1;j<b.length;j++){
  const x=(b[j-1][0]+b[j][0])/20,z=(b[j-1][1]+b[j][1])/20
  const puntos=[.1,.3,.5,.7,.9].map(t=>[(b[j-1][0]+(b[j][0]-b[j-1][0])*t)/10,(b[j-1][1]+(b[j][1]-b[j-1][1])*t)/10]),en=(L,p)=>L.some(s=>dSeg(s,...p)<s.w)
  if(alto.some(s=>dSeg(s,x,z)<s.w)&&!suelo.some(s=>dSeg(s,x,z)<s.w)||puntos.some(p=>en(fosos,p)||en(losas,p)&&en(invade,p)))(cortes[i]??=[]).push(j)
  else{const [s]=segs([b[j-1],b[j]],0),l=Math.sqrt(s.l2);if(l>1e-3)vivos.push([s.x,s.z,s.u/l,s.v/l,l])}
 }})
 if(!Object.keys(cortes).length)continue
 const [i,j]=id.split('_').map(Number),coincide=(X,Z,U,V)=>vivos.some(([x,z,u,v,l])=>[[X-x,Z-z],[U-x,V-z]].every(([a,b])=>a*u+b*v>=0&&a*u+b*v<=l&&abs(b*u-a*v-2.68)<=.008))
 const huerfanos=(d[8]??[]).flatMap(([a,b,p,q],k)=>{const X=i*256+a*.01,Z=j*256-115+b*.01;return coincide(X,Z,X+p*.01,Z+q*.01)?[]:[k]})
 bordillos[id]=[cortes,huerfanos]
}
const J=v=>JSON.stringify(v),tabla=o=>'{\n'+Object.keys(o).sort().map(k=>J(k)+':'+J(o[k])).join(',\n')+'\n}'
await writeFile(new URL(`cruces${ZONA[0].toUpperCase()+ZONA.slice(1)}.js`,DIST),`// ${D.titulo??'Carrera 30 sin el intercambio de la 26 (punto 12). Lo escribe source/cruces/30.mjs'}: no editar a mano.
// Mismos formatos de tableros.js y desnivelesDatos.js. Metros del juego; vías y ejes en decímetros. Ejes © OpenStreetMap (ODbL).
export const tableros=[
${tableros.map(J).join(',\n')}
]
export const reemplazos=${Object.keys(reemplazos).length?tabla(reemplazos):'{}'}
// Vigas a la vista y baranda amarilla, como en las fotos; en la 19 es de tubo gris.
export const aspectos=${tabla(Object.fromEntries([...new Map(D.tableros.map(t=>[tituloDe(t),t.cruce]))].map(([k,c])=>[k,D.aspectos?.[k]??(k.endsWith(' · carril')?{baranda:0xd49a25}:{detallado:true,...(c==='Calle 19'?{}:{baranda:0xd49a25})})])))}
// Puentes peatonales, con el formato de pasarelasDatos.js.
export const pasarelas=[
${pasarelas.map(J).join(',\n')}
]
// Carriles de TransMilenio a ras que llegan a la boca de su deprimido: [eje, carriles].
export const calzadasTM=${J(D.calzadasTM??[])}
${cajasTM.length||calzadasTMQuitar.length?`// Obras de estructurasTM.js que esta zona reemplaza, y losas de TransMilenio a ras sobre sus zanjas.\nexport const cajasTM=${J(cajasTM)}\nexport const calzadasTMQuitar=${J(calzadasTMQuitar)}\n`:''}${D.plataformas?.length?`// Estaciones que van sobre un tablero: eje de su losa.\nexport const estacionesElevadas=${J(estacionesElevadas)}\n`:''}${D.salidas_elevadas?.length?`// Por dónde se sale a pie de ellas: [x,z,altura sobre el suelo,medio ancho,2 andén o 3 cebra], de la boca a la calle.\nexport const salidasElevadas=${J(salidasElevadas)}\n`:''}${cauces.length?`// Cuadras con un cauce hondo bajo una losa: ciudad.js sube ahí la lámina de agua, que el pasto de las orillas tapaba.\nexport const cauces=${J(cauces)}\n// Ciclorrutas y senderos que ahí pasan por su propia losa: entre pie y pie no se dibujan a ras.\nexport const sendas=${J(sendas)}\n`:''}${laderas.length?`// Puentes de ladera: a su alrededor el piso base va en pasto desde el borde del andén.\nexport const laderas=${J(laderas)}\n`:''}export const pasos=${J(rutas)}
export const excavaciones=${tabla(excavaciones)}
// 3: la calzada a ras se retira; la reponen los \`ejes\`.
export const niveles=${tabla(niveles)}
export const bordillos=${tabla(bordillos)}
export const ejes=${tabla(ejes)}
`)
console.log({tableros:tableros.length,retiradas:Object.values(niveles).reduce((s,v)=>s+Object.keys(v).length,0),repuestas:Object.values(ejes).flat().length,celdas:propias.size})
