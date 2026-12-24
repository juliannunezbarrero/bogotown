// Sede de Compensar de la Avenida 68 y su Centro Urbano de Recreación, al otro lado de la Carrera 69:
// edificios, estadio, canchas, plaza de eventos, piletas, vías internas, senderos y parqueaderos.
// El trazado está en compensarDatos.js; las rejas y porterías, en source/predios/cerramientos/compensar.json;
// el puente peatonal de la 69, en crucesZonas.js.
import {borde,centro,desde,entre,herramientas,horario,recta} from './nacional.js'
import {explanada} from './predioPolicia.js'
import {tools} from './parquesSalitre.js'
import {cupo} from './cupos.js'
import {cargarPagina} from './relieve.js'
import {E,marco,rect,globos,reemplazados,edificios,canchas,patinaje,tribunas,calles,glorieta,pisos,eventos,piletas,redonda,lagos,ponton,arroyo,senderos,rotondas,fuentes,filas,luces,tanque,arco,marquesina,techosPorteria} from './compensarDatos.js'
const {hypot,cos,sin,PI,ceil,round,floor,max,min,abs,atan2}=Math
const ladrillo='#b0664a',oscuro='#8f4f39',concreto='#c3bfb4',vidrio='#4a5c62',hierro='#4a4c4c',beige='#a4977c',blanco='#e8e7e1',asfalto='#bcbcbf',raya='#e4e4dc'
const LAD='ladrilloFoto'
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const celdasCompensar=['-17_15','-17_16','-16_15','-16_16','-16_17','-15_15','-15_16','-15_17','-14_15','-14_16','-14_17']
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],len=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
export function dentro(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}
 return d
}
const enSede=(x,z)=>globos.some(g=>dentro(g,x,z))
const aLinea=(p,l)=>{let m=Infinity;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((p[0]-a)*u+(p[1]-b)*v)/(u*u+v*v||1)));m=min(m,hypot(p[0]-a-u*t,p[1]-b-v*t))}return m}
// El coliseo abierto: una cubierta inclinada sobre pórticos, con gradería por dentro.
export const pabellon=[[-3877.4,3813.6],[-3855.4,3842],[-3873.6,3862.8],[-3902,3827]]
const gradaPabellon=[mix(pabellon[0],pabellon[1],.5),atan2(pabellon[1][1]-pabellon[0][1],pabellon[1][0]-pabellon[0][0])]
const mE=marco(eventos[0],eventos[1],E),mP=marco(piletas[0],piletas[1],piletas[2])
const cuadroPileta=([u,l],w=piletas[4])=>[mP(u-l/2,-w/2),mP(u+l/2,-w/2),mP(u+l/2,w/2),mP(u-l/2,w/2)]

// Las páginas de relieve vecinas: hay canchas y edificios sobre el borde de las celdas.
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
const propios=new Set(edificios.map(e=>e.id))
export const sustituye=id=>propios.has(id)
// Datos de la celda: huellas nuevas, sin las canchas y sendas genéricas, y sin árboles sobre lo construido.
export function arboladoOnce(id,d){
 if(!celdasCompensar.includes(id)||d[2].some(z=>z[3]==='compensar'))return
 d[1]=d[1].filter(p=>!reemplazados.has(p[0]))
 for(const e of edificios)if(celdaDe(centro(e.p))===id)d[1].push([e.id,e.q??2,5,horario(e.p).map(p=>[...p]),[]])
 // 'simonBolivar' marca el agua que dibuja su módulo; la zona sigue sirviendo al mapa y a la colisión.
 for(const z of d[2])if(z[0]===3&&z[1].length&&enSede(...centro(z[1])))z[2]='simonBolivar'
 d[2]=d[2].filter(([t,r])=>{
  if(t===1||t===2||!r.length)return true
  const [x,z]=centro(r)
  if(t===3)return !(x>-3965&&x<-3925&&z>3870&&z<3905)
  return !enSede(x,z)&&!r.some(p=>enSede(...p)&&t!==8&&p[0]<-3690)
 })
 // Sólo para el mapa: las canchas y la plaza las dibuja este módulo.
 for(const [,x,z,f,l,w] of canchas)if(celdaDe([x,z])===id)d[2].push([5,rect(x,z,f,l,w),'mapa','compensar'])
 d[2].push([5,[],'mapa','compensar'])
 const previo=d[0].sinAnden
 d[0].sinAnden=(x,z)=>previo?.(x,z)||enSede(x,z)
 d[3]=d[3].filter(([x,z])=>!enSede(x,z)||libre([x,z]))
}
const plantas=[...edificios.map(e=>e.p),...canchas.map(([,x,z,f,l,w])=>rect(x,z,f,l+3,w+3)),...tribunas.map(t=>rect(...t.c,t.f,t.l+2,t.w+2)),
 rect(patinaje[0],patinaje[1],patinaje[2],patinaje[3]+3,patinaje[4]+3),rect(eventos[0],eventos[1],E,53,53),rect(...piletas.slice(0,3),64,15),pabellon,
 rect(...marquesina),...techosPorteria.map(t=>rect(...t)),...pisos.filter(p=>p[0]!=='paving').map(p=>p[2])]
const cerradas=[...edificios.map(e=>e.p),rect(eventos[0],eventos[1],E,51,51),pabellon]
function libre(p){
 return !cerradas.some(r=>aLinea(p,[...r,r[0]])<2.6)&&!plantas.some(r=>dentro(r,...p))&&!calles.some(([w,l])=>aLinea(p,l)<w/2+1.4)&&!senderos.some(([w,,l])=>aLinea(p,l)<w/2+.7)&&
  ![glorieta,redonda,...rotondas,...fuentes].some(([x,z,r])=>hypot(p[0]-x,p[1]-z)<r+1)&&!luces.some(l=>len(p,l)<2.5)&&!lagos.some(r=>dentro(r,...p)||aLinea(p,[...r,r[0]])<1.5)&&len(p,tanque)>5&&aLinea(p,arco)>3&&aLinea(p,arroyo)>2.2
}
// Permite pasar sobre el agua por el tablero (sedes.js).
export function pisoMuelle(x,z,r=0){
 const [a,b,w]=ponton,l=len(a,b),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,s=(x-a[0])*u+(z-a[1])*v
 return abs((z-a[1])*u-(x-a[0])*v)>w/2-r||s<-.4||s>l+.4?null:.315
}
// Colisión de lo que no es un edificio cerrado.
export function murosInstitucionales(id,poner){
 const pon=(x,z,...r)=>{if(celdaDe([x,z])===id)poner(x,z,...r)}
 for(const u of [-15,15])for(const v of [-15,15])pon(...mE(u,v),1.6,1.6,E)
 for(const [a,b,c] of paneles())pon(...mE(...mix(a,b,.5)),c?.3:len(a,b),c?len(a,b):.3,E)
 for(const t of tribunas)pon(...t.c,t.l,t.w,t.f)
 {const [c,f]=gradaPabellon,p=marco(...c,f);pon(...p(0,4.6),30,6,f)}
 for(let i=0;i<4;i++)for(const s of [.04,.5]){const p=mix(pabellon[i],pabellon[(i+1)%4],s);pon(...p,.5,.5,0)}
 for(const [x,z,h,r] of luces)pon(x,z,r?1.3:.4,r?1.3:.4,0)
 for(const u of [-1.6,1.6])for(const v of [-1.6,1.6])pon(tanque[0]+u,tanque[1]+v,.3,.3,0)
 for(const p of arco)pon(...p,2.4,2.4,1.18)
 for(const [x,z,r] of fuentes)pon(x,z,r*1.7,r*1.7,0)
 for(const p of postesPorteria())pon(...p,.9,.9,0)
 {const p=marco(...marquesina.slice(0,3));for(const u of [-4.4,4.4])for(const v of [-3.4,3.4])pon(...p(u,v),.4,.4,0)}
}
const postesPorteria=()=>techosPorteria.flatMap(([x,z,f,l])=>{const p=marco(x,z,f);return [p(-l/2+.6,0),p(l/2-.6,0)]})
// Telones de la plaza de eventos: tramos por lado, con un paso de 7 m en el centro de cada uno.
function paneles(){
 const r=[],m=eventos[3]/2
 for(const s of [-1,1])for(const [a,b] of [[-m,-3.5],[3.5,m]]){r.push([[a,s*m],[b,s*m],false],[[s*m,a],[s*m,b],true])}
 return r
}

