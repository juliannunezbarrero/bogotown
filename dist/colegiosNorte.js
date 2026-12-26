// Colegios del norte. Calles 165 a 192: San Carlos, Los Pinos, Santa María, The English School, Gimnasio Campestre,
// Las Esclavas, Calasanz y Villa Guadalupe. Calles 127 a 153: los de source/colegios/calle127.py. Suba: los de source/colegios/suba.py. Occidente y sur: los de source/colegios/occidenteSur.py. Chapinero y el centro:
// los de chapinero.py, con sus fachadas en colegiosChapinero.js. Edificios, canchas, pistas, patios de rutas, árboles, porterías y letreros.
// El trazado sale de source/colegios/trazo.py; las rejas las dibuja cerramientos.js.
import {borde,centro,desde,entre,herramientas,horario} from './nacional.js'
import {cancha,explanada} from './predioPolicia.js'
import {tools} from './parquesSalitre.js'
import {cupo} from './cupos.js'
import {cargarPagina} from './relieve.js'
import {pieles} from './casasPieles.js'
import {colegios} from './colegiosNorteDatos.js'
import * as chapinero from './colegiosChapinero.js'
const {hypot,cos,sin,PI,ceil,round,floor,max,min,abs,atan2}=Math
const vidrio='#4a5c62',hierro='#4a4c4c',concreto='#c3bfb4',blanco='#e8e7e1',LAD='ladrilloFoto',ladrillo='#b0664a'
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],len=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export function dentro(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}
 return d
}
const aLinea=(p,l)=>{let m=Infinity;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((p[0]-a)*u+(p[1]-b)*v)/(u*u+v*v||1)));m=min(m,hypot(p[0]-a-u*t,p[1]-b-v*t))}return m}
const cerrada=r=>[...r,r[0]]
const superficie=r=>abs(r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-z*u},0))/2
// Sin vértices repetidos ni alineados, para reconocer las plantas de cuatro lados.
function limpia(p){
 let q=p.filter((a,i)=>len(a,p[(i+1)%p.length])>.3)
 for(let i=0;i<q.length&&q.length>4;)if(aLinea(q[i],[q.at(i-1),q[(i+1)%q.length]])<.35){q.splice(i,1);i=0}else i++
 return horario(q)
}
const BUS=[9.4,2.45]
function bus(s,[x,z,f,c]){
 const y=s.altura(x,z)+.2,P=(u,v)=>[x+u*cos(f)-v*sin(f),z+u*sin(f)+v*cos(f)],[L,W]=BUS
 s.box([x,z],y+.42,L,1.05,W,c,f);s.box([x,z],y+1.47,L-.12,.95,W-.08,'#262c30',f);s.box([x,z],y+2.42,L,.42,W,c,f)
 if(s.n<2)return
 // Un eje entero por par de ruedas y parales de una sola cara: se estacionan de a muchos.
 for(const u of [-3,3.1])s.box(P(u,0),y,.95,.92,W+.02,'#1b1c1d',f)
 const pt=(q,h)=>[q[0],h-s.altura(...q),q[1]]
 for(const v of [-1,1])for(let u=-3.6;u<4;u+=1.45){const a=P(u-.05*v,v*(W/2-.03)),b=P(u+.05*v,v*(W/2-.03));s.b.face('solid',[pt(a,y+1.47),pt(b,y+1.47),pt(b,y+2.42),pt(a,y+2.42)],c)}
 s.box([x,z],y+2.84,L-3,.16,1.3,'#d5d6d3',f);s.box(P(L/2,0),y+.62,.05,.22,1.9,'#8b9094',f)
}
// Un conjunto de predios armado con estas piezas. serie: primer número de sus edificios; marca: señal en los datos de la
// celda. Lo usa también guaymaralZona.js con los suyos.
export function crear(colegios,serie,marca){
const edificios=colegios.flatMap(c=>c.edificios.map(e=>({...e,p:limpia(e.p),colegio:c.id,ligero:c.ligero,id:serie++})))
// Cómo se ve cada cara: 2 si mira a una calle a menos de 40 m sin otro edificio en medio, 1 si da al campus y 0 si
// la tapa un edificio pegado. El detalle fino va sólo en las primeras.
for(const e of edificios){
 const c=colegios.find(q=>q.id===e.colegio),otros=edificios.filter(q=>q!==e&&q.colegio===e.colegio),n=e.p.length
 e.caras=e.p.map((a,i)=>{
  const l=borde(a,e.p[(i+1)%n]),m=desde(l,l.largo/2,.02),f=desde(l,l.largo/2,1.2);if(otros.some(q=>dentro(q.p,...f)&&q.h>=e.h-1))return 0
  for(const t of c.calles)for(let j=1;j<t.length;j++){
   const [x,z]=t[j-1],u=t[j][0]-x,v=t[j][1]-z,g=max(0,min(1,((m[0]-x)*u+(m[1]-z)*v)/(u*u+v*v||1))),q=[x+u*g,z+v*g],d=len(m,q)
   if(d>(e.alcance??40)||((q[0]-m[0])*(f[0]-m[0])+(q[1]-m[1])*(f[1]-m[1]))/(d*len(f,m)||1)<.4)continue
   if(![.15,.35,.55,.75,.95].some(w=>otros.some(o=>dentro(o.p,...mix(m,q,w)))))return 2
  }
  return 1
 })
}
const quita=new Set(colegios.flatMap(c=>c.quita)),propios=new Set(edificios.map(e=>e.id))
const sustituye=id=>propios.has(id)
// Celdas que toca cada lindero.
const celdasColegios=new Set()
for(const {lindero:r,puertas=[]} of colegios){
 // Una portería en el borde de la celda también despeja los árboles de la vecina.
 for(const [x,z] of puertas)for(const u of [-6,6])for(const v of [-6,6])celdasColegios.add(celdaDe([x+u,z+v]))
 const X=r.map(p=>p[0]),Z=r.map(p=>p[1])
 for(let x=min(...X);x<=max(...X);x+=8)for(let z=min(...Z);z<=max(...Z);z+=8){const id=celdaDe([x,z]);if(!celdasColegios.has(id)&&dentro(r,x,z))celdasColegios.add(id)}
}
// Una cancha o un edificio se asoma a la celda vecina, que puede ser de otra página del relieve. En el borde
// norte del mapa la página de más allá no existe: ahí basta la propia.
async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))
}
// Con 46 lotes, primero la caja: la ciudad pregunta esto por cada punto de andén y de pasto.
const cajas=new Map(colegios.map(c=>{const X=c.lindero.map(p=>p[0]),Z=c.lindero.map(p=>p[1]);return [c,[min(...X),max(...X),min(...Z),max(...Z)]]}))
const enColegio=(x,z)=>colegios.find(c=>{const [a,b,e,f]=cajas.get(c);return x>=a&&x<=b&&z>=e&&z<=f&&dentro(c.lindero,x,z)})
// Junto a la Autopista, ciudad.js cambia sinAnden por el suyo: el pasto de base se pide también por aquí.
const pradoBase=id=>celdasColegios.has(id)&&((x,z,m)=>[-m,m].every(u=>[-m,m].every(v=>enColegio(x+u,z+v))))
function libre(c,p){
 return !edificios.some(e=>e.colegio===c.id&&(dentro(e.p,...p)||aLinea(p,cerrada(e.p))<2))&&![...c.canchas.map(q=>q[1]),...c.pisos.map(q=>q[1])].some(r=>dentro(r,...p))&&
  !c.anillos.some(([r])=>dentro(r,...p))&&!c.vias.some(([w,,l])=>aLinea(p,l)<w/2+1)&&!c.techos.some(([l,w])=>aLinea(p,l)<w/2+1)&&!c.buses.some(b=>len(p,b)<6)
}
function arboladoOnce(id,d){
 if(!celdasColegios.has(id)||d[marca])return
 d[marca]=true
 d[1]=d[1].filter(p=>!quita.has(p[0]))
 for(const e of edificios)if(celdaDe(centro(e.p))===id)d[1].push([e.id,e.q,5,e.p.map(p=>[...p]),[]])
 // Las canchas genéricas se dibujan aquí con sus trazos; en el mapa quedan.
 for(const z of d[2])if(z[0]===4&&z[1].length&&enColegio(...centro(z[1]))){z[0]=5;z[2]='mapa'}
 // Senderos cerrados en vuelta que el mapa trae rellenos como una plaza: tapaban los jardines.
 const area=r=>abs(r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-z*u},0))/2
 d[2]=d[2].filter(([t,r])=>t!==6||!r.length||area(r)<4000||!enColegio(...centro(r)))
 const previo=d[0].sinAnden
 d[0].sinAnden=(x,z)=>previo?.(x,z)||!!enColegio(x,z)
 d[0].tonoPasto??=0x99d49d
 // Las vías internas las dibuja el campus: las de la ciudad salían en concreto claro encima de sus patios.
 for(let i=d[0].length-1;i>=0;i--)if(d[0][i][2]==='Vía de servicio'&&d[0][i][3].every(q=>enColegio(...q)))d[0].splice(i,1)
 // Los sardineles de las vías internas dibujaban andenes de ciudad en medio del patio de rutas.
 if(d[4]){
  const [i]=id.split('_').map(Number),u=d[4][0]?.[0]&&abs(d[4][0][0][0]-i*256)>1500?.1:1
  d[4]=d[4].flatMap(r=>{
   const partes=[[]]
   for(let q=0;q<r.length;q++){
    partes.at(-1).push(r[q])
    if(q+1<r.length&&[.02,.5,.98].every(t=>enColegio(...mix(r[q],r[q+1],t).map(v=>v*u))))partes.push([])
   }
   return partes.filter(t=>t.length>1)
  })
 }
 const puertas=colegios.flatMap(c=>c.puertas??[])
 d[3]=d[3].filter(([x,z])=>{const c=enColegio(x,z);return !puertas.some(([u,v,w])=>hypot(x-u,z-v)<w/2+.8)&&(!c||libre(c,[x,z]))})
 for(const c of colegios)for(const a of c.arboles)if(celdaDe(a)===id&&!d[3].some(b=>len(a,b)<3))d[3].push([...a])
}

// ---------- Parqueaderos y buses ----------
const cajones=[],parqueaderos=[]
for(const c of colegios){
 const cupos=[]
 for(const [a,b] of c.bahias){
  const l=len(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1],u[0]]
  for(let i=0;(i+1)*2.6<=l;i++){
   const s=(i+.5)*2.6,x=a[0]+u[0]*s,z=a[1]+u[1]*s
   if(c.buses.some(q=>len(q,[x,z])<8))continue
   cajones.push([[x-u[0]*1.3-v[0]*2.3,z-u[1]*1.3-v[1]*2.3],[x-u[0]*1.3+v[0]*2.3,z-u[1]*1.3+v[1]*2.3]])
   cupos.push(cupo(x,z,atan2(-v[0],v[1]),{ocupado:(i*29+round(abs(x+z))*17)%23<12}))
  }
 }
 if(cupos.length)parqueaderos.push({id:'colegio.'+c.id,suelo:.2,cupos})
}
// Colisión de lo que no es edificio ni reja.
function murosInstitucionales(id,poner){
 for(const c of colegios){
  for(const [x,z,f] of c.buses)if(celdaDe([x,z])===id)poner(x,z,...BUS,f)
  for(const e of c.extras){
   const [a,b]=e.p,m=mix(a,b,.5),f=atan2(b[1]-a[1],b[0]-a[0])
   if(celdaDe(m)!==id)continue
   if(e.t==='gradas')poner(...m,len(a,b),2.6,f)
   if(e.t==='rotuloSantaMaria')poner(...m,len(a,b),.45,f)
   if(e.t==='totem')poner(...a,1.3,.5,f)
   if(e.t==='piedra')poner(...m,len(a,b),1,f)
   if(e.t==='portadaIragua'){const l=len(a,b);poner(...mix(a,b,1+2.85/l),4.7,2.4,f);poner(...mix(a,b,-1.3/l),1.6,.5,f)}
   if(e.t==='tanque')poner(...a,4,4,f)
   if(e.t==='marquesina')for(const [u,v] of e.cuerpos)poner(...mix(a,b,(u+v)/2),len(a,b)*(v-u),e.fondo*.7,f)
   if(e.t==='rotulo'&&e.suelto)poner(...m,len(a,b),.35,f)
   if(e.choca)poner(...m,len(a,b),e.choca,f)
  }
 }
}
return {colegios,edificios,sustituye,celdasColegios,prepararCelda,pradoBase,arboladoOnce,cajones,parqueaderos,murosInstitucionales}
}
const norte=crear(colegios,2999200001,'colegiosNorte')
export const {edificios,sustituye,celdasColegios,prepararCelda,pradoBase,arboladoOnce,cajones,parqueaderos,murosInstitucionales}=norte

