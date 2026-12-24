// Edificios antiguos junto al Parque Central Bavaria, sobre la Carrera 13:
// las dos naves de la cervecería (Falcas, con hastiales en punta, y Cavas, con
// el reloj) y la iglesia de María Auxiliadora. Huellas del catastro y OSM;
// composición y proporciones miradas en fotos de calle (Cra 13, 2025) y en fotos
// públicas de Wikimedia Commons. Las alturas son estimadas.
const {cos,sin,PI,round}=Math
const ladrillo='#a85a3e', sombra='#8c4a33', claro='#b96a4c', intrados='#7f3f2b', piedra='#a59e90', vidrio='#2a3338', teja='#4a5156'
const crema='#e9dfb9', ocre='#bd8d35', cremaSombra='#cfc398', tejaBarro='#9b5a41'

function piezas(k){
 const {n}=k,arcos=n===2?10:n?6:4
 // Los puntos van en sentido antihorario sobre el paño (u, cota).
 const poligono=(e,pts,prof,m,c)=>{
  const q=pts.slice().reverse()
  for(let i=1;i+1<q.length;i++){
   const t=[q[0],q[i],q[i+1]]
   k.cara(m,c,t.map(([u,h])=>e.P(u,h,prof)),t.flatMap(([u,h])=>[u*.52,h*.58]))
  }
 }
 const curva=(u,h,r,lados=arcos,a1=PI)=>Array.from({length:lados+1},(_,i)=>[u+r*cos(a1*i/lados),h+r*sin(a1*i/lados)])
 // Arco apuntado de radio igual a la luz.
 const ojiva=(u,h,w)=>{
  const m=n===2?5:3,p=[]
  for(let i=0;i<=m;i++){const a=PI/3*i/m;p.push([u-w/2+w*cos(a),h+w*sin(a)])}
  for(let i=m-1;i>=0;i--){const a=PI/3*i/m;p.push([u+w/2-w*cos(a),h+w*sin(a)])}
  return p
 }
 // Vano con arquivolta saliente: el vidrio queda hundido detrás de ella.
 function vano(e,u,w,h0,h1,rosca,prof,{forma='medio',m='solid',c=claro,osc=intrados,luzC=vidrio,alfeizar=piedra,reja=true}={}){
  const hacer=x=>forma==='ojiva'?ojiva(u,h1,x):curva(u,h1,x/2)
  const luz=hacer(w),r=w/2
  poligono(e,[[u-r,h0],[u+r,h0],...luz],.02,'glass',luzC)
  if(!n)return
  const fuera=hacer(w+2*rosca)
  for(let i=0;i+1<luz.length;i++){
   const q=[luz[i+1],luz[i],fuera[i],fuera[i+1]]
   k.cara(m,c,q.map(([s,h])=>e.P(s,h,prof)),q.flatMap(([s,h])=>[s*.52,h*.58]))
   if(n===2)k.cara('solid',osc,[e.P(...luz[i],.02),e.P(...luz[i+1],.02),e.P(...luz[i+1],prof),e.P(...luz[i],prof)])
  }
  e.caja(u-r-rosca,u-r,h0,h1-h0,prof,m,c,osc,false)
  e.caja(u+r,u+r+rosca,h0,h1-h0,prof,m,c,osc,false)
  if(alfeizar)e.caja(u-r-rosca,u+r+rosca,h0-.16,.16,prof+.06,'solid',alfeizar)
  if(n<2||!reja)return
  // Carpintería de hierro.
  const paso=w>2?w/4:w/2
  for(let s=paso;s<w-.05;s+=paso)e.franja(u-r+s-.03,u-r+s+.03,h0,h1-h0,'solid','#17191a',.04)
  for(let h=h0+1.1;h<h1+.1;h+=1.1)e.franja(u-r,u+r,h,.05,'solid','#17191a',.045)
 }
 function oculo(e,u,h,r,m,c,aro,colorAro,ancho=.24){
  poligono(e,curva(u,h,r+ancho,2*arcos,2*PI).slice(0,-1),.09,aro,colorAro)
  poligono(e,curva(u,h,r,2*arcos,2*PI).slice(0,-1),.12,m,c)
 }
 // Cornisa con dentículos y almenas con torreones en los ejes.
 function cornisa(e,u0,u1,h,vuelo){
  e.caja(u0,u1,h-.34,.34,vuelo,'solid',claro,sombra,true,n===2)
  if(n===2)for(let u=u0+.2;u<u1-.2;u+=.62)e.caja(u,u+.26,h-.68,.34,vuelo*.6,'solid',claro,sombra,false)
 }
 function almenas(e,u0,u1,h,paso){
  e.caja(u0,u1,h,.5,.12,'solid',ladrillo,sombra)
  if(n)for(let i=0,m=round((u1-u0)/paso);i<m;i++){
   const u=u0+(i+.28)*(u1-u0)/m
   e.caja(u,u+(u1-u0)/m*.5,h+.5,.42,.16,'solid',claro,sombra)
  }
 }
 // Cilindro o prisma vertical en (u,v) con v hacia el interior.
 function prisma(e,u,v,r,h0,h1,lados,m,c,punta){
  for(let i=0;i<lados;i++){
   const a=2*PI*(i+.5)/lados,b=2*PI*(i+1.5)/lados
   const q=(w,h,t=r)=>e.P(u+t*cos(w),h,-v+t*sin(w))
   k.cara(m,c,[q(a,h0),q(b,h0),q(b,h1,punta??r),q(a,h1,punta??r)])
   if(punta===undefined)k.cara(m,c,[q(a,h1),q(b,h1),e.P(u,h1,-v)])
  }
 }
 // Muro ciego con las hiladas, juntas y manchas del resto de la ciudad.
 const muro=(e,u,v,y,alto)=>k.paño(e,u,v,y-.6,y+alto,{base:y,pb:alto/4,paso:alto/4,pisos:4,tipo:0,serie:0,color:ladrillo},2,3)
 return {n,muro,poligono,curva,vano,oculo,cornisa,almenas,prisma}
}

