// Universidades de Chapinero: La Salle, Politécnico Grancolombiano y las que siguen. Plantas en universidadesChapineroDatos.js;
// fachadas y letreros, de fotos de calle. Usa las piezas de universidadesCentro.js.
// El detalle fino va sólo de cerca y en caras que miran a una vía; lo demás es una pieza con las ventanas del sombreador.
import {taller,cintas,letrero,vano,frente,caja4,recortar,areaDe} from './universidadesCentro.js'
import {predios,salle,poli,arboleda,tomas,catolica,ean,rosario,narino,beltran,konrad,andina,cooperativa} from './universidadesChapineroDatos.js'
export const celdasUniversidades=Object.keys(predios)
export const prediosUniversidades=Object.values(predios).flat()
export const sustituye=(id,sector)=>predios[sector]?.includes(id)??false
const {hypot,min,max,round,floor,abs,sign,cos,sin,PI}=Math
const ladrillo='#b8694c',crema='#e2d8bf',concreto='#c9c5bb',concretoGris='#8f8f8b',vidrio='#4d6068',oscuro='#23282a',aluminio='#b9bdb9',gris='#9a9b98',teja='#a65b3e',terracota='#c98a58'

// ------------------------------------------------------------------ Piezas
// Cara con las ventanas del sombreador de fachadas: dos triángulos. acabado: 0 ladrillo, 2 pañete.
function piel(k,w,L,y0,H,c,acabado=0,e=3.4){
 const P=max(1,min(15,round((H-max(0,y0))/e))),u=2*1024+256+128,v=P*512+(8+acabado)*16+.25,B=max(1,round(2*L/3.2))
 const a=k.P(w,-L,y0,0),q=k.P(w,L,y0,0),r=k.P(w,L,H,0),s=k.P(w,-L,H,0),g=([x,y,z])=>[x,y-k.altura(x,z),z]
 k.b.face('urbano',[a,q,r,s].map(g),c,[u,v,u+B,v,u+B,v+P,u,v+P])
}
// Volumen por contorno. caras[i]: 'ciega', 'fuera' (tapada), 'piel' o una función (w,L) que dibuja encima del muro de cerca.
function masa(k,p,y,H,{m='ladrilloFoto',c=ladrillo,acabado=0,e=3.4,techo=gris,mTecho='cement',base,pretil=.3}={},caras={}){
 const piso=base??k.suelo(p)-y-.4
 for(const [i,q] of k.frentes(p).entries()){
  const w={f:q,y},L=q.l/2,o=(typeof caras==='function'?caras(q,i):caras[i]??caras.todas)??'piel'
  if(o==='fuera')continue
  if(o==='piel'||typeof o==='function'&&k.n<2){piel(k,w,L,piso,H,c,acabado,e);continue}
  k.panel(w,m,c,-L,L,piso,H);if(typeof o==='function')o(w,L)
 }
 if(techo)k.plano(p,y+H-(k.n===2?pretil:0),mTecho,techo)
 return y
}
// Cubierta a dos aguas sobre cualquier planta: la cumbrera pasa por el centro en el rumbo dado y los muros suben hasta ella.
function dosAguas(k,p,y,H,[a,b],pend,{m='cement',c=terracota,acabado=2,techo=teja,mTecho='clay',alero=true}={},cara){
 const l=hypot(a,b),nx=-b/l,nz=a/l,s=p.map(([x,z])=>x*nx+z*nz),lo=min(...s),hi=max(...s),eje=(lo+hi)/2,mitad=(hi-lo)/2;pend=min(pend,3.4/mitad)
 const alto=q=>y+H+pend*(mitad-abs(q[0]*nx+q[1]*nz-eje)),piso=k.suelo(p)-.4
 for(const [i,q] of k.frentes(p).entries()){
  const w={f:q,y},L=q.l/2;if(L<.3)continue
  if(typeof cara==='function'&&k.n===2&&cara(w,L,i)!==false){k.panel(w,m,c,-L,L,piso-y,H)}else piel(k,w,L,piso-y,H,c,acabado)
  // Remate en punta entre el alero y la cubierta.
  const A=k.P(w,-L,0,0),B=k.P(w,L,0,0),sA=A[0]*nx+A[2]*nz-eje,sB=B[0]*nx+B[2]*nz-eje,h=[A,B].map(v=>alto([v[0],v[2]])),pts=[[A[0],y+H,A[2]],[B[0],y+H,B[2]],[B[0],h[1],B[2]]]
  if(sA*sB<-.01){const t=sA/(sA-sB),M=[A[0]+(B[0]-A[0])*t,y+H+pend*mitad,A[2]+(B[2]-A[2])*t];for(const t of [[pts[0],pts[1],M],[pts[1],pts[2],M],[pts[0],M,[A[0],h[0],A[2]]]])k.poli(m,c,t,q.n[0],0,q.n[1])}
  else for(const t of [pts,[pts[0],pts[2],[A[0],h[0],A[2]]]])k.poli(m,c,t,q.n[0],0,q.n[1])
  // Alero de madera, sólo de cerca y en los lados largos.
  if(alero&&k.n===2&&L>2&&abs(q.n[0]*nx+q.n[1]*nz)>.8)k.poli(mTecho,techo,[[A[0],h[0],A[2]],[B[0],h[1],B[2]],[B[0]+q.n[0]*.55,h[1]-.55*pend,B[2]+q.n[1]*.55],[A[0]+q.n[0]*.55,h[0]-.55*pend,A[2]+q.n[1]*.55]],0,1,0)
 }
 for(const v of k.triangulos(p))for(const g of [1,-1]){
  const r=recortar(v.map(i=>p[i]),nx*g,nz*g,eje*g).filter((q,i,t)=>hypot(q[0]-t[(i+1)%t.length][0],q[1]-t[(i+1)%t.length][1])>.05)
  if(r.length>2)k.poli(mTecho,techo,r.map(q=>[q[0],alto(q),q[1]]),0,1,0)
 }
}
// Tapete de piso sobre el terreno, en cuadros; sólo los que caen dentro de la planta.
function piso(k,p,m,c,{paso=4,y=.2}={}){
 const s=k.n===2?paso:paso*4,xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
 if(!k.n)return
 for(let x=min(...xs);x<max(...xs);x+=s)for(let z=min(...zs);z<max(...zs);z+=s){
  let r=recortar(recortar(recortar(recortar(p,1,0,x),-1,0,-x-s),0,1,z),0,-1,-z-s).filter((q,i,t)=>hypot(q[0]-t[(i+1)%t.length][0],q[1]-t[(i+1)%t.length][1])>.05)
  if(r.length<3||abs(areaDe(r))<.3)continue
  const g=q=>[q[0],k.altura(...q)+y,q[1]]
  if(r.length===4)k.poli(m,c,r.map(g),0,1,0);else for(const t of k.triangulos(r))k.poli(m,c,t.map(i=>g(r[i])),0,1,0)
 }
}
// Muro bajo que sigue el terreno: cara de la calle, espalda y tapa.
function murete(k,pts,H,grueso,m,c,{tapa=c,paso=4}={}){
 for(let i=0;i<pts.length-1;i++){
  const f=frente(pts[i],pts[i+1]),N=max(1,round(f.l/(k.n===2?paso:paso*2.5)))
  for(let j=0;j<N;j++){
   const t0=-f.l/2+f.l*j/N,t1=-f.l/2+f.l*(j+1)/N,w={f,y:0},q=[t0,t1].map(t=>[k.P(w,t,0,0),k.P(w,t,0,-grueso)]),h=q.map(([a])=>k.altura(a[0],a[2])+H),y=(v,a)=>[v[0],a,v[2]],b=q.map(([a])=>k.altura(a[0],a[2])-.3)
   for(const l of [0,1])k.poli(m,c,[y(q[0][l],b[0]),y(q[1][l],b[1]),y(q[1][l],h[1]),y(q[0][l],h[0])],f.n[0]*(l?-1:1),0,f.n[1]*(l?-1:1))
   k.poli(m,tapa,[y(q[0][0],h[0]),y(q[1][0],h[1]),y(q[1][1],h[1]),y(q[0][1],h[0])],0,1,0)
  }
 }
}
// Fuera del nivel cercano todo va en el material `urbano`, que la celda ya tiene: ni una malla más de lejos.
const lejos={3:[0,-1,0,-1,0,-1],4:[0,-1,0,-1,0,-1,0,-1]}
const liviano=(b,n)=>({face:(m,p,c,uv)=>m==='urbano'||n&&m==='glass'?b.face(m,p,c,uv):b.face('urbano',p,c,lejos[p.length]),rod:(...a)=>n&&b.rod(...a),box:(...a)=>b.box(...a)})
const preparar=(b,altura,T,n)=>{const k=taller(n===2?b:liviano(b,n),altura,T,n);k.triangulos=p=>T.ShapeUtils.triangulateShape(p.map(v=>new T.Vector2(...v)),[]);return k}