// ---------- Cubiertas ----------
// Contorno metido d metros, o null si algún lado se voltea.
function metido(p,d){
 const n=p.length,q=[]
 for(let i=0;i<n;i++){
  const a=borde(p.at(i-1),p[i]),b=borde(p[i],p[(i+1)%n]),A=[-a.uz,a.ux],B=[-b.uz,b.ux],k=1+A[0]*B[0]+A[1]*B[1]
  if(k<.25)return null
  q.push([p[i][0]+(A[0]+B[0])*d/k,p[i][1]+(A[1]+B[1])*d/k])
 }
 for(let i=0;i<n;i++){const a=borde(p[i],p[(i+1)%n]),b=q[(i+1)%n];if((b[0]-q[i][0])*a.ux+(b[1]-q[i][1])*a.uz<.2||d>0&&!dentro(p,...q[i]))return null}
 return q
}
const lados=p=>p.map((a,i)=>borde(a,p[(i+1)%p.length]))
// Planta de cuatro lados con el largo por a-b.
const cuatro=p=>len(p[0],p[1])>=len(p[1],p[2])?p:[p[1],p[2],p[3],p[0]]
function* plana(k,ed,p,y){
 k.piso(p,ed.tc,()=>y);yield
 if(k.n<2)return
 const q=metido(p,.28)
 for(const [i,e] of lados(p).entries()){
  k.paño(e,0,e.largo,y-.05,.4,concreto,'solid',.03)
  if(q&&ed.caras[i]===2){const a=q[i],b=q[(i+1)%q.length];k.b.face('solid',[k.punto(a,y),k.punto(b,y),k.punto(b,y+.35),k.punto(a,y+.35)],'#a7a39a');k.b.face('solid',[k.punto(e.q,y+.35),k.punto(e.a,y+.35),k.punto(a,y+.35),k.punto(b,y+.35)],concreto)}
 }
 yield
}
const alero=.55
function* tejado(k,ed,p,y){
 const f=metido(p,-alero)??p
 let d=4.5,q=null
 for(;d>=.8&&!(q=metido(p,d));d-=.35);
 // En plantas muy quebradas queda sólo el faldón del alero.
 if(!q){q=p;d=.4}
 const h=.18+d*.42,claro=ed.tc
 for(let i=0;i<p.length;i++){
  const j=(i+1)%p.length
  k.b.face('solid',[k.punto(f[j],y),k.punto(f[i],y),k.punto(q[i],y+h),k.punto(q[j],y+h)],claro)
  if(k.n===2)k.b.face('solid',[k.punto(f[j],y-.2),k.punto(f[i],y-.2),k.punto(f[i],y),k.punto(f[j],y)],'#77553f')
 }
 if(k.n===2)k.piso(f,'#8b8378',()=>y-.2,'solid',true)
 k.piso(q,claro,()=>y+h);yield
}
function* aguas(k,ed,p,y){
 const [a,b,c,d]=cuatro(p),w=len(b,c),h=min(2.8,w*.17)+.1,E=(s,t)=>{const l=len(s,t);return mix(s,t,-alero/l)}
 const A=E(a,d),D=E(d,a),B=E(b,c),C=E(c,b),m=mix(A,D,.5),n=mix(B,C,.5)
 for(const [r,s] of [[A,B],[C,D]]){const [t,u]=r===A?[m,n]:[n,m];k.b.face('solid',[k.punto(s,y),k.punto(r,y),k.punto(t,y+h),k.punto(u,y+h)],ed.tc);if(k.n===2)k.b.face('solid',[k.punto(r,y-.04),k.punto(s,y-.04),k.punto(u,y+h-.04),k.punto(t,y+h-.04)],'#6f6d68')}
 // Hastiales.
 for(const [r,s,t] of [[d,a,mix(a,d,.5)],[b,c,mix(b,c,.5)]])k.b.face(ed.lad||ed.c.startsWith('#b0')?LAD:'solid',[k.punto(s,y-.05),k.punto(r,y-.05),k.punto(t,y+h-.12)],ed.c,[0,0,w*.5,0,w*.25,h*.5])
 yield
}
function* curva(k,ed,p,y,abierta){
 const [a,b,c,d]=cuatro(p),w=len(b,c),R=w*(ed.flecha??.16),N=k.n===2?10:4,pt=(s,t,i)=>[mix(s,t,i/N),y+R*sin(PI*i/N)]
 for(let i=0;i<N;i++){
  const A=pt(a,d,i),B=pt(b,c,i),C=pt(b,c,i+1),D=pt(a,d,i+1),col=ed.franjas&&i%4>1?'#e8e9ea':ed.tc
  k.b.face('solid',[k.punto(...B),k.punto(...A),k.punto(...D),k.punto(...C)],col)
  if(abierta)k.b.face('solid',[k.punto(...A),k.punto(...B),k.punto(...C),k.punto(...D)],'#9aa0a6')
  else for(const [r,s,z] of [[A,D,mix(a,d,.5)],[C,B,mix(b,c,.5)]])k.b.face('solid',[k.punto(r[0],r[1]),k.punto(z,y-.05),k.punto(s[0],s[1])].reverse(),ed.hastial??'#b9b6ad')
 }
 yield
}
// Bóvedas en fila, atravesadas al lado largo, con el arco de vidrio por la cara que da a la calle.
function* bovedas(k,ed,p,y){
 const [a,b,c,d]=cuatro(p),n=max(1,round(len(a,b)/(ed.paso??5.6))),H=ed.alza??1.5
 if(k.n<2){for(const e of lados(p))k.paño(e,0,e.largo,y,H*.7,ed.tc);k.piso(p,ed.tc,()=>y+H*.7);yield;return}
 const N=6,cara=e=>ed.caras[lados(p).findIndex(q=>len(q.a,e)<.01)],A=cara(a),D=cara(c)
 for(let i=0;i<n;i++){
  const P=(s,t,j)=>[mix(s,t,(i+j/N)/n),y+H*sin(PI*j/N)]
  for(let j=0;j<N;j++){
   const q=P(a,b,j),r=P(a,b,j+1),s=P(d,c,j),t=P(d,c,j+1),bq=k.punto(q[0],y),br=k.punto(r[0],y),bs=k.punto(s[0],y),bt=k.punto(t[0],y)
   k.b.face('solid',[k.punto(...r),k.punto(...q),k.punto(...s),k.punto(...t)],ed.tc)
   // En las puntas el arco toca su base y el gajo es un triángulo: con dos puntos iguales la normal da cero y sale negro.
   const gajo=(v,...l)=>k.b.face(v===2?'glass':'solid',l.filter((p,i)=>{const o=l[(i+1)%4];return hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2])>1e-4}),v===2?'#2c3338':ed.c)
   gajo(A,br,bq,k.punto(...q),k.punto(...r));gajo(D,bs,bt,k.punto(...t),k.punto(...s))
  }
  yield
 }
}
function* piramide(k,ed,p,y){const m=centro(p),f=metido(p,-alero)??p;for(let i=0;i<f.length;i++)k.b.face('solid',[k.punto(f[(i+1)%f.length],y),k.punto(f[i],y),k.punto(m,y+(ed.cima??3))],i%2||ed.liso?ed.tc:'#d8d8d4');yield}

