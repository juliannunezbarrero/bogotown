// Universidades del norte (El Bosque con la clínica, San Buenaventura, La Salle Norte, Pedagógica en Valmaría, Uniagraria,
// ECCI, Luis Amigó y Militar) y del occidente y el sur (universidadesOccidenteDatos.js). Edificios, canchas, pistas, plazoletas, parqueaderos, árboles, porterías y letreros.
// El trazado sale de source/universidades/trazo.py y trazoOccidente.py; las rejas las dibuja cerramientos.js.
import {borde,centro,desde,herramientas,horario} from './nacional.js'
import {cancha,explanada} from './predioPolicia.js'
import {tools} from './parquesSalitre.js'
import {cupo} from './cupos.js'
import {cargarPagina} from './relieve.js'
import {anchoLetras,trazar} from './letrasCalle.js'
import {universidades as norte} from './universidadesNorteDatos.js'
import {occidente} from './universidadesOccidenteDatos.js'
import {logo as logoCompensar} from './compensar.js'
const {hypot,cos,sin,PI,ceil,round,floor,max,min,abs,atan2}=Math
const LAD='ladrilloFoto',vidrio='#4a5c62',hierro='#4a4c4c',concreto='#c3bfb4',blanco='#e8e7e1'
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],len=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export function dentro(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}
 return d
}
const aLinea=(p,l)=>{let m=Infinity;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((p[0]-a)*u+(p[1]-b)*v)/(u*u+v*v||1)));m=min(m,hypot(p[0]-a-u*t,p[1]-b-v*t))}return m}
const cerrada=r=>[...r,r[0]]
// Sin vértices repetidos ni alineados, para reconocer las plantas de cuatro lados.
function limpia(p){
 const q=p.filter((a,i)=>len(a,p[(i+1)%p.length])>.3)
 for(let i=0;i<q.length&&q.length>4;)if(aLinea(q[i],[q.at(i-1),q[(i+1)%q.length]])<.3){q.splice(i,1);i=0}else i++
 return horario(q)
}
// Las del occidente van con piel: las caras que no dan a la calle y todo lo lejano llevan las ventanas del sombreador.
const piel=new Set(occidente.map(c=>c.id))
export const universidades=[...norte,...occidente]
let serie=2999300001
export const edificios=universidades.flatMap(c=>c.edificios.map(e=>({...e,p:limpia(e.p),campus:c.id,id:serie++})))
const quita=new Set(universidades.flatMap(c=>c.quita)),propios=new Set(edificios.map(e=>e.id))
export const sustituye=id=>propios.has(id)
const enCampus=(x,z)=>universidades.find(c=>dentro(c.lindero,x,z))
export const celdasUniversidades=new Set()
for(const {lindero:r} of universidades){
 const X=r.map(p=>p[0]),Z=r.map(p=>p[1])
 for(let x=min(...X);x<=max(...X);x+=8)for(let z=min(...Z);z<=max(...Z);z+=8)if(dentro(r,x,z))celdasUniversidades.add(celdaDe([x,z]))
}
// Un edificio se asoma a la celda vecina, que puede ser de otra página del relieve.
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))
}
function libre(c,p){
 return !edificios.some(e=>e.campus===c.id&&(dentro(e.p,...p)||aLinea(p,cerrada(e.p))<2))&&![...c.canchas.map(q=>q[1]),...c.pisos.filter(q=>q[0]!=='grass').map(q=>q[1])].some(r=>dentro(r,...p))&&
  !c.anillos.some(([r])=>dentro(r,...p))&&!c.vias.some(([w,,l])=>aLinea(p,l)<w/2+1)&&!c.extras.some(e=>e.p.length>2&&dentro(e.p,...p))
}
const area=r=>abs(r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-z*u},0))/2
export function arboladoOnce(id,d){
 if(!celdasUniversidades.has(id)||d.universidadesNorte)return
 d.universidadesNorte=true
 d[1]=d[1].filter(p=>!quita.has(p[0]))
 for(const e of edificios)if(celdaDe(centro(e.p))===id)d[1].push([e.id,e.q,5,e.p.map(p=>[...p]),[]])
 // Las canchas genéricas se dibujan aquí con sus trazos; en el mapa quedan.
 for(const z of d[2])if(z[0]===4&&z[1].length&&enCampus(...centro(z[1]))){z[0]=5;z[2]='mapa'}
 // Senderos cerrados en vuelta que el mapa rellena como plaza: tapaban los jardines.
 d[2]=d[2].filter(([t,r])=>t!==6||!r.length||area(r)<400||!enCampus(...centro(r)))
 const previo=d[0].sinAnden
 d[0].sinAnden=(x,z)=>previo?.(x,z)||!!enCampus(x,z)
 d[0].tonoPasto??=0x99d49d
 d[3]=d[3].filter(([x,z])=>{const c=enCampus(x,z);return !c||libre(c,[x,z])})
 for(const c of universidades)for(const a of c.arboles)if(celdaDe(a)===id&&!d[3].some(b=>len(a,b)<3))d[3].push([...a])
}

// ---------- Parqueaderos ----------
export const cajones=[],parqueaderos=[]
for(const c of universidades){
 const cupos=[]
 for(const [a,b] of c.bahias){
  const l=len(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1],u[0]]
  for(let i=0;(i+1)*2.6<=l;i++){
   const s=(i+.5)*2.6,x=a[0]+u[0]*s,z=a[1]+u[1]*s
   cajones.push([[x-u[0]*1.3-v[0]*2.3,z-u[1]*1.3-v[1]*2.3],[x-u[0]*1.3+v[0]*2.3,z-u[1]*1.3+v[1]*2.3]])
   cupos.push(cupo(x,z,atan2(-v[0],v[1]),{ocupado:(i*29+round(abs(x+z))*17)%23<13}))
  }
 }
 if(cupos.length)parqueaderos.push({id:'universidad.'+c.id,suelo:.2,cupos})
}
// Colisión de lo que no es edificio ni reja.
export function murosInstitucionales(id,poner){
 for(const c of universidades)for(const e of c.extras)for(const [a,b,w] of choques[e.t]?.(e)??[]){
  const m=mix(a,b,.5)
  if(celdaDe(m)===id)poner(...m,len(a,b),w,atan2(b[1]-a[1],b[0]-a[0]))
 }
}

// ---------- Cubiertas ----------
const lados=p=>p.map((a,i)=>borde(a,p[(i+1)%p.length]))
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
// Planta de cuatro lados con el largo por a-b.
const cuatro=p=>len(p[0],p[1])>=len(p[1],p[2])?p:[p[1],p[2],p[3],p[0]]
const cubiertas={
 *plana(k,ed,p,y){
  k.piso(p,ed.tc,()=>y);yield
  if(k.n<2)return
  const q=metido(p,.28),c=ed.rc??concreto
  for(const [i,e] of lados(p).entries()){
   k.paño(e,0,e.largo,y-(ed.rh??.05),.35+(ed.rh??.05),c,'solid',.04)
   if(q){const a=q[i],b=q[(i+1)%q.length];k.b.face('solid',[k.punto(a,y),k.punto(b,y),k.punto(b,y+.35),k.punto(a,y+.35)],'#a7a39a');k.b.face('solid',[k.punto(e.q,y+.35),k.punto(e.a,y+.35),k.punto(a,y+.35),k.punto(b,y+.35)],c)}
  }
  yield
 },
 // Faldones de teja con alero.
 *teja(k,ed,p,y){
  const f=metido(p,-.55)??p
  let d=4.5,q=null
  for(;d>=.8&&!(q=metido(p,d));d-=.35);
  if(!q){q=p;d=.4}
  const h=.18+d*(ed.inc??.42)
  for(let i=0;i<p.length;i++){
   const j=(i+1)%p.length
   k.b.face('solid',[k.punto(f[j],y),k.punto(f[i],y),k.punto(q[i],y+h),k.punto(q[j],y+h)],ed.tc)
   if(k.n)k.b.face('solid',[k.punto(f[j],y-.2),k.punto(f[i],y-.2),k.punto(f[i],y),k.punto(f[j],y)],'#77553f')
  }
  if(k.n)k.piso(f,'#8b8378',()=>y-.2,'solid',true)
  k.piso(q,ed.tc,()=>y+h);yield
 },
 *aguas(k,ed,p,y){
  const [a,b,c,d]=cuatro(p),w=len(b,c),h=min(2.8,w*.15)+.1,E=(s,t)=>mix(s,t,-.5/len(s,t))
  const A=E(a,d),D=E(d,a),B=E(b,c),C=E(c,b),m=mix(A,D,.5),n=mix(B,C,.5)
  for(const [r,s,t,u] of [[A,B,m,n],[C,D,n,m]]){k.b.face('solid',[k.punto(s,y),k.punto(r,y),k.punto(t,y+h),k.punto(u,y+h)],ed.tc)}
  for(const [r,s,t] of [[d,a,mix(a,d,.5)],[b,c,mix(b,c,.5)]])k.b.face(ed.m??LAD,[k.punto(s,y-.05),k.punto(r,y-.05),k.punto(t,y+h-.12)],ed.c,[0,0,w*.5,0,w*.25,h*.5])
  yield
 },
 *curva(k,ed,p,y,abierta=false){
  const [a,b,c,d]=cuatro(p),R=len(b,c)*(ed.flecha??.16),N=k.n===2?10:k.n?6:4,pt=(s,t,i)=>[mix(s,t,i/N),y+R*sin(PI*i/N)]
  for(let i=0;i<N;i++){
   const A=pt(a,d,i),B=pt(b,c,i),C=pt(b,c,i+1),D=pt(a,d,i+1)
   k.b.face('solid',[k.punto(...B),k.punto(...A),k.punto(...D),k.punto(...C)],ed.tc)
   if(abierta)k.b.face('solid',[k.punto(...A),k.punto(...B),k.punto(...C),k.punto(...D)],'#9aa0a6')
   else for(const [r,s,z] of [[A,D,mix(a,d,.5)],[C,B,mix(b,c,.5)]])k.b.face('solid',[k.punto(r[0],r[1]),k.punto(z,y-.05),k.punto(s[0],s[1])].reverse(),'#b9b6ad')
  }
  yield
 },
 // Cúpula rebajada sobre una planta redonda.
 *domo(k,ed,p,y){
  const m=centro(p),H=k.n===2?4:2,Q=(a,j)=>k.punto(mix(a,m,1-cos(PI/2*j/H)),y+len(a,m)*.62*sin(PI/2*j/H))
  for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];for(let j=0;j<H;j++)k.b.face('solid',j===H-1?[Q(b,j),Q(a,j),Q(a,H)]:[Q(b,j),Q(a,j),Q(a,j+1),Q(b,j+1)],i%2?ed.tc:'#3f444a')}
  yield
 },
 *piramide(k,ed,p,y){const m=centro(p),f=metido(p,-.55)??p;for(let i=0;i<f.length;i++)k.b.face('solid',[k.punto(f[(i+1)%f.length],y),k.punto(f[i],y),k.punto(m,y+(ed.alza??3))],ed.tc);if(k.n)k.piso(f,'#8b8378',()=>y-.02,'solid',true);yield}
}