// ------------------------------------------------------------------ Universidad de La Salle
// Capilla: cuatro bóvedas parabólicas de concreto que se cruzan, vitral en cada boca y cruz sobre el crucero.
const cruce=[946.5,3601],H0=9.8 // alto de la basa sobre la calle
function capilla(k){
 const {n}=k,y=k.altura(911,3602)+.1,b=y+H0,H=24.5,N=n===2?14:n?8:4,ala=10,brazo=9
 // Basa: ladrillo entre paños crema hacia la Carrera 4A, ventanas verticales al sur.
 masa(k,salle.basa,y,H0,{c:'#ddd3ba',acabado:2,techo:'#b9745a',mTecho:'cement',pretil:0},{
  0:(w,L)=>{ // Occidente: t crece hacia el sur, visto desde la calle va de izquierda a derecha.
   for(const [a,e] of [[-L+.4,-L+12.2],[L-15,L-1]])k.panel(w,'ladrilloFoto','#a9603f',a,e,1.2,8.6,.05)
   k.caja(w,'cement',concretoGris,-L-.3,L+.3,H0-.9,H0,0,.45)
   const c=-L+18
   letrero(k,w,'UNIVERSIDAD DE',c-2.9,c+1.2,6.95,.42,.12,'#a4a8a6',{grueso:.12})
   letrero(k,w,'LA SALLE',c-2.9,c+3.9,5.2,1.45,.14,'#aeb2b0',{grueso:.17})
  },
  7:(w,L)=>{for(let i=0;i<2;i++)for(let t=-L+3;t<L-2;t+=3.4)k.panel(w,'glass',oscuro,t,t+1.1,1.6+i*3.8,4.1+i*3.8,.04);k.caja(w,'cement',concretoGris,-L,L,H0-.9,H0,0,.45)},
  todas:'piel'})
 if(n===2)for(const [a,q] of [[[926,3623.6],[928,3583.8]],[[963.6,3625.4],[926,3623.6]]]){const w={f:frente(a,q),y:b},L=w.f.l/2;for(const h of [.55,1.05])k.vara(w,'#8d9088',[-L,h,-.3],[L,h,-.3],.03,'solid',3);for(let t=-L;t<=L;t+=1.6)k.vara(w,'#8d9088',[t,0,-.3],[t,1.05,-.3],.03,'solid',3)}
 const h=t=>H*(1-t*t)
 // [rumbo del brazo, media luz, media luz del brazo que cruza, largo]
 for(const [ax,az,A,B,Lg,frenteCalle] of [[-1,0,ala,brazo,15.5,1],[1,0,ala,brazo,20,0],[0,1,brazo,ala,14.2,1],[0,-1,brazo,ala,14.2,1]]){
  const lx=-az,lz=ax,Q=(s,t,e=0)=>[cruce[0]+ax*s+lx*t*A,b+h(t)-e,cruce[1]+az*s+lz*t*A]
  for(let i=0;i<N;i++){
   const t=-1+2*i/N,u=-1+2*(i+1)/N,m=(t+u)/2
   k.poli('cement','#77777a',[Q(B*abs(t),t),Q(B*abs(u),u),Q(Lg,u),Q(Lg,t)],lx*m*2.4,.6,lz*m*2.4)
   // Aro de la boca y su intradós.
   const g=1-(.9)/A,R=(s,v)=>{const [x,,z]=Q(s,v*g);return [x,b+max(0,h(v)*(1-.9/H)-.0),z]}
   k.poli('cement','#a19f98',[Q(Lg,t),Q(Lg,u),R(Lg,u),R(Lg,t)],ax,0,az)
   if(n===2)k.poli('cement','#6d6d6e',[R(Lg,t),R(Lg,u),R(Lg-1,u),R(Lg-1,t)],-lx*m,-.4,-lz*m)
   // Vitral azul al fondo de la boca.
   const a=R(Lg-1,t),c=R(Lg-1,u);k.poli('glass','#2f4a78',[[a[0],b,a[2]],[c[0],b,c[2]],c,a],ax,0,az)
  }
  if(!n)continue
  // Cuadrícula del vitral: montantes y travesaños claros.
  const f=frente([cruce[0]+ax*(Lg-1)-(-az)*A,cruce[1]+az*(Lg-1)-ax*A],[cruce[0]+ax*(Lg-1)+(-az)*A,cruce[1]+az*(Lg-1)+ax*A]),w={f:f.n[0]*ax+f.n[1]*az>0?f:{...f,n:[-f.n[0],-f.n[1]],d:[-f.d[0],-f.d[1]]},y:b},G=A-.9
  if(n===2&&frenteCalle)for(let j=-6;j<=6;j++){const t=j/7;k.panel(w,'solid','#9fb0bb',t*G-.05,t*G+.05,0,(H-.9)*(1-t*t),.04)}
  for(let v=n===2&&frenteCalle?1.7:3.4;v<H-2;v+=n===2&&frenteCalle?1.7:5){const t=G*Math.sqrt(1-v/(H-.9));k.panel(w,'solid','#9fb0bb',-t,t,v-.05,v+.05,.05)}
  // Arco menor que sale del vitral, con el vidrio de colores.
  const g=5.4,h1=14.5,M=n===2?10:6,S=(t,s,e=1)=>{const p=k.P(w,t*g*e,h1*e*(1-t*t),s);return p}
  for(let i=0;i<M;i++){
   const t=-1+2*i/M,u=-1+2*(i+1)/M,m=(t+u)/2,d=w.f.d
   k.poli('cement','#77777a',[S(t,0),S(u,0),S(u,1.7),S(t,1.7)],d[0]*m*2,.6,d[1]*m*2)
   k.poli('cement','#a19f98',[S(t,1.7),S(u,1.7),S(u,1.7,.88),S(t,1.7,.88)],w.f.n[0],0,w.f.n[1])
   const a=S(t,.75,.88),c=S(u,.75,.88);k.poli('glass',i%2?'#5b5a86':'#37507f',[[a[0],b,a[2]],[c[0],b,c[2]],c,a],w.f.n[0],0,w.f.n[1])
  }
  if(n===2&&frenteCalle){k.panel(w,'cement',concreto,-g*.85,g*.85,0,3,.8);k.panel(w,'solid','#d79a3a',-1.6,1.6,3.05,4.6,.79);k.panel(w,'solid','#a83f35',-1,1,3.05,4,.8)}
 }
 // Remate del crucero: dos arcos cruzados y la cruz.
 if(n)for(const [dx,dz] of [[1,0],[0,1]]){let a=null;for(let i=0;i<=8;i++){const t=PI*i/8,p=[cruce[0]+dx*cos(t)*4.2,b+H-1.4+sin(t)*6,cruce[1]+dz*cos(t)*4.2];if(a)k.b.rod('solid','#4a4a4c',[a[0],a[1]-k.altura(a[0],a[2]),a[2]],[p[0],p[1]-k.altura(p[0],p[2]),p[2]],.16,.16,4);a=p}}
 {const w={f:frente([cruce[0],cruce[1]-1],[cruce[0],cruce[1]+1]),y:b+H+4.4};k.vara(w,'#3f3f41',[0,0,0],[0,3.4,0],.11);k.vara(w,'#3f3f41',[-.95,2.3,0],[.95,2.3,0],.1)}
}
// Portería de la Carrera 5: cubierta de concreto en ondas, vidrio oscuro y gradas de ladrillo.
export const puertaSalle=frente([919.9,3592.6],[920.6,3578.1]).n[0]<0?frente([919.9,3592.6],[920.6,3578.1]):frente([920.6,3578.1],[919.9,3592.6])
function porteriaSalle(k){
 const {n}=k,w={f:puertaSalle,y:k.altura(920.5,3585)+.35},L=w.f.l/2,F=-7.2,h=4.3
 for(const t of [-L,-.25,L-.5])for(const s of n===2?[-.5,F]:[-.5])k.caja(w,'concretoFoto',concreto,t,t+.5,-1.5,h,s,s+.5,{techo:false,fondo:false})
 k.caja(w,'concretoFoto',concreto,-L,L,h-.95,h-.1,-.5,.08)
 if(n){
  for(const [a,e] of [[-L+.5,-.25],[.25,L-.5]]){
   k.panel(w,'glass',oscuro,a,e,2.45,h-.95,-.4);const c=(a+e)/2
   for(const [q,r] of [[a,c-1.1],[c+1.1,e]])k.panel(w,'glass',oscuro,q,r,.05,2.45,-.4)
   if(n===2)for(let t=a;t<=e+.01;t+=(e-a)/6)k.panel(w,'solid','#3c4144',t-.03,t+.03,abs(t-c)<1?2.45:.05,h-.95,-.37)
  }
  if(n===2)letrero(k,w,'CRA. 5 Nº 59A-44',0,null,h-.75,.42,.12,'#3b3f42',{grueso:.1,sep:.18})
  for(const l of [-1,1]){k.lado(w,'glass',oscuro,l*(L-.1),.05,h-.95,F,-.5,l)}
 }
 // Ondas: cuatro crestas a lo ancho.
 const N=n===2?24:n?8:4,ola=i=>h+.12+.5*abs(sin(PI*4*i/N)),a=-L-1.3,A=2*L+2.6
 for(let i=0;i<N;i++){
  const t=a+A*i/N,u=a+A*(i+1)/N,p=ola(i),q=ola(i+1)
  for(const [g,l] of n===2?[[.22,1],[0,-1]]:[[.22,1]])k.poli('concretoFoto','#a9a69d',[k.P(w,t,p+g,F-.6),k.P(w,u,q+g,F-.6),k.P(w,u,q+g,1.7),k.P(w,t,p+g,1.7)],0,l,0)
  k.cara(w,'cement','#8d8b84',[[t,p],[u,q],[u,q+.22],[t,p+.22]],1.7)
 }
 // Piso y gradas de ladrillo que bajan a la calle.
 k.tapa(w,'pavers','#a86a52',-L-.6,L+.6,.02,F,.9)
 if(n===2)for(let i=0;i<9;i++){const s=.9+i*.62,y1=.02-i*.17,p=k.P(w,0,0,s+.6);if(w.y+y1<k.altura(p[0],p[2])+.03&&i>4)break;k.panel(w,'ladrilloFoto','#8f4a36',-L-.6,L+.6,y1-.17,y1,s);k.tapa(w,'pavers','#a86a52',-L-.6,L+.6,y1-.17,s,s+.62)}
}
function campusSalle(k){
 // Edificio de aulas de la Carrera 5: seis pisos; al sur, vanos entre columnas de concreto y la torre de ladrillo.
 const y=k.altura(935,3576)+.1,H=22.5
 masa(k,salle.aulas,y,H,{c:ladrillo,techo:'#4c4f52',e:3.6},{
  1:(w,L)=>{
   const x=q=>w.f.d[0]>0?q:-q,a=w.f.d[0]>0?-L+4:-L+7.4,e=w.f.d[0]>0?L-7.4:L-4,M=3
   for(let i=0;i<6;i++){k.panel(w,'glass',vidrio,a,e,1.2+i*3.6,3.3+i*3.6,.04);for(let j=1;j<M*4;j++)k.panel(w,'solid',aluminio,a+(e-a)*j/M/4-.03,a+(e-a)*j/M/4+.03,1.2+i*3.6,3.3+i*3.6,.06)}
   for(let j=0;j<=M;j++){const t=a+(e-a)*j/M;k.caja(w,'concretoFoto','#a6a49d',t-.35,t+.35,-1,H,0,.5,{techo:false,fondo:false})}
   for(let i=0;i<5;i++)k.panel(w,'glass',oscuro,x(L-4.6)-.5,x(L-4.6)+.5,2+i*3.6,3+i*3.6,.03)
  },
  2:(w,L)=>{for(let i=0;i<7;i++)k.panel(w,'cement','#d9b98c',-L,L,2.2+i*3,2.75+i*3,.03);for(let i=1;i<6;i++)k.panel(w,'glass',vidrio,-L+4,L-9,.9+i*3.6,2.6+i*3.6,.05)}})
 if(k.n){const p=caja4(941,948,3566.5,3573.6);masa(k,p,y,H+2.6,{base:H-.4,techo:null},{todas:'ciega'});const c=[944.5,3570];for(const q of k.frentes(p)){const w={f:q,y},L=q.l/2+.5;k.poli('cement','#55585b',[k.P(w,-L,H+2.5,.5),k.P(w,L,H+2.5,.5),[c[0],y+H+4.3,c[1]]],q.n[0],1,q.n[1])}}
 // Casona de teja, coliseo de cubierta blanca, auditorio de cubierta verde y talleres con lucernarios.
 dosAguas(k,salle.casona,k.cima(salle.casona)+.1,6.6,[0,1],.42,{m:'ladrilloFoto',c:ladrillo,acabado:0,techo:'#a4533c'})
 {const p=salle.deportes,yc=k.cima(p)+.1,Hc=9.2,N=k.n===2?8:2;masa(k,p,yc,Hc,{techo:null,c:'#b2674b'},{todas:'piel'})
  const m=(a,q,t)=>[a[0]+(q[0]-a[0])*t,a[1]+(q[1]-a[1])*t],arco=t=>yc+Hc+2.6*(1-(2*t-1)**2)
  for(let i=0;i<N;i++){const t=i/N,u=(i+1)/N,A=m(p[1],p[2],t),B=m(p[1],p[2],u),C=m(p[0],p[3],u),D=m(p[0],p[3],t);k.poli('cement',i%2?'#d5d8d8':'#e6e8e6',[[A[0],arco(t),A[1]],[B[0],arco(u),B[1]],[C[0],arco(u),C[1]],[D[0],arco(t),D[1]]],0,1,0)
   for(const [a,q,s] of [[A,B,1],[D,C,-1]])k.poli('ladrilloFoto','#b2674b',[[a[0],yc+Hc,a[1]],[q[0],yc+Hc,q[1]],[q[0],arco(u),q[1]],[a[0],arco(t),a[1]]],s,0,0)}}
 {const p=salle.auditorio,ya=k.cima(p)+.1;masa(k,p,ya,10.5,{techo:'#7fa08e'},{});if(k.n===2)for(const [x,z,a,o,h,t] of [[974,3498,9,6,2,'#4d8a83'],[988,3503,10,9,3,'#8aa679'],[976,3507,8,5,1.6,'#3f7f7b']]){const q=caja4(x-a/2,x+a/2,z-o/2,z+o/2);k.plano(q,ya+10.3+h,'glass',t);for(const f of k.frentes(q))k.panel({f,y:ya},'glass','#6b8f8a',-f.l/2,f.l/2,10.2,10.3+h)}}
 {const p=salle.talleres,yt=k.cima(p)+.1;masa(k,p,yt,9.6,{techo:'#b36b52'},{});if(k.n===2)for(let i=0;i<4;i++){const x=1012+i*7;k.plano(caja4(x,x+4.6,3494,3503),yt+9.75,'cement','#8b8f91')}}
 // Torre de aulas junto a la cancha: cintas corridas de aluminio, cubierta verde.
 masa(k,salle.torre,k.cima(salle.torre)+.1,24.5,{c:'#a9694f',techo:'#4d7a5c',e:3.5},{})
}
function naveSalle(k){
 // Edificio en cuña del sur: terrazas de ladrillo y cubierta metálica curva.
 const p=salle.nave,y=k.cima(salle.nave)-3,H=15
 masa(k,p,y,H,{techo:'#a8654d',e:3.3},{})
 masa(k,salle.cubiertaNave,y,H+5.5,{base:H-.3,c:'#8fa3ad',acabado:2,techo:'#7d97a3'},{todas:'piel'})
 // Escalonado de ladrillo que se ve desde la entrada de la Carrera 4A.
 if(k.n)for(let i=0;i<3;i++){const q=[[978.6-i*.1,3626-i*1.2],[989-i*2,3626.4-i*1.2],[989-i*2,3633.2],[978.4,3632.8]];masa(k,q,y,H+3-i*4.4,{base:H-5-i*4.4,techo:'#b9785c'},{todas:'ciega'})}
}
function jardinSalle(k){
 piso(k,salle.plaza,'pavers','#b98268')
 piso(k,[[927,3625],[977,3628],[977,3637],[926.5,3635.4]],'pavers','#a9745c')
 if(k.n){
  // Carpa blanca de las graderías de la cancha.
  const p=salle.carpa,c=[977.5,3551],y=k.cima(p)+3.2
  p.forEach((q,i)=>{const r=p[(i+1)%p.length];for(const l of k.n===2?[1,-1]:[1])k.poli('cement','#eeeeea',[[q[0],y+(i%2?1.2:0),q[1]],[r[0],y+((i+1)%p.length%2?1.2:0),r[1]],[c[0],y+4.4,c[1]]],0,l,0)})
  if(k.n===2)for(const [i,q] of p.entries())k.b.rod('solid','#d8d9d6',[q[0],0,q[1]],[q[0],y+(i%2?1.2:0)-k.altura(...q),q[1]],.1,.08,5)
  // Entrada del sur: tramos de gradas y materas de ladrillo entre la basa y el lindero.
  for(let x=929;x<977;x+=k.n===2?6:12){
   const w={f:frente([x,3627],[x,3636.4]),y:0},L=4.6,g=[.0,.0]
   if(k.n===2)for(let i=0;i<3;i++){const a=k.altura(x+i*.5,3631);const v={f:frente([x+i*.5,3627],[x+i*.5,3636.4]),y:a};if(v.f.n[0]>0)v.f=frente([x+i*.5,3636.4],[x+i*.5,3627]);k.caja(v,'ladrilloFoto','#a85a43',-L+(i%2),L-.4,-.2,.17+i*.05,-.5,0)}
  }
  murete(k,[[929,3636.2],[945,3637],[960,3637.6]],1.1,.4,'ladrilloFoto','#a85a43')
  murete(k,[[958,3627.4],[934,3626.2]],.8,1.3,'ladrilloFoto','#a85a43',{tapa:'#5c7a45'})
 }
}

