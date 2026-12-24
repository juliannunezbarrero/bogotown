// Calle 45, de la Séptima a la Carrera 30: la hilera tudor de los bares, las casas blancas de balcón, Radio Melodía, el
// torreón de la 15, las cuadras de murales de la 19, el Colegio El Carmelo, la bomba, el muro pintado y el separador de
// pasto. Usa el dibujante de la Carrera 13 (chapineroTrece.js) con la ficha vista en la calle
// (calle45Datos.js). Sin materiales ni texturas nuevas. El detalle va sólo de cerca y en las caras que dan a la calle.
import {dibujarPredios,deFila} from './chapineroTrece.js'
import {marca,vano,rejas,vestibulo,liso,asfaltar,separadorDe} from './calle45Piezas.js'
import {vistos,bomba,muro,bicicletas} from './calle45Datos.js'
import {contornos,duros,eje,sueltos,pasto,copas} from './calle45Separador.js'
import './calle45Marcas.js'
import {piezas} from './casasPiezas.js'
import {pieles} from './casasPieles.js'
const {min,max,round,floor,ceil,hypot,abs,cos,sin,atan2,PI}=Math,PB=3.45,PISO=2.8,L4=[0,0,0,1,1,1,1,0],L3=[0,0,.5,1,1,0]
const azar=(i,k=0)=>{const v=sin((i+1)*12.9898+k*78.233)*43758.5453;return v-floor(v)}

// --- Piezas comunes ---
// Triángulo de base a → e y punta en (s, t), mirando a la calle.
const pico=({h,pon},c,a,e,l,s,t,o)=>pon('solid',[h.P(a,l,o),h.P(s,t,o),h.P(e,l,o)],c,L3)
// Viga inclinada entre dos puntos, de menor a mayor s.
const viga=({h,pon},c,[a,y],[e,Y],g,o)=>pon('solid',[h.P(a,y-g/2,o),h.P(a,y+g/2,o),h.P(e,Y+g/2,o),h.P(e,Y-g/2,o)],c,L4)
// Ventana con marco de color, travesaño y alféizar.
function ventana({h,rgb},s,w,y,H,marco,{o=.03,alfeizar=true}={}){
 h.cara('solid',marco,s-w/2-.13,s+w/2+.13,y-.13,y+H+.13,o-.012);h.cristal(s-w/2,s+w/2,y,y+H,o);h.cara('solid',rgb('#e4e3dc'),s-.03,s+.03,y,y+H,o+.02)
 if(alfeizar)h.cajon(s-w/2-.2,s+w/2+.2,y-.32,y-.13,.22,marco)
}
const tejaDe=(q,o)=>{const [k,E]=pieles.teja;return [k*128+64,0,k*128+64,o/E]}
// Agua de teja: cuatro puntos en el orden de una cara (bajo, alto, alto, bajo).
function agua(pon,rgb,capas,p,largo,fondo){
 if(!capas){pon('solid',p,rgb('#8a4c39'),L4);return}
 const [u,,,v]=tejaDe(0,fondo),B=u+largo/pieles.teja[1];pon('pielPopular',p,rgb('#f2e6dc'),[u,0,u,v,B,v,B,0])
}
// Techo de teja a dos aguas con la cumbrera paralela a la calle. Va en los tres niveles: es lo que se ve desde lejos.
function tejado({lado,pral,ring,rgb,pon,tope,capas,f}){
 const h=lado(pral),{x,z,u,v}=pral;let a=1e9,e=-1e9,l=1e9,t=-1e9,A=0
 ring.forEach(([X,Z],i)=>{const s=(X-x)*u+(Z-z)*v,d=-((X-x)*v-(Z-z)*u),[p,q]=ring[(i+1)%ring.length];a=min(a,s);e=max(e,s);l=min(l,d);t=max(t,d);A+=X*q-p*Z})
 // Si el lote no es una caja, el techo cubre sólo la crujía del frente: así no cuelga sobre el vecino.
 if(abs(A)/2/((e-a)*(t-l))<.78){a=0;e=pral.L;l=0;t=min(t,6)}
 const m=(l+t)/2,y=tope-.12,Y=y+min(2.6,(t-l)*.24),P=(s,y,d)=>h.P(s,y,-d),muro=rgb(f.c,.92)
 // En la tudor el techo no vuela: el hastial va a ras del muro y el alero le pasaría por delante.
 const vuelo=f.op.m==='tudor'?0:.6;agua(pon,rgb,capas,[P(a-.15,y,l-vuelo),P(a-.15,Y,m),P(e+.15,Y,m),P(e+.15,y,l-vuelo)],e-a,hypot(m-l,Y-y));agua(pon,rgb,capas,[P(e+.15,y,t),P(e+.15,Y,m),P(a-.15,Y,m),P(a-.15,y,t)],e-a,hypot(m-l,Y-y))
 pon('solid',[P(a,y,t),P(a,Y,m),P(a,y,l)],muro,L3);pon('solid',[P(e,y,l),P(e,Y,m),P(e,y,t)],muro,L3)
}
const vidrio=({h,pon},c,a,e,l,t,o)=>pon('glass',[h.P(a,l,o),h.P(a,t,o),h.P(e,t,o),h.P(e,l,o)],c,[3,-1024,3,-1023,0,-1023,0,-1024])
// Puerta y vitrinas de un primer piso de casa con su muro de color.
function bajo(q,c,{puerta=.5,rejilla='#3a3d40',vidrio=true}={}){
 const {h,l:{L},rgb}=q;h.cara('panete',rgb(c),0,L,-1.5,PB);h.cara('an_granito',rgb('#8f8a86'),0,L,-1.5,.35,.012);if(L<2.4)return
 const s=min(L-.8,max(.8,L*puerta));h.poner('p4',s,.15,.03,1.15,2.3)
 for(const [a,e] of [[.45,s-1],[s+1,L-.45]])if(e-a>1.2){if(vidrio){h.cristal(a,e,.75,2.55,.03);rejas(h,rgb,a,e,.75,2.55,rejilla,.9,.05)}else h.poner('c2',(a+e)/2,.1,.03,min(3.2,e-a),2.5)}
}
// Balcón de madera: antepecho macizo, postes, vidrio y techito.
function balcon({h,rgb,pon},a,e,y,c,{o=.95,alto=2.5,cerrado=true}={}){
 const m=rgb(c),os=rgb(c,.72);h.cajon(a,e,y-.15,y+1,o,m);h.cara('solid',os,a+.12,e-.12,y+.12,y+.82,o+.015)
 if(cerrado)h.cristal(a+.05,e-.05,y+1,y+alto-.3,o-.05);rejas(h,rgb,a+.02,e-.02,y+1,y+alto-.3,c,1.05,o+.01);h.cajon(a-.05,e+.05,y+alto-.3,y+alto,o+.12,m)
 for(let s=a+.3;s<e;s+=1.4)pon('solid',[h.P(s,y-.6,.02),h.P(s,y-.15,.02),h.P(s,y-.15,o*.8)],os,[0,0,0,1,1,1])
}
// Alero con canes sobre el muro.
const alero=({h,l:{L},rgb,tope},c='#5a4234')=>{const m=rgb(c);h.cara('solid',m,0,L,tope-.32,tope-.12,.03);for(let s=.3;s<L;s+=.95)h.cajon(s-.06,s+.06,tope-.36,tope-.2,.6,m,0,{sube:false})}

