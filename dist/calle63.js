// Calle 63, de los cerros a la glorieta de la Carrera 50: los frentes que se reconocen, el muro del convento, la bomba de
// la 24 y el separador de pasto hasta el occidente. Cada edificio usa el dibujante de la Carrera 13 (chapineroTrece.js)
// con la ficha vista en la calle (calle63Datos.js). Sin materiales ni texturas nuevas. El detalle va sólo de cerca.
import {dibujarPredios,deFila} from './chapineroTrece.js'
import {vistos,texaco,parqueo,muroConvento} from './calle63Datos.js'
import {contornos,duros,eje,sueltos,pasto,copas} from './calle63Separador.js'
import {jardines} from './calle63Anden.js'
import './calle63Marcas.js'
import {caja,trazos} from './chapineroTreceMarcas.js'
const {min,max,round,floor,hypot,cos,sin,PI}=Math,PB=3.45,PISO=2.8,L4=[0,0,0,1,1,1,1,0]
export const vano=(L,w)=>{const m=max(1,round(L/w));return [m,L/m]}
// Marca centrada en s, con su base en y, de ancho o alto máximo dados.
// Cada cambio de color va un centímetro adelante: así la placa no titila con sus letras.
export function marca({h,dibujarMarca},k,s,y,w,H,o){
 const [a,b,e,t]=caja(k),q=min(w/(e-a),H/(t-b)),capas=[];for(const c of trazos(k)){if(capas.at(-1)?.[0][0]!==c[0])capas.push([]);capas.at(-1).push(c)}
 capas.forEach((l,i)=>dibujarMarca(h,l,s,y+H/2,q,(a+e)/2,(b+t)/2,o+i*.012))
}
export const rejas=(h,rgb,a,e,l,t,c,paso=1.2,o=.06)=>{const [m,g]=vano(e-a,paso);for(let j=0;j<=m;j++){const s=min(e-.03,max(a+.03,a+j*g));h.cara('solid',rgb(c),s-.03,s+.03,l,t,o)}}
// Primer piso de oficinas: vidrio entre machones y una puerta con marquesina, sin locales.
function vestibulo({h,l:{L},rgb,manda},c){
 h.cara('panete',rgb(c),0,L,-1.5,PB);const [m,g]=vano(L,4.2);if(L>2.5)for(let j=0;j<m;j++)h.cristal(j*g+.35,(j+1)*g-.35,.35,2.9,.03)
 if(manda&&L>7){const s=(floor(m/2)+.5)*g;h.poner('an_pe0',s,.1,.06,1.7,2.6);h.cajon(s-1.5,s+1.5,2.85,3.05,1.3,rgb('#55585b'))}
}
const MODELOS={
 // Torre de franjas blancas y ventana corrida entre dos marcos negros, frente a la plaza de Lourdes.
 franjas:{lejos:'#dcdbd5',uso:2,frente({h,l:{L},rgb,tope,f}){
  h.cara('panete',rgb('#e9e8e3'),0,L,PB,tope)
  for(let k=1;k<f.p;k++){const y=PB+(k-1)*PISO;h.cristal(.5,L-.5,y+(k===1?.2:1.05),y+2.55,.03);if(k<4)rejas(h,rgb,.5,L-.5,y+1.05,y+2.55,'#c9c8c2',1.5)}
  for(const s of [0,L-.5])h.cajon(s,s+.5,PB,tope,.35,rgb('#26282b'));h.cristal(.4,L-.4,tope+.1,tope+1.7,-.6);h.cajon(-.05,L+.05,tope+1.7,tope+1.95,.5,rgb('#3a3c40'),-3)
 }},
 // Casino: base negra y cuatro filas de paneles dorados, cada uno con su rombo claro.
 dorado:{lejos:'#b7a67c',uso:3,entero:true,franja:'#2a2c2f',frente(q){
  const {h,l:{L},rgb,tope,f}=q,[m,g]=vano(L,2.35),base=3.7,H=(tope+.6-base)/4,oro=rgb('#c3b184'),claro=rgb('#e0d3ab')
  h.cara('panete',rgb('#2b2d31'),0,L,-1.5,base);h.cara('solid',rgb('#24221f'),0,L,base,tope+.6,.05)
  for(let k=0;k<4;k++)for(let j=0;j<m;j++){const a=j*g+.07,e=(j+1)*g-.07,l=base+k*H+.07,t=base+(k+1)*H-.07,s=(a+e)/2,y=(l+t)/2;h.cara('solid',oro.clone().multiplyScalar(.92+((j*5+k*3)%4)*.05),a,e,l,t,.1);if(L>5)q.pon('solid',[h.P(a+.12,y,.14),h.P(s,t-.12,.14),h.P(e-.12,y,.14),h.P(s,l+.12,.14)],claro,L4)}
  h.cajon(0,L,tope+.55,tope+.7,.2,rgb('#24221f'))
  if(L>6){h.cristal(L*.3-1.2,L*.3+1.2,.2,2.7,.03);h.cajon(L*.3-1.4,L*.3+1.4,2.75,2.95,.5,rgb('#55575b'))}
  if(f.op.letrero&&L>6)marca(q,'broadway',L*.5,base+1.6,8,4.2,.34)
 }},
 // El vecino del casino: base gris y cubos blancos en sesgo.
 cubos:{lejos:'#c4c5c6',uso:3,entero:true,franja:'#4a4c50',frente({h,l:{L},rgb,tope,pon}){
  const [m,g]=vano(L,1.7),base=3.7,F=5,H=(tope-base)/F;h.cara('panete',rgb('#4b4d52'),0,L,-1.5,base)
  for(let k=0;k<F;k++)for(let j=0;j<m;j++){const a=j*g,e=a+g,s=a+g/2,l=base+k*H,t=l+H;pon('solid',[h.P(a,l,.05),h.P(a,t,.05),h.P(s,t-H*.3,.4),h.P(s,l+H*.3,.4)],rgb('#eef0f1'),L4);pon('solid',[h.P(s,l+H*.3,.4),h.P(s,t-H*.3,.4),h.P(e,t,.05),h.P(e,l,.05)],rgb('#9da0a3'),L4);pon('solid',[h.P(a,t,.05),h.P(e,t,.05),h.P(s,t-H*.3,.4)],rgb('#c9cbcd'),[0,0,1,0,.5,1]);pon('solid',[h.P(a,l,.05),h.P(s,l+H*.3,.4),h.P(e,l,.05)],rgb('#7f8285'),[0,0,.5,1,1,0])}
 }},
 // Compañía del Sabor: tablero blanco entre dos franjas azules y muros pintados.
 sabor:{lejos:'#e9e9e6',uso:3,entero:true,franja:'#2348b0',frente(q){
  const {h,l:{L},rgb}=q,az=rgb('#2348b0');h.cara('panete',rgb('#3f7f6a'),0,L,-1.5,3)
  if(L>5){const [m,g]=vano(L,4.6);for(let j=0;j<m;j++){const s=(j+.5)*g;h.cristal(s-1.5,s+1.5,.7,2.6,.03);h.poner('bca_q'+(j*3%8),s+g/2-.35,.3,.05,1.1,1.7)}}
  h.cajon(0,L,3,4.3,.3,az);h.cara('solid',rgb('#f3f3f0'),0,L,4.3,6.4,.2);h.cajon(0,L,6.4,6.75,.3,az)
  if(L>9)marca(q,'sabor',L*.55,4.35,6,2,.33)
 }},
 // Fachada de vidrio azul entre muros blancos.
 azul:{lejos:'#8fa6b5',uso:2,frente({h,l:{L},rgb,tope,f}){
  const w=min(1.4,L*.14);h.cara('panete',rgb('#eceeee'),0,L,PB,tope);h.cristal(w,L-w,PB+.3,tope-1.2,.05)
  for(let k=1;k<f.p;k++){const y=PB+(k-1)*PISO;h.cara('solid',rgb('#3f78b8'),w,L-w,y+.1,y+1,.08)}if(L>4)rejas(h,rgb,w,L-w,PB+.3,tope-1.2,'#c9ced2',1.6,.1)
 }},
 // Motos: vidrio curvo por pisos entre bandas negras con una franja de matas en cada una.
 motos:{lejos:'#4f5a5e',uso:2,franja:'#c42a2c',frente(q){
  const {h,l:{L},rgb,tope,f}=q,neg=rgb('#36393c'),verde=rgb('#4f7a3a');h.cara('panete',neg,0,L,PB,tope)
  for(let k=1;k<f.p;k++){const y=PB+(k-1)*PISO,o=.75;h.cristal(.3,L-.3,y+.75,y+2.45,o);h.cajon(0,L,y+2.45,y+PISO+.15,o+.12,neg);h.cara('solid',verde,.1,L-.1,y+.15,y+.75,o+.05);if(k<4)rejas(h,rgb,.3,L-.3,y+.75,y+2.45,'#c9ced0',1.5,o+.04)}
  if(L>6){h.cajon(L-1.5,L-.2,PB+.2,PB+6,1.05,rgb('#2b2d30'));marca(q,'ktm',L*.45,PB+.1,3.6,.9,1)}
 }},
 // Dollarcity: muro habano con vitrinas y el tablero verde de lado a lado.
 dollarcity:{lejos:'#a2937f',uso:3,entero:true,franja:'#1f4a40',frente(q){
  const {h,l:{L},rgb,manda}=q,hab=rgb('#a8998a'),verde=rgb('#1f4a40'),W=min(L,28)
  h.cara('panete',hab,0,L,-1.5,4.6);h.cajon(0,W,4.4,7.1,.35,verde);if(L>W+1){h.cara('panete',hab,W,L,4.6,6.2);h.cara('solid',rgb('#b9bbb8'),W,L,4.8,6,.05)}
  if(!manda||L<11)return
  for(let s=2.2;s<W;s+=2.2)h.cara('solid',rgb('#183a33'),s-.03,s+.03,4.5,7,.37)
  h.cajon(1.8,6.6,.1,2.9,.25,rgb('#1b1c1e'));h.cristal(2.1,6.3,.25,2.7,.28);h.cajon(1.6,6.8,2.95,3.95,.4,verde);marca(q,'dollarcity',4.2,3.1,4.6,.7,.43)
  for(const s of [9.6,15.6])if(s+2.3<L){h.cajon(s-2.2,s+2.2,.7,3.1,.12,rgb('#2b2622'));h.cara('solid',rgb('#cfc9bf'),s-1.95,s+1.95,.95,2.85,.14);h.cara('solid',rgb('#a7b9c0'),s-1.95,s-.2,.95,2.85,.15)}
  marca(q,'dollarcity',W*.48,4.65,min(15,W-1.6),2,.4);h.cara('an_granito',rgb('#9a958c'),0,L,-.4,.22,.9)
 }},
 // Bomba de la 20: caseta blanca con cubierta verde volada y tres surtidores.
 bomba:{lejos:'#d9dbd6',uso:3,entero:true,franja:'#4fae3a',frente({h,l:{L},rgb,manda}){
  const v=rgb('#55b53c');h.cara('panete',rgb('#eceae4'),0,L,-1.5,4.3);h.cajon(-.2,L+.2,3.4,4.35,manda?2.1:.5,v)
  if(!manda)return
  h.cara('solid',rgb('#eef0ea'),0,L,3.75,3.95,2.12);h.cristal(L*.35,L*.75,.5,2.6,.03);for(const s of [.2,.5,.8])h.cajon(L*s-.18,L*s+.18,-.2,3.4,1.9,rgb('#dfe3dc'),1.55);for(const s of [.35,.65])h.cajon(L*s-.4,L*s+.4,.15,1.75,1.75,v,1.25)
 }},
 // El Santandereano: ladrillo pintado de rojo con fajas blancas, tablero negro, alero de teja y pinos en matera.
 santandereano:{lejos:'#b0453e',uso:3,entero:true,franja:'#1b1c1e',frente(q){
  const {h,l:{L},rgb,tope,pon,manda}=q,rojo=rgb('#d8584e'),bl=rgb('#efeeea');h.cara('tolete',rojo,0,L,-1.5,tope);h.cara('solid',rgb('#232427'),0,L,.8,2.9,.03)
  for(const y of [PB+PISO,PB+.1]){const [m,g]=vano(L,4);if(y>4)h.cara('panete',bl,0,L,y+.6,y+2.1,.03);for(let j=0;j<m;j++)h.cristal((j+.2)*g,(j+.8)*g,y+(y>4?.7:.9),y+2,.05)}
  pon('solid',[h.P(-.1,3.3,.1),h.P(L+.1,3.3,.1),h.P(L+.1,2.75,1.5),h.P(-.1,2.75,1.5)],rgb('#9a3f34'),L4);rejas(h,rgb,0,L,.8,2.75,'#1b1c1e',.8,1.42);h.cajon(0,L,-.4,.8,1.45,rgb('#a8322e'),1.3)
  if(L>6&&manda){h.cajon(L*.5-3.4,L*.5+3.4,3.3,5.1,.5,rgb('#1d1e20'));marca(q,'santandereano',L*.5,3.75,6.2,1.1,.53)}
  const [m,g]=vano(L,1.9);for(let j=0;j<m;j++){const s=(j+.5)*g;h.cajon(s-.25,s+.25,-.2,.45,2.05,rgb('#a8322e'),1.6);for(const [a,o] of [[.36,1.82]]){pon('solid',[h.P(s-a,.45,o),h.P(s,1.7,o),h.P(s+a,.45,o)],rgb('#3f6a35'),[0,0,.5,1,1,0]);pon('solid',[h.P(s,.45,o+a),h.P(s,1.7,o),h.P(s,.45,o-a)],rgb('#355c2e'),[0,0,.5,1,1,0]);pon('solid',[h.P(s,.45,o-a),h.P(s,1.7,o),h.P(s,.45,o+a)],rgb('#355c2e'),[0,0,.5,1,1,0])}}
 }},
 // Colsubsidio de la 24: zócalo ciego de ladrillo, pilastras y paños de vidrio verdoso; la esquina, maciza, con su pendón.
 colsubsidio:{lejos:'#a05a44',uso:2,entero:true,frente(q){
  const {h,l:{L,u},rgb,tope}=q,lad=rgb('#e9b9a2'),H=tope+1.2,norte=u>.7
  const E=.9,macizo=norte&&L<9
  h.cara('tolete',lad,0,L,-1.5,PB+.3);h.cara('tolete',lad,-E,L+E,PB+.3,H,E);h.cajon(-E,L+E,PB+.1,PB+.32,E,rgb('#8a4a38'),0,{sube:false});h.cajon(-E,L+E,H-.1,H+.2,1,rgb('#7f4433'))
  if(L<4)return
  // El chaflán de la esquina es macizo y lleva el pendón; el frente de la 63, paños de vidrio; el de la 24, ventanas por piso.
  if(macizo){const s=L/2;h.cajon(s-2.1,s+2.1,H-6.8,H-1,1.15,rgb('#24366e'),E);marca(q,'colsubsidio63',s,H-5,3.7,1.1,1.18);h.cara('solid',rgb('#e9e9e6'),s-2.1,s+2.1,H-6.8,H-6.4,1.17);h.poner('bca_q3',s,.3,.03,3.4,1.5);return}
  const a=.6,e=L-.6,[m,g]=vano(e-a,norte?3.9:3.1),marco=rgb('#c9d2cc')
  for(let j=0;j<m;j++){const s=a+j*g+.45,t=a+(j+1)*g-.45
   if(!norte){for(let k=0;k<5;k++)h.cristal(s,t,PB+1.1+k*PISO,PB+2.7+k*PISO,E+.04);continue}
   h.cristal(s,t,PB+1.1,H-2.4,E+.04);h.cristal(s,t,H-1.8,H-.7,E+.04);h.cara('solid',marco,(s+t)/2-.03,(s+t)/2+.03,PB+1.1,H-2.4,E+.07);for(let k=1;k<5;k++)h.cara('solid',marco,s,t,PB+1.05+k*PISO,PB+1.13+k*PISO,E+.07)}
  if(!norte){const [n2,g2]=vano(L,5);for(let j=0;j<n2;j+=2)h.poner(j%4?'an_lc0':'ca_estantes',(j+.5)*g2,.15,.03,2.9,2.4)}
 }},
 // Edwcar: tres pisos blancos bajo un arco de vidrio.
 edwcar:{lejos:'#c9cdcd',uso:3,franja:'#3aa54a',frente(q){
  const {h,l:{L},rgb,tope,pon}=q,bl=rgb('#d6d9d9');h.cara('panete',bl,0,L,PB,tope);h.cristal(.8,L-.8,PB+2.3,tope-.4,.04);h.cara('solid',rgb('#aeb6b6'),.8,L-.8,PB+.2,PB+2.1,.05)
  if(L>6){marca(q,'edwcar',L/2,PB+.4,L-3,1.4,.09);const P=i=>[L*i/8,tope+1.5*sin(PI*i/8)];for(let i=0;i<8;i++){const [a,y]=P(i),[e,Y]=P(i+1);pon('solid',[h.P(a,tope,.05),h.P(a,y,.05),h.P(e,Y,.05),h.P(e,tope,.05)],rgb('#7f9199'),L4)}}
 }},
 // Ladrillo con el cuerpo blanco de ventanas corridas que sale al centro.
 balcones:{lejos:'#a86a55',uso:0,entero:true,frente(q){
  const {h,l:{L},rgb,tope,f}=q;vestibulo(q,'#8f4a36');h.cara('tolete',rgb('#efc4ae'),0,L,PB,tope);const c=L>14,a=c?L*.33:L*.2,e=c?L*.7:L*.8,bl=rgb('#dcdad4')
  for(let k=1;k<f.p;k++){const y=PB+(k-1)*PISO;if(c&&k<f.p){h.cajon(a,e,y,y+.95,1.1,bl);h.cristal(a+.1,e-.1,y+.95,y+2.6,1);h.cajon(a,e,y+2.6,y+PISO,1.1,bl)}for(const [s,t] of c?[[.8,a-.8],[e+.8,L-.8]]:[[.6,L-.6]])if(t-s>1)h.cristal(s,t,y+1,y+2.35,.04)}
  h.cajon(0,L,tope,tope+.15,.2,rgb('#8f4a36'));if(c){h.cristal(a+.4,e-.4,tope+.15,tope+2,-1);h.cajon(a,e,tope+2,tope+2.12,.2,rgb('#5a5d60'),-3)}
 }},
 // Torre parda con antepechos crema y la esquina occidental de vidrio negro.
 esquinaVidrio:{lejos:'#8a6a55',uso:2,entero:true,frente(q){
  const {h,l:{L},rgb,tope,f}=q;vestibulo(q,'#6f4a3a');const w=L>12?6:0;h.cara('tolete',rgb('#cfa28c'),0,L-w,PB,tope);if(w)h.cristal(L-w,L,PB,tope,.12)
  for(let k=1;k<f.p;k++){const y=PB+(k-1)*PISO;h.cristal(.6,L-w-.6,y+1.05,y+2.5,.04);h.cajon(.3,L-w-.3,y+.1,y+1.05,.4,rgb('#cdb691'));if(w)h.cara('solid',rgb('#2a2e31'),L-w,L,y-.12,y+.12,.16)}
  h.cajon(0,L,tope,tope+.4,.15,rgb('#6a4636'))
 }},
 // Bodega de tablilla de ladrillo con ventanas en sesgo y un portón de lado a lado.
 servimatic:{lejos:'#a08463',uso:3,entero:true,franja:'#2a8a80',frente(q){
  const {h,l:{L},rgb,tope,pon}=q;h.cara('tolete',rgb('#efd8b8'),0,L,-1.5,tope);if(L<7)return
  h.cajon(1,L*.62,.05,4.6,.05,rgb('#1f2123'));h.cara('solid',rgb('#2f9a8a'),1.2,L*.62-.2,2.9,4.5,.09);h.poner('bca_q4',L*.31,2.95,.11,L*.45,1.5)
  h.poner('p4',L*.62+1.2,.1,.03,1,2.2);for(const s of [L*.22,L*.75])pon('glass',[h.P(s-2.4,6,.05),h.P(s-2.4,8.2,.05),h.P(s+2.4,7.5,.05),h.P(s+2.4,5.4,.05)],rgb('#3a4448'),[1,-1024,1,-1023,0,-1023,0,-1024])
  const a=L*.62+.4,e=L-.5;h.cajon(a,e,3,5.4,.15,rgb('#1c1f24'));h.cara('solid',rgb('#2f86d8'),a+.1,a+(e-a)*.28,3.1,5.3,.17);marca(q,'servimatic',(a+e)/2+.4,4.4,(e-a)*.66,.75,.19);marca(q,'cajas',(a+e)/2+.4,3.6,(e-a)*.66,.55,.19)
 }},
 // Tapia amarilla con pilastras y alero de teja.
 tapia:{lejos:'#cf9f40',uso:3,entero:true,frente({h,l:{L},rgb}){
  const am=rgb('#d8a63a');h.cara('panete',am,0,L,-1.5,4.3);const [m,g]=vano(L,3.4);for(let j=0;j<=m;j++){const s=min(L-.2,max(.2,j*g));h.cara('solid',rgb('#c4902c'),s-.2,s+.2,-.5,3.9,.1)}
  h.cajon(0,L,3.9,4.3,.3,rgb('#8f5a3a'));if(L>6)h.poner('c2',L-2,.05,.04,3,2.6)
 }},
 // Gimnasio y mercado de la 24: caja verdosa con la droguería, baranda de vidrio y el bloque naranja; atrás, techos de invernadero.
 gimnasio:{lejos:'#83867a',uso:3,entero:true,franja:'#2b2d30',frente(q){
  const {h,l:{L},rgb,tope,manda,pon}=q,g=rgb('#85887a');h.cara('panete',g,0,L,-1.5,tope);if(!manda||L<15)return
  const A=L*.3,E=L*.8;h.cara('solid',rgb('#2f3234'),A,L-.2,.2,tope-.4,.03);h.cristal(A,E,3.6,6.6,.06);h.cristal(A,L-.2,.2,3.2,.06);h.cajon(A,E,6.7,8.1,.35,rgb('#25272a'));marca(q,'smartfit63',(A+E)/2-1,6.85,6.4,1.1,.38)
  h.cajon(E,L,3.4,tope+.2,.35,rgb('#e2512f'));marca(q,'ara',(E+L)/2,7.1,2.6,1.2,.38)
  h.cristal(A+.1,L-.1,-.2,6.4,1.7);for(const y of [.6,1.9,3.2,4.5,5.8])h.cara('solid',rgb('#aab0ae'),A,L,y-.03,y+.03,1.74);rejas(h,rgb,A,L,-.4,6.6,'#aab0ae',3.6,1.75)
  h.cajon(.4,A-.4,6,7.4,.15,rgb('#6a5690'));marca(q,'colsubsidio63',A/2,6.2,A-1.6,1,.18)
  const [m,w]=vano(L,7);for(let j=0;j<m;j++)for(const o of [-.6,-16])pon('solid',[h.P(j*w,tope,o),h.P((j+.5)*w,tope+2.2,o),h.P((j+1)*w,tope,o)],rgb('#9aa39c'),[0,0,.5,1,1,0])
  for(let j=0;j<m;j++)for(const [a,e] of [[j*w,(j+.5)*w],[(j+1)*w,(j+.5)*w]]){const p=[h.P(a,tope,-.6),h.P(a,tope,-16),h.P(e,tope+2.2,-16),h.P(e,tope+2.2,-.6)];pon('solid',a<e?p:p.reverse(),rgb('#a9b3ac'),L4)}
 }},
 // Colegio de la 26: ladrillo por pisos y zócalo con grafiti.
 colegio:{lejos:'#a05c46',uso:2,entero:true,frente({h,l:{L},rgb,tope,f}){
  h.cara('tolete',rgb('#efc4ae'),0,L,-1.5,tope);for(let k=1;k<f.p;k++){const y=PB+(k-1)*PISO,[m,g]=vano(L,6.4);if(L>4)for(let j=0;j<m;j++)h.cristal(j*g+.5,(j+1)*g-.5,y+1.1,y+2.2,.04);if(k<3)h.cajon(0,L,y-.1,y+.12,.12,rgb('#b9a48f'))}
  if(L>12){const [m,g]=vano(L,7);for(let j=0;j<m;j++)h.poner('bca_q'+(j*5%8),(j+.5)*g,.5,.04,min(5.4,g-.6),2.1)}
 }},
 // Oficinas blancas de esquinas redondas con ventana negra corrida.
 ondas:{lejos:'#cfcfcb',uso:2,entero:true,frente({h,l:{L},rgb,tope,f}){
  h.cara('panete',rgb('#ebebe7'),0,L,-1.5,tope+.8);for(let k=0;k<f.p;k++){const y=k?PB+(k-1)*PISO:-.2;if(!k){if(L>8){h.poner('c2',L-2.4,.05,.04,3.2,2.6);h.cristal(1,L*.5,.6,2.6,.05)}continue}h.cajon(.3,L-.3,y,y+.95,.7,rgb('#e4e4e0'));h.cristal(.5,L-.5,y+.95,y+2.4,.55)}
  if(L>8)h.cristal(L*.44,L*.62,PB+.4,tope-.4,.74)
 }},
 // Convento de la 28: dos pisos de ladrillo con dinteles claros, ventanas altas y teja.
 convento:{lejos:'#9a5644',uso:2,entero:true,frente({h,l:{L},rgb,tope}){
  h.cara('tolete',rgb('#e6ac98'),0,L,-1.5,tope);if(L>2.5){const [m,g]=vano(L,3);for(let j=0;j<m;j++)for(const y of [.9,4.2]){const s=(j+.5)*g;h.cristal(s-.55,s+.55,y,y+1.8,.03);h.cara('solid',rgb('#c9a98f'),s-.75,s+.75,y+1.8,y+2.05,.04)}}
  h.cajon(0,L,3.3,3.5,.12,rgb('#c9a98f'));h.cajon(-.3,L+.3,tope-.1,tope+.12,.6,rgb('#8f4a36'))
 }},
 // Parqueadero azul gris con su tablero amarillo.
 cochera:{lejos:'#4c586d',uso:3,entero:true,franja:'#e0a92c',frente(q){
  const {h,l:{L},rgb,f}=q;h.cara('panete',rgb('#48556c'),0,L,-1.5,4.2);if(L<8)return
  h.cajon(.8,L*.5,.05,2.9,.05,rgb('#1c1e21'));rejas(h,rgb,.8,L*.5,.05,2.9,'#5a6478',.5,.08)
  if(f.op.letrero){h.cajon(1.2,L-1.2,3,4.6,.2,rgb('#e8ae2c'));marca(q,'parqueadero',L/2,3.35,L-4,.95,.23)}
 }},
 // La Chorizera: esquina rosada con toldo café y materas de listones.
 chorizera:{lejos:'#d88a9c',uso:3,entero:true,franja:'#5a3a30',frente(q){
  const {h,l:{L},rgb,pon,manda}=q;h.cara('panete',rgb('#e59aac'),0,L,-1.5,5.4);if(L<5)return
  const [m,g]=vano(L,3.2);for(let j=0;j<m;j++)h.cajon(j*g+.25,(j+1)*g-.25,.1,2.5,.04,rgb('#2a201c'))
  pon('solid',[h.P(0,3.2,.05),h.P(L,3.2,.05),h.P(L,2.7,1.5),h.P(0,2.7,1.5)],rgb('#6a4a3c'),L4);h.cara('solid',rgb('#4a3028'),0,L,2.45,2.7,1.5)
  for(let j=0;j<m;j++){const a=j*g+.4,e=(j+1)*g-.4;h.cajon(a,e,-.2,.5,1.5,rgb('#a08a6a'),1);h.cajon(a+.1,e-.1,.5,.95,1.4,rgb('#5f8a3c'),1.1,{bajo:false})}
  if(manda){h.cajon(L*.5-2.6,L*.5+2.6,3.6,4.9,.15,rgb('#d9b23c'));h.cara('solid',rgb('#f0efea'),L*.5-2.45,L*.5+2.45,3.72,4.78,.17);marca(q,'chorizera',L*.5,3.95,4,.75,.19)}
 }},
 // La Futbolera: caja de vidrio de cinco pisos sobre el parqueadero, con las líneas de la cancha en cercha blanca y los bolos.
 // Son cuatro lotes: cada uno pone su vidrio y el que manda, en su propio frente corrido, las cerchas y el nombre.
 futbolera:{lejos:'#64757b',uso:2,entero:true,franja:'#3c4a63',frente(q){
  const {h,l:{L},rgb,manda,f}=q,B=4.6,P=3.65,T=B+5*P;h.cara('panete',rgb('#46556e'),0,L,-1.5,3.7);h.cara('solid',rgb('#6d7072'),0,L,B-.9,T,.2)
  if(!manda||L<6)return
  h.cajon(1,L-1,.05,3,.05,rgb('#1c1e21'));h.cara('solid',rgb('#d9b52c'),1,L-1,.35,1.3,.1);for(const y of [.6,.85,1.1])h.cara('solid',rgb('#8f761a'),1,L-1,y-.02,y+.02,.11)
  h.cajon(0,L,B-.9,B,.55,rgb('#e9eaea'));h.cajon(0,L,T,T+.35,.55,rgb('#e9eaea'))
  for(let k=0;k<5;k++){const y=B+k*P;h.cristal(.05,L-.05,y+.25,y+P-.55,.24);h.cara('solid',rgb('#9fb0ae'),0,L,y+1.55,y+1.6,.27)}rejas(h,rgb,0,L,B+.2,T-.4,'#9fb0ae',1.75,.27)
  if(!f.op.todo)return
  // s crece hacia el occidente. El conjunto mide unos 42 m: de -20 a 22 respecto a este lote.
  const E=-L*1.95,O=L*2,W=O-E,x=t=>O-t*W/42,bl=rgb('#e3e5e5'),o=.75
  const cercha=(p,g=.42)=>{for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[c,d]=p[i],l=hypot(c-a,d-b),m=-(d-b)/l,n=(c-a)/l,F=(e,k,t,w)=>h.P(x(a+(c-a)*t+m*e+w*(c-a)/l),b+(d-b)*t+n*e+w*(d-b)/l,o+k)
   for(const e of [-g,g])q.pon('solid',[F(e-.06,0,0,0),F(e-.06,0,1,0),F(e+.06,0,1,0),F(e+.06,0,0,0)],bl,L4)
   const N=max(1,round(l/1.5));for(let j=0;j<N;j++)q.pon('solid',[F(-g,0,j/N,-.05),F(-g,0,j/N,.05),F(g,0,j/N,.05),F(g,0,j/N,-.05)],bl,L4)}}
  const arco=(R,n=14)=>Array.from({length:n+1},(_,i)=>{const t=PI*(1+i/n);return [12+R*cos(t),20.6+R*sin(t)]}).filter(([a])=>a>=.3)
  cercha(arco(15.4));cercha(arco(11.4));cercha([[12,5.2],[12,22.6]]);cercha([[3,16.4],[28,22.6]]);cercha([[12,20.4],[41,6]])
  for(const t of [0,42])h.cajon(min(x(t),x(t+(t?-.9:.9))),max(x(t),x(t+(t?-.9:.9))),B-.9,T+1.4,1.1,bl)
  marca(q,'lfb',x(33.4),17.2,8.6,3.1,.8);marca(q,'futbolera',x(33.4),15.4,8.6,1,.8)
  // Bolos: cuerpo ancho, cuello con dos anillos rojos y cabeza.
  const perfil=[[0,.1],[.12,.15],[.34,.185],[.52,.15],[.68,.075],[.76,.07],[.88,.095],[.96,.075],[1,.03]]
  ;[[27.2,3.6],[28.8,4.6],[30.7,5.6],[33,6.6],[35.2,5.6],[37.1,4.6],[38.8,3.6]].forEach(([t,H],k)=>{for(let i=1;i<perfil.length;i++){const [a,r]=perfil[i-1],[b,s]=perfil[i],y=4.8,O=.9+(k===3?.08:0),c=i===5?rgb('#c4282c'):bl;q.pon('solid',[h.P(x(t)-r*H,y+a*H,O),h.P(x(t)-s*H,y+b*H,O),h.P(x(t)+s*H,y+b*H,O),h.P(x(t)+r*H,y+a*H,O)],c,L4)}h.cara('solid',rgb('#c4282c'),x(t)-.088*H,x(t)+.088*H,4.8+.62*H,4.8+.655*H,.93+(k===3?.08:0))})
 }}
}
// El vidrio de los niveles sencillos y el costado pintado.
export const liso=c=>({costado({h,l,rgb,tope}){if(l.L>8)h.cara('solid',rgb(c),0,l.L,0,tope,.03)}})
const tabla={}
for(const [c,l] of Object.entries(vistos))for(const [id,fila] of Object.entries(l)){const f=deFila(fila);f.modelo=MODELOS[f.op.m]??(f.op.costado?liso(f.op.costado):undefined);(tabla[c]??={})[id]=f}
export const predios=tabla
export const celdas63=[...new Set([...Object.keys(tabla),...Object.keys(pasto),...Object.keys(copas),...Object.keys(sueltos),parqueo.celda,...franja()])]
export const sustituye=(id,celda)=>!!tabla[celda]?.[id]||id===texaco.id||id===parqueo.id

