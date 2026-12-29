// Piezas comunes de la Calle 166 y la Calle 165 entre las carreras 54 y 55A. Cada fachada se dibuja en su propio lienzo:
// s crece hacia la derecha de quien la mira desde la calle, y es la altura sobre el andén y o sale hacia la calle, en metros.
import {pieles} from './casasPieles.js'
import {piezas} from './casasPiezas.js'
import {prepararFamilias,materialesFamilia} from './casasPopulares.js'
import {trazar,anchoLetras} from './letrasCalle.js'
const {hypot,min,max,floor,ceil,round,abs,atan2,PI,cos,sin}=Math

// Las tres láminas ya las carga el barrio en estas celdas: usarlas no pide nada nuevo.
export const preparar166=()=>prepararFamilias(['','-calle','-conjuntos'])
export const materiales166=materialesFamilia
export const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
export const dentro=(x,z,r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
export const azar=semilla=>{let s=Math.imul(semilla|0,0x9e3779b1)>>>0;return()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

// --- Ejes de calle ---
// F(s,o): punto a s metros del comienzo y o metros a la derecha del sentido de los puntos. de(x,z) hace la cuenta al revés.
export function eje(puntos){
 const tramos=puntos.slice(1).map((b,i)=>{const a=puntos[i],l=dist(a,b);return [(b[0]-a[0])/l,(b[1]-a[1])/l,l]}),S=[0]
 for(const [,,l] of tramos)S.push(S.at(-1)+l)
 // Inglete en cada quiebre: el andén no se abre ni se monta.
 const N=puntos.map((_,i)=>{const a=tramos[max(0,i-1)],b=tramos[min(tramos.length-1,i)],x=-(a[1]+b[1]),z=a[0]+b[0],k=2/(x*x+z*z);return [x*k,z*k]})
 const F=(s,o=0)=>{let k=0;while(k<tramos.length-1&&S[k+1]<s)k++;const [u,v,l]=tramos[k],q=s-S[k],t=min(1,max(0,q/l)),n=mezcla(N[k],N[k+1],t);return [puntos[k][0]+u*q+n[0]*o,puntos[k][1]+v*q+n[1]*o]}
 const de=(x,z)=>{let m={d:1e9};for(let k=0;k<tramos.length;k++){const [u,v,l]=tramos[k],X=x-puntos[k][0],Z=z-puntos[k][1],q=min(l,max(0,X*u+Z*v)),d=hypot(X-u*q,Z-v*q);if(d<m.d)m={d,s:S[k]+q,o:X*-v+Z*u}}return m}
 const rumbo=s=>{let k=0;while(k<tramos.length-1&&S[k+1]<s)k++;return [tramos[k][0],tramos[k][1]]}
 return {puntos,S,largo:S.at(-1),F,de,rumbo}
}
// Del oriente al occidente: o positivo queda al norte. Media calzada: 3,6 m.
export const via166=eje([[-3674,-6927],[-3712,-6912],[-3744.4,-6899],[-3816,-6870.3],[-3849.5,-6857.5],[-3968,-6814.4],[-3996,-6804.3],[-4083.1,-6773.3]])
export const via165=eje([[-3648.5,-6799.8],[-3712,-6776],[-3960.6,-6682.6],[-3968,-6675],[-4002.5,-6661.5],[-4039.9,-6645.3]])
// De sur a norte: o positivo queda al oriente.
export const via54C=eje([[-3802.4,-6834.8],[-3816,-6870.3],[-3827.5,-6899],[-3837,-6922.6]])
export const via55A=eje([[-3949.3,-6643],[-3960.6,-6682.6],[-3968,-6708.2],[-3996,-6804.3],[-4021.8,-6899]])

// Lado de un lote que da a la calle: extremos A (izquierda) y B (derecha) vistos desde la calle, con su largo y su fondo hasta el eje.
export function frente(ring,via){
 let mejor=null
 for(const [A,B] of bordes(ring)){
  const l=dist(A,B);if(l<1.5)continue
  const m=mezcla(A,B,.5),n=[-(B[1]-A[1])/l,(B[0]-A[0])/l],{s,o}=via.de(...m),q=via.F(s,0),d=dist(m,q),c=((q[0]-m[0])*n[0]+(q[1]-m[1])*n[1])/(d||1)
  if(c>.7&&(!mejor||d<mejor.d-.4||d<mejor.d+.4&&l>mejor.L))mejor={A,B,L:l,d,s,o}
 }
 return mejor
}
// Los lados de un lote vistos desde afuera, de izquierda a derecha.
export function bordes(ring){
 let S=0;for(let i=0;i<ring.length;i++){const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length];S+=a*d-c*b}
 const r=S>0?[...ring].reverse():ring
 return r.map((p,i)=>[p,r[(i+1)%r.length]]).filter(([a,b])=>dist(a,b)>.03)
}

// --- Caras con piel de casa o con material suelto ---
const enPiel=nombre=>pieles[nombre]
// uv en metros y desde un punto cercano (a más de 60 repeticiones saltaría a otra capa). Con piel se empaca la capa; los demás materiales con textura repiten cada `lado` metros.
export function cara(b,m,c,p,uv,lado=2){
 const q=enPiel(m)
 if(q){const [k,E,f='']=q,K=k*128+64;b.face('pielPopular'+f,p,c,uv.map((w,i)=>i%2?w/E:K+w/E))}
 else b.face(m,p,c,uv.map(w=>w/lado))
}
export function piezas166(b,altura,T,n){
const k={b,n,altura}
// Un lienzo por fachada. `piso` fija la cota del andén (absoluta); si falta, la media de las dos puntas.
const lienzo=k.lienzo=(A,B,{piso}={})=>{
 const L=dist(A,B),u=(B[0]-A[0])/L,v=(B[1]-A[1])/L;piso??=(altura(...A)+altura(...B))/2
 const P=(s,y,o=0)=>{const x=A[0]+u*s-v*o,z=A[1]+v*s+u*o;return [x,piso+y-altura(x,z),z]}
 const f={b,n,L,A,B,u,v,piso,P,giro:atan2(v,u),punto:(s,o=0)=>[A[0]+u*s-v*o,A[1]+v*s+u*o]}
 // Muro o franja de a hasta e y de l hasta h.
 f.cara=(m,c,a,e,l,h,o=0)=>{if(e-a>.004&&h-l>.004)cara(b,m,c,[P(e,l,o),P(e,h,o),P(a,h,o),P(a,l,o)],[e,l,e,h,a,h,a,l])}
 // Muro con vanos: [a,e,l,h] cada uno. Llena sólo lo que queda alrededor.
 f.muro=(m,c,a,e,l,h,vanos=[],o=0)=>{
  const xs=[...new Set([a,e,...vanos.flatMap(q=>[q[0],q[1]])].map(x=>min(e,max(a,x))))].sort((p,q)=>p-q)
  for(let i=1;i<xs.length;i++){const x0=xs[i-1],x1=xs[i],mid=(x0+x1)/2;let y=l
   for(const [,,y0,y1] of vanos.filter(q=>q[0]<mid&&q[1]>mid).sort((p,q)=>p[2]-q[2])){f.cara(m,c,x0,x1,y,y0,o);y=max(y,y1)}
   f.cara(m,c,x0,x1,y,h,o)}
 }
 // Jambas, dintel y antepecho de un vano hundido `hondo` metros.
 f.jambas=(m,c,a,e,l,h,hondo=.12,o=0)=>{if(n<2)return
  const i=o-hondo;cara(b,m,c,[P(a,l,o),P(a,h,o),P(a,h,i),P(a,l,i)],[0,l,0,h,hondo,h,hondo,l]);cara(b,m,c,[P(e,l,i),P(e,h,i),P(e,h,o),P(e,l,o)],[0,l,0,h,hondo,h,hondo,l])
  cara(b,m,c,[P(e,h,o),P(e,h,i),P(a,h,i),P(a,h,o)],[e,0,e,hondo,a,hondo,a,0]);cara(b,m,c,[P(e,l,i),P(e,l,o),P(a,l,o),P(a,l,i)],[e,0,e,hondo,a,hondo,a,0])}
 // Bulto que sale de la fachada entre o0 y o1. De lejos, sólo el frente; a media distancia, también la tapa.
 f.caja=(m,c,a,e,l,h,o0,o1,{tapa=m,ctapa=c,atras=false,bajo=true}={})=>{
  f.cara(m,c,a,e,l,h,o1);if(!n)return
  cara(b,tapa,ctapa,[P(e,h,o1),P(e,h,o0),P(a,h,o0),P(a,h,o1)],[e,o1,e,o0,a,o0,a,o1])
  if(atras)cara(b,m,c,[P(a,l,o0),P(a,h,o0),P(e,h,o0),P(e,l,o0)],[a,l,a,h,e,h,e,l])
  if(n<2)return
  cara(b,m,c,[P(a,l,o1),P(a,h,o1),P(a,h,o0),P(a,l,o0)],[o1,l,o1,h,o0,h,o0,l]);cara(b,m,c,[P(e,l,o0),P(e,h,o0),P(e,h,o1),P(e,l,o1)],[o0,l,o0,h,o1,h,o1,l])
  if(bajo)cara(b,m,c,[P(a,l,o1),P(a,l,o0),P(e,l,o0),P(e,l,o1)],[a,o1,a,o0,e,o0,e,o1])
 }
 // Hoja plana: horizontal (y0=y1) o en pendiente, de o0 a o1. Sirve de losa, techo, marquesina o piso.
 f.hoja=(m,c,a,e,o0,y0,o1,y1)=>cara(b,m,c,[P(e,y1,o1),P(e,y0,o0),P(a,y0,o0),P(a,y1,o1)],[e,o1,e,o0,a,o0,a,o1])
 // Pieza de la lámina de carpintería (casasPiezas.js), centrada en s y apoyada en y.
 f.lamina=(nombre,s,y,w,h,o=.03,c=0xffffff)=>{
  const [i,g,d,k,W,H,fam='']=piezas[nombre];w??=W;h??=H
  b.face('carpinteria'+fam,[P(s+w/2,y,o),P(s+w/2,y+h,o),P(s-w/2,y+h,o),P(s-w/2,y,o)],c,[d,1-g,d,1-k,i,1-k,i,1-g])
 }
 // Vidrio con cuarto detrás; de noche prende solo. `tono` de 0,3 a 0,7 decide el cuarto.
 f.vidrio=(a,e,l,h,o=.03,tono=.45)=>{const i=floor(tono*997);b.face('glass',[P(e,l,o),P(e,h,o),P(a,h,o),P(a,l,o)],new T.Color(tono,tono*1.12,tono*1.15),[i+1,-1024,i+1,-1023,i,-1023,i,-1024])}
 // Ventana: marco, hojas a lo ancho, travesaños en fracciones del alto, cortina y reja. Un plano de marco y un vidrio por hoja.
 f.ventana=(a,e,l,h,{marco=0xe9e7e0,hojas=2,anchos,travesanos=[],perfil=.055,o=.02,cortina,caida=1,reja,repisa,tono}={})=>{
  tono??=.3+.4*abs(sin(a*12.9898+l*78.233+A[0])*43.7%1)
  f.cara('solid',marco,a,e,l,h,o);if(!n)return
  const an=anchos??Array(hojas).fill(1),T=an.reduce((p,q)=>p+q,0),ys=[0,...travesanos,1];let x=a
  for(const w of an){const X=x+(e-a)*w/T
   for(let k=1;k<ys.length;k++){const y0=l+(h-l)*ys[k-1],y1=l+(h-l)*ys[k],p=[x+perfil*.7,X-perfil*.7,y0+perfil*.7,y1-perfil*.7]
    f.vidrio(...p,o+.012,tono)
    if(cortina&&n===2){const c=max(p[2],l+(h-l)*(1-caida));if(c<p[3])f.cara('solid',cortina,p[0],p[1],c,p[3],o+.02)}}
   x=X}
  if(repisa&&n===2)f.caja('solid',repisa,a-.06,e+.06,l-.07,l,o-.02,o+.07)
  if(reja)f.reja(a,e,l,h,{o:o+.09,...reja})
 }
 // Reja: barras verticales, 'rombos' o 'cuadros'; con puntas, zócalo de lámina y equis si se piden.
 f.reja=(a,e,l,h,{o=.1,tipo='barras',paso=.12,color=0xf0efe9,grueso=.016,rieles=[0,1],puntas=0,lamina=0,equis=0}={})=>{
  const r=max(.028,grueso*1.4),q=(s0,y0,s1,y1,g)=>{const d=hypot(s1-s0,y1-y0)||1,i=(y1-y0)/d*g/2,j=(s1-s0)/d*g/2;b.face('solid',[P(s0+i,y0-j,o),P(s1+i,y1-j,o),P(s1-i,y1+j,o),P(s0-i,y0+j,o)],color)}
  if(!n){f.cara('solid',color,a,e,h-.05,h,o);return}
  for(const k of rieles)f.cara('solid',color,a,e,max(l,l+(h-l)*k-r),min(h,l+(h-l)*k+r),o)
  if(lamina)f.cara('solid',color,a,e,l,l+lamina,o)
  const y0=l+lamina,salto=n===2?1:3
  if(tipo==='rombos'&&n===2){const H=h-y0,m=max(1,round((e-a)/(paso*2.4)));for(let i=0;i<m;i++){const x=a+(e-a)*i/m,X=a+(e-a)*(i+1)/m,c=max(1,round(H/(paso*2.4)));for(let k=0;k<c;k++){const y=y0+H*k/c,Y=y0+H*(k+1)/c;q(x,y,X,Y,grueso);q(x,Y,X,y,grueso)}}}
  else{const m=max(1,round((e-a)/paso));for(let i=0;i<=m;i+=salto){const x=a+(e-a)*i/m;f.cara('solid',color,x-grueso/2*salto**.5,x+grueso/2*salto**.5,y0,h+(puntas?0:0),o);if(puntas&&n===2)b.face('solid',[P(x+grueso*1.6,h,o),P(x,h+puntas,o),P(x-grueso*1.6,h,o)],color)}}
  if(tipo==='cuadros'&&n===2){const c=round((h-y0)/paso);for(let k=1;k<c;k++){const y=y0+(h-y0)*k/c;f.cara('solid',color,a,e,y-grueso/2,y+grueso/2,o)}}
  if(equis&&n===2){const m=max(1,round((e-a)/equis));for(let i=0;i<m;i++){const x=a+(e-a)*i/m,X=a+(e-a)*(i+1)/m,y=l+(h-l)*.5;q(x,y,X,h,grueso*1.5);q(x,h,X,y,grueso*1.5)}}
 }
 // Portón o puerta lisa: hoja de color con ranuras más oscuras. ranuras='v'|'h'|'paneles'.
 f.porton=(a,e,l,h,{color=0x8a8d8e,sombra,ranuras='v',paso=.22,hojas=1,o=.03,marco}={})=>{
  if(marco)f.cara('solid',marco,a-.07,e+.07,l,h+.07,o-.012)
  f.cara('solid',color,a,e,l,h,o);if(n<2)return
  sombra??=new T.Color(color).multiplyScalar(.62)
  if(ranuras==='h')for(let y=l+paso;y<h-.05;y+=paso)f.cara('solid',sombra,a+.02,e-.02,y-.009,y+.009,o+.008)
  else if(ranuras==='v')for(let x=a+paso;x<e-.05;x+=paso)f.cara('solid',sombra,x-.008,x+.008,l+.03,h-.03,o+.008)
  else{const w=(e-a)/hojas,filas=max(2,round((h-l)/.7));for(let i=0;i<hojas;i++)for(let k=0;k<filas;k++){const x=a+w*i+w*.14,X=a+w*(i+1)-w*.14,y=l+(h-l)*k/filas+.08,Y=l+(h-l)*(k+1)/filas-.08;f.cara('solid',sombra,x,X,y,Y,o+.006);f.cara('solid',color,x+.03,X-.03,y+.03,Y-.03,o+.012)}}
  for(let i=1;i<hojas;i++){const x=a+(e-a)*i/hojas;f.cara('solid',sombra,x-.013,x+.013,l,h,o+.014)}
 }
 // Texto pintado o en relieve, de izquierda a derecha, con s en su centro. Sólo de cerca. Letras de letrasCalle.js, en mayúscula.
 f.texto=(texto,s,y,alto,color,{o=.05,grueso=.15,sep=.14,material='solid',estrecho=1}={})=>{
  if(n<2)return;const w=anchoLetras(texto,sep)*alto*estrecho
  letras(b,material,color,texto,alto,(x,t)=>P(s-w/2+x*estrecho,y+t,o),{grueso,sep})
 }
 return f
}
// Casa o bloque entero: muros por todos los lados y techo. `muro` y `techo` son [piel,color]; `antepecho` levanta los muros sobre
// la placa; `sin(i,A,B)` devuelve true en los lados que dibuja otro. Devuelve los lienzos de cada lado y la cota del techo.
k.volumen=(ring,{piso,alto,muro,techo=['plancha',0xd8d6d0],antepecho=.35,remate,sin=()=>false}={})=>{
 const lados=bordes(ring),cotas=lados.map(([A])=>altura(...A)),hondo=min(...cotas);piso??=cotas.reduce((a,c)=>a+c,0)/cotas.length
 const lienzos=lados.map(([A,B],i)=>{
  const f=lienzo(A,B,{piso});if(sin(i,A,B))return f
  f.cara(muro[0],muro[1],0,f.L,hondo-piso-.3,alto+antepecho)
  if(remate&&n===2)f.caja('solid',remate,0,f.L,alto+antepecho,alto+antepecho+.07,-.16,.02,{bajo:false,atras:true})
  return f
 })
 const r=lados.map(([A])=>A)
 for(const t of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
  let q=t.map(i=>r[i]);const S=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0]);if(S>0)q=q.reverse()
  cara(b,techo[0],techo[1],q.map(([x,z])=>[x,piso+alto-altura(x,z),z]),q.flatMap(([x,z])=>[x-r[0][0],z-r[0][1]]))
 }
 return {lienzos,piso,techo:piso+alto}
}
// --- Cosas sueltas. Todas con [x,z] del mundo e y sobre el terreno, salvo donde se dice. ---
// Tanque de agua: y es la cota absoluta de la placa donde se apoya.
k.tanque=([x,z],y,{color=0x2f3a45,r=.55,alto=1.15}={})=>{const h=y-altura(x,z),N=n===2?10:6;b.rod('solid',color,[x,h,z],[x,h+alto,z],r,r*.96,N);b.rod('solid',color,[x,h+alto,z],[x,h+alto+.16,z],r*.96,r*.3,N)}
// Poste o tubo vertical.
k.poste=([x,z],y0,y1,r,color,m='solid')=>b.rod(m,color,[x,y0,z],[x,y1,z],r,r,n===2?8:4)
// Barra entre dos puntos con altura sobre el terreno.
k.barra=(p,y,q,h,r,color,m='solid')=>{if(hypot(p[0]-q[0],p[1]-q[1],y-h)>.002)b.rod(m,color,[p[0],y,p[1]],[q[0],h,q[1]],r,r,n===2?6:3)}
// Cable con su panza.
k.cable=(p,y,q,h,caida=.5,r=.014,color=0x1d1f20)=>{const N=n===2?5:2;let a=[p[0],y,p[1]];for(let i=1;i<=N;i++){const t=i/N,c=[p[0]+(q[0]-p[0])*t,y+(h-y)*t-4*caida*t*(1-t),p[1]+(q[1]-p[1])*t];b.rod('hilo',color,a,c,r,r,3);a=c}}
// Seto recortado entre dos puntos: bulto oscuro y hoja por las dos caras y arriba.
const HOJA=[[.13,.73,.38,.9],[.55,.74,.8,.86],[.14,.16,.36,.33],[.16,.7,.41,.88]],MECHON=[[.004,.504,.496,.996],[.504,.504,.996,.996],[.004,.004,.496,.496]]
const uvHoja=([a,f,d,e])=>[a,f,d,f,d,e,a,e],VERDE=[0x5f7a4c,0x6d8a55,0x587046]
k.seto=(p,q,{alto=.9,ancho=.6,verdes=VERDE,pie=0x3c4b35,paso=2.4}={})=>{
 const l=dist(p,q);if(l<.1)return;const u=(q[0]-p[0])/l,v=(q[1]-p[1])/l,c=max(1,round(l/(n===2?paso:paso*3))),w=ancho/2,R=azar(round(p[0]*7+p[1]*13))
 const Q=(s,o,y)=>[p[0]+u*s-v*o,y,p[1]+v*s+u*o]
 for(let i=0;i<c;i++){const a=l*i/c,e=l*(i+1)/c,h=alto*(.94+.12*R()),V=verdes[floor(R()*verdes.length)],O=[v,.55,-u],E=[-v,.55,u],x4=N=>[N,N,N,N],osc=0x2b3823
  b.face('solid',[Q(a,-w*.8,0),Q(a,-w*.8,h*.93),Q(e,-w*.8,h*.93),Q(e,-w*.8,0)],osc);b.face('solid',[Q(e,w*.8,0),Q(e,w*.8,h*.93),Q(a,w*.8,h*.93),Q(a,w*.8,0)],osc);b.face('solid',[Q(a,w*.8,h*.93),Q(e,w*.8,h*.93),Q(e,-w*.8,h*.93),Q(a,-w*.8,h*.93)],V)
  if(!n)continue
  b.face('follaje',[Q(a,-w,0),Q(e,-w,0),Q(e,-w,h),Q(a,-w,h)],[pie,pie,V,V],uvHoja(HOJA[floor(R()*4)]),x4(O));b.face('follaje',[Q(e,w,0),Q(a,w,0),Q(a,w,h),Q(e,w,h)],[pie,pie,V,V],uvHoja(HOJA[floor(R()*4)]),x4(E))
  if(n===2)b.face('follaje',[Q(a,w,h),Q(e,w,h),Q(e,-w,h),Q(a,-w,h)],V,uvHoja(HOJA[floor(R()*4)]),x4([0,1,0]))
 }
}
// Arbusto: láminas de hoja cruzadas. `flor` pinta la mitad de arriba.
k.arbusto=([x,z],{r=.7,alto=1.2,verde=0x5f7a4c,flor,y=0}={})=>{const M=n===2?3:n?2:0;for(let i=0;i<M;i++){const g=i*PI/M+x*3.1,u=r*cos(g),v=r*sin(g),c=flor??verde;b.face('follaje',[[x-u,y-.05,z-v],[x+u,y-.05,z+v],[x+u,y+alto,z+v],[x-u,y+alto,z-v]],[0x44543a,0x44543a,c,c],uvHoja(MECHON[i%3]),[[0,1,0],[0,1,0],[0,1,0],[0,1,0]])}}
// Pintura en la calzada o en el andén: polígono convexo de 3 o 4 puntos, a `y` metros del terreno (la calzada va en .185).
k.pintura=(q,color,y=.205,m='paint')=>{let S=0;for(let i=0;i<q.length;i++){const [a,c]=q[i],[d,e]=q[(i+1)%q.length];S+=a*e-d*c};b.face(m,(S>0?[...q].reverse():q).map(([x,z])=>[x,y,z]),color,q.flat())}
// Franja pintada que sigue un eje entre s0 y s1, de o0 a o1.
k.raya=(via,s0,s1,o0,o1,color,y=.205)=>{const c=max(1,ceil((s1-s0)/4));for(let i=0;i<c;i++){const a=s0+(s1-s0)*i/c,e=s0+(s1-s0)*(i+1)/c;k.pintura([via.F(a,o0),via.F(e,o0),via.F(e,o1),via.F(a,o1)],color,y)}}
// Texto pintado en el piso. `lee` es el rumbo [x,z] de quien lo lee manejando; el centro de la línea de base queda en p.
k.letrero=(texto,p,lee,alto,ancho,color,y=.207)=>{const [u,v]=lee,l=hypot(u,v),W=anchoLetras(texto,.14),e=ancho/W;letras(b,'paint',color,texto,1,(x,t)=>[p[0]+(u*t*alto-v*(x-W/2)*e)/l,y,p[1]+(v*t*alto+u*(x-W/2)*e)/l],{grueso:.17,pasos:10})}
return k
}
// Rectángulo de choque de A a B para murosInstitucionales(id,rect).
export const chocar=(rect,A,B,grueso=.2)=>rect((A[0]+B[0])/2,(A[1]+B[1])/2,dist(A,B),grueso,atan2(B[1]-A[1],B[0]-A[0]))
// Letras sobre cualquier superficie: aPunto(x,y) lleva de la línea de base (metros) al mundo. x a la derecha de quien lee, y arriba.
export function letras(b,material,color,texto,alto,aPunto,{grueso=.15,sep=.14,pasos=12}={}){
 for(const q of trazar(texto,alto,{grueso,sep,pasos})){
  let S=0;for(let i=0;i<4;i++){const [a,c]=q[i],[d,e]=q[(i+1)%4];S+=a*e-d*c}
  b.face(material,(S<0?[...q].reverse():q).map(([x,y])=>aPunto(x,y)),color)
 }
}
export {anchoLetras}