// ---------- Fachadas ----------
function* fachada(k,ed,e,y,i,frente){
 const L=e.largo,h=ed.h,q=ed.q,P=h/q,m=k.n?'glass':'solid',cerca=k.n===2,cara=ed.caras[i]
 if(L<2.4||!cara||ed.v==='ciego')return
 if(cara===2&&k.n&&chapinero.fachadas[ed.v]){yield* chapinero.fachadas[ed.v](k,ed,e,y);return}
 if(cara===1||!k.n){
  // Hacia el campus y de lejos: mismo ritmo de pisos, una ventana corrida por piso.
  if(k.n<2)return
  if(ed.v==='alta'||ed.v==='coliseo')k.paño(e,.5,L-.5,y+h-2.4,1.4,vidrio,m,.035)
  else if(!['ranura','porteria','esquina','portico','capilla'].includes(ed.v))for(let f=0;f<q;f++)k.paño(e,.6,L-.6,y+f*P+P*.36,min(1.5,P*.42),ed.v==='persiana'?'#33488a':ed.v==='obra'?'#4b4640':vidrio,ed.v==='persiana'||ed.v==='obra'?'solid':m,.035)
  yield;return
 }
 const banda=(a,H,c=vidrio,ma=m,s=.035,u=.5)=>k.paño(e,u,L-u,a,H,c,ma,s)
 // Parteluces repartidos.
 const palos=(a,H,paso,w=.07,c=hierro,s=.075,u=.5)=>{const n=max(1,round((L-2*u)/paso));for(let j=0;j<=n;j++){const x=u+(L-2*u)*j/n;k.paño(e,max(0,x-w/2),min(L,x+w/2),a,H,c,'solid',s)}}
 if(ed.v==='aulas'||ed.v==='cinta')for(let f=0;f<q;f++){
  const g=y+f*P+(ed.v==='cinta'?P*.42:1),H=min(P-g+y+f*P-.35,ed.v==='cinta'?1.5:1.45)
  if(H<.5)continue
  if(!cerca||ed.v==='cinta'){banda(g,H);if(cerca)palos(g,H,ed.paso??1.6)}
  else{const n=max(1,round((L-1)/3.4)),w=(L-1)/n;for(let j=0;j<n;j++){const a=.5+j*w+.35,b=.5+(j+1)*w-.35;k.paño(e,a,b,g,H,vidrio,'glass',.035);k.paño(e,(a+b)/2-.035,(a+b)/2+.035,g,H,hierro,'solid',.07);k.paño(e,a-.06,b+.06,g-.13,.13,concreto,'solid',.12)}}
  if(cerca&&f)k.paño(e,0,L,y+f*P-.12,.24,concreto,'solid',.05)
  yield
 }
 else if(ed.v==='alta'){banda(y+h-2.1,1.3);if(cerca){palos(y+h-2.1,1.3,2.2);const n=max(1,round(L/7));for(let j=0;j<=n;j++){const x=L*j/n;k.paño(e,max(0,x-.25),min(L,x+.25),y,h-.3,concreto,'solid',.1)}}yield}
 else if(ed.v==='coliseo'){
  // Nave de paneles grises con ventanal alto y visera tostada.
  banda(y+h*.5,1.6,'#6b3a2a');if(k.n){const a=.5,b=L-.5,r=desde(e,a,1.7),s=desde(e,b,1.7),t=desde(e,a,.1),u=desde(e,b,.1),H=y+h*.5+1.6;k.b.face('solid',[k.punto(s,H),k.punto(r,H),k.punto(t,H+1.6),k.punto(u,H+1.6)],'#6e4c3f');k.b.face('solid',[k.punto(r,H),k.punto(s,H),k.punto(u,H+1.6),k.punto(t,H+1.6)],'#54392f')}
  if(cerca){palos(y+h*.5,1.6,2.4);palos(y,h-.4,1.2,.03,'#8d8878',.02,0)}yield
 }
 else if(ed.v==='persiana'){
  const c='#33488a';k.paño(e,.2,L-.2,y+h-2.6,2.2,c,'solid',.05);if(k.n){const n=round(L/(cerca?.7:2));for(let j=0;j<=n;j++){const x=.2+(L-.4)*j/n;k.paño(e,max(.1,x-.06),min(L-.1,x+.06),y+h-2.6,2.2,'#6f86c4','solid',.12)}}yield
 }
 else if(ed.v==='brise'){
  // Losas blancas, vidrio retirado y parasoles verticales que no van de lado a lado.
  for(let f=0;f<q;f++){
   const g=y+f*P;k.paño(e,.3,L-.3,g+.75,P-1.15,'#3d484c',m,.03);k.paño(e,0,L,g+P-.42,.5,ed.c,'solid',.55)
   if(k.n){const a=desde(e,0,.55),b=desde(e,L,.55);k.piso([desde(e,L,0),b,a,desde(e,0,0)].reverse(),ed.c,()=>g+P+.08);k.piso([desde(e,L,0),b,a,desde(e,0,0)].reverse(),'#aaa89f',()=>g+P-.42,'solid',true)}
   if(k.n){const n=round(L/(cerca?1.15:2.6));for(let j=0;j<n;j++){const x=L*(j+.5)/n+(f%2?.3:0),corto=(j*7+f*3)%5===0;if(corto&&cerca)continue;k.paño(e,x-.16,min(L,x+.16),g+.5,P-.9,ed.c,'solid',.5);if(cerca){const r=desde(e,x-.16,.5),s=desde(e,x-.16,.05),t=desde(e,x+.16,.5),u=desde(e,x+.16,.05),A=g+.5,B=g+P-.42;for(const [v,w] of [[s,r],[t,u]])k.b.face('solid',[k.punto(w,A),k.punto(v,A),k.punto(v,B),k.punto(w,B)],'#c9c7bf')}}}
   yield
  }
 }
 else if(ed.v==='balcon'){
  for(let f=0;f<q;f++){
   const g=y+f*P;k.paño(e,0,L,g+P-.7,.9,f===q-1?ed.c2:ed.c2,'solid',.06)
   if(!k.n||!cerca)banda(g+.95,1.4)
   else{const n=max(1,round((L-1)/4.2)),w=(L-1)/n;for(let j=0;j<n;j++){const a=.5+j*w+.7,b=.5+(j+1)*w-.7;k.paño(e,a,b,g+.95,1.4,vidrio,'glass',.035);for(const t of [0,.33,.66,1])k.paño(e,a+(b-a)*t-.05,a+(b-a)*t+.05,g+.95,1.4,blanco,'solid',.08);k.paño(e,a-.1,b+.1,g+.82,.13,blanco,'solid',.12)}}
   yield
  }
 }
 else if(ed.v==='obra'){
  // Edificio a medio hacer: vanos sin ventana y arranques de columna con los hierros a la vista.
  const n=max(1,round(L/6));for(let j=0;j<n;j++)for(const f of [0,1])k.paño(e,L*(j+.2)/n,L*(j+.8)/n,y+f*h/2+1,h/2-1.8,'#4b4640','solid',.03)
  for(let j=0;j<n;j++){const p=desde(e,L*j/n+.3,-.4);k.rod(p,p,y,y+h+.4,.28,'#9d978b');if(cerca)for(const [a,b] of [[-.18,0],[.18,0],[0,.18],[0,-.18]]){const s=[p[0]+a,p[1]+b];k.rod(s,s,y+h+.3,y+h+1.7,.025,'#54423a')}}
  yield
 }
 else if(ed.v==='portico'){const n=max(1,round(L/4));for(let j=0;j<n;j++)k.paño(e,L*(j+.18)/n,L*(j+.82)/n,y+.1,3.1,'#3a322e','solid',.03);if(cerca)k.paño(e,0,L,y+3.6,.3,concreto,'solid',.12);banda(y+h-1.7,1);yield}
 else if(ed.v==='cervantes'){
  // Bloque del letrero: vidrio retirado abajo, banda de ladrillo, ventanal corrido y remate de paneles blancos.
  const n=round(L/4.9),g=y+4.4
  k.paño(e,0,L,y,4.4,'#343b3d',m,.03);k.paño(e,0,L,g+2.85,1.75,'#59676b',m,.03);k.paño(e,0,L,y+h-2.4,2.75,'#e4e6e6','solid',.12)
  for(let j=0;j<=n;j++){const x=L*j/n;k.paño(e,max(0,x-.2),min(L,x+.2),y,h-2.4,'#8d887d','solid',.16)}
  if(cerca){for(let x=1.2;x<L;x+=1.2)k.paño(e,x-.04,x+.04,g+2.85,1.75,'#3b3f40','solid',.06);for(let x=1.65;x<L;x+=1.65)k.paño(e,x-.02,x+.02,y+h-2.4,2.75,'#b9bcbb','solid',.135)}
  yield
 }
 // Coliseo del Lincoln: puertas de vidrio, vitral de colores y losa volada.
 else if(ed.v==='lincoln'){
  if(ed.p.some((a,j)=>ed.caras[j]===2&&len(a,ed.p[(j+1)%ed.p.length])>L+.1))return // sólo el frente
  const a=L*.36,b=L*.63,w=(b-a)/7
  k.paño(e,a,b,y+.1,2.8,'#3c484d',m,.04);k.paño(e,a-.4,b+.4,y+2.9,.55,concreto,'solid',.12)
  for(let i=0;i<7;i++)k.paño(e,a+i*w,a+(i+1)*w-.1,y+3.5,2.3,['#7b5a86','#c98a3f','#3f7f8c','#d2b04a','#8d4a52','#4f8a5d','#3d5f9a'][i],m,.05)
  if(cerca)for(let i=0;i<=7;i++)k.paño(e,a+i*w-.05,a+i*w+.05,y+.1,2.8,blanco,'solid',.09)
  {const q=(u,v)=>desde(e,u,v),A=q(-.6,1.7),B=q(L+.6,1.7),C=q(L+.6,0),D=q(-.6,0),t=y+h,g=t-.55;k.b.face('solid',[k.punto(D,t),k.punto(A,t),k.punto(B,t),k.punto(C,t)].reverse(),concreto);k.b.face('solid',[k.punto(D,g),k.punto(A,g),k.punto(B,g),k.punto(C,g)],'#8f8c84');k.b.face('solid',[k.punto(B,g),k.punto(A,g),k.punto(A,t),k.punto(B,t)],'#aeb0ab')}
  yield
 }
 // Alas de Victor Schmid en el Helvetia: pañete ocre, ventanas altas entre pilastras y viga de madera bajo el alero.
 else if(ed.v==='schmid'){
  const n=max(1,round(L/2.7)),w=(L-.8)/n,H=min(1.45,h*.36),g=y+h-H-.55
  if(!cerca)banda(g,H,'#3d3a33')
  else for(let j=0;j<n;j++){const a=.4+j*w+.28,b=.4+(j+1)*w-.28;k.paño(e,a,b,g,H,'#3f4644','glass',.02);k.paño(e,(a+b)/2-.05,(a+b)/2+.05,g,H,'#5b4030','solid',.06)}
  if(k.n)k.paño(e,0,L,y+h-.42,.26,'#5b4030','solid',.16);if(cerca)k.paño(e,0,L,y-.3,.85,'#a08a68','cement',.05)
  yield
 }
 // Edificio nuevo del Helvetia: volúmenes forrados en lámina acanalada, casi ciegos a la avenida.
 else if(ed.v==='lamina'){
  if(cerca)palos(y,h-.1,.9,.1,'#9aa1a5',.05,0);k.paño(e,0,L,y+h*.52,.12,'#858c90','solid',.07);k.paño(e,L*.62,L*.9,y+h*.62,h*.22,vidrio,m,.08)
  yield
 }
 // Gimnasio del Alvernia: ladrillo con ventanas altas y un extremo enchapado en piedra verde.
 else if(ed.v==='alvernia'){
  const a=ed.verde?0:L*.72,b=ed.verde?L*.28:L;if(L>30){k.paño(e,a,b,y,h,'#6f8478','cement',.06);for(let i=0;i<4;i++){const u=(ed.verde?L*.32:L*.03)+i*L*.17;k.paño(e,u,u+L*.11,y+h-2.6,.8,vidrio,m,.05)}}
  yield
 }
 // Marymount: base de piedra y vidrio con una franja alta de lámina perforada.
 else if(ed.v==='marymount'){
  k.paño(e,L*.3,L*.72,y+.2,h-4.2,'#5d757a',m,.05);k.paño(e,-.2,L+.2,y+h-3.7,3.7,'#c3c7c7','solid',.3)
  if(cerca){palos(y+.2,h-4.2,3,.08,blanco,.09,L*.3);for(let g=y+h-3.2;g<y+h-.3;g+=.6)k.paño(e,-.2,L+.2,g,.05,'#a4a9a9','solid',.32)}
  yield
 }
 // Frente de bóvedas: ventana corrida baja y dintel de concreto; el arco lo pone la cubierta.
 else if(ed.v==='bovedas'){
  k.paño(e,.4,L-.4,y+.9,h-1.7,'#59636a',m,.04);k.paño(e,0,L,y+h-.65,.65,concreto,'solid',.1)
  if(cerca){const n=max(1,round(L/(ed.paso??5.6)));for(let j=0;j<=n;j++){const x=L*j/n;k.paño(e,max(0,x-.22),min(L,x+.22),y,h,concreto,'solid',.14)}for(const g of [.3,.55])k.paño(e,.4,L-.4,y+.9+(h-1.7)*g,.05,blanco,'solid',.07)}
  yield
 }
 // Hastial de capilla: un vitral angosto y alto.
 else if(ed.v==='capilla'){if(L<18){const u=L/2;k.paño(e,u-.75,u+.75,y+2.6,h-3,'#3d464b',m,.05);if(cerca)for(const x of [-.75,-.25,.25,.75])k.paño(e,u+x-.05,u+x+.05,y+2.6,h-3,'#8b8f90','solid',.09)}yield}
 else if(ed.v==='ranura'){for(const x of [L*.12,L*.88])if(L>8){k.paño(e,x-.7,x+.7,y+1,h-2,'#8f9a9b',m,.05);if(cerca)for(let g=y+3;g<y+h-1;g+=2.4)k.paño(e,x-.8,x+.8,g,.35,ed.c,'solid',.09)}yield}
 else if(ed.v==='porteria'){k.paño(e,.6,L*.3,y+.8,1.5,vidrio,m,.04);k.paño(e,L*.62,L*.86,y+.1,2.4,'#24282a',m,.04);yield}
 else if(ed.v==='esquina'){for(const x of [0,L*.28,L*.66,L]){const a=max(0,x-.2),b=min(L,x+.2);k.paño(e,a,b,y,h,concreto,'solid',.05)}k.paño(e,0,L,y+h-.6,.3,concreto,'solid',.06);if(L>5){k.paño(e,L*.36,L*.56,y+1,1.5,vidrio,m,.05);k.paño(e,L*.76,L*.88,y+.05,2.3,'#22201f','solid',.05)}yield}
 if(frente&&k.n&&!['porteria','esquina','portico'].includes(ed.v)){const u=L/2;k.paño(e,u-1.4,u+1.4,y+.02,2.6,'#2d3335','solid',.13);if(cerca){k.paño(e,u-1.6,u+1.6,y+2.62,.2,concreto,'solid',.5);k.paño(e,u-.04,u+.04,y+.02,2.6,'#8d9292','solid',.16)}yield}
}
function* edificio(k,ed){
 const p=ed.p,y=k.altura(...(ed.base??ed.cota??centro(p)))+.18,L=lados(p),mayor=L.reduce((a,e)=>e.largo>a.largo?e:a),hondo=max(1.4,...p.map(q=>y-k.altura(...q)+.5)),claro=ed.lad||ed.c.startsWith('#b0')||ed.c==='#a39d8c'
 // De lejos sólo quedan los volúmenes grandes de los colegios ligeros, sin las caras tapadas.
 if(!k.n&&ed.ligero&&(superficie(p)<130||ed.h<3.4))return
 const cuad=p.length===4,t=cuad||ed.t==='teja'||ed.t==='plana'||ed.ligero&&ed.t==='piramide'||chapinero.cubiertas[ed.t]?ed.t:'plana'
 for(const [i,e] of L.entries()){
  if(e.largo<.02||k.n<2&&ed.ligero&&!ed.caras[i])continue
  k.paño(e,0,e.largo,y-hondo,ed.h+hondo,ed.c,claro&&ed.c!=='#a39d8c'?LAD:'solid');yield
  yield* fachada(k,ed,e,y,i,e===mayor&&hondo<2)
 }
 yield* ({plana,teja:tejado,aguas,curva,piramide,bovedas,...chapinero.cubiertas})[t](k,ed,p,y+ed.h)
 // Lucernario sobre el corredor de cada pabellón.
 if(ed.lucarna&&k.n){const [a,b]=[mix(mayor.a,centro(p),.75),mix(mayor.q,centro(p),.75)];k.prisma(horario([desde(borde(a,b),0,-1),desde(borde(a,b),0,1),desde(borde(a,b),len(a,b),1),desde(borde(a,b),len(a,b),-1)]),y+ed.h,.9,'#7e989a','#9fb6b8');yield}
}