// Falcas: 11 m hacia la carrera con dos arcos de doble altura y cuatro
// hastiales por costado; un quinto tramo queda detrás de una junta vidriada.
export function* falcas(k,[B,O,S,A],y){
 const p=piezas(k),{n}=p,alto=14.6,alero=12.6,cumbre=15.1
 const f=k.borde(B,A),g=k.borde(A,S),t=k.borde(O,B),o=k.borde(S,O)
 const W=f.L
 p.muro(f,0,W,y,alto)
 for(const u of [W*.27,W*.73])p.vano(f,u,2.7,y+.2,y+4.9,.42,.24)
 for(const u of [W*.2,W*.5,W*.8]){
  p.vano(f,u,.95,y+7.7,y+9,.2,.14)
  p.vano(f,u,.95,y+10.7,y+12,.2,.14)
 }
 for(const u of [0,W*.5-.25,W-.5])f.caja(u,u+.5,y-.3,alto-.4,.2,'solid',claro,sombra,false)
 if(n===2)for(let h=y+.7;h<y+7;h+=.62)for(const [u,v] of h>y+6.4?[[.5,W-.5]]:[[.5,W*.27-1.8],[W*.27+1.8,W*.5-.25],[W*.5+.25,W*.73-1.8],[W*.73+1.8,W-.5]])
  if(v-u>.1)f.franja(u,v,h,.07,'solid','#6a3524',.015)
 for(const h of [7.05,10.1])f.caja(0,W,y+h,.24,.28,'solid',claro,sombra)
 p.cornisa(f,0,W,y+alto-.5,.4)
 p.almenas(f,0,W,y+alto,1.1)
 f.caja(W/2-1.6,W/2+1.6,y+alto+.5,.6,.2,'solid',ladrillo,sombra)
 f.caja(W/2-.8,W/2+.8,y+alto+1.1,.55,.2,'solid',claro,sombra)
 for(const u of [.3,W-.3])p.prisma(f,u,.3,.42,y+alto,y+alto+1.7,n===2?8:5,'solid',claro)
 yield
 // Costados. El tramo del fondo se separa con una junta de vidrio de 1 m.
 for(const [e,sur] of [[g,true],[t,false]]){
  const largo=e.L,bahia=(largo-3.8)/4
  // u va desde la carrera en el sur y hacia ella en el norte.
  const X=u=>sur?u:largo-u
  const tramo=(a,b)=>sur?[a,b]:[largo-b,largo-a]
  p.muro(e,0,largo,y,alero)
  const [j0,j1]=tramo(4*bahia,4*bahia+1)
  e.franja(j0,j1,y+.4,alero-.4,'glass','#33404a',.03)
  for(let i=0;i<5;i++){
   const [u0,u1]=tramo(i<4?i*bahia:4*bahia+1,i<4?(i+1)*bahia:largo),c=(u0+u1)/2
   p.poligono(e,[[u0,y+alero],[u1,y+alero],[c,y+cumbre]],0,'solid',ladrillo)
   if(n)for(const [a,b,ha,hb] of [[u0,c,y+alero,y+cumbre],[c,u1,y+cumbre,y+alero]]){
    k.cara('solid',piedra,[e.P(b,hb-.28,.2),e.P(a,ha-.28,.2),e.P(a,ha+.12,.2),e.P(b,hb+.12,.2)])
    k.cara('solid',piedra,[e.P(a,ha+.12,.2),e.P(a,ha+.12,-.3),e.P(b,hb+.12,-.3),e.P(b,hb+.12,.2)])
   }
   p.oculo(e,c,y+alero+.35,.5,'glass',vidrio,'solid',sombra)
   if(sur){
    for(const h of [2.6,6.2]){
     e.franja(c-.6,c+.6,y+h,1.5,'glass',vidrio,.02)
     if(n)e.caja(c-.78,c+.78,y+h-.2,.2,.14,'solid',piedra)
     if(n)e.caja(c-.78,c+.78,y+h+1.5,.24,.14,'solid',claro,sombra)
    }
   }else{
    // Al norte, vanos altos con dintel de piedra y ventanas pareadas.
    if(i<3)p.vano(e,c,1.9,y+.3,y+4.9,.3,.2)
    if(n&&i<3)e.caja(c-.95,c+.95,y+3.1,.35,.1,'solid','#d8d2c4')
    for(const h of [7.7,10.2])for(const d of [-.62,.62])p.vano(e,c+d,.62,y+h,y+h+1.05,.14,.12)
   }
  }
  for(let i=0;i<=4;i++){const u=X(i*bahia);e.caja(Math.max(0,u-.22),Math.min(largo,u+.22),y-.3,alero+.3,.26,'solid',claro,sombra)}
  for(const h of [7.05,12.1])e.caja(0,largo,y+h,.22,.2,'solid',claro,sombra)
  yield
 }
 p.muro(o,0,o.L,y,alero)
 // Cinco aguas transversales y la junta de vidrio.
 const D=g.L,bahia=(D-3.8)/4,P=(u,v,h)=>f.P(u,h,-v)
 for(let i=0;i<5;i++){
  const v0=i<4?i*bahia:4*bahia+1,v1=i<4?v0+bahia:D,c=(v0+v1)/2
  for(const [a,b,ha,hb] of [[v0,c,alero,cumbre],[c,v1,cumbre,alero]])
   k.cara('solid',teja,[P(0,a,y+ha),P(W,a,y+ha),P(W,b,y+hb),P(0,b,y+hb)])
 }
 k.cara('solid','#5d6f7c',[P(0,4*bahia,y+alero),P(W,4*bahia,y+alero),P(W,4*bahia+1,y+alero),P(0,4*bahia+1,y+alero)])
 if(n)for(const u of [2.6,W-2.6]){
  const m=n===2?8:5,b=y+cumbre-.7
  p.prisma(f,u,bahia,.22,b,b+2.4,m,'solid','#4d5a55')
  p.prisma(f,u,bahia,.44,b+2.1,b+2.35,m,'solid','#4d5a55')
  p.prisma(f,u,bahia,.4,b+2.6,b+2.8,m,'solid','#4d5a55')
 }
 yield
}