const TIPOS={
 // Casa blanca de la esquina de la 8: dos miradores con teja, puerta roja con frontón y tres ventanas sobre ella.
 miradores(q){
  const {h,l:{L},rgb,manda,pon}=q;h.cara('panete',rgb('#efeeea'),0,L,-1.5,q.tope);h.cara('solid',rgb('#dcdad2'),0,L,PB-.1,PB+.05,.05);alero(q,'#e2dfd6')
  if(L<4){if(L>2)ventana(q,L/2,1,PB+.9,1.4,rgb('#efeeea'));return}
  for(const t of [.15,.5,.85])ventana(q,L*t,1,PB+.75,1.55,rgb('#e4e2da'))
  if(!manda)return
  for(const t of [.16,.82]){const s=L*t,w=1.5;h.cajon(s-w,s+w,.1,.7,.8,rgb('#efeeea'));h.cristal(s-w+.1,s+w-.1,.7,2.4,.78);rejas(h,rgb,s-w+.05,s+w-.05,.7,2.4,'#7a3a2a',.75,.8);h.cajon(s-w,s+w,2.35,2.5,.85,rgb('#8a4632'));pon('solid',[h.P(s-w-.15,2.5,1),h.P(s-w-.15,3.15,0),h.P(s+w+.15,3.15,0),h.P(s+w+.15,2.5,1)],rgb('#944e38'),L4)}
  const s=L*.49;h.cajon(s-.85,s+.85,.1,2.7,.14,rgb('#7a2f28'));h.poner('p4',s,.15,.16,1.1,2.3);pico(q,rgb('#7a2f28'),s-1.05,s+1.05,2.7,s,3.25,.15)
 },
 // La vecina: balcón cerrado de madera en voladizo sobre la puerta de arco, y rejas de forja abajo.
 balcon(q){
  const {h,l:{L},rgb,manda}=q;h.cara('panete',rgb('#efeeea'),0,L,-1.5,q.tope);alero(q)
  if(!manda){if(L>2){ventana(q,L/2,1.1,PB+.85,1.3,rgb('#7a4a36'));ventana(q,L/2,1.1,.9,1.4,rgb('#7a4a36'))}return}
  h.cajon(L/2-.75,L/2+.75,.1,2.75,.05,rgb('#dcd8cc'));h.poner('p4',L/2,.15,.07,1.1,2.35);balcon(q,.25,L-.25,PB+.05,'#8a4630')
 },
 // De la 18A al occidente: galería de madera de lado a lado sobre muro blanco, con puerta de arco.
 balconLargo(q){
  const {h,l:{L},rgb}=q;h.cara('panete',rgb('#efeeea'),0,L,-1.5,q.tope);alero(q);if(L<2)return
  balcon(q,.05,L-.05,PB+.1,'#5a3a2c',{o:.7});h.cajon(L*.5-.7,L*.5+.7,.1,2.6,.05,rgb('#6a4636'));h.poner('p4',L*.5,.15,.07,1.05,2.3);if(L>5)for(const t of [.17,.83]){h.cristal(L*t-.6,L*t+.6,.9,2.3,.03);rejas(h,rgb,L*t-.6,L*t+.6,.9,2.3,'#3a2a24',.4,.05)}
 },
 // Y su pareja: muro blanco con ventana de medio punto.
 arco(q){
  const {h,l:{L},rgb,pon}=q;h.cara('panete',rgb('#efeeea'),0,L,-1.5,q.tope);alero(q);if(L<3)return
  const s=L/2,n=8,m=rgb('#4f3428');for(let i=0;i<n;i++){const p=j=>[s-1.05*cos(PI*j/n),PB+1.35+.8*sin(PI*j/n)],[a,b]=p(i),[c,d]=p(i+1);pon('glass',[h.P(a,PB+1.35,.04),h.P(a,b,.04),h.P(c,d,.04),h.P(c,PB+1.35,.04)],rgb('#4a4038'),[1,-1024,1,-1023,0,-1023,0,-1024]);viga(q,m,[a,b],[c,d],.16,.06)}
  h.cristal(s-1.05,s+1.05,PB+.65,PB+1.35,.04);rejas(h,rgb,s-1.05,s+1.05,PB+.65,PB+2,'#4f3428',.5,.06);h.cara('solid',m,s-1.15,s+1.15,PB+.52,PB+.66,.07)
  for(const t of [.22,.78]){h.cristal(L*t-.6,L*t+.6,.9,2.3,.03);rejas(h,rgb,L*t-.6,L*t+.6,.9,2.3,'#3a2a24',.4,.05)}
 },
 // Casona ocre de la 14A: balconcito de forja al centro, ventanas blancas y reja de local abajo.
 ocre(q){
  const {h,l:{L},rgb,manda}=q;h.cara('panete',rgb('#dcae82'),0,L,PB,q.tope);bajo(q,'#c99a70',{puerta:.75});alero(q);if(L<3)return
  const [m,g]=vano(L,3);for(let j=0;j<m;j++)ventana(q,(j+.5)*g,1.5,PB+.95,1.15,rgb('#efe6d8'),{alfeizar:false})
  if(manda){h.cajon(L*.62-.9,L*.62+.9,PB+.1,PB+.22,.7,rgb('#5a4234'));rejas(h,rgb,L*.62-.9,L*.62+.9,PB+.22,PB+1.05,'#1f2022',.3,.68);h.cajon(0,L,2.75,2.95,1.5,rgb('#3a4a42'))}
 },
 // Casa amarilla de la 15A: corredor alto con baranda y columnas de madera naranja, sobre un muro pintado.
 balconBajo(q){
  const {h,l:{L},rgb,pon,manda}=q;h.cara('panete',rgb('#dba42e'),0,L,-1.5,q.tope);if(L<2)return
  const na='#c4622e';h.cajon(.1,L-.1,PB-.2,PB,1.3,rgb('#a8502a'));h.cara('solid',rgb(na),.1,L-.1,PB,PB+.85,1.3);h.cara('solid',rgb('#8f4526'),.25,L-.25,PB+.15,PB+.7,1.31);rejas(h,rgb,.12,L-.12,PB+.85,q.tope-.5,na,2.3,1.28);h.cajon(.05,L-.05,q.tope-.55,q.tope-.4,1.36,rgb(na));pon('solid',[h.P(0,q.tope-.42,1.5),h.P(0,q.tope,.5),h.P(L,q.tope,.5),h.P(L,q.tope-.42,1.5)],rgb('#8a4c39'),L4);alero(q,'#a8502a')
  for(const t of L>7?[.2,.5,.8]:[.5])ventana(q,L*t,1.3,PB+.9,1.25,rgb('#f0ece2'),{alfeizar:false})
  if(manda){h.cajon(0,L,-1.2,1.9,1.55,rgb('#cfcfca'),1.35);const m=max(1,round(L/3.4));for(let j=0;j<m;j++)h.poner('bca_q'+(j*3%8),(j+.5)*L/m,.15,1.57,min(3,L/m-.3),1.55)}
 }
}
const MODELOS={
 // Casa tudor: muro claro o de ladrillo, entramado a la vista, hastiales de punta, teja y local pintado abajo.
 // hastiales: [centro en fracción del frente, ancho]; franja: antepecho blanco entre pisos; torreon: [x, z].
 tudor:{lejos:'#b5a595',uso:3,entero:true,torre(q){tejado(q);if(q.f.op.torreon)torreon(q)},frente(q){
  const {h,l:{L},rgb,tope,f,manda,pon}=q,op=f.op,vg=rgb(op.viga),lad=f.m==='l',piel=lad?'tolete':'panete',c=lad?rgb(f.c).lerp(rgb('#ffffff'),.55):rgb(f.c),marco=rgb(op.vano??op.viga)
  h.cara(piel,c,0,L,PB,tope);bajo(q,op.medio?f.c:op.bajo,{puerta:manda?.72:.5,vidrio:L<6||lad});if(L<2)return
  if(op.medio&&L>6){h.cajon(.05,L*.58,.05,PB-.1,.12,rgb(op.bajo));h.poner('c2',L*.3,.1,.14,min(3.4,L*.45),2.5);h.cajon(0,L*.64,PB-.4,PB-.25,1.5,rgb('#6f7472'))}
  if(op.franja)h.cara('panete',rgb(op.franja),0,L,PB-.35,PB+.85,.03)
  if(!lad){h.cajon(0,L,PB-.1,PB+.1,.1,vg);for(const s of [.09,L-.09])h.cara('solid',vg,s-.09,s+.09,PB,tope,.05)}
  if(!manda){ventana(q,L/2,min(1.6,L-.9),PB+.95,1.35,marco);return}
  const D=min(5,(tope-PB)*1.6)
  for(const [t,w0] of op.hastiales){
   const w=min(w0,L-.2),s=min(L-w/2,max(w/2,L*t)),y0=tope-.75,H=w*.62
   // Punta: el muro sube en triángulo, con su techo de dos aguas que entra en el grande.
   pico(q,rgb(lad?'#7a4a3c':'#f1f0ea'),s-w/2,s+w/2,y0,s,y0+H,.09);viga(q,vg,[s-w/2-.15,y0-.05],[s,y0+H],.3,.13);viga(q,vg,[s,y0+H],[s+w/2+.15,y0-.05],.3,.13)
   const a=s-w/2-.25,e=s+w/2+.25,A=[h.P(a,y0-.15,.3),h.P(a,y0-.15,-D),h.P(s,y0+H+.1,-D),h.P(s,y0+H+.1,.3)],E=[h.P(e,y0-.15,.3),h.P(e,y0-.15,-D),h.P(s,y0+H+.1,-D),h.P(s,y0+H+.1,.3)].reverse(),te=rgb('#8a4c39');pon('solid',A,te,L4);pon('solid',E,te,L4)
   if(!lad){h.cara('solid',vg,s-w/2,s+w/2,y0-.12,y0+.06,.12);h.cara('solid',vg,s-w*.24-.07,s-w*.24+.07,y0,y0+H*.5,.12);h.cara('solid',vg,s+w*.24-.07,s+w*.24+.07,y0,y0+H*.5,.12);h.cara('solid',vg,s-.07,s+.07,y0+H*.62,y0+H*.95,.12)}
   ventana(q,s,min(1.1,w*.24),y0+H*.2,H*.34,marco,{o:.13,alfeizar:false})
   const b=min(2.3,w-1.4);if(lad){h.cajon(s-b/2-.15,s+b/2+.15,PB+.55,PB+2.3,.45,rgb(op.viga));h.cristal(s-b/2,s+b/2,PB+.95,PB+2.2,.47);rejas(h,rgb,s-b/2,s+b/2,PB+.95,PB+2.2,'#8a8478',.75,.49)}else ventana(q,s,b,PB+.75,1.35,marco)
  }
  if(!op.hastiales.length)ventana(q,L/2,min(1.8,L-1),PB+.95,1.35,marco)
  // Buhardilla sobre la puerta.
  if(op.lucarna){const s=min(L-1.2,L*op.lucarna);ventana(q,s,1.5,PB+.8,1.3,marco);h.cajon(s-.95,s+.95,tope-.2,tope+1.3,-.2,rgb('#f1f0ea'),-1.6);h.cristal(s-.6,s+.6,tope+.15,tope+1.05,-.18);pico(q,rgb('#f1f0ea'),s-.95,s+.95,tope+1.3,s,tope+2,-.18);viga(q,vg,[s-1.1,tope+1.22],[s,tope+2.05],.2,-.12);viga(q,vg,[s,tope+2.05],[s+1.1,tope+1.22],.2,-.12)}
  if(op.grafiti){const m=max(1,round(L/3));for(let j=0;j<m;j++)h.poner('bca_q'+(j*3%8),(j+.5)*L/m,.35,.07,min(2.7,L/m-.2),2)}
 }},
 colonial:{lejos:'#e6e2d8',uso:0,entero:true,torre:tejado,frente(q){TIPOS[q.f.op.tipo](q)}},
 // Cuadras de murales de la 19: muro de color con pedazos de pintura a la escala de la calle, ventanas con marco y cornisa.
 mural:{lejos:'#9a7f86',uso:3,entero:true,torre(q){if(q.f.op.teja||q.f.op.lucarnas)tejado(q);else techoPlano(q)},frente(q){
  const {h,l:{L},rgb,tope,f,manda,pon}=q,op=f.op,id=round(L*100),marco=rgb(op.marco);h.cara(op.ladrillo?'tolete':'panete',op.ladrillo?rgb(f.c).lerp(rgb('#ffffff'),.3):rgb(f.c),0,L,PB-.4,tope);h.cara('solid',rgb(op.tonos[0]),0,L,-1.5,PB-.4)
  h.cajon(0,L,tope-.25,tope+.1,.22,rgb(op.cornisa));if(L<1.6)return
  // Pintura: cuñas y rombos que se montan unos en otros, cada tanda un centímetro adelante.
  const alto=op.todo?tope-.4:PB+.3,m=max(1,ceil(L/2.3)),g=L/m,F=op.todo?3:2,H=(alto-.1)/F
  for(let k=0;k<F;k++)for(let j=0;j<m;j++){const i=j+k*7+id,a=j*g,e=a+g,l=.1+k*H,t=l+H,s=a+g*(.2+.6*azar(i)),c=n=>rgb(op.tonos[floor(azar(i,n)*op.tonos.length)]);pico(q,c(1),a,e,l,s,t,.02);pon('solid',[h.P(a,l,.02),h.P(a,t,.02),h.P(s,t,.02)],c(2),[0,0,0,1,1,1]);if(azar(i,3)<.45)pon('solid',[h.P(s-g*.3,l+H*.45,.03),h.P(s,t-H*.08,.03),h.P(s+g*.3,l+H*.5,.03),h.P(s,l+H*.1,.03)],c(4),L4)}
  const [n,w]=vano(L,3.3);for(let k=1;k<f.p;k++)for(let j=0;j<n;j++)if(w>1.6&&!(k===1&&!j&&manda&&(op.ojo||op.ovni)))ventana(q,(j+.5)*w,op.ancha?w-1:min(1.7,w-.9),PB+(k-1)*PISO+.85,1.35,marco,{o:.06})
  if(!manda||L<4){if(L>3)h.poner('p4',L/2,.12,.06,1.1,2.3);return}
  // Local, puerta de la casa y, donde se leyó, su aviso.
  const A=L*.42,E=L-.5,v=op.local??'#33363a';h.cajon(A-.15,E+.15,.05,2.85,.07,rgb(v));h.cristal(A,E,.7,2.5,.09);rejas(h,rgb,A,E,.7,2.5,v,1.3,.11);h.poner('p4',1.1,.12,.06,1.1,2.3)
  if(op.aviso==='cedros'){h.cajon(A-.3,E+.2,2.75,4.15,.22,rgb(op.fondo));marca(q,'cedros',(A+E)/2,2.85,E-A-.1,1.15,.24)}
  if(op.aviso==='jolly'){h.cajon(0,L,tope,tope+.95,.1,rgb('#26282c'));marca(q,'jolly',L/2,tope+.12,L-1,.72,.12);marca(q,'calavera',L/2,PB+1.1,1.7,1.15,.08)}
  if(op.ojo){marca(q,'cedrosCafe',(A+E)/2,1.4,E-A-.8,.45,.12)
   const s=1.6,y=PB+1.6,ov=(r,R,c,o)=>{const p=Array.from({length:10},(_,i)=>h.P(s-r*cos(PI*i/5),y+R*sin(PI*i/5),o));for(let i=1;i<9;i++)pon('solid',[p[0],p[i],p[i+1]],c,L3)}
   ov(1.5,1,rgb('#e0b23a'),.07);ov(1.15,.7,rgb('#f1ece0'),.08);ov(.6,.6,rgb('#2f8f8a'),.09);ov(.28,.28,rgb('#1b1c1e'),.1)}
  if(op.ovni){const s=1.5,y=PB+1.7,ve=rgb('#8fd04a');pico(q,rgb('#5a8f3a'),s-1,s+1,y-1.6,s,y,.07);pon('solid',[h.P(s-1.1,y,.08),h.P(s-.5,y+.32,.08),h.P(s+.5,y+.32,.08),h.P(s+1.1,y,.08)],ve,L4);pico(q,ve,s-.45,s+.45,y+.3,s,y+.85,.08)}
  if(op.banda)h.cara('solid',rgb('#24211f'),L*.36,L-.1,PB-.6,PB+.55,.05)
 }},
 // Interfísica: cuatro pisos crema de ventana corrida, el segundo de vidrio verde azul y el tablero blanco en la puerta.
 interfisica:{lejos:'#c4ae88',uso:2,entero:true,frente(q){
  const {h,l:{L},rgb,tope,f,manda}=q,c=rgb('#cdb892');bajo(q,'#a8936c',{puerta:.2});h.cara('panete',c,0,L,PB,tope)
  for(let k=1;k<f.p;k++){const y=PB+(k-1)*PISO;h.cristal(.2,L-.2,y+.75,y+2.35,.03);if(k===1)vidrio(q,rgb('#5b9698'),.2,L-.2,y+.75,y+2.35,.045);rejas(h,rgb,.2,L-.2,y+.75,y+2.35,'#e4e0d4',2,.06)}
  for(const s of [.12,L*.4,L-.12])h.cara('solid',rgb('#b39d76'),s-.12,s+.12,PB,tope,.12);if(L>6){h.cristal(.3,L-.3,tope,tope+2.1,-.6);h.cajon(0,L,tope+2.1,tope+2.25,.1,rgb('#4a4d50'),-3)}
  if(manda&&L>6){h.cajon(.4,L-.4,PB-.55,PB+.65,.3,rgb('#f1f1ee'));marca(q,'interfisica',L/2+.2,PB-.42,L-2,.95,.32)}
 }},
 // Casa beige de mansarda: dos pisos con mirador al centro y el tercero metido en el techo negro.
 mansarda:{lejos:'#b9a888',uso:0,entero:true,torre:techoPlano,frente(q){
  const {h,l:{L},rgb,tope,pon}=q,c=rgb('#d2c09c'),Y=tope-PISO,osc=rgb('#34363c');vestibulo(q,'#b5a27c');h.cara('panete',c,0,L,PB,Y);h.cajon(0,L,Y-.2,Y+.05,.4,rgb('#b09c74'))
  pon('solid',[h.P(0,Y+.05,.3),h.P(0,tope,-.75),h.P(L,tope,-.75),h.P(L,Y+.05,.3)],osc,L4)
  const [m,g]=vano(L,2.9);for(let j=0;j<m;j++){const s=(j+.5)*g;for(const y of [PB,PB+PISO])ventana(q,s,min(1.8,g-.8),y+.85,1.4,rgb('#e4d8bc'));h.cajon(s-.62,s+.62,Y+.35,Y+2.05,.18,rgb('#cdbb98'),-.7);h.cristal(s-.45,s+.45,Y+.55,Y+1.85,.2)}
  rejas(h,rgb,0,L,-.3,2.5,'#1f2022',.7,1.5);h.cajon(0,L,-1.2,.45,1.52,rgb('#c9a05c'),1.35)
 }},
 // Kodak Multimagen: fachada entera de vidrio verde azul, cuerpo crema con puerta de arco y el tablero amarillo.
 kodak:{lejos:'#4f918f',uso:2,entero:true,franja:'#e0b23a',frente(q){
  const {h,l:{L},rgb,tope,manda,f}=q,ver=rgb('#5b9a98'),cre=rgb('#dcd2ba'),w=L>9?L*.3:0,B=L-w;h.cara('panete',cre,0,L,-1.5,tope)
  // s crece hacia el occidente: el cuerpo crema queda de ese lado.
  h.cristal(.1,B,.25,PB+.5,.03);h.cara('solid',rgb('#24393a'),0,B,PB+.5,PB+1.1,.35);vidrio(q,ver,.05,B,PB+1.1,tope-.1,.3);for(let y=PB+1.1;y<tope;y+=PISO*.9)h.cara('solid',rgb('#2f5f60'),.05,B,y-.03,y+.03,.32);rejas(h,rgb,.05,B,PB+1.1,tope-.1,'#2f5f60',2.1,.32)
  if(!w)return
  for(let k=1;k<f.p;k++)h.cristal(B+.6,L-.3,PB+(k-1)*PISO+1,PB+(k-1)*PISO+2.2,.03)
  if(manda){h.cajon(B+.3,L-.1,2.9,3.35,1,cre);for(const s of [B+.5,L-.3])h.cajon(s-.15,s+.15,.1,2.9,.95,cre,.65);h.cristal(B+.7,L-.5,.1,2.8,.05);h.cajon(1,B-.5,PB-.5,PB+.6,.5,rgb('#e4b83a'));marca(q,'kodak',(B+.5)/2,PB-.36,B-2,.8,.52)}
 }},
 // Radio Melodía: casona blanca de dos pisos, corredor de arcos al occidente y el cuerpo crema con el nombre.
 melodia:{lejos:'#e4e0d6',uso:2,entero:true,torre:tejado,frente(q){
  const {h,l:{L},rgb,tope,pon,manda}=q,bl=rgb('#efede6'),ma=rgb('#6a4030');h.cara('panete',bl,0,L,-1.5,tope);h.cara('solid',ma,0,L,-1.5,.7,.02);alero(q)
  const arcada=(a,e,y)=>{const [m,g]=vano(e-a,1.6);for(let j=0;j<m;j++){const s=a+(j+.5)*g,r=min(.62,g/2-.14);h.cristal(s-r,s+r,y,y+1.1,.03);for(let i=0;i<4;i++){const p=t=>[s-r*cos(PI*t/4),y+1.1+r*sin(PI*t/4)],[b,c]=p(i),[d,k]=p(i+1);pon('glass',[h.P(b,y+1.1,.03),h.P(b,c,.03),h.P(d,k,.03),h.P(d,y+1.1,.03)],rgb('#3a4448'),[1,-1024,1,-1023,0,-1023,0,-1024])}}h.cajon(a,e,y-.25,y-.08,.15,rgb('#c4492f'))}
  if(!manda){if(L>4)arcada(.4,L-.4,PB+.8);if(L>6)for(let s=1.6;s<L-1;s+=3)ventana(q,s,1.2,.95,1.5,rgb('#c4492f'));return}
  arcada(L*.55,L-.5,PB+.8);ventana(q,L*.72,1.3,.95,1.5,rgb('#c4492f'));ventana(q,L*.9,1.1,.95,1.5,rgb('#c4492f'))
  h.cajon(.1,L*.5,-.3,PB+.6,1.5,rgb('#dcd3b8'));marca(q,'melodia',L*.25,PB-1.05,L*.4,1.25,1.53);h.cajon(L*.3,L*.44,-.2,2.2,2.3,rgb('#e6dfc8'),1.5);h.cara('solid',rgb('#2f4a3a'),L*.33,L*.39,.1,2,2.32)
  for(const s of [L*.52,L*.56])h.cajon(s-.05,s+.05,-.2,9.5,2.2,rgb('#55585b'),2.1)
 }},
 // Montallantas junto a la bomba: caja blanca con el tablero verde y el portón pintado.
 pincar:{lejos:'#e2e3e2',uso:3,entero:true,franja:'#1f7a52',frente(q){
  const {h,l:{L},rgb,tope,manda}=q;h.cara('panete',rgb('#e9eae8'),0,L,-1.5,tope);if(L<3)return;ventana(q,L*.28,1.4,PB+.9,1.4,rgb('#2f4f9f'))
  if(manda){h.cajon(L*.42,L-.1,PB-.5,PB+.75,.25,rgb('#1f7a52'));marca(q,'pincar',L*.71,PB-.36,L*.5,.95,.27);h.poner('c2',L*.7,.05,.04,L*.5,2.8);h.poner('bca_q2',L*.2,.2,.04,min(2.4,L*.36),2)}
 }},
 // Esquina de la 17: colonial blanca con portón de madera, ventanas de arco y el tablero naranja de los caldos.
 caldog:{lejos:'#e6e4dc',uso:3,entero:true,franja:'#e8862a',torre:techoPlano,frente(q){
  const {h,l:{L},rgb,tope,f,manda,pon}=q;h.cara('panete',rgb('#efeee9'),0,L,-1.5,tope);h.cajon(0,L,tope-.2,tope+.1,.2,rgb('#a8503a'));if(L<2)return
  const [m,g]=vano(L,2.6);for(let j=0;j<m;j++){ventana(q,(j+.5)*g,min(1,g-.5),PB+.8,1.35,rgb('#7a4a34'));if(f.p>2)h.cristal((j+.5)*g-.6,(j+.5)*g+.6,PB+PISO+.8,PB+PISO+2,.03)}
  if(!manda){h.poner('p4',L/2,.12,.04,1.2,2.4);return}
  // La esquina con la 17 queda al oriente del lote: s grande.
  h.poner('p4',L*.72,.1,.05,2.6,2.6);h.cajon(L*.52,L*.94,2.85,4.65,.18,rgb('#e8862a'));marca(q,'caldog',L*.73,3,L*.38,1.5,.2);h.cristal(L*.2,L*.42,.9,2.4,.04);rejas(h,rgb,L*.2,L*.42,.9,2.4,'#4a2f24',.4,.06);pon('solid',[h.P(.1,2.8,.7),h.P(.1,3.1,.02),h.P(L*.5,3.1,.02),h.P(L*.5,2.8,.7)],rgb('#944e38'),L4)
 }},
 // Tienda de vinos: un piso alto blanco con remate azul curvo y murales grises.
 vinos:{lejos:'#c4d0d4',uso:3,entero:true,torre:techoPlano,frente(q){
  const {h,l:{L},rgb,pon,manda}=q,T=PB+1.9;h.cara('panete',rgb('#e4e8e8'),0,L,-1.5,T);h.cajon(-.02,L+.02,T-.3,T+.25,.18,rgb('#4f86b5'));if(L<4)return
  for(const [t,c,w] of [[.2,'#aab4b8',1.7],[.2,'#4a5054',1],[.5,'#8f9a9f',1.5],[.5,'#3a3f43',.8]])pico(q,rgb(c),L*t-w/2,L*t+w/2,PB+.1,L*t,PB+.1+w*.85,w>1.2?.02:.035)
  if(!manda)return
  h.cajon(L*.36,L*.68,PB-.7,PB+.02,.2,rgb('#4a2420'));marca(q,'vinos',L*.52,PB-.62,L*.29,.56,.22);h.poner('ca_estantes',L*.52,.12,.04,L*.3,2.5);h.poner('bca_q1',L*.18,.2,.04,L*.28,2.3);h.poner('bca_q5',L*.84,.2,.04,L*.26,2.3)
 }},
 // Casa crema de la 21: mirador cuadrado en voladizo y la planta baja cubierta de grafitis de colores.
 mirador:{lejos:'#d6c9a2',uso:0,entero:true,torre:tejado,frente(q){
  const {h,l:{L},rgb,tope,manda}=q,c=rgb('#dfd3ac');h.cara('panete',c,0,L,PB-.3,tope);h.cara('solid',rgb('#b04a86'),0,L,-1.5,PB-.3);h.cajon(0,L,tope-.25,tope-.1,.35,rgb('#cbbd94'));if(L<4)return
  ventana(q,L*.66,2.3,PB+.9,1.3,rgb('#efe6c8'));h.cajon(L*.05,L*.36,PB+.1,tope-.2,.75,c);h.cristal(L*.08,L*.33,PB+1.1,tope-.6,.77);h.cara('solid',rgb('#c4b68c'),L*.08,L*.33,PB+.35,PB+.85,.77)
  if(manda){for(let j=0;j<3;j++)h.poner('bca_q'+(j*3+1)%8,L*(j+.5)/3,.2,.03,L/3-.15,2.5);h.cristal(L*.45,L*.62,.9,2.5,.05);rejas(h,rgb,L*.45,L*.62,.9,2.5,'#d8dcdc',.35,.07);h.poner('p4',L*.2,.12,.05,1.1,2.4)}
 }},
 // Fruver: un piso con marco verde de lado a lado, tablero pintado y cajones de fruta en el andén.
 fruver:{lejos:'#4f8a55',uso:3,entero:true,franja:'#d9a86a',torre:techoPlano,frente(q){
  const {h,l:{L},rgb,manda}=q,v='#2f6f3f';h.cara('panete',rgb(v),0,L,-1.5,PB);h.cara('panete',rgb('#dba86a'),0,L,PB,q.tope);if(L<5)return
  h.cristal(.4,L-.4,.6,2.8,.03);rejas(h,rgb,.4,L-.4,.1,2.9,v,1.7,.08);h.cajon(0,L,2.9,3.15,.35,rgb(v));if(!manda)return
  for(const [t,c,k] of [[.12,'#4f8fb5',.7],[.3,'#c4343a',.6],[.55,'#c4343a',.75],[.78,'#3f7f4a',.65],[.92,'#d8602e',.5]]){const s=L*t;q.pon('solid',[h.P(s-k,PB+.3,.03),h.P(s-k*.3,PB+.3+k,.03),h.P(s+k,PB+.35+k*.7,.03),h.P(s+k*.6,PB+.2,.03)],rgb(c),L4)}
  ;['#e8862a','#c4343a','#7fb03a','#e8c83a'].forEach((c,j)=>{const s=L*(.5+j*.12);h.cajon(s-.6,s+.6,.1,.75,.75,rgb('#7a5a3a'),.15);h.cara('solid',rgb(c),s-.55,s+.55,.75,.95,.6)})
 }},
 // Colegio El Carmelo: cuatro pisos de ventana corrida entre antepechos de granito gris, ático de vidrio y nombre en la puerta.
 carmelo:{lejos:'#a2a59a',uso:2,entero:true,frente(q){
  const {h,l:{L},rgb,tope,f}=q,gr=rgb('#adb0a4'),pa=rgb('#8a7560');h.cara('panete',gr,0,L,-1.5,tope);if(L<5)return
  const E=L>40,[m,g]=vano(L,9.2);for(let k=E?0:1;k<f.p;k++){const y=k?PB+(k-1)*PISO:.2;if(k===f.p-1&&E){h.cajon(0,L,y+.05,y+.25,.9,pa);h.cristal(.4,L-.4,y+.5,y+2,.02);continue}for(let j=0;j<m;j++)h.cristal(j*g+.3,(j+1)*g-.3,y+1,y+2.5,.03);h.cara('solid',pa,0,L,y+.05,y+.3,.03)}
  if(!E)return
  for(let j=0;j<=m;j++){const s=min(L-.2,max(.2,j*g));h.cara('panete',rgb('#b9bbb0'),s-.22,s+.22,0,tope-PISO,.05)}rejas(h,rgb,.3,L-.3,PB+1,PB+2.5,'#6a4238',1.55,.05)
  marca(q,'carmelo',L*.2,PB-.35,11.5,.75,.95);h.cajon(L*.2-6.2,L*.2+6.2,PB-.55,PB-.4,1.6,rgb('#cfcfc6'))
 }},
 // Edificio corrido de ladrillo, carreras 26 y 27: paño de ventana con dintel de concreto entre muros de ladrillo.
 corrido:{lejos:'#a2604e',uso:0,entero:true,frente(q){
  const {h,l:{L},rgb,tope,f}=q,co=rgb('#b0a690');h.cara('panete',rgb('#4f463f'),0,L,-1.5,PB);h.cara('tolete',rgb('#eebfac'),0,L,PB,tope);h.cajon(0,L,PB-.35,PB,.3,co);h.cajon(0,L,tope-.3,tope+.15,.3,co);if(L<3)return
  const [m,g]=vano(L,3.6);for(let j=0;j<m;j++)h.poner(j%2?'c2':'c0',(j+.5)*g,.05,.04,min(3.2,g-.3),2.6)
  const [n,w]=vano(L,7);for(let j=0;j<n;j++){const a=j*w+w*.16,e=(j+1)*w-w*.16;for(let k=1;k<f.p;k++){const y=PB+(k-1)*PISO;h.cajon(a,e,y+.3,y+.72,.25,co);h.cristal(a,e,y+.85,y+2.4,.03);h.cara('solid',rgb('#e0ddd2'),(a+e)/2-.05,(a+e)/2+.05,y+.85,y+2.4,.06)}}
 }},
 // El Perrote, esquina de la 27A: ventana corrida con antepechos de tablilla verde oliva y naranja, y la esquina gris.
 perrote:{lejos:'#6a6a62',uso:0,entero:true,franja:'#e0b030',frente(q){
  const {h,l:{L},rgb,tope,f,manda}=q,gr=rgb('#4a4f58'),a=manda&&L>10?L*.7:L;h.cara('panete',gr,0,L,PB,tope);h.cara('panete',rgb('#c99a2c'),0,L,-1.5,PB)
  for(let k=1;k<f.p;k++){const y=PB+(k-1)*PISO;h.cristal(.2,L-.2,y+1,y+2.45,.03);rejas(h,rgb,.2,L-.2,y+1,y+2.45,'#d8dcdc',1.5,.05);if(L>5)h.cara('tolete',rgb(k%2?'#f0a04a':'#a8b05a'),.15,a,y+.12,y+.95,.06)}h.cajon(0,L,tope-.2,tope+.35,.25,gr);if(L<5)return
  const [m,g]=vano(L,3.2);for(let j=0;j<m;j++)j%2?h.poner('c2',(j+.5)*g,.05,.04,2.7,2.5):(h.cristal(j*g+.3,(j+1)*g-.3,.8,2.6,.03),rejas(h,rgb,j*g+.3,(j+1)*g-.3,.8,2.6,'#e0b030',.35,.05))
  if(manda){h.cajon(L-5,L-.2,PB-.6,PB+1,.3,rgb('#24348f'));marca(q,'perrote',L-2.6,PB-.45,4.3,1.3,.32)}
 }},
 // Esquina sur de la 28: cintas de ladrillo y ventana entre machones de concreto.
 cintas:{lejos:'#a06a56',uso:0,frente(q){
  const {h,l:{L},rgb,tope,f}=q,co=rgb('#a9a79c');h.cara('tolete',rgb('#efc0a8'),0,L,PB,tope);h.cajon(0,L,tope-.3,tope+.2,.45,co);if(L<2)return
  for(let k=1;k<f.p;k++){const y=PB+(k-1)*PISO;h.cristal(.3,L-.3,y+.95,y+2.45,.03);rejas(h,rgb,.3,L-.3,y+.95,y+2.45,'#d8d8d0',1.1,.05);h.cara('solid',co,.2,L-.2,y+.82,y+.95,.08)}
  for(const s of [.15,L*.4,L-.15])h.cara('solid',co,s-.15,s+.15,PB,tope,.2);h.cajon(.1,L-.1,2.95,3.1,1.5,rgb('#5a6a62'))
 }},
 // Instituto de la 27A: caja gris con marco rojo y el nombre arriba.
 college:{lejos:'#a9a6a6',uso:2,entero:true,franja:'#8a2a34',frente(q){
  const {h,l:{L},rgb,tope,manda}=q,ro=rgb('#8f2a36');h.cara('panete',rgb('#bcc1c5'),0,L,-1.5,tope);if(L<5)return
  h.cajon(0,.45,0,tope,.35,ro);h.cajon(0,L,tope-1.5,tope+.2,.35,ro);h.cristal(1.2,L-1,PB+.2,tope-1.8,.04);rejas(h,rgb,1.2,L-1,PB+.2,tope-1.8,'#3a3f45',1.6,.06);h.cristal(1.2,L-1,.3,2.9,.03)
  if(manda)marca(q,'college',L*.42,tope-1.2,L*.62,.95,.37)
 }}
}
// Placa plana: el dibujante ya la pone; con torre propia se salta el cuarto de máquinas.
function techoPlano(){}
// Torreón octagonal de la esquina de la 15: ladrillo, dos fajas blancas de ventanas y aguja de teja.
function torreon({f,lado,rgb,pon,n,piso}){
 const [x,z]=f.op.torreon,R=2.05,N=8,lad=rgb(f.c),te=rgb('#8a4636'),bl=rgb('#e9e5da'),H=9.4,p=(i,r=R)=>[x+r*cos((i+.5)*PI/4),z+r*sin((i+.5)*PI/4)]
 for(let i=0;i<N;i++){
  const [a,c]=p(i),[e,g]=p(i+1),L=hypot(e-a,g-c),h=lado({x:a,z:c,u:(e-a)/L,v:(g-c)/L})
  // La cara de adentro queda dentro de la casa.
  h.cara(n>1?'tolete':'solid',n>1?lad.clone().lerp(rgb('#ffffff'),.55):lad,0,L,-1.2,H)
  if(n){for(const y of [.9,PB+.9,7.3]){h.cara('solid',bl,.08,L-.08,y-.2,y+1.75,.03);if(n>1)h.cristal(.2,L-.2,y,y+1.5,.05)}}
  const [A,C]=p(i,R+.55),[E,G]=p(i+1,R+.55),y=piso+H;pon('solid',[[A,y-.1,C],[x,y+3.9,z],[E,y-.1,G]],i%2?te:te.clone().multiplyScalar(.86),L3);pon('solid',[[a,y-.45,c],[A,y-.1,C],[E,y-.1,G],[e,y-.45,g]],rgb('#4a3428'),L4)
 }
}

