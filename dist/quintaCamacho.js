// Quinta Camacho, entre las calles 67 y 72: casas inglesas de ladrillo con tejados empinados, sus
// antejardines y sus andenes. Nueve familias de casa y una ficha por predio (source/quintaCamacho/fichas.py),
// no un modelo por casa. Muros, tejas, puertas y ventanas salen de las láminas que ya usan las casas por
// barrio: ningún material ni textura nuevos.
import {fichas} from './quintaCamachoDatos.js'
import {piezas} from './casasPiezas.js'
import {pieles} from './casasPieles.js'
import {prepararFamilias,materialesFamilia} from './casasPopulares.js'
const {min,max,abs,floor,round,ceil,hypot}=Math
export const celdasQuinta=Object.keys(fichas)
const PISO1=2.95,PISO=2.75,BASE=.3,JARDIN=.3
export const alero=p=>BASE+PISO1+(max(1,p)-1)*PISO
let listo=false,pedido
export function prepararCelda(){
 return pedido??=prepararFamilias(['','-antiguas','-media']).then(()=>{listo=true}).catch(e=>{pedido=null;console.warn(e)})
}
// Sin las láminas, el predio se queda con el generador común.
export const sustituye=(id,celda)=>listo&&!!fichas[celda]?.[id]
function azar(s){s=Math.imul(s|0,0x9e3779b1)>>>0;return()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const toma=(v,l)=>l[min(l.length-1,floor(v*l.length))]

// --- Reparto del frente ---
// Todo el azar se gasta aquí: la casa es la misma de cerca y de lejos, y la reja que se ve es la que choca.
const ancho=(ring,i)=>{const [a,c]=ring[i],[e,g]=ring[(i+1)%ring.length];return hypot(e-a,g-c)}
export function disponer(id,[clave,,frentes],ring){
 const r=azar(id),m=Array.from({length:16},r),fam=clave[0],jardin=clave[1],q={m,fam,jardin,modulos:[],D:0,L:0}
 if(!frentes.length)return q
 const [i,D,...loc]=frentes[0],L=ancho(ring,i);q.D=D/10;q.L=L
 q.locales=[];for(let k=0;k<loc.length;k+=2)q.locales.push([loc[k]/10,loc[k+1]/10])
 q.libre=(a,e)=>!q.locales.some(([c,d])=>c<e-.1&&d>a+.1)
 const c=fam==='A'?1:L>13?round(L/8.6):1,W=L/c
 for(let k=0;k<c;k++){
  const giro=m[0]<.5!==k%2>0,x=t=>giro?(k+1)*W-t:k*W+t,g=W>=7.4||W>=5.8&&m[1]<.55?2.55:0
  const de=g?g+.55:.12,a=x(de),e=x(W-.12),cuerpo=[min(a,e),max(a,e)],w=cuerpo[1]-cuerpo[0]
  const s=x(de+.95),v=x(de+1.7+(W-.12-de-1.7)/2),anchoV=min(2.5,W-.12-de-2.1)
  q.modulos.push({giro,cuerpo,w,garaje:g&&q.libre(x(.2+g/2)-g/2,x(.2+g/2)+g/2)?x(.25+g/2):null,lado:x(.25+1.3),puerta:w>1.5&&q.libre(s-.65,s+.65)?s:null,ventana:anchoV>.7&&q.libre(v-anchoV/2,v+anchoV/2)?[v,anchoV]:null})
 }
 return q
}
// Tramos cerrados del borde del antejardín: lo que no es portón ni puerta.
function cierre(q){
 const h=[];for(const k of q.modulos){if(k.garaje!=null)h.push([k.garaje-1.45,k.garaje+1.45,'g']);if(k.puerta!=null)h.push([k.puerta-.6,k.puerta+.6,'p'])}
 for(const [a,e] of q.locales)h.push([a,e,'l'])
 h.sort((a,b)=>a[0]-b[0]);const o=[];let t=0
 for(const [a,e] of h){if(a-t>.5)o.push([t,a]);t=max(t,e)}
 if(q.L-t>.5)o.push([t,q.L])
 return {tramos:o,huecos:h}
}
const conCierre=q=>q.D>=1.3&&q.locales.length===0&&(q.jardin==='r'||q.jardin==='m')
export function murosInstitucionales(id,rect,anillos){
 // espacio.js no pasa los anillos: se guardan al abrir la celda (arboladoOnce).
 for(const [k,f] of Object.entries(fichas[id]??{})){
  const ring=(anillos??guardados.get(id))?.get(+k);if(!ring||!f[2].length)continue
  const q=disponer(+k,f,ring);if(!conCierre(q))continue
  const i=f[2][0][0],[x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],u=(X-x)/q.L,v=(Z-z)/q.L,o=q.D-.15
  // El portón y la puerta se dibujan cerrados: la línea choca completa.
  rect(x+u*q.L/2+v*o,z+v*q.L/2-u*o,q.L,.24,Math.atan2(v,u))
 }
}
const guardados=new Map()
export function arboladoOnce(id,d){
 const f=fichas[id];if(!f)return
 const anillos=new Map(),zonas=[]
 for(const p of d[1])if(f[p[0]]){
  anillos.set(p[0],p[3])
  for(const [i,D] of f[p[0]][2])if(D>=9){const [x,z]=p[3][i],[X,Z]=p[3][(i+1)%p[3].length],L=hypot(X-x,Z-z);zonas.push([x,z,(X-x)/L,(Z-z)/L,L,D/10])}
 }
 guardados.set(id,anillos)
 const dentro=(x,z,g=0)=>zonas.some(([a,c,u,v,L,D])=>{const s=(x-a)*u+(z-c)*v,o=(x-a)*v-(z-c)*u;return s>-g&&s<L+g&&o>-.4&&o<D+g})
 // Las jardineras genéricas del retiro se quitan donde ahora hay antejardín.
 const [i,j]=id.split('_').map(Number)
 if(d[8])d[8]=d[8].filter(([a,c,dx,dz])=>{const x=i*256+a*.01,z=j*256-115+c*.01;return ![.15,.5,.85].some(t=>dentro(x+dx*.01*t,z+dz*.01*t,.35))})
}

// --- Andenes ---
// Ladrillo en la 10, la 8 y el costado occidental de la 7A; el resto conserva la losa común.
export function andenLadrillo(x,z){
 if(z<2588||z>2775)return false
 if(x>428&&x<485)return z<2715
 if(x>664&&x<712)return Math.sin(floor((z-2588)/13)*7.3)>-.35
 return x>738&&x<753&&z<2765
}
export function pisoBarrio(id){
 if(id!=='2_11'&&id!=='3_11'||!listo)return null
 return {conAnden:true,jardin:false,calzada:()=>null,sardinel(){},
  anden(b,t,x,z,u,v,s,e){const l=andenLadrillo(x+u*(s+e)/2,z+v*(s+e)/2),k=l?1.9:2.9;b.face(l?'pavers':'paving',t,l?0xcf9f8c:0xcadbed,t.flatMap(p=>[p[0]/k,p[2]/k]))}}
}

// --- Vestidos ---
const LADRILLOS=[['an_ingles','#ffffff'],['an_ingles','#f4ddd0'],['an_ingles','#e2cdc6'],['me_ladrillo','#f6e3da'],['quemado','#f0e2da'],['tolete','#ecd3c8']]
const TEJAS=[['an_tejuela','#f6e4da'],['an_tejuela','#dcc8be'],['teja','#ecd6ca'],['an_tejuela','#fff0e6'],['teja','#cdb6aa']]
const BLANCO='#e9e6dd',CREMA='#e2d9c3'
function vestir(q){
 const {m,fam}=q,claro=fam==='C'||fam==='L'&&m[2]<.62
 q.muro=claro?['panete',toma(m[3],[BLANCO,'#efece4','#dfd8c8','#d8cdb4','#e6e2d8'])]:fam==='L'?toma(m[3],[['me_ladrillo','#f2dfd6'],['laja','#eee6da'],['an_gres','#ffffff']]):fam==='A'&&m[3]<.22?['panete','#e4e0d6']:toma(m[3],LADRILLOS)
 q.teja=toma(m[4],TEJAS);q.blanco=fam==='F'?CREMA:BLANCO
 q.plana=fam==='L'||fam==='A';q.pend='HTM'.includes(fam)?.92+m[5]*.2:.5+m[5]*.12;q.tope='HTM'.includes(fam)?3.5:2.1
 q.puerta=toma(m[6],['ban_pi1','ban_pi0','ban_pi1','an_pr1','me_p0']);q.porton=toma(m[7],['me_g0','me_g0','an_gi0','me_g2','me_g4'])
 if(fam==='L'){q.puerta=toma(m[6],['me_p2','an_ps0','me_p3']);q.porton=toma(m[7],['me_g2','me_g3','me_g4','me_g6'])}
 return q
}

// --- Dibujo de una casa ---
const L4=[0,0,0,1,1,1,1,0]
function cortar(p,f){
 const A=[],B=[]
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length],u=f(a),v=f(b)
  if(u>=-1e-6)A.push(a);if(u<=1e-6)B.push(a)
  if(u>1e-6&&v<-1e-6||u<-1e-6&&v>1e-6){const t=u/(u-v),c=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];A.push(c);B.push(c)}
 }
 return [A,B].filter(q=>q.length>2&&abs(q.reduce((s,a,i)=>{const b=q[(i+1)%q.length];return s+a[0]*b[1]-b[0]*a[1]},0))>.004)
}
// De lejos sobran los quiebres del lote: se quitan los vértices que menos área mueven, sin tocar el frente.
const sencillos=new Map()
function sencillo(id,ring,[clave,tapado,frentes],pisos){
 if(sencillos.has(id))return sencillos.get(id)
 const N=ring.length,i0=frentes[0]?.[0]??0,fijos=new Set([i0,(i0+1)%N]);let k=ring.map((_,i)=>i)
 const mueve=j=>{const [a,b,c]=[k[(j+k.length-1)%k.length],k[j],k[(j+1)%k.length]].map(i=>ring[i]);return abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))/2}
 while(k.length>4){let m=-1,v=1e9;for(let j=0;j<k.length;j++)if(!fijos.has(k[j])){const a=mueve(j);if(a<v){v=a;m=j}}if(m<0||v>(k.length>6?95:30))break;k.splice(m,1)}
 const M=k.length,t=k.map((a,j)=>{let i=a,m=9;const e=k[(j+1)%M];do{if(ancho(ring,i)>.8)m=min(m,+tapado[i]>=pisos?9:0);i=(i+1)%N}while(i!==e);return m}).join('')
 const f=frentes.map(([i,...x])=>[k.findIndex((a,j)=>a===i&&k[(j+1)%M]===(i+1)%N),...x]).filter(x=>x[0]>=0)
 const o=[k.map(i=>ring[i]),[clave,t,f]];sencillos.set(id,o);return o
}
export function casa(b,n,[id,pisos0,,ring],ficha,altura,T){
 if(n<2)[ring,ficha]=sencillo(id,ring,ficha,max(1,round(pisos0)))
 const q=vestir(disponer(id,ficha,ring)),{m,fam}=q,[,tapado,frentes]=ficha,N=ring.length,pisos=max(1,round(pisos0))
 const colores=new Map(),col=c=>typeof c==='string'?colores.get(c)??colores.set(c,new T.Color(c)).get(c):c
 let hondo=1e9;for(const [x,z] of ring)hondo=min(hondo,altura(x,z))
 const i0=frentes[0]?.[0]??ring.reduce((k,_,i)=>ancho(ring,i)>ancho(ring,k)?i:k,0),[fx,fz]=ring[i0],[gx,gz]=ring[(i0+1)%N],L0=ancho(ring,i0),fu=(gx-fx)/L0,fv=(gz-fz)/L0
 const piso=frentes.length?(altura(fx,fz)+altura(gx,gz))/2:hondo,E=alero(pisos),bajo=hondo-piso-.35
 // Cara convexa en cota absoluta (y sobre el piso de la casa). `alza` obliga a mirar arriba (1) o abajo (-1).
 function cara(mat,p,c,uv,alza=0){
  let k=p.map((_,i)=>i).filter(i=>{const A=p[i],B=p[(i+1)%p.length];return hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2])>2e-3});if(k.length<3)return
  if(alza){let s=0;for(let i=0;i<k.length;i++){const A=p[k[i]],B=p[k[(i+1)%k.length]];s+=A[2]*B[0]-A[0]*B[2]}if(s*alza<0)k.reverse()}
  const tri=(A,B,C)=>{const a=B[0]-A[0],e=B[1]-A[1],g=B[2]-A[2],h=C[0]-A[0],i=C[1]-A[1],j=C[2]-A[2];return hypot(e*j-g*i,g*h-a*j,a*i-e*h)}
  for(let i=1;i<k.length-1;){
   const cuatro=i+2<k.length&&tri(p[k[0]],p[k[i]],p[k[i+1]])>1e-3,f=cuatro?[k[0],k[i],k[i+1],k[i+2]]:[k[0],k[i],k[i+1]];i+=cuatro?2:1
   if(tri(p[f[0]],p[f[1]],p[f[2]])<1e-4)continue
   b.face(mat,f.map(j=>[p[j][0],piso+p[j][1]-altura(p[j][0],p[j][2]),p[j][2]]),col(c),uv?f.flatMap(j=>[uv[2*j],uv[2*j+1]]):f.flatMap((_,j)=>[L4[2*j],L4[2*j+1]]))
  }
 }
 const piel=([nombre,c],p,uv,alza)=>{if(!n&&nombre==='me_ladrillo')nombre='an_ingles';const [k,E,f='']=pieles[nombre];cara('pielPopular'+f,p,c,uv.map((v,i)=>i%2?v/E:k*128+64+v/E),alza)}
 // --- Techo: ondas de dos aguas paralelas a la calle; con cuatro aguas, los faldones de los lados.
 const S=p=>(p[0]-fx)*fu+(p[1]-fz)*fv,F=p=>-((p[0]-fx)*fv-(p[1]-fz)*fu)
 let t0=1e9,t1=-1e9,s0=1e9,s1=-1e9;for(const p of ring){t0=min(t0,F(p));t1=max(t1,F(p));s0=min(s0,S(p));s1=max(s1,S(p))}
 const ondas=n?max(1,round((t1-t0)/(n<2?18:8.2))):1,P=(t1-t0)/ondas,sube=min(q.tope,P/2*q.pend),pend=sube/(P/2)
 const hip=n===2&&(fam==='Q'&&ondas===1&&N<9||fam==='C'&&m[8]<.35&&ondas===1&&N<9)
 const agua=p=>{const t=F(p)-t0,w=min(ondas-1,floor(t/P+1e-7)),h=pend*(P/2-abs(t-w*P-P/2));return hip?min(h,pend*(S(p)-s0),pend*(s1-S(p))):h}
 const techo=q.plana?()=>0:p=>max(0,agua(p)),pliegues=[]
 if(!q.plana){
  for(let w=0;w<ondas;w++){pliegues.push(p=>F(p)-t0-(w+.5)*P);if(w)pliegues.push(p=>F(p)-t0-w*P)}
  if(hip&&n)for(const l of [p=>S(p)-s0,p=>s1-S(p)]){pliegues.push(p=>l(p)-(F(p)-t0));pliegues.push(p=>l(p)-(t1-F(p)))}
  if(hip&&n&&s1-s0<P)pliegues.push(p=>S(p)-(s0+s1)/2)
 }
 const punta=q.plana?.42:0
 const partir=q=>T.ShapeUtils.triangulateShape(q.map(a=>new T.Vector2(...a)),[]).map(t=>t.map(i=>q[i]))
 // Primero se corta la huella entera por cumbreras y limahoyas y después se arma: salen la mitad de triángulos
 // que cortando triángulo por triángulo. Las cuatro aguas sí van por triángulos.
 const franjas=[];if(!q.plana&&!hip)for(let w=0;w<ondas*2;w++){
  const a=t0+w*P/2,e=a+P/2;let g=ring;for(const f of [p=>F(p)-a,p=>e-F(p)]){const o=[];for(let i=0;i<g.length;i++){const x=g[i],y=g[(i+1)%g.length],u=f(x),v=f(y);if(u>=0)o.push(x);if(u>0&&v<0||u<0&&v>0)o.push([x[0]+(y[0]-x[0])*u/(u-v),x[1]+(y[1]-x[1])*u/(u-v)])}g=o}
  if(g.length>2)franjas.push(...partir(g))
 }
 for(const t of q.plana||hip?partir(ring):franjas){
  let piezasT=[t];if(hip)for(const f of pliegues)piezasT=piezasT.flatMap(p=>cortar(p,f))
  for(const p of piezasT){
   if(q.plana){piel(['plancha','#d9d5cc'],p.map(a=>[a[0],E+.05,a[1]]),p.flatMap(a=>[S(a),F(a)]),1);continue}
   // La hilada de tejas corre horizontal: en los faldones laterales se cambian los ejes.
   const c=[p.reduce((s,a)=>s+a[0],0)/p.length,p.reduce((s,a)=>s+a[1],0)/p.length],lado=hip&&min(S(c)-s0,s1-S(c))<min(F(c)-t0,t1-F(c)),k=hypot(1,pend)
   piel(q.teja,p.map(a=>[a[0],E+techo(a),a[1]]),p.flatMap(a=>lado?[F(a),S(a)*k*(S(c)<(s0+s1)/2?1:-1)]:[S(a),F(a)*k*((((F(c)-t0)/P)%1+1)%1<.5?1:-1)]),1)
  }
 }
 // --- Muros ---
 for(let i=0;i<N;i++){
  const L=ancho(ring,i);if(L<.05)continue
  const a=ring[i],e=ring[(i+1)%N],u=(e[0]-a[0])/L,v=(e[1]-a[1])/L,k=+tapado[i]
  if(k&&(n<2||k>pisos+1))continue
  const pie=k?alero(min(k,pisos))-.7:bajo,en=s=>[a[0]+u*s,a[1]+v*s],cortes=[0,L]
  for(const f of pliegues){const x=f(a),y=f(e);if(x*y<0){const s=L*x/(x-y);if(s>.03&&s<L-.03)cortes.push(s)}}
  cortes.sort((x,y)=>x-y)
  const arriba=cortes.map(s=>[s,E+techo(en(s))+punta]),pts=[[0,pie],...arriba,[L,pie]]
  // El polígono del hastial es convexo por tramos: una columna por corte.
  if(cortes.length===2||n<2&&cortes.length===3)piel(q.muro,pts.map(([s,y])=>[a[0]+u*s,y,a[1]+v*s]),pts.flatMap(([s,y])=>[-s,y]))
  else{
   if(E-pie>.02)piel(q.muro,[[0,pie],[0,E],[L,E],[L,pie]].map(([s,y])=>[a[0]+u*s,y,a[1]+v*s]),[0,pie,0,E,-L,E,-L,pie])
   for(let j=1;j<arriba.length;j++){const p=[[arriba[j-1][0],E],arriba[j-1],arriba[j],[arriba[j][0],E]];piel(q.muro,p.map(([s,y])=>[a[0]+u*s,y,a[1]+v*s]),p.flatMap(([s,y])=>[-s,y]))}
  }
 }
 // Costados y espaldas con aire: unas pocas ventanas, no un muro ciego.
 if(n===2)for(let i=0;i<N;i++){
  const L=ancho(ring,i);if(L<4||tapado[i]!=='0'||frentes.some(f=>f[0]===i))continue
  const [x,z]=ring[i],u=(ring[(i+1)%N][0]-x)/L,v=(ring[(i+1)%N][1]-z)/L,c=max(1,floor(L/5.5)),[A,G,B,K,,,f='']=piezas[q.plana?'me_s0':'an_vi0']
  for(let k=0;k<pisos;k++)for(let j=0;j<c;j++){
   const s=(j+.5)*L/c,y=alero(k+1)-2.05,en=(s,y)=>[x+u*s+v*.03,y,z+v*s-u*.03]
   cara('carpinteria'+f,[en(s-.62,y),en(s-.62,y+1.3),en(s+.62,y+1.3),en(s+.62,y)],'#ffffff',[B,1-G,B,1-K,A,1-K,A,1-G])
  }
 }
 if(!frentes.length)return q
 // --- Frentes ---
 const lejos=n===2?.03:n===1?.06:.16
 for(let f=0;f<frentes.length;f++){
  const [i,D10]=frentes[f],[x,z]=ring[i],L=ancho(ring,i),u=(ring[(i+1)%N][0]-x)/L,v=(ring[(i+1)%N][1]-z)/L,D=D10/10
  const en=(s,y,o=0)=>[x+u*s+v*o,y,z+v*s-u*o]
  const pared=(m,a,e,l,h,o=0)=>piel(m,[en(a,l,o),en(a,h,o),en(e,h,o),en(e,l,o)],[-a,l,-a,h,-e,h,-e,l])
  const liso=(c,a,e,l,h,o)=>cara('solid',[en(a,l,o),en(a,h,o),en(e,h,o),en(e,l,o)],c)
  const canto=(m,s,l,h,o0,o1)=>piel(m,[en(s,l,o0),en(s,h,o0),en(s,h,o1),en(s,l,o1)],[o0,l,o0,h,o1,h,o1,l])
  const poner=(nombre,s,y,o,w,h,c='#ffffff')=>{if(!n&&nombre.startsWith('me_'))nombre='an_vs0';const [a,g,e,k,W,A,f='']=piezas[nombre];w??=W;h??=A;cara('carpinteria'+f,[en(s-w/2,y,o),en(s-w/2,y+h,o),en(s+w/2,y+h,o),en(s+w/2,y,o)],c,[e,1-g,e,1-k,a,1-k,a,1-g])}
  // Listón o losa: frente, cara de arriba y de abajo.
  const liston=(c,a,e,y,h,o,o0=0)=>{liso(c,a,e,y,y+h,o);if(n<2)return;cara('solid',[en(a,y+h,o),en(a,y+h,o0),en(e,y+h,o0),en(e,y+h,o)],c,null,1);cara('solid',[en(a,y,o),en(a,y,o0),en(e,y,o0),en(e,y,o)],c,null,-1)}
  const bulto=(c,a,e,y,h,o0,o1,m)=>{
   const k=typeof c==='string'?['panete',c]:c;pared(k,a,e,y,y+h,o1);canto(k,a,y,y+h,o0,o1);canto(k,e,y,y+h,o1,o0);piel(m??k,[en(a,y+h,o1),en(a,y+h,o0),en(e,y+h,o0),en(e,y+h,o1)],[a,o1,a,o0,e,o0,e,o1],1)
  }
  const ventana=(nombre,s,y,o,w,h,marco=q.blanco)=>{
   if(n===2&&marco)liso(marco,s-w/2-.13,s+w/2+.13,y-.1,y+h+.13,o+lejos*.5)
   poner(nombre,s,y,o+lejos,w,h);if(n===2)liston(marco||'#a5644e',s-w/2-.2,s+w/2+.2,y-.17,.09,o+.17,o)
  }
  // Hastial: cuerpo que asoma `pr`, frontón y sus dos aguas metidas en el techo principal.
  function hastial(sc,w,k,pr,mu,remate,desde=bajo){const y=E

   w=min(w,sube*.94/k);const ap=y+k*w,fondo=k*w/pend,al=pr+.24,cola=.2,dq=k*cola
   if(pr>.02&&n){pared(mu,sc-w,sc+w,desde,y,pr);if(n===2){canto(mu,sc-w,desde,y,0,pr);canto(mu,sc+w,desde,y,pr,0)}}
   piel(mu,[en(sc-w,y,pr),en(sc,ap,pr),en(sc+w,y,pr)],[w-sc,y,-sc,ap,-sc-w,y])
   for(const d of [-1,1]){
    const g=hypot(1,k),A=en(sc,ap+.05,al),B=en(sc+d*(w+cola),y-dq+.05,al),C=en(sc+d*(w+cola),y-dq+.05,-.02),Z=en(sc,ap+.05,-fondo),O=en(sc+d*w,y+.05,0)
    piel(q.teja,[A,B,C,O],[al,0,al,(w+cola)*g,0,(w+cola)*g,0,w*g],1);piel(q.teja,[A,O,Z],[al,0,0,w*g,-fondo,0],1)
    if(remate&&n===2){const t=.17*g;cara('solid',[en(sc,ap+.07,al+.01),en(sc,ap+.07-t,al+.01),en(sc+d*(w+cola),y-dq+.07-t,al+.01),en(sc+d*(w+cola),y-dq+.07,al+.01)],remate)}
   }
   return {ap,w}
  }
  const claros=[]// tramos de alero que cortan los hastiales
  // Mirador blanco de tres caras; base en ménsula si va en el segundo piso.
  function mirador(s,w,y,h,pr,c,ventanas,tapa){
   if(n<2){if(h>3.4)pared(['panete',c],s-w/2,s+w/2,y,y+h,.12);poner(ventanas,s,y+h-1.75,h>3.4?.18:lejos,w*.8,1.4);return}
   const d=min(.55,w*.24),p=[[s-w/2,0],[s-w/2+d,pr],[s+w/2-d,pr],[s+w/2,0]],k=['panete',c]
   for(let j=0;j<3;j++){
    const [a,o]=p[j],[e,g]=p[j+1],l=hypot(e-a,g-o)
    piel(k,[en(a,y,o),en(a,y+h,o),en(e,y+h,g),en(e,y,g)],[0,y,0,y+h,-l,y+h,-l,y])
    if(ventanas&&(n===2||j===1)){const [A,G,B,K,,,f='']=piezas[j===1?ventanas:'an_vi0'],r=.1/l,mi=t=>[a+(e-a)*t,o+(g-o)*t],un=[(g-o)/l,(e-a)/l],q0=mi(r),q1=mi(1-r),eps=lejos*.8,u0=j===1?B:A+(B-A)*.5
     const pt=([S,O],Y)=>en(S-un[0]*eps,Y,O+un[1]*eps);for(const [y0,y1] of h>3.4?[[.75,2.2],[h-1.95,h-.4]]:[[h*.4,h-.22]])cara('carpinteria'+f,[pt(q0,y+y0),pt(q0,y+y1),pt(q1,y+y1),pt(q1,y+y0)],'#ffffff',[u0,1-G,u0,1-K,A,1-K,A,1-G])}
   }
   const pico=y+h+(tapa??.32)
   for(let j=0;j<3;j++){const [a,o]=p[j],[e,g]=p[j+1];cara('solid',[en(a,y+h,o*1.12),en(e,y+h,g*1.12),en(s+(e-s)*.72,pico,0),en(s+(a-s)*.72,pico,0)],c,null,1);if(y>1&&n===2)cara('solid',[en(a,y,o),en(e,y,g),en(s+(e-s)*.55,y-.42,0),en(s+(a-s)*.55,y-.42,0)],'#d3cfc4',null,-1)}
  }
  const cornisa=(a,e,E0=E)=>{// de cerca
   if(n<2)return
   if(q.plana){if(n)liston(q.muro[0]==='panete'?'#cfcabd':'#d8d2c4',a,e,E+punta,.1,.1,-.1);return}
   const o=.46,y=E0-o*pend;piel(q.teja,[en(a,y+.04,o),en(a,E0+.04,0),en(e,E0+.04,0),en(e,y+.04,o)],[a,o,a,0,e,0,e,o],1);if(n===2)liston(q.blanco,a,e,y-.09,.13,o,o-.09)
   if(n===2)cara('solid',[en(a,y-.04,o),en(a,y-.04,0),en(e,y-.04,0),en(e,y-.04,o)],q.blanco,null,-1)
  }
  const chimenea=(s,t,w=.8)=>{
   if(n<2)return;const c=en(s,0,-t),h=E+agua([c[0],c[2]]),y=max(h+1.1,min(h+2.3,E+sube+.75)),z=['an_ingles','#f0dcd2'],k=fam==='C'?['panete',BLANCO]:z
   bulto(k,s-w/2,s+w/2,h-.5,y-h+.5,-t-.32,-t+.32)
   pared(k,s+w/2,s-w/2,h-.5,y,-t-.32)
   if(n===2){bulto(fam==='C'?'#b9654a':q.blanco,s-w/2-.09,s+w/2+.09,y,.14,-t-.4,-t+.4);for(const d of [-.2,.2])bulto('#a4543c',s+d-.11,s+d+.11,y+.14,.36,-t-.11,-t+.11)}
  }
  if(f){// Costado de esquina: ventanas y nada más.
   const c=max(1,round(L/(n===2?3.7:q.plana?14:7))),g=L/c;const medio=[x+u*L/2,z+v*L/2],t=((F(medio)-t0)/P%1+1)%1
   // Un tramo retirado del frente lleva su alero donde ahí va el techo, si el agua baja hacia ese lado.
   if(!q.plana&&(u*fu+v*fv>.8&&t<.45||u*fu+v*fv<-.8&&t>.55))cornisa(0,L,E+techo(medio));else if(q.plana)cornisa(0,L)
   if(D>=.9&&n===2)antejardin({q:{...q,L,D,locales:[],modulos:[],jardin:q.jardin==='d'||q.jardin==='t'?'d':'s'},L,D,x,z,u,v,altura,b,col,id:id+i})
   if(L>2.6)for(let k=0;k<pisos;k++){
    if(!n){if(q.plana&&k)poner('an_vi1',L/2,alero(k+1)-2+.05,lejos,L*.62,1.25);continue}
    if(n<2&&(!k||q.plana&&k<(pisos>8?3:2)&&pisos>4)&&pisos>1)continue
    for(let j=0;j<c;j++){const s=(j+.5)*g,y=alero(k+1)-2.05;if(!k&&!libreEn(frentes[f],s-.8,s+.8))continue;ventana(q.fam==='A'?'me_u0':q.fam==='L'?'me_u3':k?'an_vi0':'an_vi1',s,y,0,min(g-1,q.plana?n<2?7:2.6:1.9),1.35,q.plana?null:q.blanco)}
   }
   continue
  }
  const locales=q.locales.length>0,pr=n&&D>=1.2&&!locales?.42:0
  // --- Apartamentos: cintas de ventana entre antepechos ---
  if(fam==='A'){
   const c=max(1,round(L/(n===2?4.6:16))),g=L/c,cinta=m[9]<.6||n<2
   cornisa(0,L)
   for(let k=n<2&&pisos>4?pisos>8?3:2:1;k<pisos;k++){
    const y=alero(k)+.02
    if(n===2&&m[10]<.7)liston('#dcd7cb',0,L,y-.16,.2,.09)
    if(!n){if(k%2||pisos<5)poner('me_u0',L/2,y+.8,lejos,L*.84,1.4);continue}
    for(let j=0;j<c;j++){const s=(j+.5)*g,w=cinta?g-.35:g*.62;poner(m[11]<.5?'me_u0':'me_u1',s,y+.75,lejos,w,1.5);if(n===2&&!cinta&&j%2===k%2){liston('#dcd7cb',s-w/2-.2,s+w/2+.2,y-.02,.12,.8);poner('bme_b0',s,y+.1,.78,w+.3,.95)}}
   }
   if(n===2){
    const p=q.libre(L/2-1,L/2+1)?L/2:null;if(p!=null){poner('an_pe0',p,BASE,lejos,1.7,2.4);liston('#dcd7cb',p-1.5,p+1.5,BASE+2.5,.18,min(1.3,D||.5))}
    for(const [s,k] of [[g*.42,'me_g3'],[L-g*.42,'me_u0']])if(abs(s-L/2)>2.6&&q.libre(s-1.35,s+1.35))poner(k,s,k==='me_u0'?BASE+.85:BASE,lejos,min(2.9,g-.4),k==='me_u0'?1.45:2.25)
   }
  }else{
   const techoCorto=(a,e)=>{let t=a;for(const [x,y] of claros.sort((p,r)=>p[0]-r[0])){if(x-t>.15)cornisa(t,x);t=max(t,y)}if(e-t>.15)cornisa(t,e)}
   const alto=alero(pisos-1),ay=pisos>1?alto+.62:null
   for(const k of q.modulos){
    const [a,e]=k.cuerpo,sc=(a+e)/2,w=(e-a)/2;let o=0
    if((fam==='H'||fam==='T')&&w>.9){
     const ent=fam==='T'?['panete',toma(m[9],['#ebe4d2','#e8dcc0','#efe9dc'])]:q.muro,x=hastial(sc,min(w,3.2),1.02+m[8]*.16,pr,q.muro,m[10]<.7?q.blanco:'#a4604a');o=pr;claros.push([sc-x.w-.15,sc+x.w+.15])
     if(fam==='T'&&n){
      piel(ent,[en(sc-x.w,E,o+.02),en(sc,x.ap,o+.02),en(sc+x.w,E,o+.02)],[0,0,x.w,x.w,2*x.w,0]);poner('ban_ent0',sc,E,o+lejos+.02,2*x.w,x.ap-E,'#7a5138')
      if(pisos>1){pared(ent,sc-x.w,sc+x.w,alto,E,o+.02);poner('ban_ent1',sc,alto,o+lejos+.02,2*x.w,E-alto,'#7a5138')}
     }else if(n===2)for(let j=0;j<3;j++)liso('#3a2b27',sc-.09,sc+.09,x.ap-1.5+j*.27,x.ap-1.33+j*.27,o+.012)
     if(ay!=null)ventana(m[11]<.5?'an_vi1':'an_vb',sc,ay+(fam==='T'?.05:0),o,min(2.1,x.w*1.05),1.4,fam==='T'?null:q.blanco)
    }else if(fam==='M'&&w>.9){
     const s=k.giro?a+1.25:e-1.25,x=hastial(s,1.25,1.3,pr*.7,q.muro,q.blanco),B=k.giro?[a+2.7,e]:[a,e-2.7],bw=min(3,B[1]-B[0]);claros.push([s-x.w-.15,s+x.w+.15])
     if(n===2)poner('an_vr1',s,x.ap-1.05,pr*.7+.03,.36,.62)
     if(ay!=null){ventana('an_vi0',s,ay,pr*.7,1.35,1.35);if(bw>1.5&&n)mirador((B[0]+B[1])/2,bw,alto+.45,1.95,.72,q.blanco,'an_vi1');else if(bw>1)ventana('an_vi0',(B[0]+B[1])/2,ay,0,1,1.3)}
     chimenea(k.giro?a+2.8:e-2.8,.6,.7);if(n===2)chimenea(k.giro?a+3.65:e-3.65,.6,.7)
    }else if(fam==='F'){
     const bw=min(3,2*w-.2),s=k.giro?e-bw/2-.1:a+bw/2+.1
     if(n&&bw>1.6&&pr&&q.libre(s-bw/2,s+bw/2)){mirador(s,bw,BASE-.1,E-BASE-.1,.75,q.blanco,'an_vi1',.05);o=.75;k.ventana=null}
     else if(ay!=null)ventana('an_vi1',s,ay,0,min(2.2,bw),1.4)
     cara('solid',[en(s-bw/2-.35,E-.05,o+.12),en(s,E+bw*.24,o+.12),en(s+bw/2+.35,E-.05,o+.12)],q.blanco);for(const d of [-1,1])piel(q.teja,[en(s+d*(bw/2+.35),E-.02,o+.2),en(s,E+bw*.24+.05,o+.2),en(s,E+bw*.24+.05,-bw*.24/pend),en(s+d*(bw/2+.35),E-.02,-.02)],[0,0,2,0,2,2,0,2],1)
     claros.push([s-bw/2-.35,s+bw/2+.35]);o=0
     if(ay!=null){const v=k.giro?(a+e-bw)/2:(a+e+bw)/2;if(2*w-bw>1.6)ventana('an_vb',v,ay,0,min(1.7,2*w-bw-.6),1.3)}
     if(n===2&&k.puerta!=null){for(const d of [-.95,.95])bulto(q.blanco,k.puerta+d-.17,k.puerta+d+.17,BASE,2.6,0,.16);liston(q.blanco,k.puerta-1.3,k.puerta+1.3,BASE+2.6,.34,.26)}
    }else if(fam==='B'){
     if(n===2){liso(q.blanco,k.cuerpo[0]-(k.garaje!=null&&!k.giro?2.9:.12),k.cuerpo[1]+(k.garaje!=null&&k.giro?2.9:.12),alto-.12,alto+.42,.02);liso(q.blanco,k.cuerpo[0]-(k.garaje!=null&&!k.giro?2.9:.12),k.cuerpo[1]+(k.garaje!=null&&k.giro?2.9:.12),E-.3,E,.02)}
     if(ay!=null){const c=w>2.4&&n===2?2:1;for(let j=0;j<c;j++)ventana('an_vi1',a+(j+.5)*2*w/c,ay+.05,0,min(2.2,2*w/c-.7),1.4)}
     if(n&&pr&&k.ventana){mirador(k.ventana[0],min(3,k.ventana[1]+.6),BASE,2.35,.62,q.blanco,'an_vi1',.4);k.ventana=null}
    }else if(fam==='Q'){
     if(ay!=null){const c=n<2?1:max(1,round(2*w/2));for(let j=0;j<c;j++)ventana(j%2?'an_vi2':'an_vi0',a+(j+.5)*2*w/c,ay,0,j%2?.85:1.35,1.35,m[9]<.5?q.blanco:'#5a3b2c')}
     if(n===2&&m[10]<.5&&k.ventana){const [s,W]=k.ventana,c=toma(m[11],['#7c2f35','#2f5a45','#3c4a5c']);cara('solid',[en(s-W/2-.2,BASE+2.75,.04),en(s+W/2+.2,BASE+2.75,.04),en(s+W/2+.2,BASE+2.25,.95),en(s-W/2-.2,BASE+2.25,.95)],c,null,1);liso(c,s-W/2-.2,s+W/2+.2,BASE+2.05,BASE+2.25,.95)}
    }else if(fam==='C'){
     if(ay!=null){
      const s=k.giro?a+w*.55:e-w*.55,v=k.giro?e-w*.5:a+w*.5,W=min(2.3,w*.95)
      if(m[9]<.36&&n){// Balcón cerrado de madera con vidrieras
       bulto('#6a4128',s-W/2,s+W/2,alto+.1,1,0,.75);bulto('#5a3622',s-W/2,s+W/2,alto+2.2,.16,0,.85,q.teja);for(let j=0;j<3;j++)poner('an_vi2',s-W/2+(j+.5)*W/3,alto+1.1,.75,W/3,1.1)
      }else if(m[9]<.72){poner('me_u1',s,alto+.12,lejos,W,2.05);if(n){liston(BLANCO,s-W/2-.3,s+W/2+.3,alto-.05,.14,.85);poner(m[10]<.5?'bme_b0':'ban_re0',s,alto+.09,.83,W+.5,.9,m[10]<.5?'#ffffff':'#d8d8d8')}}
      else ventana('an_vb',s,ay,0,min(1.9,W),1.35)
      // Ranuras verticales sobre antepechos de ladrillo
      if(m[11]<.4&&n===2&&w>2.2)for(let j=0;j<4;j++){const x=v+(j-1.5)*.56;poner('an_vi2',x,ay+.25,.03,.34,1.3);pared(['me_ladrillo','#f6dfd4'],x-.17,x+.17,ay-.4,ay+.2,.03)}
      else ventana('an_vi0',v,ay,0,min(1.4,w*.8),1.3)
     }
     if(n===2&&k.puerta!=null)for(const [p,r,l,h] of [[-.98,-.72,BASE,2.5],[.72,.98,BASE,2.5],[-.98,.98,BASE+2.5,.26]])pared(['me_ladrillo','#f0d8cc'],k.puerta+p,k.puerta+r,l,l+h,.05)
    }else if(fam==='L'){
     if(ay!=null){poner(toma(m[9],['me_u3','me_u1','me_u0','me_u3']),sc,ay-.1,lejos,2*w-.5,1.5);if(n){liston('#d6d1c5',a,e,alto-.1,.22,.32)}}
    }
    // Pisos intermedios de las casas de tres
    if(n)for(let j=1;j<pisos-1;j++){
     const y=alero(j)+.62,W=fam==='L'?'me_u1':'an_vi0',c=w>2.3?2:1
     for(let h=0;h<c;h+=n===2?1:2)ventana(W,a+(h+.5)*2*w/c,y,(fam==='H'||fam==='T')?o:0,min(fam==='L'?2.2:1.5,2*w/c-.5),1.35,fam==='L'?null:q.blanco)
     if(k.garaje!=null&&n===2)ventana(W,k.lado,y,0,1.3,1.35,fam==='L'?null:q.blanco)
    }
    // --- Primer piso ---
    if(k.garaje!=null&&n===2){
     poner(q.porton,k.garaje,BASE,lejos,2.5,2.25);if(n===2&&!q.plana&&fam!=='C')pared(['me_ladrillo','#d9b3a2'],k.garaje-1.4,k.garaje+1.4,BASE+2.27,BASE+2.52,.035)
    }
    if(k.cuerpo[0]>1&&!k.giro||k.cuerpo[1]<q.L-1&&k.giro){// Encima del garaje
     const s=k.lado
     if(ay!=null&&q.L>5&&n===2){
      if(fam==='L')poner('me_s0',s,ay,lejos,1.3,1.35)
      else if((fam==='H'||fam==='M'||fam==='T')&&n){const x=hastial(s,.85,.62,.06,q.muro,q.blanco,ay-.3);claros.push([s-x.w-.12,s+x.w+.12]);ventana('an_vi0',s,ay+.12,.06,1.2,1.3)}
      else ventana('an_vi0',s,ay,0,1.35,1.35)
     }
    }
    if(n===2&&k.puerta!=null){
     const arco=q.puerta.startsWith('ban_pi'),y=BASE+.02;poner(q.puerta,k.puerta,y,o+lejos,arco?1.5:1.15,arco?2.5:2.25)
     if(n===2){if(D>.5)bulto('#9a5a48',k.puerta-.85,k.puerta+.85,JARDIN-.1,.16,o,min(o+.45,D));if(fam==='B'||fam==='L')liston(q.blanco,k.puerta-.9,k.puerta+.9,BASE+2.45,.1,o+.7)}
    }
    if(k.ventana&&n===2)ventana(fam==='L'?'me_u2':fam==='C'?'an_vr1':m[12]<.6?'an_vi1':'an_vb',k.ventana[0],BASE+.75,o,fam==='C'?min(1.2,k.ventana[1]):k.ventana[1],fam==='C'?1.65:1.42,fam==='L'?null:q.blanco)
    if('HTBQC'.includes(fam)&&m[13]<.75)chimenea(k.giro?a+.55:e-.55,P*(.3+m[14]*.3))
   }
   techoCorto(0,L)
   if(n===2&&!q.plana)for(const s of [.14,L-.14])liso('#cfc9bb',s-.05,s+.05,BASE,E-.35,.07) // bajantes
   if(n===2&&fam!=='L'&&fam!=='C')pared(['laja','#d9d0c2'],0,L,bajo,BASE+.42,.012)
  }
  if(D>=.9&&n===2)antejardin({q,L,D,x,z,u,v,altura,b,col,id})
 }
 return q
}
const libreEn=([,,...l],a,e)=>{for(let k=0;k<l.length;k+=2)if(l[k]/10<e&&l[k+1]/10>a)return false;return true}