// Cavas: 16 m de frente en tres ejes, reloj al centro, remate almenado con
// torreones y costados ciegos con los mechinales de la obra.
export function* cavas(k,[B,O,S,A],y){
 const p=piezas(k),{n}=p,alto=15.6
 const f=k.borde(B,A),W=f.L
 for(const [i,e] of [f,k.borde(A,S),k.borde(S,O),k.borde(O,B)].entries()){
  p.muro(e,0,e.L,y,alto)
  p.cornisa(e,0,e.L,y+alto-.5,.34)
  p.almenas(e,0,e.L,y+alto,.95)
  if(i===1||i===3){
   if(n)for(let a=0;a<6;a++)for(let b=0;b<5;b++){
    const u=(b+.5+.18*((a*7+b*3)%3-1))*e.L/5,h=y+1.6+a*2.2
    e.franja(u-.16,u+.16,h,.34,'solid','#3a1d15',.012)
    if(n===2)e.caja(u-.24,u+.24,h-.12,.12,.12,'solid',claro,sombra)
   }
  }
  yield
 }
 for(let i=0;i<3;i++){
  const u=(i+.5)*W/3
  p.vano(f,u,1.3,y+.8,y+1.5,.26,.14)
  p.vano(f,u,1.95,y+3.4,y+5.9,.34,.18)
  if(n)f.caja(u-1.5,u+1.5,y+7.35,.5,.08,'solid','#d9d2c2')
  if(i===1){
   p.oculo(f,u,y+9.4,.92,'solid','#ece8dc','solid',claro,.34)
   if(n===2){
    for(let j=0;j<12;j++){
     const a=j*PI/6,r=.76
     f.franja(u+r*cos(a)-.035,u+r*cos(a)+.035,y+9.4+r*sin(a)-.07,.14,'solid','#24282b',.14)
    }
    f.franja(u-.03,u+.03,y+9.4,.62,'solid','#24282b',.15)
    f.franja(u,u+.44,y+9.37,.06,'solid','#24282b',.15)
   }
  }else p.vano(f,u,1.4,y+8.3,y+9.9,.28,.16)
  p.vano(f,u,1.15,y+12.5,y+12.9,.24,.14)
  yield
 }
 for(let i=0;i<=3;i++){
  const u=Math.min(W-.3,Math.max(.3,i*W/3))
  f.caja(u-.3,u+.3,y-.3,alto+.1,.24,'solid',claro,sombra)
  p.prisma(f,u,.25,.5,y+alto-.2,y+alto+1.6,n===2?10:6,'solid',claro)
 }
 for(const h of [2.7,7,11.4])f.caja(0,W,y+h,.24,.26,'solid',claro,sombra)
 k.cara('solid','#7b746a',[B,O,S,A].map(([x,z])=>[x,y+alto,z]))
 yield
}

