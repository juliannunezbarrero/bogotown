// Comercio de San Victorino: el GranSan, las carpas de Lo Nuestro (Madrugón, en el lote de San Victorino Capital), el
// edificio Visto y los puestos de los andenes. Lo arma sanVictorino.js; datos en sanVictorinoDatos.js.
import {cadena,vidrio} from './avenidaJimenez.js'
import {taller as piezas,abecedario,letrero,arco} from './patrimonioCentroPiezas.js'
import {puestoSuelto} from './casasCalle.js'
import {tools} from './parquesSalitre.js'
import {gransan,carpas,locales,visto,pintados,ladrillos,materasRojas,puestosAnden,suerte} from './sanVictorinoDatos.js'
const {hypot,round,max,min,floor,ceil,cos,sin,PI,atan2,abs}=Math
const mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],largo=(a,b)=>hypot(b[0]-a[0],b[1]-a[1])
const telas=['#8f3a3e','#cfc9bb','#34486b','#b39452','#2b2d31','#b98a93','#54776a','#5f4f77','#a9a498','#9c6a4c','#41444b','#ddd8cc']
const tinta=(a,b)=>telas[floor(suerte(a,b)*telas.length)]
// Marco horizontal de un aviso: centro abajo en t=0, mirando a la calle.
export function marcoAviso(a,b,t,s,y){const l=largo(a,b),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[-d[1],d[0]],o=mezcla(a,b,t);return {o:[o[0]+n[0]*s,o[1]+n[1]*s],d,n,y}}

// ---------- Letras que faltaban: minúsculas del GranSan y de Visto, en trazos ----------
export function minusculas(L,g){
 L.e=[.6,[[.08,.35,.52,.35,g*.8]],[[.3,.34,.23,.29,0,318,g]],[]]
 L.l=[.26,[[.13,0,.13,1,g]],[],[]]
 L.r=[.42,[[.1,0,.1,.66,g]],[[.33,.4,.23,.22,58,175,g]],[]]
 L.a=[.6,[[.49,0,.49,.66,g]],[[.28,.33,.21,.29,0,360,g]],[]]
 L.n=[.6,[[.1,0,.1,.66,g],[.5,0,.5,.42,g]],[[.3,.4,.2,.23,0,180,g]],[]]
 L.i=[.24,[[.12,0,.12,.64,g],[.12,.8,.12,.95,g]],[],[]]
 L.s=[.5,[],[[.25,.49,.16,.15,30,270,g],[.25,.19,.17,.15,-150,90,g]],[]]
 L.t=[.42,[[.17,.1,.17,.9,g],[.02,.63,.38,.63,g*.8]],[[.3,.16,.13,.13,180,280,g]],[]]
 L.o=[.6,[],[[.3,.33,.22,.29,0,360,g]],[]]
 return L
}
const gruesa=minusculas(abecedario(.17,.15),.15)
// Emblema del GranSan: remolino azul afuera y naranja adentro, sobre placa clara; abajo, placa gris con el nombre.
function logoGranSan(p,w,alto){
 const R=alto*.3,cy=alto*.64
 // Las capas van a un centímetro una de otra: separadas, la sombra de cada una salía en dientes sobre la de abajo.
 p.panel(w,'solid','#4b4e55',-alto*.41,alto*.41,alto*.03,alto*.3,.01);p.panel(w,'solid','#4b4e55',alto*.17,alto*.41,alto*.3,alto*.6,.01)
 const anillo=(r0,r1,a0,a1,c,s,punta)=>{const N=22;for(let i=0;i<N;i++){const f=k=>{const t=k/N,a=(a0+(a1-a0)*t)*PI/180,g=(r1-r0)*(punta?Math.sin(PI*min(1,.12+t))**.7:1);return [[cos(a)*(r1-g),sin(a)*(r1-g)],[cos(a)*r1,sin(a)*r1]]},[A,B]=f(i),[C,D]=f(i+1);p.cara(w,'solid',c,[A,B,D,C].map(([x,y])=>[x-alto*.1,y+cy]),s)}}
 anillo(R*.62,R,60,400,'#2d56a3',.018,true);anillo(R*.4,R*.74,150,480,'#e79a36',.026,true);anillo(R*.3,R*.5,-40,210,'#cf6b2c',.034,true)
 letrero(p,w,gruesa,'GranSan',0,alto*.08,alto*.168,.015,.02,'#f2f2f0',.05)
 letrero(p,w,gruesa,'el',alto*.3,alto*.36,alto*.16,.015,.02,'#f2f2f0',.05)
}
// Lo Nuestro: cuatro cintas dobladas que forman un rombo, y el nombre en dos renglones.
function logoNuestro(p,w,alto,c='#2e3034',s=.04,solo=false){
 const r=alto*.5,x=solo?0:-alto*1.35,g=.46
 for(const [i,t] of ['#e2572f','#8bbf3f','#4a56a6','#e8a336'].entries()){
  const a=i*PI/2,P=(u,v)=>[x+r*(u*cos(a)+v*sin(a)),r+r*(v*cos(a)-u*sin(a))]
  p.cara(w,'solid',t,[P(0,1),P(.98,.02),P(.98-g,.02),P(0,1-g)],s);p.cara(w,'solid',['#b93a2a','#5d9a36','#313a7d','#c77f27'][i],[P(0,1),P(0,1-g),P(-.2,.78-g*.4)],s+.01)
 }
 if(solo)return
 letrero(p,w,gruesa,'LO',-alto*.5,alto*.53,alto*.43,s,s+.02,c,.08);letrero(p,w,gruesa,'NUESTRO',alto*.74,alto*.02,alto*.43,s,s+.02,c,.06)
}
const logos={cinema(p,w){for(let i=0;i<6;i++)p.panel(w,'solid','#efe9e2',-2.2+i*.76,-1.62+i*.76,.12,i%2?.62:.7,.03)}}