// ---------- Fachadas ----------
// Una fachada es una cuadrícula: a antepecho, h alto del vano, paso entre ejes, llena la parte vidriada de cada paso
// (1: cinta corrida), losa [alto,color,fondo], col [ancho,color,fondo], marco (color, o false) y desde (primer piso).
const comun={a:.95,h:1.5,paso:3.4,llena:.76,marco:hierro}
const estilos={
 aulas:{},
 cinta:{a:1,h:1.55,llena:1,paso:3.2},
 banco:{a:1,h:1.55,llena:1,paso:2.6,losa:[.35,'#cfc9bb',.1]},
 cortina:{a:.25,h:9,llena:1,paso:1.7,vidrio:'#587079'},
 clinica:{a:1.2,h:1.25,paso:4.6,llena:.48,marco:'#8a8f90'},
 chicas:{a:1.6,h:.85,paso:3.6,llena:.34},
 alta:{a:2.4,h:1.3,paso:3.4,llena:.9,alta:true},
 casa:{a:.9,h:1.2,paso:3.8,llena:.4,marco:blanco},
 biblioteca:{a:.9,h:1.95,llena:1,paso:4.3,col:[.32,'#d9d6cc',.35],losa:[.5,'#b3b0a6',.4]},
 aletas:{a:.3,h:9,llena:1,paso:1.6,col:[.22,'#d9d6cc',.5],losa:[.4,'#d9d6cc',.3]},
 pabellon:{a:1.1,h:1.1,llena:.8,paso:3.4,marco:'#e9e3d0'},
 balcon:{a:.9,h:1.7,llena:1,paso:3.6,losa:[.5,'#c9b7a4',.5]},
 amigo:{a:1,h:1.25,llena:.44,paso:4.4,marco:'#4a4c4c'},
 minuto:{a:1.05,h:1.7,llena:1,paso:2.7,marco:'#dfdfda',losa:[.12,'#dcdcd6',.05]},
 libre:{a:1,h:1.7,llena:.9,paso:4.2,marco:'#8e2f2a',col:[.35,'#c9c4b6',.12]},
 estudio:{a:.9,h:2.7,llena:1,paso:2.6,vidrio:'#5d7480',marco:'#2f3436',losa:[.35,'#d6ccb8',.35]},
 compensar:{},
 techne:{a:.75,h:1.9,llena:1,paso:2.2,vidrio:'#6f8088',marco:'#e6e9e9',losa:[1.2,'#e4e8e8',.06]},
 lectus:{a:.6,h:2.7,llena:1,paso:4.6,marco:'#eceeee',losa:[.8,'#eceeee',.4]},
 tambor:{a:.9,h:1.7,llena:1,paso:3.1,marco:'#4f8a72',col:[.4,'#5f9a80',.3]},
 sena:{a:1.5,h:1.6,llena:1,paso:3.6,marco:'#6f7476',col:[.3,'#d9cfb4',.12],losa:[.45,'#d9cfb4',.14]},
 bodega:{a:3,h:.4,llena:1,paso:6,vidrio:'#b9b2a3',marco:false,col:[.35,'#b9b2a3',.14]},
 celosia:{a:.9,h:.6,llena:1,paso:6.4,desde:1,vidrio:'#4a5257',marco:false,col:[3.3,'#a9b0b4',.35]},
 oscura:{a:.12,h:9,llena:1,paso:1.7,vidrio:'#2b3338',marco:'#565b5e',losa:[.24,'#4a4f52',.08]},
 ciego:null
}
// fina: la cara mira a una calle o tiene una entrada. Sólo ahí van marcos y antepechos, y en los dos primeros pisos.
// En el resto, cada ventana es una sola pieza; a media distancia, una franja por piso.
function* fachada(k,ed,e,y,estilo,puerta,fina){
 const s=estilos[estilo]&&{...comun,...estilos[estilo],...ed.f},L=e.largo,q=ed.q,P=ed.h/q,m=k.n?'glass':'solid',cerca=k.n===2
 if(s&&L>(cerca?2.2:k.n?7:14))for(let f=s.desde??0;f<q;f++){
  const g=s.alta?y+ed.h-s.a:y+f*P+s.a,H=min(s.h,s.alta?s.h:P-s.a-.3)
  if(H<.4||s.alta&&f)break
  const n=max(1,round((L-.8)/s.paso)),w=(L-.8)/n,corrida=s.llena===1,vid=s.vidrio??vidrio,marcos=fina&&cerca&&f<2
  if(corrida||!cerca){const d=(1-s.llena)*H/2;k.paño(e,.4,L-.4,g+d,H-2*d,vid,m,.035)}
  if(cerca)for(let j=0;j<n;j++){
   const u=.4+w*(j+.5),h=w*s.llena/2
   if(!corrida)k.paño(e,u-h,u+h,g,H,vid,m,.035)
   if(!marcos)continue
   if(s.marco&&(h>.55||corrida))k.paño(e,(corrida?u-h:u)-.035,(corrida?u-h:u)+.035,g,H,s.marco,'solid',.06)
   if(!corrida)k.paño(e,u-h-.06,u+h+.06,g-.12,.12,concreto,'solid',.1)
  }
  if(s.col&&cerca)for(let j=0;j<=n;j++){const u=.4+w*j;resalto(k,e,max(0,u-s.col[0]/2),min(L,u+s.col[0]/2),y+f*P,P,s.col[1],s.col[2],marcos)}
  if(s.losa&&cerca&&(f||s.losa[2]>.2))resalto(k,e,0,L,y+f*P-s.losa[0]/2,s.losa[0],s.losa[1],s.losa[2],fina&&s.losa[2]>.15,true)
  yield
 }
 if(puerta&&cerca){
  const u=max(1.5,min(L-1.5,puerta))
  k.paño(e,u-1.4,u+1.4,y+.02,2.5,'#2d3335','solid',.13)
  k.paño(e,u-1.6,u+1.6,y+2.52,.2,concreto,'solid',.5);k.paño(e,u-.04,u+.04,y+.02,2.5,'#8d9292','solid',.16)
  yield
 }
}
// Franja que sale s metros del muro, con costados o con tapas.
function resalto(k,e,u,v,y,h,c,s,canto,tapas=false){
 k.paño(e,u,v,y,h,c,'solid',s)
 if(!canto)return
 const A=desde(e,u,s),B=desde(e,u,0),C=desde(e,v,s),D=desde(e,v,0)
 if(tapas){k.b.face('solid',[k.punto(C,y+h),k.punto(A,y+h),k.punto(B,y+h),k.punto(D,y+h)],c);k.b.face('solid',[k.punto(A,y),k.punto(C,y),k.punto(D,y),k.punto(B,y)],c)}
 else for(const [p,q] of [[A,B],[D,C]])k.b.face('solid',[k.punto(p,y),k.punto(q,y),k.punto(q,y+h),k.punto(p,y+h)],c)
}
// Lados tapados por otro edificio del campus: van lisos.
const vecinos=new Map(universidades.map(c=>[c.id,edificios.filter(e=>e.campus===c.id)]))
const tapada=(ed,e)=>[.25,.5,.75].every(t=>vecinos.get(ed.campus).some(o=>o!==ed&&o.h>=ed.h*.8&&dentro(o.p,...desde(e,e.largo*t,1.2))))
// Cara entera con las ventanas que pinta el material de fachadas (edificios.js): V lleva pisos, uso y acabado; U, la serie.
function vestida(k,ed,e,y){
 const P=min(15,ed.q),B=max(1,round(e.largo/3.2)),u=2*1024+256+128,v=P*512+(8+(!ed.m||ed.m===LAD?0:2))*16+.25,p=k.punto
 if(k.n===2||k.n&&e.largo>30)k.paño(e,0,e.largo,y-2,2,ed.c,ed.m??LAD)
 k.b.face('urbano',[p(e.q,y),p(e.a,y),p(e.a,y+ed.h),p(e.q,y+ed.h)],ed.c,[u,v,u+B,v,u+B,v+P,u,v+P])
}
// Torre de la Universitaria Compensar: retícula de concreto claro sobre columnas en zigzag, primer cuerpo de vidrio
// retirado y corona abierta con el logo hacia el norte.
function* torreCompensar(k,ed,y){
 const c=ed.c,p=metido(ed.p,-5),L=lados(p),y0=y+12.6,N=13,P=3.55,y1=y0+N*P,Y=y1+4.4,T=limpia(p)
 for(const e of lados(ed.p)){k.paño(e,0,e.largo,y-1.4,1.6,c,'cement');k.paño(e,0,e.largo,y+.2,12.4,'#4f5f66',k.n?'glass':'solid');if(k.n===2){for(const h of [4.1,8.3])k.paño(e,0,e.largo,y+h,.5,c,'solid',.05);for(let u=2.4;u<e.largo;u+=2.4)k.paño(e,u-.06,u+.06,y+.2,12.4,'#8d8f8c','solid',.04)}yield}
 k.piso(T,'#b3aa97',()=>y0,'solid',true);k.piso(T,ed.tc,()=>y1);yield
 for(const [i,e] of L.entries()){
  // Columnas en zigzag, del piso a la viga.
  const V=max(3,round(e.largo/9.6));if(k.n)for(let j=0;j<V*2;j++){const u=e.largo*j/V/2,v=e.largo*(j+1)/V/2,o=[.7,max(.7,min(e.largo-.7,u))],q=max(.7,min(e.largo-.7,v)),A=desde(e,o[1],-.7),B=desde(e,q,-.7);k.b.rod('solid',c,k.punto(j%2?B:A,y-.6),k.punto(j%2?A:B,y0+.3),.72,.5,k.n===2?6:3)}
  if(k.n<2){const f={...ed,q:N,h:y1-y0};vestida({...k,n:0},f,e,y0);k.paño(e,0,e.largo,y1,Y-y1,c,'solid');yield;continue}
  // Vidrio al fondo y retícula 60 cm adelante. Los pisos altos de doble altura pierden una viga.
  const B=round(e.largo/3.1),w=e.largo/B,doble=new Set(e.largo<45?[2]:[6]),d=.6,G=k.b
  k.paño(e,0,e.largo,y0,y1-y0,'#4a5a62','glass',-.02)
  for(let j=0;j<=B;j++){
   const u=max(.22,min(e.largo-.22,j*w));k.paño(e,u-.22,u+.22,y0,Y-y0,c,'solid',d)
   for(const s of [-1,1]){const A=desde(e,u+s*.22,d),C=desde(e,u+s*.22,0),r=[k.punto(A,y0),k.punto(C,y0),k.punto(C,Y),k.punto(A,Y)];G.face('solid',s>0?r:r.reverse(),c)}
   if(j%4===3)yield
  }
  for(let j=0;j<=N;j++){
   if(doble.has(j))continue
   const h=y0+j*P-(j?.3:0),g=j?.6:.9;k.paño(e,0,e.largo,h,g,c,'solid',d+.005)
   const A=desde(e,0,d),C=desde(e,e.largo,d),D=desde(e,e.largo,0),E=desde(e,0,0);if(j<9)G.face('solid',[k.punto(A,h),k.punto(C,h),k.punto(D,h),k.punto(E,h)],'#b9ae98')
   if(j%4===3)yield
  }
  for(const [s,g] of [[d,0],[.05,1]]){const A=desde(e,0,s),C=desde(e,e.largo,s),r=[k.punto(C,Y-.7),k.punto(A,Y-.7),k.punto(A,Y),k.punto(C,Y)];G.face('solid',g?r.reverse():r,c)}
  G.face('solid',[[e.a,d],[e.a,0],[e.q,0],[e.q,d]].map(([,s],i)=>k.punto(desde(e,i<2?0:e.largo,s),Y)),c)
  yield
 }
 // Panel del logo, en la corona del costado norte.
 const e=L.reduce((a,b)=>centro([b.a,b.q])[1]<centro([a.a,a.q])[1]?b:a)
 if(k.n){k.paño(e,e.largo*.38,e.largo*.9,y1+.2,Y-y1-.2,c,'solid',.62);logoCompensar(k,e,e.largo*.64,y1+2.3,3.2,.66,'#c9642c')}
 yield
}
function* edificio(k,ed){
 const p=ed.p,y=k.altura(...centro(p))+.18+(ed.base??0),L=lados(p),mayor=L.reduce((a,e)=>e.largo>a.largo?e:a)
 if(ed.v==='compensar'){yield* torreCompensar(k,ed,y);return}
 // caras: [punto, estilo] cambia la del lado más próximo a ese punto. entra: puntos de las puertas.
 const cerca=u=>L.reduce((a,e)=>aLinea(u,[e.a,e.q])<aLinea(u,[a.a,a.q])?e:a),otra=new Map((ed.caras??[]).map(([u,s])=>[cerca(u),s]))
 const entra=new Map((ed.entra??(ed.v==='ciego'||ed.base?[]:[mix(mayor.a,mayor.q,.5)])).map(u=>{const e=cerca(u);return [e,(u[0]-e.a[0])*e.ux+(u[1]-e.a[1])*e.uz]}))
 for(const e of L){
  if(e.largo<.02)continue
  const estilo=otra.get(e)??ed.v,fina=entra.has(e)||k.calles.some(l=>aLinea(mix(e.a,e.q,.5),l)<34&&aLinea(desde(e,e.largo/2,3),l)<aLinea(desde(e,e.largo/2,-3),l))
  if(piel.has(ed.campus)&&(k.n<2||!fina)&&!ed.base&&e.largo>5&&estilos[estilo]&&!estilos[estilo].alta&&!tapada(ed,e)){vestida(k,ed,e,y);yield;continue}
  k.paño(e,0,e.largo,y-(ed.base?0:1.4),ed.h+(ed.base?0:1.4),ed.c,ed.m??LAD);yield
  if(!tapada(ed,e))yield* fachada(k,ed,e,y,estilo,entra.get(e),fina)
 }
 if(ed.base&&k.n)k.piso(p,'#8d8a83',()=>y,'solid',true)
 yield* cubiertas[p.length===4||['teja','piramide','domo'].includes(ed.t)?ed.t:'plana'](k,ed,p,y+ed.h)
 // Paneles solares: [cuadro...] sobre la cubierta.
 for(const q of ed.solar??[])if(k.n)k.prisma(horario(q),y+ed.h+.25,.12,'#1f2b3a','#26364a')
 for(const [q,h,c] of ed.sobre??[])k.prisma(horario(q),y+ed.h,h,c,c)
}