// ---------- Suelos, pistas y corredores cubiertos ----------
// Piso para media distancia y lejos: ground() parte todo a 7,8 m y allá no hace falta.
function* losa(k,q,h,c,m,paso=k.n?17:30){
 const cola=k.T.ShapeUtils.triangulateShape(q.map(p=>new k.T.Vector2(...p)),[]).map(t=>t.map(i=>q[i]))
 while(cola.length){
  const t=cola.pop(),l=t.map((p,i)=>len(p,t[(i+1)%3])),j=l.indexOf(max(...l))
  if(l[j]>paso){const a=t[j],b=t[(j+1)%3],d=t[(j+2)%3],o=mix(a,b,.5);cola.push([a,o,d],[o,b,d]);continue}
  if((t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[1][1]-t[0][1])*(t[2][0]-t[0][0])>0)t.reverse()
  k.b.face(m,t.map(a=>k.pos(a,h+k.cota(a))),c,t.flatMap(([x,z])=>[(x%32)/2,(z%32)/2]))
 }
 yield
}
function* cinta(k,p,w,h,c,m){
 for(let i=1;i<p.length;i++){
  if(k.n<2){const e=borde(p[i-1],p[i]);if(e.largo>.1)yield* losa(k,[desde(e,0,-w/2),desde(e,e.largo,-w/2),desde(e,e.largo,w/2),desde(e,0,w/2)],h+.02,c,m);continue}
  const [a,b]=[p[i-1],p[i]],n=ceil(len(a,b)/8);for(let j=0;j<n;j++)k.strip(mix(a,b,j/n),mix(a,b,(j+1)/n),w,h,c,m,true)
  if(i<p.length-1&&w>2)k.ground(Array.from({length:10},(_,q)=>[b[0]+w/2*cos(q*PI/5),b[1]+w/2*sin(q*PI/5)]),h-.002,c,m,true)
  yield
 }
}
function* anillo(k,[r,w,c,carriles]){
 const p=horario(r),d=t=>p.map((_,i)=>{const a=borde(p.at(i-1),p[i]),b=borde(p[i],p[(i+1)%p.length]),x=-(a.uz+b.uz),z=a.ux+b.ux,k=t/max(.5,(x*x+z*z)/2);return [p[i][0]+x*k,p[i][1]+z*k]}),q=d(w)
 if(k.n<2){for(let i=0;i<p.length;i++){const j=(i+1)%p.length;yield* losa(k,[p[i],p[j],q[j],q[i]],.22,c,'solid')}return}
 for(let i=0;i<p.length;i++){const j=(i+1)%p.length,n=ceil(len(p[i],p[j])/8);for(let t=0;t<n;t++)k.ground([mix(p[i],p[j],t/n),mix(p[i],p[j],(t+1)/n),mix(q[i],q[j],(t+1)/n),mix(q[i],q[j],t/n)],.2,c,'solid',true);if(i%6===5)yield}
 yield
 for(let l=0;l<=carriles&&carriles;l++){const o=d(.1+(w-.2)*l/carriles);for(let i=0;i<o.length;i++){const a=o[i],b=o[(i+1)%o.length],n=ceil(len(a,b)/8);for(let t=0;t<n;t++)k.strip(mix(a,b,t/n),mix(a,b,(t+1)/n),.07,.228,'#e4dcd3','solid',true)}yield}
}
const LISAS={voley:'#6f7072',juego:null}
function* canchaPropia(k,[t,q]){
 const [a,b,c,d]=cuatro(q),P=(u,v)=>mix(mix(a,b,u),mix(d,c,u),v),L=len(a,b),W=len(b,c)
 if(LISAS[t])k.ground(q,.21,LISAS[t],'solid',true)
 if(!k.n)return
 const linea=(...s)=>{const A=P(s[0],s[1]),B=P(s[2],s[3]),n=ceil(len(A,B)/8);for(let i=0;i<n;i++)k.strip(mix(A,B,i/n),mix(A,B,(i+1)/n),.08,.235,blanco,'solid',true)}
 for(const s of [[.04,.05,.96,.05],[.04,.95,.96,.95],[.04,.05,.04,.95],[.96,.05,.96,.95],[.5,.05,.5,.95]])linea(...s)
 yield
 if(t==='voley'){for(const v of [.02,.98])k.segment(P(.5,v),0,P(.5,v),2.4,.05,hierro,true);k.segment(P(.5,.02),2.35,P(.5,.98),2.35,.03,blanco,true);k.segment(P(.5,.02),1.4,P(.5,.98),1.4,.02,blanco,true)}
 else for(const u of [.04,.96]){const v=1.5/W;k.segment(P(u,.5-v),0,P(u,.5-v),2,.06,blanco,true);k.segment(P(u,.5+v),0,P(u,.5+v),2,.06,blanco,true);k.segment(P(u,.5-v),2,P(u,.5+v),2,.06,blanco,true)}
 yield
}
// A media distancia y de lejos: el piso liso y, a media, los trazos principales.
const PISO={futsalRoja:'#a8473d',futsalVerde:'#7d6850',sintetica:'#3f6b3c',arcilla:'#b5683f',dura:'#8aa8ba',colegio:'#6f8a7a',asfalto:'#77787a',azul:'#5c6892',voley:'#6f7072'}
function* canchaLejos(k,[t,q],ligera){
 const [a,b,c,d]=cuatro(q)
 if(PISO[t])yield* losa(k,q,.23,PISO[t],'solid')
 if(k.n&&(t==='futbol'||t==='juego'&&!ligera))for(const [x,z] of [[a,b],[b,c],[c,d],[d,a],[mix(a,b,.5),mix(d,c,.5)]]){const e=borde(x,z);yield* losa(k,[desde(e,0,-.07),desde(e,e.largo,-.07),desde(e,e.largo,.07),desde(e,0,.07)],.25,blanco,'solid',ligera?40:undefined)}
}
function* corredor(k,[l,w,h,c],ligero){
 for(let i=1;i<l.length;i++){
  const e=borde(l[i-1],l[i]),n=ceil(e.largo/(k.n===2?ligero?14:9:k.n&&!ligero?9:30))
  for(let j=0;j<n;j++){
   const u=e.largo*j/n,v=e.largo*(j+1)/n,y=k.altura(...desde(e,(u+v)/2))+.15
   k.prisma([desde(e,u,-w/2),desde(e,v,-w/2),desde(e,v,w/2),desde(e,u,w/2)],y+h,.22,c)
   if(k.n===2)for(const s of [-1,1]){const p=desde(e,u+.3,s*(w/2-.3));k.rod(p,p,y-.4,y+h,.09,'#7b7a74')}
   yield
  }
 }
}

// ---------- Letreros en vector y piezas propias de cada portería ----------
// Plano de letrero: o es su centro abajo; x va a la derecha de quien lo mira desde afuera. alza(p) da la cota.
function plano(k,o,[nx,nz],salida,base){
 const P=(x,y,d=0)=>[o[0]+nz*x+nx*(salida+d),base(y),o[1]-nx*x+nz*(salida+d)]
 const cara=(pts,c,d=0,m='solid',uv)=>{const s=pts.reduce((t,[x,y],i)=>{const [u,v]=pts[(i+1)%pts.length];return t+x*v-y*u},0);const q=s<0?pts.slice().reverse():pts;k.b.face(m,q.map(([x,y])=>P(x,y,d)),c,uv?q.flatMap(([x,y])=>[x*.5,y*.5]):undefined)}
 const trazo=(l,w,c,d=0)=>{for(let i=1;i<l.length;i++){const [a,b]=l[i-1],[x,y]=l[i],L=hypot(x-a,y-b);if(L<1e-6)continue;const u=-(y-b)/L*w/2,v=(x-a)/L*w/2,s=(x-a)/L*w*.22,t=(y-b)/L*w*.22;cara([[a-s+u,b-t+v],[a-s-u,b-t-v],[x+s-u,y+t-v],[x+s+u,y+t+v]],c,d+(i%3)*.002)}}
 return {cara,trazo}
}
const arco=(x,y,rx,ry,a,b,n=12)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+rx*cos(t),y+ry*sin(t)]})
// «Santa María» en cursiva suelta, trazada mirando el letrero: [avance, trazos]. Altura de la minúscula: 1.
const a_=[1.08,[[[.76,.86],[.52,1],[.22,.84],[.07,.45],[.2,.08],[.42,.04],[.66,.34],[.8,1]],[[.8,1],[.72,.3],[.8,.04],[1.02,.1]]]]
const santa=[
 [1.2,[[[1.05,1.5],[.86,1.72],[.52,1.72],[.3,1.5],[.36,1.22],[.68,.98],[.88,.7],[.82,.28],[.5,.02],[.14,.04],[-.02,.22]]]],a_,
 [1,[[[.14,1],[.04,0]],[[.08,.56],[.34,.94],[.58,1],[.68,.84],[.62,.2],[.7,.02],[.88,.08]]]],
 [.72,[[[.36,1.5],[.2,.34],[.26,.06],[.46,.02],[.62,.12]],[[.02,1],[.62,1.04]]]],a_,[.62,[]],
 [1.62,[[[-.04,0],[.3,1.7]],[[.3,1.7],[.6,.42]],[[.6,.42],[1.22,1.72]],[[1.22,1.72],[1.24,.2],[1.32,.02],[1.5,.08]]]],a_,
 [.74,[[[.14,1],[.04,0]],[[.09,.56],[.3,.92],[.5,1.02],[.66,.92]]]],
 [.5,[[[.18,1],[.1,.2],[.18,.02],[.36,.08]],[[.2,1.32],[.46,1.62]]]],a_
]
// Pasa una curva por los puntos del trazo; los de dos puntos quedan rectos.
const suave=l=>l.length<3?l:l.slice(1).flatMap((b,i)=>{const a=l[i],p=l[i-1]??a,q=l[i+2]??b;return [.25,.5,.75,1].map(t=>[0,1].map(k=>.5*(2*a[k]+(b[k]-p[k])*t+(2*p[k]-5*a[k]+4*b[k]-q[k])*t*t+(3*a[k]-p[k]-3*b[k]+q[k])*t**3)))}).toSpliced(0,0,l[0])
function rotuloSanta(pl,x,y,s,c){
 // Cruz de brazos curvos dentro del aro.
 const R=1.55*s,X=x+R,Y=y+.86*s
 pl.trazo(arco(X,Y,R,R,0,360,28),.13*s,c)
 for(let i=0;i<4;i++)for(const g of [-1,1]){const f=i*PI/2,q=[[.16,.16],[.4,.2],[.66,.3],[.93,.45]].map(([u,v])=>[X+R*(u*cos(f)-g*v*sin(f)),Y+R*(u*sin(f)+g*v*cos(f))]);pl.trazo(suave(q),.13*s,c)}
 let u=x+2*R+.75*s
 for(const [w,l] of santa){for(const t of l)pl.trazo(suave(t).map(([a,b])=>[u+(a+b*.12)*s,y+b*s]),.17*s,c,.002);u+=w*1.06*s}
}
// Mayúsculas de palo del letrero del Calasanz, altura 1.
const C_=[.92,[arco(.44,.5,.4,.46,48,312)]],O_=[1,[arco(.46,.5,.42,.46,0,360,18)]],G_=[1,[[...arco(.46,.5,.42,.46,48,360),[.88,.5],[.54,.5]]]],L_=[.72,[[[.06,1],[.06,.05],[.6,.05]]]],E_=[.76,[[[.62,.95],[.06,.95],[.06,.05],[.62,.05]],[[.06,.52],[.54,.52]]]],
 I_=[.3,[[[.08,1],[.08,0]]]],A_=[.94,[[[.02,0],[.44,1],[.86,0]],[[.18,.32],[.7,.32]]]],S_=[.8,[[...arco(.36,.74,.28,.22,30,250,9),...arco(.36,.27,.32,.23,70,-150,10)]]],N_=[.92,[[[.06,0],[.06,1],[.74,0],[.74,1]]]],Z_=[.8,[[[.04,.95],[.66,.95],[.04,.05],[.68,.05]]]],
 B_=[.84,[[[.06,0],[.06,1]],[[.06,.95],[.36,.95],...arco(.36,.74,.24,.21,90,-90,7),[.06,.53]],[[.36,.53],...arco(.38,.29,.28,.24,90,-90,7),[.06,.05]]]],T_=[.8,[[[.02,.95],[.74,.95]],[[.38,.95],[.38,0]]]],Á_=[.94,[...A_[1],[[.42,1.14],[.58,1.32]]]],_=[.42,[]]