// ---------- Parqueaderos ----------
export const cajones=[]
for(const [a,b,lados,lleno] of filas){
 const l=len(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1],u[0]]
 for(const f of lados===2?[-1,1]:[0])for(let i=0;(i+1)*2.6<=l;i++){
  const s=(i+.5)*2.6,x=a[0]+u[0]*s+v[0]*2.4*f,z=a[1]+u[1]*s+v[1]*2.4*f,g=f||1
  cajones.push({x,z,a:atan2(-v[0]*g,v[1]*g),ocupado:(i*29+round(abs(x+z))*17)%23<23*lleno,raya:[[x-u[0]*1.3-v[0]*2.3,z-u[1]*1.3-v[1]*2.3],[x-u[0]*1.3+v[0]*2.3,z-u[1]*1.3+v[1]*2.3]]})
 }
}
export const parqueaderos=[{id:'compensar',suelo:.2,cupos:cajones.map(c=>cupo(c.x,c.z,c.a,{ocupado:c.ocupado}))}]

// ---------- Logo: seis círculos naranja y la palabra en trazo redondo, en vector ----------
// Medidas sobre un cuadro de 1181 × 325 unidades, y hacia abajo.
const circulos=[[166,54],[270,54],[55,165],[165,165],[166,270],[270,270]]
const arcoT=(x,y,r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+r*cos(t),y+r*sin(t)]})
const letras=[
 arcoT(370,162,40,-45,-315,14),arcoT(471,162,40,0,360,18),
 [[538,208],[538,117]],[...arcoT(565.5,146,27.5,180,360,8),[593,208]],[...arcoT(621,146,28,180,360,8),[649,208]],
 [[682,240],[682,117]],arcoT(722,162,40,0,360,18),[[790,189],...arcoT(818,162,40,-46,-318,14)],
 [[882,208],[882,117]],[...arcoT(912.5,147,30.5,180,360,8),[943,208]],
 [...arcoT(995,139.5,22,-30,-270,9),...arcoT(995,184,22,-90,150,9)],arcoT(1078,162,40,0,360,18),[[1118,208],[1118,117]],
 [[1153,208],[1153,117]],arcoT(1181,146,28,180,280,4)
]
// e: borde de la fachada; u: centro; y: centro en altura; alto: alto de los círculos.
export function logo(k,e,u,y,alto,salida,tinta='#2a2423'){
 const s=alto/325,P=([x,w])=>[u-(x-590)*s,y-(w-162)*s]
 const cara=(q,c,d)=>{
  const p=q.map(P),a=p.reduce((t,[x,z],i)=>{const [m,n]=p[(i+1)%p.length];return t+x*n-z*m},0)
  if(a>0)p.reverse()
  k.b.face('solid',p.map(([a,h])=>k.punto(desde(e,a,salida+d),h)),c)
 }
 const N=k.n===2?18:9
 for(const [i,[x,w]] of circulos.entries())for(let j=1;j<N-1;j++){
  const q=t=>[x+54*cos(t*2*PI/N),w+54*sin(t*2*PI/N)]
  cara([q(0),q(j),q(j+1)],'#f26a1b',i*.002)
 }
 if(k.n<2&&alto<1.2)return
 for(const [i,l] of letras.entries())for(let j=1;j<l.length;j++){
  const [a,b]=l[j-1],[c,d]=l[j],L=hypot(c-a,d-b),m=8.4,x=(d-b)/L*m,z=-(c-a)/L*m,o=l.length>2?1.4/L:0,A=a-(c-a)*o,B=b-(d-b)*o
  cara([[A+x,B+z],[c+x,d+z],[c-x,d-z],[A-x,B-z]],tinta,(i%3)*.002)
 }
}