// ---------- Suelos y pistas ----------
// De lejos basta una losa de caras grandes, con cada esquina apoyada en el terreno, y la cancha de un solo color.
const tonoCancha={azul:'#56659c',colegio:'#6f8a7a',arcilla:'#b5683f',dura:'#8aa8ba',sintetica:'#46743f',futsalVerde:'#5f8a58'}
function* llano(k,q,h,c,m){
 const cola=k.T.ShapeUtils.triangulateShape(q.map(p=>new k.T.Vector2(...p)),[]).map(t=>t.map(i=>q[i]))
 while(cola.length){
  const t=cola.pop(),l=t.map((p,i)=>len(p,t[(i+1)%3])),j=l.indexOf(max(...l))
  if(l[j]>36){const a=t[j],b=t[(j+1)%3],d=t[(j+2)%3],o=mix(a,b,.5);cola.push([a,o,d],[o,b,d])}else k.ground(t,h+.03,c,m)
 }
 yield
}
function* cinta(k,p,w,h,c,m){
 for(let i=1;i<p.length;i++){
  const [a,b]=[p[i-1],p[i]],n=ceil(len(a,b)/8);for(let j=0;j<n;j++)k.strip(mix(a,b,j/n),mix(a,b,(j+1)/n),w,h,c,m,true)
  if(k.n===2&&i<p.length-1&&w>2)k.ground(Array.from({length:10},(_,q)=>[b[0]+w/2*cos(q*PI/5),b[1]+w/2*sin(q*PI/5)]),h-.002,c,m,true)
  yield
 }
}
function* anillo(k,[r,w,c,carriles],largo=8){
 const p=horario(r),d=t=>p.map((_,i)=>{const a=borde(p.at(i-1),p[i]),b=borde(p[i],p[(i+1)%p.length]),x=-(a.uz+b.uz),z=a.ux+b.ux,k=t/max(.5,(x*x+z*z)/2);return [p[i][0]+x*k,p[i][1]+z*k]}),q=d(w)
 for(let i=0;i<p.length;i++){const j=(i+1)%p.length,n=ceil(len(p[i],p[j])/largo);for(let t=0;t<n;t++)k.ground([mix(p[i],p[j],t/n),mix(p[i],p[j],(t+1)/n),mix(q[i],q[j],(t+1)/n),mix(q[i],q[j],t/n)],.2,c,'solid',true);if(i%6===5)yield}
 yield
 if(k.n<2)return
 for(let l=0;l<=carriles&&carriles;l++){const o=d(.1+(w-.2)*l/carriles);for(let i=0;i<o.length;i++){const a=o[i],b=o[(i+1)%o.length],n=ceil(len(a,b)/8);for(let t=0;t<n;t++)k.strip(mix(a,b,t/n),mix(a,b,(t+1)/n),.07,.228,'#e4dcd3','solid',true)}yield}
}