// ------------------------------------------------------------------ Politécnico Grancolombiano
const calle57=new Set([2220594698,2220594699,2220594702])
function politecnico(k,id){
 const d=poli[id];if(!d.length)return
 const [p,H,rumbo,tipo]=d,y=k.cima(p)-(H>5?1.6:0),o={m:'cement',c:id%3?terracota:'#c4824f'}
 if(tipo==='gimnasio'){
  masa(k,p,y,H,{...o,acabado:2,techo:'#b06a4c'},{});if(k.n)for(const [q,c,h] of [[[[1737.8,4035],[1748.4,4038],[1744.4,4055.6],[1739.4,4050]],'#6f8d74',2.2],[[[1748.6,4038],[1759.6,4041],[1756.4,4055],[1746,4052.4]],'#aebcc4',2.8]])masa(k,q,y,H+h,{...o,base:H-.4,acabado:2,techo:c},{todas:'ciega'});return}
 if(tipo==='azul'||tipo==='terraza'){masa(k,p,y,H,{...o,acabado:2,techo:tipo==='azul'?'#33539b':'#b9785a'},{});return}
 if(tipo==='losa'){masa(k,p,y,H,{...o,acabado:2,techo:'#b3745a',mTecho:'cement'},{});return}
 // Hacia la Calle 57: ventanas cafés, basa y vidriera del hall.
 dosAguas(k,p,y,H,rumbo,.36,o,calle57.has(id)?(w,L)=>{
  if(w.f.n[1]>-.3||L<2)return false
  for(let i=0;i<floor(H/3.2);i++)for(let t=-L+1;t<L-1.6;t+=3.1){k.panel(w,'glass','#3c3a36',t,min(L-.4,t+1.9),1.1+i*3.2,2.5+i*3.2,.04);k.caja(w,'solid','#6b4a33',t-.08,min(L-.32,t+1.98),2.5+i*3.2,2.64+i*3.2,0,.12)}
 }:null)
}
function entradaPoli(k){
 // Muro de piedra de la Calle 57, la cubierta curva del paradero y la escalinata.
 const piedra='#b7a88b';murete(k,[[1838,4018.6],[1829,4018.4],[1812,4016],[1797,4012.8],[1786,4009.4]],1.35,.45,'cement',piedra,{tapa:'#8f8570'})
 if(!k.n)return
 const N=k.n===2?10:5,pt=i=>{const t=i/N;return [1828+17*t,4016.4-3*t*t]}
 for(let i=0;i<N;i++){
  const f0=pt(i),f1=pt(i+1),g=frente(f1,f0),f=g.n[1]<0?g:frente(f0,f1),w={f,y:k.altura(...f0)+2.75},L=f.l/2+.04
  for(const l of [1,-1])k.poli('cement','#a9b0ae',[k.P(w,-L,0,1.1),k.P(w,L,0,1.1),k.P(w,L,.5,-.3),k.P(w,-L,.5,-.3)],0,l,0)
  if(i%3===1&&k.n===2)k.vara({f,y:k.altura(...f0)},'#4f5456',[0,0,-.2],[0,3.2,-.2],.07)
 }
 // Baranda amarilla y gris del andén.
 if(k.n===2)for(const q of [[1800,4011.9],[1806,4013.1],[1812,4014],[1818,4014.8]]){const h=1;k.b.rod('solid','#d9b02f',[q[0],.1,q[1]],[q[0],h,q[1]],.05,.05,4)}
 const s={f:frente([1846,4017.5],[1840,4020]),y:0};if(s.f.n[1]>0)s.f=frente([1840,4020],[1846,4017.5])
 if(k.n===2)for(let i=0;i<9;i++){const q=k.P({f:s.f,y:0},0,0,-i*.8),y=k.altura(q[0],q[2]);k.caja({f:s.f,y},'pavers','#a8674f',-3,3,-.2,.16,-i*.8-.8,-i*.8)}
}

// ------------------------------------------------------------------ Universidad Sergio Arboleda
const obra='#b5765a' // ladrillo tolete de los tres edificios
// Vanos anchos de aluminio negro entre muros de ladrillo: [t0,t1] por piso.
function vanos(k,w,lista,y0,h,pisos,alto,c='#39444a'){
 for(let i=0;i<pisos;i++)for(const [a,e] of lista){
  k.panel(w,'glass',c,a,e,y0+i*h,y0+i*h+alto,.03);k.panel(w,'solid','#24292c',a,e,y0+i*h+alto*.68,y0+i*h+alto*.68+.06,.05)
  for(let t=a+1.1;t<e-.5;t+=1.1)k.panel(w,'solid','#24292c',t-.03,t+.03,y0+i*h,y0+i*h+alto,.05)
 }
}
// Hastial en punta sobre una fachada, con su ventana.
function hastial(k,w,t0,t1,H,alto,c,fondo=-5){
 const m=(t0+t1)/2,mat=k.n===2?'ladrilloFoto':'cement'
 k.cara(w,mat,c,[[t0,H],[t1,H],[m,H+alto]],.02)
 for(const [a,l] of [[t0,-1],[t1,1]])k.poli('clay','#8f5240',[k.P(w,a,H,.02),k.P(w,m,H+alto,.02),k.P(w,m,H+alto,fondo),k.P(w,a,H,fondo)],w.f.d[0]*l,1,w.f.d[1]*l)
}
function sergio(k,sector){
 const sur=q=>q.n[1]>.8,{n}=k
 if(sector==='0_8'){
  // El predio 220864472 tiene modelo de foto hacia la Carrera 15, sin la torre de diez pisos que se ve desde la Calle 74:
  // la torre se levanta aquí, un poco por fuera de ese volumen.
  const y=k.cima(arboleda.alta)+.1,H=34
  masa(k,arboleda.alta,y,H,{c:obra,techo:'#c08a6e',e:3.35},q=>sur(q)||q.n[0]>.8&&q.l>20?(w,L)=>{
   if(sur(q)){vanos(k,w,[[-L+.5,-L+3.6],[L-3.8,L-.6]],1.6,3.35,9,1.7);for(let i=0;i<9;i++)k.panel(w,'glass','#39444a',-.9,.6,1.9+i*3.35,3+i*3.35,.03)}
   else{vanos(k,w,[[-L+2,-L+4.6],[-L+7,-L+9]],1.6,3.35,9,1.6);
    // Celosía de ladrillo de la escalera: una columna de huecos por piso.
    for(let i=0;i<18;i++)for(const t of [-L+12,-L+13.4])k.panel(w,'solid','#3a2620',t,t+.9,1.5+i*1.75,2.7+i*1.75,.02)
   }
  }:'piel')
  if(n)for(const q of k.frentes(arboleda.alta)){const w={f:q,y},L=q.l/2;if(sur(q)){hastial(k,w,-L,-L+5,H,3.2,obra);if(n===2)k.panel(w,'glass','#39444a',-L+1.6,-L+3.4,H-.3,H+1.4,.05)}else if(q.n[0]>.8&&q.l>20)for(const t of [-L+1.5,-L+11.5])hastial(k,w,t,t+4.6,H,3,obra)}
  masa(k,arboleda.patio,k.cima(arboleda.patio)+.1,14,{c:obra,techo:'#b98468'},q=>sur(q)?(w,L)=>vanos(k,w,[[-L+1,L-1]],1.5,3.4,4,1.7):'piel')
  masa(k,arboleda.terraza,k.cima(arboleda.terraza)+.1,7.4,{c:obra,techo:'#6f8a5a'},q=>sur(q)?(w,L)=>vanos(k,w,[[-L+1,-1],[1,L-1]],1.3,3.4,2,1.5):'piel')
  return
 }
 const ym=k.cima(arboleda.media)+.1,Hm=21.6
 masa(k,arboleda.media,ym,Hm,{c:obra,techo:'#a88470',e:3.5},q=>sur(q)?(w,L)=>{
  vanos(k,w,[[-L+.7,-.6],[.7,L-.6]],1.2,3.6,5,1.9);k.caja(w,'cement','#c9b59b',-L-.1,L+.1,18.9,19.15,0,.18)
  vanos(k,w,[[-L+.8,-L+2.6],[L-2.6,L-.8]],19.6,3,1,1)
 }:'piel')
 if(n)for(const q of k.frentes(arboleda.media))if(sur(q))hastial(k,{f:q,y:ym},-2.6,2.6,Hm,2.9,obra)
 masa(k,arboleda.baja,k.cima(arboleda.baja)+.1,12.6,{c:'#ad6048',techo:'#a5a39c',e:4},q=>sur(q)&&q.l>4?(w,L)=>{
  vanos(k,w,[[-L+.8,L-.5]],5.2,4,2,2);for(let t=-L+1;t<L-1;t+=2)k.panel(w,'glass','#2c3336',t,t+1,3.2,3.8,.03)
 }:'piel')
}
const losaA='#cfc6b6'

