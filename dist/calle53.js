// Calle 53, de la Carrera 7 a Álamos: los frentes que se reconocen, la estación de la 21 y el separador con el acabado de
// cada tramo. Usa el dibujante de la Carrera 13 (chapineroTrece.js) y las piezas de la Calle 63 (calle63.js) con la ficha
// vista en la calle (calle53Datos.js). Sin materiales ni texturas nuevas. El detalle va sólo de cerca.
import {dibujarPredios,deFila} from './chapineroTrece.js'
import {marca,vano,rejas,liso,asfaltar} from './calle63.js'
import {vistos,estacion} from './calle53Datos.js'
import {islas,eje,sueltos,pasto,copas} from './calle53Separador.js'
import './calle53Marcas.js'
const {min,max,round,floor,hypot,abs,cos,sin,PI}=Math,PB=3.45,PISO=2.8,L4=[0,0,0,1,1,1,1,0],piso=k=>PB+(k-1)*PISO
const L3=[0,0,.5,1,1,0]
// Cinta de vidrio de un piso con sus parteluces; éstos, sólo en los pisos bajos.
const cinta=(h,rgb,a,e,k,o=.03,c='#c9c8c2',paso=1.6,l=1.05,t=2.45)=>{const y=piso(k);h.cristal(a,e,y+l,y+t,o);if(k<4)rejas(h,rgb,a,e,y+l,y+t,c,paso,o+.03)}
// Medio punto: abanico de ocho gajos con su centro en (s, y).
const arco=(q,c,s,y,r,o,m=8)=>{for(let i=0;i<m;i++){const a=PI*i/m,e=PI*(i+1)/m;q.pon('solid',[q.h.P(s+r*cos(e),y+r*sin(e),o),q.h.P(s,y,o),q.h.P(s+r*cos(a),y+r*sin(a),o)],c,L3)}}
const MODELOS={
 // Carrera 9: base púrpura con mural y cuerpo blanco de ventana corrida bajo una claraboya curva.
 purpura:{lejos:'#c9c2cc',uso:2,entero:true,franja:'#8a3f86',frente(q){
  const {h,l:{L},rgb,tope,f}=q,T=piso(2)+.3;h.cara('panete',rgb('#8a3f86'),0,L,-1.5,T);h.cara('panete',rgb('#efeeeb'),0,L,T,tope);if(L<4)return
  const [m,g]=vano(L,4.4);for(let j=0;j<m;j++)for(const y of [.35,2.9])h.poner('bca_q'+((j*3+(y>1?2:0))%8),(j+.5)*g,y,.03,g-.3,2.4)
  for(let k=2;k<f.p;k++)cinta(h,rgb,.8,L-.8,k);h.cara('solid',rgb('#5a3f95'),0,.8,T,tope,.03)
  const P=i=>[L*i/6,tope+1.7*sin(PI*i/6)];for(let i=0;i<6;i++){const [a,y]=P(i),[e,Y]=P(i+1);q.pon('glass',[h.P(a,tope,-.2),h.P(a,y,-.2),h.P(e,Y,-.2),h.P(e,tope,-.2)],rgb('#66787e'),[1,-1024,1,-1023,0,-1023,0,-1024])}
 },costado({h,l:{L},rgb}){h.cara('panete',rgb('#8a3f86'),0,L,0,piso(2)+.3,.03)}},
 // Davivienda de la 13: dos pisos de lámina gris sobre zócalo oscuro.
 davivienda:{lejos:'#a9adb0',uso:3,entero:true,franja:'#3a3d42',frente(q){
  const {h,l:{L},rgb,tope}=q;h.cara('solid',rgb('#aeb2b5'),0,L,-1.5,tope+.5);h.cara('solid',rgb('#33363b'),0,L,-1,3.3,.03);if(L<5)return
  const [m,g]=vano(L,3.4);for(let j=0;j<m;j++)if((j*3+1)%4)h.cristal(j*g+.4,(j+1)*g-.4,.4,2.7,.05)
  for(let j=1;j<m;j++)h.cara('solid',rgb('#8f9497'),j*g-.03,j*g+.03,3.3,tope+.4,.02);h.cara('solid',rgb('#8f9497'),0,L,5,5.05,.02)
  h.cajon(0,L,3.25,3.42,.45,rgb('#c9cccd'));h.cajon(0,L,tope+.35,tope+.55,.15,rgb('#8f9497'));marca(q,'davivienda53',L*.5,3.75,min(9,L-1.5),1,.05)
 }},
 // Torre de la 13: ladrillo con cajones de concreto volados sobre un basamento oscuro de dos pisos.
 cajones:{lejos:'#a3705c',uso:2,entero:true,franja:'#2c2c2e',frente({h,l:{L},rgb,tope,f}){
  const conc=rgb('#b9b1a4'),B=piso(2);h.cara('panete',rgb('#2f2e2f'),0,L,-1.5,B);h.cara('tolete',rgb('#e6b29c'),0,L,B,tope);if(L<4)return
  const [n,w]=vano(L,4.6);for(let j=0;j<n;j++)h.cristal(j*w+.5,(j+1)*w-.5,.3,2.9,.04)
  h.cajon(-.2,L+.2,3.1,3.5,1.9,conc);h.cajon(0,L,B-.9,B+.5,1.2,conc)
  const [m,g]=vano(L,4.1);for(let k=3;k<f.p;k++)for(let j=0;j<m;j++){const a=j*g+.55,e=(j+1)*g-.55,y=piso(k);h.cristal(a+.1,e-.1,y+.9,y+2.4,.04);h.cajon(a,e,y,y+.95,1.05,conc)}
  h.cajon(0,L,tope-.1,tope+.5,.3,conc)
 }},
 // UNAD: cintas de tablilla clara y vidrio, y el tablero azul de lado a lado.
 unad:{lejos:'#b9a48c',uso:2,entero:true,franja:'#1f3f8f',frente(q){
  const {h,l:{L},rgb,tope,f}=q;h.cara('tolete',rgb('#f3dcc2'),0,L,-1.5,tope);if(L<4)return
  for(let k=1;k<f.p;k++){cinta(h,rgb,.2,L-.2,k,.03,'#8f8a80',1.5);h.cajon(0,L,piso(k)+.92,piso(k)+1.05,.12,rgb('#cbb89c'))}
  h.cristal(.6,L*.42,.35,2.7,.04);h.cajon(L*.5,L*.72,.05,2.8,.04,rgb('#3a2f2a'));h.cajon(L*.76,L-.4,.05,2.8,.04,rgb('#2c2e30'))
  h.cajon(0,L,2.95,4.15,.3,rgb('#1f3f8f'));marca(q,'unad',L-3.2,3.1,3.8,.8,.32);h.cara('solid',rgb('#dfe6f2'),1,L*.5,3.4,3.5,.32)
 }},
 // Comercio de la 15: dos cuerpos de ladrillo con dos cintas de vidrio y un patio de balcones entre ellos.
 tellenzi:{lejos:'#a86a50',uso:2,frente(q){
  const {h,l:{L},rgb,tope,pon,manda}=q,lad=rgb('#eeb094'),B=PB+1.9
  h.cara('tolete',lad,0,L,PB,tope);if(L<12){for(const k of [2,3])cinta(h,rgb,.4,L-.4,k,.03,'#8f9ba0',2.2,.5,2);return}
  const [m,g]=vano(L,3.6);for(let j=0;j<m;j++)h.cristal(j*g+.5,(j+1)*g-.5,PB+.2,B-.3,.04)
  const cuerpos=manda?[[0,L*.5],[L*.62,L]]:[[0,L]]
  for(const [a,e] of cuerpos){h.cara('tolete',lad,a,e,B,tope+.4,1)
   for(const s of [a,e])for(const p of [[h.P(s,B,0),h.P(s,tope+.4,0),h.P(s,tope+.4,1),h.P(s,B,1)]])pon('solid',s===a?p:p.reverse(),rgb('#8a4a36'),L4)
   pon('solid',[h.P(a,B,0),h.P(a,B,1),h.P(e,B,1),h.P(e,B,0)],rgb('#7a5a4a'),L4);pon('solid',[h.P(a,tope+.4,1),h.P(a,tope+.4,0),h.P(e,tope+.4,0),h.P(e,tope+.4,1)],rgb('#a86a50'),L4)
   for(const y of [B+1.1,B+3.9]){h.cristal(a+.2,e-.2,y,y+1.5,1.04);rejas(h,rgb,a+.2,e-.2,y,y+1.5,'#8f9ba0',2.2,1.07)}}
  if(!manda)return
  const a=L*.5,e=L*.62;h.cara('solid',rgb('#4a2f2a'),a,e,PB,tope,.04);for(const k of [2,3]){h.cajon(a,e,piso(k)-.1,piso(k)+.1,.8,rgb('#8a4a36'));for(const y of [.5,.95])h.cara('solid',rgb('#c9c8c2'),a,e,piso(k)+y,piso(k)+y+.05,.82)}
  h.cara('solid',rgb('#eceae4'),L*.27-2.4,L*.27+2.4,B+1.15,B+2.55,1.08);marca(q,'tellenzi',L*.27,B+1.35,4.2,1.1,1.1)
 }},
 // Chopinar: casa negra de techos rojos en punta con el tablero rojo de lado a lado.
 chopinar:{lejos:'#5a2a2c',uso:3,entero:true,franja:'#c8242e',frente(q){
  const {h,l:{L},rgb,pon,manda}=q,neg=rgb('#1d1c1d'),rojo=rgb('#c23a44');h.cara('panete',neg,0,L,-1.5,4.3)
  h.cajon(0,L,2.95,3.95,.35,rgb('#c8242e'));if(L<4)return
  const [m,g]=vano(L,2.4);for(let j=0;j<m;j++){h.cajon(j*g+.15,(j+1)*g-.15,.1,2.8,.06,rgb('#2b2a2b'));for(const y of [.7,1.3,1.9])h.cara('solid',rgb('#4a4646'),j*g+.3,(j+1)*g-.3,y,y+.06,.08)}
  marca(q,'chopinar',manda?2.6:L/2,3.1,min(4.4,L-.8),.7,.37)
  // Cada hastial: vidrio oscuro, aleros negros y los dos faldones hacia atrás.
  for(const [a,e,Y] of manda?[[.1,5.4,8.6],[6.4,9.8,6.9],[10.4,min(L,13.6),6.3]]:[[.3,L-.3,7.6]]){
   const s=(a+e)/2,F=-5;pon('glass',[h.P(a,4,.1),h.P(s,Y,.1),h.P(e,4,.1)],rgb('#4a5458'),[1,-1024,.5,-1023,0,-1024]);h.cara('solid',neg,s-.06,s+.06,4,Y,.13)
   for(const [p,d] of [[a,1],[e,-1]]){const A=[h.P(p-d*.35,3.9,.5),h.P(s,Y+.25,.5),h.P(s,Y+.25,F),h.P(p-d*.35,3.9,F)];pon('solid',d>0?A.reverse():A,rojo,L4)
    const B=[h.P(p-d*.35,3.75,.52),h.P(p-d*.35,4.15,.52),h.P(s,Y+.35,.52),h.P(s,Y-.05,.52)];pon('solid',d>0?B:B.reverse(),neg,L4)}}
 }},
 // Verde con torreones: pañete verde, marcos blancos y una torre redonda de ladrillo en cada esquina.
 torreones:{lejos:'#7f9a5e',uso:0,frente(q){
  const {h,l:{L},rgb,tope,pon,f}=q,bl=rgb('#eceae4'),lad=rgb('#8a5a46');h.cara('panete',rgb('#6fae4a'),0,L,PB,tope);if(L<6)return
  const [m,g]=vano(L-3,2.6);for(let k=1;k<f.p;k++)for(let j=0;j<m;j++){const s=1.5+(j+.5)*g,y=piso(k);h.cara('solid',bl,s-.95,s+.95,y+.35,y+2.45,.03);h.cristal(s-.78,s+.78,y+.5,y+2.3,.05);if(k>1)rejas(h,rgb,s-.9,s+.9,y+.3,y+1,'#2b2d30',.45,.3)}
  h.cajon(0,L,tope-.05,tope+.12,.25,bl);rejas(h,rgb,1.4,L-1.4,tope+.12,tope+.8,'#eceae4',.5,.15);h.cara('solid',bl,1.4,L-1.4,tope+.8,tope+.92,.16)
  for(const s of [1.1,L-1.1]){const R=1.15,V=i=>[s-R*cos(PI*i/5),R*sin(PI*i/5)]
   for(let i=0;i<5;i++){const [a,o]=V(i),[e,O]=V(i+1);pon('solid',[h.P(a,PB-.1,o),h.P(a,tope+1.6,o),h.P(e,tope+1.6,O),h.P(e,PB-.1,O)],lad.clone().multiplyScalar(.85+.1*i%.3),L4)}
   for(const y of [PB-.1,piso(3)-.1,tope+1.45])h.cajon(s-1.2,s+1.2,y,y+.16,1.2,bl);for(let k=1;k<f.p;k++){h.cara('solid',rgb('#23282b'),s-.4,s+.4,piso(k)+.5,piso(k)+1.9,1.17);arco(q,rgb('#23282b'),s,piso(k)+1.9,.4,1.17,5)}}
 }},
 // La casa del reloj: vitrinas entre celosías blancas, balaustrada, mansarda roja con buhardas y la torre del reloj.
 relojera:{lejos:'#b98f88',uso:3,franja:'#8f2f36',frente(q){
  const {h,l:{L},rgb,pon}=q,bl=rgb('#eceae4'),rojo=rgb('#b03a42'),T=piso(3);h.cara('panete',rgb('#5a4a48'),0,L,PB,T)
  const [m,g]=vano(L,3.2);if(L>2)for(const k of [1,2])for(let j=0;j<m;j++){const a=j*g+.25,e=(j+1)*g-.25,y=piso(k);h.cristal(a,e,y+.5,y+2.5,.04);h.cara('solid',rgb('#3f8fb8'),a,e,y+.12,y+.4,.05);for(const s of [a+.05,a+.4,e-.4,e-.05])h.cara('solid',bl,s-.03,s+.03,y+.5,y+2.5,.07);for(const t of [1,1.5,2])for(const [s,w] of [[a,a+.45],[e-.45,e]])h.cara('solid',bl,s,w,y+t-.02,y+t+.02,.07)}
  h.cajon(0,L,T-.12,T+.15,.45,bl);if(L>3){rejas(h,rgb,.1,L-.1,T+.15,T+.8,'#eceae4',.42,.4);h.cajon(0,L,T+.8,T+.95,.48,bl,.3)}
  pon('solid',[h.P(0,T+.1,.12),h.P(0,T+3.3,-.02),h.P(L,T+3.3,-.02),h.P(L,T+.1,.12)],rojo,L4);h.cajon(0,L,T+3.25,T+3.45,.12,rgb('#8f2f36'))
  if(L>6)for(let s=2.4;s<L-1.5;s+=4.4){h.cajon(s-.8,s+.8,T+.9,T+1.9,.3,bl);arco(q,bl,s,T+1.9,.85,.3);h.cara('solid',rgb('#3a464b'),s-.6,s+.6,T+1,T+1.9,.33);arco(q,rgb('#3a464b'),s,T+1.9,.62,.33);h.cara('solid',bl,s-.03,s+.03,T+1,T+2.5,.36)}
 },torre({n,lado,rgb,pon}){
  // Torre sobre la esquina de la 17: cuatro caras con esfera, vanos en arco y chapitel.
  const c=[178.1,4396.4],R=1.35,w=.956,k=-.294,V=(a,d)=>[c[0]+a*w-d*k,c[1]+a*k+d*w],e=[V(-R,-R),V(R,-R),V(R,R),V(-R,R)],bl=rgb('#eceae4'),Y=9
  for(let i=0;i<4;i++){const [x,z]=e[i],[X,Z]=e[(i+1)%4],L=2*R,h=lado({x,z,u:(X-x)/L,v:(Z-z)/L}),q={h,pon};h.cara('solid',bl,0,L,Y,Y+6.9)
   if(n){h.cara('solid',rgb('#4a5054'),R-.7,R+.7,Y+5.2,Y+6.3,.03);arco(q,rgb('#4a5054'),R,Y+6.3,.7,.03,6);h.cajon(-.15,L+.15,Y+4.9,Y+5.05,.15,bl);h.cajon(-.2,L+.2,Y+7,Y+7.2,.2,bl)
    for(const [r,col,o] of [[.72,'#3a3c40',.05],[.62,'#f4f3ee',.07]])for(const f of [1,-1]){const m=6;for(let j=0;j<m;j++){const a=f*PI*j/m,b=f*PI*(j+1)/m,p=[h.P(R+r*cos(b),Y+4+r*sin(b),o),h.P(R,Y+4,o),h.P(R+r*cos(a),Y+4+r*sin(a),o)];pon('solid',f>0?p:p.reverse(),rgb(col),L3)}}
    h.cara('solid',rgb('#1b1c1e'),R-.03,R+.03,Y+4,Y+4.5,.09);h.cara('solid',rgb('#1b1c1e'),R-.36,R,Y+3.97,Y+4.03,.09)}
   pon('solid',[h.P(-.25,Y+7.1,.25),h.P(R,Y+10,-R),h.P(L+.25,Y+7.1,.25)],rgb('#b03a42'),L3)}
 }},
 // Azul con pilastras de tablilla, entrepiso de vidrio y la escalera de caracol del local.
 caracol:{lejos:'#5a6470',uso:0,entero:true,franja:'#23303f',frente(q){
  const {h,l:{L},rgb,tope,f,manda,pon,letrero}=q,az=rgb('#2c4866'),tab=rgb('#f3d9b0');h.cara('panete',az,0,L,PB-.3,tope)
  if(L>4){const [m,g]=vano(L,5.4);for(let j=0;j<=m;j++){const s=min(L-.75,max(.75,j*g));h.cara('tolete',tab,s-.75,s+.75,piso(2)-.1,tope,.12);for(let k=2;k<f.p;k++)h.cara('solid',rgb('#26343f'),s-.28,s+.28,piso(k)+1.3,piso(k)+1.9,.14)}
   for(let k=2;k<f.p;k++)for(let j=0;j<m;j++)cinta(h,rgb,j*g+.95,(j+1)*g-.95,k,.04,'#d6d9da',1.3,.95,2.4)
   h.cristal(.4,L-.4,PB+.35,PB+2.3,.05);rejas(h,rgb,.4,L-.4,PB+.35,PB+2.3,'#d6d9da',2,.08)}
  if(!manda||L<16){h.cara('panete',az,0,L,-1.5,PB-.3);if(L>4)h.cristal(.6,L-.6,.4,2.6,.03);return}
  // La planta baja se abre: hueco de 2,4 m de fondo con la escalera; a los lados, locales.
  const a=L-9.5,e=L-1,F=-2.4,osc=rgb('#26282b');for(const [s,t] of [[0,a],[e,L]])h.cara('panete',az,s,t,-1.5,PB-.3)
  h.cara('panete',rgb('#7a8088'),a,e,-1.5,PB-.3,F);h.cristal(a+.3,a+4,.2,2.8,F+.04);pon('solid',[h.P(a,-.4,F),h.P(a,PB-.3,F),h.P(a,PB-.3,0),h.P(a,-.4,0)],az,L4);pon('solid',[h.P(e,-.4,0),h.P(e,PB-.3,0),h.P(e,PB-.3,F),h.P(e,-.4,F)],az,L4)
  pon('solid',[h.P(a,PB-.3,F),h.P(a,PB-.3,0),h.P(e,PB-.3,0),h.P(e,PB-.3,F)],rgb('#8f9294'),L4);pon('solid',[h.P(a,.12,0),h.P(a,.12,F),h.P(e,.12,F),h.P(e,.12,0)],rgb('#9a5a48'),L4)
  const cs=a+5.6,co=-1.2;h.cajon(cs-.08,cs+.08,0,PB-.3,co+.08,osc,co-.08);for(let i=0;i<13;i++){const t=i*.42,V=(r,b)=>[cs+r*cos(b),co+r*sin(b)],[A,O]=V(1.05,t),[B,Q]=V(1.05,t+.42),y=.3+i*.22,p=[h.P(cs,y,co),h.P(A,y,O),h.P(B,y,Q)];pon('solid',p,rgb('#3f5a78'),L3);pon('solid',[p[2],p[1],p[0]],rgb('#3f5a78'),L3);const r=[h.P(A,y,O),h.P(A,y+.95,O),h.P(B,y+.95,Q),h.P(B,y,Q)];if(i%2)pon('solid',r,osc,L4);else pon('solid',[...r].reverse(),osc,L4)}
  const [m,g]=vano(a,4);for(let j=0;j<m;j++){h.cristal(j*g+.3,(j+1)*g-.3,.35,2.5,.03);letrero(h,j?['Regalos','#1f4a40','#d8b46a']:['Romulo','#d8542c','#f4f3ee'],(j+.5)*g,2.55,g-.4,.62)}
 }},
 // Ladrillo de remate curvo con dos ventanales negros sobre cortinas pintadas.
 curvo:{lejos:'#9a5f4c',uso:3,entero:true,franja:'#7f8790',frente({h,l:{L},rgb,tope,pon}){
  const lad=rgb('#e6a68e');h.cara('tolete',lad,0,L,-1.5,tope);if(L<4)return
  const [m,g]=vano(L,5.6);for(let j=0;j<m;j++){const a=j*g+.35,e=(j+1)*g-.35;h.cajon(a,e,3.55,5.95,.25,rgb('#1d1e20'));h.cristal(a+.12,e-.12,3.7,5.8,.28);h.poner('c2',(j+.5)*g,.05,.03,g-.7,2.6);h.poner('bca_q'+(j*3+1),(j+.5)*g,.35,.05,g-.8,2.1)}
  h.cajon(0,L,2.75,3.4,.1,rgb('#c2a27c'));const N=10,Y=i=>tope+.15+.95*sin(PI*i/N)**2;for(let i=0;i<N;i++){const a=L*i/N,e=L*(i+1)/N;pon('solid',[h.P(a,tope-.02,0),h.P(a,Y(i),0),h.P(e,Y(i+1),0),h.P(e,tope-.02,0)],rgb('#a85f48'),L4);pon('solid',[h.P(a,Y(i)-.16,.12),h.P(a,Y(i),.12),h.P(e,Y(i+1),.12),h.P(e,Y(i+1)-.16,.12)],rgb('#8a4a38'),L4)}
 }},
 // BBVA de la 21: blanco con fajas azules y zócalo de granito.
 bbva:{lejos:'#d6d7d8',uso:2,entero:true,franja:'#e4e4e2',frente(q){
  const {h,l:{L},rgb,tope}=q,az=rgb('#0c2f7c');h.cara('panete',rgb('#ececea'),0,L,-1.5,tope+.3);if(L<3)return
  const [m,g]=vano(L,4.4);for(let j=0;j<m;j++){const a=j*g+.45,e=(j+1)*g-.45;h.cristal(a,e,3,4.2,.03);h.cristal(a,e,5.1,tope-.3,.03)}
  h.cara('an_granito',rgb('#8f8a86'),0,L,-1.5,.55,.03);h.cajon(0,L,4.3,5,.14,az);h.cajon(0,L,tope+.2,tope+.45,.5,rgb('#8f9294'));marca(q,'bbva',L*.5,4.38,2.6,.52,.16)
 }},
 // Reja naranja de ocho pisos con vidrio oscuro.
 naranja:{lejos:'#a8553a',uso:2,entero:true,franja:'#d8dad8',frente({h,l:{L},rgb,tope,f}){
  h.cara('panete',rgb('#dedfdc'),0,L,-1.5,PB);h.cara('solid',rgb('#e0642e'),0,L,PB,tope+.5);if(L<3)return
  const [n,w]=vano(L,3);for(let j=0;j<n;j++)h.cristal(j*w+.3,(j+1)*w-.3,.3,2.7,.03);const [m,g]=vano(L,2.5);for(let k=1;k<f.p;k++)for(let j=0;j<m;j++)h.cristal(j*g+.3,(j+1)*g-.3,piso(k)+.45,piso(k)+2.55,.04)
  h.cajon(0,L,PB-.2,PB+.15,.7,rgb('#8f9294'))
 },costado({h,l:{L},rgb,tope,f}){h.cara('solid',rgb('#d9622e'),0,L,PB,tope,.03);if(L>8){const [m,g]=vano(L,3);for(let k=1;k<f.p;k++)for(let j=0;j<m;j++)h.cristal(j*g+.4,(j+1)*g-.4,piso(k)+.45,piso(k)+2.55,.05)}}},
 // Ladrillo con dos miradores de marco claro y la franja de rejillas sobre los locales pintados.
 mirador:{lejos:'#9a614c',uso:0,frente({h,l:{L},rgb,tope,f}){
  h.cara('tolete',rgb('#e6a88c'),0,L,PB,tope);if(L<5)return
  h.cajon(.3,L-.3,PB+.15,PB+1.15,.25,rgb('#a9a79f'));const [m,g]=vano(L-1,2.1);for(let j=0;j<m;j++)h.cara('solid',rgb('#3a3c3e'),.5+j*g+.12,.5+(j+1)*g-.12,PB+.3,PB+1,.27)
  const [n,w]=vano(L,5.6);for(let k=2;k<f.p;k++)for(let j=0;j<n;j++){const s=(j+.5)*w,y=piso(k);if(j%2){h.cajon(s-1.9,s+1.9,y+.35,y+.6,.75,rgb('#a5654a'));h.cajon(s-1.9,s+1.9,y+.6,y+2.3,.7,rgb('#e4e2dc'));h.cristal(s-1.78,s+1.78,y+.75,y+2.15,.73)}else{h.cara('solid',rgb('#dcdad4'),s-1.9,s+1.9,y+.75,y+2.35,.02);h.cristal(s-1.75,s+1.75,y+.88,y+2.22,.04)}}
  h.cajon(0,L,tope-.7,tope+.25,.45,rgb('#8f8d86'))
 }},
 // Esquina de la 24: dos pisos de vidrio con franja naranja sobre la librería de alero rojo.
 libreria:{lejos:'#a9b3b0',uso:2,entero:true,franja:'#7a2a30',frente({h,l:{L},rgb,tope}){
  h.cara('panete',rgb('#7a2a30'),0,L,-1.5,PB);h.cara('solid',rgb('#dfe3e0'),0,L,PB,tope);if(L<3)return
  const [m,g]=vano(L,2.8);for(let j=0;j<m;j++)h.poner('ca_estantes',(j+.5)*g,.15,.03,g-.25,2.3)
  h.cajon(-.1,L+.1,PB-.35,PB+.05,1.3,rgb('#8c2f34'));for(const [l,t] of [[PB+.45,PB+2.5],[PB+3.4,PB+5.2]]){h.cristal(.1,L-.1,l,t,.04);rejas(h,rgb,.1,L-.1,l,t,'#eceeec',1.5,.07)}
  h.cajon(0,L,PB+2.6,PB+3.3,.12,rgb('#e0602c'));h.cajon(0,L,tope-.1,tope+.4,.1,rgb('#c9ccc8'))
 }},
 // AV Villas de la 24: pilastras de piedra, vidrio al fondo y la cinta roja en el remate.
 villas:{lejos:'#c4bfb4',uso:2,entero:true,franja:'#8f9294',frente(q){
  const {h,l:{L},rgb,tope,manda}=q,pie=rgb('#d9d4c9');h.cara('panete',rgb('#8a8c8c'),0,L,-1.5,tope);const [m,g]=vano(L,3.4)
  if(L>3)for(let j=0;j<m;j++){const a=j*g+.6,e=(j+1)*g-.6;h.cristal(a,e,.5,2.7,.03);for(const k of [1,2])h.cristal(a,e,piso(k)+.6,piso(k)+2.3,.03)}
  for(let j=0;j<=m;j++){const a=max(0,j*g-.6),e=min(L,j*g+.6);if(e-a>.2)h.cajon(a,e,-1.5,tope-.3,.4,pie,0,{sube:false,bajo:false})}
  h.cajon(-.02,L+.02,tope-1.1,tope-.1,.5,rgb('#c8202c'));h.cajon(-.05,L+.05,tope-.1,tope+.35,.55,rgb('#8f9294'));if(L>5&&manda){h.cajon(L/2-1.7,L/2+1.7,2.8,3.6,.5,rgb('#c8202c'));marca(q,'avvillas',L/2,2.93,3,.55,.52);marca(q,'avvillas',L/2,tope-.92,3.6,.62,.52)}
 }},
 // Academia de baile de la 25: tres pisos de vidrio negro sobre locales rojos.
 baile:{lejos:'#3a4043',uso:2,franja:'#c8282c',frente(q){
  const {h,l:{L},rgb,tope,f}=q,neg=rgb('#17181a');h.cara('panete',neg,0,L,PB,tope+.2);for(let k=1;k<f.p;k++){h.cristal(.35,L-.35,piso(k)+.5,piso(k)+2.35,.05);rejas(h,rgb,.35,L-.35,piso(k)+.5,piso(k)+2.35,'#17181a',1.9,.08)}
  h.cajon(0,L,tope+.05,tope+.3,.2,neg);if(L>6)marca(q,'academia',L/2,piso(2)-.25,L-2,.62,.1)
 }},
 // Calimío de la 27: ladrillo de dos pisos con ventanales de marco claro, tableros naranja y un cuerpo retirado en la azotea.
 calimio:{lejos:'#a87a66',uso:3,entero:true,franja:'#e8622c',frente(q){
  const {h,l:{L},rgb,tope}=q;h.cara('tolete',rgb('#e9b9a2'),0,L,-1.5,tope);if(L<4)return
  const [m,g]=vano(L,4.4);for(let j=0;j<m;j++){const a=j*g+.6,e=(j+1)*g-.6;for(const [l,t] of [[.2,2.9],[4.2,tope-.35]]){h.cara('solid',rgb('#e4e2dc'),a-.12,e+.12,l-.1,t+.12,.03);h.cristal(a,e,l,t,.05);rejas(h,rgb,a,e,l,t,'#e4e2dc',1,.07)}}
  h.cajon(-.1,L+.1,tope-.1,tope+.35,.4,rgb('#d2cabb'));const w=min(6.4,L-1);h.cajon(L/2-w/2,L/2+w/2,3.05,4.1,.25,rgb('#e8622c'));marca(q,'calimio',L/2,3.18,w-1,.78,.27)
 },torre({n,lado,rgb}){const c=[-581.2,4670.4],w=.29,k=.957,V=(a,d)=>[c[0]+a*w-d*k,c[1]+a*k+d*w],e=[V(-6.5,-3.6),V(6.5,-3.6),V(6.5,3.6),V(-6.5,3.6)]
  for(let i=0;i<4;i++){const [x,z]=e[i],[X,Z]=e[(i+1)%4],L=hypot(X-x,Z-z),h=lado({x,z,u:(X-x)/L,v:(Z-z)/L});h.cara('solid',rgb('#9a5f4c'),0,L,6,8.9);if(n>1)h.cristal(.8,L-.8,7,8.3,.03)}
  const h=lado({x:e[0][0],z:e[0][1],u:w,v:k});h.cajon(-.2,13.2,8.85,9.05,.2,rgb('#8f8a80'),-7.4)}},
 // Areio: tablero rojo de lado a lado sobre dos cortinas con mural.
 areio:{lejos:'#b8242c',uso:3,entero:true,franja:'#2b2c2f',frente(q){
  const {h,l:{L},rgb,tope}=q;h.cara('panete',rgb('#2b2c2f'),0,L,-1.5,tope);if(L<4)return
  h.cajon(0,L,PB-.3,tope+.7,.4,rgb('#d8202a'));marca(q,'areio',L/2,PB+1,L*.5,1.2,.42);const [m,g]=vano(L,4.6);for(let j=0;j<m;j++)h.poner('bca_q'+(j*2+1),(j+.5)*g,.1,.04,g-.5,2.7)
 }},
 // Mantra Club: caja negra de paneles sobre la terraza de sombrillas verdes.
 mantra:{lejos:'#3a3d3c',uso:3,entero:true,franja:'#6a4a30',frente(q){
  const {h,l:{L},rgb,tope,pon,manda}=q,neg=rgb('#1c1d1f'),T=tope+1.2;h.cara('panete',rgb('#3a2a20'),0,L,-1.5,PB+.2);if(L<5||!manda){h.cara('solid',neg,0,L,PB+.2,T);return}
  h.cajon(.3,L-.3,2.75,3.5,.12,rgb('#a8744a'));h.cajon(0,L,PB+.2,T,.5,neg);for(const y of [PB+1.5,PB+2.8])h.cara('solid',rgb('#4a4d50'),0,L,y-.02,y+.02,.51);const [m,g]=vano(L,2);for(let j=1;j<m;j++)h.cara('solid',rgb('#4a4d50'),j*g-.02,j*g+.02,PB+.2,T,.51)
  marca(q,'sol',L-1.3,PB+.8,1.9,1.9,.53);marca(q,'mantra',(L-2.4)/2,PB+1.1,L-3,1.4,.53)
  for(const s of [L*.2,L*.5,L*.8]){h.cajon(s-.9,s+.9,.05,.6,2.3,rgb('#b5ab90'),1.7);h.cajon(s-.85,s+.85,.6,1.1,2.25,rgb('#4f7a3a'),1.75,{bajo:false})
   if(s!==L*.5){const o=1,R=1.15;h.cajon(s-.03,s+.03,.1,2.6,o+.03,rgb('#3a3c40'),o-.03,{sube:false,bajo:false});const e=[[s-R,o-.9],[s+R,o-.9],[s+R,o+R],[s-R,o+R]];for(let i=0;i<4;i++){const [a,b]=e[i],[c,d]=e[(i+1)%4],p=[h.P(a,2.25,b),h.P(s,2.8,o),h.P(c,2.25,d)];pon('solid',p,rgb('#1f6a48'),L3);pon('solid',[p[2],p[1],p[0]],rgb('#1a5238'),L3)}}}
 }},
 // Normandía, 70D: ladrillo con el arco del último piso y ventanas entre machones.
 arco:{lejos:'#a8674c',uso:2,frente(q){
  const {h,l:{L},rgb,tope,f}=q,c=rgb('#dcd3c2');h.cara('tolete',rgb('#f0b896'),0,L,PB,tope);if(L<6)return
  const w=L/3;for(let k=1;k<f.p;k++)for(let j=0;j<3;j++){const s=(j+.5)*w,y=piso(k);if(j===1&&k===f.p-1){h.cara('solid',c,s-1.35,s+1.35,y+.3,y+1.1,.03);h.cara('solid',rgb('#23282b'),s-1.3,s+1.3,y+1.1,y+1.6,.04);arco(q,rgb('#8a4a36'),s,y+1.55,1.55,.03);arco(q,rgb('#23282b'),s,y+1.55,1.3,.05);continue}
   const a=k===1?.35:1.05;h.cristal(s-1.4,s+1.4,y+a,y+2.35,.04);rejas(h,rgb,s-1.4,s+1.4,y+a,y+2.35,'#3a3d40',.95,.06);if(k>1)h.cara('solid',c,s-1.4,s+1.4,y+.35,y+1,.03)}
  h.cajon(0,L,tope-.05,tope+.12,.12,rgb('#8a4a36'))
 }}
}
const tabla={}
for(const [c,l] of Object.entries(vistos))for(const [id,fila] of Object.entries(l)){const f=deFila(fila);f.modelo=MODELOS[f.op.m]??(f.op.costado?liso(f.op.costado):undefined);(tabla[c]??={})[id]=f}
export const predios=tabla
export const sustituye=(id,celda)=>!!tabla[celda]?.[id]||estacion.ids.includes(id)