// ---------- Letreros en vector ----------
// Plano de letrero sobre el tramo a-q visto desde afuera: x corre de izquierda a derecha desde a; y es cota sobre base.
function plano(k,a,q,s,y0){
 const l=len(a,q),u=[(q[0]-a[0])/l,(q[1]-a[1])/l],n=[-u[1],u[0]],P=([x,y],d)=>k.punto([a[0]+u[0]*x+n[0]*(s+d),a[1]+u[1]*x+n[1]*(s+d)],y0+y)
 // Caras de tres o cuatro puntos, siempre de frente.
 const cara=(p,c,d=0,m='solid')=>{const g=p.reduce((t,[x,y],i)=>{const [v,w]=p[(i+1)%p.length];return t+x*w-y*v},0);if(abs(g)<1e-6)return;k.b.face(m,(g<0?p.slice().reverse():p).map(r=>P(r,d)),c)}
 const trazo=(t,w,c,d=0)=>{for(let i=1;i<t.length;i++){const [a,b]=t[i-1],[x,y]=t[i],L=hypot(x-a,y-b)||1,e=-(y-b)/L*w/2,f=(x-a)/L*w/2,g=(x-a)/L*w*.2,h=(y-b)/L*w*.2;cara([[a-g+e,b-h+f],[a-g-e,b-h-f],[x+g-e,y+h-f],[x+g+e,y+h+f]],c,d+(i%3)*.002)}}
 const caja=(x0,y0,x1,y1,c,d=0)=>cara([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],c,d)
 // Texto entre x0 y x1; la Q es la O con su cola.
 const texto=(t,x0,x1,y,alto,c,grueso=.14,d=.004)=>{
  if(k.n<2&&alto<.5)return
  const o=t.replaceAll('Q','O'),sep=((x1-x0)/alto-anchoLetras(o,0))/(o.length-1)
  for(const p of trazar(o,alto,{grueso,sep,pasos:k.n===2?16:8}))cara(p.map(([a,b])=>[x0+a,y+b]),c,d)
  for(let i=t.indexOf('Q');i>=0;i=t.indexOf('Q',i+1)){const v=x0+(i?anchoLetras(o.slice(0,i),sep)+sep:0)*alto;trazo([[v+.5*alto,y+.3*alto],[v+.82*alto,y-.04*alto]],grueso*alto,c,d+.002)}
 }
 return {l,cara,trazo,caja,texto}
}
const arco=(x,y,rx,ry,a,b,n=12)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+rx*cos(t),y+ry*sin(t)]})
// El Bosque: dos hojas dentadas que forman la U. Centro abajo en x,y; alto h.
function hojasBosque(pl,x,y,h,c,d=.004){
 // Nervio y seis dientes por hoja.
 for(const g of [-1,1]){
  const P=(u,v)=>[x+g*u*h,y+v*h]
  // Nervio interior y borde.
  pl.cara([P(.02,0),P(.11,0),P(.2,.98),P(.1,.98)],c,d)
  for(let i=0;i<6;i++){const v=.06+i*.155,b=.12+i*.012,a=.13+.17*sin(PI*min(1,(i+1.2)/5.2));pl.cara([P(b,v),P(b+a,v+.07),P(b+a*.92,v+.15),P(b+.02,v+.15)],c,d+.002)}
 }
}
// Minúsculas de los avisos que las llevan, en trazos sobre una caja de alto 1: [ancho, trazo...].
const minusculas={a:[.6,arco(.28,.33,.22,.3,0,360),[[.52,.66],[.52,0]]],e:[.6,[[.08,.35],[.53,.35],...arco(.3,.33,.24,.3,5,310)]],l:[.24,[[.12,0],[.12,1]]],m:[.92,[[.08,0],[.08,.66]],[[.08,.48],...arco(.27,.46,.18,.18,170,0,6),[.45,0]],[[.45,.48],...arco(.64,.46,.18,.18,170,0,6),[.82,0]]],
 o:[.62,arco(.3,.33,.24,.3,0,360)],p:[.6,[[.08,-.28],[.08,.66]],arco(.32,.33,.22,.3,0,360)],q:[.6,[[.52,-.28],[.52,.66]],arco(.28,.33,.22,.3,0,360)],s:[.5,[...arco(.25,.49,.18,.15,30,270,8),...arco(.25,.18,.19,.16,90,-150,8)]],u:[.6,[[.08,.66],[.08,.24],...arco(.29,.24,.21,.22,180,360,6),[.5,.66]],[[.5,.66],[.5,0]]],
 B:[.66,[[.08,0],[.08,1],...arco(.34,.74,.22,.24,90,-90,6),[.08,.5]],[[.34,.5],...arco(.36,.26,.24,.24,90,-90,6),[.08,.02]]],C:[.72,arco(.4,.5,.32,.46,48,312)],E:[.6,[[.54,.96],[.08,.96],[.08,.04],[.54,.04]],[[.08,.5],[.46,.5]]],' ':[.32]}