// ------------------------------------------------------------------ Universidad Santo Tomás
// Edificio Doctor Angélico, Calle 72 con Carrera 9.
function angelico(k){
 const {n}=k,p=tomas.torre,y=k.cima(p)+.1,H=45,claro='#d9d5c8',cafe='#9b7058',f=k.frentes(p)
 const oc=f.findIndex(q=>q.n[0]<-.8),nor=f.findIndex(q=>q.n[1]<-.8)
 masa(k,p,y,H,{c:cafe,techo:'#a9a79f',e:3.9,m:'ladrilloFoto'},(q,i)=>i===oc?'fuera':i===nor?(w,L)=>{
  // Calle 73: escalera de vidrio, ladrillo ciego y columna de quiebrasoles.
  k.caja(w,'glass','#56808a',-L+1,-L+6.4,0,H-3,0,1.1);for(let v=3.9;v<H-3;v+=3.9)k.panel(w,'solid','#c9d2d2',-L+1,-L+6.4,v,v+.14,1.14)
  for(let v=18;v<H-2;v+=1.95)k.caja(w,'cement','#c7c3b6',L-9.5,L-4.4,v,v+.35,0,.5,{lados:false});k.panel(w,'glass',oscuro,L-9.5,L-4.4,17,H-1.6,.03)
 }:'piel')
 const w={f:f[oc],y},L=w.f.l/2,lado=-1 // t crece hacia el sur vista desde la calle, según el sentido del frente
 const N=w.f.d[1]>0?1:-1,T=(a,e)=>N>0?[-L+a,-L+e]:[L-e,L-a] // metros desde la esquina de la Calle 73
 const pan=(m,c,a,e,v,u,s)=>k.panel(w,m,c,...T(a,e),v,u,s),caja=(m,c,a,e,v,u,s0,s1,o)=>k.caja(w,m,c,...T(a,e),v,u,s0,s1,o)
 // Primer piso de vidrio tras las columnas de ladrillo.
 pan('glass','#33393b',0,2*L,-.6,4.6,-.02)
 if(n)for(let a=5.5;a<2*L-1;a+=n===2?6.4:12.8)caja('ladrilloFoto','#8f6049',a,a+1.5,-.6,4.6,-.02,.7,{techo:false,fondo:false})
 // Zócalo de cuatro pisos: caja crema de la esquina y vidrio violeta entre marcos claros.
 pan('glass','#7d7f97',14.5,2*L,4.6,17,.02)
 caja('cement',claro,0,14.5,4.6,16.8,-1,1.6)
 if(n){for(let a=20;a<2*L;a+=n===2?6.4:12.8){caja('cement',claro,a,a+.5,4.6,17.6,.02,.9,{fondo:false});if(n===2)k.cara(w,'cement','#c4c1b8',(N>0?[[-L+a,17],[-L+a+6,17],[-L+a,12.6]]:[[L-a,17],[L-a-6,17],[L-a,12.6]]),.3)}caja('cement',claro,14.5,2*L,17,17.7,0,1)}
 if(n===2)for(const v of [8.7,12.8])pan('solid','#c9ccd0',14.5,2*L,v,v+.16,.05)
 // Torre: antepechos claros con dos ventanas angostas por módulo.
 pan(n===2?'cement':'cement','#cfcdc6',0,2*L,17,H,.0)
 if(n===2){for(let i=0;i<7;i++){pan('solid','#a5a49f',9,2*L-1,17.6+i*3.9,17.75+i*3.9,.04);for(let a=10;a<2*L-2;a+=3.2)pan('glass','#3f4a50',a,a+(floor(a/3.2)%3?1:1.7),18.6+i*3.9,21.1+i*3.9,.03)}pan('ladrilloFoto',cafe,0,9,17,H,.03);caja('glass','#6f9a98',9.6,17,18,25,0,1.8)}
 else if(n){for(let i=0;i<7;i++)pan('glass','#4a555b',9,2*L-1,18.6+i*3.9,20.9+i*3.9,.05);pan('cement',cafe,0,9,17,H,.03)}
 else{for(let i=0;i<7;i+=2)pan('glass','#6b757a',9,2*L-1,18.6+i*3.9,22+i*3.9,.05);pan('cement',cafe,0,9,17,H,.03)}
 if(n===2){
  // Sello de la universidad: sol azul de dieciséis rayos, aro blanco y centro rojo con cruz.
  const c=N>0?-L+11.6:L-11.6,v=9.6,arco=(r,M,col,s)=>{for(let i=0;i<M;i++){const a=2*PI*i/M,b=2*PI*(i+1)/M;k.cara(w,'solid',col,[[c,v],[c+cos(a)*r,v+sin(a)*r],[c+cos(b)*r,v+sin(b)*r]],s)}}
  for(let i=0;i<16;i++){const a=2*PI*i/16,g=PI/16;k.cara(w,'solid','#2b3f7d',[[c+cos(a-g)*1.1,v+sin(a-g)*1.1],[c+cos(a+g)*1.1,v+sin(a+g)*1.1],[c+cos(a)*1.62,v+sin(a)*1.62]],1.64)}
  arco(1.14,20,'#2b3f7d',1.65);arco(.86,20,'#e9e6df',1.67);arco(.72,16,'#a8323a',1.69)
  k.panel(w,'solid','#e9e6df',c-.09,c+.09,v-.66,v+.66,1.71);k.panel(w,'solid','#e9e6df',c-.66,c+.66,v-.09,v+.09,1.71)
 }
}
// Claustro de la Carrera 9: ladrillo de tres pisos, ventanas de arco, pabellón con frontón y portada de piedra.
export const portadaTomas=(()=>{const [a,b]=[tomas.claustro[1],tomas.claustro[2]],g=frente(b,a);return g.n[0]>0?g:frente(a,b)})()
function claustroTomas(k){
 const {n}=k,p=tomas.claustro,r=tomas.patio,y=k.cima(p)+.15,H=14.2,c='#a2553f',vid='#4a4a44',f=k.frentes(p)
 const ala=(w,L,a,e)=>{ // vanos de un tramo de fachada
  const N=max(1,round((e-a)/3.5)),g=(e-a)/N
  k.panel(w,'cement','#a59c8c',a,e,-1,.7,.05)
  for(let j=0;j<N;j++){const t=a+(j+.5)*g;vano(k,w,t,1.9,1.5,3.6,.05,.28,vid,'#8b4433');vano(k,w,t,1.9,6.1,7.7,.05,1,vid,'#8b4433');vano(k,w,t,1.35,10.6,11.9,.05,1,vid,'#8b4433')}
  // Cornisa de arquillos entre el segundo y el tercer piso.
  k.caja(w,'ladrilloFoto','#93493a',a,e,9.55,9.8,0,.16,{lados:false});for(let t=a+.3;t<e-.3;t+=.8)k.panel(w,'solid','#6e3327',t,t+.42,9.2,9.55,.06)
  k.caja(w,'ladrilloFoto','#93493a',a,e,H-.35,H,0,.35,{lados:false})
 }
 for(const [i,q] of f.entries()){
  const w={f:q,y},L=q.l/2,este=q.n[0]>.8,sur=q.n[1]>.8
  if(n<2||!este&&!sur){piel(k,w,L,k.suelo(p)-y-.4,H,c,0,4.6);continue}
  k.panel(w,'ladrilloFoto',c,-L,L,-1.4,H)
  if(sur){ala(w,L,-L+1,L-1);continue}
  const m=q.d[1]<0?(q.o[1]-4428.8):(4428.8-q.o[1]);ala(w,L,-L+1,m-5.4);ala(w,L,m+5.4,L-1)
 }
 const q=portadaTomas,m=(q.o[1]-4428.8)/abs(q.d[1])*(q.d[1]<0?1:-1),w={f:q,y},A=m-4.9,E=m+4.9
 // Pabellón central con su frontón.
 k.caja(w,n===2?'ladrilloFoto':'cement',c,A,E,-1.4,16,-4,.45,{techo:false,fondo:false});k.cara(w,'ladrilloFoto',c,[[A,16],[E,16],[m,18.4]],.45)
 for(const [a,l] of [[A-.4,-1],[E+.4,1]])k.poli('clay','#7f4334',[k.P(w,a,15.9,.9),k.P(w,m,18.75,.9),k.P(w,m,18.75,-6),k.P(w,a,15.9,-6)],w.f.d[0]*l,1.6,w.f.d[1]*l)
 if(n===2)for(const t of [m-3,m,m+3]){vano(k,w,t,1.7,7,9.2,.5,.25,vid,'#8b4433');vano(k,w,t,1.7,11.4,12.9,.5,1,vid,'#8b4433')}
 // Portada de piedra: tres arcos, columnas y el nombre en el friso.
 const piedra='#d3c09a'
 k.caja(w,'cement',piedra,A-.15,E+.15,4.95,6.5,.45,1.15);k.caja(w,'cement','#c5b18b',A-.35,E+.35,6.5,6.7,.45,1.35)
 if(n===2){
  k.panel(w,'cement',piedra,A,E,-.6,4.95,.5)
  for(const t of [m-3.05,m,m+3.05]){vano(k,w,t,2.05,.1,3.15,.56,1,'#54301f','#c5b18b');for(const u of [-.5,.5])k.panel(w,'solid','#8c5a34',t+u-.42,t+u+.42,.15,3,.6)}
  for(const t of [A+.35,m-1.55,m+1.55,E-.35])k.caja(w,'cement',piedra,t-.26,t+.26,-.6,3.4,.5,1.05)
  letrero(k,w,'UNIVERSIDAD SANTO TOMAS',m-3.45,m+3.35,5.5,.5,1.19,'#8a6a34',{grueso:.14})
  letrero(k,w,'1580',m-4.75,m-3.85,5.55,.36,1.19,'#8a6a34',{grueso:.13});letrero(k,w,'1965',m+3.8,m+4.7,5.55,.36,1.19,'#8a6a34',{grueso:.13})
  for(let i=0;i<4;i++)k.caja(w,'cement','#a7a49c',A-1-i*.3,E+1+i*.3,-1.4,-.02-i*.16,.5,1.7+i*.42,{fondo:false})
 }
 // Cubierta de teja en las cuatro alas alrededor del patio.
 const g=k.frentes(r)
 p.forEach((a,i)=>{const b=p[(i+1)%4],u=r[i],v=r[(i+1)%4],M=(s,t)=>[(s[0]+t[0])/2,(s[1]+t[1])/2],mu=M(a,u),mv=M(b,v),fo=f[i]
  k.poli('clay','#a4443a',[[a[0],y+H,a[1]],[b[0],y+H,b[1]],[mv[0],y+H+2.2,mv[1]],[mu[0],y+H+2.2,mu[1]]],fo.n[0],1.5,fo.n[1]);k.poli('clay','#a4443a',[[u[0],y+H,u[1]],[v[0],y+H,v[1]],[mv[0],y+H+2.2,mv[1]],[mu[0],y+H+2.2,mu[1]]],-fo.n[0],1.5,-fo.n[1])
 })
 for(const q of g)piel(k,{f:{...q,n:[-q.n[0],-q.n[1]],d:[-q.d[0],-q.d[1]]},y},q.l/2,0,H,'#c08a5e',0,4.6)
 if(n){k.plano(r,y+.1,'pavers','#a99a7c')}
}
function santoTomas(k){
 claustroTomas(k)
 // Edificio de la Calle 51: basa de dos pisos y tres pisos de ventanas angostas entre pilares de ladrillo.
 const p=tomas.calle51,y=k.cima(p)+.1,c='#b0644a'
 masa(k,p,y,18.5,{c,techo:'#c9cac6',e:3.7},q=>q.n[1]>.8&&q.l>20?(w,L)=>{
  const N=round(2*L/2.9),a=2*L/N
  for(let j=0;j<N;j++){const t=-L+(j+.5)*a;for(const v of [.9,4.5]){k.panel(w,'glass','#59646a',t-.95,t+.95,v,v+2,.03);k.caja(w,'cement','#c9bfae',t-1,t+1,v-.14,v,0,.14)}}
  k.caja(w,'cement','#a9927c',-L,L,7.4,7.7,0,.85,{lados:false})
  k.panel(w,'ladrilloFoto',c,-L,L,7.7,18.5,.85);k.tapa(w,'cement','#a9927c',-L,L,18.5,0,.85)
  for(let j=0;j<N*2;j++){const t=-L+(j+.5)*a/2;for(let i=0;i<3;i++)k.panel(w,'glass','#454f55',t-.4,t+.4,8.7+i*3.4,10.7+i*3.4,.88)}
 }:'piel')
 // Biblioteca, al norte del claustro: ladrillo y terrazas de vidrio inclinado hacia la Carrera 9.
 const b=tomas.biblioteca,yb=k.cima(b)+.1
 masa(k,b,yb,23,{c:'#a95a45',techo:'#7a8a6a',e:3.5},q=>q.n[0]>.8?(w,L)=>{for(let i=0;i<4;i++)k.caja(w,'glass','#4c5a60',-L+3,L-3,8+i*3.6,10.4+i*3.6,0,1.4-i*.25);vanos(k,w,[[-L+2,L-2]],1.2,3.4,2,1.8)}:'piel')
}