// ---------- Locales ----------
// Una fila de vitrinas sobre el terreno: aviso, vano oscuro con ropa colgada o cortina, y mercancía afuera.
const fondos=['#1f2124','#8c2b33','#26282c','#d8d4ca','#33466e','#c25c8b','#2b2d31','#4c7a55','#1d1f22','#b98a3a']
export function vitrinas(k,T,mats,a,b,{n,semilla=1,mod=4.2,alto=3.5,fuera=.9,ropa=.6,avisos=fondos,cierre=.16,toldos=false,v0=0,piso=.04}){
 const c=cadena([b,a])
 if(n<2){ // de lejos, una sola franja de vitrina y otra de avisos
  if(!n)return
  const A=c.en(.1,v0+.05),B=c.en(c.L-.1,v0+.05),y=k.altura(...A)+piso+.1,Y=k.altura(...B)+piso+.1,q=(h,H,t,m)=>k.b.face(m,[k.V(A,y+h),k.V(B,Y+h),k.V(B,Y+H),k.V(A,y+H)],t)
  q(0,alto-.9,'#2b2f33','glass');q(alto-.85,alto,avisos[semilla%avisos.length],'solid');return
 }
 const N=max(1,round(c.L/mod)),m=c.L/N
 for(let i=0;i<N;i++){
  const u=i*m,w=u+m,y=k.altura(...c.en((u+w)/2))+piso+.1,s=suerte(i,semilla)
  k.repisa(c,u+.06,w-.06,y+alto-.9,y+alto,v0+.14,'solid',avisos[floor(s*97)%avisos.length],false)
  // Los avisos cambian con cada dueño y no se leen completos en las fotos: van en su color, con un filete.
  k.pano(c,u+.06,w-.06,y+alto-.87,y+alto-.82,v0+.15,'solid',s<.5?'#d9d3c6':'#8d8f92')
  if(s<cierre){k.pano(c,u+.15,w-.15,y-.1,y+alto-.95,v0+.05,'solid','#85898b');continue}
  k.pano(c,u+.12,w-.12,y-.1,y+alto-.92,v0+.03,'solid','#24262a')
  k.pano(c,u+.3,w-.3,y+alto-1.12,y+alto-1.02,v0+.05,'difusorVirrey','#efe6cf')
  // Ropa colgada: blusas con hombros y, debajo, pantalones y faldas; la entrada queda al medio.
  const f=max(4,floor(m/.5)),p=(m-.8)/f,medio=floor(f/2)
  for(let j=0;j<f;j++){
   if(j===medio)continue
   const x=u+.4+(j+.5)*p,h=1.3+.25*suerte(j,i+semilla),P=(d,Y,o)=>k.V(c.en(x+d*p,v0+o),y+Y)
   k.b.face('solid',[P(-.33,h,.06),P(.33,h,.06),P(.5,2.28,.075),P(-.5,2.28,.075)],tinta(j+i*5,semilla))
   if(suerte(i+j,semilla+2)<.75)k.b.face('solid',[P(-.4,.3+.3*suerte(j,i),.05),P(.4,.3+.3*suerte(j,i),.05),P(.28,h-.12,.055),P(-.28,h-.12,.055)],tinta(semilla+j,i+7))
  }
  if(toldos&&i%3){const q=[c.en(u+.1,v0+.1,1),c.en(w-.1,v0+.1,-1),c.en(w-.1,v0+1.7,-1),c.en(u+.1,v0+1.7,1)],R=i%2?6:1;for(let j=0;j<R;j++){const e=(q0,q1,t)=>mezcla(q0,q1,t),[A,B,C,D]=[e(q[0],q[1],j/R),e(q[0],q[1],(j+1)/R),e(q[3],q[2],(j+1)/R),e(q[3],q[2],j/R)];k.b.face('solid',[k.V(D,y+2.35),k.V(C,y+2.35),k.V(B,y+2.75),k.V(A,y+2.75)],R===1?'#2a2b2f':j%2?'#ece9e2':'#2a2b2f')}}
  if(ropa&&mats['carpinteria-calle']&&suerte(semilla,i)<ropa){
   const [x,z]=c.en(u+m*(s<.5?.24:.76),v0+fuera),[A,B]=c.en(u),[C,D]=c.en(w),l=hypot(C-A,D-B)
   puestoSuelto(k.b,['maniquies','ropa','ropa','zapatos','maniquies','colgados'][floor(suerte(i*3,semilla)*6)],[x,z,(C-A)/l,(D-B)/l,-1,round(i*31+semilla*17)%9973],piso,k.altura,T,undefined,'moda')
  }
 }
}
// Cara con las dos orillas a distinta cota: h y H se miden sobre la línea que une ya con yb.
function lienzo(k,a,b,ya,yb){
 const l=largo(a,b),n=[-(b[1]-a[1])/l,(b[0]-a[0])/l],P=(u,h,v=0)=>{const q=mezcla(a,b,u/l);return k.V([q[0]+n[0]*v,q[1]+n[1]*v],ya+(yb-ya)*u/l+h)}
 return {l,n,P,q:(u,w,h,H,v,m,c)=>k.b.face(m,[P(u,h,v),P(w,h,v),P(w,H,v),P(u,H,v)],c),
  tapa:(u,w,h,v0,v,m,c)=>k.b.face(m,[P(u,h,v),P(w,h,v),P(w,h,v0),P(u,h,v0)],c),bajo:(u,w,h,v0,v,m,c)=>k.b.face(m,[P(u,h,v0),P(w,h,v0),P(w,h,v),P(u,h,v)],c),
  lado:(u,h,H,v0,v,m,c,s)=>{const p=[P(u,h,v0),P(u,h,v),P(u,H,v),P(u,H,v0)];k.b.face(m,s<0?p:p.reverse(),c)}}
}
function plano(k,T,r,ys,m,c){ // cubierta de cuatro puntos, cara arriba
 for(const t of [[0,1,2],[0,2,3]]){const p=t.map(i=>r[i]);if((p[1][0]-p[0][0])*(p[2][1]-p[0][1])-(p[1][1]-p[0][1])*(p[2][0]-p[0][0])>0)t.reverse();k.b.face(m,t.map(i=>k.V(r[i],ys[i])),c,t.flatMap(i=>[(r[i][0]-1000)*.3,(r[i][1]-8900)*.3]))}
}