// Renglón de esas letras desde x, y; inclina cuánto se ladean.
function renglon(pl,t,x,y,alto,c,w,inclina=0,d=.004){
 for(const l of t){const [a,...z]=minusculas[l];for(const p of z)pl.trazo(p.map(([u,v])=>[x+(u+v*inclina)*alto,y+v*alto]),w,c,d);x+=(a+.12)*alto}
}
const cuadro=(a,q,w)=>{const e=borde(a,q);return horario([desde(e,0,-w/2),desde(e,e.largo,-w/2),desde(e,e.largo,w/2),desde(e,0,w/2)])}
// Cada pieza recibe p: el primer punto queda a la izquierda de quien mira desde la calle.
const piezas={
 // Portería de la Carrera 7B Bis de El Bosque: muros de piedra gris, losa de vidrio sobre vigas y la placa del nombre.
 *porteriaBosque(k,e){
  const [a,q]=e.p,f=borde(a,q),L=f.largo,y=k.altura(...mix(a,q,.5))+.15,g=1/L,piedra='#767a7b',P=(u,v,w)=>cuadro(mix(a,q,u*g),mix(a,q,v*g),w)
  k.prisma(P(-.4,L-1.6,4.6),y+3.55,.12,'#a9c9c2','#b7d6cf');yield
  // Vigas de madera y acero bajo el vidrio.
  for(const s of [-1.5,0,1.5]){const r=[desde(f,0,s),desde(f,L-1.8,s)];k.prisma(cuadro(...r,.16),y+3.1,.4,'#5b4336')}
  yield
  for(const [u,v,s] of [[0,.9,3],[4.2,5.7,3],[L-3.2,L-2,3]]){k.prisma(P(u,v,s),y-.5,3.6,piedra,'#8a8e8f','cement');yield}
  // Placa del nombre, más alta y saliente.
  const [l0,l1]=[mix(a,q,(L-1.7)*g),mix(a,q,(L+1.5)*g)];k.prisma(cuadro(l0,l1,.5),y-.5,5.4,piedra,'#8a8e8f','cement');yield
  const pl=plano(k,l0,l1,.262,y)
  if(k.n===2){for(let h=.7;h<4.7;h+=.62)pl.caja(0,h,3.2,h+.018,'#666a6b',.002);for(const u of [.53,1.07,1.6,2.13,2.67])pl.caja(u,0,u+.018,4.88,'#6a6e6f',.002)}
  if(k.n===2)hojasBosque(pl,1.72,2.55,1.25,'#6b3b2b')
  pl.texto('UNIVERSIDAD',.95,2.5,2.2,.21,'#6b3b2b',.1);pl.texto('EL BOSQUE',.83,2.63,1.76,.33,'#6b3b2b',.2);yield
  if(k.n===2)for(let u=6.4;u<L-3.6;u+=1.1){const r=cuadro(mix(a,q,u*g),mix(a,q,(u+.25)*g),1.3);k.prisma(r,y,1,'#a9adad');yield}
 },
 // Escalera abierta del Bloque F: culata de ladrillo con la letra y tramos de concreto blanco.
 *escaleraF(k,e){
  const f=borde(...e.p),L=f.largo,y=k.altura(...mix(...e.p,.5))+.18,h=e.h,P=h/4,W=e.w,lado=(u,v,s,t)=>horario([desde(f,u,-s),desde(f,v,-s),desde(f,v,-t),desde(f,u,-t)])
  k.prisma(lado(0,2.2,0,W),y-1,h+3,e.c,'#a9a59b',LAD);yield
  for(const [u,s] of [[L-.45,0],[L-.45,W-.45],[2.2+(L-2.2)/2,0]])k.prisma(lado(u,u+.45,s,s+.45),y-1,h+1,'#d8d5cb');yield
  for(let i=1;i<=4;i++){k.prisma(lado(2.2,L,0,W),y+i*P-.25,.25,'#d8d5cb');if(k.n)k.paño(f,2.2,L,y+i*P,.95,'#d8d5cb','solid',.02);yield}
  // Tramos inclinados a la vista.
  if(k.n)for(let i=0;i<4;i++){const A=i%2?L-.4:2.4,B=i%2?2.4:L-.4,a=y+i*P,b=a+P,p=desde(f,A,.03),q=desde(f,B,.03),c=[k.punto(p,a-.1),k.punto(q,b-.1),k.punto(q,b+.75),k.punto(p,a+.75)];k.b.face('solid',i%2?c:c.slice().reverse(),'#d8d5cb');k.b.face('solid',i%2?c.slice().reverse():c,'#c6c3b9')}
  k.prisma(lado(2.2,L+.3,-.3,W),y+h+.9,.25,'#cfccc2');yield
  const pl=plano(k,desde(f,2.2),desde(f,0),.02,y+h-.6);pl.trazo([[.65,0],[.65,1.5],[1.5,1.5]],.24,'#59b7a4');pl.trazo([[.65,.8],[1.35,.8]],.24,'#59b7a4',.004)
 },
 // Marco de Urgencias de la clínica: pórtico blanco y gris con aviso corrido y cruz.
 *urgencias(k,e){
  const [a,q]=e.p,f=borde(a,q),L=f.largo,y=k.altura(...mix(a,q,.5))+.15
  for(const u of [.25,L*.5,L-.25]){const r=desde(f,u);k.rod(r,r,y-.4,y+4,.12,'#9da2a4')}
  k.prisma(cuadro(a,q,.35),y+3.9,1.45,'#eceeee');yield
  k.prisma(cuadro(desde(f,.2,-.5),desde(f,1.9,-.5),.4),y-.4,4.2,'#eceeee');yield
  const pl=plano(k,a,q,.19,y+3.9),rojo='#cf2f38'
  pl.caja(.15,.12,1.35,1.33,rojo,.002);pl.trazo([[1.12,.72],[.42,.72]],.15,'#fff',.006);pl.trazo([[.72,1.05],[.38,.72],[.72,.39]],.15,'#fff',.008)
  pl.texto('URGENCIAS',1.75,L-.35,.3,.85,rojo,.2)
  const c=plano(k,desde(f,.2,-.5),desde(f,1.9,-.5),.215,y);c.caja(.62,2.2,1.08,3.3,rojo);c.caja(.3,2.52,1.4,2.98,rojo,.003);yield
 },
 // Torre de la Capilla San Damián: ladrillo con ranura de concreto, cruz y nombre hacia abajo.
 *capilla(k,e){
  const [a,q]=e.p,f=borde(q,a),y=k.altura(...mix(a,q,.5))+.15,L=f.largo
  k.prisma(horario([desde(f,0,0),desde(f,L,0),desde(f,L,-e.w),desde(f,0,-e.w)]),y-1,e.h+1,e.c,'#8b857c',LAD);yield
  const pl=plano(k,a,q,.05,y),n='#2b2523'
  pl.caja(1.5,0,1.72,e.h,'#a9a59b',-.02);pl.caja(4.4,5.6,4.58,e.h-1,n);pl.caja(3.5,e.h-2.9,5.48,e.h-2.72,n,.003)
  if(k.n===2)[...'CAPILLA SAN DAMIAN'].forEach((l,i)=>{if(l!==' '){const w=anchoLetras(l,0)*.42;pl.texto(l+'',.75-w/2,.75+w/2,e.h-1.4-i*.55,.42,n,.16)}});yield
 },
 // Aviso oscuro de la entrada, sobre dos parales. El escudo no se alcanza a leer en la foto y no se dibuja.
 *avisoUSB(k,e){
  const [a,q]=e.p,f=borde(a,q),L=f.largo,y=k.altura(...mix(a,q,.5))+.15
  for(const u of [.5,L-.5]){const r=desde(f,u);k.rod(r,r,y-.4,y+1.9,.07,'#2b2d2e')}
  k.prisma(cuadro(a,q,.16),y+1.8,1.5,'#24272a');yield
  const pl=plano(k,a,q,.09,y+1.8);pl.texto('UNIVERSIDAD DE',1.5,L-2.2,.85,.36,'#eceae2',.17);pl.texto('SAN BUENAVENTURA',1.5,L-.4,.3,.36,'#eceae2',.17);yield
 },
 // Placa curva de piedra de la entrada de La Salle, con las letras en bronce.
 *avisoSalle(k,e){
  const [a,q]=e.p,f=borde(a,q),L=f.largo,y=k.altura(...mix(a,q,.5))+.15,N=4,p=i=>desde(f,L*i/N,-.35*sin(PI*i/N))
  k.prisma(cuadro(desde(f,-.5,.1),desde(f,L+.5,.1),1.7),y-.4,.75,'#8f897c','#5f7a4c','cement')
  for(let i=0;i<N;i++){const b=p(i),c=p(i+1);k.prisma(cuadro(b,c,.22),y+.35,1.75,'#b9b8b2','#c6c5bf','cement');yield}
  // Una palabra por tramo de letras, sobre la cuerda del frente.
  const pl=plano(k,desde(f,0,-.35),desde(f,L,-.35),.13,y+.35),n='#6d5a35'
  pl.texto('UNIVERSIDAD DE',.35,2.1,1.2,.22,n,.14);pl.texto('LASALLE',.35,L-.3,.5,.52,n,.17);yield
 },
 // Portería de Uniagraria: caseta de vidrio bajo un techo de teja a cuatro aguas sobre parales de madera.
 *porteriaUniagraria(k,e){
  const [a,q]=e.p,f=borde(a,q),L=f.largo,w=e.w,y=k.altura(...mix(a,q,.5))+.15,P=(u,v)=>desde(f,u,v),r=horario([P(-.5,-w/2-.5),P(L+.5,-w/2-.5),P(L+.5,w/2+.5),P(-.5,w/2+.5)])
  for(const u of [.1,L/3,L*2/3,L-.1])for(const v of [-w/2,w/2]){const p=P(u,v);k.rod(p,p,y-.4,y+2.7,.1,'#5a4233')}
  k.prisma(horario([P(L*.38,-w*.3),P(L*.75,-w*.3),P(L*.75,w*.3),P(L*.38,w*.3)]),y-.4,1.4,'#eceae3');k.prisma(horario([P(L*.38,-w*.3),P(L*.75,-w*.3),P(L*.75,w*.3),P(L*.38,w*.3)]),y+1,1.6,vidrio,vidrio,k.n===2?'glass':'solid');yield
  yield* cubiertas.teja(k,{tc:'#9e694f'},horario([P(0,-w/2),P(L,-w/2),P(L,w/2),P(0,w/2)]),y+2.7)
  if(k.n===2)k.piso(r,'#6d5140',()=>y+2.6,'solid',true)
 },
 // Muro blanco con el nombre de Uniagraria: sol amarillo sobre surcos verdes y letras oscuras.
 // El renglón menor, en minúsculas, no se dibuja.
 *muroUniagraria(k,e){
  const [a,q]=e.p,L=len(a,q),y=k.altura(...mix(a,q,.5))+.15,verde='#23482c'
  k.prisma(cuadro(a,q,.24),y-.5,2.9,'#ecebe6',undefined,'cement');k.prisma(cuadro(a,q,.5),y+2.4,.16,'#a5664b');yield
  const pl=plano(k,a,q,.13,y),X=L*.36,Y=1.35,R=.68,g=k.n===2?14:8
  const gajo=(d,h,c,z)=>{const p=arco(X,Y,R,R,d,h,g);for(let i=1;i+1<p.length;i++)pl.cara([p[0],p[i],p[i+1]],c,z)}
  gajo(-8,188,'#eab331',0);gajo(188,352,'#2f8a3c',0)
  if(k.n===2){for(const [u,v] of [[-.5,-.3],[-.16,-.62],[.24,-.62],[.56,-.3]])pl.trazo([[X,Y-.02],[X+u*.55*R/.68,Y+v*.45],[X+u*R/.68*.9,Y+v*R/.68*.86]],.05,'#cfe08a',.006);pl.texto('UA',X-.3,X+.3,Y+.16,.34,'#f6f3e6',.14,.006)}
  pl.texto('UNIAGRARIA',X+.95,X+4.9,1.3,.56,verde,.17);if(k.n===2)pl.caja(X+5.1,.85,X+5.14,1.9,'#8aa07f',.004)
  pl.texto('LA U VERDE',X+5.35,X+6.95,1.52,.24,'#3f8a4a',.15);pl.texto('DE COLOMBIA',X+5.35,X+6.95,1.1,.22,'#3f8a4a',.15);yield
 },
 // Valla de ECCI sobre la malla: cuatro cuadros con letras, trazo de carbón y nombre.
 *avisoEcci(k,e){
  const [a,q]=e.p,f=borde(a,q),L=f.largo,y=k.altura(...mix(a,q,.5))+.1,gris='#3d434d'
  for(const u of [.3,L/2,L-.3]){const p=desde(f,u,.12);k.rod(p,p,y-.4,y+2.6,.09,'#3f6fa8')}
  k.prisma(cuadro(a,q,.2),y+2.5,4,'#eceded');yield
  const pl=plano(k,a,q,.105,y+2.5),t=L/11,C=1.3
  for(const [i,j,c,l] of [[0,1,'#2f3d5c','E'],[1,1,'#c23b3a','C'],[0,0,'#e0982f','C'],[1,0,'#2f3d5c','I']]){const x=.4*t+i*1.5,z=.25+j*1.45;pl.caja(x,z,x+C,z+C,c,.002);const w=anchoLetras(l,0)*.7;pl.texto(l+'',x+C/2-w/2,x+C/2+w/2,z+.3,.7,'#eceded',.16,.006)}
  pl.trazo([[.9*t,3.2],[2.1*t,3.7],[1.3*t,3.3],[2.9*t,3.75],[1.8*t,3.3],[3.2*t,3.45]],.12,gris,.004)
  pl.texto('UNIVERSIDAD',3.9*t,L-.6,2.95,.62,gris,.17);pl.texto('ECCI',3.8*t,L-.6,.4,2.2,'#3a4668',.24);yield
 },
 // Fachada de la capilla de Luis Amigó: espadaña blanca con remates y molduras ocres.
 *capillaAmigo(k,e){
  const [a,q]=e.p,f=borde(a,q),L=f.largo,y=k.altura(...mix(a,q,.5))+.15,o='#d6a03c',b='#eeece6',h=8.6,m=L/2
  // Nave y muro del frente; el hastial va por gajos de cuatro puntos, por delante y por detrás.
  k.prisma(horario([desde(f,.4,.15),desde(f,L-.4,.15),desde(f,L-.4,4),desde(f,.4,4)]),y-1,h,b,'#77746d','cement');yield
  const P=[[0,0],[0,h],[m-3.4,h+.4],[m-2.6,h+2],[m-1.3,h+2.7],[m-.55,h+4.6],[m+.55,h+4.6],[m+1.3,h+2.7],[m+2.6,h+2],[m+3.4,h+.4],[L,h],[L,0]],ida=plano(k,a,q,.2,y),vuelta=plano(k,q,a,.1,y)
  for(let i=1;i<P.length-2;i++){const [u,v]=P[i],[s,t]=P[i+1];ida.cara([[u,0],[s,0],[s,t],[u,v]],b,0,'cement');vuelta.cara([[L-s,h-1],[L-u,h-1],[L-u,v],[L-s,t]],b,0,'cement');if(k.n===2)ida.trazo([[u,v],[s,t]],.22,o,.01)}
  yield
  for(const u of [.45,L-.45]){const p=desde(f,u,.1);k.prisma(cuadro(desde(f,u-.45,.1),desde(f,u+.45,.1),.9),y+h-.3,1.1,b,b,'cement');k.rod(p,p,y+h+.8,y+h+2,.24,b)}
  const c=desde(f,m,.1);k.rod(c,c,y+h+4.5,y+h+6,.05,'#4a4c4c');ida.caja(m-.4,h+5.35,m+.4,h+5.45,'#4a4c4c',-.12);yield
  // Puerta en arco, óculo y nicho del remate.
  ida.caja(m-1.25,.02,m+1.25,2.9,'#4b3426',.02);const g=arco(m,2.9,1.25,1.25,0,180,8);for(let i=0;i<8;i++)ida.cara([[m,2.9],g[i],g[i+1]],'#4b3426',.02);ida.trazo([[m+1.4,0],[m+1.4,2.9],...arco(m,2.9,1.4,1.4,12,168,8),[m-1.4,2.9],[m-1.4,0]],.3,o,.03)
  for(const u of [m-3,m+3])ida.caja(u-.35,3.2,u+.35,4.5,vidrio,.02)
  ida.caja(m-2.4,4.75,m+2.4,5,o,.03);ida.caja(m-.6,5.7,m+.6,7.1,vidrio,.02);ida.trazo([[m-.7,5.6],[m-.7,7.1],...arco(m,7.1,.7,.7,168,12,6),[m+.7,7.1],[m+.7,5.6]],.18,o,.03);ida.caja(m-.4,h+1.1,m+.4,h+2.3,'#6d5a45',.02);yield
 },
 // Frente ciego de la Militar: ventanas en las puntas, nombre en dos renglones y escudo. Del escudo sólo se ve la silueta.
 *avisoMilitar(k,e){
  const [a,q]=e.p,L=len(a,q),pl=plano(k,a,q,.06,k.altura(...mix(a,q,.5))+.18),n='#2a2422',m=L/2,h=e.h
  for(const x of [1.6,L-3])pl.caja(x,h-3.9,x+1.4,h-2.4,vidrio);pl.caja(0,h-.4,L,h-.1,'#8f4d3a')
  pl.texto('UNIVERSIDAD MILITAR',m-6,m+6,h-1.55,.75,n,.18);pl.texto('NUEVA GRANADA',m-4,m+4,h-2.75,.75,n,.18);yield
  for(const [t,c,d] of [[1,n,0],[.8,'#d98b35',.006]]){const x=.8*t,y=h-4.1;pl.caja(m-x,y-.35*t,m+x,y+.8*t,c,d);pl.cara([[m-x,y-.35*t],[m,y-1.05*t],[m+x,y-.35*t]],c,d)}yield
 },
 // Iglú: media esfera de pocas caras.
 *cupula(k,e){
  const [a,q]=e.p,o=mix(a,q,.5),R=len(a,q)/2,y=k.altura(...o)+.18,M=k.n===2?10:6,H=k.n===2?3:2,P=(i,j)=>{const u=PI/2*j/H,v=2*PI*i/M;return k.punto([o[0]+R*cos(u)*cos(v),o[1]+R*cos(u)*sin(v)],y+R*.9*sin(u))}
  for(let i=0;i<M;i++)for(let j=0;j<H;j++)k.b.face('solid',j===H-1?[P(i+1,j),P(i,j),P(i,H)]:[P(i+1,j),P(i,j),P(i,j+1),P(i+1,j+1)],i%2?'#efefec':'#e2e3e0');yield
 },
 // Carpa de dos puntas sobre parales.
 *carpa(k,e){
  const p=horario(e.p),m=centro(p),y=k.altura(...m)+.18
  for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],q=[k.punto(b,y+2.6),k.punto(a,y+2.6),k.punto(m,y+e.h)];k.b.face('solid',q,e.c??(i%2?'#eeeeec':'#dfe0de'));k.b.face('solid',q.slice().reverse(),e.c??'#cfd0ce');k.rod(a,a,y-.4,y+2.65,.07,'#b9bcbc')}yield
 },
 // Pasillo cubierto: bóveda de lámina sobre parales, por tramos cortos que siguen el terreno.
 *pasillo(k,e){
  const [a,q]=e.p,f=borde(a,q),w=(e.w??2.6)/2,N=k.n===2?max(1,round(f.largo/5.5)):1,rojo='#a5332d',P=(u,v,h)=>k.punto(desde(f,u,v),k.altura(...desde(f,u))+.18+h),M=k.n===2?[[-w,2.5],[-w*.5,2.95],[w*.5,2.95],[w,2.5]]:[[-w,2.5],[0,3],[w,2.5]]
  // Lámina mirando hacia arriba (o hacia abajo) sin depender del rumbo del tramo.
  const lamina=(r,c,sube)=>{const s=(r[1][2]-r[0][2])*(r[2][0]-r[0][0])-(r[1][0]-r[0][0])*(r[2][2]-r[0][2])>0;k.b.face('solid',s===sube?r:r.reverse(),c)}
  for(let i=0;i<N;i++){
   const u=f.largo*i/N,v=f.largo*(i+1)/N
   for(let j=1;j<M.length;j++){const [A,h]=M[j-1],[B,g]=M[j];lamina([P(v,A,h),P(u,A,h),P(u,B,g),P(v,B,g)],e.c,true)}
   if(k.n===2){lamina([P(u,-w,2.48),P(v,-w,2.48),P(v,w,2.48),P(u,w,2.48)],'#8d918c',false);for(const s of [-w+.1,w-.1])k.b.rod('solid',rojo,P(u,s,-.3),P(u,s,2.5),.06,.06,4)}
   yield
  }
 },
 // Pórtico de la Universidad Libre en la Avenida 70: viga roja sobre dos torres de celosía, con nombre, escudo y campus.
 *porteriaLibre(k,e){
  const [a,q]=e.p,f=borde(a,q),L=f.largo,y=k.altura(...mix(a,q,.5))+.1,r='#c42a35',oro='#c9a969',H=5.2
  for(const u of [.4,L-.4]){
   const E=[[-.35,-.5],[.35,-.5],[.35,.5],[-.35,.5]].map(([s,t])=>desde(f,u+s,t))
   for(const p of E)k.b.rod('solid',r,k.punto(p,y-.5),k.punto(p,y+H),.05,.05,4)
   if(k.n===2)for(let i=0;i<6;i++)for(const [A,B] of [[E[2],E[3]],[E[0],E[1]],[E[1],E[2]]])k.b.rod('solid',r,k.punto(i%2?A:B,y+i*H/6),k.punto(i%2?B:A,y+(i+1)*H/6),.025,.025,4)
   yield
  }
  for(const s of [-.5,.5])k.b.rod('solid',r,k.punto(desde(f,0,s),y+H-.45),k.punto(desde(f,L,s),y+H-.45),.05,.05,4)
  if(k.n===2)for(let i=0;i<18;i++)k.b.rod('solid',r,k.punto(desde(f,L*i/18,.5),y+H-(i%2?.45:0)),k.punto(desde(f,L*(i+1)/18,.5),y+H-(i%2?0:.45)),.025,.025,4)
  yield
  k.prisma(cuadro(a,q,1.1),y+H,1.9,r);yield
  const pl=plano(k,a,q,.56,y+H)
  pl.texto('UNIVERSIDAD',L*.13,L*.40,1.08,.58,oro,.2);pl.texto('LIBRE',L*.2,L*.33,.25,.58,oro,.2);yield
  if(k.n===2){
   renglon(pl,'Campus',L*.62,1.1,.6,oro,.1,.2);renglon(pl,'El Bosque',L*.595,.24,.6,oro,.1,.2);yield
   // Escudo redondo: aro dorado, dos manos abiertas y el blasón encima.
   const X=L*.5,Y=.95;for(const [R,c,d] of [[.8,oro,.004],[.74,'#241a18',.008]]){const g=arco(X,Y,R,R,0,360,18);for(let i=1;i<g.length;i++)pl.cara([[X,Y],g[i-1],g[i]],c,d)}
   pl.trazo(arco(X,Y,.55,.55,0,360,18),.03,oro,.012)
   pl.cara([[X-.17,Y+.4],[X+.17,Y+.4],[X+.17,Y+.05],[X-.17,Y+.05]],oro,.012);pl.cara([[X-.17,Y+.05],[X,Y-.12],[X+.17,Y+.05]],oro,.012)
   for(const s of [-1,1])pl.cara([[X+s*.5,Y+.02],[X+s*.44,Y-.2],[X+s*.08,Y-.38],[X+s*.12,Y-.2]],oro,.012)
  }
  yield
 },
 // Esquina de vidrio de UniAgustiniana con el nombre en la corona.
 *avisoAgustiniana(k,e){
  const [a,q]=e.p,L=len(a,q),y=k.altura(...mix(a,q,.5))+.18,pl=plano(k,a,q,.04,y),u=L*.64,lado=[mix(a,e.lado,e.w/len(a,e.lado)),a]
  pl.caja(.6,.3,u,e.h-3.3,'#4f636d',0,k.n===2?'glass':'solid')
  const w=plano(k,...lado,.04,y);w.caja(.4,.3,e.w-.3,e.h-3.3,'#4f636d',0,k.n===2?'glass':'solid');yield
  if(k.n===2){for(const [g,M] of [[pl,u],[w,e.w]]){for(let x=.6;x<M;x+=2.2)g.caja(x-.05,.3,x+.05,e.h-3.3,'#2f3436',.05);for(let h=2.6;h<e.h-3.5;h+=2.6)g.caja(.6,h-.04,M-.3,h+.04,'#2f3436',.055)}pl.caja(u*.6-.25,0,u*.6+.25,e.h-3.2,'#b9b4a8',.09)}
  yield;pl.texto('UNIAGUSTINIANA',.5,u,e.h-2.1,1.35,'#2a3670',.2,.05);yield
 },
 // Tramo del muro pintado de la Calle 68 con el emblema de UniMonserrate: dos cumbres blancas, la U verde y el nombre.
 *muroMonserrate(k,e){
  const [a,q]=e.p,L=len(a,q),y=k.altura(...mix(a,q,.5))+.1,b='#eceaf2'
  k.prisma(cuadro(a,q,.24),y-.5,2.1,'#5d4396',undefined,'cement');yield
  const pl=plano(k,a,q,.13,y),X=1.3,Y=.45,s=.95
  if(k.n===2){
   for(const [x,h] of [[0,1],[.62,.82]]){pl.cara([[X+x*s,Y],[X+(x+.2)*s,Y],[X+(x+.5)*s,Y+h*s*.72],[X+(x+.42)*s,Y+h*s]],b);pl.cara([[X+(x+.42)*s,Y+h*s],[X+(x+.5)*s,Y+h*s*.72],[X+(x+.62)*s,Y+h*s*.5],[X+(x+.7)*s,Y+h*s*.62]],b,.002)}
   pl.trazo([[X+1.3*s,Y+.6],...arco(X+1.47*s,Y+.2,.16,.2,180,360,8),[X+1.63*s,Y+.6]],.07,'#9bc53d',.004)
   pl.texto('UNIMONSERRATE',X+1.85*s,X+1.85*s+3.5,Y+.02,.36,b,.13)
   for(let u=.15;u<L;u+=.14)k.b.rod('solid','#23252a',k.punto(mix(a,q,u/L),y+1.6),k.punto(mix(a,q,u/L),y+2.9),.014,.014,4)
  }
  yield
 },
 // Pórtico de la Distrital en la Carrera 51: viga oscura con el nombre sobre machones de piedra clara.
 *porticoDistrital(k,e){
  const [a,q]=e.p,f=borde(a,q),L=f.largo,y=k.altura(...mix(a,q,.5))+.1,P=(u,v,w)=>cuadro(desde(f,u),desde(f,v),w)
  for(const [u,v] of [[0,1.1],[L*.42,L*.42+.9],[L-1.1,L]]){k.prisma(P(u,v,1),y-.6,4,'#a89d84','#a89d84','cement');yield}
  k.prisma(P(-.4,L+.4,1.7),y+3.4,1.1,'#4a332b');yield
  const pl=plano(k,desde(f,-.4),desde(f,L+.4),.86,y+3.4);pl.texto('UNIVERSIDAD DISTRITAL',L*.2,L*.68,.6,.3,'#b08d5a',.17);pl.texto('FRANCISCO JOSE DE CALDAS',L*.2,L*.78,.18,.3,'#b08d5a',.17);yield
 },
 // Muro ciego de la Tecnológica hacia la Calle 68 Sur, con el nombre en letras de bronce arriba. El mural no se dibuja.
 *muroDistrital(k,e){
  const [a,q]=e.p,L=len(a,q),pl=plano(k,a,q,.06,k.altura(...mix(a,q,.5))+.18),c='#c2a56e',m=L/2,h=e.h
  pl.caja(0,h-.9,L,h-.35,'#6b4a3e');pl.texto('UNIVERSIDAD DISTRITAL',m-5.4,m+5.4,h-2,.7,c,.17);pl.texto('FRANCISCO JOSE DE CALDAS',m-6,m+6,h-3,.7,c,.17);pl.texto('FACULTAD TECNOLOGICA',m-5,m+5,h-4,.7,c,.17);yield
 },
 // Tablero inclinado de paneles solares sobre una cubierta.
 *paneles(k,e){
  const p=horario(e.p),y=k.altura(...centro(p))+.18+e.h;if(!k.n)return
  const [a,b,c,d]=cuatro(p),r=[k.punto(b,y+.15),k.punto(a,y+.15),k.punto(d,y+1.7),k.punto(c,y+1.7)];k.b.face('solid',r,'#26303d');k.b.face('solid',r.slice().reverse(),'#6f7476')
  if(k.n===2)for(let t=0;t<=6;t++){const u=mix(d,c,t/6);k.b.rod('solid','#7d8486',k.punto(u,y-.3),k.punto(u,y+1.7),.05,.05,4)}
  yield
 },
 // Letras SENA de bulto, verdes, sobre el prado del costado norte.
 *letrasSena(k,e){
  const [a,q]=e.p,L=len(a,q),y=k.altura(...mix(a,q,.5))+.35,alto=1.9,x0=L/2-3
  k.prisma(cuadro(mix(a,q,.5-3.3/L),mix(a,q,.5+3.3/L),1),y-.6,.6,'#8f8c86')
  for(const [s,c] of [[.34,'#4f9c90'],[.2,'#2f6f66'],[.06,'#2f6f66'],[-.08,'#2f6f66']])plano(k,a,q,s,y).texto('SENA',x0,x0+6,0,alto,c,.26,0)
  const v=plano(k,q,a,.1,y);v.texto('SENA',L/2-3,L/2+3,0,alto,'#2f6f66',.26,0);yield
 },
 // Fachada de Uniminuto Perdomo hacia la Carrera 72: paño claro con el emblema, vidrio oscuro y escalera a la vista.
 *fachadaPerdomo(k,e){
  const [a,q]=e.p,L=len(a,q),h=e.h,pl=plano(k,a,q,.05,k.altura(...mix(a,q,.5))+.18),o='#262d32',g=k.n===2?'glass':'solid',b='#f2f2ee'
  pl.caja(L*.31,9.6,L*.985,h-1.6,o,0,g);pl.caja(L*.31,.1,L*.985,6.2,o,0,g);pl.caja(0,7,L,8.8,'#3a4247',0,g);yield
  if(k.n===2){
   for(let i=0;i<7;i++){pl.caja(L*.31,12.2+i*3.45,L*.7,13+i*3.45,'#6b7276',.03);pl.trazo([[L*.72,9.8+i*3.45],[L*.97,11.6+i*3.45]],.22,'#7d8486',.03);pl.trazo([[L*.97,11.6+i*3.45],[L*.72,13.2+i*3.45]],.22,'#5f676b',.03)}
   pl.caja(L*.7,9.6,L*.7+.3,h-1.6,'#8d8064',.04);pl.caja(0,7.9,L,8,'#aeb3b3',.3);yield
   // Emblema: M y D partidas por una cruz alta con dos brazos abiertos.
   const X=L*.155,Y=h-9.2;pl.trazo([[X-2.2,Y],[X-2.2,Y+1.9],[X-1.35,Y+.8],[X-.5,Y+1.9],[X-.5,Y]],.36,b,.02);pl.trazo([[X+.55,Y],[X+.55,Y+1.9],...arco(X+1.05,Y+.95,.95,.95,90,-90,8),[X+.55,Y]],.36,b,.02)
   pl.trazo([[X+.02,Y-1.5],[X+.02,Y+3.2]],.26,b,.03);pl.trazo([[X+.02,Y+2],[X+1.3,Y+3.1]],.24,b,.035);pl.trazo([[X+.02,Y+2],[X-.9,Y+2.7]],.2,b,.035)
  }
  pl.texto('UNIMINUTO',L*.155-3.1,L*.155+3.1,h-12.2,.95,b,.2,.02);yield
 },
 // Escalera de emergencia de acero pegada a una fachada: descansos, tramos y parales.
 *escaleraMetal(k,e){
  const f=borde(...e.p),L=f.largo,y=k.altura(...mix(...e.p,.5))+.18,W=e.w,N=e.q,P=e.h/N,c=e.c??'#9da3a6',R=(u,v,s,t)=>horario([desde(f,u,-s),desde(f,v,-s),desde(f,v,-t),desde(f,u,-t)])
  if(k.n<2){k.prisma(R(0,L,0,W),y-.5,e.h+.5,c);yield;return}
  for(const u of [0,L])for(const s of [0,W])k.b.rod('solid',c,k.punto(desde(f,u,-s),y-.5),k.punto(desde(f,u,-s),y+e.h+1),.12,.12,4)
  for(let i=0;i<=N;i++){
   k.prisma(R(0,L*.24,0,W),y+i*P-.12,.12,c);k.prisma(R(L*.76,L,0,W),y+i*P-.12,.12,c);k.paño(f,0,L,y+i*P+.95,.06,c,'solid',.02)
   if(i<N)for(const [A,B,s] of [[.24,.76,.02],[.76,.24,-W*.5]]){const h=y+(i+(s<0?.5:0))*P,p=desde(f,L*A,s),q=desde(f,L*B,s),r=[k.punto(p,h-.15),k.punto(q,h+P/2-.15),k.punto(q,h+P/2+.12),k.punto(p,h+.12)];k.b.face('solid',r,c);k.b.face('solid',r.slice().reverse(),c)}
   yield
  }
 },
 *techo(k,e){const p=horario(e.p),y=k.altura(...centro(p))+.18;for(const [i,a] of p.entries())for(const t of k.n===2?[.04,.5]:[.04]){const q=mix(mix(a,p[(i+1)%p.length],t),centro(p),.04);k.rod(q,q,y-.6,y+e.h+.1,.1,'#7d8486')}k.prisma(p,y+e.h,.18,e.c,e.c);yield}
}
const choques={
 porticoDistrital(e){const f=borde(...e.p),L=f.largo;return [[0,1.1],[L*.42,L*.42+.9],[L-1.1,L]].map(([u,v])=>[desde(f,u),desde(f,v),1])},
 letrasSena(e){const [a,q]=e.p,L=len(a,q);return [[mix(a,q,.5-3/L),mix(a,q,.5+3/L),1]]},
 muroMonserrate(e){return [[...e.p,.4]]},
 porteriaLibre(e){const f=borde(...e.p);return [.4,f.largo-.4].map(u=>[desde(f,u,-.6),desde(f,u,.6),1])},
 escaleraMetal(e){const f=borde(...e.p);return [[desde(f,0,-e.w/2),desde(f,f.largo,-e.w/2),e.w]]},
 porteriaUniagraria(e){const f=borde(...e.p),L=f.largo;return [[desde(f,L*.38),desde(f,L*.75),e.w*.6]]},
 muroUniagraria(e){return [[...e.p,.4]]},
 avisoEcci(e){return [[...e.p,.3]]},
 capillaAmigo(e){const f=borde(...e.p);return [[desde(f,.2,2),desde(f,f.largo-.2,2),4.2]]},
 porteriaBosque(e){const [a,q]=e.p,L=len(a,q),t=(u,v,w)=>[mix(a,q,u/L),mix(a,q,v/L),w];return [t(0,.9,3),t(4.2,5.7,3),t(L-3.2,L-2,3),t(L-1.7,L+1.5,.5)]},
 escaleraF(e){const f=borde(...e.p),m=[desde(f,0,-e.w/2),desde(f,f.largo,-e.w/2)];return [[...m,e.w]]},
 capilla(e){const f=borde(...e.p);return [[desde(f,0,e.w/2),desde(f,f.largo,e.w/2),e.w]]},
 avisoSalle(e){return [[...e.p,1.7]]},
 cupula(e){const l=len(...e.p);return [[...e.p,l*.7]]},
 avisoUSB(e){return [[...e.p,.3]]},
 urgencias(e){const f=borde(...e.p);return [[desde(f,.2,-.5),desde(f,1.9,-.5),.4]]}
}

