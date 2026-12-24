// Avenida Boyacá, de la 170 a la Autopista Sur: los separadores de pasto, el Canal Boyacá por el del centro (de la 69 a la 26), las
// zonas verdes de los lados y los frentes que se reconocen. Cada edificio usa el dibujante de la Carrera 13 (chapineroTrece.js) con
// la ficha vista en la calle (avenidaBoyacaDatos.js). Sin materiales ni texturas nuevas; el detalle va sólo de cerca y en los pisos bajos.
import {dibujarPredios,deFila} from './chapineroTrece.js'
import {vistos,prados,reja} from './avenidaBoyacaDatos.js'
import {abiertos,canal,copas,eje,inicio,islas,losa,pasto,sueltos} from './avenidaBoyacaSeparador.js'
import {pasarelasBoyaca} from './avenidaBoyacaPasarelas.js'
import {cortarFranja} from './recortes.js'
import './avenidaBoyacaMarcas.js'
import {caja,trazos} from './chapineroTreceMarcas.js'
const {abs,atan2,floor,hypot,max,min,round,sin,PI}=Math,PB=3.45,PISO=2.8,L4=[0,0,0,1,1,1,1,0]
const alto=k=>PB+(k-1)*PISO,vano=(L,w)=>{const m=max(1,round(L/w));return [m,L/m]}
// Marca centrada en s, con su base en y. Cada cambio de color va un centímetro adelante: así la placa no titila con sus letras.
function marca({h,dibujarMarca},k,s,y,w,H,o){
 const [a,b,e,t]=caja(k),q=min(w/(e-a),H/(t-b)),capas=[];for(const c of trazos(k)){if(capas.at(-1)?.[0][0]!==c[0])capas.push([]);capas.at(-1).push(c)}
 capas.forEach((l,i)=>dibujarMarca(h,l,s,y+H/2,q,(a+e)/2,(b+t)/2,o+min(i,4)*.012))
}
const barras=(h,c,a,e,l,t,paso,o)=>{const [m,g]=vano(e-a,paso);for(let j=0;j<=m;j++){const s=min(e-.03,max(a+.03,a+j*g));h.cara('solid',c,s-.03,s+.03,l,t,o)}}
const blanco=(rgb,c,k=.55)=>{const q=rgb(c),b=rgb('#ffffff');return q.lerp(b,k)} // la baldosa de ladrillo ya trae su color
// Testero de concreto que se comba hacia afuera.
const testero=({h,l:{L},rgb,tope,pon})=>{const T=tope+.9,c=rgb('#cbc8bd'),N=8,o=i=>.1+1.6*sin(PI*min(1,i/N*1.08)),y=i=>-.6+(T+.6)*i/N
 for(let i=0;i<N;i++){const A=y(i),B=y(i+1),a=o(i),e=o(i+1),k=c.clone().multiplyScalar(.86+.14*i/N);pon('solid',[h.P(0,A,a),h.P(0,B,e),h.P(L,B,e),h.P(L,A,a)],k,L4);pon('solid',[h.P(0,A,0),h.P(0,B,0),h.P(0,B,e),h.P(0,A,a)],k,L4);pon('solid',[h.P(L,A,a),h.P(L,B,e),h.P(L,B,0),h.P(L,A,0)],k,L4)}}