// ---------- GranSan ----------
function* granSan(k,p,n,T,mats){
 const G=gransan,R=[G.NO,G.SO,G.SE,G.NE],y=R.map(q=>k.altura(...q)),B=y.map(v=>v+G.franja),alto=G.tope-G.franja
 // Lados: Carrera 11, Calle 9, Carrera 10 y Calle 10. Retiro de los locales bajo la franja.
 const lados=[[0,1,'#3f97cf',.5],[1,2,'#8f9398',0],[2,3,'#a7c43a',.28],[3,0,'#8f9398',0]]
 const adentro=(i,j,f)=>{const a=R[i],b=R[j],l=largo(a,b),q=[(b[1]-a[1])/l*f,-(b[0]-a[0])/l*f];return [[a[0]+q[0],a[1]+q[1]],[b[0]+q[0],b[1]+q[1]]]}
 for(const [e,[i,j,tira,centro]] of lados.entries()){
  const F=lienzo(k,R[i],R[j],B[i],B[j]),N=round(F.l/2.45),m=F.l/N,porche=e===0||e===2?G.retiro:.02
  // Franja de láminas claras en dos hileras, con algunas moradas y negras.
  if(n<2)F.q(0,F.l,0,alto,0,'solid','#dcdddd')
  else for(let u=0;u<N;u++)for(let h=0;h<2;h++){const s=suerte(u*2+h,e+3),c=s<.05?'#51378a':s<.08?'#2b2d31':s<.5?'#e2e3e2':'#d5d7d7';F.q(u*m,(u+1)*m,h*alto/2,(h+1)*alto/2,0,'solid',c)}
  if(n===2){for(let u=1;u<N;u++)F.q(u*m-.025,u*m+.025,0,alto,.015,'solid','#a9adaf');F.q(0,F.l,alto/2-.025,alto/2+.025,.015,'solid','#a9adaf')}
  F.q(0,F.l,-.28,.02,.06,'solid','#26282c');F.q(0,F.l,alto,alto+.25,.08,'solid','#33363a')
  F.bajo(0,F.l,-.28,-porche,.06,'solid','#a5a7a8')
  const [a,b]=adentro(i,j,porche)
  k.b.face('concretoFoto',[k.V(a,k.altura(...a)-.5),k.V(b,k.altura(...b)-.5),k.V(b,B[j]-.2),k.V(a,B[i]-.2)],e===2?'#6f8f3a':'#2f4a9c')
  if(centro){
   const u=F.l*centro,w=5.4
   for(const s of [-1,1]){F.q(u+s*(w+2.2)-2.2,u+s*(w+2.2)+2.2,0,alto,.05,'solid',tira);if(n===2)for(let h=1;h<4;h++)F.q(u+s*(w+2.2)-2.2,u+s*(w+2.2)+2.2,h*alto/4-.03,h*alto/4+.03,.06,'solid','#6f7d5a')}
   F.q(u-w,u+w,-.05,alto+1.3,.75,'solid','#dadcdd');F.lado(u-w,0,alto+1.3,0,.75,'solid','#c3c6c8',-1);F.lado(u+w,0,alto+1.3,0,.75,'solid','#c3c6c8',1);F.tapa(u-w,u+w,alto+1.3,0,.75,'solid','#c3c6c8')
   if(n)logoGranSan(p,marcoAviso(R[i],R[j],centro,.752,B[i]+(B[j]-B[i])*centro+.35),7.4);yield
   // Pendones de lona: fotos de moda, aquí sólo siluetas.
   if(n===2)for(const [t,c,g] of e===2?[[.5,'#2c2e33','#b89a80'],[.58,'#232529','#d8c9b0'],[.7,'#4d6ea0','#e3a24a'],[.83,'#e2b23c','#f0ead8'],[.95,'#5597a8','#d9663a']]:[[.18,'#e8e4d8','#8b5fa0'],[.76,'#2c2e33','#c99a7a'],[.88,'#d9a63c','#7b3f55']]){const u=F.l*t;F.q(u-1.5,u+1.5,.3,alto-.3,.12,'solid',c);F.q(u-.45,u+.45,1.3,3.6,.135,'solid',g);F.q(u-.25,u+.25,3.7,4.4,.135,'solid','#caa083');F.q(u-1.1,u+1.1,.6,1,.135,'solid','#efe9db')}
  }
  if(e%2)continue
  // Toldo azul corrido con su estructura.
  k.b.face('solid',[F.P(.3,-.95,1.9),F.P(F.l-.3,-.95,1.9),F.P(F.l-.3,-.35,.05),F.P(.3,-.35,.05)],'#3a4b9a');k.b.face('solid',[F.P(.3,-.35,.05),F.P(F.l-.3,-.35,.05),F.P(F.l-.3,-.95,1.9),F.P(.3,-.95,1.9)],'#2b3872')
  vitrinas(k,T,mats,a,b,{n,semilla:11+e,mod:4.6,alto:e?3.4:3,piso:e?.04:.87,fuera:.8,ropa:.85,avisos:['#23367f','#1f2124','#6b2f7a','#d8d4ca','#23367f','#8c2b33'],cierre:.08})
  yield
  if(n<2)continue
  for(let u=2.4;u<F.l;u+=4.6){const q=F.P(u,0,-.25);k.b.rod('solid',e?'#7f9e3a':'#2f4a9c',[q[0],k.altura(q[0],q[2])-k.altura(q[0],q[2])+.05,q[2]],[q[0],q[1]-.25,q[2]],.16,.16,6)}
  if(e===0){ // terraza de la Carrera 11: muro azul, baranda de tubo
   k.b.face('solid',[k.V(R[0],y[0]-.3),k.V(R[1],y[1]-.3),k.V(R[1],y[1]+.85),k.V(R[0],y[0]+.85)],'#2a52a8')
   const M=lienzo(k,R[0],R[1],y[0]+.85,y[1]+.85);M.tapa(0,M.l,0,-G.retiro,0,'paving','#a8a49b')
   for(const h of [.35,.65,1])k.b.rod('solid','#9ba0a2',M.P(0,h,-.06),M.P(M.l,h,-.06),.03,.03,4)
   for(let u=0;u<=M.l;u+=2.6)k.b.rod('solid','#9ba0a2',M.P(u,0,-.06),M.P(u,1,-.06),.035,.035,4)
  }
  yield
 }
 plano(k,T,R,B.map(v=>v+alto-.6),'concretoFoto','#8d8c86')
 // Cubo de cuadros rojos, negros y blancos de la escalera de la azotea.
 const c=[1343,9071],h=B[2]+alto-.8
 for(const [i,[u,v]] of [[0,-1],[1,0],[0,1],[-1,0]].entries()){
  const a=[c[0]+4*(u-v),c[1]+4*(v+u)],b=[c[0]+4*(u+v),c[1]+4*(v-u)],F=lienzo(k,b,a,h,h)
  if(n<2)F.q(0,8,0,4.6,0,'solid','#8f5a5c');else for(let x=0;x<5;x++)for(let z=0;z<3;z++)F.q(x*1.6,(x+1)*1.6,z*1.53,(z+1)*1.53,0,'solid',['#a8353c','#2a2c30','#cfd1d2'][(x+z*2+i)%3])
 }
 k.caja(c,h+4.5,8.1,.15,8.1,'solid','#5f6266')
 yield
}