const tabla={}
for(const [c,l] of Object.entries(vistos))for(const [id,fila] of Object.entries(l)){const f=deFila(fila);f.modelo=MODELOS[f.op.m]??(f.op.costado?liso(f.op.costado):undefined);if(f.op.m==='tudor'||f.op.m==='mural')f.modelo={...f.modelo,lejos:f.c}
 // Las medianeras son de pañete o de ladrillo sin pintar, no del color del frente.
 if(f.op.m==='mural'||f.op.m==='tudor')f.op.lateral=f.op.m==='mural'?'#b3a999':f.m==='l'?'#8f6152':'#cfcac0';(tabla[c]??={})[id]=f}
export const predios=tabla
export const sustituye=(id,celda)=>!!tabla[celda]?.[id]||id===bomba.id
export const huellasCentro=id=>id===bomba.id?[]:undefined

// --- Separador ---
export const separadorVerde=separadorDe({contornos,duros,eje},1400,905)
// De la 13 a la Séptima el andén es de losa gris; al occidente de la Caracas vuelve el de siempre, sin sardinel de colores.
const pinta=separadorVerde.sinPintar;separadorVerde.sinPintar=(x,z)=>pinta(x,z)?x>905?2:1:0
// Corre al abrir la celda, antes de pasar los bordes a metros: además de los árboles, quita los retazos de andén de los cruces.
export function arboladoOnce(id,d){
 if(sueltos[id])d[4]=d[4].filter(b=>!(b.length<12&&sueltos[id].some(([x,z])=>b[0][0]===x&&b[0][1]===z)))
 for(const a of copas[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
}

// --- Muro pintado y bicicletas, costado sur entre la Séptima y la 13 ---
// Tramos [x, z, X, Z, turno, estilo]. La calzada sur va recta de (1152, 5095) a (939, 5122).
const U=[-.9921,.1258],V=[-.1258*-1,.9921],ejeSur=x=>5095+(1152-x)*.12676,enSur=(x,o)=>[x+V[0]*o,ejeSur(x)+V[1]*o]
export const tramosMuro=Array.from({length:ceil((muro.desde-muro.hasta)/9)},(_,i)=>{const a=muro.desde-i*9,e=max(muro.hasta,a-9),A=enSur(a,muro.fondo),E=enSur(e,muro.fondo);return [...A,...E,i,(a+e)/2<1012?'lila':'negro']})
// Muro del Colegio El Carmelo, con su mural de mar: a cuatro metros y medio de la fachada, abierto en la portería.
for(const [k,[a,e]] of [[-118,-127],[-127,-136],[-136,-145],[-145,-154],[-154,-163.5],[-168.5,-178.5]].entries()){const z=x=>5464.9-(x+126.9)*.29554;tramosMuro.push([a-1.28,z(a)-4.32,e-1.28,z(e)-4.32,k+40,'mar'])}
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256),muroDe={}
for(const t of tramosMuro)(muroDe[celdaDe((t[0]+t[2])/2,(t[1]+t[3])/2)]??=[]).push(t)
export const puestoBici=(()=>{const [x,z]=enSur(bicicletas.x,bicicletas.fondo);return {x,z,celda:celdaDe(x,z)}})()
const ANG=atan2(U[1],U[0])
function pared(b,n,T,capas,[x,z,X,Z,i,estilo]){
 const L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,rgb=c=>new T.Color(c),mar=estilo==='mar',verde=estilo==='lila',H=mar?2.9:i%5===2?3.7:4.3,g=atan2(v,u)
 // Mira al norte: la cara buena va del lado (−v, −u) hacia la calle.
 const nx=v,nz=-u,s=nz<0?1:-1,P=(a,y,o)=>[x+u*a+nx*s*o,y,z+v*a+nz*s*o],cara=(c,a,e,l,t,o)=>b.face('solid',[P(e,l,o),P(e,t,o),P(a,t,o),P(a,l,o)],rgb(c),L4)
 b.box('solid',rgb(mar?'#33608f':verde?'#7fb0a4':'#26272b'),(x+X)/2,H/2-.2,(z+Z)/2,L+.02,H+.4,.26,g);if(!n)return
 if(verde){cara('#a8604a',0,L,H-1,H,.14);cara(i%3?'#6fb5aa':'#b08fc0',0,L,.2,H-1,.14)}
 if(mar)cara('#4a62a8',0,L,H-.55,H,.14)
 if(n<2){if(estilo==='negro')cara('#e8ab2c',.6,L-.6,1,3.1,.15);return}
 // Lado de la 13: bombas de grafiti, contorno negro sobre turquesa y lila. Lado de la Séptima: bloques amarillos sobre
 // negro. Cada pieza es un cuadrilátero torcido con su contorno detrás y una muesca, para que ninguna repita a la vecina.
 const forma=(c,p,o)=>b.face('solid',[...p].reverse().map(([a,y])=>P(a,y,o)),c.isColor?c:rgb(c),L4)
 // El mar del colegio: olas de dos tandas y peces de rombo y cola.
 if(mar){for(let k=0;k<5;k++){const w=L/5,a=k*w,t=azar(i*5+k);b.face('solid',[P(a+w*1.02,.15,.15),P(a+w*(.3+.4*t),1.1+.7*t,.15),P(a-.02,.15,.15)],rgb(['#2f86a8','#3f9fa0','#2a6f9a'][k%3]),L3);b.face('solid',[P(min(L,a+w*1.5),.15,.16),P(min(L-.1,a+w*(.9+.3*t)),.7+.5*t,.16),P(a+w*.45,.15,.16)],rgb(['#5fb09a','#4a9fc4'][k%2]),L3)
   if(k%2)continue;const x=a+w*.5,y=1.75+.35*t,c=rgb(['#e0b23a','#e8e6da','#d8743a'][(i+k)%3]);forma(c,[[x-.55,y],[x,y+.24],[x+.5,y],[x,y-.24]],.17);b.face('solid',[P(x+.85,y-.25,.17),P(x+.85,y+.25,.17),P(x+.42,y,.17)],c,L3)}return}
 let a=.35;for(let k=0;a<L-.9;k++){
  const r=t=>azar(i*7+k,t),w=min(L-.3-a,1.2+1.7*r(1)),y=.7+.35*r(2),t=(verde?2.7:3)+.35*r(3),q=(r(4)-.5)*.55,m=a+w*(.35+.3*r(5)),alto=r(6)<.5
  const F=(g,o,c)=>forma(c,[[a-g,y-g],[a+q-g,t+g],[a+w+q*.4+g,t+g*(verde?-1:1)],[a+w+g,y-g+.12*r(7)]],o)
  F(.12,.15,verde?'#1f2226':'#d8602e');F(0,.16,verde?(i%3?['#8fd0c4','#e6ece8'][k%2]:['#c9aad6','#8f6fb0'][k%2]):'#f0b52c')
  if(w>1.3)forma(verde?'#1f2226':'#26272b',alto?[[m-.13,t-1.1],[m-.2,t+.02],[m+.2,t+.02],[m+.13,t-1.1]]:[[m-.18,y-.02],[m-.1,y+.95],[m+.12,y+.95],[m+.18,y-.02]],.17)
  a+=w+.32
 }
 if(capas&&i%4===3){const [a,G,e,J,,,f='']=piezas['bca_q'+(i%8)];b.face('carpinteria'+f,[P(L*.8,.2,.19),P(L*.8,2.6,.19),P(L*.2,2.6,.19),P(L*.2,.2,.19)],rgb('#ffffff'),[e,1-G,e,1-J,a,1-J,a,1-G])}
}
function bicis(b,n,T){
 const {x,z}=puestoBici,rgb=c=>new T.Color(c),caja=(a,d,w,h,l,y,c)=>b.box('solid',rgb(c),x+U[0]*a+V[0]*d,y+h/2,z+U[1]*a+V[1]*d,w,h,l,ANG),K=15,paso=bicicletas.largo/K
 caja(bicicletas.largo/2+.6,0,.35,2.4,.5,.29,'#2b2e33')
 for(let k=0;k<K;k++){
  const a=-bicicletas.largo/2+k*paso;caja(a,-.5,.34,.95,.3,.29,'#6d747a');if(n<2||azar(k,2)<.45)continue
  const c=['#e8762a','#2f8fc4','#d84a86'][floor(azar(k,5)*3)]
  // Bicicleta: dos ruedas de ocho lados por las dos caras, cuadro, tenedor y sillín.
  const Q=(s,y,o)=>[x+U[0]*(a+o)+V[0]*(s+.1),.29+y,z+U[1]*(a+o)+V[1]*(s+.1)]
  for(const r of [0,1.05])for(let i=0;i<8;i++){const p=(t,R)=>[r+R*cos(t*PI/4),.34+R*sin(t*PI/4)],[A,B]=p(i,.34),[C,D]=p(i+1,.34),[E,F]=p(i+1,.28),[G,H]=p(i,.28),f=[Q(A,B,0),Q(C,D,0),Q(E,F,0),Q(G,H,0)];b.face('solid',f,rgb('#1b1c1e'),L4);b.face('solid',[...f].reverse(),rgb('#1b1c1e'),L4)}
  caja(a,.45,.07,.09,.85,.7,c);caja(a,.62,.07,.42,.09,.62,c);caja(a,.1+.98,.07,.62,.08,.6,c);caja(a,.3,.13,.05,.26,1.2,'#2b2e33');caja(a,.1+.95,.48,.05,.06,1.32,'#2b2e33')
 }
}
// Bomba: dos hileras de surtidores bajo la cubierta, caseta y muro del fondo.
function gasolina(b,n,T,altura){
 const rgb=c=>new T.Color(c),g=.257,u=[cos(g),-sin(g)],w=[sin(g),cos(g)]
 for(const [x,z,L,A] of bomba.cubiertas){const y0=altura(x,z),caja=(a,d,l,h,p,y,c)=>{const X=x+u[0]*a+w[0]*d,Z=z+u[1]*a+w[1]*d;b.box('solid',rgb(c),X,y0+y+h/2-altura(X,Z),Z,l,h,p,-g)}
  caja(0,0,L,.75,A,4.6,'#e4c23a');caja(0,0,L+.05,.3,A+.05,4.6,'#1f7a52');if(!n)continue
  for(const a of [-L*.3,L*.3]){caja(a,0,.4,4.6,.4,0,'#dcdedb');caja(a,0,3.4,.18,1.1,.2,'#e0b83a');for(const s of [-1.1,1.1]){caja(a+s,0,.75,1.6,.5,.35,'#e9eae6');if(n>1)caja(a+s,0,.78,.45,.54,1.35,'#1f7a52')}}}
 {const [x,z,L,A]=bomba.caseta;b.box('solid',rgb('#e6e6e0'),x,1.7,z,L,3,A,-g);b.box('solid',rgb('#1f7a52'),x,3.25,z,L+.3,.5,A+.3,-g);if(n>1)b.box('solid',rgb('#3a4448'),x+w[0]*A/2,1.7,z+w[1]*A/2,L*.7,1.5,.06,-g)}
 const [[a,c],[e,f]]=bomba.muro,L=hypot(e-a,f-c);b.box('solid',rgb('#e2e2dc'),(a+e)/2,1.7,(c+f)/2,L,3,.25,atan2(f-c,e-a))
}

export const celdas45=[...new Set([...Object.keys(tabla),...Object.keys(copas),...Object.keys(pasto),...Object.keys(muroDe),puestoBici.celda,...[...contornos,...duros].flatMap(r=>r.flatMap((v,i)=>i%2?[]:[celdaDe(v,r[i+1])]))])]
export function murosInstitucionales(id,rect){
 for(const [x,z,X,Z] of muroDe[id]??[])rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.3,atan2(Z-z,X-x))
 if(id===puestoBici.celda)rect(puestoBici.x+V[0]*.45,puestoBici.z+V[1]*.45,bicicletas.largo+1.7,2.4,ANG)
 if(id===bomba.celda){for(const [x,z,L] of bomba.cubiertas)for(const a of [-L*.3,L*.3])rect(x+cos(.257)*a,z-sin(.257)*a,3.4,1.1,-.257);const [x,z,L,A]=bomba.caseta;rect(x,z,L,A,-.257);const [[a,c],[e,f]]=bomba.muro;rect((a+e)/2,(c+f)/2,hypot(e-a,f-c),.3,atan2(f-c,e-a))}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(tabla[t.id])yield* dibujarPredios(b,t,n,d,altura,T,mats,tabla[t.id])
 const capas=!!mats['carpinteria']
 for(const [,,r] of sueltos[t.id]??[])asfaltar(b,r,T)
 let k=0;for(const p of muroDe[t.id]??[]){pared(b,n,T,capas,p);if(++k%4===0)yield}
 if(n&&t.id===puestoBici.celda){bicis(b,n,T);yield}
 if(t.id===bomba.celda){gasolina(b,n,T,altura);yield}
 if(n){const verde=new T.Color(0x99c67c);for(const r of pasto[t.id]??[]){const p=[];for(let i=0;i<r.length;i+=2)p.push([r[i],.262,r[i+1]]);for(let k=2;k<p.length;k++){const q=[p[0],p[k-1],p[k]];if((q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0])>0)q.reverse();b.face('grass',q,verde,q.flatMap(([x,,z])=>[x/5.8,z/5.8]))}}}
}