// Iglesia de María Auxiliadora: nave de 10,5 m con rosetón, portada en gablete
// y dos torrecillas con pináculos, crema con molduras ocre.
const mariaAuxiliadora={crema,ocre,cremaSombra,techo:tejaBarro,torre:2.3,curvo:false}
// Iglesia Bautista Central, Cra 7: estuco gris claro, frontón curvo, rosetón y
// dos torres con chapitel agudo de pizarra.
export const bautista={crema:'#d9d6cf',ocre:'#a9a69f',cremaSombra:'#bdbab3',techo:'#5c6166',torre:3.7,curvo:true}
export function* iglesiaGotica(k,[N,S,FS,FN],y,{crema,ocre,cremaSombra,techo:tejaBarro,torre,curvo}=mariaAuxiliadora){
 const p=piezas(k),{n}=p,alero=9.6,cumbre=curvo?13.4:15.6
 const f=k.borde(N,S),W=f.L,c=W/2
 const mol={m:'solid',c:ocre,osc:cremaSombra,alfeizar:null,reja:false}
 f.franja(0,W,y-.6,alero+.6,'solid',crema)
 if(curvo){
  const r=c-torre+.1
  if(n)p.poligono(f,p.curva(c,y+alero,r),.24,'solid',ocre)
  p.poligono(f,p.curva(c,y+alero,r-.3),n?.27:.1,'solid',crema)
  p.poligono(k.borde(S,N),p.curva(W-c,y+alero,r),0,'solid',cremaSombra)
 }else p.poligono(f,[[0,y+alero],[W,y+alero],[c,y+cumbre+.9]],0,'solid',crema)
 if(n&&!curvo)for(const [a,b,ha,hb] of [[torre,c,alero+2.5,cumbre+.9],[c,W-torre,cumbre+.9,alero+2.5]]){
  k.cara('solid',ocre,[f.P(b,y+hb-.3,.22),f.P(a,y+ha-.3,.22),f.P(a,y+ha+.1,.22),f.P(b,y+hb+.1,.22)])
  k.cara('solid',ocre,[f.P(a,y+ha+.1,.22),f.P(a,y+ha+.1,-.3),f.P(b,y+hb+.1,-.3),f.P(b,y+hb+.1,.22)])
 }
 // Rosetón dentro de un arco apuntado, con ocho lóbulos.
 p.vano(f,c,3.5,y+6.4,y+8.6,.2,.14,{...mol,forma:'ojiva',luzC:'#3a2b28'})
 p.oculo(f,c,y+9.2,1.4,'solid','#5b2723','solid',ocre,.18)
 if(n===2)for(let i=0;i<8;i++){
  const a=i*PI/4
  p.oculo(f,c+.92*cos(a),y+9.2+.92*sin(a),.27,'solid','#2a1c2b','solid','#8a4038',.07)
 }
 yield
 // Portada en gablete.
 p.poligono(f,[[c-2,y],[c+2,y],[c+2,y+3.5],[c,y+7.2],[c-2,y+3.5]],.3,'solid',crema)
 if(n)for(const [a,b,ha,hb] of [[c-2.1,c,3.3,7.3],[c,c+2.1,7.3,3.3]])
  k.cara('solid',ocre,[f.P(b,y+hb-.3,.4),f.P(a,y+ha-.3,.4),f.P(a,y+ha+.12,.4),f.P(b,y+hb+.12,.4)])
 p.poligono(f,[[c-.95,y],[c+.95,y],[c+.95,y+2.4],[c+.5,y+3.4],[c,y+4],[c-.5,y+3.4],[c-.95,y+2.4]],.33,'solid','#1f1c1b')
 for(const u0 of [0,W-torre]){
  const u=u0+torre/2,h=y+12
  f.caja(u0,u0+torre,y-.3,h-y+.3,.5,'solid',crema,cremaSombra)
  if(n){
   for(const q of [4.9,8.3,11.6])f.caja(u0-.08,u0+torre+.08,y+q,.22,.62,'solid',q>11?ocre:cremaSombra)
   for(const d of [-.28,.28])f.franja(u+d-.09,u+d+.09,y+8.8,2.4,'solid',ocre,.52)
   p.oculo({...f,P:(a,b,q)=>f.P(a,b,q+.5)},u,h+.75,.36,'solid',cremaSombra,'solid',ocre,.1)
  }
  f.caja(u0+.25,u0+torre-.25,h,1.5,.45,'solid',crema,cremaSombra)
  if(curvo){
   // Campanario con vanos ojivales y chapitel.
   f.caja(u0+.15,u0+torre-.15,h+1.5,3.2,.4,'solid',crema,cremaSombra,true,false,-torre+.7)
   if(n)p.vano({...f,P:(a,b,q)=>f.P(a,b,q+.4)},u,1.1,h+1.8,h+3.3,.2,.1,{...mol,forma:'ojiva',luzC:'#23272a'})
   p.prisma(f,u,torre/2-.55,torre*.62,h+4.7,h+12.6,n===2?8:4,'solid',tejaBarro,.03)
   continue
  }
  // Cuatro pináculos y uno mayor en el centro.
  const m=n===2?6:4
  for(const [d,v,r,base,fin] of [[-.85,-.2,.2,h,h+2.5],[.85,-.2,.2,h,h+2.5],[-.85,1.3,.2,h,h+2.5],[.85,1.3,.2,h,h+2.5],[0,.5,.42,h+1.4,h+4.3]]){
   if(!n&&d)continue
   p.prisma(f,u+d,v,r,base,fin-1.1,m,'solid',crema)
   p.prisma(f,u+d,v,r*1.25,fin-1.1,fin,m,'solid',ocre,.02)
  }
 }
 yield
 // Costados con contrafuertes y ventanas ojivales, y cubierta de teja.
 for(const e of [k.borde(S,FS),k.borde(FN,N)]){
  e.franja(0,e.L,y-.6,alero+.6,'solid',crema)
  const m=5,b=e.L/m
  for(let i=0;i<m;i++){
   p.vano(e,(i+.5)*b,1.1,y+3.6,y+5.8,.18,.12,{...mol,forma:'ojiva'})
   if(n)e.caja(i*b,i*b+.5,y-.3,alero-.8,.45,'solid',crema,cremaSombra)
  }
  e.caja(0,e.L,y+alero-.3,.3,.35,'solid',ocre,cremaSombra,true,true)
  yield
 }
 const m0=[(N[0]+S[0])/2,(N[1]+S[1])/2],m1=[(FN[0]+FS[0])/2,(FN[1]+FS[1])/2]
 const Q=([x,z],h)=>[x,y+h,z]
 k.cara('solid',tejaBarro,[Q(S,alero),Q(FS,alero),Q(m1,cumbre),Q(m0,cumbre)])
 k.cara('solid',tejaBarro,[Q(FN,alero),Q(N,alero),Q(m0,cumbre),Q(m1,cumbre)])
 const o=k.borde(FS,FN)
 o.franja(0,o.L,y-.6,alero+.6,'solid',crema)
 p.poligono(o,[[0,y+alero],[o.L,y+alero],[o.L/2,y+cumbre]],0,'solid',crema)
 yield
}