// ---------- Carpas ----------
const curva=t=>Math.sin(PI*t)**.8
function* carpa(k,p,n,T,mats,q,i){
 const E=[q.a,q.b,q.c,q.d],y=E.map(e=>k.altura(...e)),Y=y.map(v=>v+q.alero),N=n===2?12:n?4:3,L=(largo(q.a,q.d)+largo(q.b,q.c))/2,M=n===2?max(2,round(L/5.4)):1
 const pt=(t,s)=>{const A=mezcla(q.a,q.b,t),D=mezcla(q.d,q.c,t),e=mezcla(A,D,s);return k.V(e,(Y[0]*(1-t)+Y[1]*t)*(1-s)+(Y[3]*(1-t)+Y[2]*t)*s+q.flecha*curva(t))}
 for(let j=0;j<N;j++)for(let s=0;s<M;s++)k.b.face('solid',[pt(j/N,s/M),pt((j+1)/N,s/M),pt((j+1)/N,(s+1)/M),pt(j/N,(s+1)/M)],(s*7+i*3)%5<2?'#d3cfc3':'#e2dfd5')
 // Costuras de la lona sobre cada cercha.
 if(n===2)for(let s=1;s<M;s++)for(let j=0;j<N;j++){const g=.12/L,a=pt(j/N,s/M-g),b=pt((j+1)/N,s/M-g),c=pt((j+1)/N,s/M+g),d=pt(j/N,s/M+g);k.b.face('solid',[a,b,c,d].map(([x,h,z])=>[x,h+.03,z]),'#b9b5a9')}
 yield
 const lados=[[0,1,true],[1,2,false],[2,3,true],[3,0,false]]
 for(const [e,[f,g,culata]] of lados.entries()){
  const a=E[f],b=E[g]
  k.b.face('solid',[k.V(a,y[f]-.4),k.V(b,y[g]-.4),k.V(b,Y[g]),k.V(a,Y[f])],'#3b3c3f')
  if(culata)for(let j=0;j<N;j++){const t=j/N,u=(j+1)/N,s=e?1:0,r=v=>e?1-v:v,base=v=>{const A=pt(r(v),s);return [A[0],A[1]-q.flecha*curva(r(v)),A[2]]};if(t>0&&u<1)k.b.face('solid',[base(t),base(u),pt(r(u),s),pt(r(t),s)],'#dedacf');else k.b.face('solid',t>0?[base(t),base(u),pt(r(t),s)]:[base(t),base(u),pt(r(u),s)],'#dedacf',[0,0,1,0,1,1])}
  // Reborde de la cubierta.
  if(n===2&&!culata)k.b.face('solid',[k.V(a,Y[f]-.35),k.V(b,Y[g]-.35),k.V(b,Y[g]+.05),k.V(a,Y[f]+.05)].map(([x,h,z])=>{const l=largo(a,b),w=[-(b[1]-a[1])/l*.06,(b[0]-a[0])/l*.06];return [x+w[0],h,z+w[1]]}),'#8f8c84')
 }
 yield
 const abierta=(f,g)=>vitrinas(k,T,mats,E[f],E[g],{n,semilla:31+i*5+f,mod:4.4,alto:3.5,ropa:.75,avisos:i===0&&f===0?['#a82a34','#a82a34','#26282c','#d9b7ac','#a82a34']:undefined})
 if(q.id!==4200000003&&q.id!==4200000004||n===2)abierta(0,1)
 // Los costados que dan a la Carrera 13 y al pasaje.
 if(i===0){abierta(1,2);yield;abierta(3,0)}
 if(i===1){yield;abierta(1,2)}
 if(q.logo&&n){const w=marcoAviso(q.a,q.b,i?.52:.42,.08,(Y[0]+Y[1])/2+(i?.35:.7));logoNuestro(p,w,i?1.5:1.9);if(n===2&&i)p.panel(w,'solid','#4a7fb8',-5.4,-4.2,.3,1.1,.02)}
 if(q.entrada&&n){ // valla de la Carrera 11 sobre el alero de lámina
  const c=mezcla(q.a,q.b,.5),y0=k.altura(...c),w=marcoAviso(q.a,q.b,.72,1.5,y0+4.1),W=5.6
  p.panel(w,'solid','#23362f',-W,W,0,3.3,0);p.hacia?.(w,'solid','#1a2622',[[-W,0,-.12],[W,0,-.12],[W,3.3,-.12],[-W,3.3,-.12]],0,0,-1)
  const z={...w,y:w.y+.45};logoNuestro(p,{...z,o:[z.o[0]+w.d[0]*1.4,z.o[1]+w.d[1]*1.4]},1.35,'#f1efe9')
  p.panel(w,'solid','#c23f3a',-5.2,-3.9,.5,2.6,.02);p.panel(w,'solid','#5da262',-3.6,-3,1.9,2.6,.02)
  const F=lienzo(k,q.a,q.b,y0+4,y0+4);for(const s of [1,-1]){const r=[F.P(1,-.5,2.6),F.P(F.l-1,-.5,2.6),F.P(F.l-1,0,.05),F.P(1,0,.05)];k.b.face('solid',s>0?r:r.reverse(),s>0?'#d9dad7':'#9b9c9a')}
  if(n===2)for(const u of [1.4,F.l*.36,F.l*.68,F.l-1.4]){const [x,h,z2]=F.P(u,-.45,2.45);k.b.rod('solid','#3a3c3f',[x,.05,z2],[x,h,z2],.06,.06,5)}
 }
 yield
}
function* bajo(k,n,T,mats,q,i){
 const y=q.r.map(e=>k.altura(...e)),Y=y.map(v=>v+q.alto)
 for(let e=0;e<4;e++){const f=(e+1)%4,a=q.r[e],b=q.r[f];k.b.face('concretoFoto',[k.V(a,y[e]-.4),k.V(b,y[f]-.4),k.V(b,Y[f]+.35),k.V(a,Y[e]+.35)],q.tono)}
 plano(k,T,q.r,Y,'concretoFoto','#a19e95')
 for(const e of q.caras){vitrinas(k,T,mats,q.r[e],q.r[(e+1)%4],{n,semilla:61+i*7+e,mod:4.8,alto:3.6,ropa:.8,toldos:!!q.toldo});yield}
 if(q.toldo&&n){ // cubierta de lámina levantada sobre los avisos
  const F=lienzo(k,q.r[0],q.r[1],Y[0]+1.1,Y[1]+1.1);for(const s of [1,-1]){const r=[F.P(0,0,2.2),F.P(F.l,0,2.2),F.P(F.l,.45,-4.6),F.P(0,.45,-4.6)];k.b.face('solid',s>0?r:r.reverse(),s>0?'#b7b9b8':'#55585a')}
  if(n===2)for(let u=.5;u<F.l;u+=8)k.b.rod('solid','#3a3c3f',F.P(u,-1.1,-.1),F.P(u,.1,-.1),.07,.07,4)
 }
}