// ------------------------------------------------------------------ Universidad Católica de Colombia
function catolicaU(k){
 const {n}=k,p=catolica.quince,y=k.cima(p)+.1,H=18
 masa(k,p,y,H,{c:'#ad5f45',techo:'#aeb6ba',e:3.4},q=>q.n[0]>.8&&q.l>40?(w,L)=>{
  // Carrera 15, de sur a norte: entrada, cintas corridas de vidrio y remate con friso oscuro. Un corte separa los dos cuerpos.
  const s=q.d[1]<0,X=(a,e)=>s?[-L+a,-L+e]:[L-e,L-a],cor=2*L*.62
  for(const [a,e] of [[.8,cor-1],[cor+1,2*L-1]]){
   for(let i=0;i<4;i++){const v=4.3+i*3.25;k.panel(w,'glass','#6d7b80',...X(a,e),v,v+1.75,.03);for(let t=a;t<e;t+=1.55)k.panel(w,'solid','#d5d8d4',...X(t,t+.09),v,v+1.75,.05)}
   k.panel(w,'solid','#4a3a33',...X(a,e),16.4,17.2,.03)
  }
  for(let a=11;a<2*L-2;a+=6)k.panel(w,'cement','#b9b2a6',...X(a,a+.25),0,3.4,.04)
  k.caja(w,'cement','#c9c5bb',...X(0,11.4),3.35,3.75,0,1.1);k.panel(w,'solid','#1f2224',...X(1.2,6.4),0,3.2,.04);for(let a=1.4;a<6.3;a+=.4)k.panel(w,'solid','#3a3f42',...X(a,a+.06),0,3.2,.07)
  k.caja(w,'cement','#e1ddd2',...X(0,2*L),H-.45,H,0,.5,{lados:false})
  const t=X(4.6,10.6);letrero(k,w,'UNIVERSIDAD CATÓLICA',t[0],t[1],6.75,.5,.1,'#d9dbd8',{grueso:.13})
 }:'piel')
 masa(k,catolica.norte,k.cima(catolica.norte)+.1,10,{c:'#b9805f'},{})
 // Casa blanca de la esquina: dos pisos, teja y zócalo de piedra.
 dosAguas(k,catolica.casa,k.cima(catolica.casa)+.1,6.4,[.25,1],.6,{m:'cement',c:'#ecebe4',techo:'#a65238'},(w,L)=>{
  if(L<2||w.f.n[0]<-.5)return false
  k.panel(w,'cement','#a69a80',-L,L,-.6,.9,.05);for(let t=-L+1.2;t<L-1.8;t+=3.6)for(const v of [1.5,4.2]){k.panel(w,'glass','#30363a',t,t+1.9,v,v+1.6,.04);for(let u=t+.45;u<t+1.9;u+=.48)k.panel(w,'solid','#1f2426',u,u+.05,v,v+1.6,.07)}
 })
 // Claustro de ladrillo y teja hacia la Diagonal 46A.
 for(const [q,h] of catolica.crujias){const a=hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),e=hypot(q[2][0]-q[1][0],q[2][1]-q[1][1]),d=a>e?[q[1][0]-q[0][0],q[1][1]-q[0][1]]:[q[2][0]-q[1][0],q[2][1]-q[1][1]]
  dosAguas(k,q,k.cima(q)+.1,h,d,.55,{m:'ladrilloFoto',c:'#ad6a4e',acabado:0,techo:'#b2573a'},(w,L)=>{
   if(w.f.n[1]<.8||L<4)return false
   for(let i=0;i<floor(h/3.4);i++)for(let t=-L+1.2;t<L-1.6;t+=3){k.panel(w,'glass','#3d474b',t,t+1.5,1.2+i*3.3,2.9+i*3.3,.04);k.caja(w,'cement','#d8cdb6',t-.12,t+1.62,1.05+i*3.3,1.2+i*3.3,0,.14)}
  })}
}

// ------------------------------------------------------------------ Universidad EAN
// Legacy y Fundadores ya tienen modelo de foto (source/edificios_foto/carrera11); aquí van el vestíbulo y la plazoleta que los unen.
function eanU(k){
 const {n}=k,y=k.cima(ean.vestibulo)+.1
 masa(k,ean.vestibulo,y,7.2,{m:'cement',c:'#b79a80',acabado:2,techo:'#d9dad4'},q=>q.n[0]>.8?(w,L)=>{
  k.panel(w,'glass','#2f3839',-L+.3,L-1.6,.4,4.8,.05);for(let t=-L+.3;t<L-1.6;t+=1.1)k.panel(w,'solid','#c9cdca',t,t+.06,.4,4.8,.07);k.caja(w,'cement','#d9dad4',-L,L,4.8,5.2,0,1.2)
 }:'ciega')
 masa(k,ean.costado,k.cima(ean.costado)+.1,4.6,{m:'cement',c:'#b9a48f',acabado:2,techo:'#7f9468'},{})
 // Gradas blancas, materas y adoquín hacia la Carrera 11.
 piso(k,ean.plaza,'cement','#c4c0b6')
 if(n<2)return
 const g=frente([481.6,1482.4],[479.9,1493]),w={f:g.n[0]>0?g:frente([479.9,1493],[481.6,1482.4]),y:y+.05}
 for(let i=0;i<4;i++)k.caja(w,'cement','#e4e2dc',-5-i*.2,5+i*.2,-.4,.45-i*.14,0,2.4+i*.45,{fondo:false})
 murete(k,[[480.4,1511],[482,1497.4]],1,1.4,'cement','#e8e6e0',{tapa:'#5f7f45'})
 for(const c of [[494,1470],[493,1480],[489,1460]]){const m=caja4(c[0]-2.6,c[0]+2.6,c[1]-1.2,c[1]+1.2);masa(k,m,k.cima(m),.55,{m:'cement',c:'#e8e6e0',techo:'#5f7f45',pretil:0},{todas:'ciega'})}
}