const calasanz=[C_,O_,L_,E_,G_,I_,O_,_,C_,A_,L_,A_,S_,A_,N_,Z_,_,B_,O_,G_,O_,T_,Á_]
// Minúsculas de palo para los letreros corridos: [avance, trazos], con la mayúscula de altura 1.
const o_=(x,a=0,b=360,n=10)=>arco(x,.34,.27,.32,a,b,n),jota=[[.16,.68],[.16,-.1],[.06,-.26],[-.04,-.26]],letra={' ':[.35,[]],...Object.fromEntries(Object.entries({A:A_,Ó:[1,[...O_[1],[[.4,1.12],[.56,1.3]]]],O:O_,E:E_,S:S_,I:I_,T:T_,Z:Z_,N:N_})),R:[.86,[[[.06,0],[.06,1]],[[.06,.95],[.36,.95],...arco(.36,.72,.26,.23,90,-90,7),[.06,.49]],[[.36,.49],[.72,0]]]],Y:[.84,[[[.04,1],[.4,.5],[.76,1]],[[.4,.5],[.4,0]]]],V:[.86,[[[.02,1],[.41,0],[.8,1]]]],D:[.92,[[[.06,0],[.06,1]],[[.06,.95],[.34,.95],...arco(.34,.5,.42,.45,90,-90,8),[.06,.05]]]],P:[.8,[[[.06,0],[.06,1]],[[.06,.95],[.36,.95],...arco(.36,.7,.26,.25,90,-90,7),[.06,.45]]]],U:[.88,[[[.06,1],[.06,.34],...arco(.4,.36,.34,.32,180,360,8),[.74,1]]]],
 j:[.3,[jota,[[.16,.84],[.16,.98]]]],m:[1.02,[[[.12,.68],[.12,0]],[[.12,.44],[.26,.64],[.42,.64],[.52,.48],[.52,0]],[[.52,.44],[.66,.64],[.82,.64],[.92,.48],[.92,0]]]],b:[.74,[o_(.38),[[.1,1],[.1,0]]]],p:[.74,[o_(.38),[[.1,.68],[.1,-.3]]]],u:[.7,[[[.12,.68],[.12,.2],[.24,.04],[.44,.04],[.58,.22]],[[.58,.68],[.58,0]]]],y:[.62,[[[.04,.68],[.31,.02]],[[.58,.68],[.24,-.28],[.06,-.28]]]],ñ:[.7,[[[.12,.68],[.12,0]],[[.12,.44],[.26,.64],[.46,.64],[.58,.48],[.58,0]],[[.18,.84],[.3,.92],[.42,.84],[.54,.92]]]],
 1:[.5,[[[.1,.8],[.28,1],[.28,0]]]],2:[.68,[[...arco(.32,.72,.26,.25,170,-20,8),[.06,.05],[.6,.05]]]],7:[.64,[[[.04,.95],[.58,.95],[.2,0]]]],5:[.68,[[[.56,.95],[.14,.95],[.1,.55],...arco(.3,.33,.28,.29,120,-150,9)]]],4:[.7,[[[.46,0],[.46,1],[.04,.28],[.64,.28]]]],º:[.4,[arco(.2,.8,.13,.16,0,360,8)]],'-':[.44,[[[.06,.42],[.36,.42]]]],L:[.68,[[[.08,1],[.08,.04],[.6,.04]]]],B:[.8,B_[1]],C:[.86,C_[1]],G:[.96,G_[1]],Á:[.9,Á_[1]],M:[1.05,[[[.08,0],[.08,1],[.5,.3],[.92,1],[.92,0]]]],z:[.6,[[[.06,.66],[.5,.66],[.06,.03],[.52,.03]]]],
 i:[.28,[[[.13,.68],[.13,0]],[[.13,.84],[.13,.98]]]],l:[.28,[[[.13,1],[.13,0]]]],c:[.62,[o_(.34,50,310)]],o:[.7,[o_(.34)]],e:[.68,[[[.08,.36],[.61,.36],...o_(.34,10,315)]]],
 d:[.74,[o_(.34),[[.62,1],[.62,0]]]],g:[.74,[o_(.34),[[.62,.68],[.62,-.1],[.46,-.28],[.14,-.24]]]],r:[.46,[[[.12,.68],[.12,0]],[[.12,.42],[.24,.64],[.42,.66]]]],v:[.62,[[[.04,.68],[.31,.02],[.58,.68]]]],
 a:[.7,[o_(.32),[[.6,.68],[.6,0]]]],n:[.7,[[[.12,.68],[.12,0]],[[.12,.44],[.26,.64],[.46,.64],[.58,.48],[.58,0]]]],t:[.46,[[[.2,.94],[.2,.12],[.3,.03],[.42,.05]],[[.04,.68],[.4,.68]]]],
 s:[.58,[[[.5,.58],[.32,.68],[.12,.6],[.12,.44],[.46,.28],[.48,.12],[.3,.02],[.06,.1]]]],ü:[.7,[[[.12,.68],[.12,.2],[.24,.04],[.44,.04],[.58,.22]],[[.58,.68],[.58,0]],[[.24,.82],[.24,.95]],[[.46,.82],[.46,.95]]]]}
// Un renglón centrado en cx, con base en h, letra de alto a y ancho total W.
function renglon(pl,t,cx,h,a,W,c,g=.15){
 const w=[...t].reduce((q,l)=>q+letra[l][0],0),s=W/w;let u=cx-W/2
 for(const l of t){for(const z of letra[l][1])pl.trazo((z.length>7&&a<.3?z.filter((_,i)=>i%2===0||i===z.length-1):z).map(([p,q])=>[u+p*s,h+q*a]),a*g,c,.004);u+=letra[l][0]*s}
}
// Escudo partido en dos colores, de alto 2s, centrado en (x,y).
function escudo(pl,x,y,s,c,d,z=0){
 const q=(a,b)=>[x+a*s,y+b*s]
 pl.cara([q(-.8,.95),q(0,1),q(0,-1),q(-.72,-.3)],c,z);pl.cara([q(0,1),q(.8,.95),q(.72,-.3),q(0,-1)],d,z)
}
// Normal hacia afuera de un tramo, con base del lado de adentro.
const afuera=(e,m)=>{const f=borde(...e.p),v=desde(f,0,1),n=[v[0]-f.a[0],v[1]-f.a[1]],g=(e.base[0]-m[0])*n[0]+(e.base[1]-m[1])*n[1]>0?-1:1;return [n[0]*g,n[1]*g]}
// Sus mayúsculas propias no cambian las de los letreros de Suba.
const letraSur={...letra,M:[1.04,[[[.06,0],[.06,1],[.49,.3],[.92,1],[.92,0]]]],G:[1,G_[1]],F:[.72,[[[.62,.95],[.06,.95],[.06,0]],[[.06,.52],[.52,.52]]]],É:[.76,[...E_[1],[[.24,1.12],[.42,1.3]]]],Á:[.94,Á_[1]],
 h:[.7,[[[.12,1],[.12,0]],[[.12,.44],[.26,.64],[.46,.64],[.58,.48],[.58,0]]]],Í:[.3,[...I_[1],[[.1,1.12],[.26,1.3]]]],á:[.7,[...letra.a[1],[[.28,.82],[.42,.98]]]],é:[.68,[...letra.e[1],[[.28,.82],[.42,.98]]]]}
