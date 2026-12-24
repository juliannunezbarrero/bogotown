// Portería de Bosque del Marqués, Séptima con 138 Bis (fotos de calle, mar 2024): cubierta larga de teja verde sobre pilares de
// ladrillo, cabina ovalada en el medio, caseta peatonal con cercha de madera, matera de piedra, brazos levantados y aviso.
// El aviso queda con su panel oscuro y sin letras: en la foto la caligrafía no se alcanza a leer lo bastante para dibujarla.
const {max,min,cos,sin,PI,hypot,atan2}=Math
export const CELDA_PORTERIA='2_-19'
const C=[453.1,-4984],U=[.853,.521],G=atan2(U[1],U[0]),pt=(s,d)=>[C[0]+U[0]*s-U[1]*d,C[1]+U[1]*s+U[0]*d] // d hacia la Séptima
// [s,d,ancho,fondo] de cada pilar de la cubierta y de la caseta de peatones.
const PILARES=[[-5.75,1.9],[-5.75,-1.9],[5.75,1.9],[5.75,-1.9]],CASETA=[8.6,.6],PEATON=[[-1.35,2],[1.35,2],[-1.35,-2],[1.35,-2]],AVISO=[[-9.2,4.2],[-12.6,4.2]],MATERA=[0,4.1]
export const lugaresPorteria={pt,PILARES,CASETA,PEATON,AVISO,MATERA}
export function porteria(b,n,altura,T){
 const rgb=c=>new T.Color(c),lad=rgb('#a9583d'),verde=rgb('#5d8a68'),madera=rgb('#4a2f22'),piedra=rgb('#a89c86'),oscuro=rgb('#232527'),piso=altura(...C)+.2
 const P=(s,y,d)=>{const [x,z]=pt(s,d);return [x,piso+y-altura(x,z),z]},UV=[0,0,0,1,1,1,1,0],plano=[0,-2,0,-2,0,-2,0,-2],lejos=n<2
 const cara=(m,c,q,uv=m==='urbano'?plano:UV)=>b.face(m,q.map(p=>P(...p)),c,uv.slice(0,q.length*2)),caja=(m,c,s,y,d,w,h,f)=>{const [x,,z]=P(s,0,d);b.box(m,c,x,piso+y+h/2-altura(x,z),z,w,h,f,G)}
 // Cubierta a dos aguas con la cumbrera a lo largo de `s`: faldones, cielo y culatas.
 function cubierta(s0,s1,d0,d1,y,sube){
  const m=(d0+d1)/2,k=(s1-s0)/3;cara(lejos?'urbano':'solid',verde,[[s0,y,d1],[s1,y,d1],[s1,y+sube,m],[s0,y+sube,m]]);cara(lejos?'urbano':'solid',verde.clone().multiplyScalar(.86),[[s1,y,d0],[s0,y,d0],[s0,y+sube,m],[s1,y+sube,m]])
  if(lejos)return
  cara('solid',rgb('#6b5a4a'),[[s0,y-.02,d0],[s1,y-.02,d0],[s1,y-.02,d1],[s0,y-.02,d1]])
  for(const [s,q] of [[s0,-1],[s1,1]]){const t=[[s,y,d0],[s,y+sube,m],[s,y,d1]];cara('solid',madera.clone().multiplyScalar(.6),q>0?t:t.reverse())}
  for(const d of [d0,d1])caja('solid',madera,(s0+s1)/2,y-.16,d,s1-s0,.2,.12)
  // Hileras de teja: tres sombras por faldón.
  for(const q of [.25,.5,.75])for(const [d,g] of [[d1,1],[d0,-1]]){const D=d+(m-d)*q,Y=y+sube*q+.02;const t=[[s0,Y,D],[s1,Y,D],[s1,Y+.03,D-g*.07],[s0,Y+.03,D-g*.07]];cara('solid',verde.clone().multiplyScalar(.68),g>0?t:t.reverse())}
 }
 cubierta(-6.7,6.7,-2.9,2.9,3.35,1.25)
 for(const [s,d] of PILARES)caja(lejos?'urbano':'ladrilloFoto',lad,s,-.6,d,.62,4,.62)
 cubierta(CASETA[0]-2,CASETA[0]+2,CASETA[1]-2.7,CASETA[1]+2.7,2.75,1.2)
 for(const [s,d] of PEATON)caja(lejos?'urbano':'ladrilloFoto',lad,CASETA[0]+s,-.6,CASETA[1]+d,.5,3.35,.5)
 // Cabina ovalada: base de concreto, vidrio y anillo claro.
 const N=lejos?6:12,q=(R,i)=>[R*.86*cos(i*2*PI/N),R*1.25*sin(i*2*PI/N)],anillo=(m,c,R,y0,y1)=>{for(let i=0;i<N;i++){const [a,e]=q(R,i),[f,g]=q(R,i+1);cara(m,c,[[f,y0,g],[f,y1,g],[a,y1,e],[a,y0,e]],m==='glass'?[2,-1024,2,-1023,1,-1023,1,-1024]:undefined)}}
 if(lejos)anillo('urbano',rgb('#b9b6ac'),.95,-.4,3.1)
 else{
  anillo('concretoFoto',rgb('#c3bfb4'),1,-.5,1.05);anillo('glass',rgb('#4d5b61'),.95,1.05,2.45);anillo('concretoFoto',rgb('#cfccc2'),1.08,2.45,3.05)
  for(const i of [1,4,7,10]){const [a,e]=q(1,i);caja('ladrilloFoto',lad,a,1,e,.2,1.5,.2)}
  // Matera de piedra con su mata, frente a la cabina.
  caja('concretoFoto',piedra,MATERA[0],-.5,MATERA[1],1.9,1.15,1.1);caja('grass',rgb('#6f9450'),MATERA[0],.6,MATERA[1],1.6,.45,.8)
  // Brazos levantados a cada lado de la cabina.
  for(const [s,g] of [[1.15,1],[-1.15,-1]]){caja('solid',rgb('#d8b43a'),s,-.1,1.3,.26,1.05,.26);for(let i=0;i<4;i++)b.rod('solid',rgb(i%2?'#2a2a2a':'#e2b93a'),P(s+g*i*.3,.95+i*.52,1.3),P(s+g*(i+1)*.3,.95+(i+1)*.52,1.3),.045,.045,5)}
  // Cercha de la caseta peatonal, reja y puerta de barrotes.
  for(const d of [2.72,-2.72])for(const [a,e] of [[-1.7,-.05],[1.7,.05],[-.9,0],[.9,0]]){const [x,X]=[CASETA[0]+a,CASETA[0]+e],D=CASETA[1]+d;b.rod('solid',madera,P(x,2.75,D),P(X,Math.abs(a)>1?3.85:3.3,D),.06,.06,4)}
  for(let i=0;i<=8;i++)b.rod('solid',oscuro,P(CASETA[0]-1.1+i*.275,0,CASETA[1]-2),P(CASETA[0]-1.1+i*.275,2.3,CASETA[1]-2),.02,.02,4)
  caja('solid',oscuro,CASETA[0],2.25,CASETA[1]-2,2.2,.07,.06);caja('solid',oscuro,CASETA[0],.15,CASETA[1]-2,2.2,.07,.06)
  for(const [s,d] of [PILARES[0],PILARES[2],[CASETA[0]-1.35,CASETA[1]+2]])caja('solid',oscuro,s,1.9,d+.4,.16,.34,.16)
 }
 // Aviso: panel oscuro entre dos pilares de ladrillo, detrás de la reja.
 const y0=Math.max(...AVISO.map(p=>altura(...pt(...p))))-piso
 for(const [s,d] of AVISO){const y=altura(...pt(s,d))-piso;caja(lejos?'urbano':'ladrilloFoto',lad,s,y-.4,d,.55,y0-y+3.9,.55)}
 const [A,B]=AVISO;caja('solid',rgb('#26221f'),(A[0]+B[0])/2,y0+1.9,A[1],Math.abs(A[0]-B[0])-.6,1.25,.12)
}
export function estorbosPorteria(rect){
 const r=(s,d,w,f)=>{const [x,z]=pt(s,d);rect(x,z,w,f,G)}
 for(const [s,d] of PILARES)r(s,d,.62,.62);for(const [s,d] of PEATON)r(CASETA[0]+s,CASETA[1]+d,.5,.5);for(const [s,d] of AVISO)r(s,d,.55,.55)
 r(0,0,1.75,2.5);r(...MATERA,1.9,1.1);r(CASETA[0],CASETA[1]-2,2.2,.12);for(const s of [1.15,-1.15])r(s,1.3,.26,.26)
}