// ------------------------------------------------------------------ Universidad del Rosario, Quinta Mutis
// Edificio de concreto con trama inclinada: entrepisos, columnas en zigzag y listones de cobre por delante del vidrio.
function trama(k,w,L,y0,y1,pisos,liston=true){
 const h=(y1-y0)/pisos,c='#b4b3ad',N=max(2,round(2*L/6.4)),a=2*L/N
 k.panel(w,'glass','#39444b',-L,L,y0,y1,-.0);k.panel(w,'glass','#39444b',-L,L,y0,y1,.03)
 for(let i=0;i<=pisos;i++)k.caja(w,'concretoFoto',c,-L,L,y0+i*h-.35,y0+i*h+.35,.03,.7,{lados:false})
 for(let i=0;i<pisos;i++)for(let j=0;j<=N;j++){
  const q=(j+i)%2?1.1:-1.1,t=-L+j*a,b=max(-L,min(L-.7,t-q-.35)),e=max(-L,min(L-.7,t+q-.35)),v=y0+i*h+.35,u=y0+(i+1)*h-.35
  k.cara(w,'concretoFoto',c,[[b,v],[b+.7,v],[e+.7,u],[e,u]],.66)
  if(liston&&j<N&&(i*3+j)%7!==4)for(let g=1.2;g<a-1;g+=.85){const x=t+g;k.cara(w,'solid',(i+j)%3?'#7a5a45':'#94694c',[[x,v],[x+.13,v],[x+.13+((j%2)-.5)*.5,u],[x+((j%2)-.5)*.5,u]],.42)}
 }
}
function quintaMutis(k,sector){
 const {n}=k
 if(sector==='-4_13'){
  masa(k,rosario.hangar,k.cima(rosario.hangar)+.1,11,{m:'cement',c:'#d9d7cd',acabado:2,techo:'#f0f0ec',e:3.7},{})
  if(n)for(let i=0;i<4;i++){const y=k.cima(rosario.hangar)+11.12,z=3241+i*13;k.poli('cement','#c9ccc9',[[-941+i*3.6,y,z+11],[-893+i*3.6,y,z-2.6],[-892.6+i*3.6,y,z-1.4],[-940.6+i*3.6,y,z+12.2]],0,1,0)}
  // Torre de facetas: sube recta y se recoge en planos quebrados hasta la cubierta.
  const p=rosario.malla,y=k.cima(p)+.1,H=27,T=37,c=[p.reduce((a,q)=>a+q[0],0)/p.length,p.reduce((a,q)=>a+q[1],0)/p.length],r=p.map((q,i)=>{const f=i%2?.5:.74;return [c[0]+(q[0]-c[0])*f,c[1]+(q[1]-c[1])*f]})
  masa(k,p,y,H,{m:'concretoFoto',c:n===2?'#a9a8a2':'#b0b0aa',acabado:2,techo:null,e:4.4},q=>q.n[1]>.5||q.n[0]<-.8?(w,L)=>trama(k,w,L,.6,H,6,q.n[1]>.5):'piel')
  const alto=i=>y+T-(i%2?0:3.6),f=k.frentes(p)
  p.forEach((q,i)=>{const j=(i+1)%p.length,A=[q[0],y+H,q[1]],B=[p[j][0],y+H,p[j][1]],C=[r[j][0],alto(j),r[j][1]],D=[r[i][0],alto(i),r[i][1]]
   k.poli('concretoFoto','#c3c2bb',[A,B,D],f[i].n[0],.5,f[i].n[1]);k.poli(i%2?'glass':'concretoFoto',i%2?'#5c727c':'#aeada6',[B,C,D],f[i].n[0],.5,f[i].n[1])
   if(n===2)for(let g=1;g<6;g++){const m=(a,b,t)=>a.map((v,e)=>v+(b[e]-v)*t),P=m(A,D,g/6),Q=m(B,D,g/6),z=.05;const o=k.altura(P[0],P[2]),o2=k.altura(Q[0],Q[2]);k.b.rod('solid','#dcdbd5',[P[0]+f[i].n[0]*z,P[1]-o,P[2]+f[i].n[1]*z],[Q[0]+f[i].n[0]*z,Q[1]-o2,Q[2]+f[i].n[1]*z],.12,.12,3)}
  })
  for(const t of k.triangulos(r))k.poli('concretoFoto','#d2d1ca',t.map(i=>[r[i][0],alto(i),r[i][1]]),0,1,0)
  // Cuerpo bajo del oriente.
  masa(k,rosario.anexo,k.cima(rosario.anexo)+.1,14,{m:'concretoFoto',c:'#b9b8b1',acabado:2,techo:'#e9e6db',e:4.6},q=>q.n[1]>.8&&q.l>12?(w,L)=>trama(k,w,L,2.6,13.6,2):'piel')
  return
 }
 const lad='#a9654a'
 masa(k,rosario.naves,k.cima(rosario.naves)+.1,8.4,{c:lad,techo:'#8b959b'},{})
 if(n)for(let i=0;i<5;i++){const y=k.cima(rosario.naves)+8.55,a=[-878+i*9.4,3231.5-i*2.9];k.plano([a,[a[0]+4.4,a[1]-1.4],[a[0]+13,a[1]+25.2],[a[0]+8.6,a[1]+26.6]],y,'cement','#b8c2c7')}
 for(const [p,H,t] of [[rosario.larga,10.4,'#b6bec4'],[rosario.corta,10.4,'#c2c9cc'],[rosario.norte,9,'#aeb4b6'],[rosario.sur,8,'#c4c6c4'],[rosario.oriente,6.4,'#a7aba6']])masa(k,p,k.cima(p)+.1,H,{c:lad,techo:t},{})
 // Iglesia de la Carrera 24: muro de ladrillo casi ciego con portada de piedra y campanario calado.
 const ig=rosario.iglesia,y=k.cima(ig)+.15,H=11.2,piedra='#cbbb98'
 dosAguas(k,ig,y,H,[-.95,.3],.12,{m:'ladrilloFoto',c:'#a05c44',acabado:0,techo:'#8d8f8a',mTecho:'cement',alero:false},(w,L)=>{
  if(w.f.n[0]<.8)return false
  const c=.6
  k.panel(w,'cement','#8d8676',-L,L,-.6,.35,.04);k.caja(w,'cement',piedra,c-3.1,c+3.1,-.3,6.1,0,.3,{fondo:false})
  // Arco de piedra, nicho con la Virgen, columnas pareadas y puerta verde.
  const N=14,pt=(r,i)=>{const a=PI*i/N;return [c+cos(a)*r,6.1+sin(a)*r]}
  for(let i=0;i<N;i++){k.cara(w,'cement',piedra,[pt(3.1,i),pt(3.1,i+1),pt(2.45,i+1),pt(2.45,i)],.3);k.cara(w,'cement','#b3a384',[[c,6.1],pt(2.45,i),pt(2.45,i+1)],.12)}
  k.caja(w,'cement',piedra,c-3.2,c+3.2,5.85,6.2,0,.6);k.panel(w,'solid','#2a2c2b',c-.75,c+.75,6.3,8,.16);k.panel(w,'cement','#d8cfb8',c-.3,c+.3,6.3,7.5,.2)
  for(const u of [-2.6,-1.9,1.9,2.6])k.vara(w,piedra,[c+u,.8,.5],[c+u,5.8,.5],.2,'cement',8);for(const u of [-2.25,2.25])k.caja(w,'cement',piedra,c+u-.65,c+u+.65,-.3,.8,.3,.85)
  vano(k,w,c,2.6,.05,3.4,.34,1,'#2f3f36','#b8a888');k.panel(w,'solid','#3a4c41',c-1.2,c+1.2,.05,3.5,.37)
 })
 const cruz=(x,h,z)=>{if(!n)return;const g=k.altura(x,z);k.b.rod('solid','#5a5a55',[x,h-g,z],[x,h+1.7-g,z],.08,.08,4);k.b.rod('solid','#5a5a55',[x-.15,h+1.15-g,z-.5],[x+.15,h+1.15-g,z+.5],.08,.08,4)}
 cruz(-754.6,y+H+1,3234.4)
 const t=rosario.torre,yt=k.cima(t)+.1
 masa(k,t,yt,14.6,{c:'#a05c44',techo:'#8a8378',base:-1,pretil:0},{todas:(w,L)=>{
  if(w.f.n[0]<.8)return
  vano(k,w,0,1.2,8.8,10.8,.05,1,'#7f8c90','#8b4a37');k.panel(w,'cement','#cbbfa4',-2,1.2,1.6,2.8,.06);k.panel(w,'cement','#b5a88b',-.9,.7,3.6,5.2,.06)
 }})
 // Cuerpo de campanas: rejilla de concreto abierta.
 for(const q of k.frentes(t)){const w={f:q,y:yt},L=q.l/2;if(n<2){k.panel(w,'cement','#8e8a80',-L,L,14.6,19);continue}
  for(let j=0;j<=4;j++)k.caja(w,'cement','#99958a',-L+(2*L-.24)*j/4,-L+(2*L-.24)*j/4+.24,14.6,19,-.3,0,{techo:false,fondo:false});for(const v of [15.6,17,18.8])k.caja(w,'cement','#99958a',-L,L,v,v+.22,-.3,0,{lados:false})}
 k.plano(t,yt+19.02,'cement','#8a867c');cruz(-752.2,yt+19,3251.3)
 // Paso cubierto entre la torre y la iglesia.
 if(n){const w={f:frente([-750.6,3246.6],[-751.6,3243.4]),y:yt};if(w.f.n[0]<0)w.f=frente([-751.6,3243.4],[-750.6,3246.6]);k.caja(w,'ladrilloFoto','#8d4d39',-1.7,1.7,3.3,4,-2,0,{fondo:true})}
}

// ------------------------------------------------------------------ Universidad Antonio Nariño, Circunvalar
function antonioNarino(k){
 const {n}=k
 for(const [id,[p,H,c,techo]] of Object.entries(narino)){
  const y=k.cima(p)-(H>7?1:0)
  if(id==='2098251175'){ // Capilla de ladrillo y teja con su torre.
   dosAguas(k,p,y,H,[.5,.87],.62,{m:'ladrilloFoto',c:'#a3553f',acabado:0,techo:'#b0473a'})
   const t=caja4(1660.4,1664.8,4527.2,4531.6),yt=k.cima(t),bl='#e6e1d6'
   masa(k,t,yt,13,{c:'#a3553f',techo:null},{todas:(w,L)=>{for(const v of [4,8.2,12.6])k.panel(w,'cement',bl,-L,L,v,v+.3,.05);for(const u of [-L,L-.3])k.panel(w,'cement',bl,u,u+.3,0,13,.04);for(const v of [5,9.2]){vano(k,w,0,1.3,v,v+1.4,.05,1,'#2f3436',bl)}}})
   for(const q of k.frentes(t)){const w={f:q,y:yt},L=q.l/2+.4;k.poli('clay','#a8483b',[k.P(w,-L,13,.4),k.P(w,L,13,.4),[1662.6,yt+16.4,4529.4]],q.n[0],1,q.n[1])}
   if(n){const g=k.altura(1662.6,4529.4);k.b.rod('solid','#d9d9d4',[1662.6,yt+16.2-g,4529.4],[1662.6,yt+18.4-g,4529.4],.07,.07,4);k.b.rod('solid','#d9d9d4',[1661.9,yt+17.6-g,4529.4],[1663.3,yt+17.6-g,4529.4],.07,.07,4)}
   continue
  }
  const amarillo=id==='313357396'
  masa(k,p,y,H,{m:amarillo||c[1]>'c'?'cement':'ladrilloFoto',c,acabado:amarillo||c[1]>'c'?2:0,techo,e:3.4},amarillo?q=>q.n[1]>.4||q.n[0]>.8?(w,L)=>{
   const N=max(1,round(2*L/4.6)),a=2*L/N;for(let j=0;j<N;j++){const t=-L+j*a;k.panel(w,'glass','#59666a',t+.45,t+a-.45,4.4,6.6,.04);for(let i=1;i<4;i++)k.panel(w,'solid','#d9dbd6',t+.45+(a-.9)*i/4-.03,t+.45+(a-.9)*i/4+.03,4.4,6.6,.06)}
   k.panel(w,'cement','#d5d3c8',-L,L,H-.35,H,.06)
  }:'piel':{})
 }
}

// ------------------------------------------------------------------ Universidad Manuela Beltrán
function manuelaBeltran(k){
 const p=beltran.arcos,y=k.cima(p)-4.6,H=19.5,c='#b0604a'
 // Edificio de la Circunvalar: fajas de ladrillo y, arriba, galería de arcos de color crema.
 masa(k,p,y,H,{c,techo:'#c3c6c4',e:3.7},q=>q.n[0]<-.8?(w,L)=>{
  for(const v of [2.2,5.9])k.panel(w,'glass','#343d42',-L+.6,L-.6,v+1.4,v+3,.03)
  const N=max(1,round(2*L/5.4)),a=2*L/N,cr='#d9c9a5'
  k.panel(w,'glass','#343d42',-L,L,10,17.4,.02)
  for(let j=0;j<N;j++){
   const m=-L+(j+.5)*a,r=a/2-.45,M=8,pt=i=>[m+cos(PI*i/M)*r,14.8+sin(PI*i/M)*r*.95]
   for(let i=0;i<M;i++){const A=pt(i),B=pt(i+1);k.cara(w,'ladrilloFoto',c,[[A[0],18.2],[B[0],18.2],B,A],.4);k.cara(w,'cement',cr,[A,B,[B[0]*.93+m*.07,B[1]-.28],[A[0]*.93+m*.07,A[1]-.28]],.42)}
   for(const l of [-1,1])k.panel(w,'ladrilloFoto',c,l<0?m-a/2:m+r,l<0?m-r:m+a/2,14.8,18.2,.4)
   k.caja(w,'cement',cr,m-a/2-.45,m-a/2+.45,9.6,14.8,0,.55,{techo:false});k.panel(w,'ladrilloFoto',c,m-r,m+r,12.6,13.6,.12)
  }
  k.caja(w,'cement','#cfccc2',-L,L,18.2,18.8,0,.8,{lados:false})
 }:'piel')
 const f=(q,H2,o={},baja=1.5)=>masa(k,q,k.cima(q)-baja,H2,{c:'#b36a50',techo:'#c9cbc8',e:3.5,...o},{})
 f(beltran.aulas,18,{},3);f(beltran.blanco,12,{m:'cement',c:'#d8d2c4',acabado:2,techo:'#f1f1ee'});f(beltran.coliseo,10,{m:'cement',c:'#c5c2b8',acabado:2,techo:'#b9c2c6'})
}

