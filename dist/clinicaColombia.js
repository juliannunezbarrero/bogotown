// Clínica Universitaria Colombia, Calle 23 # 66-46. Calcada de fotos de calle (marzo de 2025 y octubre de 2023) desde la
// Avenida 68, La Esperanza, la Carrera 66 y la Calle 23: torre curva de consultorios, edificio principal con ventanal
// retirado bajo pérgola, puente entre los dos, pabellones bajos de cornisa azul y porterías blancas.
import {con,sol,vid,met,negro,marco,ventana,baranda,seto,horario,centro,tapa,tonoVidrio,semilla,versalitas} from './salitreCPiezas.js'
const {hypot,cos,sin,PI,round,max}=Math
export const predios=new Set([2212722177,2212722178,2212722179,2212722180,2212722181])
export const celda='-15_22'
const blanco=0xd9dbda,placa=0xc6c9c8,junta=0xaeb2b2,gris=0x7f8583,azul=0x5f93a3,agua=0x7fb0bb,cornisa=0x2c4c94,persiana=0xb4b8b6
const PB=9,PISO=3.4,HT=43
// Planta de la torre: la huella de Catastro cierra aquí la terraza que deja entre la curva y el bloque.
const torre=[[-3856.6,5555.4],[-3862.7,5588.1],[-3885.3,5583.9],[-3883.9,5576.5],[-3890.7,5575.2],[-3885.9,5549.9],[-3882.7,5543.4],[-3879.4,5539.8],[-3875.6,5537.4],[-3856.6,5530.5],[-3853.3,5540.1]]
const marcos=(b,r,base,altura)=>r.map((a,i)=>marco(b,a,r[(i+1)%r.length],base,altura))
function busca(ks,a,b){return ks.find(k=>{const p=k.xz(0),q=k.xz(k.L);return hypot(p[0]-a[0],p[1]-a[1])+hypot(q[0]-b[0],q[1]-b[1])<.5||hypot(p[0]-b[0],p[1]-b[1])+hypot(q[0]-a[0],q[1]-a[1])<.5})}
// Fajas de ventana corrida con paños de persiana, entre antepechos de panel blanco.
function fajas(k,y0,pisos,h,x0,x1,n,id,alto=1.5){
 for(let j=0;j<pisos;j++){
  const y=y0+j*h+1.25
  if(n<1){k.pa(sol,0x9aa09f,x0,y,x1-x0,alto,.05);continue}
  k.pa(sol,persiana,x0,y,x1-x0,alto,.03)
  const N=max(1,round((x1-x0)/(n===2?1.7:3.4))),w=(x1-x0)/N
  for(let q=0;q<N;q++){
   const s=semilla(id,round(x0),j,q+round(k.giro*50)),t=(s*2654435761>>>0)/4294967296
   if(t<.74)k.pa(vid,t<.2?0x566166:t<.46?0x78837f+6:0x929a99,x0+q*w+.04,y+.05,w-.08,alto-.1,.055)
  }
  if(n===2)k.pa(sol,junta,x0,y-.62,x1-x0,.035,.02)
 }
}
function ventanal(k,x,y,w,h,d,n,c=azul,px=1.55,py=1.7){
 k.pa(vid,c,x,y,w,h,d)
 if(!n)return
 const N=round(w/px),M=round(h/py)
 for(let i=0;i<=N;i++)k.pa(sol,0x9fb4b8,x+w*i/N-.05,y,.1,h,d+.03)
 for(let j=0;j<=M;j++)k.pa(sol,j%2?0x9fb4b8:0xb9c4c5,x,y+h*j/M-(j%2?.05:.1),w,j%2?.1:.2,d+.035)
}
function* consultorios(b,T,n,altura,base,id){
 const r=horario(torre),ks=marcos(b,r,base,altura),v=(a,c)=>busca(ks,torre[a],torre[c])
 for(const k of ks)k.pa(con,blanco,0,-.3,k.L,HT+1.3)
 tapa(b,T,r,HT+.4,con,0xb9bbb7,base,altura)
 yield
 const largo=v(4,5),frente=v(8,9),curva=[v(5,6),v(6,7),v(7,8)]
 for(const k of [largo,...curva,frente]){
  const L=k.L,fin=k===largo?.0:0
  // Zócalo de dos pisos de vidrio azul bajo una viga blanca.
  ventanal(k,k===frente?0:fin,.5,L,PB-2.1,.06,n,azul,1.6,1.65)
  k.cu(con,blanco,0,PB-1.5,L,1.5,-.05,.22)
  k.pa(con,placa,0,0,L,.5,.1)
  const x1=k===frente?L-3.6:L,x0=k===largo?.45:0
  if(k===frente){
   // Esquina oriental: ventanal azul de cuatro pisos con el paño gris escalonado alrededor.
   fajas(k,PB+4*PISO,6,PISO,0,x1,n,id)
   fajas(k,PB,4,PISO,0,L-11.5,n,id)
   k.pa(con,gris,L-11.5,PB,11.5,4*PISO+.35,.03)
   ventanal(k,L-11.3,PB+.1,8.9,3*PISO-.3,.07,n,agua,1.5,PISO/2);ventanal(k,L-11.3,PB+3*PISO-.2,6,PISO+.2,.07,n,agua,1.5,PISO/2)
  }else fajas(k,PB,10,PISO,x0,x1,n,id)
  yield
 }
 // Costado sur: ranura de escalera en vidrio y las dos losas blancas más altas que el cuerpo.
 const ranura=v(3,4),losa=v(2,3),sur=v(1,2),ori=v(0,1)
 fajas(ranura,PB,10,PISO,ranura.L-3.2,ranura.L-.4,n,id)
 k0(losa);k0(sur)
 function k0(k){k.cu(con,blanco,0,HT,k.L,1.8,-3,0)}
 ventanal(losa,losa.L-3.4,.3,3.3,HT+1,.07,n,0x4f8a92,1.6,1.7)
 losa.cu(con,0xcdd0cf,.0,0,2,HT+1.8,-.05,.55)
 // Muro ciego del sur con su ventana vertical y las juntas de panel.
 ventanal(sur,sur.L*.36,PB+3,2.1,HT-PB-6,.05,n,0x4f8a92,1.05,PISO)
 if(n)for(let y=3.4;y<HT;y+=3.4)sur.pa(sol,junta,0,y,sur.L,.04,.02)
 sur.pa(sol,0xb7322c,sur.L*.52,3.1,8.4,1,.35);sur.pa(vid,0x59666a,sur.L*.52,.3,8.4,2.8,.06)
 fajas(ori,PB,9,PISO,1.2,ori.L-9.5,n,id)
 ori.cu(con,0x6a6d6c,2,HT-4.2,ori.L-12,.35,-.05,2.2)
 yield
 for(const k of [v(9,10),v(10,0)])if(k.L>9){k.pa(con,placa,0,PB,k.L,HT-PB,.02);if(n)for(let y=PB;y<HT;y+=PISO)k.pa(sol,junta,0,y,k.L,.04,.03)}
 // Cuarto de máquinas en blanco sobre la cubierta.
 const m=marco(b,[-3879,5571],[-3879+13*.98,5571+13*.19],base,altura)
 m.bo(con,blanco,0,HT+.4,13,3.6,-9,0,0xb9bbb7)
 if(!n)return
 // Aviso en versalitas azules que sigue la curva: cada letra se apoya en el tramo que le toca.
 const orden=[largo,...curva,frente],tr=[];let S=0
 for(const k of orden){tr.push([S,k]);S+=k.L}
 // De izquierda a derecha, visto desde la calle, el recorrido va de La Esperanza hacia la 68 o al revés según el giro.
 const cadena=[];let x0=0
 for(const k of seguidos(orden)){cadena.push([x0,k]);x0+=k.L}
 const texto=['CONSULTORIOS','CLÍNICA','UNIVERSITARIA','COLOMBIA'],piezas=[]
 let w=0
 for(const p of texto){[...p].forEach((l,i)=>{const h=i?.95:1.3,a=versalitas[l][0]*h*.95;piezas.push([l,w+a/2,h,a]);w+=a+.2});w+=.75}
 const ini=(x0-w)/2-1
 for(const [l,x,h,a] of piezas){
  const s=ini+x,[z,k]=cadena.findLast(([q])=>q<=s)
  k.texto(l,s-z,HT-.36,a,h,n===2?.2:.24,0x234a86,.1,versalitas);
 }
 yield
}
// Ordena tramos contiguos de izquierda a derecha para quien mira desde afuera.
function seguidos(ks){
 const fin=k=>k.xz(k.L),ini=k=>k.xz(0),j=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])<.2
 let r=[ks.find(k=>!ks.some(q=>q!==k&&j(fin(q),ini(k))))]
 for(;;){const s=ks.find(k=>j(fin(r.at(-1)),ini(k)));if(!s||r.includes(s))return r;r.push(s)}
}
// Emblema: mariposa de cuatro hojas y el nombre en tres renglones.
function emblema(k,s,y,e,d){
 const hoja=(x,z,l,g,a,c)=>{
  const N=10,p=t=>{const u=t*2*PI/N,q=l*(1-cos(u))/2,h=g*sin(u)*(1-.35*cos(u));return k.P(s+e*(x+q*cos(a)-h*sin(a)),y+e*(z+q*sin(a)+h*cos(a)),d)}
  const o=k.P(s+e*(x+l*.45*cos(a)),y+e*(z+l*.45*sin(a)),d)
  for(let i=0;i<N;i++)k.cara(sol,c,[o,p(i),p(i+1)],[.5,.5,1,0,1,1])
 }
 hoja(0,0,1.25,.36,1.22,0x23539b);hoja(-.05,.05,1.05,.27,2.55,0x3aa6a4);hoja(.05,-.05,1.02,.3,-.12,0x8cc152);hoja(-.02,-.05,.62,.2,-2.5,0x4d9f6a)
 for(const [t,q,w] of [['Clínica',-1.5,2.05],['Universitaria',-2.5,3.7],['Colombia',-3.5,2.7]])k.texto(t,s+e*(q===-1.5?-.35:-.05),y+e*q,e*w,e*.78,e*(q===-1.5?.15:.085),0x3a4a63,d)
}
const HM=33,ALA=8.8,FONDO=6.2,POD=11.2
function* principal(b,T,ring,n,altura,base,id){
 const r=horario(ring),ks=marcos(b,r,base,altura)
 // Frentes al sur (parqueadero) y al norte (La Esperanza), y los dos costados de fajas.
 const cara=z=>ks.reduce((a,k)=>{const q=k.xz(k.L/2);return !a||z*(q[1]-a.xz(a.L/2)[1])>0?k:a},null)
 const frentes=[cara(1),cara(-1)],costados=ks.filter(k=>!frentes.includes(k))
 for(const k of frentes){
  const L=k.L,m=L-2*ALA
  k.pa(con,blanco,0,-.3,L,POD+.3)
  for(const x of [0,L-ALA]){
   k.pa(con,blanco,x,POD,ALA,HM+1.5-POD)
   if(n)for(let y=3.7;y<HM;y+=3.7)k.pa(sol,junta,x,y,ALA,.04,.02)
  }
  // Retornos grises de las alas hacia el patio alto, con ventanas pequeñas.
  for(const [x,s] of [[ALA,1],[L-ALA,-1]]){
   const q=[k.P(x,POD,0),k.P(x,POD,-FONDO),k.P(x,HM+1.5,-FONDO),k.P(x,HM+1.5,0)]
   k.cara(con,gris,s>0?q:q.reverse(),[0,0,2,0,2,7,0,7])
   if(n)for(let j=0;j<6;j++)for(const z of [-1.4,-3.8]){
    const y=POD+1+j*3.7,e=.05*s,v=[k.P(x+e,y,z),k.P(x+e,y,z-1.1),k.P(x+e,y+1.4,z-1.1),k.P(x+e,y+1.4,z)]
    k.cara(vid,0xaab5b6,s>0?v:v.reverse())
   }
  }
  k.losa('paving',0xb7b6ae,[[ALA,POD,0],[L-ALA,POD,0],[L-ALA,POD,-FONDO],[ALA,POD,-FONDO]])
  ventanal(k,ALA,POD,m,HM-POD-1.8,-FONDO,n,agua,1.75,1.85)
  k.pa(con,blanco,ALA,HM-1.8,m,3.3,-FONDO+.02)
  yield
  // Pérgola: viga blanca al borde y brazos inclinados.
  k.bo(con,blanco,ALA,HM+.3,m,.9,-.9,0)
  if(n)for(let i=1;i<4;i++){const x=ALA+m*i/4;for(const [d0,d1,y0,y1] of [[-.5,-FONDO,HM+.5,HM-1.6]])k.va(0x85898a,[x,y0,d0],[x,y1,d1],.2,6)}
  // Podio: cuatro ventanas grandes, marquesina y puertas.
  if(n){
   for(let i=0;i<4;i++){ventanal(k,ALA+1+i*(m-1)/4,6.2,(m-1)/4-1.2,3.1,.05,n,0x57686d,1.8,1.55)}
   k.pa(con,placa,ALA,POD-.12,m,.9,.12);baranda(k,[[ALA,-.2],[L-ALA,-.2]],POD+.1,1,1,0x8f9797)
   k.cu(con,blanco,ALA+4,3.7,m-8,.45,0,3.2);for(const x of [ALA+4.6,L-ALA-4.6])k.va(0x9ba0a0,[x,0,2.8],[x,3.7,2.8],.12,7)
   k.pa(vid,0x4a575b,ALA+4,.15,m-8,3.4,.05)
   for(let x=ALA+4;x<L-ALA-4;x+=1.9)k.pa(sol,0xb9bdbd,x-.04,.15,.08,3.4,.08)
   for(let i=0;i<4;i++){const x=ALA+4+i*(m-8)/3;k.va(0x8d9394,[x,POD,-2.6],[x,POD+2.4,-2.6],.04,5);k.losa(sol,0x4a4d50,[[x-1.4,POD+2.2,-1.2],[x+1.4,POD+2.2,-1.2],[x+1.4,POD+2.5,-4],[x-1.4,POD+2.5,-4]])}
   emblema(k,ALA/2+.1,HM-4.4,1.45,.06)
  }
  yield
 }
 for(const k of costados){
  k.pa(con,blanco,0,-.3,k.L,HM+1.8)
  fajas(k,3.7,7,3.7,1.4,k.L-1.4,n,id,1.7)
  if(n)for(let q=0;q<9;q++)ventana(k,3+q*(k.L-6)/8-1.1,.9,2.2,1.7,0x55636a,.02,n,0x8d9394)
  yield
 }
 // Cubiertas: las dos alas y el cuerpo central retirado, con sus máquinas.
 const f=frentes[0],P=(s,d)=>f.xz(s,d),F=costados[0].L
 tapa(b,T,[P(0,0),P(f.L,0),P(f.L,-F),P(0,-F)].map((p,i,a)=>p),POD-.2,con,0xb1b1ab,base,altura)
 for(const [a,c] of [[0,ALA],[f.L-ALA,f.L]])tapa(b,T,[P(a,0),P(c,0),P(c,-F),P(a,-F)],HM+1.2,con,0xc3c5c2,base,altura)
 tapa(b,T,[P(ALA,-FONDO),P(f.L-ALA,-FONDO),P(f.L-ALA,FONDO-F),P(ALA,FONDO-F)],HM+.9,con,0x9c9c97,base,altura)
 f.bo(con,placa,15,HM+.9,18,2.6,-32,-18,0xa9aaa6)
 if(n)for(let i=0;i<6;i++)f.bo(met,0xaeb3b3,11+i*4.4,HM+.9,2.2,1.3,-14.5,-12.6)
 yield
}
// Puente cerrado al nivel del tercer piso, de la torre al edificio principal.
const puente=[[-3860.6,5577.5],[-3839.6,5573.6]]
function* paso(b,n,altura,base){
 const [a,c]=puente
 for(const [p,q] of [[a,c],[c,a]]){
  const k=marco(b,p,q,base,altura),w=1.8
  k.pa(con,blanco,0,7.4,k.L,3.9,w);k.pa(vid,0x6d7b80,.6,8.7,k.L-1.2,1.35,w+.05)
  if(n)for(let x=2;x<k.L;x+=2)k.pa(sol,blanco,x-.05,8.7,.1,1.35,w+.08)
 }
 const k=marco(b,a,c,base,altura)
 k.losa(con,0xb9bbb7,[[0,11.3,1.8],[k.L,11.3,1.8],[k.L,11.3,-1.8],[0,11.3,-1.8]])
 k.cara(con,placa,[k.P(0,7.4,-1.8),k.P(k.L,7.4,-1.8),k.P(k.L,7.4,1.8),k.P(0,7.4,1.8)])
 for(const s of [.12,.4])for(const d of [-1.3,1.3])k.va(blanco,[k.L*s,0,d],[k.L*s,7.4,d],.28,8)
 yield
}
// Pabellones de una y dos plantas: muros claros y cornisa de lámina azul.
function* bajo(b,T,ring,n,altura,base,id){
 const r=horario(ring),ks=marcos(b,r,base,altura),largo=ks.reduce((a,k)=>k.L>a.L?k:a),dos=id===2212722179
 const alto=dos?5:id===2212722180?3.6:4.2,muro=id===2212722180?0xa09889:0xdcdedd
 for(const k of ks){
  k.pa(con,muro,0,-.3,k.L,alto+.3)
  if(dos)k.cu(sol,cornisa,0,alto-.95,k.L,1.1,-.05,.3)
  else if(id===2212722181)k.cu(sol,cornisa,-.2,alto-.55,k.L+.4,.6,-.05,.3)
  if(k.L>7&&n)for(let q=0,N=round(k.L/4.6);q<N;q++)ventana(k,(q+.5)*k.L/N-1,1.25,2,1.5,0x5b676c,.02,n,0x8f9799)
  yield
 }
 tapa(b,T,r,alto,con,dos?0xd8d3bd:0xc9cac6,base,altura)
 if(!dos)return
 // Extremo sur de dos plantas, con la escalera metálica azul hacia la Carrera 66.
 const S=r.reduce((a,p)=>p[1]>a[1]?p:a),k=ks.find(k=>k.L>15&&k.L<20&&hypot(k.xz(k.L/2)[0]-S[0],k.xz(k.L/2)[1]-S[1])<14)
 k.bo(con,0xd3d6d8,.3,alto,k.L-.6,3.1,-13,-.05,0xd8d3bd);k.cu(sol,cornisa,0,7.2,k.L,1.2,-.05,.4)
 if(n){for(let q=0;q<4;q++)ventana(k,2+q*4-.8,5.7,1.6,1.2,0x5b676c,.0,n,0x8f9799)
  k.losa(met,0x2f4f93,[[4,5,1.6],[7.4,5,1.6],[7.4,5,0],[4,5,0]]);baranda(k,[[4,1.6],[7.4,1.6]],5,1,n,0x2f4f93)
  for(let i=0;i<16;i++)k.bo(met,0x2f4f93,7.4+i*.3,5-(i+1)*.31,.3,.06,.5,1.6)
  for(const d of [.5,1.6])k.va(0x2f4f93,[7.4,5.95,d],[12.2,.95,d],.035,5)}
 yield
}
// Lo que Catastro no trae: el puesto blanco de la entrada de la Calle 23 y la caseta de la Carrera 66.
export const casetas=[[[-3849.6,5657.4],[-3839.4,5661.6],[-3836.6,5654.8],[-3846.8,5650.6],3.7],[[-3799.6,5645.6],[-3797,5645.6],[-3797,5648.2],[-3799.6,5648.2],2.8]]
function* sueltos(b,T,n,altura){
 for(const [i,q] of casetas.entries()){
  const r=horario(q.slice(0,4)),h=q[4],base=altura(...centro(r))
  for(const k of marcos(b,r,base,altura)){
   k.pa(con,0xdcdedd,0,-.3,k.L,h+.3);k.cu(con,0xe6e7e4,-.6,h-.35,k.L+1.2,.5,-.05,.7)
   if(n)ventana(k,k.L*.25,1.1,k.L*.5,1.4,0x55636a,.02,n,0x8f9799)
  }
  tapa(b,T,r,h,con,i?0xc9cac6:0x5470a8,base,altura);yield
 }
}
export function* dibujar(b,T,n,d,altura){
 for(const [id,,,ring] of d[1]){
  if(!predios.has(id))continue
  const base=altura(...centro(ring))
  if(id===2212722177){yield* consultorios(b,T,n,altura,base,id);yield* paso(b,n,altura,base)}
  else if(id===2212722178)yield* principal(b,T,ring,n,altura,base,id)
  else yield* bajo(b,T,ring,n,altura,base,id)
  yield
 }
 if(n)yield* sueltos(b,T,n,altura)
}
export function muros(rect){
 for(const q of casetas){const r=q.slice(0,4),[x,z]=centro(r),l=hypot(r[1][0]-r[0][0],r[1][1]-r[0][1]),f=hypot(r[2][0]-r[1][0],r[2][1]-r[1][1]);rect(x,z,l,f,Math.atan2(r[1][1]-r[0][1],r[1][0]-r[0][0]))}
 // La terraza que Catastro deja abierta en la torre de consultorios.
 rect(-3868.5,5547.5,20,11,.19)
 const [a,c]=puente;for(const s of [.12,.4])rect(a[0]+(c[0]-a[0])*s,a[1]+(c[1]-a[1])*s,.6,3.2,Math.atan2(c[1]-a[1],c[0]-a[0]))
}