// Renglones centrados de letra de palo: [texto, x del centro, base, alto, ancho, color].
function* renglones(pl,lineas,d=.006){
 for(const [t,x,h,a,W,co] of lineas){
  const w=[...t].reduce((q,l)=>q+letraSur[l][0],0),s=W/w;let u=x-W/2
  for(const l of t){for(const z of letraSur[l][1])pl.trazo((z.length>7&&a<.5?z.filter((_,i)=>i%2===0||i===z.length-1):z).map(([p,q])=>[u+p*s,h+q*a]),a*.17,co,d);u+=letraSur[l][0]*s}
  yield
 }
}
// Normal hacia la calle de una pieza del lindero.
const haciaCalle=(e,c)=>{const f=borde(...e.p),m=mix(...e.p,.5),o=e.base??centro(c.lindero),g=(o[0]-m[0])*f.uz-(o[1]-m[1])*f.ux>0?-1:1;return {f,m,g,n:[f.uz*g,-f.ux*g]}}
const piezas={
 // Letrero sobre un muro: x trae renglones [texto, altura, alto, ancho, corrimiento] y placa [ancho, alto, altura, color].
 *rotuloMuro(k,e){
  if(k.n<2&&!e.placa)return
  // Muro suelto de la portería, si el letrero no va sobre un edificio: [alto, color].
  if(e.muro){const f=borde(...e.p);k.prisma(horario([desde(f,0,-.12),desde(f,f.largo,-.12),desde(f,f.largo,.12),desde(f,0,.12)]),k.altura(...e.base)-.4,e.muro[0]+.58,e.muro[1]);yield}
  const m=mix(...e.p,.5),n=afuera(e,m),y=k.altura(...e.base)+.18,pl=plano(k,m,n,e.sale??.1,h=>y+h-k.altura(...m))
  if(e.placa){const [w,h,b,c]=e.placa;pl.cara([[-w/2,b],[w/2,b],[w/2,b+h],[-w/2,b+h]],c,-.03)}
  if(k.n<2)return
  for(const [t,h,a,W,u=0] of e.x){renglon(pl,t,u,h,a,W,e.color,e.grosor);yield}
  if(e.escudo){const [u,h,s,c,d]=e.escudo;escudo(pl,u,h,s,c,d,.004)}
  yield
 },
 // Piedra seca sobre el muro de concreto de la avenida, en el Helvetia.
 *pirca(k,e){
  if(k.n<1)return
  const f=borde(...e.p),L=f.largo,n=ceil(L/(k.n===2?5:12)),c=['#b39468','#a08459','#c0a377','#94794f']
  for(let i=0;i<n;i++){
   const a=L*i/n,b=L*(i+1)/n
   for(const [g,u,v] of [[f,a,b],[borde(f.q,f.a),L-b,L-a]]){if(k.n<2&&(g===f)===!!e.vuelta)continue
    const p=(t,s,h)=>{const q=desde(g,t,s);return k.punto(q,k.altura(...desde(g,t,0))+h)};k.b.face('solid',[p(v,.22,e.z),p(u,.22,e.z),p(u,.22,e.z+e.h),p(v,.22,e.z+e.h)],c[1])
    if(k.n===2&&(g===f)===!e.vuelta)for(let r=0;r<2;r++)for(let t=u+.1+r*.5;t<v-.9;t+=1.15){const j=(floor(t*7)+r*3)%4;k.b.face('solid',[p(t+.85,.25,e.z+.05+r*.45),p(t,.25,e.z+.08+r*.45),p(t+.08,.25,e.z+.4+r*.45),p(t+.78,.25,e.z+.43+r*.45)],c[j])}}
   const p=(t,s)=>{const q=desde(f,t,s);return k.punto(q,k.altura(...desde(f,t,0))+e.z+e.h)};k.b.face('solid',[p(a,-.22),p(b,-.22),p(b,.22),p(a,.22)].reverse(),c[0]);if(i%6===5)yield
  }
  yield
 },
 // Pórtico crema del San Jorge: viga con tejas, celosía alta y postes a los lados de cada vano.
 *porticoSanJorge(k,e){
  const f=borde(...e.p),L=f.largo,y=k.altura(...mix(...e.p,.5))+.1,c='#d9bd8a',q=(a,b,v,w)=>horario([desde(f,a,v),desde(f,b,v),desde(f,b,w),desde(f,a,w)])
  k.prisma(q(-.4,L+.4,-1,1),y+4,.16,'#a8573d');yield
  if(k.n<2)return
  k.prisma(q(0,L,-.15,.15),y+3.65,.35,c);for(const u of e.postes)k.prisma(q(u*L-.18,u*L+.18,-.18,.18),y-.8,4.5,c);yield
  if(e.lamina)for(const [i,g] of [f,borde(f.q,f.a)].entries()){const [a,b]=i?[1-e.lamina[1],1-e.lamina[0]]:e.lamina;k.paño(g,a*L,b*L,y-.6,3.05,c,'solid',.13)}
  for(const [a,b] of e.paneles){const G=[f,borde(f.q,f.a)];for(const [i,g] of G.entries()){const u=i?L-b*L:a*L,v=i?L-a*L:b*L;k.paño(g,u,v,y+2.5,.12,c,'solid',.1);const n=max(2,round((v-u)/1.2));for(let j=0;j<=n;j++){const x=u+(v-u)*j/n;k.paño(g,x-.06,x+.06,y+2.5,1.2,c,'solid',.1)}}}
  yield
 },
 // Portada del Iragua: cubierta azul sobre el portón, caseta con el nombre y columna gris con el escudo.
 *portadaIragua(k,e){
  let f=borde(...e.p);const L=f.largo,m=mix(...e.p,.5),n=afuera(e,m),g=(desde(f,0,1)[0]-f.a[0])*n[0]+(desde(f,0,1)[1]-f.a[1])*n[1]>0?1:-1,y=k.altura(...m)+.12,azul='#1f5fb8'
  const q=(a,b,v,w)=>horario([desde(f,a,v),desde(f,b,v),desde(f,b,w),desde(f,a,w)])
  k.prisma(q(-1,L+1,-1.1,1.1),y+4.5,.35,azul);k.prisma(q(L+.5,L+5.2,-1.2,1.2),y-.8,3.5,'#d4d6d8');yield
  if(k.n<2)return
  k.prisma(q(L+.2,L+5.6,-1.5,1.5),y+2.7,.75,azul);k.prisma(q(-2.1,-.5,-.25,.25),y-.8,4.6,'#8a9096')
  for(const u of [-.3,L+.3]){const p=desde(f,u,0);k.rod(p,p,y-.8,y+4.5,.13,'#767d84')}
  const Y=p=>h=>y+h-k.altura(...p),C=desde(f,L+2.9,1.2*g),E=desde(f,-1.3,.25*g),c=plano(k,C,n,.05,Y(C)),r=(a,b,v,w,co,d=0)=>c.cara([[a,v],[b,v],[b,w],[a,w]],co,d),s=(desde(f,L,0)[0]-desde(f,0,0)[0])*n[1]-(desde(f,L,0)[1]-desde(f,0,0)[1])*n[0]>0?1:-1
  r(...(s>0?[-2.1,-1]:[1,2.1]),.95,2.35,'#2c343a');escudo(c,s>0?-.45:-1.75,1.55,.42,azul,'#7fa8d6',.004);renglon(c,'Aspaen',s>0?.95:-.35,1.62,.42,1.7,'#56606a');renglon(c,'IRAGUA',s>0?1:-.3,1.05,.36,1.6,azul);yield
  escudo(plano(k,E,n,.04,Y(E)),0,2.55,.5,'#a9afb5','#b9bec3');yield
 },
 // Letrero en vector: sobre su propia placa (tablero [abajo, arriba, color]) o pegado a una pared. placa: [abajo, arriba, ancho, x, color].
 *rotulo(k,e,c){
  if(!k.n||k.n<2&&!e.suelto)return
  const {f,m,g,n}=haciaCalle(e,c),L=f.largo,[y0,y1,co]=e.tablero??[0,0]
  if(e.suelto){
   const v=t=>horario([desde(f,0,-t),desde(f,L,-t),desde(f,L,t),desde(f,0,t)]),y=k.altura(...m)
   k.prisma(v(.12),y+y0,y1-y0,co)
   if(y0>.6)for(const u of [.12,.88]){const q=desde(f,L*u);k.rod(q,q,y-.4,y+y0+.1,.07,'#4a4c4c')}
   yield
  }
  if(k.n<2)return
  const pl=plano(k,m,n,e.suelto?.125:e.salida??.06,y=>y)
  if(!e.suelto&&co)pl.cara([[-L/2,y0],[L/2,y0],[L/2,y1],[-L/2,y1]],co)
  if(e.placa){const [a,b,w,x,z]=e.placa;pl.cara([[x-w/2,a],[x+w/2,a],[x+w/2,b],[x-w/2,b]],z,.004)}
  yield* renglones(pl,e.lineas,e.placa?.012:.006)
 },
 // Portería techada: losa sobre postes y cuerpos macizos entre las fracciones u y v del largo.
 *marquesina(k,e,c){
  const {f,m,g}=haciaCalle(e,c),L=f.largo,y=k.altura(...m)+.12,D=e.fondo/2,q=(a,b,v,w)=>horario([desde(f,a,v),desde(f,b,v),desde(f,b,w),desde(f,a,w)])
  k.prisma(q(-.3,L+.3,-D,D),y+e.h-.35,.35,e.c,e.tc??e.c);yield
  for(const [u,v,co] of e.cuerpos){k.prisma(q(L*u,L*v,-D*.7,D*.7),y-.6,e.h+.3,co,co);yield}
  if(k.n<2)return
  k.piso(q(-.3,L+.3,-D,D),'#8f8d86',()=>y+e.h-.36,'solid',true)
  for(let i=0;i<=e.postes;i++)for(const v of [-1,1]){const p=desde(f,L*i/(e.postes||1),v*(D-.35));k.rod(p,p,y-.4,y+e.h-.3,e.poste??.13,e.cp??e.c)}
  for(const [u,v,,z] of e.cuerpos)if(z){const h=(v-u)*L,E=g>0?borde(desde(f,L*u,D*.7),desde(f,L*v,D*.7)):borde(desde(f,L*v,-D*.7),desde(f,L*u,-D*.7));k.paño(E,h*.16,h*.62,y+1,1.25,z,'glass',.04)}
  yield
 },
 // Tanque elevado de cuatro patas.
 *tanque(k,e){
  const o=e.p[0],y=k.altura(...o)+.1,C=t=>[[-t,-t],[t,-t],[t,t],[-t,t]].map(([a,b])=>[o[0]+a,o[1]+b])
  k.prisma(horario(C(2.1)),y+e.h-3.6,2.7,e.c,'#8fae9d');k.prisma(horario(C(2.4)),y+e.h-.9,.9,'#dfe3dc');yield
  if(!k.n)return
  k.piso(horario(C(2.1)),'#6d8a7a',()=>y+e.h-3.6,'solid',true)
  for(const p of C(1.75))k.rod(p,p,y-.6,y+e.h-3.5,.2,e.c);yield
 },
 // Pilares anchos pintados de azul oscuro, con trazos blancos de mural resumidos y remate turquesa.
 *pilaresPintados(k,e,c){
  if(k.n<2)return
  const {f,g}=haciaCalle(e,c),L=f.largo,n=max(1,round(L/e.cada)),w=e.ancho/2
  for(let i=0;i<n;i++){
   const u=(i+.5)*L/n,m=desde(f,u),y=k.altura(...m),caja=(t,s,a,h,co)=>{const q=horario([desde(f,u-t,-s),desde(f,u+t,-s),desde(f,u+t,s),desde(f,u-t,s)]);for(let j=0;j<4;j++){const x=borde(q[j],q[(j+1)%4]);k.paño(x,0,x.largo,a,h,co)}k.piso(q,co,()=>a+h)}
   caja(w,.16,y-.4,e.h+.4,e.c);if(e.tc)caja(w+.08,.22,y+e.h,.13,e.tc)
   const pl=plano(k,m,[f.uz*g,-f.ux*g],.165,h=>h),s=i%2?1:-1
   if(e.trazos==='notas'){for(let j=0;j<3;j++)pl.trazo([[-w*.85,e.h*.5+j*.16],[w*.85,e.h*.5+j*.16]],.025,'#dfe3e4');for(const [a,b] of [[-.5,.55],[.3,.62]])pl.trazo([[a*w,e.h*b],[a*w+.06,e.h*b],[a*w+.06,e.h*b+.32]],.05,'#eceeee')}
   else{pl.trazo(arco(s*.1,e.h*.55,w*.5,e.h*.22,40,320,5),.09,'#e6eaea');pl.trazo([[-s*w*.6,e.h*.2],[0,e.h*.34],[s*w*.55,e.h*.18]],.08,'#e6eaea')}
   if(i%4===3)yield
  }
  yield
 },
 // Muro de piedra: bloques de tonos distintos casi a tope, sólo por la calle.
 *piedras(k,e,c){
  if(k.n<2)return
  const {f,g}=haciaCalle(e,c),L=f.largo,F=4,H=e.h/F,p=(u,y)=>{const q=desde(f,u,.13*g);return k.punto(q,k.altura(...desde(f,u))+y)}
  for(let r=0,i=0;r<F;r++)for(let u=.03;u<L-.2;i++){
   const w=.75+((i*37+r*53)%11)*.09,v=min(L-.03,u+w),y=.04+r*H+(r?((i*7)%3-1)*.03:0),z=(r+1)*H-.02,q=[p(u+.02,y),p(v-.02,y),p(v-.03,z),p(u+.03,z)]
   k.b.face('solid',g>0?[q[1],q[0],q[3],q[2]]:q,e.colores[(i*5+r)%e.colores.length]);u=v+.02;if(i%24===23)yield
  }
  yield
 },
 // Tablillas verticales amarillas y verdes con el borde de arriba en onda.
 *tablillas(k,e){
  if(!k.n)return
  const f=borde(...e.p),L=f.largo,n=max(1,round(L/4.6)),p=(u,h,v)=>{const q=desde(f,u,v);return k.punto(q,k.altura(...desde(f,u))+h)}
  for(let i=0;i<n;i++){
   const N=k.n===2?4:1,co=e.colores[i%e.colores.length]
   for(let j=0;j<N;j++){
    const a=L*(i+j/N)/n,b=L*(i+(j+1)/N)/n,H=t=>k.n===2?e.h+.22*sin(PI*t):e.h+.12,x=H(j/N),z=H((j+1)/N)
    k.b.face('solid',[p(b,.12,.05),p(a,.12,.05),p(a,x,.05),p(b,z,.05)],co);k.b.face('solid',[p(a,.12,-.05),p(b,.12,-.05),p(b,z,-.05),p(a,x,-.05)],co)
   }
   if(k.n===2)for(let j=1;j<9;j++)for(const s of [-.055,.055]){const u=L*(i+j/9)/n,[a,b]=s>0?[u+.03,u-.03]:[u-.03,u+.03];k.b.face('solid',[p(a,.12,s),p(b,.12,s),p(b,e.h,s),p(a,e.h,s)],i%2?'#1f6a4a':'#a97b1e')}
   if(i%5===4)yield
  }
  yield
 },
 // Muro de la Calle 192: pinos de ladrillo embutidos y barrotes en ola por encima.
 *pinos(k,e,c){
  const pared=e.p,o=centro(c.lindero),paso=3.42,puerta=c.extras.find(q=>q.t==='portico')
  for(let i=1;i<pared.length;i++){
   const a=pared[i-1],b=pared[i],l=len(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l];let n=[u[1],-u[0]];if((o[0]-a[0])*n[0]+(o[1]-a[1])*n[1]>0)n=[-n[0],-n[1]]
   for(let s=paso/2+.4,j=0;s<l-1.6;s+=paso,j++){
    const m=mix(a,b,s/l)
    if(aLinea(m,puerta.p)<2.6)continue
    const {cara}=plano(k,m,n,.17,y=>y),t=q=>q.map(([x,y])=>[(x-752)/96,(640-y)/96]),F=q=>cara(t(q),'#b85c42',0,LAD,true)
    F([[683,543],[718,413],[733,413],[751,482]]);F([[683,543],[751,482],[737,543]]);F([[761,428],[773,428],[803,543],[766,543]]);F([[761,428],[766,543],[751,485]]);F([[725,580],[733,543],[803,543],[812,580]])
    if(k.n===2)for(const x of [600,888])F([[x-19,545],[x,483],[x+16,545]])
    if(j%4===3)yield
   }
   if(k.n===2)for(let s=.2,j=0;s<l;s+=.36,j++){const m=mix(a,b,s/l);if(aLinea(m,puerta.p)<.5)continue;const h=2.95+.3*sin(s*1.85);k.b.rod('solid','#9a9da1',[m[0],2.38,m[1]],[m[0],h,m[1]],.035,.035,3);if(j%40===39)yield}
   yield
  }
 },
 *portico(k,e){
  // Portería blanca: dos cuerpos y dintel.
  const f=borde(...e.p),L=f.largo,y=k.altura(...desde(f,L/2))+.15,v=(a,b,h0,h)=>k.prisma([desde(f,a,-1.5),desde(f,b,-1.5),desde(f,b,1.5),desde(f,a,1.5)],y+h0,h,e.c,'#c9c6bd')
  v(0,L/2-3.3,-.6,e.h+.6);v(L/2+3.3,L,-.6,e.h+.6);v(L/2-3.3,L/2+3.3,e.h-.9,.9);yield
  if(k.n===2)for(const s of [-1,1]){const g=s>0?borde(e.p[0],e.p[1]):borde(e.p[1],e.p[0]);for(const u of [L*.12,L*.82])k.paño(g,u,u+1.4,y+1.1,1.2,vidrio,'glass',1.53)}
 },
 *rotuloSantaMaria(k,e,c){
  const f=borde(...e.p),L=f.largo,m=mix(...e.p,.5),y=k.altura(...m)+.12,o=centro(c.lindero);let n=[f.uz,-f.ux];if((o[0]-m[0])*n[0]+(o[1]-m[1])*n[1]>0)n=[-n[0],-n[1]]
  k.prisma([desde(f,0,-.2),desde(f,L,-.2),desde(f,L,.2),desde(f,0,.2)],y-.6,e.h+.6,'#a4553d','#8d4a36',LAD);yield
  rotuloSanta(plano(k,m,n,.24,h=>y+h-k.altura(...m)),-L*.4,1.05,min(.42,L*.8/15.6),'#dcdcd8');yield
 },
 *rotuloCalasanz(k,e,c){
  const f=borde(...e.p),L=5.6,m=e.p[0],y=k.altura(...m)+.1,o=centro(c.lindero);let n=[f.uz,-f.ux];if((o[0]-m[0])*n[0]+(o[1]-m[1])*n[1]>0)n=[-n[0],-n[1]]
  const pl=plano(k,m,n,.28,h=>y+h-k.altura(...m)),a=e.h,w=L/2,at=plano(k,m,n,.16,h=>y+h-k.altura(...m))
  pl.cara([[-w,a],[w,a],[w,a+.95],[-w,a+.95]],'#d9dcdc');at.cara([[-w,a],[-w,a+.95],[w,a+.95],[w,a]].reverse(),'#a9a99f');yield
  for(const x of [-w+.05,w-.05])pl.cara([[x-.05,0],[x+.05,0],[x+.05,a+.95],[x-.05,a+.95]],'#a39674',-.02)
  pl.trazo(arco(-w+.5,a+.48,.33,.33,0,360,20),.05,'#3a4046',.004);pl.trazo(arco(-w+.5,a+.48,.24,.24,0,360,16),.03,'#3a4046',.004)
  const ancho=calasanz.reduce((s,q)=>s+q[0],0),s=(L-1.25)/ancho;let u=-w+1
  for(const [q,l] of calasanz){for(const t of l)pl.trazo(t.map(([x,h])=>[u+x*s,a+.34+h*s*1.15]),.17*s,'#23282d',.004);u+=q*s}
  yield
 },
 // Tótem azul de la entrada 3, con su poste.
 *totem(k,e,c){
  const f=borde(...e.p),m=e.p[0],y=k.altura(...m)+.1,n0=[f.uz,-f.ux],o=centro(c.lindero),n=(o[0]-m[0])*n0[0]+(o[1]-m[1])*n0[1]>0?[-n0[0],-n0[1]]:n0,A=horario([desde(f,-.65,-.2),desde(f,.65,-.2),desde(f,.65,.2),desde(f,-.65,.2)])
  k.prisma(A,y-.4,3.9,'#232a55','#232a55');{const q=[m[0]-n[0]*.5,m[1]-n[1]*.5];k.rod(q,q,y,y+10.5,.11,'#a7abad')};yield
  const pl=plano(k,m,n,.22,h=>y+h-k.altura(...m))
  pl.cara([[-.65,1.95],[.65,1.95],[.65,2.18],[-.65,2.18]],'#c8263c')
  pl.trazo([...arco(-.01,2.98,.2,.17,150,-85,9),...arco(-.01,2.62,.23,.2,85,-150,10)],.1,'#f1f1f1',.004);yield
 },
 // Portería de piedra del Campestre con su techo plano.
 *piedra(k,e){
  const f=borde(...e.p),L=f.largo,y=k.altura(...mix(...e.p,.5))+.12,p=(a,b,v,w)=>[desde(f,a,v),desde(f,b,v),desde(f,b,w),desde(f,a,w)]
  k.prisma(horario(p(0,L,-.5,.5)),y-.6,e.h-.3+.6-.3,'#b59a70','#a58d66','cement');k.prisma(horario(p(L*.35,L+.4,-2.2,1.6)),y+e.h-.1,.3,'#8f8a80');yield
  if(k.n===2)for(const g of [f,borde(f.q,f.a)]){const u=g===f?L*.72:L*.12;k.paño(g,u,u+1.5,y+1,1.1,vidrio,'glass',.54);k.paño(g,u-.08,u+1.58,y+.9,.1,'#d9d6cc','solid',.58);for(let i=0;i<22;i++){const a=(i*37%100)/100*(L-1),h=.1+(i*53%100)/100*1.9;k.paño(g,a,a+.5+(i%3)*.2,y+h,.24,['#c4aa7e','#9d835c','#ad9268'][i%3],'solid',.515)}}
 },
 *porteriaEsclavas(k,e,c){
  const f=borde(...e.p),L=f.largo,m=mix(...e.p,.5),y=k.altura(...m)+.12,n0=[f.uz,-f.ux],o=centro(c.lindero),g=(o[0]-m[0])*n0[0]+(o[1]-m[1])*n0[1]>0?-1:1,n=[n0[0]*g,n0[1]*g],p=(a,b,v,w)=>horario([desde(f,a,v*g),desde(f,b,v*g),desde(f,b,w*g),desde(f,a,w*g)])
  k.prisma(p(-.3,L+.3,-2.4,.7),y+2.75,.28,'#b7b3a7');for(const [a,b] of [[0,2.6],[L*.36+4,L]]){k.prisma(p(a,b,-1.8,-.2),y-.6,3.3,ladrillo,ladrillo,LAD);yield}
  // Panel con el escudo sobre la losa.
  const r=desde(f,L*.78,0),pl=plano(k,r,n,.12,h=>y+h-k.altura(...m));k.prisma(horario([desde(f,L*.78-1.5,-.08),desde(f,L*.78+1.5,-.08),desde(f,L*.78+1.5,.08),desde(f,L*.78-1.5,.08)]),y+3,1.75,'#5a5248')
  const esc=(t,q)=>[[-.5,.62],[0,.7],[.5,.62],[.46,-.1],[0,-.68],[-.46,-.1]].map(([a,b])=>[a*t,3.88+b*t+q]),E=esc(1,0),I=esc(.84,0)
  for(const [q,co,d] of [[E,'#eceae4',0],[I,'#9a9ba0',.006]]){pl.cara([q[0],q[1],q[4],q[5]],co,d);pl.cara([q[1],q[2],q[3],q[4]],co,d)}
  pl.cara([[-.36,3.42],[-.2,3.36],[.4,4.32],[.24,4.4]],'#b23a45',.012);yield
 },
 // «Liceo de Cervantes Bilingüe», con su emblema redondo y las franjas de color del remate.
 *rotuloCervantes(k,e,c){
  if(k.n<2)return
  const f=borde(...e.p),m=e.p[0],v=desde(f,0,1),g=len(v,e.base)>len(m,e.base)?1:-1,n=[(v[0]-m[0])*g,(v[1]-m[1])*g],y=k.altura(...e.base)+.18+e.h
  const pl=plano(k,m,n,.15,h=>y+h-k.altura(...m)),dx=(e.p[1][0]-m[0])*n[1]+(e.p[1][1]-m[1])*-n[0],s=dx>0?1:-1,R=(a,b,u,v,co,d=0)=>pl.cara([[s*a,u],[s*b,u],[s*b,v],[s*a,v]],co,d)
  R(.2,2.2,-1.75,-.75,'#4f9a3f');R(2.2,5.6,-1.75,-.75,'#e8c63c');R(5.6,11.7,-1.75,-.75,'#c9333b');yield
  pl.cara([[s*.2,-1.75],[s*1.5,-1.75],[s*3.4,-.75],[s*1.7,-.75]],'#e8c63c',.004);pl.cara([[s*4.6,-1.75],[s*6.2,-1.75],[s*8,-.75],[s*5.4,-.75]],'#e08a35',.004)
  R(14,15.2,-1.75,-.75,'#d9b63a');R(15.2,18.1,-1.75,-.75,'#c9333b');R(29.5,31.2,-1.75,-.75,'#e8c63c');R(31.2,33.4,-1.75,-.75,'#4f9a3f');yield
  // Pendón de la entrada, sólo su fondo azul.
  R(.9,5.8,-7.1,-2.6,'#2457a8',.06)
  const X=s*19.1,Y=-1.25,disco=(r,co,d)=>{const q=arco(X,Y,r,r,0,360,16);for(let i=0;i<16;i+=2)pl.cara([[X,Y],q[i],q[i+1],q[i+2]],co,d)}
  disco(.92,'#3f8f45',.01);disco(.66,'#e9d9a0',.016);pl.cara([[X-.52,Y+.38],[X-.1,Y-.62],[X+.52,Y-.36],[X+.3,Y+.52]],'#c9403a',.022);pl.trazo([[X-.45,Y+.1],[X+.5,Y+.18]],.1,'#e8c63c',.028);pl.trazo([[X+.02,Y+.5],[X+.06,Y-.5]],.1,'#e8c63c',.028);yield
  for(const [t,x,h,a] of [['Liceo de Cervantes',20.3,-1.42,.95],['Bilingüe',20.3,-2.12,.52]]){const w=[...t].reduce((q,l)=>q+letra[l][0],0),an=t.length>9?8.9:2.6,g=an/w;let u=x;for(const l of t){for(const z of letra[l][1])pl.trazo(z.map(([p,q])=>[u+p*g,h+q*a]),a*.15,'#33393d',.012);u+=letra[l][0]*g}yield}
 },
 // Parales rojos y travesaño ocre de la reja de colores.
 *rejaColores(k,e){
  if(k.n<2)return
  const f=borde(...e.p),L=f.largo,n=round(L/2.4);for(let i=0;i<=n;i++){const q=desde(f,L*i/n,0),y=k.altura(...q);for(const s of [-1,1]){const g=borde(desde(f,L*i/n-.045*s,0),desde(f,L*i/n+.045*s,0));k.paño(g,0,g.largo,y+.4,2.15,i%2?'#c5353a':'#d29a35','solid',.05)}if(i%12===11)yield}
  const m=ceil(L/8);for(let i=0;i<m;i++)for(const s of [0,1]){const a=desde(f,L*i/m,0),b=desde(f,L*(i+1)/m,0),g=s?borde(b,a):borde(a,b),p=(q,h)=>k.punto(q,k.altura(...q)+h);k.b.face('solid',[p(desde(g,g.largo,.06),2.1),p(desde(g,0,.06),2.1),p(desde(g,0,.06),2.19),p(desde(g,g.largo,.06),2.19)],'#d29a35')}
  yield
 },
 // Piedras sueltas del muro de contención de La Merced, sólo por la calle.
 *sillaresSueltos(k,e,c){
  if(k.n<2)return
  let f=borde(...e.p);if(dentro(c.lindero,...desde(f,f.largo/2,4)))f=borde(f.q,f.a)
  const L=f.largo,p=(u,y)=>{const q=desde(f,u,.13);return k.punto(q,k.altura(...desde(f,u,0))+y)}
  for(let fila=0,i=0;fila<3;fila++)for(let u=.1+fila*.5;u<L-1.6;u+=1.75,i++){const z=(i*37+fila*11)%10/10,a=u+z*.3,b=a+1+z*.45,h=.12+fila*.7+z*.1;k.b.face('solid',[p(b,h),p(a,h+.06),p(a+.12,h+.5),p(b-.08,h+.55)],['#cdb286','#a98c62','#c0a273','#9d8259'][i%4]);if(i%20===19)yield}
  yield
 },
 // Sillería del muro de contención por la calle: la piel de piedra de las casas de la zona, que ya está cargada en
 // estas celdas. Si no llegó, queda el muro liso del mismo tono.
 *sillares(k,e,c){
  if(!k.n||!k.mats?.['pielPopular-media'])return
  let f=borde(...e.p);if(dentro(c.lindero,...desde(f,f.largo/2,4)))f=borde(f.q,f.a)
  const L=f.largo,n=ceil(L/3),[capa,lado]=pieles.me_piedra,p=(u,s,y)=>{const q=desde(f,u,s);return k.punto(q,k.altura(...desde(f,u,0))+y)},U=(...l)=>l.map((v,i)=>i%2?v/lado:capa*128+64+v/lado)
  for(let i=0;i<n;i++){
   const a=L*i/n,b=L*(i+1)/n,h=e.h
   k.b.face('pielPopular-media',[p(b,.15,-.4),p(a,.15,-.4),p(a,.15,h),p(b,.15,h)],'#ffffff',U(-b,-.4,-a,-.4,-a,h,-b,h))
   k.b.face('pielPopular-media',[p(b,.15,h),p(a,.15,h),p(a,-.15,h),p(b,-.15,h)],'#ffffff',U(-b,h,-a,h,-a,h+.3,-b,h+.3))
  }
  yield
 },
 // Caseta con ventanal y pérgola de madera junto al portón.
 *caseta(k,e,c){
  let f=borde(...e.p);if(!dentro(c.lindero,...desde(f,f.largo/2,-4)))f=borde(f.q,f.a)
  const L=f.largo,y=k.altura(...desde(f,L/2,0))+.15,q=(a,b,v,w)=>horario([desde(f,a,v),desde(f,b,v),desde(f,b,w),desde(f,a,w)])
  k.prisma(q(0,L*.62,-2.6,-.2),y-1.2,e.h+1.2-.2,'#c9c2b3');k.prisma(q(-.2,L+.2,-2.9,.5),y+e.h,.14,'#9a4f2d');yield
  if(k.n<2)return
  k.paño({...f,a:desde(f,0,-.2)},.3,L*.62-.3,y+.9,1.5,'#39434a','glass',.03)
  for(const u of [0,L*.62,L])for(const v of [-2.7,.35]){const o=desde(f,u,v);k.rod(o,o,y-1,y+e.h,.07,'#9a4f2d')}yield
 },
 // Panel de concreto «Embajada de España · Centro Cultural y Educativo Español · Reyes Católicos», en letra roja.
 *rotuloReyes(k,e){
  const f=borde(...e.p),L=f.largo,m=e.p[0],y=k.altura(...desde(f,L/2))+.1,v=desde(f,0,1),g=len(v,e.base)>len(m,e.base)?1:-1,n=[(v[0]-m[0])*g,(v[1]-m[1])*g]
  k.prisma(horario([desde(f,0,.05*g),desde(f,L,.05*g),desde(f,L,.3*g),desde(f,0,.3*g)]),y+1.5,e.h-1.5,'#c4b8a2');yield
  if(k.n<2)return
  const pl=plano(k,m,n,.32,h=>y+h-k.altura(...m)),rojo='#a8402f'
  for(const [t,x,h,a,W] of [['Embajada de España',1.5,3.22,.24,3.1],['Centro Cultural y Educativo Español',.35,2.7,.22,L-.7],['REYES CATÓLICOS',.95,2.18,.34,L-1.9],['Calle 127A Nº 11B-54',1.35,1.7,.23,L-2.7]]){const w=[...t].reduce((q,l)=>q+letra[l][0],0),s=W/w;let u=x;for(const l of t){for(const z of letra[l][1])pl.trazo((z.length>7&&a<.3&&!/[0-9]/.test(l)?z.filter((_,i)=>i%2===0||i===z.length-1):z).map(([p,q])=>[u+p*s,h+q*a]),a*.16,rojo,.004);u+=letra[l][0]*s}yield}
  // Escudo reducido a su silueta: dos columnas, cuarteles y corona.
  for(const q of [[[.55,3.1],[.65,3.1],[.65,3.45],[.55,3.45]],[[1.15,3.1],[1.25,3.1],[1.25,3.45],[1.15,3.45]],[[.72,3.12],[1.08,3.12],[1.08,3.42],[.72,3.42]],[[.76,3.46],[1.04,3.46],[1.08,3.58],[.72,3.58]]])pl.cara(q,rojo,.004)
  yield
 },
 // Mural de la Séptima, letra de bloque blanca sobre negro con barras rosadas entre palabras.
 *muralPureza(k,e){
  if(k.n<2)return
  const f=borde(...e.p),L=f.largo,v=desde(f,0,1),g=len(v,e.base)>len(e.p[0],e.base)?1:-1,n=[],w=L/e.x.length
  n.push((v[0]-e.p[0][0])*g,(v[1]-e.p[0][1])*g)
  for(const [i,l] of [...e.x].entries()){
   const m=desde(f,(i+.5)*w),pl=plano(k,m,n,.16,h=>h),W=min(w*.42,1.35)
   if(l===' ')pl.cara([[-W*.7,.25],[-W*.35,.25],[W*.8,2.1],[W*.45,2.1]],'#c98797')
   else for(const z of letra[l][1])pl.trazo(z.map(([x,h])=>[(x/letra[l][0]-.45)*2*W,.42+h*1.5]),.38,'#dedcd6',.004)
   if(i%4===3)yield
  }
  yield
 },
 // Marcos de concreto con paño de ladrillo, alternados con la malla de la Carrera 9.
 *pilonesIPN(k,e){
  if(k.n<2)return
  const f=borde(...e.p),L=f.largo,n=round(L/6.2)
  for(let i=0;i<n;i++){
   const u=(i+.5)*L/n,q=[desde(f,u-1.35,-.14),desde(f,u+1.35,-.14),desde(f,u+1.35,.14),desde(f,u-1.35,.14)],y=k.altura(...desde(f,u))
   for(const [a,b] of [[0,1],[2,3]]){const g=borde(q[a],q[b]),G=dentro(q,...desde(g,1.35,.1))?borde(q[b],q[a]):g;k.paño(G,0,2.7,y-.4,e.h+.4,'#a39d90');k.paño(G,.25,2.45,y+.05,e.h-.3,'#a5583f',LAD,.012)}
   for(const [a,b] of [[1,2],[3,0]]){const g=borde(q[a],q[b]),G=dentro(q,...desde(g,.14,.05))?borde(q[b],q[a]):g;k.paño(G,0,.28,y-.4,e.h+.4,'#a39d90')}
   if(i%5===4)yield
  }
  yield
 },
 // Caballete de teja del muro crema y las celosías negras que lo interrumpen.
 *bardaTejas(k,e,c){
  if(k.n<2)return
  const f=borde(...e.p),L=f.largo,n=ceil(L/6),h=e.h,p=(u,s,y)=>{const q=desde(f,u,s);return k.punto(q,k.altura(...desde(f,u,0))+y)}
  for(let i=0;i<n;i++){
   const a=L*i/n,b=L*(i+1)/n,t=e.c??'#b5654a'
   k.b.face('solid',[p(b,.3,h),p(a,.3,h),p(a,0,h+.2),p(b,0,h+.2)],t);k.b.face('solid',[p(a,-.3,h),p(b,-.3,h),p(b,0,h+.2),p(a,0,h+.2)],t)
   {k.b.face('solid',[p(a,.3,h-.02),p(b,.3,h-.02),p(b,.08,h-.02),p(a,.08,h-.02)],'#7d4a37');if(i%3===1)for(const s of [-.13,.13]){const [u,v]=s>0?[b-1,a+1]:[a+1,b-1];k.b.face('solid',[p(u,s,.8),p(v,s,.8),p(v,s,h-.2),p(u,s,h-.2)],'#26282a')}}
   if(i%10===9)yield
  }
  yield
 },
 *gradas(k,e){
  const f=borde(...e.p),L=f.largo,n=k.n===2?5:2,y=k.altura(...mix(...e.p,.5))
  for(let i=0;i<n;i++)k.prisma(horario([desde(f,0,-1.3+2.6*i/n),desde(f,L,-1.3+2.6*i/n),desde(f,L,-1.3+2.6*(i+1)/n),desde(f,0,-1.3+2.6*(i+1)/n)]),y-.4,.4+e.h*(i+1)/n,i%2?'#8fa5a0':'#7d938f');yield
 },
 *cubierta(k,e){const p=horario(e.p),y=k.altura(...centro(p))+.18;for(const [i,a] of p.entries())for(const t of k.n===2?[.03,.36,.68]:[.03]){const q=mix(a,p[(i+1)%4],t);k.rod(q,q,y-.6,y+e.h+.1,.14,'#6b7480')}yield* curva(k,{tc:e.c,franjas:1},p,y+e.h,true)},
 *carpa(k,e){const p=horario(e.p),m=centro(p),y=k.altura(...m)+.18;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],q=[k.punto(b,y+2.6),k.punto(a,y+2.6),k.punto(m,y+e.h)];k.b.face('solid',q,i%2?'#eeeeec':'#dfe0de');k.b.face('solid',q.slice().reverse(),'#cfd0ce');k.rod(a,a,y-.4,y+2.65,.07,'#b9bcbc')}yield}
}