// --- Antejardines ---
// Sólo de cerca. Pegados al terreno, a la cota del andén; nunca pasan del fondo medido hasta el andén.
function antejardin({q,L,D,x,z,u,v,altura,b,col,id}){
 const {m}=q,J=q.jardin,en=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o]
 const cara=(mat,p,c,uv)=>b.face(mat,p,col(c),uv??L4)
 const piel=([k0,c],p,uv)=>{const [k,E,f='']=pieles[k0];cara('pielPopular'+f,p,c,uv.map((w,i)=>i%2?w/E:k*128+64+w/E))}
 const suelo=(mat,c,a,e,o0,o1,y=JARDIN,rep=1.9)=>{
  o1+=.05 // hasta el respaldo del andén
  if(e-a<.05||o1-o0<.05)return
  const w=4.5,t=ceil((e-a)/w);for(let k=0;k<t;k++){
   const A=a+(e-a)*k/t,E=a+(e-a)*(k+1)/t,p=[en(A,y,o1),en(A,y,o0),en(E,y,o0),en(E,y,o1)],uv=[A,o1,A,o0,E,o0,E,o1]
   if(mat==='pavers')cara(mat,p,c,p.flatMap(q=>[q[0]/rep,q[2]/rep]));else piel([mat,c],p,uv)
  }
 }
 const placa=(m,a,e,l,h,o)=>piel(m,[en(a,l,o),en(a,h,o),en(e,h,o),en(e,l,o)],[-a,l,-a,h,-e,h,-e,l])
 const bulto=(m,a,e,l,h,o0,o1,tapa=m)=>{placa(m,a,e,l,h,o1);piel(tapa,[en(a,h,o1),en(a,h,o0),en(e,h,o0),en(e,h,o1)],[a,o1,a,o0,e,o0,e,o1]);placa(m,e,a,l,h,o0);piel(m,[en(a,l,o0),en(a,h,o0),en(a,h,o1),en(a,l,o1)],[o0,l,o0,h,o1,h,o1,l]);piel(m,[en(e,l,o1),en(e,h,o1),en(e,h,o0),en(e,l,o0)],[o1,l,o1,h,o0,h,o0,l])}
 const lamina=(nombre,s,y,o,w,h,c='#ffffff')=>{const [a,g,e,k,W,A,f='']=piezas[nombre];w??=W;h??=A;cara('carpinteria'+f,[en(s-w/2,y,o),en(s-w/2,y+h,o),en(s+w/2,y+h,o),en(s+w/2,y,o)],c,[e,1-g,e,1-k,a,1-k,a,1-g])}
 // Mata o arbolito: dos láminas cruzadas.
 const mata=(k,s,o,w,h,y=JARDIN)=>{
  w=min(w,2*min(s,L-s,o,D-o)*1.35);if(w<.35)return
  const [a,g,e,l,,,f='']=piezas[k],[X,,Z]=en(s,0,o),r=w*.354
  for(const [p,t] of [[u+v,v-u],[u-v,v+u]])cara('carpinteria'+f,[[X-p*r,y-.04,Z-t*r],[X-p*r,y+h,Z-t*r],[X+p*r,y+h,Z+t*r],[X+p*r,y-.04,Z+t*r]],'#ffffff',[e,1-g,e,1-l,a,1-l,a,1-g])
 }
 const seto=(a,e,o0,o1,h)=>{if(e-a>.3)bulto(['me_seto','#e2ecd6'],a,e,JARDIN-.03,h,o0,o1)}
 const {tramos,huecos}=cierre(q),duro=J==='d'||J==='t'||D<1.3,ladr=toma(m[15],['#c98f7a','#b9806c','#d2a08c'])
 
 if(duro)suelo('pavers',ladr,0,L,0,D)
 else{
  let t=0;for(const [a,e] of tramos){suelo('pavers',ladr,t,a,0,D);suelo('me_pasto','#e8ecdc',a,e,0,D);t=e}suelo('pavers',ladr,t,L,0,D)
 }
 const az=azar(id^0x51f3),borde=D-.15,cerrado=conCierre(q)
 if(cerrado&&J==='r'){
  const negra=m[9]<.68,k=negra?m[10]<.5?'bme_r0':'ban_re0':'bme_r1',muro=toma(m[11],[['an_ingles','#f4e0d6'],['an_ingles','#e6cfc6'],['panete','#e6e2d8']]),h=JARDIN+.55+m[12]*.25,H=negra?1.05:1.2
  for(const [a,e] of tramos){
   bulto(muro,a,e,JARDIN-.35,h,borde-.12,borde+.12,['me_ladrillo','#c99a86']);const c=max(1,round((e-a)/2.5));for(let j=0;j<c;j++)lamina(k,a+(j+.5)*(e-a)/c,h-.02,borde,(e-a)/c,H)
   for(const s of [a+.17,e-.17])bulto(muro,s-.17,s+.17,JARDIN-.35,h+H+.08,borde-.17,borde+.17,['panete','#d9d4c6'])
   if(D>2){const w=e-a;if(w>1.2&&az()<.75)seto(a+.4,e-.4,borde-.75,borde-.3,JARDIN+.9+az()*.3);mata(az()<.4?'bme_m0':'bme_m2',(a+e)/2,min(D-1.2,1),1.3,1.1);if(w>2&&D>3.2&&az()<.6)mata(az()<.6?'bme_a0':'bme_a1',a+w*(.3+az()*.4),D*.48,2.6,3+az())}
  }
  for(const [a,e,t] of huecos)if(t==='g')lamina(negra?'bme_q0':'bme_q1',(a+e)/2,JARDIN+.02,borde,e-a,1.95);else if(t==='p')lamina(negra?'bme_q0':'bme_q1',(a+e)/2,JARDIN+.02,borde,e-a,1.8)
  return
 }
 if(cerrado){// Muro con caballete de teja; a veces lo cubre la enredadera.
  const h=JARDIN+2,muro=q.fam==='C'||m[11]<.3?['panete','#e8e4da']:['an_ingles','#ead6cc']
  for(const [a,e] of tramos){
   bulto(muro,a,e,JARDIN-.35,h,borde-.12,borde+.12)
   for(const d of [-1,1])piel(q.plana?['me_ladrillo','#c99a86']:q.teja,d<0?[en(a,h-.04,borde-.3),en(e,h-.04,borde-.3),en(e,h+.2,borde),en(a,h+.2,borde)]:[en(a,h+.2,borde),en(e,h+.2,borde),en(e,h-.04,borde+.3),en(a,h-.04,borde+.3)],[a,0,e,0,e,.4,a,.4])
   if(m[12]<.55&&e-a>1.4)bulto(['me_seto','#e6ecd2'],a+.15,e-.15,JARDIN,h+.1,borde+.1,borde+.15)
   if(D>2.4)mata(az()<.6?'bme_a0':'bme_a1',(a+e)/2,D*.45,2.8,3.3+az())
  }
  for(const [a,e,t] of huecos)lamina(t==='g'?'me_g2':'me_g2',(a+e)/2,JARDIN,borde,e-a,2.05)
  return
 }
 if(J==='t'||q.locales.length){
  // Terraza: mesas con parasol donde la foto muestra restaurantes; materas al borde.
  const c=min(4,floor(L/2.6));for(let j=0;j<c;j++){
   const s=(j+.5)*L/c,o=D*.55;if(D<1.7)break
   if(huecos.some(([a,e,t])=>t==='g'&&s>a-.6&&s<e+.6))continue
   mesa(s,o,toma(az(),['#d9d2bf','#7a2f33','#2f5145','#d9d2bf','#3d4854']))
  }
  for(let j=0;j<=c;j++){const s=min(L-.45,max(.45,j*L/c));if(D>1.7&&!huecos.some(([a,e,t])=>t!=='l'&&s>a-.4&&s<e+.4)){bulto(['cemento','#8d8a84'],s-.3,s+.3,JARDIN-.02,JARDIN+.5,D-.75,D-.2);mata('bme_m2',s,D-.48,1.05,.75,JARDIN+.45)}}
  return
 }
 if(J==='d'){
  for(const [a,e] of tramos){const s=(a+e)/2;if(e-a>1&&D>1.8){bulto(['an_ingles','#ead6cc'],a+.1,e-.1,JARDIN-.05,JARDIN+.38,.12,min(1.1,D*.4),['me_pasto','#dfe8cc']);{mata('bme_m2',s-.3,min(.62,D*.25),1.1,1.2);mata(az()<.5?'bme_m1':'bme_m0',s+.5,min(.62,D*.25),1,1)}}
   if(D>3)for(const d of [-.5,.6]){const p=s+d;bulto(['panete','#b86a4c'],p-.2,p+.2,JARDIN-.02,JARDIN+.38,D*.62-.2,D*.62+.2);mata('bme_m2',p,D*.62,.9,.7,JARDIN+.35)}}
  return
 }
 // Seto recortado al borde, prado y matas.
 for(const [a,e] of tramos){
  if(D>=1.5)seto(a+.12,e-.12,borde-.45,borde,JARDIN+.55+m[10]*.4)
  const w=e-a;for(let s=a+.6;s<e-.4&&D>1.6;s+=1.35)mata(toma(az(),['bme_m0','bme_m1','bme_m2','bme_m1']),s,.62+az()*.3,1.2,.8+az()*.6)
  if(w>1.8&&D>3)mata(az()<.65?'bme_a0':'bme_a1',a+w*(.3+az()*.4),D*.5,2.7,3+az()*1.3)
 }
 function mesa(s,o,c){
  const y=JARDIN,g=.4;bulto(['panete','#6b4a34'],s-g,s+g,y+.68,y+.74,o-g,o+g);bulto(['panete','#3b3b3b'],s-.04,s+.04,y,y+2.3,o-.04,o+.04)
  for(const d of [-1,1]){bulto(['panete','#4d3a2c'],s+d*.78-.2,s+d*.78+.2,y+.1,y+.46,o-.2,o+.2);bulto(['panete','#4d3a2c'],s+d*.96-.03,s+d*.96+.03,y+.46,y+.9,o-.2,o+.2)}
  const R=min(1.15,o-.1,D-o-.05),p=[[-R,-R],[-R,R],[R,R],[R,-R]];for(let k=0;k<4;k++){const [a,e]=p[k],[f,h]=p[(k+1)%4],q=[en(s,y+2.65,o),en(s+a,y+2.2,o+e),en(s+f,y+2.2,o+h)];cara('solid',q,c,[0,0,0,1,1,1])}
 }
}
// Separador arbolado de la Calle 70, entre sus dos calzadas: pasto en vez de losa.
const NORTE70=[[458.6,2563.3],[500.4,2568.1],[604.2,2573],[640,2575],[761.6,2582.6],[821.3,2587.9]],SUR70=[[457.2,2574.1],[576.5,2582.8],[615.3,2585.7],[640,2586.4],[690.1,2587.8],[760.8,2591.4],[821.3,2596.9]]
const en70=(l,x)=>{let k=1;while(k<l.length-1&&l[k][0]<x)k++;const [a,b]=l[k-1],[c,d]=l[k];return b+(d-b)*(x-a)/(c-a)}
const ISLAS=[[462.6,495.4],[504.6,536],[545.2,572.4],[581.4,610],[653.6,686],[695.2,715],[724.6,756.4]]
export function franjas70(id){
 const o=[]
 for(const [a,e] of ISLAS){const c=ceil((e-a)/4);for(let k=0;k<c;k++){
  const x=a+(e-a)*k/c,X=a+(e-a)*(k+1)/c,q=[[x,en70(NORTE70,x)+3.98],[x,en70(SUR70,x)-3.98],[X,en70(SUR70,X)-3.98],[X,en70(NORTE70,X)+3.98]]
  if(floor((x+128)/256)+'_'+floor((q[0][1]+243)/256)===id&&q[1][1]-q[0][1]>.5&&q[2][1]-q[3][1]>.5)o.push(q)
 }}
 return o
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const f=fichas[t.id];if(!f||!listo)return
 materialesFamilia(T,mats)
 let k=0
 for(const p of d[1])if(f[p[0]]){casa(b,n,p,f[p[0]],altura,T);if(++k%2===0)yield}
 if(n){
  const [capa,lado,fam]=pieles.me_pasto,c=new T.Color('#e6ecd8')
  for(const q of franjas70(t.id))b.face('pielPopular'+fam,q.map(([x,z])=>[x,.3,z]),c,q.flatMap(([x,z])=>[capa*128+64+(x-640)/lado,(z-2580)/lado]))
 }
}