// ------------------------------------------------------------------ Konrad Lorenz
function konradU(k){
 const {n}=k,b=konrad.basa,y=k.cima(b)+.1,claro='#dcd8cc',H=31
 masa(k,b,y,4.6,{m:'cement',c:'#cfcbbf',acabado:2,techo:'#8fa07a',e:4.4},q=>q.n[1]<-.8||q.n[0]>.6?(w,L)=>{
  k.panel(w,'glass','#4b5a5f',-L+1,L-1,.9,3.5,.03);for(let t=-L+1;t<=L-.9;t+=2.4)k.panel(w,'solid','#cdd3d2',t-.05,t+.05,.9,3.5,.05);k.caja(w,'cement',claro,-L,L,3.9,4.6,0,.5,{lados:false})
 }:'piel')
 masa(k,konrad.torre,y,H,{m:'cement',c:claro,acabado:2,techo:'#eceae4',base:n===2?-1:4.4,e:3.7},q=>{
  if(q.n[0]<-.8)return (w,L)=>{ // Occidente: columna de miradores entre muros claros y el garaje debajo.
   k.panel(w,'cement','#c6c2b6',-L,L,4.6,4.7,.05);for(const u of [-L+4.6,-L+4.68])k.panel(w,'solid','#b3afa4',u,u+.05,4.6,H,.02)
   for(let i=0;i<7;i++){const v=5.2+i*3.7;k.caja(w,'cement',claro,-L+5.4,L-.6,v,v+1,0,.8);k.caja(w,'glass','#5d747c',-L+5.6,L-.8,v+1,v+3.1,0,.7,{fondo:false});for(let t=-L+7;t<L-1;t+=1.7)k.panel(w,'solid','#cdd3d2',t,t+.07,v+1,v+3.1,.72)}
   k.panel(w,'solid','#202426',-L+6,L-1.4,0,4,.03);k.panel(w,'solid','#e9e9e4',-L+7.4,L-1.6,3.1,4.4,.08);letrero(k,w,'KONRAD LORENZ',2.9,null,3.52,.46,.1,'#33373a',{grueso:.14})
  }
  if(q.n[1]<-.8)return (w,L)=>{ // Norte: cintas de vidrio entre muros claros, con la celosía gris de la escalera.
   const s=q.d[0]<0?1:-1,X=(a,e)=>s>0?[L-e,L-a]:[-L+a,-L+e]
   for(let i=0;i<7;i++){k.panel(w,'glass','#54696f',...X(17,2*L-1.5),5.8+i*3.7,7.8+i*3.7,.03);k.panel(w,'solid','#cdd3d2',...X(17,2*L-1.5),6.7+i*3.7,6.78+i*3.7,.05)}
   k.panel(w,'solid','#74797b',...X(9,15),6,H-2.4,.04);for(let v=6.6;v<H-2.6;v+=.6)k.panel(w,'solid','#8f9496',...X(9,15),v,v+.12,.07)
   k.caja(w,'cement',claro,-L-.6,L+.6,H-.7,H,0,1.6)
  }
  return 'piel'
 })
}

// ------------------------------------------------------------------ Fundación Universitaria del Área Andina
// Mural de la culata sur: fondo azul petróleo, personaje con la vasija, llama, puma, planta y agua. t en metros sobre el muro.
function mural(k,w,L){
 const R=(c,p,s=.06)=>{for(let i=1;i<p.length-1;i++)k.cara(w,'solid',c,[p[0],p[i],p[i+1]].map(([x,y])=>[-L+x,y]),s)},P=(c,p,s)=>{for(const q of p)R(c,q,s)}
 const v='#6f7d3c',v2='#8b9a4a',cr='#cfc2a4',az='#1f5f73',tur='#58b3a6'
 k.panel(w,'solid','#17485a',-L,L,4.4,27,.04);R('#123b4b',[[0,4.4],[2*L,4.4],[2*L,9],[20,8],[12,9.6],[5,8.2],[0,9]],.05)
 for(let i=0;i<6;i++)R('#3e8497',[[1+i*4.6,5+i%2],[5+i*4.6,5.5+i%2],[5+i*4.6,5.75+i%2],[1+i*4.6,5.3+i%2]],.06)
 // Personaje sentado, de perfil, con los brazos en alto.
 P(v,[[[8.6,11.6],[13.4,11.2],[13.6,17],[10.4,18]],[[9,12],[15.6,9.4],[16,11.6],[11,14.2]],[[14.4,10.2],[16.4,10.6],[14.6,6.2],[13,6.2]],[[10.6,17.4],[12.8,17.4],[16.2,20.4],[15.2,21.4]],[[12.6,16.4],[13.8,15.6],[17.6,19.6],[16.6,20.8]]],.07)
 P(v2,[[[10,17.6],[12.4,17.4],[12.7,20.2],[11.2,21],[9.9,19.8]]],.09);P('#4d8f58',[[[9.6,20],[7,22.4],[9.4,21.6]],[[10,20.6],[8.6,23.6],[10.8,21.8]],[[10.8,20.8],[11.2,24.2],[12,21.4]],[[11.8,20.6],[14,23.4],[12.8,20.4]]],.08)
 P(tur,[[[8.8,18.6],[5.6,17.4],[5.8,18.4]],[[8.8,18],[6,16],[6,17]],[[10.6,18.2],[12.8,17.8],[12.6,17.2],[10.6,17.4]],[[13,6.2],[15.4,6.2],[15.2,5.4],[12.6,5.4]]],.1)
 // Vasija y espigas.
 R('#b07c3a',[[14.6,21.8],[19,23],[18.4,20.9],[16.2,20.2]],.09);R('#d3a24f',[[14.6,21.8],[16.6,22.9],[19,23],[17,21.9]],.1);R('#c9a25a',[[18,22.6],[18.7,25.4],[19.1,25.3],[18.5,22.5]],.1)
 // Llama clara con collar.
 P(cr,[[[15.8,13],[21.6,13.4],[21.4,16.4],[16.2,16.6]],[[19.9,15.6],[21.6,15.4],[22.2,20.2],[20.9,20.4]],[[20.7,20],[22.2,19.8],[23.6,20.2],[23.2,20.9],[21,21.4]],[[16,13.4],[17,13.4],[16.8,8.6],[16.2,8.6]],[[17.8,13.4],[18.7,13.4],[18.6,8.4],[18,8.4]],[[20.2,13.6],[21.2,13.6],[21,8.6],[20.4,8.6]],[[20.9,21.2],[21.4,21.2],[21.3,22.4]]],.08)
 P(tur,[[[19.9,16.6],[21.8,16.2],[21.6,15.2],[20.3,15]]],.1);R('#e0b04a',[[20.6,15.2],[21.4,15.2],[21,14.2]],.11)
 // Puma ocre y planta.
 P('#a4602f',[[[7.4,7.6],[12,7.2],[12.4,10.6],[8.6,11.6]],[[7.2,11],[9.8,11],[9.6,13.2],[7.8,13]],[[7.4,8],[8.6,8],[8.4,5.6],[7.4,5.6]]],.09)
 R('#8a5a33',[[24.3,6.6],[25.7,6.6],[25.5,8],[24.5,8]],.08);R('#6da03f',[[24.9,8],[25.1,8],[25.1,12.6],[24.9,12.6]],.08);for(const [x,y,l] of [[25,9.6,1],[25,10.6,-1],[25,11.6,1],[25,12,-1]])R('#83bb4c',[[x,y],[x+l*1.6,y+1.5],[x+l*.4,y+1.1]],.09)
 // Sol del logo en su placa blanca.
 R('#eef0ec',[[22.6,23.4],[25.6,23.8],[25.6,26.4],[22.6,26]],.09);for(let i=0;i<10;i++){const a=2*PI*i/10,b=a+.36,c=[24.1,25.1];R(i%2?'#e7a52a':'#2f7fb8',[c,[c[0]+cos(a)*1.05,c[1]+sin(a)*1.05],[c[0]+cos(b)*1.05,c[1]+sin(b)*1.05]],.11)}
}
function areaAndina(k){
 const {n}=k,t=andina.torre,y=k.cima(t)+.1,H=28
 masa(k,t,y,H,{c:'#a9634a',techo:'#c4c6c3',e:3.1},q=>q.n[1]>.8?(w,L)=>{mural(k,w,L);k.panel(w,'ladrilloFoto','#a9634a',L-3.6,L,0,H,.12)}:q.n[0]>.8?(w,L)=>{
  // Avenida Caracas: vidrio entre costillas de ladrillo de piso a techo.
  k.panel(w,'glass','#48575d',-L+1.6,L-1,3.6,25.4,.03);for(let i=0;i<8;i++)k.panel(w,'solid','#9aa2a2',-L+1.6,L-1,6.1+i*2.75,6.3+i*2.75,.05)
  for(let a=-L+1.4;a<L-.6;a+=2.1)k.caja(w,'ladrilloFoto','#a9634a',a,a+.5,3.4,25.6,0,.8,{techo:false});k.caja(w,'cement','#b9a48c',-L,L,3,3.5,0,1)
  k.panel(w,'glass',oscuro,-L+1,L-1,.1,2.9,.04)
 }:'piel')
 if(n)masa(k,[[4,2384],[13,2381.2],[15.6,2389.6],[6.6,2392.4]],y,H+3.4,{base:H-.4,c:'#a9634a',techo:'#b5b7b4'},{todas:'ciega'})
 // Cuerpo del patio: marco claro con franjas verdes en dos tonos y el nombre arriba.
 const v=andina.verde,yv=k.cima(v)+.1,Hv=14.6
 masa(k,v,yv,Hv,{m:'cement',c:n===2?'#c9c5ba':'#9db07a',acabado:2,techo:'#5f9c86',e:3.5},q=>q.n[0]>.8&&q.l>15&&q.o[1]>2406?(w,L)=>{
  k.panel(w,'solid','#26302c',-L+.9,L-.9,2.9,11.9,.03);const N=14,a=(2*L-1.8)/N
  for(let j=0;j<N;j++)for(let i=0;i<9;i++)k.panel(w,'solid',j%2?(i%2?'#2f8f45':'#2a8440'):(i%3?'#94b63f':'#a6c44c'),-L+.9+j*a+.08,-L+.9+(j+1)*a-.08,2.98+i,3.86+i,.12)
  letrero(k,w,'AREANDINA',-1.6,null,12.55,1.05,.08,'#f4f4f0',{grueso:.2,sep:.12});k.panel(w,'glass',oscuro,-L+1,L-1,.3,2.4,.04)
 }:'piel')
 masa(k,andina.sur,yv,18.4,{m:'cement',c:'#bdbbb2',acabado:2,techo:'#4f9a83',e:3.5},{});masa(k,andina.norte,yv,11,{m:'cement',c:'#c5c2b8',acabado:2,techo:'#6ba893',e:3.5},{})
}