export const dibujar=(...a)=>dibujarConjunto(norte,...a)
export function* dibujarConjunto({colegios,edificios,celdasColegios,cajones,propias},b,t,n,_d,altura,T,mats){
 if(!celdasColegios.has(t.id))return
 const id=t.id,s=tools(b,altura,T,n),k={...herramientas(b,altura,T),...s,b,T,n,mats,util:{dentro,plano,arco,suave,letra,renglones,haciaCalle}}
 // herramientas() y tools() no comparten nombres; box, ground, strip y segment vienen de la segunda.
 for(const ed of edificios)if(celdaDe(centro(ed.p))===id){yield* edificio(k,ed);yield}
  // Rampa de concreto de cada portería, desde el patio hasta el andén.
 for(const c of colegios)for(const [x,z,w] of c.puertas)if(celdaDe([x,z])===id){
  const r=cerrada(c.lindero),e=r.slice(1).map((q,i)=>borde(r[i],q)).reduce((a,q)=>aLinea([x,z],[a.a,a.q])<=aLinea([x,z],[q.a,q.q])?a:q),g=dentro(c.lindero,...desde({...e,a:[x,z]},0,6))?1:-1,E={...e,a:[x,z]}
  s.ground([desde(E,-w/2,-4.5*g),desde(E,w/2,-4.5*g),desde(E,w/2,5*g),desde(E,-w/2,5*g)],.183,'#c9c7bf','paving',true);yield
 }
 for(const c of colegios){
  const aqui=q=>celdaDe(centro(q))===id
  // El asfalto propio va 1,5 cm por encima de las losas del barrio (.199): a la misma altura se cruzaban en triángulos (source/pisos_encimados.mjs).
  for(const [i,[m,q,co]] of c.pisos.entries())if(aqui(q)){
   const h=m==='grass'?.2:m==='paving'?.172+i%3*.002:.216+i%3*.002
   if(n===2&&!c.losa)yield* explanada(s,q,h,co,m)
   else if(n?!c.ligero||superficie(q)>250:m!=='paving'&&(!c.ligero||superficie(q)>1400))yield* losa(k,q,h+.02,co,m,c.losa&&(n===2?c.losa:c.losa*3))
  }
  for(const a of c.anillos)if(aqui(a[0]))yield* anillo(k,a)
  for(const q of c.canchas)if(aqui(q[1]))yield* n<2?canchaLejos(k,q,c.ligero):(q[0]in LISAS?canchaPropia(k,q):cancha(s,q))
  for(const [w,m,l] of c.vias)if((n||w>3.5)&&(n===2||!c.ligero||n&&w>2.5)&&celdaDe(l[l.length>>1])===id)yield* cinta(k,l,w,m==='road'?.212:.186,m==='road'?'#bcbcbf':'#a99b82',m)
  for(const l of c.techos)if((n||!c.ligero)&&celdaDe(l[0][0])===id)yield* corredor(k,l,c.ligero)
  if(!n)continue
  if(n===2)for(const q of c.buses)if(celdaDe(q)===id){bus(s,q);yield}
  for(const e of c.extras)if(celdaDe(e.centro??mix(e.p[0],e.p[1],.5))===id)yield* (propias?.[e.t]??piezas[e.t]??chapinero.piezas[e.t])(k,e,c)
 }
 if(n===2){let i=0;for(const [p,q] of cajones)if(celdaDe(p)===id){s.strip(p,q,.1,.222,'#e4e4dc','solid',true);if(++i%10===0)yield}}
}