// --- Separador ---
const cajas=islas.map(([,r])=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<r.length;i+=2){a=min(a,r[i]);b=max(b,r[i]);c=min(c,r[i+1]);d=max(d,r[i+1])}return [a,b,c,d]})
function franja(){const s=new Set;for(const [,r] of islas)for(let i=0;i<r.length;i+=2)s.add(floor((r[i]+128)/256)+'_'+floor((r[i+1]+243)/256));for(const e of eje)if(e)for(const k of [-1,1])s.add(floor((e[0]+128)/256)+'_'+floor((e[1]+k*e[2]+243)/256));return s}
export const celdas53=[...new Set([...Object.keys(tabla),...Object.keys(pasto),...Object.keys(copas),estacion.celda,...franja()])]
function dentro(r,x,z){let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const a=r[i],c=r[i+1],e=r[j],g=r[j+1];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
const isla=(x,z)=>{for(let i=0;i<islas.length;i++){const [a,b,c,d]=cajas[i];if(x>=a&&x<=b&&z>=c&&z<=d&&dentro(islas[i][1],x,z))return islas[i]}}
// Lo pregunta ciudad.js por cada losa del borde: medio ancho del separador en ese punto; negativo donde el piso es duro.
export function separadorVerde(x,z){
 const s=isla(x,z);if(!s)return 0
 // Ancho sobre la vertical, por los dos cruces que encierran el punto; el contorno viene crecido 1,2 m a cada lado.
 const r=s[1];let lo=-1e9,hi=1e9,k=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i]>x)!==(r[j]>x)){const t=(x-r[i])/(r[j]-r[i]),q=r[i+1]+(r[j+1]-r[i+1])*t;if(q<=z&&q>lo){lo=q;k=(r[j+1]-r[i+1])/(r[j]-r[i])}if(q>z)hi=min(hi,q)}
 const W=min(2.57,max(.3,((hi-lo)/hypot(1,k)-2.4)/2+.06));return s[0]===1?W:-W
}
// Material, color y repetición del piso duro: tablilla de la 16 a la 24, adoquín gris junto a la 13 y bordillo de la 24 a la 28.
const DUROS={2:['pavers',0xc8a693,2.08],3:['pavers',0xb4b2ac,2.08],4:['paving',0xc9c6bc,4]}
separadorVerde.duro=(x,z)=>DUROS[isla(x,z)?.[0]]
const enAvenida=(x,z,m)=>{const i=floor((920-x)/40),a=eje[i],b=eje[i+1];if(!a||!b)return false;const t=(a[0]-x)/40;return abs(z-a[1]-(b[1]-a[1])*t)<max(a[2],b[2])+m}
// Los sardineles de colores son de las calles de barrio. De la 70 al occidente el andén real es de concreto, sin baldosa de barrio.
separadorVerde.sinPintar=(x,z)=>enAvenida(x,z,3)?x<-4500?2:1:0
// De la 4 a la 28 y de la 36 a la 50 los andenes son de tablilla roja.
separadorVerde.acabado=(x,z)=>(x>-660||x<-1160&&x>-1960)&&enAvenida(x,z,1)?{tipo:3,guia:false}:undefined
// Corre al abrir la celda: además de los árboles, quita los retazos de andén de los cruces.
export function arboladoOnce(id,d){
 if(sueltos[id])d[4]=d[4].filter(b=>!(b.length<12&&sueltos[id].some(([x,z])=>b[0][0]===x&&b[0][1]===z)))
 for(const a of copas[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])}