// ---------- Visto ----------
const tonosV={azul:'#25427f',crema:'#e4d9c8',naranja:'#d0684a',terra:'#c4502f',lima:'#a4bf4f',cielo:'#7f9fd6',rojo:'#b3262d'}
function* edificioVisto(k,p,n){
 const V=visto,R=[V.NE,V.SE,V.SO,V.NO].reverse(),y=min(...R.map(q=>k.altura(...q))),alto=R.map(q=>k.altura(...q)),Y=max(...alto)*.5+y*.5
 // De izquierda a derecha desde la calle: Caracas (occidente), sur, oriente y norte.
 const caras=[[V.NO,V.SO],[V.SO,V.SE],[V.SE,V.NE],[V.NE,V.NO]],P0=V.podio,P1=V.torre
 const frentes=[
  [['azul',.1],['crema',.13],['lima',.12],['cielo',.13],['crema',.1],['naranja',.14],['terra',.1],['crema',.1],['azul',.08]],
  [['azul',.21],['rojo',.05],['crema',.18],['rojo',.05],['crema',.18],['rojo',.05],['azul',.28]],
  [['azul',.08],['rojo',.02],['naranja',.14],['crema',.12],['terra',.13],['crema',.08],['lima',.14],['cielo',.14],['crema',.07],['azul',.08]],
  [['azul',.25],['crema',.25],['rojo',.06],['crema',.22],['azul',.22]]]
 for(const [e,[a,b]] of caras.entries()){
  const c=cadena([b,a]),t=e===3?1:2
  k.b.face('solid',[k.V(a,k.altura(...a)-.4),k.V(b,k.altura(...b)-.4),k.V(b,Y+P0),k.V(a,Y+P0)],'#24365f')
  if(n===2&&t===2)for(let h=5;h<P0;h+=.62)k.pano(c,.1,c.L-.1,Y+h,Y+h+.14,.05,'solid','#1a2847')
  if(n===2){ // locales abajo y tableros de color entre las columnas
   const N=round(c.L/7.2),m=c.L/N
   for(let i=0;i<N;i++){const y0=k.altura(...c.en((i+.5)*m))+.2;k.pano(c,i*m+.4,(i+1)*m-.4,y0,y0+3.2,.07,'glass','#30363a');k.pano(c,i*m+.2,(i+1)*m-.2,y0+3.3,y0+4,.09,'solid',['#2d5a3c','#26282c','#c9a23a','#26282c'][i%4])
    if(e===2)k.pano(c,i*m+.35,(i+1)*m-.35,Y+4.7,Y+8.6,.09,'solid',i%2?'#8fbd4a':'#bb5144')
    if(e===1&&i===1)k.pano(c,i*m,(i+1.4)*m,Y+7.2,Y+11,.09,'glass','#8f9aa0')}
  }
  yield
  // Torre: cada tramo con su color, unos salidos y otros hundidos.
  const f=V.retiro,l=c.L;let u=0
  for(const [i,[tono,w]] of frentes[e].entries()){
   const s=u*l,z=(u+w)*l,v=tono==='rojo'?-f-1.4:-f+(tono==='naranja'||tono==='terra'?1.1:tono==='azul'?.35:0),A=[max(f,s),min(l-f,z)];u+=w
   const base=Y+P0,top=Y+P1-(i%3===1&&n?1.2:0)
   k.pano(c,A[0],A[1],base-.2,top,v,'solid',tonosV[tono])
   if(n===2)for(const [x,sg] of [[A[0],1],[A[1],-1]]){const q0=c.en(x,-f-1.4,sg),q1=c.en(x,v,sg),q=[k.V(q0,base),k.V(q1,base),k.V(q1,top),k.V(q0,top)];if(v>-f-1.3)k.b.face('solid',sg>0?q:q.reverse(),tonosV[tono])}
   if(tono==='rojo'){if(n===2)for(let j=0;j<9;j++)k.repisa(c,A[0],A[1],base+j*2.75+.6,base+j*2.75+.85,v+.9,'solid','#c4383c',false);continue}
   const H=2.75,W=A[1]-A[0],V2=max(1,round(W/3.1)),m=W/V2
   for(let j=0;j<8;j++){
    if(n<2){if(t===2&&j%(n?2:4)===0)k.pano(c,A[0]+.5,A[1]-.5,base+j*H+1,base+j*H+(n?2.6:6),v+.04,n?'glass':'solid','#6b747b');continue}
    // A más de cuarenta metros de altura no hay marco: vidrio y antepecho en una sola pieza.
    for(let g=0;g<V2;g++){const x=A[0]+(g+.5)*m;if(t===2)vidrio(k,c,x-.62,x+.62,base+j*H+.95,base+j*H+2.1,v+.04);if(j<3&&t===2)k.pano(c,x-.03,x+.03,base+j*H+.95,base+j*H+2.1,v+.06,'solid','#e8e6e0')}
   }
   if(n===2)yield
  }
 }
 plano(k,k.T3,R,R.map(()=>Y+P0),'concretoFoto','#83817b')
 const r=V.retiro+1.2,cx=(V.NO[0]+V.SE[0])/2,cz=(V.NO[1]+V.SE[1])/2,T4=R.map(([x,z])=>{const d=hypot(cx-x,cz-z);return [x+(cx-x)/d*r*2,z+(cz-z)/d*r*2]})
 plano(k,k.T3,T4,R.map(()=>Y+P1-1.4),'concretoFoto','#9a978f')
 // «Visto», en la esquina alta de la cara sur.
 if(n)letrero(p,marcoAviso(V.SO,V.SE,.13,-V.retiro+.45,Y+P1-3.1),gruesa,'Visto',0,0,1.9,.02,.06,'#f0f1f3',.08)
 yield
}