export function* dibujar(b,t,n,d,altura,T){
 if(!celdasUniversidades.has(t.id))return
 const id=t.id,s=tools(b,altura,T,n),k={...herramientas(b,altura,T),...s,b,T,n,calles:(d?.[0]??[]).filter(v=>v[2]!=='Vía de servicio').map(v=>v[3])}
 for(const ed of edificios)if(celdaDe(centro(ed.p))===id){yield* edificio(k,ed);yield}
 // A media distancia quedan el piso y las rayas, sin arcos ni tableros.
 const sinArcos=n===2?s:{...s,segment(){},box(){}}
 for(const c of universidades){
  // Rampa de concreto de cada portería, desde el patio hasta el andén.
  if(n)for(const [x,z,w] of c.puertas)if(celdaDe([x,z])===id){
   const r=cerrada(c.lindero),e=r.slice(1).map((q,i)=>borde(r[i],q)).reduce((a,q)=>aLinea([x,z],[a.a,a.q])<=aLinea([x,z],[q.a,q.q])?a:q),E={...e,a:[x,z]},g=dentro(c.lindero,...desde(E,0,6))?1:-1
   s.ground([desde(E,-w/2,-4.5*g),desde(E,w/2,-4.5*g),desde(E,w/2,5*g),desde(E,-w/2,5*g)],.183,'#c9c7bf','paving',true);yield
  }
  // A media distancia, en las del occidente sólo quedan las plazoletas grandes.
  const aqui=q=>celdaDe(centro(q))===id,sobrio=n===1&&piel.has(c.id)
  // El asfalto propio va 1,5 cm por encima de las losas del barrio (.199): a la misma altura se cruzaban en triángulos (source/pisos_encimados.mjs).
  for(const [i,[m,q,co]] of c.pisos.entries())if((n||m!=='paving')&&!(sobrio&&m==='paving'&&area(q)<900)&&aqui(q))yield* (n<2&&piel.has(c.id)?llano:explanada)(s,q,m==='grass'?.2:m==='paving'?.172+i%3*.002:.216+i%3*.002,co,m)
  for(const a of c.anillos)if(aqui(a[0]))yield* anillo(k,a,sobrio?24:8)
  for(const q of c.canchas)if(aqui(q[1]))if(n<2&&piel.has(c.id)){if(tonoCancha[q[0]])yield* llano(s,q[1],.21,tonoCancha[q[0]],'solid')}else yield* cancha(sinArcos,q)
  for(const [w,m,l,co] of c.vias)if((n||m==='road')&&!sobrio&&celdaDe(l[l.length>>1])===id)yield* cinta(k,l,w,m==='road'?.212:.186,co??(m==='road'?'#bcbcbf':'#a99b82'),m)
  if(!n)continue
  for(const e of c.extras)if(!(sobrio&&['techo','carpa'].includes(e.t))&&celdaDe(mix(e.p[0],e.p[1],.5))===id)yield* piezas[e.t](k,e,c)
 }
 if(n===2){let i=0;for(const [p,q] of cajones)if(celdaDe(p)===id){s.strip(p,q,.1,.222,'#e4e4dc','solid',true);if(++i%10===0)yield}}
}