// ---------- Edificios ----------
const lados=p=>p.map((a,i)=>borde(a,p[(i+1)%p.length]))
// La cara cuyo exterior mira más hacia (nx,nz).
const cara=(p,nx,nz)=>lados(p).reduce((a,e)=>{const v=(e.uz*nx-e.ux*nz)*(e.largo>4?1:.2);return !a||v>a.v?{e,v}:a},null).e
function cintas(k,e,y,h,q,[s,a],m=.7){
 if(e.largo<2.6)return
 for(let f=0;f<q;f++){
  const g=y+f*h/q+s
  k.paño(e,m,e.largo-m,g,a,vidrio,k.n?'glass':'solid',.035)
  if(k.n===2){
   k.paño(e,m-.1,e.largo-m+.1,g-.14,.14,concreto,'solid',.12)
   const c=max(1,round((e.largo-2*m)/1.8));for(let j=0;j<=c;j++){const u=m+(e.largo-2*m)*j/c;k.paño(e,max(0,u-.035),u+.035,g,a,hierro,'solid',.09)}
  }
 }
}
function* cuerpo(k,ed,p,y){
 for(const e of lados(p)){
  if(e.largo<.02)continue
  k.paño(e,0,e.largo,y-1.4,ed.h+1.4,ed.c,LAD)
  if(k.n&&e.largo>2)k.paño(e,0,e.largo,y+ed.h-.16,.18,concreto,'solid',.05)
  if(ed.v)cintas(k,e,y,ed.h,ed.q,ed.v)
  yield
 }
 k.piso(p,ed.tc,()=>y+ed.h-.02);yield
}
const formas={
 // Cubo de la sede: muro cortina con parasoles hacia la 68, torres de escaleras y patio cubierto.
 *cubo(k,ed,p,y){
  const e=cara(p,cos(E),sin(E)),a=6,b=e.largo-6,h=ed.h
  k.prisma(recta(e,(a+b)/2,.35,b-a,.7),y+1,h-.7,'#5f757c','#a7aca9','solid')
  k.paño(e,a,b,y+1.1,h-1,'#6f878d','glass',.74)
  if(k.n){
   for(let f=0;f<4;f++){const g=y+1.1+f*3.6;k.paño(e,a,b,g+3.1,.42,'#c4c6c0','solid',.8);for(let v=0;v<(k.n===2?f>2?7:3:0);v++)k.paño(e,a,b,g+.5+v*(f>2?.42:.9),.06,'#8f9a9b','solid',1.05);yield}
   const c=round((b-a)/2.9);for(let j=0;j<=c;j++){const u=a+(b-a)*j/c;k.paño(e,u-.05,u+.05,y+1,h-.8,'#d5d8d4','solid',1.1)}
   yield
  }
  const M=marco(-3726,4030,E),torre=(u,v,r,H,n=k.n===2?14:8)=>{k.prisma(Array.from({length:n},(_,i)=>{const [x,z]=M(u,v);return [x+r*cos(i*2*PI/n),z+r*sin(i*2*PI/n)]}),y-1,H+1,ladrillo,'#9b4a3c',LAD)}
  torre(17.4,20,2.7,h+2.2);torre(16.4,-20.4,3,h+2.4);torre(-17.6,19.6,2.7,h+2.2);torre(-18,-13,3,h+2);yield
  // Costado del acceso vehicular: tres torres de ladrillo y balcones ciegos entre ellas.
  for(const [u,H] of [[11,20.6],[.6,19.4],[-12,18.2]]){k.prisma(rect(...M(u,-22.4),E,4.6,4.4),y-1,H+1,ladrillo,'#9a8d80',LAD);yield}
  for(const [u,l] of [[5.9,5.4],[-5.6,7.6]])for(let f=0;f<3;f++){k.prisma(rect(...M(u,-22),E,l,2.2),y+1.2+f*4.4,3.1,oscuro,'#8b857a',LAD);yield}
  // Patio con lucernario perimetral.
  k.prisma(rect(...M(-1,-.6),E,16,21),y+h-.1,1.3,'#7f8f95','#8c9a9d');k.prisma(rect(...M(-1,-.6),E,12,16.4),y+h+1.1,.5,'#9c3b3a','#9c3b3a')
  if(k.n)for(const u of [0,1.4])k.rod(M(13+u,-21.4),M(13+u,-21.4),y+20.4,y+24.6,.05,'#d8d8d8')
  yield
 },
 // Vestíbulo: visera gris curva con el logo, vidrio y pórtico de ladrillo.
 *vestibulo(k,ed,p,y){
  const e=cara(p,sin(E),-cos(E)),l=e.largo,N=k.n?8:3,R=t=>desde(e,1+(l-2)*t,.4+1.5*sin(PI*t))
  k.paño(e,.8,l-.8,y+.1,6.3,'#3c4b50','glass',.05)
  if(k.n)for(let u=.8;u<l-.6;u+=1.7)k.paño(e,u,u+.08,y+.1,6.3,'#8d9292','solid',.1)
  for(let i=0;i<N;i++){
   const a=R(i/N),b=R((i+1)/N)
   k.b.face('solid',[k.punto(b,y+6.5),k.punto(a,y+6.5),k.punto(a,y+9.7),k.punto(b,y+9.7)],'#a2a5a4')
   k.b.face('solid',[k.punto(desde(e,1+(l-2)*i/N,0),y+6.5),k.punto(a,y+6.5),k.punto(b,y+6.5),k.punto(desde(e,1+(l-2)*(i+1)/N,0),y+6.5)],'#7c7f7e')
   k.piso([desde(e,1+(l-2)*i/N,0),a,b,desde(e,1+(l-2)*(i+1)/N,0)],'#8f9291',()=>y+9.7)
  }
  yield
  if(k.n)logo(k,borde(R(1),R(0)).largo?e:e,l*.5,y+8.05,1.9,2)
  yield
  k.prisma(recta(e,l*.42,1,5.4,2.2),y-.6,4.4,ladrillo,oscuro,LAD);k.paño(e,l*.42-1.7,l*.42+1.7,y+.05,2.7,'#2d3335','glass',2.14);yield
  // Pirámide de vidrio oscuro.
  const c=centro(p),q=p.map(a=>entre(a,c,.06)),t=p.map(a=>entre(a,c,.72))
  for(let i=0;i<4;i++){
   const j=(i+1)%4;k.b.face('glass',[k.punto(q[j],y+9.7),k.punto(q[i],y+9.7),k.punto(t[i],y+12.6),k.punto(t[j],y+12.6)],'#3b434b')
   if(k.n)for(let s=0;s<=6;s++)k.rod(entre(q[i],q[j],s/6),entre(t[i],t[j],s/6),y+9.75,y+12.65,.06,'#70777c')
   yield
  }
  k.piso(t,'#565d63',()=>y+12.6);yield
 },
 *auditorio(k,ed,p,y){
  const e=cara(p,cos(E),sin(E))
  k.paño(e,1,e.largo-1,y+8.6,1.5,vidrio,k.n?'glass':'solid',.04)
  if(!k.n)return
  for(const u of [6,18,30]){k.prisma(recta(e,u,1.5,4.6,3),y-1,7.6,ladrillo,'#9c3b3a',LAD);k.paño(e,u-1.6,u+1.6,y+3,1.6,vidrio,'glass',3.06);yield}
  for(let i=1;i<7;i++){const a=lados(p).find(g=>abs(g.largo-40)<1),q=entre(a.a,a.q,i/7),r=desde(borde(a.a,a.q),a.largo*i/7,-22);k.rod(q,r,y+ed.h+.03,y+ed.h+.03,.05,'#b9bab6')}
  yield
 },
 *coliseo(k,ed,p,y){
  // Zócalo de ladrillo, faja de vidrio y cubierta azul a dos aguas con canal al centro.
  for(const e of lados(p)){
   k.paño(e,.6,e.largo-.6,y+4.6,2.7,'#59696f',k.n?'glass':'solid',.04)
   if(k.n){k.paño(e,0,e.largo,y+7.5,1.4,'#8d9698','solid',.06);for(let u=.6;u<e.largo;u+=k.n===2?3:6)k.paño(e,u,u+.22,y+4.4,3.2,'#d3d5d2','solid',.12)}
   yield
  }
  const [a,b,c,d]=p.map(q=>{const m=centro(p);return entre(q,m,-.035)}),m=entre(a,d,.5),n=entre(b,c,.5),h=y+ed.h
  for(const [q,z] of [[[a,b,n,m],0],[[m,n,c,d],1]]){k.piso(q,z?'#a3c3d8':ed.tc,t=>h+(min(len(t,m),len(t,n))<.1?1.7:.05));yield}
  for(const [q,r,s] of [[d,a,m],[b,c,n]])k.b.face('solid',[k.punto(r,h),k.punto(q,h),k.punto(s,h+1.7)],'#8ba3b3')
  k.rod(m,n,h+1.72,h+1.72,.16,'#6f93ad');yield
 },
 *bolera(k,ed,p,y){
  const e=cara(p,-.62,.78),f=cara(p,-.8,-.6)
  for(const g of [e,f]){k.paño(g,1,g.largo-1,y+3.9,3.4,'#8c9293','cement',.05);k.paño(g,1,g.largo-1,y+.5,2.4,vidrio,k.n?'glass':'solid',.04);if(k.n)for(let u=1;u<g.largo-.8;u+=3.2)k.paño(g,u,u+.14,y+.5,6.8,hierro,'solid',.12);yield}
  const c=centro(p),q=p.map(a=>entre(a,c,-.03));k.prisma(q,y+ed.h-.1,.35,'#a9ada8',ed.tc);yield
  if(k.n)for(const t of [.3,.62])k.rod(entre(q[0],q[1],t),entre(q[3],q[2],t),y+ed.h+.3,y+ed.h+.3,.09,'#8b908c')
 },
 *mofli(k,ed,p,y){
  // Salón de juegos acristalado con cubierta azul en L.
  for(const e of lados(p)){k.paño(e,.3,e.largo-.3,y+.3,3.7,'#6d7f83',k.n?'glass':'solid',.05);if(k.n)for(let u=.3;u<e.largo;u+=2.4)k.paño(e,u,u+.09,y+.3,3.7,hierro,'solid',.1);yield}
  const c=centro(p);k.prisma(p.map(a=>entre(a,c,-.05)),y+ed.h-.05,.35,'#2a62ad',ed.tc);yield
 },
 // Unidad de la Calle 49A: balcones claros, patio cubierto y paneles solares.
 *unidad(k,ed,p,y){
  const h=y+ed.h
  const c=[[-4124,4043.6],[-4110.6,4054.4],[-4120.6,4066],[-4133,4054.6]],m=centro(c)
  for(let i=0;i<4;i++)k.b.face('solid',[k.punto(c[(i+1)%4],h+.1),k.punto(c[i],h+.1),k.punto(m,h+2.6)],i%2?'#cfcfc7':'#c2c2ba')
  yield
  if(!k.n)return
  for(const [x,z,l,w,f] of [[-4129,4045,9,3.4,-.69],[-4139,4053,9,3.4,-.69],[-4151,4068,11,8,.03],[-4094,4060.5,10,3.4,-.69],[-4113,4075.6,8,4,-.69],[-4102,4077,9,4,.86],[-4096.6,4072,9,4,.86]]){
   const q=rect(x,z,f,l,w);k.piso(horario(q),'#1f2b45',()=>h+.32);yield
  }
  for(const e of lados(p))if(e.largo>13&&e.uz*.2-e.ux*-.97>-.2)for(let f=1;f<4;f++){const g=y+f*ed.h/4;k.prisma(recta(e,e.largo*.24,.55,4.2,1.1),g-.15,.95,'#e3e2dc','#c7c4ba');yield}
 },
 // Naves de las piscinas: vidrio alto entre machones y cerchas blancas por encima de la cubierta.
 *nave(k,ed,p,y){
  for(const e of lados(p)){
   if(e.largo<3)continue
   k.paño(e,.5,e.largo-.5,y+2.9,5.6,'#6c8087',k.n?'glass':'solid',.05)
   if(k.n){const c=max(1,round(e.largo/(k.n===2?3.6:7.2)));for(let j=0;j<=c;j++){const u=e.largo*j/c;k.paño(e,max(0,u-.24),min(e.largo,u+.24),y,8.8,concreto,'cement',.14)}k.paño(e,.5,e.largo-.5,y+5.6,.09,hierro,'solid',.1)}
   yield
  }
  const [x,z,l,w]=ed.eje,M=marco(x,z,1.018),h=y+ed.h
  k.piso([M(-l/2+1.4,-w/2+1.4),M(l/2-1.4,-w/2+1.4),M(l/2-1.4,w/2-1.4),M(-l/2+1.4,w/2-1.4)],'#a7afb3',()=>h+.25)
  if(!k.n)return
  const cercha=(a,b)=>{
   const n=ceil(len(a,b)/(k.n===2?3:6));k.rod(a,b,h+.3,h+.3,.12,blanco);k.rod(a,b,h+1.7,h+1.7,.12,blanco)
   for(let i=0;i<n;i++){const p=entre(a,b,i/n),q=entre(a,b,(i+.5)/n),r=entre(a,b,(i+1)/n);k.rod(p,q,h+.3,h+1.7,.07,blanco);k.rod(q,r,h+1.7,h+.3,.07,blanco)}
  }
  for(let u=-l/2+l/(l>40?6:3);u<l/2-2;u+=l/3){cercha(M(u,-w/2-1),M(u,w/2+1));yield}
  cercha(M(-l/2-1,0),M(l/2+1,0));yield
 },
 *terrazaCur(k,ed,p,y){
  if(!k.n)return
  for(const e of lados(p).slice(0,4)){k.rod(e.a,e.q,y+ed.h+1,y+ed.h+1,.05,hierro);k.rod(e.a,e.a,y+ed.h,y+ed.h+1,.05,hierro)}
  yield
  for(const [x,z] of [[-4264,3972.5],[-4258,3969.6],[-4261.6,3977.6],[-4254.6,3974]]){
   const q=rect(x,z,O_,3.8,3.8),h=y+ed.h;k.rod([x,z],[x,z],h,h+2.9,.05,'#6d6d69')
   for(let i=0;i<4;i++)k.b.face('solid',[k.punto(q[(i+1)%4],h+2.3),k.punto(q[i],h+2.3),k.punto([x,z],h+3)],'#d9b440')
  }
  yield
 },
 // Fachada del CUR hacia la Carrera 69: caja de ladrillo con ventanal y logo, y vestíbulo de vidrio.
 *acceso(k,ed,p,y){
  const e=cara(p,-.24,.97),f=cara(p,.97,.23)
  const u=15.5-9
  for(const g of [e,f]){k.paño(g,g===e?1.2:1.4,g===e?8.2:g.largo-1.4,y+6.2,2.8,'#8b9a9e',k.n?'glass':'solid',.05);if(k.n)for(let i=0;i<=4;i++){const [a,b]=g===e?[1.2,8.2]:[1.4,g.largo-1.4];k.paño(g,a+(b-a)*i/4-.05,a+(b-a)*i/4+.05,y+6.2,2.8,beige,'solid',.1)}}
  if(k.n)logo(k,e,u,y+4.9,1.7,.12)
  yield
  const g=cara(p,.24,-.97);cintas(k,g,y,ed.h,3,[1.1,1.3]);yield
 },
 *accesoSur(k,ed,p,y){
  const e=cara(p,.97,.23)
  k.paño(e,1,e.largo-1,y+.4,4.5,'#33403f',k.n?'glass':'solid',.05);k.paño(e,.6,e.largo-.4,y+6,2,'#5a6a6e',k.n?'glass':'solid',.05)
  if(!k.n)return
  for(let u=1;u<e.largo-.5;u+=2)k.paño(e,u,u+.08,y+.4,4.5,beige,'solid',.1)
  for(const u of [3,9.5,16]){const q=desde(e,u,1.5);k.rod(q,q,y-.8,y+5.2,.32,concreto)}
  k.prisma(recta(e,e.largo/2,1.3,e.largo,2.6),y+5,.75,ladrillo,'#b98a72',LAD);yield
  for(const h of [.4,.95])k.rod(desde(e,0,2.5),desde(e,e.largo,2.5),y+5.75+h,y+5.75+h,.04,beige)
  for(let i=0;i<=6;i++){const q=desde(e,e.largo*i/6,2.5);k.rod(q,q,y+5.7,y+6.7,.04,beige)}
  // Gradas del vestíbulo.
  for(let i=0;i<4;i++)k.prisma(recta(e,e.largo*.55,1.9+i*.2,e.largo*.8,3.8-i*.8),y-.55+i*.13,.13,'#b5745a','#c08a72')
  yield
 },
 *ludoteca(k,ed,p,y){
  for(const e of lados(p))k.paño(e,0,e.largo,y+ed.h,1.1,oscuro,LAD)
  if(!k.n)return
  const h=y+ed.h
  k.prisma(rect(-4368,4021.4,1.018,13,8),h-3.6,6.2,'#d6d4cd','#cfcfca')
  for(const [x,z,c] of [[-4347,4006,'#c9a227'],[-4340,4018,'#c0503a'],[-4352,4014,'#3b7dbb'],[-4356,4025,'#6aa04a']]){k.prisma(rect(x,z,1,2.4,1.6),h,.5,c);k.rod([x,z],[x+1.4,z+1],h,h+2,.09,c)}
  yield
 },
 // Gimnasio de cubierta roja inclinada sobre columnas de concreto.
 *gimnasio(k,ed,p,y){
  const c=centro(p),h=y+ed.h,g=[-4247,4058],alza=q=>h+.2+max(0,min(2.4,(q[0]-g[0])*.075))
  for(const e of lados(p)){k.paño(e,.4,e.largo-.4,y+1.5,4.6,'#6d8288',k.n?'glass':'solid',.05);if(k.n){const n=max(1,round(e.largo/5));for(let i=0;i<=n;i++){const u=e.largo*i/n;k.paño(e,max(0,u-.3),min(e.largo,u+.3),y,ed.h,concreto,'cement',.16)}}yield}
  const q=p.map(a=>entre(a,c,-.05));k.piso(q,ed.tc,alza)
  for(const e of lados(q))k.b.face('solid',[k.punto(e.q,h-.1),k.punto(e.a,h-.1),k.punto(e.a,alza(e.a)),k.punto(e.q,alza(e.q))],'#7f2f33')
  yield
 }
}
const O_=1.018