const MODELOS={
 // Conjunto de apartamentos: muro con crujías alternas de otro color. Hasta el cuarto piso, ventanas una por una; de ahí para arriba,
 // las del sombreador y, en cada crujía de balcones, un paño de vidrio con la losa de cada piso.
 conjunto:{uso:0,entero:true,frente({h,l:{L,i},rgb,tope,f,manda}){
  const op=f.op,B=min(f.p,4),yB=B===f.p?tope:alto(B),muro=op.liso?'panete':'tolete',c=rgb(f.c),cM=op.liso?c:blanco(rgb,f.c),c2=(op.c2??[f.c]).map(q=>rgb(q)),marco=rgb('#d9d5cb')
  h.cara(muro,op.pb?rgb(op.pb):cM,0,L,-1.5,PB);h.cara(muro,cM,0,L,PB,yB);if(yB<tope)h.lisa(c,L,yB,tope,f.p-B,0,0)
  h.cajon(-.05,L+.05,tope-.1,tope+.45,.12,c2[0].clone().multiplyScalar(.85))
  if(L<2.4)return
  const [m,g]=vano(L,op.cada??4.2)
  for(let j=0;j<m;j++){
   const a=j*g,e=a+g,s=(a+e)/2,otra=j%2===(L>14?1:0)&&m>1,col=c2[((j>>1)+i)%c2.length]
   if(otra){const o=op.saliente?.9:.05;if(op.saliente)h.cajon(a+.1,e-.1,PB+.2,tope,o,col);else h.cara('solid',col,a+.1,e-.1,PB,tope,o)
    if(op.b){h.cristal(a+.5,e-.5,PB+.3,tope-.4,o+.02);for(let k=1;k<f.p;k++){const y=alto(k);if(k<4)h.cajon(a+.3,e-.3,y-.1,y+.08,.95,marco);else h.cara('solid',marco,a+.3,e-.3,y-.12,y+.9,o+.05);if(k<4)h.cara('solid',marco,a+.3,e-.3,y+.08,y+.95,.95)}continue}
    for(let k=1;k<f.p;k++)h.cristal(s-g*.3,s+g*.3,alto(k)+.95,alto(k)+2.25,o+.02)
    continue}
   for(let k=1;k<B;k++){const y=alto(k),w=op.plano?g*.32:g*.27;h.cara('solid',marco,s-w-.08,s+w+.08,y+.8,y+2.3,.02);h.cristal(s-w,s+w,y+.88,y+2.22,.03)}
  }
  if(op.plano)for(let j=0;j<=m;j+=2){const s=min(L-.15,max(.15,j*g));h.cara('solid',c2[0].clone().multiplyScalar(.9),s-.15,s+.15,0,tope,.14)}
  // Primer piso: vidriera en los que tienen locales; si no, ventanas y una portería con su marquesina.
  if(op.local&&L>6){for(let j=0;j<m;j++)h.cristal(j*g+.3,(j+1)*g-.3,.2,2.9,.03);h.cajon(0,L,PB-.35,PB,.5,rgb('#4a4541'))}
  else for(let j=0;j<m;j++){const s=(j+.5)*g;if(manda&&j===m>>1&&L>9){h.poner('an_pe0',s,.1,.04,1.8,2.5);h.cajon(s-1.6,s+1.6,2.75,2.95,1.4,rgb('#55585b'))}else h.cristal(s-g*.26,s+g*.26,1,2.3,.03)}
 }},
 // Clínica La Colina: fajas de tablilla gris, ventana corrida y las puntas de la cuña en ladrillo.
 clinica:{lejos:'#8f877c',uso:2,entero:true,franja:'#3a3f42',frente(q){
  const {h,l:{L},rgb,tope,f}=q,gris=rgb('#918a7f'),lad=blanco(rgb,'#a5583f'),w=L>30?7:min(3,L*.25)
  h.cara('panete',rgb('#6f6a62'),0,L,-1.5,PB);h.cristal(w,L-w,.4,3,.04);h.cara('panete',gris,0,L,PB,tope+.8)
  for(let k=1;k<f.p;k++){const y=alto(k);h.cristal(w,L-w,y+1.15,y+2.35,.04);if(k<5)for(const t of [.25,.6,.95])h.cara('solid',rgb('#7b746a'),w,L-w,y+t-.03,y+t+.03,.03)}
  for(const [a,e] of [[0,w],[L-w,L]]){h.cara('tolete',lad,a,e,-1.5,tope+.8,.12);for(let k=0;k<f.p;k++){const y=k?alto(k):0,s=(a+e)/2;if(e-a>2)h.cristal(s-(e-a)*.24,s+(e-a)*.24,y+1.1,y+2.3,.15)}}
  h.cajon(-.05,L+.05,tope+.7,tope+.95,.2,rgb('#6a4a3c'));if(L>30)marca(q,'clinicacolina',L*.72,tope-5.6,13,4.4,.1)
 }},
 // El edificio de la 134: vidrio azul de lado a lado bajo una cubierta gruesa de concreto; los testeros, de concreto y curvos.
 curvo:{lejos:'#8fa2ae',uso:2,entero:true,frente(q){
  const {h,l:{L},rgb,tope}=q,con=rgb('#cbc8bd'),T=tope+.9;if(L<30){testero(q);return}
  h.cara('panete',con,0,L,-1.5,1.3);h.cristal(.8,L-.8,1.3,T-1.1,.05);const m=rgb('#dfe3e4');barras(h,m,.8,L-.8,1.3,T-1.1,2.2,.1);for(const y of [3.6,5.9])if(y<T-1.6)h.cara('solid',m,.8,L-.8,y,y+.07,.1)
  h.cajon(-.2,L+.2,T-1.1,T,1.3,con);h.cajon(0,.8,1.3,T-1.1,.7,con);h.cajon(L-.8,L,1.3,T-1.1,.7,con)
 },costado(q){if(q.l.L<30)testero(q)}},
 // El magenta de la 132: dos pisos sobre columnas, con dos cintas de vidrio oscuro.
 magenta:{lejos:'#b45a99',uso:3,entero:true,franja:'#3a3438',frente({h,l:{L},rgb,tope,f}){
  const c=rgb(f.c),osc=rgb('#322d31');h.cara('solid',osc,0,L,-1.5,PB-.1);const [m,g]=vano(L,6);for(let j=0;j<=m;j++){const s=min(L-.3,max(.3,j*g));h.cajon(s-.2,s+.2,-1.5,PB-.1,.35,rgb('#4a4448'))}
  h.cajon(0,L,PB-.1,tope+.7,.5,c);const a=L>20?L*.06:L*.3,e=L>20?L*.88:L*.7
  for(let k=1;k<f.p;k++){const y=alto(k);h.cristal(a,e,y+.6,y+2.3,.53);barras(h,rgb('#7c4473'),a,e,y+.6,y+2.3,2.4,.56)}
  if(L>20)h.cara('solid',rgb('#b8488c'),L*.88,L*.94,PB,tope+.6,.52)
 }},
 // Sus vecinos: el mismo color, con una hilera de ventanas de marco naranja y toldo claro sobre los locales.
 arcos:{lejos:'#b45a99',uso:3,entero:true,franja:'#2c2a2e',frente({h,l:{L},rgb,tope}){
  h.cara('panete',rgb('#a5629a'),0,L,-1.5,tope+.5);const [m,g]=vano(L,3.4);if(L<3)return
  for(let j=0;j<m;j++){const s=(j+.5)*g;h.cristal(j*g+.3,(j+1)*g-.3,.3,2.7,.03);h.cara('solid',rgb('#d98a3c'),s-.85,s+.85,PB+.55,PB+2.35,.02);h.cristal(s-.7,s+.7,PB+.7,PB+2.2,.04)}
  h.cajon(0,L,2.8,3.4,1,rgb('#d3e0e4'));h.cajon(0,L,tope+.4,tope+.62,.25,rgb('#7c4473'))
 }},
 // Bodega o concesionario: muro, puertas anchas, vitrina y tablero corrido.
 nave:{lejos:'#a9a9a4',uso:3,entero:true,frente(q){
  const {h,l:{L},rgb,tope,f,manda}=q,op=f.op,T=max(tope,5.6);h.cara('panete',rgb(f.c),0,L,-1.5,T);if(L<6)return
  const [m,g]=vano(L,5.4);for(let j=0;j<m;j++){const a=j*g+.4,e=(j+1)*g-.4;if((j+f.p)%3===1){h.poner('c2',(a+e)/2,.05,.04,min(4.4,e-a),3.1)}else{h.cristal(a,e,.35,3,.03);h.cara('solid',rgb('#3a3d40'),(a+e)/2-.04,(a+e)/2+.04,.35,3,.05)}}
  h.cajon(0,L,3.4,4.9,.4,rgb(op.banda??'#8c2f2c'));if(op.marca&&manda)marca(q,op.marca,L*.5,3.6,min(17,L-2),1.05,.43);h.cajon(-.05,L+.05,T,T+.25,.2,rgb('#6d7174'))
 }},
 // Almacenes de motos: caja negra, o de dos pisos con vitrina abajo, tablero de color y ventanas.
 negro:{lejos:'#2a2b2e',uso:3,entero:true,franja:'#141517',frente(q){
  const {h,l:{L},rgb,tope,f}=q,neg=rgb(f.c),T=tope+1.2;h.cara('panete',neg,0,L,-1.5,T);if(L<4)return
  h.cristal(.6,L-.6,.2,2.9,.03);h.cajon(0,L,3,3.25,.5,rgb('#0f1012'));if(f.op.marca)marca(q,f.op.marca,L/2,4.1,L-1,2.3,.05);barras(h,rgb('#3b3d41'),0,L,3.3,T-.2,2.6,.03)
 }},
 taller:{lejos:'#b9b9b4',uso:3,entero:true,franja:'#2c2e31',frente(q){
  const {h,l:{L},rgb,tope,f}=q;h.cara('panete',rgb(f.c),0,L,-1.5,tope);if(L<4)return
  h.poner('c2',L*.27,.1,.03,min(3.6,L*.44),2.6);h.cristal(L*.53,L-.4,.35,2.7,.03);h.cajon(0,L,2.95,4.05,.3,rgb(f.op.banda));if(f.op.marca)marca(q,f.op.marca,L*.5,3.1,L-1.2,.75,.33)
  const [m,g]=vano(L,3);for(let j=0;j<m;j++)h.cristal((j+.2)*g,(j+.8)*g,4.5,tope-.35,.03);h.cajon(-.03,L+.03,tope-.1,tope+.15,.12,rgb('#8f8d86'))
 }},
 // San Jerónimo: nave baja de ladrillo tras la reja; el campanario va aparte.
 jeronimo:{lejos:'#a4553c',uso:2,entero:true,frente({h,l:{L},rgb,tope}){
  h.cara('tolete',blanco(rgb,'#a4553c'),0,L,-1.5,tope+.4);const [m,g]=vano(L,3.2);if(L>4)for(let j=0;j<m;j++)h.cristal((j+.25)*g,(j+.75)*g,.5,2.9,.03);h.cajon(-.4,L+.4,tope+.2,tope+.6,.7,rgb('#5f6264'))
 }},
 // Cuadros grises y verde azulados sobre la vitrina corrida.
 cuadros:{lejos:'#7b8b92',uso:3,entero:true,franja:'#2b2d31',frente({h,l:{L},rgb}){
  const T=7,cs=['#8a8d92','#4c5058','#2fa0a8','#6d7178','#a4a7ab'].map(c=>rgb(c));h.cara('panete',rgb('#3a3d42'),0,L,-1.5,T);if(L<4)return
  const [m,g]=vano(L,3.1),H=(T-3.3)/2;for(let j=0;j<m;j++){h.cristal(j*g+.12,(j+1)*g-.12,.25,3,.03);for(let k=0;k<2;k++)h.cara('solid',cs[(j*3+k*2+(j>>1))%5],j*g,(j+1)*g,3.3+k*H,3.3+(k+1)*H,.05)}
 }},
 // Bodytech: marco gris y cinco pisos de celosía rojiza de lado a lado.
 celosia:{lejos:'#a2573f',uso:2,entero:true,franja:'#2e3033',frente(q){
  const {h,l:{L},rgb,tope,f}=q,gris=rgb('#5d5c5a'),rojo=rgb('#b4492f');h.cara('panete',gris,0,L,-1.5,tope+1.2);if(L<4)return
  h.cristal(.3,L-.3,.25,3,.04);h.cajon(0,L,3.1,3.9,.35,rgb('#2b2d30'));if(f.op.marca)marca(q,f.op.marca,L*.5,tope+.1,L-1.5,.95,.05)
  h.cara('solid',rgb('#7c2f1f'),.5,L-.5,PB+.7,tope-.1,.06);for(let k=1;k<f.p;k++){const y=alto(k);for(const t of k<4?[.75,1.35,1.95,2.55]:[1.05,2.25])if(y+t<tope-.2)h.cara('solid',rojo,.5,L-.5,y+t-.2,y+t+.2,.2);h.cara('solid',gris,.4,L-.4,y+.32,y+.5,.24)}
  barras(h,gris,.4,L-.4,PB+.7,tope-.1,4,.26)
 }},
 // Suzuki de la 48: vidrio azul en dos pisos bajo un tablero azul.
 azulejo:{lejos:'#3c5f9f',uso:3,entero:true,franja:'#1d3f7a',frente(q){
  const {h,l:{L},rgb,tope,f}=q,az=rgb('#2456a5');h.cara('panete',az,0,L,-1.5,tope+.4);if(L<4)return
  h.cristal(.4,L-.4,.2,2.9,.04);h.cajon(0,L,3,3.5,.4,rgb('#e9eaea'));h.cristal(.4,L*.72,3.8,tope-1.4,.04);barras(h,rgb('#c9ced2'),.4,L*.72,3.8,tope-1.4,1.8,.07);h.cajon(0,L,tope-1.2,tope+.5,.35,az);if(f.op.marca)marca(q,f.op.marca,L*.5,tope-.95,L-1.6,1.1,.39)
 }},
 // Hotel del Puente: bloque habano en despiece de piedra, ventana de marco oscuro, zócalo verde y el nombre en dorado.
 hotel:{lejos:'#c9bd9e',uso:0,entero:true,franja:'#2f4a38',frente(q){
  const {h,l:{L},rgb,tope,f,manda}=q,ver=rgb('#2c4a37');h.cara('panete',rgb('#cdc1a2'),0,L,PB,tope+.6);h.cara('panete',ver,0,L,-1.5,PB);if(L<4)return
  const [m,g]=vano(L,3.2);for(let j=0;j<m;j++){const s=(j+.5)*g;h.cristal(s-g*.33,s+g*.33,.5,2.5,.03);for(let k=1;k<f.p;k++){const y=alto(k);h.cara('solid',rgb('#3a352e'),s-.95,s+.95,y+.75,y+2.25,.02);h.cristal(s-.85,s+.85,y+.85,y+2.15,.04)}}
  for(let y=PB+.7;y<tope;y+=1.4)h.cara('solid',rgb('#b3a788'),0,L,y-.015,y+.015,.012)
  h.cajon(0,L,2.75,3.5,.35,rgb('#23382b'));h.cajon(-.05,L+.05,tope+.5,tope+.75,.3,ver);if(manda){marca(q,'hotelpuente',L*.5,2.86,L-1,.5,.38);h.cajon(.05,1.25,PB+.2,tope+.4,.3,ver);marca(q,'hotelpuentetira',.65,PB+.5,1,tope-PB-.5,.33)}
 }},
 // Ladrillo de tres pisos con recuadros profundos de vidrio.
 huecos:{lejos:'#a9573a',uso:2,entero:true,frente({h,l:{L},rgb,tope}){
  h.cara('tolete',blanco(rgb,'#b25a3c'),0,L,-1.5,tope+1);if(L<7)return;const [m,g]=vano(L,11);for(let j=0;j<m;j++){const a=j*g+1.6,e=(j+1)*g-1.6;h.cara('solid',rgb('#c9bda6'),a,e,3.6,tope-.6,.03);h.cristal(a+.3,e-.3,4,tope-1,.05);h.cristal(a,e,.4,2.6,.04)}
 }},
 // Pío X: muro habano con ventanas altas entre machones y alero de teja.
 piox:{lejos:'#a58f70',uso:2,entero:true,frente({h,l:{L},rgb,tope,pon}){
  const T=tope+1.6;h.cara('panete',rgb('#b8a27e'),0,L,-1.5,T);if(L>4){const [m,g]=vano(L,3.6);for(let j=0;j<m;j++){const s=(j+.5)*g;h.cristal(s-g*.3,s+g*.3,1.2,T-1,.03);h.cara('solid',rgb('#6f5a42'),s-g*.3,s+g*.3,3.3,3.6,.05)}for(let j=0;j<=m;j++){const s=min(L-.25,max(.25,j*g));h.cajon(s-.25,s+.25,-1.5,T-.4,.3,rgb('#8f7857'))}}
  pon('solid',[h.P(-.4,T-.3,.9),h.P(-.4,T+.9,-2),h.P(L+.4,T+.9,-2),h.P(L+.4,T-.3,.9)],rgb('#8f4f38'),L4)
 }},
 // Rectificadora de la 37 Sur: cuerpo gris alto con rejilla de vidrio y cornisa de ladrillo.
 rectificadora:{lejos:'#5a5c5f',uso:3,entero:true,franja:'#2e3033',frente({h,l:{L},rgb,tope}){
  h.cara('panete',rgb('#4a4c50'),0,L,-1.5,tope);if(L<4)return;h.poner('c2',L*.3,.05,.04,min(4.5,L*.5),3);h.poner('p4',L*.75,.1,.04,1,2.2)
  h.cristal(.6,L-.6,PB+.4,tope-.6,.04);const g=rgb('#c9c3b2');barras(h,g,.6,L-.6,PB+.4,tope-.6,1.2,.07);for(let y=PB+1.5;y<tope-.8;y+=1.2)h.cara('solid',g,.6,L-.6,y-.03,y+.03,.07);h.cajon(-.1,L+.1,tope-.4,tope+.9,.5,rgb('#a0583f'))
 }},
 amarillo:{lejos:'#d9a22c',uso:3,entero:true,franja:'#2c2d30',frente({h,l:{L},rgb,tope}){
  h.cara('panete',rgb('#e2a728'),0,L,-1.5,max(4,tope));if(L<4)return;h.poner('c2',L*.72,.05,.04,min(4.5,L*.36),3);h.poner('bca_q3',L*.25,.4,.04,L*.4,1.9)
  h.cajon(0,L,max(4,tope),max(4,tope)+.9,.15,rgb('#b5382f'))
 }},
 // Esquina de la 43 Sur: cuatro pisos de ventana corrida entre fajas rojas.
 fajasRojas:{lejos:'#a86a5c',uso:3,entero:true,franja:'#2f3134',frente({h,l:{L},rgb,tope,f}){
  h.cara('panete',rgb('#c4bdaf'),0,L,-1.5,tope);if(L<3)return;const [m,g]=vano(L,3.4);for(let j=0;j<m;j++)h.cristal(j*g+.25,(j+1)*g-.25,.3,2.6,.03)
  h.cajon(0,L,2.8,3.6,.35,rgb('#b23a30'));for(let k=1;k<f.p;k++){const y=alto(k);h.cristal(.2,L-.2,y+.95,y+2.25,.04);h.cara('solid',rgb('#b23a30'),0,L,y+.2,y+.9,.06);if(k<4)barras(h,rgb('#e4e1d8'),.2,L-.2,y+.95,y+2.25,1.5,.07)}h.cajon(-.1,L+.1,tope-.1,tope+.2,.4,rgb('#8f8a80'))
 }}
}
const tabla={}
for(const [c,l] of Object.entries(vistos))for(const [id,fila] of Object.entries(l)){const f=deFila(fila);const m=MODELOS[f.op.m];f.modelo=m&&f.op.m==='conjunto'?{...m,lejos:f.c}:m;(tabla[c]??={})[id]=f}
export const predios=tabla
export const sustituye=(id,celda)=>!!tabla[celda]?.[id]

