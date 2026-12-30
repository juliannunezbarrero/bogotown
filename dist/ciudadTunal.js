// Conjuntos de Ciudad Tunal: tejados a dos aguas sobre los edificios de cinco pisos y patios con parqueadero y andén.
// El prado, los árboles y la reja con su portería salen de source/parqueTunal/conjuntos.mjs.
// Los muros son de ciudadTunalFachadas.js; aquí sólo va la cubierta, con el color que cada conjunto tiene en la aérea. Conjuntos: © colaboradores de OpenStreetMap (ODbL). Plantas: Catastro.
import {bahias,andenes,pasillos,salones} from './ciudadTunalDatos.js'
import {cupo} from './cupos.js'
import {conjuntoDe} from './sedes.js'
import {hastialTunal} from './ciudadTunalFachadas.js'
const {hypot,min,max,round,abs,floor,ceil,cos,sin,atan2,PI}=Math
// Entrepiso de vivienda en edificios.js (perfil 1 de alturas).
const ENTREPISO=3.14
const TONOS={verde:['#7c9360','#6f8656'],pino:['#3f6f5c','#386353'],rojo:['#a34a3b','#944235'],gris:['#64655f','#595a55']}
const conjuntos={
 verde:{'-12_56':[2214217234,2214217235,2214217236,2214217237,2214217238,2214217231,2214217232,2214217233],'-13_56':[2213770783,2213770784,2213770785,2213770786,2213770787,2213770788,2213770759,2213770760,2213770761,2213770762,2213770763,2213770764,2213770765,2213770766,2213770767,2213770768,2213770769],'-10_54':[2214970882],'-9_54':[2215355971,2215355972,2215355973,2215355974],'-9_55':[2215360015,2215360016,2215360017],'-12_57':[2214221312,2214221313,2214221314],'-13_57':[2213774859,2213774860,2213774861,2213774862,2213774863,2213774864,2213774865,2213774866,2213774867,2213774868,2213774869,2213774870,2213774871,2213774872]},
 pino:{'-11_56':[2214594048,2214594049],'-12_56':[2214217224,2214217225,2214217226,2214217227,2214217228,2214217229,2214217230]},
 rojo:{'-8_55':[2215749206,2215749207,2215749208,2215749209],'-10_53':[2214966901,2214966902,2214966903,2214966904]},
 gris:{'-13_56':[2213770789,2213770790,2213770752,2213770753,2213770754,2213770755,2213770756,2213770757,2213770776,2213770777,2213770778,2213770779,2213770780,2213770781,2213770782],'-12_56':[2214217216,2214217217,2214217218,2214217219,2214217220,2214217221,2214217222,2214217223,2214217239,2214217240],'-13_55':[2213766657,2213766658,2213766659,2213766656],'-12_55':[2214213141,2214213142,2214213143,2214213137,2214213138,2214213139,2214213140,2214213120,2214213121,2214213122,2214213123,2214213124,2214213125,2214213133,2214213134,2214213135,2214213136],'-10_53':[2214966911],'-9_54':[2215355979,2215355980,2215355981,2215355982,2215355983,2215355984,2215355985,2215355986,2215355987,2215355975,2215355976,2215355977,2215355978],'-10_54':[2214970884,2214970885,2214970886,2214970887],'-11_54':[2214585862,2214585856,2214585857,2214585858,2214585859,2214585860,2214585861],'-11_55':[2214589952,2214589953,2214589954,2214589955,2214589956,2214589957,2214589958,2214589959,2214589961,2214589962,2214589963,2214589964,2214589965,2214589966,2214589967,2214589968,2214589969,2214589970,2214589971,2214589972,2214589973],'-10_55':[2214974988],'-11_53':[2214581774],'-12_54':[2214209024,2214209025,2214209026,2214209027],'-8_55':[2215749210,2215749211,2215749212,2215749213,2215749214,2215749215,2215749216,2215749217,2215749218,2215749220,2215749221],'-9_55':[2215360012,2215360013,2215360014,2215360019,2215360020,2215360010,2215360011]},
}
const celdaPatio=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const deCelda=new Map()
for(const [tono,celdas] of Object.entries(conjuntos))for(const [id,predios] of Object.entries(celdas)){
 if(!deCelda.has(id))deCelda.set(id,new Map())
 for(const p of predios)deCelda.get(id).set(p,tono)
}
export const celdasCiudadTunal=[...new Set([...deCelda.keys(),...bahias.map(q=>celdaPatio(q)),...andenes.map(q=>celdaPatio(q))])]
// Tejados de una planta: la huella se corta en franjas a lo ancho del bloque, las franjas seguidas se encadenan y cada cadena
// lleva un solo tejado, con los dos aleros rectos por tramos y una cumbrera continua. Los balcones y las entradas de la
// planta quedan bajo el alero. Las alas que doblan se leen en una segunda pasada, girada.
// Devuelve cadenas [{p:[[alero,cumbrera,alero],…],h}] en puntos del juego.
export function tramos(ring){
 const n=ring.length,lados=ring.map(([a,b],i)=>{const [d,e]=ring[(i+1)%n],L=hypot(d-a,e-b)||1;return [(d-a)/L,(e-b)/L,L]})
 let mejor=0,c=1,s=0
 // Rumbo del bloque: el que suma más metros de fachada paralelos a él.
 for(const [x,z,L] of lados){if(L<2)continue;let t=0,p=0,q=0;for(const [f,g,l] of lados){const k=f*x+g*z;if(abs(k)>.985){t+=l;p+=f*l*(k>0?1:-1);q+=g*l*(k>0?1:-1)}}if(t>mejor){mejor=t;const h=hypot(p,q);c=p/h;s=q/h}}
 const r=[],cubre=[]
 for(const [cu,su,segunda] of [[c,s,0],[-s,c,1]]){
  const q=ring.map(([x,z])=>[x*cu+z*su,z*cu-x*su]),us=[];for(const u of q.map(p=>p[0]).sort((a,b)=>a-b))if(!us.length||u-us.at(-1)>.35)us.push(u)
  const corte=u=>{const v=[];for(let i=0;i<n;i++){const [a,b]=q[i],[d,e]=q[(i+1)%n];if((a>u)!==(d>u))v.push(b+(e-b)*(u-a)/(d-a))}return v.sort((a,b)=>a-b)}
  let vivas=[];const cadenas=[]
  for(let i=1;i<us.length;i++){
   const a=us[i-1],b=us[i],V=corte((a+b)/2),nuevas=[],trozos=[]
   for(let k=0;k+1<V.length;k+=2){const w=V[k+1]-V[k];if(w<3.4||w>34)continue;if(w>17){const m=(V[k]+V[k+1])/2;trozos.push([V[k],m],[m,V[k+1]])}else trozos.push([V[k],V[k+1]])}
   for(const [v0,v1] of trozos){
    // Sigue la cadena que más se le parece.
    let cual=null,nota=4.2;for(const l of vivas){const [, ,p0,p1]=l.at(-1),d=abs((p0+p1-v0-v1)/2);if(d<nota&&min(p1,v1)-max(p0,v0)>.45*min(p1-p0,v1-v0)){nota=d;cual=l}}
    if(cual&&!nuevas.includes(cual)){cual.push([a,b,v0,v1]);nuevas.push(cual)}else{const l=[[a,b,v0,v1]];cadenas.push(l);nuevas.push(l)}
   }
   vivas=nuevas
  }
  for(const l of cadenas){
   const u0=l[0][0],u1=l.at(-1)[1],D=u1-u0,W=l.reduce((t,[a,b,p,q])=>t+(q-p)*(b-a),0)/D
   if(D<2.6)continue
   if(!segunda&&D<W*.62){continue}
   const M=([u,v])=>[u*cu-v*su,u*su+v*cu]
   if(segunda){let libre=0;for(const [a,b,p,q] of l){const m=M([(a+b)/2,(p+q)/2]);if(!cubre.some(([K,U,V0,V1])=>{const x=m[0]*K[0]+m[1]*K[1],z=m[1]*K[0]-m[0]*K[1];return x>U[0]-.5&&x<U[1]+.5&&z>V0-.5&&z<V1+.5}))libre+=b-a}if(libre<D*.6)continue}
   else for(const [a,b,p,q] of l)cubre.push([[cu,su],[a,b],p,q])
   // Alero: envolvente de los salientes cercanos, enderezada, siempre por fuera del muro.
   const lado=(k,g)=>{
    const p=l.flatMap(t=>[[t[0]+.01,t[k]],[t[1]-.01,t[k]]]),e=p.map(([u,v])=>[u,p.reduce((m,[a,b])=>abs(a-u)<4&&abs(b-v)<1.7?(g>0?max(m,b):min(m,b)):m,v)])
    const recta=(i,j)=>{const [a,b]=e[i],[d,f]=e[j];let x=0,y=-1;for(let t=i+1;t<j;t++){const z=abs(e[t][1]-b-(f-b)*(e[t][0]-a)/((d-a)||1));if(z>x){x=z;y=t}}return x>.9?[...recta(i,y).slice(0,-1),...recta(y,j)]:[e[i],e[j]]}
    const o=recta(0,e.length-1),en=u=>{let i=1;while(i<o.length-1&&o[i][0]<u)i++;const [a,b]=o[i-1],[d,f]=o[i];return b+(f-b)*(u-a)/((d-a)||1)}
    const falta=max(0,...p.map(([u,v])=>g*(v-en(u))));return {o,en:u=>en(u)+g*(min(.7,falta)+.4)}
   },A=lado(2,-1),B=lado(3,1)
   const U=[u0-.35,...[...A.o,...B.o].map(t=>t[0]).filter(u=>u>u0+.8&&u<u1-.8).sort((a,b)=>a-b),u1+.35].filter((u,i,t)=>!i||u-t[i-1]>.7||i===t.length-1)
   r.push({h:min(3,W*.25),p:U.map(u=>{const t=min(u1,max(u0,u)),a=A.en(t),b=B.en(t);return [M([u,a]),M([u,(a+b)/2]),M([u,b])]})})
  }
 }
 return r
}
// ---------- Patios ----------
const enCelda=l=>{const m=new Map();for(const e of l){const k=celdaPatio(e);(m.get(k)??m.set(k,[]).get(k)).push(e)}return m}
const misBahias=enCelda(bahias),misAndenes=enCelda(andenes),misPasillos=enCelda(pasillos.flatMap(l=>l.slice(1).flatMap((b,i)=>{const a=l[i],L=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,ceil(L/6));return L<.2?[]:Array.from({length:n},(_,k)=>{const f=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],m=f((k+.5)/n);return [...m,L/n+(k===n-1||!k?.5:.02),atan2(b[1]-a[1],b[0]-a[0])]})})))
const PISO=.196
// De media distancia para allá, las bahías seguidas se pintan juntas, de a cuatro: [x,z,largo de la hilera,rumbo].
const hileras=new Map([...misBahias].map(([k,l])=>{
 const libres=new Set(l),r=[]
 for(const q of l){if(!libres.delete(q))continue;const [x,z,a]=q,u=-sin(a),v=cos(a),e=[0,0]
  for(const s of [1,-1])while(e[0]+e[1]<3){const d=(e[s>0?0:1]+1)*2.52*s,o=[...libres].find(p=>abs(sin((p[2]-a)/2))<.02&&hypot(p[0]-x-u*d,p[1]-z-v*d)<.35);if(!o)break;libres.delete(o);e[s>0?0:1]++}
  const m=(e[0]-e[1])*1.26;r.push([x+u*m,z+v*m,(e[0]+e[1])*2.52+2.56,a])}
 return [k,r]
}))
export const parqueaderos=[{id:'ciudad.tunal',suelo:PISO,cupos:bahias.map(([x,z,a],i)=>cupo(x,z,a,{ocupado:(i*37+round(abs(x+z)))%29<18}))}]
function paño(b,m,[x,z,L,a],w,y,c,e=.25){
 const u=cos(a),v=sin(a),q=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([s,t])=>[x+u*s*L/2-v*t*w/2,z+v*s*L/2+u*t*w/2]);b.face(m,q.map(([X,Z])=>[X,y,Z]),c,q.flatMap(([X,Z])=>[(X%64)*e,(Z%64)*e]))
}
function* patios(b,t,n){
 let i=0
 for(const p of misPasillos.get(t.id)??[]){paño(b,'road',p,6.2,PISO,'#a4a7a9');if(++i%60===0)yield}
 if(n<2)for(const [x,z,L,a] of hileras.get(t.id)??[]){paño(b,'road',[x,z,5.1,a-PI/2],L,PISO-.004,'#9a9da0');if(++i%60===0)yield}
 else for(const [x,z,a] of misBahias.get(t.id)??[]){paño(b,'road',[x,z,5.1,a-PI/2],2.56,PISO-.004,'#9a9da0');{const u=cos(a),v=sin(a);paño(b,'solid',[x+u*1.25,z+v*1.25,4.7,a-PI/2],.09,PISO+.012,'#d9dad4')}if(++i%60===0)yield}
 yield
 if(n)for(const e of misAndenes.get(t.id)??[]){paño(b,'paving',e,1.5,.205,'#c6c3b8',.3);if(++i%60===0)yield}
 yield
}
export function* dibujar(b,t,n,d,altura,T){
 yield* patios(b,t,n)
 const lista=deCelda.get(t.id);if(!lista)return
 let i=0
 const casas=conjuntoDe(t.id)?.find(g=>g.mod.pisoBarrio)?.mod
 for(const [id,pisos,,ring] of d[1]){
  const tono=lista.get(id);if(!tono)continue
  let bajo=1/0,alto=-1/0;for(const p of ring){const h=altura(...p);bajo=min(bajo,h);alto=max(alto,h)}
  // Unos bloques los arma edificios.js y otros la receta del barrio (casasPopulares.js), con pisos más bajos.
  let Y=(bajo+alto)/2+.16+ENTREPISO*max(1,round(pisos))+.29
  if(casas?.sustituye?.(id,t.id)){let L=0;for(let j=0;j<ring.length;j++){const p=ring[j],q=ring[(j+1)%ring.length],l=hypot(q[0]-p[0],q[1]-p[1]);if(l>L){L=l;Y=(altura(...p)+altura(...q))/2+.16+2.72+2.5*(max(1,round(pisos))-1)+.38}}}
  const P=([x,z],y)=>[x,Y+y-altura(x,z),z]
  const [c,oscuro]=TONOS[tono],cara=(l,col)=>{const [e,f,g]=l,ny=(f[2]-e[2])*(g[0]-e[0])-(f[0]-e[0])*(g[2]-e[2]);b.face('solid',ny<0?[...l].reverse():l,col)},vuelta=(l,col)=>{b.face('solid',l,col);b.face('solid',[...l].reverse(),col)}
  // Salón comunal: techo de cuatro aguas en punta, con alero.
  if(salones.includes(id)){
   const m=[0,1].map(a=>(min(...ring.map(p=>p[a]))+max(...ring.map(p=>p[a])))/2);let u=1,v=0,L=0
   for(let j=0;j<ring.length;j++){const p=ring[j],q=ring[(j+1)%ring.length],l=hypot(q[0]-p[0],q[1]-p[1]);if(l>L){L=l;u=(q[0]-p[0])/l;v=(q[1]-p[1])/l}}
   const E=ring.map(([x,z])=>[(x-m[0])*u+(z-m[1])*v,(z-m[1])*u-(x-m[0])*v]),a0=min(...E.map(e=>e[0]))-.45,a1=max(...E.map(e=>e[0]))+.45,c0=min(...E.map(e=>e[1]))-.45,c1=max(...E.map(e=>e[1]))+.45
   const M=(a,c)=>[m[0]+a*u-c*v,m[1]+a*v+c*u],q=[M(a0,c0),M(a1,c0),M(a1,c1),M(a0,c1)],k=M((a0+a1)/2,(c0+c1)/2)
   for(let j=0;j<4;j++){const A=q[j],D=q[(j+1)%4];cara([P(A,-.1),P(D,-.1),P(k,2.5)],j%2?c:oscuro);if(n)vuelta([P(A,-.32),P(D,-.32),P(D,-.1),P(A,-.1)],'#8a8780')}
   yield;continue
  }
  // La placa va del color del tejado: en la limahoya de los bloques dobles no asoma el concreto.
  if(n)for(const q of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[]))cara(q.map(j=>P(ring[j],.03)),oscuro)
  yield
  for(const {p,h} of tramos(ring)){
   for(let k=1;k<p.length;k++){
    if(k%12===0)yield
    const [A,E,D]=p[k-1],[B,F,C]=p[k];cara([P(A,-.12),P(B,-.12),P(F,h),P(E,h)],c);cara([P(D,-.12),P(C,-.12),P(F,h),P(E,h)],oscuro)
    if(!n)continue
    // Canal y cielo del alero, para que desde abajo no se vea la placa.
    for(const [X,Z,M] of [[A,B,[E,F]],[D,C,[E,F]]]){const w=[P(X,-.34),P(Z,-.34),P(Z,-.1),P(X,-.1)],fuera=(Z[1]-X[1])*(X[0]-M[0][0])-(Z[0]-X[0])*(X[1]-M[0][1]);b.face('solid',fuera<0?w:w.reverse(),'#8a8780');const d=.3,f=(a,b)=>[a[0]+(b[0]-a[0])*d,a[1]+(b[1]-a[1])*d],l=[P(X,-.3),P(Z,-.3),P(f(Z,M[1]),-.3),P(f(X,M[0]),-.3)],[e,g,o]=l,ny=(g[2]-e[2])*(o[0]-e[0])-(g[0]-e[0])*(o[2]-e[2]);b.face('solid',ny>0?[...l].reverse():l,'#b9b4a8')}
   }
   // Hastiales en las dos puntas, del color del muro.
   for(const [A,E,D] of [p[0],p.at(-1)])vuelta([P(A,-.3),P(D,-.3),P(E,h-.04)],hastialTunal(id))
   if(++i%2===0)yield
  }
  yield
 }
}