// ---------- Plaza de eventos ----------
function* plazaEventos(k,s){
 const y=k.altura(eventos[0],eventos[1])+.2,m=eventos[3]/2
 yield* explanada(s,rect(eventos[0],eventos[1],E,51,51),.186,'#b8b4aa','paving')
 if(k.n)for(let u=-20;u<=20;u+=8){s.strip(mE(u,-m),mE(u,m),1.5,.205,'#cfccc4','solid',true);yield}
 for(const u of [-15,15])for(const v of [-15,15])k.prisma(rect(...mE(u,v),E,1.5,1.5),y-1,15.4,'#e2e1dc')
 yield
 // Membrana blanca: sube en las cuatro columnas y baja al centro y a los bordes.
 const g=[-m-1,-15,0,15,m+1],cota=(i,j)=>i%4===0||j%4===0?13.2:i===2||j===2?13.9:15.9
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  const q=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],P=([a,b])=>k.punto(mE(g[a],g[b]),y+cota(a,b)),e=(i<2)===(j<2)
  for(const t of e?[[0,1,2],[0,2,3]]:[[0,1,3],[1,2,3]]){const r=t.map(a=>P(q[a]));k.b.face('solid',[r[2],r[1],r[0]],(i+j)%2?'#e4e4e9':'#dcdce2');k.b.face('solid',r,'#c9cad1')}
 }
 yield
 for(const u of [-15,0,15]){k.rod(mE(u,-m-1),mE(u,m+1),y+13.1,y+13.1,.16,'#d9dadb');k.rod(mE(-m-1,u),mE(m+1,u),y+13.1,y+13.1,.16,'#d9dadb')}
 yield
 // Telones de malla en gris y ladrillo, separados del piso y entre sí.
 const paso=k.n===2?2.7:k.n?5.4:10.8
 for(let l=0;l<4;l++){
  const e=borde(mE(...[[-m,-m],[m,-m],[m,m],[-m,m]][l]),mE(...[[m,-m],[m,m],[-m,m],[-m,-m]][l]))
  for(let u=.3,i=0;u+paso<=e.largo;u+=paso,i++){
   const alto=abs(u+paso/2-m)<3.6+paso/2-1.2,de=alto?4.6:.35
   for(let f=0;f<(k.n?4:1);f++){
    const H=(12.7-de)/(k.n?4:1),z=(i*7+f*5+l*3)%11,c=z<3?'#b0563a':z<5?'#c9805f':'#96938e'
    for(const [w,o] of [[u,1],[u,-1]]){
     const a=desde(e,w,o*.05),b=desde(e,w+paso*.9,o*.05),q=[k.punto(b,y+de+f*H),k.punto(a,y+de+f*H),k.punto(a,y+de+(f+1)*H),k.punto(b,y+de+(f+1)*H)]
     k.b.face('solid',o>0?q:q.reverse(),c)
    }
   }
   if(i%6===5)yield
  }
  yield
 }
}
function* pileta(k,s){
 yield* explanada(s,[mP(-28,-7.4),mP(32.4,-7.4),mP(32.4,7.4),mP(-28,7.4)],.178,'#b9a897','paving')
 for(const c of piletas[3]){
  s.ground(cuadroPileta(c),.2,'#86c5da','solid',true)
  if(k.n){
   const q=cuadroPileta(c);for(let i=0;i<4;i++)s.strip(q[i],q[(i+1)%4],.3,.23,'#d9ece8','solid',true)
   // Juegos de agua: arcos de tubo; en la grande, la estructura central.
   const N=c[1]>12?3:2
   for(let i=0;i<N;i++){
    const u=c[0]+(i-(N-1)/2)*c[1]/N,y=k.altura(...mP(u,0))+.2,a=mP(u,-2.6),b=mP(u,2.6),t=mP(u,0),o=['#d8a530','#c44f3a','#3a7fb5'][i]
    k.rod(a,mix(a,t,.5),y,y+2.3,.08,o);k.rod(mix(a,t,.5),mix(b,t,.5),y+2.3,y+2.3,.08,o);k.rod(mix(b,t,.5),b,y+2.3,y,.08,o)
   }
  }
  yield
 }
}
function* cubiertaAbierta(k){
 const p=horario(pabellon),y=k.altura(...centro(p))+.2,[a,b,c,d]=pabellon,alto=q=>y+(q===a||q===b?8.6:12.4)
 for(const [q,s] of [[[d,c,b,a],.0],[[a,b,c,d],-.3]])k.b.face('solid',q.map(t=>k.punto(t,alto(t)+s)),s?'#7d868a':'#c3dbe8')
 for(let i=0;i<4;i++){const q=pabellon[i],r=pabellon[(i+1)%4];k.b.face('solid',[k.punto(q,alto(q)-.3),k.punto(r,alto(r)-.3),k.punto(r,alto(r)+.02),k.punto(q,alto(q)+.02)],'#5d666b');k.b.face('solid',[k.punto(r,alto(r)-.3),k.punto(q,alto(q)-.3),k.punto(q,alto(q)+.02),k.punto(r,alto(r)+.02)],'#5d666b')}
 yield
 const n=k.n===2?7:4
 for(let i=0;i<=n;i++){
  const t=.03+.94*i/n,q=mix(a,b,t),r=mix(d,c,t),h=8.2,H=12
  k.rod(q,q,y-1,y+h,.17,'#5b6468');k.rod(r,r,y-1,y+H,.17,'#5b6468')
  if(k.n){k.rod(q,r,y+h-.2,y+H-.2,.12,'#5b6468');k.rod(q,mix(q,r,.3),y+4.6,y+h+.9,.09,'#5b6468');k.rod(r,mix(r,q,.3),y+5.4,y+H-1.5,.09,'#5b6468')}
  yield
 }
 // Gradería azul y gris del costado de la vía, y la cancha.
 const [g,f]=gradaPabellon,M=marco(...g,f)
 for(let i=0;i<(k.n?5:2);i++){const o=k.n?i:i*2.5;k.prisma(rect(...M(0,6.9-o*1.15),f,30,1.15*(k.n?1:2.5)),y-.8,1.2+o*.5,i%2?'#4d7396':'#7f8a90');yield}
}

