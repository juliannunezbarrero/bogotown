// Barrios cerrados de ladera, arriba de la Séptima: casas en terrazas, chalés de teja, casas grandes, apartamentos y torres cuyos
// pisos bajan con el terreno por cada cara; portería, kioscos, faroles y setos. Cada barrio trae sus fichas (dist/bosqueMedina.js).
// Sin materiales nuevos. El detalle va sólo en caras que miran a una vía y en los pisos bajos; lo demás, en una pieza ('urbano').
import {pieles} from './casasPieles.js'
import {dibujarParques} from './parques.js'
import {dentro,lados,pinceles,cotas,seto} from './pinceles.js'
const {hypot,max,min,round,floor,ceil,abs,atan2,cos,sin,PI}=Math
const LAD='ladrilloFoto',BAJOS=3
export const PISO=2.85
// Suelo más bajo y más alto al pie de un lado, medio metro afuera.
export function pie(altura,{x,z,u,v,L}){let a=1e9,e=-1e9;for(const t of [.04,.35,.65,.96]){const h=altura(x+u*L*t+v*.5,z+v*L*t-u*.5);a=min(a,h);e=max(e,h)}return [a,e]}
// Primer piso: a la altura de la calle si la casa da a ella; si no, a la del suelo medio.
export function primerPiso(altura,[fam,op,,ring,cod]){
 if(op.q)return altura(...op.q)+.35
 let mejor;for(const l of lados(ring))if(cod[l.i]>=10&&(!mejor||l.L>mejor.L))mejor=l
 if(mejor){const [a,e]=pie(altura,mejor);return (a+e)/2+.15}
 return cotas(ring,altura)[0]+.1
}
export function construir(b,n,f,k,altura,T,mats){
 if(f[0]==='chale')return chale(b,n,f,k,altura,T,mats)
 const [fam,op,pisos]=f,ring=f[3],cod=f[4],piso=primerPiso(altura,f),cuenta={n:(k*7)%50},{rgb,pon,lado,planta,caja}=pinceles(b,altura,T,piso,cuenta)
 const MURO=n===2?op.h?'concretoFoto':LAD:'urbano',muro=rgb(op.c),sombra=muro.clone().multiplyScalar(.42),alfajia=muro.clone().multiplyScalar(1.12),techo=rgb(op.t??'#8f8578')
 const oscuro=rgb('#26282a'),madera=rgb('#6b2f22'),losa=rgb('#cfcac0'),VID=op.h?'#56656d':'#5e737a',S=lados(ring),tope=pisos*PISO+.5,Y=p=>p*PISO,serie=k%3
 let frente;for(const l of S)if(cod[l.i]>=10&&(!frente||l.L>frente.L))frente=l
 for(const l of S){
  const {L,i}=l,F=cod[i];if(L<.05)continue
  const h=lado(l),[bajo]=pie(altura,l),kd=min(6,max(0,ceil((piso-bajo-.7)/PISO))),y0=-kd*PISO,suelo=bajo-piso-.5
  if(!F||L<1.6){h.cara(MURO,muro,0,L,suelo,tope);if(n===2)h.cara(MURO,sombra,L,0,tope-.5,tope,-.18);continue}
  if(n<2||F<2||fam==='caseta'){liso(h,L,suelo,y0,F);if(n===2)h.cara(MURO,sombra,L,0,tope-.5,tope,-.18);continue}
  h.cara(MURO,muro,0,L,suelo,tope);h.tapa(MURO,alfajia,0,L,tope,-.2,.06);h.cara(MURO,sombra,L,0,tope-.5,tope,-.2)
  const calle=F>=10;({terraza,casa,apto,cinta})[fam](h,l,L,kd,calle,F-10,l===frente,bajo-piso)
 }
 const TEJ=n===2&&!op.a?'concretoFoto':'urbano'
 if(op.a)cuatroAguas();else planta(ring,tope-(n===2?.45:.05),TEJ,techo)
 if(n===2&&pisos>4&&!op.a){let X=0,Z=0;const m=ring.length/2;for(let i=0;i<ring.length;i+=2){X+=ring[i]/m;Z+=ring[i+1]/m}const q=S.reduce((a,c)=>c.L>a.L?c:a);if(dentro(ring,X,Z))caja('concretoFoto',muro,X,Z,tope-.45,4,2.6,3,atan2(q.v,q.u))}

 // Una pieza con las ventanas del sombreador, desde el piso más bajo que asoma por esta cara.
 function liso(h,L,suelo,y0,F){
  if(suelo<y0)h.cara('urbano',muro,0,L,suelo,y0);const B=max(1,round(L/3.4)),K=min(15,round((tope-.5-y0)/PISO)),a=(2+serie)*1024+256+128,v=K*512+(4+(op.h?2:0))*16+.25
  pon('urbano',[h.P(0,y0),h.P(0,tope),h.P(L,tope),h.P(L,y0)],muro,fam==='caseta'?[0,-2,0,-2,0,-2,0,-2]:[a,v,a,v+K,a+B,v+K,a+B,v])
 }
 function vano({cara,tapa,cristal},a,e,l,t,fino,marco=oscuro){
  if(fino)cara('solid',marco,a-.07,e+.07,l-.07,t+.07,.02);cristal(a,e,l,t,.04,VID)
  if(fino){if(e-a>1.6)cara('solid',marco,(a+e)/2-.035,(a+e)/2+.035,l,t,.055);tapa(MURO,alfajia,a-.12,e+.12,l-.07,0,.1)}
 }
 // Entrada de carros y puerta al nivel de la calle, y rampa de adoquín con sus muros hasta el andén.
 function llegada(h,{x,z,u,v},L,D,ancho,tono=madera){
  const {cara,cristal,repisa,P,pared}=h,p=L>9?2.6:0,c=L-p>10?2:1,g=(L-p-1.2)/c
  for(let j=0;j<c;j++){const w=min(ancho,g-.7)/2,s=.6+(j+.5)*g;cara('solid',oscuro,s-w-.08,s+w+.08,-.35,2.35,.02);for(let q=0;q<5;q++)cara('solid',tono,s-w,s+w,-.3+q*.53,.19+q*.53,.04)}
  if(p){const s=L-1.6;cara('solid',oscuro,s-.85,s+.85,-.35,2.5,.02);cristal(s-.75,s+.1,.05,2.4,.04,'#4d5b61');cara('solid',tono,s+.16,s+.75,.05,2.4,.045);repisa('solid',losa,s-1.1,s+1.1,2.6,2.78,.9)}
  if(D<.5)return
  const m=max(1,ceil(L/6)),pav=rgb('#dcb896'),q=(s,o)=>[x+u*s+v*o,z+v*s-u*o],suelo=(s,o)=>{const [X,Z]=q(s,o);return altura(X,Z)-piso}
  for(let j=0;j<m;j++){const a=.3+(L-.6)*j/m,e=.3+(L-.6)*(j+1)/m;pon('pavers',[P(a,suelo(a,D)+.32,D),P(a,-.12,0),P(e,-.12,0),P(e,suelo(e,D)+.32,D)],pav,[a/2.6,D/2.6,a/2.6,0,e/2.6,0,e/2.6,D/2.6])}
  // Muros de contención de los costados: tapan el escalón entre la rampa y el jardín.
  // Con menos de dos metros de antejardín no hay rampa que contener: sólo asomaba una punta suelta en el pasto.
  if(D>2)for(const [s,k] of [[.3,1],[L-.3,-1]]){const y=suelo(s,D),r=[P(s,min(-.6,suelo(s,0)-.4),0),P(s,.35,0),P(s,y+.62,D),P(s,y-.3,D)];pon(LAD,k>0?r:[...r].reverse(),muro,k>0?[0,0,0,.4,D/3,.4,D/3,0]:[D/3,0,D/3,.4,0,.4,0,0]);pon(LAD,k<0?r:[...r].reverse(),muro,k<0?[0,0,0,.4,D/3,.4,D/3,0]:[D/3,0,D/3,.4,0,.4,0,0])}
 }
 // Casas en terrazas (Altos de Medina): garajes de madera abajo, ventanal hundido entre machones y ventanas con marco de madera.
 function terraza(h,l,L,kd,calle,D,pral){
  const {cara,cristal,repisa}=h;if(L<3){return}
  if(calle&&pral)llegada(h,l,L,min(8,D),4.4)
  for(let p=-kd;p<pisos;p++){
   if(!p&&calle&&pral)continue;const y=Y(p);if(L<6.5){vano(h,L*.28,L*.72,y+.75,y+2.2,p<BAJOS,madera);continue}
   const a=L*.32,e=L*.68;vano(h,L*.07,L*.24,y+.8,y+2.1,p<BAJOS,madera);vano(h,L*.76,L*.93,y+.8,y+2.1,p<BAJOS,madera)
   cara('solid',sombra,a,e,y+.05,y+2.6,.015);cristal(a+.25,e-.25,y+.1,y+2.45,.03,'#55646a');for(const s of [a+.25,(a+e)/2,e-.25])cara('solid',madera,s-.05,s+.05,y+.1,y+2.45,.05)
   if(p<pisos-1||p===1)repisa(LAD,muro,a-.25,e+.25,y-.25,y+.1,.5,alfajia);for(const s of [a,e])repisa(LAD,muro,s-.18,s+.18,y-.25,y+2.75,.45)
  }
  if(calle&&pral)repisa(LAD,alfajia,0,L,PISO-.3,PISO+.02,.35)
 }
 // Casas de la 134: vidrio ancho entre losas; `m`, madera; `v`, vidrio de piso a techo.
 function casa(h,l,L,kd,calle,D,pral){
  const {cara,cristal,repisa}=h;if(L<2.4)return
  if(calle&&pral)llegada(h,l,L,min(6,D),4.6,rgb(op.m?'#6b4a33':'#55595c'))
  const c=max(1,round(L/4.8)),g=L/c
  for(let p=-kd;p<pisos;p++){
   if(!p&&calle&&pral)continue;const y=Y(p);for(let j=0;j<c;j++){const a=j*g+.35,e=(j+1)*g-.35,ancho=(j+p+serie)%3;if(op.v||ancho)vano(h,a,e,y+(op.v?.08:.55),y+2.45,p<BAJOS);else{if(op.m)cara('solid',rgb('#7b5538'),a,e,y+.1,y+2.6,.03);vano(h,(a+e)/2-.6,(a+e)/2+.6,y+.8,y+2.2,p<BAJOS)}}
   if(L>4)repisa('solid',losa,.1,L-.1,y-.2,y+.02,p===1&&calle?.9:.3)
   if(p===1&&calle&&L>5)cristal(.2,L-.2,y+.05,y+.95,.85,'#8fa6ad')
  }
 }
 // Apartamentos: balcones con antepecho de ladrillo o baranda, y ventanas entre machones; `s`, sin marcos en lo que no da a la calle.
 function apto(h,l,L,kd,calle,D,pral){
  const {cara,cristal,repisa,tapa}=h;if(L<2)return
  const c=max(1,round(L/3.9)),g=L/c;if(calle&&pral&&L>5)llegada(h,l,L,min(5,D),4.6,rgb('#4a4e51'))
  for(let p=-kd;p<pisos;p++)if(p||!(calle&&pral&&L>5))for(let j=0;j<c;j++){
   const y=Y(p),s=(j+.5)*g,w=min(1.45,g/2-.35),fino=p<BAJOS&&(calle||!op.s)
   if(g>2.9&&(j+serie)%2===0&&p>-kd){
    cristal(s-w,s+w,y+.06,y+2.3,.04,VID);if(fino)cara('solid',oscuro,s-.035,s+.035,y+.06,y+2.3,.055)
    if(op.b==='l'){if(fino||!op.s)repisa(MURO,muro,s-w-.2,s+w+.2,y-.22,y+.88,.95,alfajia);else{cara(MURO,muro,s-w-.2,s+w+.2,y-.22,y+.88,.95);tapa(MURO,alfajia,s-w-.2,s+w+.2,y+.88,0,.95)}}else{repisa('solid',losa,s-w-.2,s+w+.2,y-.2,y+.05,.95);for(const q of fino?[.4,.7,1]:[.55,1])cara('solid',oscuro,s-w-.15,s+w+.15,y+q-.025,y+q+.025,.92)}
   }else vano(h,s-w*.85,s+w*.85,y+.8,y+2.2,fino)
  }
 }
 // Torres y bloques de fajas: antepecho que sobresale y vidrio corrido; `p`, machones de ladrillo de piso a techo.
 function cinta(h,l,L,kd,calle,D,pral){
  const {cara,cristal,repisa,tapa}=h;if(L<2.2)return
  const a=.3,e=L-.3,faja=op.h?alfajia:muro;if(calle&&pral&&L>6)llegada(h,l,L,min(5,D),5,rgb('#4a4e51'))
  for(let p=-kd;p<pisos;p++){
   if(!p&&calle&&pral&&L>6)continue;const y=Y(p);if(p<BAJOS)repisa(MURO,faja,a-.1,e+.1,y-.25,y+.85,.25);else{cara(MURO,faja,a-.1,e+.1,y-.25,y+.85,.25);tapa(MURO,faja,a-.1,e+.1,y+.85,0,.25)}
   cristal(a,e,y+.85,y+2.4,.05,VID);if(p<BAJOS){const m=max(2,round((e-a)/2.1));for(let j=0;j<=m;j++){const s=a+(e-a)*j/m;cara('solid',oscuro,s-.03,s+.03,y+.85,y+2.4,.08)}}
  }
  if(op.p&&L>7){const m=round(L/6.5);for(let j=1;j<m;j++)cara(MURO,muro,L*j/m-.55,L*j/m+.55,-kd*PISO,tope,.3)}
 }
 // Techo a cuatro aguas, del borde al centro.
 function cuatroAguas(){
  let X=0,Z=0;const m=ring.length/2;for(let i=0;i<ring.length;i+=2){X+=ring[i]/m;Z+=ring[i+1]/m}
  if(!dentro(ring,X,Z)){planta(ring,tope,'urbano',techo);return}
  const c=[X,piso+tope+2.1,Z];for(const l of S){const q=[[l.x,piso+tope,l.z],c,[l.x+l.u*l.L,piso+tope,l.z+l.v*l.L]],N=(q[1][2]-q[0][2])*(q[2][0]-q[0][0])-(q[1][0]-q[0][0])*(q[2][2]-q[0][2]);pon('urbano',N<0?[q[2],q[1],q[0]]:q,techo.clone().multiplyScalar(.82+.09*((l.i*7)%4)),[0,-2,0,-2,0,-2])}
 }
}
// Chalé: ladrillo, techo empinado de teja quemada con el hastial a la calle, buhardilla de vidrio y garaje.
export function chale(b,n,[,op,,[x,z,w,d,t],[D,fuera]],k,altura,T,mats){
 const PIEL=mats.pielPopular?'pielPopular':LAD,co=cos(t),si=sin(t),W=w/2,H=d/2,h=2.95+(k%3)*.15,pend=1.05,cumbre=h+pend*W
 // La calle queda hacia +c.
 const al=(a,c)=>[x+a*co-c*si,z+a*si+c*co],piso=max(altura(...al(-W,H)),altura(...al(W,H)))+.12,fondo=min(altura(...al(-W,-H)),altura(...al(W,-H)),altura(...al(-W,H)),altura(...al(W,H)))-piso-.6
 const P=(a,y,c)=>{const [X,Z]=al(a,c);return [X,piso+y-altura(X,Z),Z]},rgb=c=>new T.Color(c),uv=(p,l)=>{const [c,E]=pieles[p];return PIEL===LAD?l.map(v=>v/3):l.map((v,i)=>i%2?v/E:c*128+64+v/E)}
 const muro=rgb(op.c),teja=rgb(['#c58a78','#b57c6c','#cf9482'][k%3]),madera=rgb('#5d3524'),oscuro=rgb('#292421'),lisa=n<2?'urbano':LAD,uvM=(l,i)=>n<2?l.map(()=>0).map((_,i)=>i%2?-2:0):l.map(v=>v/3)
 // Muros: frente, atrás y costados que no estén pegados.
 const cara=(m,c,q,o)=>b.face(m,q.map(p=>P(...p)),c,o)
 cara(lisa,muro,[[W,fondo,H],[W,h,H],[-W,h,H],[-W,fondo,H]],uvM([0,fondo,0,h,w,h,w,fondo]));cara(lisa,muro,[[W,h,H],[0,cumbre,H],[-W,h,H]],uvM([0,h,W,cumbre,w,h]))
 cara(lisa,muro,[[-W,fondo,-H],[-W,h,-H],[W,h,-H],[W,fondo,-H]],uvM([0,fondo,0,h,w,h,w,fondo]));cara(lisa,muro,[[-W,h,-H],[0,cumbre,-H],[W,h,-H]],uvM([0,h,W,cumbre,w,h]))
 if(fuera&1||n===2)cara(lisa,muro,[[-W,fondo,H],[-W,h,H],[-W,h,-H],[-W,fondo,-H]],uvM([0,fondo,0,h,d,h,d,fondo]))
 if(fuera&2||n===2)cara(lisa,muro,[[W,fondo,-H],[W,h,-H],[W,h,H],[W,fondo,H]],uvM([0,fondo,0,h,d,h,d,fondo]))
 const A=W+.12,B=H+.45,y0=h-pend*.12+.08,yc=cumbre+.08,l=hypot(A,yc-y0),m=n?PIEL:'urbano',u=n?uv('teja',[0,0,2*B,0,2*B,l,0,l]):[0,-2,0,-2,0,-2,0,-2],tj=n?teja:rgb('#7d4a3c')
 cara(m,tj,[[A,y0,B],[A,y0,-B],[0,yc,-B],[0,yc,B]],u);cara(m,tj,[[-A,y0,-B],[-A,y0,B],[0,yc,B],[0,yc,-B]],u)
 if(n<2)return
 const plano=[0,0,0,1,1,1,1,0],hueco=(a,e,l,t,c,o)=>cara('solid',c,[[e,l,H+o],[e,t,H+o],[a,t,H+o],[a,l,H+o]],plano),vidrio=(a,e,l,t,o)=>cara('glass',rgb('#5d6f74'),[[e,l,H+o],[e,t,H+o],[a,t,H+o],[a,l,H+o]],[k+2,-1024,k+2,-1023,k,-1023,k,-1024])
 for(const s of [1,-1]){const q=[[A*s,y0-.24,B],[0,yc-.24,B],[0,yc,B],[A*s,y0,B]];cara('solid',madera,s>0?q:q.reverse(),plano)}
 const g=min(3,w*.5);hueco(-W+.45,-W+.45+g,-.15,2.25,oscuro,.02);for(let j=0;j<4;j++)hueco(-W+.5,-W+.4+g,-.1+j*.58,.42+j*.58,madera,.04)
 hueco(W-1.75,W-.65,-.15,2.25,madera,.03);vidrio(W-1.55,W-.85,1.2,2.05,.05)
 const v=min(1.5,W*.5);hueco(-v-.1,v+.1,h-.1,h+1.6,madera,.03);vidrio(-v,-.04,h,h+1.5,.05);vidrio(.04,v,h,h+1.5,.05);if(cumbre-h>2.7){hueco(-.5,.5,h+1.75,h+2.5,madera,.03);vidrio(-.42,.42,h+1.83,h+2.42,.05)}
 // Balcón corto bajo la buhardilla.
 b.box('solid',madera,...(q=>[q[0],q[1],q[2]])(P(0,h-.2,H+.45)),2*v+.6,.12,.9,t);b.box('solid',oscuro,...P(0,h+.62,H+.86),2*v+.5,.06,.05,t);b.box('solid',oscuro,...P(0,h+.25,H+.86),2*v+.5,.05,.05,t)
 if(D>.5){const F=min(D,6),s=(a,c)=>{const [X,Z]=al(a,c);return altura(X,Z)-piso};cara('pavers',rgb('#cf9f82'),[[W-.2,s(W,H+F)+.32,H+F],[W-.2,-.1,H],[-W+.2,-.1,H],[-W+.2,s(-W,H+F)+.32,H+F]],[0,0,0,F/2.6,w/2.6,F/2.6,w/2.6,0])}
 if(k%3===0){const [X,Y0,Z]=P(W*.5,0,-H*.4);b.box(LAD,muro,X,Y0+cumbre-.2,Z,.9,2.2,.6,t)}
}
// Kiosco de ocho lados con techo verde: 0 oficina de ladrillo y vidrio, 1 cabina, 2 paradero abierto.
export function kiosco(b,n,[x,z,t,r,tipo],altura,T){
 const rgb=c=>new T.Color(c),N=8,p=(R,i)=>[x+R*cos(t+(i+.5)*2*PI/N),z+R*sin(t+(i+.5)*2*PI/N)],piso=altura(x,z)+.22,alto=tipo===1?2.35:2.65,Q=(R,i,y)=>{const [X,Z]=p(R,i);return [X,piso+y-altura(X,Z),Z]},lad=rgb('#a8553d'),verde=rgb(tipo===2?'#46524a':'#4f7a5c'),gris=rgb('#b9b8b2'),A=r*1.32,cima=alto+r*.62,uvs=[0,0,0,1,1,1,1,0]
 const cara=(m,c,R,a,e,l,h)=>b.face(m,[Q(R,e,l),Q(R,e,h),Q(R,a,h),Q(R,a,l)],c,m==='glass'?[2,-1024,2,-1023,1,-1023,1,-1024]:uvs)
 for(let i=0;i<N;i++){
  b.face(n?'solid':'urbano',[Q(A,i+1,alto-.05),[x,piso+cima-altura(x,z),z],Q(A,i,alto-.05)].reverse(),verde.clone().multiplyScalar(.86+.07*(i%3)),n?[0,0,.5,1,1,0]:[0,-2,0,-2,0,-2])
  if(n<2){if(tipo<2)cara('urbano',lad,r,i,i+1,-.6,alto);continue}
  cara('solid',rgb('#e4e1d8'),A,i,i+1,alto-.22,alto-.03);b.face('solid',[Q(A,i,alto-.2),Q(A,i+1,alto-.2),Q(r*.5,i+1,alto-.1),Q(r*.5,i,alto-.1)],rgb('#d8d4ca'),uvs)
  if(tipo<2){const puerta=i===1;cara(LAD,lad,r,i,i+1,-.6,puerta?.02:1);if(puerta)cara('solid',rgb('#3a2c22'),r,i,i+1,.02,alto-.2);else cara('glass',rgb('#5d6f74'),r,i,i+1,1,alto-.2)}
  else if(i%2)cara(LAD,lad,r*.96,i,i+1,-.5,.75),b.face(LAD,[Q(r*.96,i,-.5),Q(r*.96,i,.75),Q(r*.96,i+1,.75),Q(r*.96,i+1,-.5)],lad,uvs)
  const [X,Z]=p(r+.04,i),w=tipo===1?.14:.26;b.box(tipo===2?LAD:'solid',tipo===2?lad:gris,X,(alto-.6)/2+piso-altura(X,Z),Z,w,alto+.6,w,t+i*PI/4)
 }
 if(n&&tipo!==1){const m=[];for(let i=0;i<N;i++)m.push(Q(r+.3,i,.0));for(let i=1;i<N-1;i++)b.face('solid',[m[0],m[i+1],m[i]],rgb('#a9a69c'),[0,0,0,1,1,1])}
}
// Muro de contención bajo, de piedra o ladrillo, con su alfajía: sigue el terreno entre dos puntos.
// La piel es la sillería de las casas (`me_piedra`); si su lámina no está cargada, concreto.
const [CAPA,LADO]=pieles.me_piedra
export function contencion(b0,n,[x,z,X,Z,h,tono='#a39b8c'],altura,T,mats){
 if(n<2)return;const SILLAR='pielPopular-media',hay=!!mats?.[SILLAR],blanco=new T.Color('#ffffff'),b=hay?{face:(_,p,c,u)=>b0.face(SILLAR,p,blanco,u.map((v,i)=>v*3/LADO+(i%2?0:CAPA*128+64)))}:b0
 const L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,Q=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o],c=new T.Color(tono),t=c.clone().lerp(new T.Color('#fff'),.3),m='concretoFoto',U=[0,0,0,h/3,L/3,h/3,L/3,0]
 b.face(m,[Q(0,-.5,.16),Q(0,h,.16),Q(L,h,.16),Q(L,-.5,.16)],c,U)
 b.face(m,[Q(L,-.5,-.16),Q(L,h,-.16),Q(0,h,-.16),Q(0,-.5,-.16)],c,U);b.face(m,[Q(0,h,.16),Q(0,h,-.16),Q(L,h,-.16),Q(L,h,.16)],t,U)
 for(const [s,k] of [[0,1],[L,-1]]){const q=[Q(s,-.5,-.16),Q(s,h,-.16),Q(s,h,.16),Q(s,-.5,.16)];b.face(m,k>0?q:q.reverse(),c,U)}
}
// Las dos puntas del seto, que la pieza común deja abiertas.
function puntas(b,[x,z,X,Z,w,h],T){
 const L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,g=w/2,c=new T.Color('#4f6440'),d=c.clone().multiplyScalar(.6)
 for(const [a,e,k] of [[x,z,1],[X,Z,-1]]){const Q=(y,o)=>[a+v*o,y,e-u*o],q=[Q(.05,-g),Q(h,.06-g),Q(h,g-.06),Q(.05,g)];b.face('grass',k>0?q:q.reverse(),[d,c,c,d],[0,0,0,.2,.15,.2,.15,0])}
}
// Talanquera levantada: poste, brazo a rayas y contrapeso. `a` apunta a lo ancho del carril.
export function talanquera(b,n,[x,z,a,L],T){
 if(n<2)return;const c=c=>new T.Color(c),g=1.18,P=s=>[x+cos(a)*s*cos(g),1+s*sin(g),z+sin(a)*s*cos(g)]
 b.box('solid',c('#d8b43a'),x,.65,z,.32,1.1,.32,a);for(let i=0;i<6;i++)b.rod('solid',c(i%2?'#c33a2c':'#f2f0ea'),P(L*i/6),P(L*(i+1)/6),.045,.045,5)
}
// Farol de jardín: poste negro y linterna de cuatro vidrios (Carrera 5A, mar 2021).
export function farol(b,n,[x,z],T){
 if(n<2)return;const c=new T.Color('#1d1f20');b.rod('solid',c,[x,.2,z],[x,3.3,z],.06,.045,6)
 b.rod('solid',new T.Color('#e9e2c8'),[x,3.35,z],[x,3.75,z],.1,.17,4);b.rod('solid',c,[x,3.75,z],[x,3.95,z],.22,.03,4);b.rod('solid',c,[x,.2,z],[x,.6,z],.1,.08,6)
}
// Junta un barrio: `datos` trae edificios, reemplazos, arboles, faroles, setos, kioscos, talanqueras, muros y muebles por celda; `pasto`, el tono del piso.
export function barrio({edificios={},reemplazos={},arboles={},faroles={},setos={},kioscos={},talanqueras={},muros={},muebles={},pasto}){
 const celdas=[...new Set([edificios,reemplazos,arboles,faroles,setos,kioscos,talanqueras,muros,muebles,pasto??{}].flatMap(o=>Object.keys(o)))],quita=Object.fromEntries(Object.entries(reemplazos).map(([c,l])=>[c,new Set(l)]))
 return {celdas,sustituye:(id,c)=>!!quita[c]?.has(id),
  arboladoOnce(id,d){
   for(const a of arboles[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
   // El piso ya es pasto de ladera: la mancha de bosque encima lo repetía y en pendiente pesaba más que los edificios. En el mapa sigue saliendo.
   if(pasto&&(pasto[id]||edificios[id])){if(pasto[id])d[0].tonoPasto??=pasto[id];for(const z of d[2])if(z[2]==='ladera')z[2]='mapa'}
  },
  murosInstitucionales(id,rect){
   for(const [x,z] of faroles[id]??[])rect(x,z,.24,.24,0)
   for(const [x,z,X,Z] of muros[id]??[])rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.36,atan2(Z-z,X-x))
   for(const [tipo,x,z,a] of muebles[id]??[]){const [w,f]={banca:[1.7,.6],juego:[1.5,3]}[tipo];rect(x,z,w,f,a)}
   for(const [x,z,X,Z,w] of setos[id]??[])rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),w,atan2(Z-z,X-x))
   for(const [x,z,t,r,tipo] of kioscos[id]??[])if(tipo<2)rect(x,z,r*1.85,r*1.85,t);else for(let i=0;i<8;i++){const a=t+(i+.5)*PI/4;rect(x+r*cos(a),z+r*sin(a),.3,.3,t+i*PI/4)}
   for(const [x,z,a] of talanqueras[id]??[])rect(x,z,.34,.34,a)
  },
  *dibujar(b,t,n,d,altura,T,mats){
   const l=edificios[t.id]??[];for(let i=0;i<l.length;i++){construir(b,n,l[i],i,altura,T,mats);if(i%4===3)yield}
   for(const k of kioscos[t.id]??[])kiosco(b,n,k,altura,T)
   for(const q of talanqueras[t.id]??[])talanquera(b,n,q,T)
   for(const f of faroles[t.id]??[])farol(b,n,f,T)
   for(const m of muros[t.id]??[])contencion(b,n,m,altura,T,mats)
   yield* dibujarParques(b,t.id,n,altura,muebles[t.id]??[])
   if(n)for(const s of setos[t.id]??[]){seto(b,T,mats,...s,'#7f9a68');if(n===2)puntas(b,s,T)}
  }}
}