// --- Estación de servicio de la 21 ---
const ejes=()=>{const {x,z,largo,ancho,giro:g}=estacion,o=[];for(const t of [-.34,.34])for(const s of [-.3,.3])o.push([x+cos(g)*largo*t-sin(g)*ancho*s,z+sin(g)*largo*t+cos(g)*ancho*s]);return o}
export const huellasCentro=id=>estacion.ids.includes(id)?[]:undefined
export function murosInstitucionales(id,rect){if(id!==estacion.celda)return;for(const [x,z] of ejes())rect(x,z,.5,.5,estacion.giro);rect(estacion.x,estacion.z,3.6,1.2,estacion.giro);rect(...estacion.aviso,1.74,.38,-.3)}
// b.box y rect giran igual: el ángulo es el del eje largo, atan2(dz, dx), sin cambiarle el signo.
function servicio(b,n,T,altura){
 const {x,z,largo,ancho,giro:g,aviso:[X,Z]}=estacion,c=h=>new T.Color(h),y0=altura(x,z),en=(px,pz,y)=>y0+y-altura(px,pz)
 const pieza=(px,pz,y,l,h,w,col)=>b.box('solid',c(col),px,en(px,pz,y+h/2),pz,l,h,w,g)
 pieza(x,z,4.7,largo,.9,ancho,'#e6e4de');pieza(x,z,4.85,largo+.08,.34,ancho+.08,'#e0662c');if(!n)return
 for(const [px,pz] of ejes())pieza(px,pz,0,.4,4.7,.4,'#d9dad8')
 pieza(x,z,.1,3.6,.2,1.2,'#b9b6ac');for(const s of [-.8,.8])pieza(x+cos(g)*s,z+sin(g)*s,.3,.8,1.6,.55,'#e9e9e6');if(n>1)for(const s of [-.8,.8])pieza(x+cos(g)*s,z+sin(g)*s,1.4,.84,.4,.6,'#e0662c')
 const t=(y,h,l,w,col)=>b.box('solid',c(col),X,y+h/2,Z,l,h,w,-.3);t(0,6.4,1.7,.3,'#f0efea');t(3.2,3.2,1.72,.34,'#e0662c');if(n>1){t(4.1,.9,1.74,.38,'#f0efea');t(1.6,1.2,1.74,.38,'#2b2d30')}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(tabla[t.id])yield* dibujarPredios(b,t,n,d,altura,T,mats,tabla[t.id])
 if(t.id===estacion.celda){servicio(b,n,T,altura);yield}
 for(const [,,r] of sueltos[t.id]??[])asfaltar(b,r,T)
 if(n){const verde=new T.Color(0x99c67c);for(const r of pasto[t.id]??[]){const p=[];for(let i=0;i<r.length;i+=2)p.push([r[i],.262,r[i+1]]);for(let k=2;k<p.length;k++){const q=[p[0],p[k-1],p[k]];if((q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0])>0)q.reverse();b.face('grass',q,verde,q.flatMap(([x,,z])=>[x/5.8,z/5.8]))}}}
}