// ---------- Suelos, canchas y senderos ----------
function bordes(p,w){
 const dir=p.slice(1).map((q,i)=>{const l=len(p[i],q)||1;return [(q[0]-p[i][0])/l,(q[1]-p[i][1])/l]})
 return p.map((q,i)=>{const a=dir[max(0,i-1)],b=dir[min(dir.length-1,i)],x=-(a[1]+b[1]),z=a[0]+b[0],k=min(1.6,2/max(.4,x*x+z*z))*w/2;return [[q[0]+x*k,q[1]+z*k],[q[0]-x*k,q[1]-z*k]]})
}
// Cada tramo lo dibuja la celda de su mitad.
function* cinta(s,id,p,w,h,c,m){
 const e=bordes(p,w)
 for(let i=1;i<p.length;i++){
  const [A,B]=e[i-1],[C,D]=e[i],t=ceil(max(len(A,C),len(B,D))/8)
  for(let j=0;j<t;j++)if(celdaDe(mix(p[i-1],p[i],(j+.5)/t))===id)s.ground([mix(A,C,j/t),mix(A,C,(j+1)/t),mix(B,D,(j+1)/t),mix(B,D,j/t)],h,c,m,true)
  yield
 }
}
function* orilla(s,p){for(let i=0;i<p.length;i++){s.strip(p[i],p[(i+1)%p.length],.7,.27,i%3?'#a5a195':'#8f8b80','cement',true);if(i%8===7)yield}}
const CANCHA=.21,RAYA=.285 // 2,5 cm entre capas: cada una se parte distinto sobre el terreno
function* cancha(k,s,[tipo,x,z,f,L,W]){
 const at=marco(x,z,f),cuadro=(l,w,c,h=CANCHA,u=0,v=0)=>s.ground([at(u-l/2,v-w/2),at(u+l/2,v-w/2),at(u+l/2,v+w/2),at(u-l/2,v+w/2)],h,c,'solid',true)
 let g=.1
 const linea=(u,v,U,V,c=raya)=>{const a=at(u,v),b=at(U,V),n=ceil(len(a,b)/8);for(let i=0;i<n;i++)s.strip(mix(a,b,i/n),mix(a,b,(i+1)/n),k.n===2?g:g*1.6,RAYA,c,'solid',true)}
 const caja=(u,v,U,V)=>{linea(u,v,U,v);linea(U,v,U,V);linea(U,V,u,V);linea(u,V,u,v)}
 const arco=(u,v,r,a=0,b=2*PI,n=k.n===2?20:10)=>{for(let i=0;i<n;i++){const p=a+(b-a)*i/n,q=a+(b-a)*(i+1)/n;linea(u+r*cos(p),v+r*sin(p),u+r*cos(q),v+r*sin(q))}}
 const arcoGol=(d,w,h)=>{const u=d*L/2,r=k.n===2?.06:.09;for(const q of [-1,1]){s.segment(at(u,q*w/2),0,at(u,q*w/2),h,r,blanco,true);if(k.n===2)s.segment(at(u,q*w/2),h,at(u+d*h*.7,q*w/2),.1,.03,blanco,true)}s.segment(at(u,-w/2),h,at(u,w/2),h,r,blanco,true)}
 const red=(w,h)=>{for(const q of [-1,1])s.segment(at(0,q*w/2),0,at(0,q*w/2),h+.08,.05,hierro,true);s.segment(at(0,-w/2),h,at(0,w/2),h,.035,blanco,true);if(k.n===2)for(let y=.15;y<h-.05;y+=.16)s.segment(at(0,-w/2),y,at(0,w/2),y,.009,hierro,true)}
 if(tipo==='futbol'){
  // Grama sintética oscura en franjas, con 2,5 m de margen.
  const n=8;for(let i=0;i<n;i++){cuadro((L+5)/n,W+5,i%2?'#3b5a40':'#36533b',CANCHA,-(L+5)/2+(i+.5)*(L+5)/n);yield}
  if(!k.n)return
  g=.12;caja(-L/2,-W/2,L/2,W/2);linea(0,-W/2,0,W/2);arco(0,0,9.15);yield
  for(const d of [-1,1]){caja(d*L/2,-20.16,d*(L/2-16.5),20.16);caja(d*L/2,-9.16,d*(L/2-5.5),9.16);arcoGol(d,7.32,2.44);yield}
 }else if(tipo.startsWith('tenis')){
  cuadro(L,W,tipo==='tenisRojo'?'#8c4247':tipo==='tenisAzul'?'#34588f':'#a5abb4')
  if(tipo==='tenisAzul'){if(k.n){caja(-6.7,-3,6.7,3);linea(0,-3,0,3);red(6.4,.9)}return}
  cuadro(23.77,10.97,'#3f7fc0',CANCHA+.03);yield
  if(!k.n)return
  g=.07;caja(-11.88,-5.49,11.88,5.49);for(const d of [-1,1]){linea(-11.88,d*4.12,11.88,d*4.12);linea(d*6.4,-4.12,d*6.4,4.12)}linea(-6.4,0,6.4,0);red(12.8,1);yield
 }else if(tipo==='multiple'){
  cuadro(L,W+1,'#47705c');cuadro(28,W-.6,'#8a4348',CANCHA+.025);yield
  for(const d of [-1,1])cuadro(5.8,4.9,'#4a86c4',CANCHA+.05,d*11.1)
  if(!k.n)return
  g=.06;caja(-14,-(W-.6)/2,14,(W-.6)/2);linea(0,-(W-.6)/2,0,(W-.6)/2);arco(0,0,1.8);yield
  for(const d of [-1,1]){arco(d*12.4,0,6.6,d>0?PI/2:-PI/2,d>0?PI*1.5:PI/2,10);caja(d*14,-2.45,d*8.2,2.45);s.segment(at(d*15,0),0,at(d*15,0),3.4,.1,hierro,true);s.segment(at(d*15,0),3.3,at(d*13,0),3.3,.07,hierro,true);const q=at(d*12.9,0);s.box(q,k.altura(...q)+2.95,.06,1.05,1.8,blanco,f);yield}
 }else if(tipo==='sintetica'){
  cuadro(L,W,'#38563c');if(!k.n)return
  caja(-L/2+1,-W/2+1,L/2-1,W/2-1);linea(0,-W/2+1,0,W/2-1);arco(0,0,3);yield
  for(const d of [-1,1]){arco(d*(L/2-1),0,6,d>0?PI/2:-PI/2,d>0?PI*1.5:PI/2,8);arcoGol(d,3,2);yield}
 }else if(tipo==='voley'){cuadro(L,W,'#8a4348');if(!k.n)return;g=.06;caja(-L/2+1,-W/2+1,L/2-1,W/2-1);red(W-1,1.6);yield}
 else{if(!k.n)return;g=.1;caja(-L/2,-W/2,L/2,W/2);linea(0,-W/2,0,W/2);yield;for(const d of [-1,1])arcoGol(d,3,2);yield}
}
const oval=([x,z,f,L,W],r)=>{const p=marco(x,z,f),R=W/2-r,h=(L-W)/2,q=[];for(const d of [1,-1]){for(let i=0;i<10;i++){const a=d*-PI/2+PI*i/10;q.push(p(d*h+R*cos(a),R*sin(a)))}for(let i=0;i<4;i++)q.push(p(d*(h-2*h*i/4),d*R))}return q}
function* pistaPatinaje(k,s){
 const a=oval(patinaje,0),b=oval(patinaje,patinaje[5]);s.ground(b,.205,'#cdc9bd','solid',true);yield
 for(let i=0;i<a.length;i++){
  const j=(i+1)%a.length;s.ground([a[i],a[j],b[j],b[i]],.21,'#2f58a4','solid',true)
  if(k.n){for(const t of [.33,.66])s.strip(mix(a[i],b[i],t),mix(a[j],b[j],t),.07,RAYA,raya,'solid',true)
   // Baranda baja de la pista: naranja por fuera, ocre alrededor del óvalo de concreto.
   for(const [q,h,c] of [[a,.9,'#c9603a'],[b,1,'#a8894e']]){s.segment(q[i],h,q[j],h,.05,c,true);s.segment(q[i],.1,q[i],h,.04,c,true)}}
  if(i%4===3)yield
 }
}
function* tribuna(k,t){
 const M=marco(...t.c,t.f),y=k.altura(...t.c)+.1,F=k.n===2?t.filas:k.n?3:1,c=t.metal?['#b9bfc2','#a6adb1']:['#aca89d','#bab6aa'],lejos=t.n==='patinaje'?1:1
 // La primera grada queda del lado de la cancha.
 for(let i=0;i<F;i++){const w=t.w/F,v=lejos*(-t.w/2+(i+.5)*w)*(t.n==='estadio'||t.n==='tenis'||t.n==='patinaje'?1:-1);k.prisma(rect(...M(0,v),t.f,t.l,w),y-1,1+t.h*(i+1)/F,c[i%2]);yield}
 for(const [a,b] of t.techos){
  const q=[M(a,-t.w/2+.6),M(b,-t.w/2+.6),M(b,t.w/2+.6),M(a,t.w/2+.6)],h=y+t.h+2.9
  k.piso(q,'#8d9092',p=>h+(min(len(p,q[0]),len(p,q[1]))<.1?.9:0));k.piso(q,'#5c6164',p=>h-.08+(min(len(p,q[0]),len(p,q[1]))<.1?.9:0),'solid',true)
  if(k.n)for(const u of [a+.4,b-.4]){const p=M(u,t.w/2-.5);k.rod(p,p,y,h,.12,'#4e5558');k.rod(p,M(u,-t.w/2+1.4),h-1.4,h+.7,.07,'#4e5558')}
  yield
 }
}
function* suelos(k,s,id,mats){
 for(const r of lagos)if(celdaDe(centro(r))===id){
  // Espejo sobre fondo oscuro y orilla de piedra.
  const p=horario(r);s.ground(p,.21,'#4a6a66','solid',true);if(mats?.estanque)s.ground(p,.24,0xffffff,'estanque',true);yield
  if(k.n)yield* orilla(s,p)
 }
 if(celdaDe(ponton[0])===id){
  const [a,b,w]=ponton,n=k.n===2?16:4,M=marco(...a,atan2(b[1]-a[1],b[0]-a[0])),l=len(a,b)
  for(let i=0;i<n;i++)s.ground([M(l*i/n,-w/2),M(l*(i+.94)/n,-w/2),M(l*(i+.94)/n,w/2),M(l*i/n,w/2)],.31,i%2?'#8f7a60':'#9c876c','solid',true)
  if(k.n)for(const v of [-w/2,w/2]){for(const h of [.6,1.1])s.segment(M(0,v),h,M(l,v),h,.04,beige,true);for(let i=0;i<=4;i++)s.segment(M(l*i/4,v),.1,M(l*i/4,v),1.12,.05,beige,true)}
  yield
 }
 for(const [m,c,p] of pisos)if(celdaDe(centro(p))===id)yield* explanada(s,p,.176,c,m)
 for(const [w,p] of calles){if(k.n)yield* cinta(s,id,p,w+.9,.18,'#b9c2cb','paving');yield* cinta(s,id,p,w,.2,asfalto,'road')}
 const D=([x,z,r],h,c,m,n=20)=>{if(celdaDe([x,z])===id)s.ground(Array.from({length:n},(_,i)=>[x+r*cos(i*2*PI/n),z+r*sin(i*2*PI/n)]),h,c,m,true)}
 D(glorieta,.198,asfalto,'road');yield
 D([glorieta[0],glorieta[1],2.7],.23,0x99d49d,'grass',12)
 for(const [w,m,p] of senderos)yield* cinta(s,id,p,w,m==='road'?.182:.184,m==='road'?'#a9a9ab':'#c78f7a',m)
 for(const r of rotondas){D(r,.19,'#cb9684','pavers');yield}
 D(redonda,.19,'#c4c1b8','paving',28);yield
 if(k.n)for(const [i,c] of cajones.entries()){if(k.n===2&&celdaDe([c.x,c.z])===id)s.strip(...c.raya,.1,.222,c.z>4090&&c.x>-3830?'#c9a13a':raya,'solid',true);if(i%10===9)yield}
 // Arroyo artificial entre piedras.
 yield* cinta(s,id,arroyo,2.8,.17,'#a7a498','cement');yield* cinta(s,id,arroyo,1.5,.19,'#5d8590','solid')
}
function* mobiliario(k,s,id){
 const aqui=p=>celdaDe(p)===id
 if(aqui([-3804,4028])){const c=[-3804,4028];s.ground(rect(...c,E,8,8),.21,0x99d49d,'grass',true);if(k.n)for(let i=0;i<4;i++){const q=rect(...c,E,8.4,8.4);k.prisma(horario(rect(...entre(q[i],q[(i+1)%4],.5),E+i*PI/2,8.4,.4)),k.altura(...c)-.4,.85,'#a86a52','#b97f66')}yield}
 // Cuadrícula de tolete de la plaza de la 68.
 const pl=pisos[3][2]
 if(k.n&&aqui(centro(pl)))for(const [f,g] of [[E,E+PI/2],[E+PI/2,E]]){
  const M=marco(...centro(pl),f)
  for(let v=-30;v<=30;v+=5){let ini=null;for(let u=-40;u<=40;u+=1){const p=M(u,v),d=dentro(pl,...p);if(d&&ini===null)ini=u;if((!d||u===40)&&ini!==null){if(u-1-ini>2)for(let t=ini;t<u-1;t+=7)s.strip(M(t,v),M(min(u-1,t+7),v),.42,.192,'#bf8772','pavers',true);ini=null}}}
  yield
 }
 // Toldo blanco junto a la plazoleta circular.
 if(aqui([-3786.5,4050.5])){
  const M=marco(-3786.5,4050.5,E),y=k.altura(-3786.5,4050.5)+.2
  for(let i=0;i<4;i++){const a=-13+i*6.5,q=[M(a,-10),M(a+6.5,-10),M(a+6.5,10),M(a,10)],m=[M(a+3.25,-10),M(a+3.25,10)];for(const r of [[q[0],m[0],m[1],q[3]],[m[0],q[1],q[2],m[1]]])for(const inf of [false,true])k.piso(r,inf?'#cfd0cd':'#eeeeea',p=>y+(min(len(p,m[0]),len(p,m[1]))<.05?6.6:5.6)-(inf?.03:0),'solid',inf)}
  for(const u of [-12.8,0,12.8])for(const v of [-9.8,9.8]){const p=M(u,v);k.rod(p,p,y-.4,y+5.7,.1,'#dfe0dd')}
  yield
 }
 if(aqui(marquesina)){const M=marco(...marquesina.slice(0,3)),y=k.altura(...marquesina.slice(0,2))+.2;k.prisma(horario(rect(...marquesina)),y+3.1,.6,'#cfc6a4','#d8cd8f');for(const u of [-4.4,4.4])for(const v of [-3.4,3.4])k.prisma(rect(...M(u,v),E,.4,.4),y-.5,3.7,ladrillo,ladrillo,LAD);yield}
 for(const f of fuentes)if(aqui(f)){const [x,z,r]=f,y=k.altura(x,z),n=14,P=q=>Array.from({length:n},(_,i)=>[x+q*cos(i*2*PI/n),z+q*sin(i*2*PI/n)]);k.prisma(P(r),y-.3,.95,'#b08d78','#c5a591');k.piso(P(r*.82),'#5f8f9c',()=>y+.67);if(k.n){k.prisma(P(r*.2),y+.4,1.2,'#b9b2a3');k.rod([x,z],[x,z],y+1.6,y+3,.05,'#dbe8ea')}yield}
 // Setos de la glorieta de los senderos.
 if(aqui([-3897.8,4004.5]))for(const [r,h] of [[9.4,.8],[5.4,.7]]){const n=k.n?24:10,y=k.altura(-3897.8,4004.5);for(let i=0;i<n;i++)if(i%(n/2)>1){const p=(a,q)=>[-3897.8+q*cos(a),4004.5+q*sin(a)],a=i*2*PI/n,b=(i+1)*2*PI/n;k.prisma([p(a,r),p(a,r+1),p(b,r+1),p(b,r)],y,h,'#47663c','#587a49')}yield}
 for(const [x,z,h,r] of luces)if(aqui([x,z])){
  const y=k.altura(x,z)
  if(r){const n=k.n?8:4;for(let i=0;i<n;i++)k.prisma(rect(x,z,E,1.1-.5*i/n,1.1-.5*i/n),y-(i?0:.4)+h*i/n,h/n+(i?0:.4),i%2?blanco:'#b8402f')}
  else k.rod([x,z],[x,z],y-.3,y+h,.17,'#565d5f')
  k.prisma(rect(x,z,E,r?4.4:3,.3),y+h,1.3,'#4b5052');if(k.n)for(let i=-2;i<=2;i++)for(const v of [-.24,.24])k.prisma(rect(...marco(x,z,E)(i*(r?.86:.6),v),E,.5,.22),y+h+.35,.6,'#dfe3df')
  yield
 }
 if(aqui(tanque)){const [x,z]=tanque,y=k.altura(x,z),n=12;for(const u of [-1.6,1.6])for(const v of [-1.6,1.6])k.rod([x+u,z+v],[x+u*.8,z+v*.8],y-.3,y+9,.12,'#6b7174');k.prisma(rect(x,z,0,4,4),y+8.9,.25,'#6b7174');k.prisma(Array.from({length:n},(_,i)=>[x+1.9*cos(i*2*PI/n),z+1.9*sin(i*2*PI/n)]),y+9.1,4.2,'#e3e5e3','#d2d5d3');yield}
 // Arco de acero de la plaza.
 if(aqui(arco[0])){
  const [a,b]=arco,c=mix(a,b,.5),R=len(a,b)/2,y=k.altura(...c),n=k.n===2?18:9,e=borde(a,b),P=(t,r,v)=>k.punto(desde(e,R-r*cos(t),v),y+.1+r*.86*sin(t))
  for(let i=0;i<n;i++){const t=PI*i/n,T=PI*(i+1)/n,o=R+.35,q=R-.35
   k.b.face('solid',[P(t,o,-1.1),P(T,o,-1.1),P(T,o,1.1),P(t,o,1.1)].reverse(),'#6a5c55');k.b.face('solid',[P(t,q,-1.1),P(T,q,-1.1),P(T,q,1.1),P(t,q,1.1)],'#463c38')
   for(const v of [-1.1,1.1]){const f=[P(t,q,v),P(T,q,v),P(T,o,v),P(t,o,v)];k.b.face('solid',v>0?f.reverse():f,'#574a44')}}
  yield
  // Postes blancos con brazo en alas.
  if(k.n)for(const [x,z] of [[-3706,4071],[-3701,4063],[-3696,4070],[-3693,4060],[-3689,4078]]){const h=k.altura(x,z);k.rod([x,z],[x,z],h,h+6.4,.09,blanco);for(const s of [-1,1])k.rod([x,z],[x+s*1.5,z+s*.9],h+5.3,h+5.9,.06,blanco)}
  yield
 }
 for(const t of techosPorteria)if(aqui(t)){
  // Techo de cercha con faja beige sobre machones de ladrillo.
  const [x,z,f,l,w]=t,M=marco(x,z,f),y=k.altura(x,z)
  k.prisma(rect(x,z,f,l,w),y+4.9,1,'#b9ad85','#a9a596');for(const u of [-l/2+.6,l/2-.6])k.prisma(rect(...M(u,0),f,.9,1.8),y-.5,5.5,ladrillo,ladrillo,LAD)
  if(k.n)k.prisma(rect(...M(-.6,1),f,1.7,2.4),y,2.5,ladrillo,'#c9c5b8',LAD)
  yield
 }
}

export function* dibujar(b,t,n,_d,altura,T,mats){
 if(!celdasCompensar.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n),id=t.id
 for(const ed of edificios){
  const p=horario(ed.p)
  if(celdaDe(centro(ed.p))!==id)continue
  const y=k.altura(...centro(p))+.18
  yield* cuerpo(k,ed,p,y);if(ed.t)yield* formas[ed.t](k,ed,p,y)
  yield
 }
 yield* suelos(k,s,id,mats)
 for(const c of canchas)if(celdaDe([c[1],c[2]])===id)yield* cancha(k,s,c)
 if(celdaDe(patinaje)===id)yield* pistaPatinaje(k,s)
 for(const g of tribunas)if(celdaDe(g.c)===id)yield* tribuna(k,g)
 if(celdaDe(eventos)===id)yield* plazaEventos(k,s)
 if(celdaDe(piletas)===id)yield* pileta(k,s)
 if(celdaDe(centro(pabellon))===id)yield* cubiertaAbierta(k)
 yield* mobiliario(k,s,id)
}