// --- Separador ---
// Celdas que toca cada contorno, para que ciudad.js pregunte también donde no hay nada más.
function franja(){const s=new Set;for(const r of [...contornos,...duros])for(let i=0;i<r.length;i+=2)s.add(floor((r[i]+128)/256)+'_'+floor((r[i+1]+243)/256));return s}
const islas=[...contornos,...duros],cajas=islas.map(r=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<r.length;i+=2){a=min(a,r[i]);b=max(b,r[i]);c=min(c,r[i+1]);d=max(d,r[i+1])}return [a,b,c,d]})
function dentro(r,x,z){let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const a=r[i],c=r[i+1],e=r[j],g=r[j+1];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
// Lo pregunta ciudad.js por cada losa del borde: medio ancho del separador en ese punto, o negativo donde es de concreto.
export function separadorVerde(x,z){
 for(let i=0;i<islas.length;i++){
  const [a,b,c,d]=cajas[i],r=islas[i];if(x<a||x>b||z<c||z>d||!dentro(r,x,z))continue
  // Ancho sobre la vertical, por los dos cruces que encierran el punto; el contorno viene crecido 1,2 m a cada lado.
  let lo=-1e9,hi=1e9,k=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i]>x)!==(r[j]>x)){const t=(x-r[i])/(r[j]-r[i]),q=r[i+1]+(r[j+1]-r[i+1])*t;if(q<=z&&q>lo){lo=q;k=(r[j+1]-r[i+1])/(r[j]-r[i])}if(q>z)hi=min(hi,q)}
  const W=min(2.57,max(.36,((hi-lo)/hypot(1,k)-2.4)/2+.06));return i<contornos.length?W:-W
 }
 return 0
}
// Los sardineles de colores son de las calles de barrio; los de la avenida son grises. Con 2 tampoco lleva la
// baldosa ajedrezada del barrio: de la 30 al occidente el andén real es de concreto con franja de ladrillo.
separadorVerde.sinPintar=(x,z)=>{const i=floor((200-x)/40),a=eje[i],b=eje[i+1];if(!a||!b)return 0;const t=(a[0]-x)/40;return Math.abs(z-a[1]-(b[1]-a[1])*t)<max(a[2],b[2])+3?x<-1330?2:1:0}
// Corre al abrir la celda, antes de pasar los bordes a metros: además de los árboles, quita los retazos de andén de los cruces.
export function arboladoOnce(id,d){
 if(sueltos[id])d[4]=d[4].filter(b=>!(b.length<12&&sueltos[id].some(([x,z])=>b[0][0]===x&&b[0][1]===z)))
 for(const a of copas[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])}