// Casonas de ladrillo de Chapinero, sobre la Séptima: cubierta de teja a
// cuatro aguas con buhardillas y chimeneas, hastial y miradores blancos.
// rect: frente (a, c) y fondo; pie y alero son cotas absolutas.
export function* casona(k,[A,C,D,B],pie,alero,{muro,teja='#9c4c36',marco='#f2efe6',hastial=[],miradores=[],buhardillas=0,chimeneas=0,torre}){
 const p=piezas(k),{n}=p,f=k.borde(A,C),o=k.borde(D,B),{L}=f,V=.45
 const hondo=Math.hypot(B[0]-A[0],B[1]-A[1]),m=hondo/2,h=Math.min(3.4,m*.72),cima=alero+h,osc='#6f3324'
 const r0=f.P(Math.min(m,L*.3),cima,-m),r1=f.P(L-Math.min(m,L*.3),cima,-m)
 const e=[f.P(-V,alero,V),f.P(L+V,alero,V),o.P(-V,alero,V),o.P(o.L+V,alero,V)]
 const cara=(...q)=>k.cara('solid',teja,q)
 cara(e[1],e[0],r0,r1);cara(e[3],e[2],r1,r0);cara(e[2],e[1],r1);cara(e[0],e[3],r0)
 if(n)f.caja(-V,L+V,alero-.22,.22,V,'solid',marco,'#bdb8ac',false,true)
 yield
 // Punto del faldón delantero a la cota y.
 const v=y=>-(y-alero)/h*(m+V)+V
 for(const [t,ancho,arco] of hastial){
  const u=t*L,w=ancho/2,top=alero+w*1.05
  p.poligono(f,[[u-w,alero-.3],[u+w,alero-.3],[u+w,alero],[u,top],[u-w,alero]],.3,'solid',muro)
  k.cara('solid',teja,[f.P(u+w+.2,alero-.1,.5),f.P(u,top+.15,.5),f.P(u,top+.15,v(top)),f.P(u+w+.2,alero-.1,0)])
  k.cara('solid',teja,[f.P(u,top+.15,.5),f.P(u-w-.2,alero-.1,.5),f.P(u-w-.2,alero-.1,0),f.P(u,top+.15,v(top))])
  if(n){
   for(const s of [-1,1])k.cara('solid',marco,[f.P(u,top-.05,.52),f.P(u+s*(w+.1),alero-.2,.52),f.P(u+s*(w+.1),alero+.02,.52),f.P(u,top+.17,.52)])
   p.vano(f,u,arco?.9:.7,alero+.25,alero+.9,.12,.36,{m:'solid',c:marco,osc:'#bdb8ac',luzC:arco?'#3f9a92':'#38444b',alfeizar:null,reja:false,forma:arco?'medio':'ojiva'})
   p.poligono(f,p.curva(u,alero+.9,.38),.33,'glass',arco?'#3f9a92':'#38444b')
  }
 }
 yield
 for(const [t,ancho] of miradores){
  // Mirador poligonal blanco de toda la altura, con vidrieras por piso.
  const u=t*L,w=ancho/2,q=[[u-w,0],[u-w*.55,.85],[u+w*.55,.85],[u+w,0]],alto=alero-.5
  for(let i=0;i<3;i++){
   const [a,c]=[q[i],q[i+1]],pared=(y0,y1,mat,c1,d=0)=>k.cara(mat,c1,[f.P(c[0],y0,c[1]+d),f.P(a[0],y0,a[1]+d),f.P(a[0],y1,a[1]+d),f.P(c[0],y1,c[1]+d)])
   pared(pie-.3,alto,'solid',marco)
   if(n)for(let y=pie+1.1;y+1.5<alto;y+=2.85)pared(y,y+1.45,'glass','#3a464d',.03)
  }
  k.cara('solid','#d8d4c8',[f.P(q[3][0],alto,0),f.P(q[2][0],alto,.85),f.P(q[1][0],alto,.85),f.P(q[0][0],alto,0)])
 }
 if(n)for(let i=0;i<buhardillas;i++){
  const u=(i+.5)/buhardillas*L,y=alero+.45
  if(hastial.some(([t,a])=>Math.abs(t*L-u)<a/2+.9))continue
  f.franja(u-.85,u+.85,y,1.15,'solid',marco,-.1);f.franja(u-.7,u+.7,y+.15,.85,'glass','#38444b',-.07)
  k.cara('solid',teja,[f.P(u+1,y+1.15,.05),f.P(u-1,y+1.15,.05),f.P(u-1,y+1.35,v(y+1.35)),f.P(u+1,y+1.35,v(y+1.35))])
  for(const s of [-.85,.85])k.cara('solid',muro,[f.P(u+s,y,-.1),f.P(u+s,y+1.15,-.1),f.P(u+s,y+1.15,v(y+1.15))])
 }
 for(let i=0;i<chimeneas;i++)p.prisma(f,(i+.5)/chimeneas*L+(i%2?1.2:-1.2),m*.72,.62,alero+.6,cima+1.1,4,'solid',osc)
 if(torre){
  // Torreón de un piso más, con su propia cubierta.
  const [t,w,alto]=torre,u=t*L,q=[[u-w/2,.35],[u+w/2,.35],[u+w/2,-w],[u-w/2,-w]].map(([a,b])=>{const s=f.P(a,0,b);return [s[0],s[2]]})
  for(let i=0;i<4;i++){const b=k.borde(q[i],q[(i+1)%4]);b.franja(0,b.L,pie-.3,alto+.3,'solid',muro);if(n){b.caja(-.1,b.L+.1,pie+alto-.25,.25,.5,'solid',marco,'#bdb8ac',true,true);for(const s of [.25,.5,.75])p.vano(b,b.L*s,.62,pie+alto-1.9,pie+alto-1,.12,.1,{m:'solid',c:marco,osc:'#bdb8ac',luzC:'#3f9a92',alfeizar:null,reja:false})}
   const g=k.borde(q[i],q[(i+1)%4]);k.cara('solid',teja,[g.P(g.L+.55,pie+alto,.55),g.P(-.55,pie+alto,.55),g.P(g.L/2,pie+alto+1.5,-g.L/2)])}
 }
 yield
}
