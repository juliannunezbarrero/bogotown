// Porterías, letreros y piezas propias de los campus de Guaymaral. Las llama dibujarConjunto (colegiosNorte.js).
// Los letreros van en trazos vectoriales hechos mirando la placa real; ninguno usa fuentes ni imágenes.
import {borde,desde,horario} from './nacional.js'
const {hypot,cos,sin,PI,ceil,round,floor,max,min,abs,atan2}=Math
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
// Letras que faltan en el abecedario de los demás colegios: [avance, trazos], altura 1.
const mas={H:[.92,[[[.06,0],[.06,1]],[[.74,0],[.74,1]],[[.06,.52],[.74,.52]]]],K:[.88,[[[.06,0],[.06,1]],[[.74,1],[.08,.42]],[[.3,.6],[.78,0]]]]}
// Un renglón de palo, desde x, con ancho total W.
function renglon(k,pl,t,x,h,a,W,c,g=.17,d=.008){
 const L={...k.util.letra,...mas},w=[...t].reduce((q,l)=>q+L[l][0],0),s=W/w;let u=x
 for(const l of t){for(const z of L[l][1])pl.trazo((z.length>7&&a<.35?z.filter((_,i)=>i%2===0||i===z.length-1):z).map(([p,q])=>[u+p*s,h+q*a]),a*g,c,d);u+=L[l][0]*s}
}
// Marco de un letrero suelto: cara hacia la calle y cotas desde el suelo.
function marco(k,e,c,salida){const {f,m,g,n}=k.util.haciaCalle(e,c),y0=k.altura(...m);return {f,m,g,n,y0,pl:k.util.plano(k,m,n,salida,h=>h)}}
const caja=(f,a,b,v,w)=>horario([desde(f,a,v),desde(f,b,v),desde(f,b,w),desde(f,a,w)])
const disco=(pl,x,y,r,c,d,n=14)=>{for(let i=0;i<n;i+=2){const p=t=>[x+r*cos(t*2*PI/n),y+r*sin(t*2*PI/n)];pl.cara([[x,y],p(i),p(i+1),p(i+2)],c,d)}}
export const piezas={
 // Placa de piedra clara de la isla: recuadro café con el emblema redondo y el nombre en dos renglones.
 *letreroAndino(k,e,c){
  if(!k.n)return
  const {f,y0,pl}=marco(k,e,c,.2),L=f.largo
  k.prisma(caja(f,0,L,-.18,.18),y0-.4,e.h+.4,'#cfc6b4','#c2b9a6');yield
  if(k.n<2)return
  const w=L/2,cafe='#4b2f27',claro='#d9cfbd',s=e.h-.24
  pl.cara([[-w+.1,.12],[-w+.1+s,.12],[-w+.1+s,.12+s],[-w+.1,.12+s]],cafe,.004)
  const X=-w+.1+s/2,Y=.12+s/2,r=s*.4;pl.trazo(k.util.arco(X,Y,r,r,0,360,18),.05,claro,.01)
  // Tres hojas dentro del aro.
  for(const [a,b] of [[0,1],[-.8,.45],[.8,.45]])pl.cara([[X,Y-r*.55],[X+a*r*.45-.09,Y+b*r*.1],[X+a*r*.75,Y+b*r*.72],[X+a*r*.45+.09,Y+b*r*.1]],claro,.012)
  const x=-w+s+.32,W=2*w-s-.5;renglon(k,pl,'COLEGIO ANDINO',x,e.h*.55,e.h*.27,W,cafe,.21);yield
  renglon(k,pl,'DEUTSCHE SCHULE',x,e.h*.16,e.h*.27,W,cafe,.21);yield
 },
 // Aviso de lámina verde en un poste, con la flecha en el recuadro rojo y el monograma.
 *avisoBuckingham(k,e,c){
  if(!k.n)return
  const {f,m,n,y0,pl}=marco(k,e,c,.07),w=1.35,atras=[m[0]-n[0]*.14,m[1]-n[1]*.14]
  k.rod(atras,atras,y0-.4,y0+e.h+.9,.08,'#8f948f');k.prisma(caja(f,f.largo/2-w,f.largo/2+w,-.04,.04),y0+e.h,.8,'#24463f');yield
  if(k.n<2)return
  const h=e.h,b='#e8ece8';pl.cara([[-w,h],[-w+.62,h],[-w+.62,h+.8],[-w,h+.8]],'#c23a48',.004)
  pl.trazo([[-w+.18,h+.2],[-w+.18,h+.42],[-w+.42,h+.5]],.07,b,.01);pl.cara([[-w+.36,h+.36],[-w+.54,h+.52],[-w+.36,h+.66]],b,.012)
  // Monograma: be de doble trazo.
  for(const [r,t] of [[.2,.045],[.12,.03]]){pl.trazo([...k.util.arco(-.42,h+.4+r*.52,r*.62,r*.5,90,-90,6),[-.42,h+.4]],t,b,.01);pl.trazo([...k.util.arco(-.42,h+.4-r*.52,r*.72,r*.5,90,-90,6)],t,b,.01)}
  pl.trazo([[-.42,h+.18],[-.42,h+.62]],.045,b,.01);yield
  renglon(k,pl,'BUCKINGHAM',-.12,h+.43,.19,1.32,b,.15);renglon(k,pl,'SCHOOL',-.12,h+.16,.19,.78,b,.15);yield
 },
 // Portería de tablillas de madera oscura: ventana de atención, tres cerros de color con su sol y el nombre en el muro de piedra.
 *porteriaClermont(k,e,c){
  const {f,g,n,y0,pl,m}=marco(k,e,c,.62),L=f.largo,q=(a,b,v,w)=>caja(f,a,b,v,w)
  k.prisma(q(L*.42,L,-.6,.6),y0-.4,e.h+.4,'#5a3d2e','#4a3228');k.prisma(q(0,L*.42,-.16,.16),y0-.4,2.2,'#a39a88','#8d8576');yield
  if(!k.n)return
  const F=g>0?borde(desde(f,0,.6),desde(f,L,.6)):borde(desde(f,L,-.6),desde(f,0,-.6)),inv=g<0,U=t=>inv?L-t:t
  const pano=(a,b,y,h,co,ma,s)=>k.paño(F,min(U(a),U(b)),max(U(a),U(b)),y0+y,h,co,ma,s)
  pano(L*.62,L*.78,1,1.35,'#8fa2ab','glass',.03);if(k.n<2)return
  for(let u=L*.43;u<L;u+=.32)if(u<L*.61||u>L*.79)pano(u,u+.05,0,e.h,'#3f2a20','solid',.03);yield
  // x de un punto del frente, visto desde la calle.
  const X=u=>{const q=desde(f,u);return (q[0]-m[0])*n[1]-(q[1]-m[1])*n[0]},x=X(L*.88),y=1.5,col=['#2f8a4a','#3d6fc0','#e2b23a']
  for(const [i,d] of [-.34,0,.34].entries())pl.cara([[x+d-.3,y],[x+d+.3,y],[x+d,y+.46-(i===1?0:.08)]],col[i],.01+i*.004)
  disco(pl,x,y+.62,.11,'#e8902f',.02);const p2=k.util.plano(k,m,n,.18,h=>h)
  renglon(k,p2,'CLERMONT',min(X(L*.03),X(L*.39)),1.15,.5,L*.36,'#2c3038',.24);yield
 },
 // Carros guardados en filas, tapados de polvo: dos cajas sin fondo por carro. De lejos, sólo la caja de abajo.
 *patioCarros(k,e){
  if(!k.n)return
  const cs=['#b9bcbd','#8d9194','#d6d6d2','#4d5257','#7a3632','#38506e','#a69c86','#5c6b5e'],pt=(q,h)=>[q[0],h-k.altura(...q)+k.altura(...q),q[1]]
  for(const [a,b] of e.filas){
   const f=borde(a,b),n=floor(f.largo/2.5);for(let i=0;i<n;i++){
    const z=abs(sin(a[0]*3.1+i*12.9))*97%1;if(z<(k.n===2?.72:.93))continue
    const u=(i+.5)*f.largo/n,co=cs[floor(z*8)],bloque=(l,w,y,h,c,d=0)=>{const q=[[-w,-l+d],[w,-l+d],[w,l+d],[-w,l+d]].map(([s,t])=>desde(f,u+s,t));for(let j=0;j<4;j++){const A=q[j],B=q[(j+1)%4];k.b.face('solid',[pt(B,y),pt(A,y),pt(A,y+h),pt(B,y+h)],c)}k.b.face('solid',[pt(q[3],y+h),pt(q[2],y+h),pt(q[1],y+h),pt(q[0],y+h)],c)}
    bloque(2.1,.86,.42,.52,co);if(k.n===2)bloque(1.15,.76,.94,.5,'#30383d',-.15);if(i%12===11)yield
   }
  }
 }
}