// ---------- Andenes ----------
const sombras=['#c8413c','#3c5fa8','#e0a93a','#2f7a52','#c0508a','#5a4fa0']
export function* andenes(k,n,T,mats,enCelda){
 if(n<2)return
 const {cota}=tools(k.b,k.altura,T,n)
 // Adoquín rojizo del pasaje y del frente de la Calle 9.
 for(const [A,B,C,D,U,V] of ladrillos)for(let i=0;i<U;i++)for(let j=0;j<V;j++){
  const p=(a,b)=>mezcla(mezcla(A,B,a/U),mezcla(D,C,a/U),b/V),q=[p(i,j+1),p(i+1,j+1),p(i+1,j),p(i,j)];if(enCelda(...q[3]))k.b.face('pavers',q.map(([x,z])=>[x,.062+cota([x,z]),z]),(i+j)%2?'#dcae9c':'#d5a592',q.flatMap(([x,z])=>[(x-1090)/2,(z-8970)/2]))
 }
 yield
 if(n===2)for(const q of pintados){
  const N=round(largo(q.a,q.b)/4),l=largo(q.a,q.b),d=[-(q.b[1]-q.a[1])/l,(q.b[0]-q.a[0])/l]
  for(let i=0;i<N;i++){const A=mezcla(q.a,q.b,i/N),B=mezcla(q.a,q.b,(i+1)/N),C=[B[0]+d[0]*q.ancho,B[1]+d[1]*q.ancho],D=[A[0]+d[0]*q.ancho,A[1]+d[1]*q.ancho];if(enCelda(...A))k.b.face('solid',[D,C,B,A].map(([x,z])=>[x,.08+cota([x,z]),z]),q.tonos[i%q.tonos.length],[D,C,B,A].flatMap(([x,z])=>[(x-1090)/2,(z-8970)/2]))}
 }
 if(n===2)for(const [x,z] of materasRojas)if(enCelda(x,z)){const y=k.altura(x,z);k.caja([x,z],y,1.5,.75,1.1,'solid','#a83a34',.07);k.caja([x,z],y+.7,1.3,.5,.9,'solid','#4f6b3c',.07)}
 yield
 let i=0
 for(const [x,z,g,tipo,piso,tendido] of puestosAnden()){
  i++;if(!enCelda(x,z))continue
  const y=k.altura(x,z)+piso,c=sombras[(i*5+tipo)%6],u=[cos(g),sin(g)],P=(a,h,d)=>k.V([x+u[0]*a-u[1]*d,z+u[1]*a+u[0]*d],y+h)
  if(tendido){ // manta en el piso con ropa, zapatos y herramienta
   const w=1.5+.5*suerte(i,3),E=(a,d,h)=>{const q=P(a,h,d);q[1]=h+.13+cota([q[0],q[2]]);return q};k.b.face('solid',[E(-w,.8,.012),E(w,.8,.012),E(w,-.8,.012),E(-w,-.8,.012)],['#39425a','#6b6257','#4c4a4d','#7a7468'][tipo%4])
   for(let j=0;j<14;j++){const a=-w+.25+(j%7)*(2*w-.5)/6.4,d=j<7?-.38:.34,r=.2+.09*suerte(j,i),t=tinta(j+i,tipo),q=suerte(i,j)*.8;k.b.face('solid',[[-r,r*.8],[r,r*.8],[r,-r*.8],[-r,-r*.8]].map(([u,v])=>E(a+u*cos(q)-v*sin(q),d+u*sin(q)+v*cos(q),.022+j*.001)),t)}
   if(tipo%3===0&&mats['carpinteria-calle'])puestoSuelto(k.b,'bultos',[x+u[0]*(w+.5),z+u[1]*(w+.5),u[0],u[1],-1,i*31%997],piso,k.altura,T)
   continue
  }
  if(tipo<4){ // sombrilla
   if(n===2)k.b.rod('solid','#b9bcbb',P(0,0,-.2),P(0,2.45,-.2),.025,.025,4)
   const N=n===2?8:5;for(let j=0;j<N;j++){const a=j*2*PI/N,b=(j+1)*2*PI/N,A=P(cos(a)*1.35,2.1,-.2+sin(a)*1.35),B=P(cos(b)*1.35,2.1,-.2+sin(b)*1.35),C=P(0,2.55,-.2),t=j%2&&tipo%2?'#e9e4d8':c;k.b.face('solid',[B,A,C],t,[0,0,1,0,.5,1]);if(n===2)k.b.face('solid',[A,B,C],'#8b8780',[0,0,1,0,.5,1])}
  }else{ // carpa de cuatro patas
   for(const [a,d] of n===2?[[-1.2,-1],[1.2,-1],[1.2,1],[-1.2,1]]:[])k.b.rod('solid','#7d8082',P(a,0,d),P(a,2.1,d),.025,.025,4)
   const E=[[-1.35,-1.15],[1.35,-1.15],[1.35,1.15],[-1.35,1.15]];for(let j=0;j<4;j++){const A=E[j],B=E[(j+1)%4];k.b.face('solid',[P(B[0],2.05,B[1]),P(A[0],2.05,A[1]),P(0,2.75,0)],c,[0,0,1,0,.5,1]);if(n===2)k.b.face('solid',[P(A[0],2.05,A[1]),P(B[0],2.05,B[1]),P(0,2.75,0)],'#8b8780',[0,0,1,0,.5,1])}
  }
  if(n===2&&mats['carpinteria-calle']){
   const que=['ropa','zapatos','colgados','ropa','maniquies','bultos'],s=(i*37+tipo)%9973,m=[x,z]
   puestoSuelto(k.b,que[(i+tipo)%6],[m[0]+u[1]*.55,m[1]-u[0]*.55,u[0],u[1],-1,s],piso,k.altura,T,undefined,'moda')
   puestoSuelto(k.b,i%2?'cajas':'bultos',[m[0]-u[0]*1.05+u[1]*.5,m[1]-u[1]*1.05-u[0]*.5,u[0],u[1],-1,s+3],piso,k.altura,T)
  }
  if(i%6===0)yield
 }
}

export function* comercio(k,n,T,mats,celda,enCelda){
 const p=piezas(k.b,k.altura,T,n);k.T3=T
 if(celda==='5_36')yield* granSan(k,p,n,T,mats)
 for(const [i,q] of carpas.entries())if(enCelda(...medio(q)))yield* carpa(k,p,n,T,mats,q,i)
 for(const [i,q] of locales.entries())if(enCelda(...centro(q.r)))yield* bajo(k,n,T,mats,q,i)
 if(celda==='4_36')yield* edificioVisto(k,p,n)
 yield* andenes(k,n,T,mats,enCelda)
}
export const centro=r=>r.reduce(([x,z],q)=>[x+q[0]/r.length,z+q[1]/r.length],[0,0])
export const medio=q=>centro([q.a,q.b,q.c,q.d])