// --- Colisión: el muro del convento; en la bomba, sólo las columnas ---
const ejes=()=>{const {x,z,largo}=texaco,g=1.279,o=[];for(const t of [-.36,0,.36])o.push([x+cos(g)*largo*t,z+sin(g)*largo*t,g]);return o}
export function murosInstitucionales(id,rect){
 for(const q of jardines[id]??[])for(const [x,z,l,g] of setos(q))rect(x,z,l,.45,g)
 if(id===parqueo.celda)for(const [x,z,X,Z] of parqueo.cerca)rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.3,Math.atan2(Z-z,X-x))
 if(id===muroConvento.celda)muroConvento.p.forEach(([X,Z],i,l)=>{if(i){const [x,z]=l[i-1];rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.35,Math.atan2(Z-z,X-x))}})
 if(id===texaco.celda){for(const [x,z,g] of ejes())rect(x,z,3.2,1,g);rect(...AVISO,1.9,.4,-.29)}
}
export const huellasCentro=id=>id===texaco.id||id===parqueo.id?[]:undefined

// b.box y rect giran igual: el ángulo es el del eje largo, atan2(dz, dx), sin cambiarle el signo.
const AVISO=[-627.6,3601.5]
function bomba(b,n,T,altura){
 const {x,z,largo,ancho}=texaco,g=1.279,u=[cos(g),sin(g)],c=h=>new T.Color(h),y0=altura(x,z),cota=(X,Z,y)=>y0+y-altura(X,Z)
 const barra=(a,d,w,l,y,h,col)=>{const X=x+u[0]*a-u[1]*d,Z=z+u[1]*a+u[0]*d;b.box('solid',c(col),X,cota(X,Z,y+h/2),Z,l,h,w,g)}
 barra(0,0,ancho,largo,4.9,.9,'#3a3c40');barra(0,0,ancho+.06,largo+.06,5,.34,'#d6232e');if(!n)return
 for(const t of [-.36,0,.36]){barra(largo*t,0,.4,.4,0,4.9,'#d9dad8');barra(largo*t,0,1,3.2,.1,.3,'#b9b6ac');for(const s of [-1,1]){barra(largo*t+s,0,.55,.8,.35,1.5,'#e9e9e6');if(n>1)barra(largo*t+s,0,.6,.84,1.45,.4,'#d6232e')}}
 // Aviso de precios en la esquina: estrella, tablero amarillo y verde y los números en rojo.
 const [X,Z]=AVISO;b.box('solid',c('#26282b'),X,3.9,Z,1.9,7.4,.4,-.29);if(n<2)return
 const v=[cos(.29),-sin(.29)],P=(s,y,o)=>[X+v[0]*s-v[1]*o,y,Z+v[1]*s+v[0]*o]
 for(const k of [1,-1]){const Q=(s,y,o)=>P(s*k,y,o*k);for(const [y,h,col] of [[4.5,.9,'#e8e4d8'],[3.5,.8,'#6fb52c'],[2.4,.9,'#3a1216']])b.face('solid',[Q(-.8,y,.22),Q(-.8,y+h,.22),Q(.8,y+h,.22),Q(.8,y,.22)],c(col),L4)
  for(const [col,p] of trazos('estrella'))b.face('solid',p.map(([a,e])=>Q(a*1.25,5.75+e*1.35,.23)),c(col),L4)}
}
// Recebo y cerca de lámina acanalada: los canales van de cerca, con un color por cresta.
function lote(b,n,T){
 const p=parqueo.piso,c=new T.Color('#b3a893');for(let k=2;k<p.length;k++){const q=[p[0],p[k-1],p[k]];if((q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])>0)q.reverse();b.face('solid',q.map(([x,z])=>[x,.31,z]),c,[0,0,0,1,1,1])}
 for(const [x,z,X,Z] of parqueo.cerca){const L=hypot(X-x,Z-z),g=Math.atan2(Z-z,X-x),a=(x+X)/2,e=(z+Z)/2,u=(X-x)/L,v=(Z-z)/L
  b.box('solid',new T.Color('#8a8478'),a,.55,e,L,1,.26,g);b.box('solid',new T.Color('#aab0b3'),a,2.45,e,L,2.8,.08,g);if(n<2)continue
  for(const s of [1,-1]){for(let t=.3;t<L;t+=.6)b.box('solid',new T.Color('#8b9296'),x+u*t-v*.06*s,2.45,z+v*t+u*.06*s,.16,2.8,.04,g)}}
}
function muro(b,n,T){
 const c=new T.Color('#9a5a45');muroConvento.p.forEach(([X,Z],i,l)=>{if(!i)return;const [x,z]=l[i-1],L=hypot(X-x,Z-z),N=round(L/9);for(let j=0;j<N;j++){const t=(j+.5)/N,a=x+(X-x)*t,e=z+(Z-z)*t,g=Math.atan2(Z-z,X-x)
  b.box('solid',c,a,1.45,e,L/N+.02,3.1,.32,g);if(n>1)b.box('solid',new T.Color('#b9a48f'),a,3.08,e,L/N,.16,.38,g)}})
}
// Antejardín: pasto, camino al centro y un seto bajo a cada lado.
const setos=([x,z,X,Z,nx,nz])=>{const o=[];for(const [a,e] of [[.04,.36],[.64,.96]]){const p=t=>[x+(X-x)*t+nx*3,z+(Z-z)*t+nz*3],A=p(a),E=p(e);o.push([(A[0]+E[0])/2,(A[1]+E[1])/2,hypot(E[0]-A[0],E[1]-A[1]),Math.atan2(E[1]-A[1],E[0]-A[0])])}return o}
function jardin(b,q,n,T){
 const [x,z,X,Z,nx,nz]=q,P=(t,o)=>[x+(X-x)*t+nx*o,.33,z+(Z-z)*t+nz*o],verde=new T.Color(0x99c67c)
 for(const [a,e] of [[0,.38],[.62,1]]){const p=[P(a,.05),P(a,3.15),P(e,3.15),P(e,.05)];if((p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0])>0)p.reverse();b.face('grass',p,verde,p.flatMap(([a,,c])=>[a/5.8,c/5.8]))}
 if(n>1)for(const [a,c,l,g] of setos(q)){b.box('solid',new T.Color('#b9b4a8'),a,.42,c,l,.3,.34,g);b.box('solid',new T.Color('#55783f'),a,.8,c,l-.1,.55,.36,g)}
}
// El hueco de cada retazo, de asfalto como la calzada común (ciudad.js: 'road' a 18,5 cm), un pelo más abajo.
export function asfaltar(b,r,T){
 const p=[];for(let i=0;i<r.length;i+=2)p.push([r[i],.181,r[i+1]]);const c=new T.Color(0xbcbcbf)
 for(let k=2;k<p.length;k++){const q=[p[0],p[k-1],p[k]];if((q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0])>0)q.reverse();b.face('road',q,c,q.flatMap(([x,,z])=>[x/6.3,z/6.3]))}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(tabla[t.id])yield* dibujarPredios(b,t,n,d,altura,T,mats,tabla[t.id])
 if(t.id===parqueo.celda){lote(b,n,T);yield}
 if(t.id===muroConvento.celda){muro(b,n,T);yield}
 if(t.id===texaco.celda){bomba(b,n,T,altura);yield}
 for(const [,,r] of sueltos[t.id]??[])asfaltar(b,r,T)
 if(n)for(const q of jardines[t.id]??[])jardin(b,q,n,T)
 if(n){const verde=new T.Color(0x99c67c);for(const r of pasto[t.id]??[]){const p=[];for(let i=0;i<r.length;i+=2)p.push([r[i],.262,r[i+1]]);for(let k=2;k<p.length;k++){const q=[p[0],p[k-1],p[k]];if((q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0])>0)q.reverse();b.face('grass',q,verde,q.flatMap(([x,,z])=>[x/5.8,z/5.8]))}}}
}