// ------------------------------------------------------------------ Universidad Cooperativa de Colombia, Avenida Caracas
function cooperativaU(k){
 const {n}=k,p=cooperativa.casa,y=k.cima(p)+.15,H=10.4,c='#b5683f',bl='#e6e4de',f=k.frentes(p),e=f.reduce((a,q)=>q.n[0]>.8&&q.l>a.l?q:a,{l:0})
 // Trabas blancas en las esquinas y ventana de guillotina con su clave.
 const trabas=(w,t,l,h)=>{for(let i=0;i<floor(h/.42);i++)k.panel(w,'cement',bl,l>0?t:t-(i%2?.75:.5),l>0?t+(i%2?.75:.5):t,.9+i*.42,1.28+i*.42,.05)}
 const ventana=(w,t,v)=>{k.panel(w,'cement',bl,t-.72,t+.72,v-.15,v+2,.05);k.panel(w,'glass','#3a4448',t-.52,t+.52,v,v+1.8,.07);k.panel(w,'solid',bl,t-.03,t+.03,v,v+1.8,.09);k.panel(w,'solid',bl,t-.52,t+.52,v+.86,v+.93,.09)}
 masa(k,p,y,H,{c,techo:null,e:3.3},(q)=>q===e||q.o[0]===e.o[0]&&q.o[1]===e.o[1]?(w,L)=>{
  const A=L-6.9
  k.panel(w,'cement','#7a3b35',-L,L,-.6,.85,.04)
  for(const s of [-1,1]){for(const t of [L-1.9,L-4.7])for(let i=0;i<3;i++)ventana(w,s*t,1+i*3.1);trabas(w,s*L,-s,H-1.8);trabas(w,s*(A+.05),s,H-1.8)}
  for(const t of [-4.3,-1.95,1.95,4.3])for(let i=0;i<3;i++)if(i||abs(t)>3)ventana(w,t,1+i*3.1)
  // Seis columnas blancas de los tres pisos, friso con el nombre y entrada de arco.
  for(const t of [-5.6,-3.1,-.95,.95,3.1,5.6])k.vara(w,bl,[t,.1,.55],[t,9,.55],.27,'cement',8)
  vano(k,w,0,1.5,.05,2.5,.07,1,'#a99a5c',bl)
  k.caja(w,'cement',bl,-L-.1,L+.1,9,10.4,0,.85);letrero(k,w,'UNIVERSIDAD COOPERATIVA DE COLOMBIA',-5.7,5.7,9.4,.42,.88,'#8d8258',{grueso:.13})
 }:'piel')
 // Mansarda negra, frontones blancos de los lados y dos buhardas centrales.
 const M=[(945+969)/2,5858],r=p.map(q=>[M[0]+(q[0]-M[0])*.8,M[1]+(q[1]-M[1])*.8])
 p.forEach((q,i)=>{const j=(i+1)%p.length,g=f[i];k.poli('cement','#33353a',[[q[0],y+H,q[1]],[p[j][0],y+H,p[j][1]],[r[j][0],y+H+2.7,r[j][1]],[r[i][0],y+H+2.7,r[i][1]]],g.n[0],.6,g.n[1])});k.plano(r,y+H+2.7,'cement','#3b3d42')
 const w={f:e,y},L=e.l/2
 if(n)for(const [a,b,s] of [[-L-.2,-L+6.8,.9],[L-6.8,L+.2,.9],[-4.9,-.1,.3],[.1,4.9,.3]]){
  const m=(a+b)/2,h=(b-a)*.27
  k.cara(w,'cement',bl,[[a,H],[b,H],[m,H+h]],s);k.cara(w,'ladrilloFoto',abs(m)>4?c:'#2f3135',[[a+1,H+.22],[b-1,H+.22],[m,H+h-.42]],s+.03)
  for(const [q,l] of [[a,-1],[b,1]])k.poli('cement','#33353a',[k.P(w,q,H,s),k.P(w,m,H+h,s),k.P(w,m,H+h,s-4),k.P(w,q,H,s-4)],w.f.d[0]*l,1.4,w.f.d[1]*l)
  if(n===2)vano(k,w,m,1.1,H+.3,H+.45,s+.05,1,'#8a9396',bl)
 }
 // Edificio del patio norte: cuatro pisos de ladrillo con trabas y frontón.
 const b=cooperativa.norte,yb=k.cima(b)+.1
 masa(k,b,yb,13.6,{c:'#b05c40',techo:'#7d7f7e',e:3.3},q=>q.n[1]>.8||q.n[0]>.8?(w,L)=>{for(let t=-L+2;t<L-1;t+=2.7)for(let i=0;i<4;i++)ventana(w,t,1+i*3.15);trabas(w,-L,1,13);trabas(w,L,-1,13);k.caja(w,'cement',bl,-L,L,13.1,13.6,0,.4,{lados:false})}:'piel')
}

// ------------------------------------------------------------------ Conjunto
const muros={
 979157218:[salle.aulas],1340201848:[[-7.2,-.2],[-.5,0]].flatMap(([s0,s1])=>[[-7.2,-6.7],[-.25,.25],[6.7,7.2]].map(([a,e])=>[[a,s0],[e,s0],[e,s0+.5],[a,s0+.5]].map(([t,s])=>[puertaSalle.o[0]+puertaSalle.d[0]*t+puertaSalle.n[0]*s,puertaSalle.o[1]+puertaSalle.d[1]*t+puertaSalle.n[1]*s]))),
 1269625431:[salle.casona],1214899959:[salle.deportes],1903535354:[salle.auditorio],55573972:[salle.talleres],420498540:[salle.torre],
 1141978155:[salle.basa],1249890869:[salle.nave],
 1427858773:[arboleda.patio],376211830:[arboleda.terraza],1491675853:[arboleda.media],1504249599:[arboleda.baja],
 763417193:[tomas.torre],2219501098:[tomas.claustro],2219501106:[tomas.calle51],2219501107:[tomas.biblioteca],
 2219189799:[catolica.quince,catolica.norte,catolica.casa,...catolica.crujias.map(c=>c[0])],
 1467323577:[ean.costado],283379941:[ean.vestibulo],
 2217088563:[rosario.hangar],2217088564:[rosario.malla,rosario.anexo],2217453171:[rosario.naves],
 2217453172:[rosario.iglesia,rosario.torre,rosario.norte,rosario.larga,rosario.corta,rosario.sur,rosario.oriente],
 ...Object.fromEntries(Object.entries(narino).map(([i,d])=>[i,i==='2098251175'?[d[0],caja4(1660.4,1664.8,4527.2,4531.6)]:[d[0]]])),
 1398270664:[beltran.arcos],141253290:[beltran.aulas],588945897:[beltran.blanco],1344392938:[beltran.coliseo],
 2219161119:[konrad.basa],1700448034:[andina.torre],484178410:[andina.verde,andina.sur,andina.norte],
 2219824663:[cooperativa.casa],2219824666:[cooperativa.norte],
 ...Object.fromEntries(Object.entries(poli).map(([i,d])=>[i,d.length?[d[0]]:[]]))
}
export const huellasNacional=id=>muros[id]
const plantas=Object.values(muros).flat()
const dentro=([x,z],r)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s}
const sembrar={
 '4_14':[[901,3520],[900,3529],[902,3538],[899,3547],[901,3556],[898.5,3565],[898,3575],[905,3533],[952,3520],[1012,3516],[945,3540]],
 '4_15':[[988,3603],[982,3607],[1000,3594],[1034,3608]],
 '7_16':[[1790,4015],[1797,4017],[1822,4019],[1830,4018.8],[1783,4028],[1789,4043],[1784,4070],[1791,4078],[1838,4064],[1843,4070],[1836,4072],[1849,4062],[1865,4056],[1776,4040],[1761,4022],[1748,4025],[1778,4058],[1893,4088],[1890,4070],[1846,4110],[1838,4110]],
 '7_17':[[1820,4138],[1828,4130],[1814,4148],[1835,4148],[1780,4124],[1786,4155],[1838,4112.5],[1884,4128],[1852,4148]]
}
export const sembrados=Object.values(sembrar).flat()
export function arboladoOnce(id,d){
 if(!predios[id])return
 for(const [i,[x,z]] of (sembrar[id]??[]).entries())if(!d[3].some(a=>hypot(a[0]-x,a[1]-z)<4))d[3].push([x,z,6+i%4,i%3])
 d[3]=d[3].filter(q=>!plantas.some(r=>dentro(q,r)))
}
export const accesos=[
 ['La Salle, portería',[919.4,3589]],['La Salle, plaza',[955,3560]],['La Salle, entrada sur',[930,3631]],['Politécnico, escalinata',[1843,4021]],
 ['Sergio Arboleda, portería de la Calle 74',[110,1966]],['Santo Tomás, Calle 72',[666,2215]],['Santo Tomás, Carrera 9',[843.5,4428.8]],['Católica, Carrera 15',[594.5,4970]],['EAN, plazoleta',[487,1487]],
 ['Rosario, iglesia de la Carrera 24',[-752,3234]],['Rosario, paso junto a la torre',[-752,3245.1]],['Área Andina, Avenida Caracas',[27.6,2387]],['Cooperativa, Avenida Caracas',[970.6,5854]]
]
export function* dibujar(b,t,n,datos,altura,T){
 if(!predios[t.id])return
 const k=preparar(b,altura,T,n)
 if(t.id==='4_14'){campusSalle(k);yield;porteriaSalle(k);jardinSalle(k)}
 if(t.id==='4_15'){capilla(k);yield;naveSalle(k)}
 if(t.id==='0_8'||t.id==='1_8')sergio(k,t.id)
 if(t.id==='3_9')angelico(k)
 if(t.id==='3_18')santoTomas(k)
 if(t.id==='2_20')catolicaU(k)
 if(t.id==='2_6')eanU(k)
 if(t.id==='-4_13'||t.id==='-3_13')quintaMutis(k,t.id)
 if(t.id==='6_18')antonioNarino(k)
 if(t.id==='6_14')manuelaBeltran(k)
 if(t.id==='2_13')konradU(k)
 if(t.id==='0_10')areaAndina(k)
 if(t.id==='4_23')cooperativaU(k)
 if(t.id==='7_16'||t.id==='7_17'){for(const id of predios[t.id])politecnico(k,id);yield;if(t.id==='7_16')entradaPoli(k)}
}
// Para la prueba: letrero, color de la letra, frente y ancho en metros.
export const letreros=[
 ['4_15','LA SALLE','#aeb2b0',[-1,0],[6,8]],['4_14','CRA. 5 Nº 59A-44','#3b3f42',[-1,0],[4,8]],
 ['3_18','UNIVERSIDAD SANTO TOMAS','#8a6a34',[.99,-.16],[8,10.5]],['2_20','UNIVERSIDAD CATÓLICA','#d9dbd8',[.956,-.294],[5,7]],
 ['2_13','KONRAD LORENZ','#33373a',[-.99,-.1],[3.5,6.5]],['0_10','AREANDINA','#f4f4f0',[.95,-.28],[5,9]],['4_23','UNIVERSIDAD COOPERATIVA DE COLOMBIA','#8d8258',[.95,-.3],[11,12]]
]
export const plantasUniversidades=muros
export const sueltos=[]