// --- Dónde va la avenida ---
const deCelda=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
// Centro y medio ancho a la altura z, o null antes de la 170 y después de la Autopista Sur.
function avenida(z){
 const k=(z-inicio)/40,i=floor(k),a=eje[i],b=eje[i+1];if(!a||!b)return null
 const t=k-i;return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
}
const porCelda=new Map
for(const q of islas){const r=q[1];let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<r.length;i+=2){a=min(a,r[i]);b=max(b,r[i]);c=min(c,r[i+1]);d=max(d,r[i+1])}q[2]=[a,b,c,d]
 for(let i=floor((a+128)/256);i<=floor((b+128)/256);i++)for(let j=floor((c+243)/256);j<=floor((d+243)/256);j++){const k=i+'_'+j;porCelda.has(k)?porCelda.get(k).push(q):porCelda.set(k,[q])}}
export const celdasBoyaca=[...new Set([...porCelda.keys(),...Object.keys(tabla),...Object.keys(pasto),...Object.keys(copas),...Object.keys(canal),...Object.keys(sueltos),...prados.flatMap(([a,b,s,w])=>{const o=[];for(let z=a;z<=b;z+=60){const q=avenida(z);if(q)for(const u of [0,w])o.push(deCelda(q[0]+s*(q[1]+u),z))}return o})])]
function dentro(r,x,z){let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const a=r[i],c=r[i+1],e=r[j],g=r[j+1];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
export const SEMI=1.5
// Lo pregunta ciudad.js por cada losa del borde: ancho de la franja del separador en ese punto, negativo donde es de concreto.
export function separadorVerde(x,z){
 for(const [tipo,r,[a,b,c,d]] of porCelda.get(deCelda(x,z))??[]){
  if(x<a||x>b||z<c||z>d||!dentro(r,x,z))continue
  // Ancho sobre la horizontal, entre las dos orillas que encierran el punto; el contorno viene crecido 1,2 m.
  let lo=-1e9,hi=1e9,k=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)){const t=(z-r[i+1])/(r[j+1]-r[i+1]),q=r[i]+(r[j]-r[i])*t;if(q<=x&&q>lo){lo=q;k=(r[j]-r[i])/(r[j+1]-r[i+1])}if(q>x)hi=min(hi,q)}
  const W=(hi-lo)/hypot(1,k)/2-1.2
  // Junto al canal abierto la berma llega hasta su muro.
  if(tipo===2)return -max(.36,min(2.57,abiertos.some(([a,b])=>z>a&&z<b)?W-SEMI:W+.06))
  return tipo*min(2.57,max(.36,W+.06))
 }
 // Las colas de un separador, de menos de 40 cm, no llegan a isla: sin esto la losa de 2,57 m quedaba atravesada en el carril.
 const q=avenida(z);return q&&abs(x-q[0])<q[1]-7.5?-.3:0
}
// Andenes de la avenida: 1 quita los sardineles de colores del barrio, 2 también su baldosa y 3 pone ladrillo, como al norte de la 127, del
// Salitre a la 13 y en el sur. Ver ciudad.js.
separadorVerde.sinPintar=(x,z)=>{const q=avenida(z);if(!q||abs(x-q[0])>q[1]+3)return 0;return abs(x-q[0])<q[1]-1?2:z<-2100||z>4100&&z<6500||z>11600?3:2}
// Piso base en pasto de las zonas verdes de los lados.
export function pradoBase(id){
 const [i,j]=id.split('_').map(Number),x0=i*256-128,z0=j*256-243,mios=prados.filter(([a,b])=>a<z0+256&&b>z0);if(!mios.length)return null
 const q=avenida(z0+128)??avenida(min(z0+250,12600));if(!q||abs(q[0]-x0-128)>420)return null
 return (x,z)=>{const q=avenida(z);if(!q)return false;const d=x-q[0],s=d>0?1:-1,w=abs(d)-q[1];return w>2.4&&mios.some(([a,b,l,m])=>l===s&&z>a&&z<b&&w<m)}
}
// Corre al abrir la celda, antes de pasar los bordes a metros: quita los retazos de los cruces y los árboles que caían en el canal o en sus bermas, y pone los que faltan.
const alCanal=(x,z)=>(canal[deCelda(x,z)]??[]).some(([a,b])=>{const u=b[0]-a[0],v=b[1]-a[1],t=((x-a[0])*u+(z-a[1])*v)/(u*u+v*v);return t>=0&&t<=1&&abs((x-a[0])*a[2]+(z-a[1])*a[3])<SEMI+1.9})
// Una copa bajo una pasarela la atraviesa: fuera las que quedan a menos de 3,5 m de un vano o de una rampa.
const alPuente=(x,z)=>pasarelasBoyaca.some(p=>abs(p[2][0][1]-z)<110&&p[3].some(([,,q])=>q.some((e,i)=>{if(!i)return false;const [a,c]=q[i-1],u=e[0]-a,v=e[1]-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-c-v*t)<3.5})))
export function arboladoOnce(id,d){
 if(sueltos[id])d[4]=d[4].filter(b=>!(b.length<12&&sueltos[id].some(([x,z])=>b[0][0]===x&&b[0][1]===z)))
 if(canal[id])d[3]=d[3].filter(([x,z])=>!alCanal(x,z))
 for(const a of copas[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
 d[3]=d[3].filter(([x,z])=>!alPuente(x,z))
}

// --- Canal Boyacá: pretil, talud de concreto a la vista, hilo de agua al fondo y baranda ---
const HONDO=1.45,MURO=.62,FONDO=.72
export const cortar127=cortarFranja(Object.fromEntries(Object.entries(canal).map(([c,l])=>[c,l.map(([a,b])=>({a,b}))])),()=>[SEMI,SEMI])
export function murosInstitucionales(id,rect){
 for(const [a,b] of canal[id]??[])rect((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1])+.03,2*SEMI+.4,atan2(b[1]-a[1],b[0]-a[0]))
 for(const [x,z,X,Z] of rejaEn(id))rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.12,atan2(Z-z,X-x))
}
function cauce(b,l,n,mats){
 // De lejos, sólo el fondo, en paños de treinta metros.
 if(!n){let i=0;while(i<l.length){let j=i;while(j+1<l.length&&j-i<3&&l[j+1][0][1]===l[j][1][1])j++;const a=l[i][0],c=l[j][1],P=(p,w)=>[p[0]+w*p[2],-.25,p[1]+w*p[3]];b.face('solid',[P(a,SEMI),P(c,SEMI),P(c,-SEMI),P(a,-SEMI)],0x6c7670);i=j+1}return}
 for(const [a,c,abre,cierra] of l){
  const P=([x,z,u,v],w,y)=>[x+w*u,y,z+w*v]
  // Agua de los lagos del juego (mats.estanque: ondas y reflejo del cielo) sobre un lecho opaco de la misma planta; la orilla nace debajo de ella.
  const lamina=(w,y)=>[P(a,w,y),P(c,w,y),P(c,-w,y),P(a,-w,y)]
  b.face('solid',lamina(FONDO+.1,-HONDO-.05),0x2b3630);if(mats.estanque)b.face('estanque',lamina(FONDO+.06,-HONDO),0xffffff)
  for(const r of [-1,1]){
   // Cada cara por el lado que se ve: hacia el agua, hacia la berma y por encima.
   const cara=(p,col)=>b.face('cement',r>0?p:p.reverse(),col,p.flatMap(([x,y,z])=>[(z-a[1])/4,(x-a[0]+y)/4])),i=r*SEMI,o=r*(SEMI+.2)
   const f=r*FONDO;cara([P(a,f,-HONDO-.05),P(a,i,-.05),P(c,i,-.05),P(c,f,-HONDO-.05)],0xbab7ac);cara([P(a,i,-.05),P(a,i,MURO),P(c,i,MURO),P(c,i,-.05)],0xb0ada2);cara([P(c,o,0),P(c,o,MURO),P(a,o,MURO),P(a,o,0)],0xb3b0a6);cara([P(a,i,MURO),P(a,o,MURO),P(c,o,MURO),P(c,i,MURO)],0xc2c0b8)
   if(n<2)continue
   const m=r*(SEMI+.1);for(const y of [.82,1.02])for(const [e,f] of [[a,c],[c,a]])b.face('solid',[P(e,m,y),P(e,m,y+.07),P(f,m,y+.07),P(f,m,y)],0x7d8386)
   for(const t of [.25,.75]){const x=a[0]+(c[0]-a[0])*t+m*a[2],z=a[1]+(c[1]-a[1])*t+m*a[3];b.box('solid',0x6f7578,x,.84,z,.07,.46,.07,0)}
  }
  for(const [k,p,s] of [[abre,a,1],[cierra,c,-1]])if(k){const q=[P(p,-SEMI-.2,-HONDO),P(p,-SEMI-.2,MURO),P(p,SEMI+.2,MURO),P(p,SEMI+.2,-HONDO)];b.face('cement',q,0x8f8d84);b.face('cement',[...q].reverse(),0x8f8d84)}
 }
}
// --- Reja de malla sobre el separador, de la 95 a la 99 ---
const tramosReja=[];for(let z=reja[0];z<reja[1];z+=8){const a=avenida(z),b=avenida(z+8);if(a&&b&&separadorVerde(a[0],z)>1&&separadorVerde(b[0],z+8)>1)tramosReja.push([a[0],z,b[0],z+8])}
const rejaEn=id=>tramosReja.filter(([x,z,X,Z])=>deCelda((x+X)/2,(z+Z)/2)===id)
function malla(b,n,l,T){
 const c=new T.Color('#c9cecd');for(const [x,z,X,Z] of l){const P=(t,y)=>[x+(X-x)*t,y,z+(Z-z)*t]
  for(const y of n>1?[.35,.75,1.15,1.55,1.95]:[.35,1.95])for(const [s,e] of [[0,1],[1,0]])b.face('solid',[P(s,y),P(s,y+.05),P(e,y+.05),P(e,y)],c,L4)
  for(const t of n>1?[0,.33,.67]:[0]){const q=P(t,1.1);b.box('solid',c,q[0],1.1,q[2],.07,1.9,.07,0)}}
}
// --- Campanario de San Jerónimo: prisma blanco con su cruz ---
export const torre={celda:'-20_13',x:-5054.5,z:3180}
function campanario(b,n,T,altura){
 const {x,z}=torre,bl=new T.Color('#e9e8e3');b.box('solid',bl,x,6,z,2.2,12.6,2.2,0);if(!n)return
 b.box('solid',new T.Color('#2e3033'),x,13.3,z,.12,2,.12,0);b.box('solid',new T.Color('#2e3033'),x,13.7,z,.12,.12,1.1,0)
}
// Pieza plana mirando al cielo, partida en abanico.
function plancha(b,m,r,y,c,k){
 const p=[];for(let i=0;i<r.length;i+=2)p.push([r[i],y,r[i+1]])
 for(let i=2;i<p.length;i++){const q=[p[0],p[i-1],p[i]];if((q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0])>0)q.reverse();b.face(m,q,c,q.flatMap(([x,,z])=>[x/k,z/k]))}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(tabla[t.id])yield* dibujarPredios(b,t,n,d,altura,T,mats,tabla[t.id])
 if(t.id===torre.celda)campanario(b,n,T,altura)
 // El hueco de cada retazo, de asfalto como la calzada común (ciudad.js: 'road' a 18,5 cm), un pelo más abajo.
 for(const [,,r] of sueltos[t.id]??[])plancha(b,'road',r,.181,new T.Color(0xbcbcbf),6.3)
 if(canal[t.id]){cauce(b,canal[t.id],n,mats);yield}
 if(n){const verde=new T.Color(0x99c67c),gris=new T.Color(0xc7c3b8);for(const r of pasto[t.id]??[])plancha(b,'grass',r,.262,verde,5.8);for(const r of losa[t.id]??[])plancha(b,'paving',r,.284,gris,2.9);yield}
 const l=rejaEn(t.id);if(n&&l.length)malla(b,n,l,T)
}
