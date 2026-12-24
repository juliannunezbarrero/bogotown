// Grandes almacenes sueltos del centro y el sur, cada uno con su huella, su fachada y su parqueadero. Los logos, el
// mobiliario y las piezas de fachada están en almacenesMarcas.js; las huellas, en almacenesSurDatos.js; las rejas, en
// source/predios/cerramientos/almacenesSur.json.
import {borde,desde,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {explanada} from './predioPolicia.js'
import {cargarPagina} from './relieve.js'
import {AN,JT,AS,AW,JS,MK,ES,EK,EX,EW,canchas,predios,pisosDe,lotes,estaciones} from './almacenesSurDatos.js'
import {marcas,sede,cara,caja,gasolinera,columnasDe,celdaDe,dibujarLote,nave,franjas,totem,corralCarritos,filaCarritos,
 logoAlkosto,logoJumbo,logoExito,logoEasy,logoMetro,logoMakro,logoSmartFit,frase,palabra,mover} from './almacenesMarcas.js'
const {sin,min,max,floor,round,atan2,PI}=Math
const ladrillo='#b5714f',rojo='#c8323a',azul='#2b4688'
const azar=(a,b)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}
const medio=q=>[(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2]
export const parqueaderos=lotes
// En 3_17 el catastro guarda un predio que ahora ocupa el Éxito de Chapinero.
const S=sede({predios,pisos:pisosDe,lotes,nombre:'almacenesSur',quitar:canchas,otras:['3_17',...estaciones.map(([q])=>celdaDe(medio(q)))]})
export const celdasAlmacenes=S.celdas,sustituye=S.sustituye,arboladoOnce=S.arboladoOnce
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
const nivelDe=(k,p)=>k.altura(...p)+.18,pieDe=(k,p)=>min(...p.map(q=>k.altura(...q)))-.4
// Muros de Alkosto: ladrillo abajo, lámina blanca y las franjas azul y roja del remate.
function* murosAlkosto(k,L,y,pie,H,zocalo){
 for(const e of L){
  k.paño(e,0,e.largo,pie,y+zocalo-pie,ladrillo,'ladrilloFoto',.05)
  k.paño(e,0,e.largo,y+H-1,1,rojo,'solid',.05);k.paño(e,0,e.largo,y+H-2,.6,azul,'solid',.05);yield
 }
}
// Damero de láminas grises de los Jumbo.
function* damero(k,f,u,v,h0,h1,z){
 f.paño(u,v,h0,h1,'#d9dbda',z);if(!k.n)return
 const C=round((v-u)/(k.n===2?1.5:4)),F=k.n===2?5:2,a=(v-u)/C,h=(h1-h0)/F
 for(let i=0;i<C;i++){for(let j=0;j<F;j++){const r=azar(i+u,j+3);if(r<.55)f.paño(u+i*a+.02,u+(i+1)*a-.02,h0+j*h+.02,h0+(j+1)*h-.02,r<.16?'#7d8183':r<.36?'#a5a9ab':'#c0c3c4',z+.025)}if(i%8===7)yield}
}
// Jamar, «muebles + colchones», en blanco sobre el muro rojo.
function logoJamar(n){
 const c='#f4f4f2',o=mover(frase('Jamar',c,{w:.98,x:1,g:.33,aire:.06,H:1.42}),0,.75)
 if(n===2)o.push(...mover(palabra('MUEBLES',c,{w:.21,h:.42,g:.085,r:.07,aire:.035}),-1.62,.05),...mover(palabra('COLCHONES',c,{w:.21,h:.42,g:.085,r:.07,aire:.035}),1.34,.05),
  [c,[[-.42,.22],[-.12,.22],[-.12,.3],[-.42,.3]]],[c,[[-.31,.11],[-.23,.11],[-.23,.41],[-.31,.41]]])
 return o
}
const dibujos={
 // ---------- Alkosto de la Carrera 30 ----------
 *2217539124(k){
  const p=predios[2217539124],c=[-835,8655],y=nivelDe(k,[-803,8655]),H=11.8,pie=pieDe(k,p)
  const {L}=yield* nave(k,{p,h:H,muro:'#e4e5e3',techo:'#eceeec',zocalo:null,remate:rojo,y});yield* murosAlkosto(k,L,y,pie,H,4.8)
  yield* franjas(k,[[-849,8606],[-797,8616],[-815,8702],[-866,8692]],y+H-.86,12,.4,'#b9bdbb')
  const f=cara(k,[-795,8614.3],[-813.3,8699],c,y),W=f.W
  f.logo(41,5.9,2.6,logoAlkosto,.16)
  // Balcón de ventanas corridas hacia la esquina de la Calle 10.
  f.caja(68,.5,32,1.2,3,6.3,'#cfc7b4');f.paño(52.5,83.5,4.1,5.5,'#33393c',1.13)
  if(k.n===2)for(let u=53;u<83.5;u+=2.2)f.paño(u,u+.14,4.1,5.5,'#cfc7b4',1.16)
  yield
  if(k.n)for(const [u,w] of [[62,4],[36,5],[74,2.4]]){f.paño(u-w/2,u+w/2,-.3,2.9,'#3a3f42',.1);f.paño(u-w/2-.2,u+w/2+.2,2.9,3.15,'#cfc7b4',.14)}
  // Entrada desde el parqueadero, con marquesina.
  const g=cara(k,[-850.8,8604.1],[-795,8614.3],c,nivelDe(k,[-826,8604]))
  g.caja(34,1.7,20,3.4,3.7,4.5,rojo,'#a9aeab');g.vidrio(26,42,0,3.4);g.logo(34,5.6,1.6,logoAlkosto,.16);yield
  if(!k.n)return
  for(const u of [25,34,43]){const q=g.en(u,3.1);k.rod(q,q,k.altura(...q)-.2,g.y+3.7,.12,'#d9dbd9')}
  const q=g.en(16,1.4);yield* filaCarritos(k,q,atan2(g.e.uz,g.e.ux),10,marcas.alkosto.manija);yield* corralCarritos(k,AN(54,14),.21,'alkosto')
 },
 *2217539126(k){const p=predios[2217539126],y=nivelDe(k,[-866,8605]);yield* nave(k,{p,h:4.6,muro:'#dcdcd7',techo:'#dfe2e0',zocalo:ladrillo,antepecho:.4,y})},
 *2217539123(k){const p=predios[2217539123],y=nivelDe(k,[-880,8694]);yield* nave(k,{p,h:6.4,muro:ladrillo,material:'ladrilloFoto',techo:'#eceeec',zocalo:null,remate:rojo,antepecho:.4,y})},
 // ---------- Jumbo de la Carrera 30, con Jamar hacia la avenida ----------
 *2217526808(k){
  const p=predios[2217526808],c=[-700,7780],y=nivelDe(k,[-690,7712]),H=10.8,gris='#cfd2d2',claro='#e2e4e3'
  yield* nave(k,{p,h:H,muro:gris,techo:'#b9bdb7',zocalo:'#a3a7a8',y})
  yield* franjas(k,[[-773,7722],[-622,7757],[-641,7838],[-782,7794]],y+H-.86,24,.9,'#dfe2dd')
  // Entrada: damero gris con el disco verde sobre marcos blancos y vidrio.
  const f=cara(k,[-653.5,7724.8],[-729.3,7708.5],c,y)
  f.caja(22.5,.7,43,1.4,5,12,gris,'#a9adad');yield* damero(k,f,1.2,43.8,5.2,11.8,1.44);f.logo(20.5,5.5,2.9,logoJumbo,1.55)
  f.vitrina(1.5,43.5,.1,4.8,{paso:2.1,cruces:2,vidrio:'#4a5a60',marco:'#e6e8e7',salida:.12});yield
  if(k.n)for(let u=2;u<=43;u+=10.25)f.caja(u,.9,.7,.7,-.6,5,claro)
  f.paño(47,60,0,4.2,'#53595b',.1);f.paño(60,76.5,0,H,claro,.12);f.paño(63,73,.2,4.6,'#6d7476',.18);yield
  // Esquina de la avenida: muro rojo de Jamar por los dos lados.
  const g=cara(k,[-613.1,7739.3],[-654.6,7729.2],c,y);g.paño(.2,17,4,H-.2,'#c9202b',.3);g.paño(17,42,0,H,claro,.1);g.paño(2,15,.3,3.6,'#2f3335',.12);g.logo(8.6,5,2.2,logoJamar,.36);yield
  const e=cara(k,[-613.1,7739.3],[-638.9,7859.5],c,y)
  e.paño(0,13,0,H+.5,'#6f7375',.5);yield* damero(k,e,13,31,4,H,.4);e.paño(31,74,4,H+.3,'#c9202b',.5);e.logo(52,4.9,2.7,logoJamar,.58);yield* damero(k,e,74,e.W-1,4,H,.4)
  if(!k.n)return
  for(let u=15,i=0;u<e.W-9;u+=8.6,i++){e.paño(u,u+7.4,.5,3.5,'#25282a',.42);if(k.n===2){for(let h=.8;h<3.4;h+=.45)e.paño(u,u+7.4,h,h+.07,'#5b6164',.46);e.paño(u+3.6,u+3.8,.5,3.5,'#5b6164',.48)}if(i%3===2)yield}
  const q=f.en(46,2.2);yield* filaCarritos(k,q,atan2(f.e.uz,f.e.ux),10,marcas.jumbo.manija);yield* corralCarritos(k,JT(56,48),.21,'jumbo');yield* corralCarritos(k,JT(88,48),.21,'jumbo')
 },
 // ---------- Alkosto de la Autopista Sur ----------
 *2211874394(k){
  const p=predios[2211874394],c=[-4480,12350],y=nivelDe(k,[-4487,12390]),H=11,pie=pieDe(k,p)
  const {L}=yield* nave(k,{p,h:H,muro:'#e4e5e3',techo:'#efece2',zocalo:null,remate:rojo,y});yield* murosAlkosto(k,L,y,pie,H,4.4)
  yield* franjas(k,[[-4555,12346],[-4426,12414],[-4404,12373],[-4538,12322]],y+H-.86,20,.4,'#c3bfb2')
  const f=cara(k,[-4561.5,12349.1],[-4423.7,12422.5],c,y);f.logo(f.W-13.5,4.9,2.65,logoAlkosto,.16);yield
  // Puertas hacia el parqueadero y la plazoleta, con marquesina.
  for(const u of [67,96]){f.caja(u,1.6,12,3.2,3.6,4.3,rojo,'#a9aeab');f.vidrio(u-5,u+5,-.3,3.3)}
  if(!k.n)return
  for(const u of [67,96])for(const s of [-5,5]){const q=f.en(u+s,2.9);k.rod(q,q,k.altura(...q)-.2,y+3.6,.12,'#d9dbd9')}
  // Bloques rojos de servicios hacia la Calle 40 Sur.
  for(const e of L)if(e.largo>14&&desde(e,e.largo/2,1)[1]<12348)k.paño(e,0,e.largo,y,5.6,'#c0413a','solid',.07)
  const q=f.en(75,1.5);yield* filaCarritos(k,q,atan2(f.e.uz,f.e.ux),10,marcas.alkosto.manija);yield* corralCarritos(k,AS(4,-16),1.05,'alkosto')
 },
 // Remate curvo de ladrillo hacia la rotonda.
 *2999219001(k){
  const p=predios[2999219001],y=nivelDe(k,[-4487,12390])
  const {L}=yield* nave(k,{p,h:8.8,muro:ladrillo,material:'ladrilloFoto',techo:'#efece2',zocalo:null,remate:'#8f5a40',y})
  if(k.n===2)for(const [i,e] of L.entries())if(e.largo>4&&e.largo<7&&i%2)k.paño(e,.6,e.largo-.6,y+5,1.7,'#4a4f52','solid',.06)
 },
 // Edificio de parqueaderos: dos losas abiertas y cubiertas livianas en la terraza.
 *2211382893(k){
  const p=predios[2211382893],y=nivelDe(k,[-4530,12412]),pie=pieDe(k,p),h=3.2,L=horario(p).map((a,i,r)=>borde(a,r[(i+1)%r.length]))
  caja(k,p.map(q=>[q[0]+(-4546-q[0])*.06,q[1]+(12397-q[1])*.06]),pie,y+2*h-pie-.5,'#2b2c2d');yield
  for(const i of [1,2]){caja(k,p,y+i*h-.4,.4,'#8b3d33',i===2?'#a29c90':'#55585a');for(const e of L){k.paño(e,0,e.largo,y+i*h,.95,'#7c5a4c','solid',-.12);if(k.n)k.b.face('solid',[k.punto(desde(e,0,-.14),y+i*h),k.punto(desde(e,e.largo,-.14),y+i*h),k.punto(desde(e,e.largo,-.14),y+i*h+.95),k.punto(desde(e,0,-.14),y+i*h+.95)],'#8a6b5e')}yield}
  if(k.n)for(const e of L){const m=round(e.largo/7);for(let i=0;i<=m;i++){const q=desde(e,min(e.largo-.4,max(.4,e.largo*i/m)),-.45);k.rod(q,q,pie,y+2*h,.22,'#8b3d33')}yield}
  for(const [a,b,d,g,t] of [[4,38,29,43,'#e8e8e2'],[4,44,14,27,'#a9acaa']]){caja(k,[AS(a,d),AS(b,d),AS(b,g),AS(a,g)],y+2*h+2.5,.25,t);if(k.n)for(let i=0;i<4;i++)for(const v of [d+.5,g-.5]){const q=AS(a+.5+(b-a-1)*i/3,v);k.rod(q,q,y+2*h,y+2*h+2.5,.1,'#d0d3d1')}yield}
 },
 // ---------- Jumbo del Veinte de Julio ----------
 *2219636370(k){
  const p=predios[2219636370],c=[835,13000],y=nivelDe(k,[781,12998]),H=10.2,pardo='#6f5a4d',blanco='#e7e5df'
  const {L}=yield* nave(k,{p,h:H,muro:blanco,techo:'#b9bdb4',zocalo:'#a59f97',remate:pardo,y})
  for(const e of L)k.paño(e,0,e.largo,y+H-1.4,1.4,pardo,'solid',.12)
  yield* franjas(k,[[818,12963],[866,12975],[848,13050],[797,13040]],y+H-.86,10,.8,'#dfe2dc')
  const f=cara(k,[798.2,12943.6],[773.7,13038.5],c,y),W=f.W
  // Entre los dos arcos, lámina parda arriba y ventanas con reja abajo.
  f.paño(35.5,70.5,5.4,H-1.4,'#7d675a',.1);if(k.n)for(let u=36.5,i=0;u<69;u+=4.2,i++){f.paño(u,u+3.4,1,4.9,'#8d9496',.1);if(k.n===2)for(let h=1.3;h<4.8;h+=.5)f.paño(u,u+3.4,h,h+.1,'#eceeec',.14);if(i%4===3)yield}
  for(const u of [31,75]){
   // Portada: pilares y medio punto pardos, vidrio detrás y aviso verde sobre la puerta.
   for(const s of [-3.9,3.9])f.caja(u+s,.8,.8,1.7,-.8,8.4,pardo)
   const n=k.n===2?12:k.n?8:4,X=(t,r,s)=>k.punto(f.en(u+r*Math.cos(t),s),y+8.4+r*sin(t))
   for(let i=0;i<n;i++){const a=PI*i/n,b=PI*(i+1)/n,cara2=(q,o)=>{k.b.face('solid',q,o);k.b.face('solid',[...q].reverse(),o)};cara2([X(a,4.3,1.65),X(b,4.3,1.65),X(b,3.5,1.65),X(a,3.5,1.65)],pardo);if(k.n){cara2([X(a,4.3,1.65),X(b,4.3,1.65),X(b,4.3,0),X(a,4.3,0)],'#5f4d42');cara2([X(a,3.5,1.65),X(b,3.5,1.65),X(b,3.5,0),X(a,3.5,0)],'#5f4d42')}}
   if(k.n===2)for(const t of [PI/4,PI/2,PI*3/4])k.b.rod('solid','#d9dcda',X(t,.1,1.4),X(t,3.5,1.4),.05,.05,4)
   yield
   f.vitrina(u-3.5,u+3.5,4.4,8.4,{paso:2.3,cruces:1,salida:.2});f.vidrio(u-3.5,u+3.5,-.3,3,.2);f.paño(u-3.5,u+3.5,3,4.2,marcas.jumbo.color,.7)
   if(k.n)f.logo(u-2.4,3.05,.54,logoJumbo,.74);yield
  }
  // Calle 30F Sur: ladrillo pintado entre columnas de concreto; la calle sube hacia los cerros.
  const g=cara(k,[773.7,13038.5],[870.7,13060],c,y),suelo=u=>k.altura(...g.en(u,1))-y
  g.paño(0,g.W,-1,H-1.4,'#b3aaa1',.05,'ladrilloFoto');for(const h of [4.4,7.1])g.paño(0,g.W,h,h+.45,'#aeb0ae',.2);yield
  const n=12,a=g.W/n;if(k.n)for(let i=0;i<=n;i++){g.caja(max(.4,min(g.W-.4,i*a)),.25,.7,.5,-1,H-1.4,'#b9bbb9');if(i<n&&i!==6&&suelo(i*a+4)<2.6){g.paño(i*a+.9,i*a+a-.9,suelo(i*a+4)+.7,4.2,'#8f9496',.12);if(k.n===2)for(let h=suelo(i*a+4)+1;h<4.1;h+=.4)g.paño(i*a+.9,i*a+a-.9,h,h+.12,'#c3c7c6',.16)}if(i%4===3)yield}
  g.paño(4*a+.4,5*a-.4,7.6,8.7,'#2e3234',.24);g.logo(4.5*a,7.62,.62,logoSmartFit,.27)
  {const s=suelo(6.5*a);g.paño(6*a+.4,7*a-.4,s-.4,s+3.2,'#25282a',.14);g.paño(6*a+.1,7*a-.1,s+3.2,s+4.4,marcas.jumbo.color,.5);if(k.n)g.logo(6*a+1.4,s+3.25,.55,logoJumbo,.54)}
 },
 // ---------- Jumbo y Easy de la Autopista Sur ----------
 *2206639617(k){
  const p=predios[2206639617],c=[-7180,13630],y=nivelDe(k,[-7166,13693]),H=7.4,pardo='#6b5a4c',claro='#dedbd3'
  const {L}=yield* nave(k,{p,h:H,muro:claro,techo:'#eee9e1',zocalo:'#a59d90',remate:pardo,y})
  for(const e of L)if(e.largo>7)k.paño(e,0,e.largo,y+H-1.1,1.1,pardo,'solid',.08)
  if(k.n)for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=-7236+i*27+j*13,z=13644+j*13-i*13;caja(k,[[x,z],[x+2.4,z-1.2],[x+3.6,z+1.2],[x+1.2,z+2.4]],y+H-.9,1,'#8d918e','#b9bdba')}
  yield
  // Pantalla de la entrada: cinco tramos en arco entre dos machones pardos, sobre la vitrina.
  const A=[[-7195.8,13701.6],[-7181.5,13696.3],[-7167,13690],[-7153,13682.2],[-7138.2,13672.6]]
  for(let i=0;i<4;i++){
   const f=cara(k,A[i],A[i+1],c,y),W=f.W;f.caja(W/2,-.5,W+.1,1,4,12.4,'#dcdcd9','#b9bbb8');f.vitrina(0,W,-.2,3.9,{paso:2.5,cruces:0,salida:-.6})
   if(i===1)f.logo(W-3.2,5,2.9,logoJumbo,.1);if(i===2)f.logo(4.4,5,2.9,logoEasy,.1);yield
  }
  for(const [i,q] of [[0,A[0]],[1,A[4]]]){const f=cara(k,A[0],A[4],c,y),u=i?f.W-.5:.5;f.caja(u,0,3.4,3,-1.2,12.7,pardo)}
  yield
  // Carrera 72D: los tres avisos sobre el muro claro.
  const g=cara(k,[-7240.1,13688],[-7228.1,13712.2],c,y);g.paño(5.2,8.6,1.7,6.3,'#26272b',.12);if(k.n)g.logo(6.9,3.3,.72,logoSmartFit,.15);g.logo(12.6,1.8,2.2,logoJumbo,.12);g.logo(18.2,1.8,2.2,logoEasy,.12)
  if(!k.n)return
  const q=[-7160,13692.5];yield* filaCarritos(k,q,-.5,9,marcas.jumbo.manija);yield* corralCarritos(k,JS(38,33),-.445,'jumbo');yield* corralCarritos(k,JS(70,33),-.445,'jumbo')
 },
 // ---------- Éxito de Chapinero ----------
 *2219177536(k){
  const p=predios[2219177536],c=[598,4348],y=nivelDe(k,[563,4350]),H=11,am=marcas.exito.color,L0=ladrillo
  yield* nave(k,{p,h:H,muro:L0,material:'ladrilloFoto',techo:'#eceeec',zocalo:null,remate:'#8f5a40',y});yield* franjas(k,[[555.5,4315],[603,4301],[624,4378],[579,4392]].reverse(),y+H-.86,2,.4,'#c9ccc9')
  // Avenida Caracas: muro amarillo, cajón de ladrillo en voladizo sobre la vitrina y parapeto amarillo atrás.
  const f=cara(k,[554.5,4314],[578.4,4393.9],c,y),W=f.W
  f.caja(8.5,-.6,17,1.4,-1,14.4,am,'#c9a30d');if(k.n)for(let i=1;i<9;i++)f.paño(0,17,i*1.6,i*1.6+.05,'#cfa50d',.13);f.logo(8.7,8.6,4,logoExito,.18);yield
  f.caja(39.5,.6,45,1.8,4.1,H,L0,'#a9634a','ladrilloFoto');f.vitrina(17.5,62,-.2,3.9,{paso:3.4,cruces:1,vidrio:'#3f4c51',marco:'#8d8f8d',salida:.08});yield
  f.caja(45,-1.6,W-22,.5,H,13.4,am,'#c9a30d');f.vitrina(62.4,69.6,0,4,{paso:2.4,salida:.08});f.vitrina(62.4,69.6,5.6,H-.6,{paso:1.8,cruces:2,salida:.08})
  if(k.n)for(let u=17.3;u<62;u+=8.9)f.caja(u,.5,.7,.9,-.8,4.1,'#a39e95')
  for(const u of [30,50])f.paño(u-2,u+2,-.3,2.9,'#1f2426',.2);yield
  // Calle 52: ladrillo con franja amarilla.
  const g=cara(k,[578.4,4393.9],[637,4376.2],c,y);g.paño(0,g.W,8.6,13.2,am,.35);g.paño(34,43,-.2,4,'#33383a',.1)
  // Carrera 13: dos machones amarillos y la cercha a la vista sobre la marquesina.
  const h=cara(k,[653.4,4313.9],[659.6,4333.8],c,nivelDe(k,[658,4324])),V=h.W
  h.caja(V/2,-.8,V,1.4,H-1,13.2,'#8d9290');for(const u of [1.7,V-1.7])h.caja(u,.1,3.4,1.4,-1,15.6,am,'#c9a30d')
  h.vitrina(3.4,V-3.4,5.2,12.6,{paso:2,cruces:2,salida:.1});h.vidrio(3.4,V-3.4,-.2,4,.1);h.caja(V/2,1.7,V-1,3.4,4.3,4.75,'#6f7476');yield
  if(!k.n)return
  const P=(u,v)=>k.punto(h.en(u,.7),h.y+v),barra=(a,b,r=.13)=>k.b.rod('solid','#8b9194',P(...a),P(...b),r,r,4),m=4,d=(V-6.8)/m
  for(const v of [6.6,13.4])barra([3.4,v],[V-3.4,v],.17);for(let i=0;i<=m;i++){const u=3.4+i*d;barra([u,6.6],[u,13.4]);if(i<m){barra([u,6.6],[u+d,13.4]);barra([u,13.4],[u+d,6.6])}}
 },
 // ---------- Makro de Villa del Río ----------
 *2208884228(k){
  const p=predios[2208884228],c=[-5790,13005],y=nivelDe(k,[-5834,13008]),H=9.4,mk=marcas.makro.color,muro='#dcdedb',ocre='#8d8173'
  const {L}=yield* nave(k,{p,h:H,muro,techo:'#f0ece2',zocalo:ocre,y})
  if(k.n===2)for(const e of L){for(let u=1.2;u<e.largo;u+=2.4)k.paño(e,u,u+.08,y+3.2,H-3.2,'#c2c5c2','solid',.03);yield}
  for(const e of L)k.paño(e,0,e.largo,y-1,4.2,ocre,'ladrilloFoto',.06)
  yield* franjas(k,[[-5829,12973],[-5762,12967],[-5756,13037],[-5824,13043]],y+H-.86,9,.35,'#c7c3b8')
  const f=cara(k,[-5832.6,12968.5],[-5825.9,13047.3],c,y),W=f.W
  // Jardín vertical, galería de vidrio en el segundo piso y pasillo cubierto.
  f.paño(.3,15,4.2,H,'#4f6b33',.4);f.paño(15,55,6.4,7.7,'#4f6b33',.5);f.vidrio(15,55,4.5,6.4,.12,'#5b6b70');f.caja(28,1.6,54,3.2,4,4.4,'#8f9491');f.vidrio(1,54,0,3.4,.12,'#39434a');yield
  if(k.n===2){for(let i=0;i<70;i++){const w=.8+azar(i,8)*1.6,al=i%3,u=al?15+azar(i,5)*(39.5-w):.4+azar(i,5)*(14.4-w),v=al?6.4+azar(i,6)*.7:4.3+azar(i,6)*4.5;f.paño(u,u+w,v,v+.55,['#5d7d38','#3f5a2b','#74913f','#486b3b'][i%4],al?.53+i*.001:.43+i*.001);if(i%20===19)yield}for(let u=16;u<55;u+=2.6)f.paño(u,u+.1,4.5,6.4,'#c9cdcc',.16)}
  if(k.n)for(let u=1;u<55;u+=6.6){const q=f.en(u,3);k.rod(q,q,k.altura(...q)-.2,y+4,.13,'#9aa09e')}
  f.paño(35,39,7.95,9,'#26272b',.12);if(k.n)f.logo(37,8.05,.5,logoSmartFit,.15)
  // Cuerpo blanco del aviso y toldo rojo de la entrada.
  f.caja(67,.9,24.4,2.4,4,11.4,muro,'#b9bcb9');if(k.n===2)for(let u=55.4;u<79;u+=.8)f.paño(u,u+.07,4,11.4,'#c5c8c5',2.13);f.logo(67,6,3.9,logoMakro,2.2);f.paño(55,W,-1,4,ocre,.3,'ladrilloFoto');f.caja(47,3.6,14,5,3.2,3.7,mk,'#d8433f');yield
  const g=cara(k,[-5776,12963.4],[-5832.6,12968.5],c,y);g.logo(g.W-8,5.6,2.1,logoMakro,.12)
  if(k.n){const q=f.en(36,2);yield* filaCarritos(k,q,atan2(f.e.uz,f.e.ux),10,marcas.makro.manija)}
 },
 // ---------- Easy de Ciudad Bolívar ----------
 *2210403852(k){
  const p=predios[2210403852],c=[-5180,14530],y=nivelDe(k,[-5158,14545]),H=9.2,crema='#e3d6b8'
  yield* nave(k,{p,h:H,muro:crema,techo:'#cfc9bb',zocalo:'#a59c86',remate:'#efe6cf',y});yield* franjas(k,[[-5201,14570],[-5124,14513],[-5164,14462],[-5252,14529]],y+H-.86,11,.4,'#aaa598')
  const f=cara(k,[-5197,14574.4],[-5120.6,14514.4],c,y),W=f.W
  f.paño(0,W,-.4,1,'#8f876f',.05);f.vidrio(24,W-1.5,.2,5.2,.12,'#3b4648');if(k.n)for(let i=0;i<=9;i++)f.caja(23.5+i*(W-24.6)/9,.35,.9,.8,-.8,5.4,crema);f.paño(23,W,5.2,5.55,'#efe6cf',.7);yield
  for(const [u,w] of [[17,9],[72,7]]){f.caja(u,1.2,w,2.4,3.4,4,rojo);f.paño(u-w/2+.6,u+w/2-.6,-.3,3.3,'#2b3133',.18)}
  f.paño(50,69,6.1,8.7,'#d2322f',.14)
  f.logo(59.5,6.75,1.75,n=>n?[...mover(frase('easy','#f3d02c',{w:.62,x:.64,g:.2,aire:.04}),-2.1,0),...mover(frase('.com.co','#f3f3f1',{w:.52,x:.54,g:.16,aire:.05}),1.15,0)]:[],.18)
  f.logo(74.5,5.6,1.85,logoEasy,.16);yield
  const g=cara(k,[-5252.8,14552.5],[-5238.5,14571.2],c,y);g.logo(12,5.4,1.6,logoEasy,.12)
  if(k.n===2)for(let i=0;i<9;i++){const q=f.en(26+i*3.6,1.9);if(i!==5)caja(k,[[-1.2,-.6],[1.2,-.6],[1.2,.6],[-1.2,.6]].map(([a,b])=>[q[0]+f.e.ux*a+f.e.uz*b,q[1]+f.e.uz*a-f.e.ux*b]),k.altura(...q)-.2,1.2+azar(i,2)*1.4,i%3?'#2f62b5':'#b08a5a')}
  if(k.n)yield* filaCarritos(k,f.en(2,1.6),atan2(f.e.uz,f.e.ux),8,marcas.easy.manija)
 },
 *2999219002(k){const p=predios[2999219002],y=nivelDe(k,[-5158,14545]);yield* nave(k,{p,h:6.3,muro:'#e3d6b8',techo:'#cfc9bb',zocalo:'#a59c86',remate:'#efe6cf',antepecho:.5,y});if(k.n){const f=cara(k,[-5220.9,14593.2],[-5197,14574.4],[-5210,14570],y);for(const u of [6,16,25])f.paño(u-2.4,u+2.4,-.3,3.4,'#7e8588',.08)}},
 // ---------- Éxito Nuevo Kennedy ----------
 *2206168587(k){
  const p=predios[2206168587],c=[-7315,10455],y=nivelDe(k,[-7291,10446]),H=8,am=marcas.exito.color
  const {L}=yield* nave(k,{p,h:H,muro:ladrillo,material:'ladrilloFoto',techo:'#8d8b83',zocalo:'#9a5b41',remate:'#8f5a40',y});yield* franjas(k,[[-7331,10429],[-7346,10478],[-7303,10491],[-7288,10441]],y+H-.86,9,.15,'#7a786f')
  if(k.n===2)for(const e of L)if(e.largo>30){for(let u=8;u<e.largo;u+=8)k.paño(e,u,u+.5,y,H,'#a5644a','ladrilloFoto',.2);yield}
  const f=cara(k,[-7278.1,10413],[-7302.1,10493.9],c,y)
  // Los dos avisos amarillos, sobre marcos de vidrio con láminas rojas.
  for(const [u,w,a,b,esc] of [[13,27,2,19,3.9],[68,20,65,76,2.9]]){
   f.caja(u,.8,w,1.8,3.2,10.2,'#8d989c','#a5a9a8',k.n?'glass':'solid');f.caja(u,1.6,w,3.4,2.8,3.25,am,'#c9a30d');f.vidrio(u-w/2,u+w/2,-.3,2.8,.1)
   if(k.n){const m=round(w/2.6),F=[];for(let i=0;i<m;i++)for(let j=0;j<3;j++)if(azar(i+u,j)<.42)F.push([i,j]);for(const [i,j] of F)f.paño(u-w/2+i*w/m,u-w/2+(i+1)*w/m,3.3+j*2.3,5.5+j*2.3,'#8c1f33',1.74);for(let i=0;i<=m;i++)f.paño(max(0,u-w/2+i*w/m-.05),u-w/2+i*w/m+.05,3.3,10.2,'#c9cdcc',1.77);yield}
   f.caja((a+b)/2,2,b-a,.8,3.7,esc>3?10:9,am,'#c9a30d');f.logo((a+b)/2,esc>3?4.4:4.5,esc,logoExito,2.5);yield
  }
  if(k.n)yield* filaCarritos(k,f.en(30,1.6),atan2(f.e.uz,f.e.ux),8,marcas.exito.manija)
 },
 // Torre de ladrillo de detrás, con franjas de ventanas y la antena.
 *2999219003(k){
  const p=predios[2999219003],y=nivelDe(k,[-7291,10446]),H=16;const {L}=yield* nave(k,{p,h:H,muro:'#b0705a',material:'ladrilloFoto',techo:'#a9a7a0',zocalo:null,y})
  if(k.n)for(const e of L){for(let i=2;i<5;i++)for(let u=2;u<e.largo-3;u+=6.4)k.paño(e,u,min(e.largo-1,u+4.4),y+i*3.2+.9,1.3,'#4d5a5f','glass',.06);yield}
  caja(k,[[-7322,10408],[-7314,10406],[-7312,10412],[-7320,10414]],y+H-1,4,'#a8674f','#a9a7a0','ladrilloFoto')
  if(k.n)for(let i=0;i<4;i++){const q=[-7317+(i%2)*1.1,10409+(i>>1)*1.1],r=[-7316.5,10409.5];k.rod(q,r,y+H+3,y+H+16,.06,'#c0413a')}
 },
 // ---------- Éxito de Bosa ----------
 *2203711020(k){
  const p=predios[2203711020],c=[-9190,13730],y=nivelDe(k,[-9224,13699]),H=7.4,am=marcas.exito.color
  const {L}=yield* nave(k,{p,h:H,muro:ladrillo,material:'ladrilloFoto',techo:'#f1ece0',zocalo:'#96583f',remate:'#b9bcbb',y});for(const e of L)k.paño(e,0,e.largo,y+H-.8,.8,'#a9adac','solid',.06)
  yield* franjas(k,[[-9187,13664],[-9249,13741],[-9190,13786],[-9124,13715]],y+H-.86,7,.2,'#cfcabd')
  const f=cara(k,[-9190,13659.6],[-9254.5,13740.8],c,y),W=f.W
  // Entrada: cubo amarillo con el nombre sobre la puerta.
  f.caja(45,1.9,17,4.2,-1,9.6,am,'#c9a30d');f.vidrio(39,51,-.2,4,4.05,'#2f383b');f.logo(45,4.7,2.7,logoExito,4.1);yield
  if(k.n){f.paño(39,51,4,4.25,'#c9a30d',4.1);for(let i=0;i<=5;i++)f.paño(39+i*2.35,39.12+i*2.35,-.2,4,'#c9cdcc',4.09);for(const [a,b] of [[14,22],[26,33],[58,66],[72,80]]){f.paño(a,b,.2,3.2,'#3d484c',.08);f.paño(a,b,3.2,3.9,'#2b2d2f',.1)}yield}
  f.paño(0,9,.4,H+.7,am,.2);f.paño(W-9,W,.4,H+.7,am,.2);f.caja(24,1.2,30,2.4,4.1,4.35,'#9a9f9e');f.caja(75,1.2,34,2.4,4.1,4.35,'#9a9f9e')
  for(const [a,b] of [[[-9190,13659.6],[-9117.7,13711.1]],[[-9254.5,13740.8],[-9188.8,13793]]]){const g=cara(k,a,b,c,y);g.paño(0,14,.4,H+.7,am,.2);g.logo(7,2.4,3,logoExito,.24);yield}
  if(k.n){yield* filaCarritos(k,f.en(56,1.6),atan2(f.e.uz,f.e.ux),10,marcas.exito.manija);yield* corralCarritos(k,EX(14,8),2.24,'exito')}
 },
 // ---------- Metro y Easy de Bosa Atalayas ----------
 *2201012043(k){
  const p=predios[2201012043],c=[-11555,11765],y=nivelDe(k,[-11536,11823]),H=7.6,gris='#b9bbba',R='#cf3038'
  const {L}=yield* nave(k,{p,h:H,muro:gris,techo:'#f3ede4',zocalo:'#8f9392',remate:R,y});for(const e of L)k.paño(e,0,e.largo,y+H-1.8,1.8,R,'solid',.08);yield
  yield* franjas(k,[[-11500,11762],[-11557,11828],[-11600,11789],[-11540,11714]],y+H-.86,7,.3,'#cfc9bf')
  const f=cara(k,[-11491.7,11762],[-11557.3,11837.2],c,y)
  // Bloque de los avisos: los dos discos y la valla amarilla.
  f.caja(74.5,1,27,2.4,-1,9,gris,'#c4c6c4');f.paño(61,88,7.1,9,R,2.24);f.logo(82,.9+.6,2.9,logoMetro,2.28);f.logo(75,1.5,2.9,logoEasy,2.28);f.paño(62.4,70.6,2.2,6,'#efb62a',2.26);yield
  f.caja(92.5,1.4,8,2.8,3.6,5.2,R,'#b52a31');f.vidrio(89,96,-.2,3.4,.12)
  if(!k.n)return
  for(const [a,b] of [[8,20],[24,36],[40,56]]){f.vidrio(a,b,3.3,4.9,.1);if(k.n===2)for(let u=a;u<=b;u+=2)f.paño(u,u+.1,3.3,4.9,'#d9dcdb',.13)}yield
  // Patio constructor: carpa blanca, estibas y tanques azules.
  const t=[EW(2,60),EW(-16,60),EW(-16,72),EW(2,72)],g=k.altura(...medio(t)),m=[(t[0][0]+t[3][0])/2,(t[0][1]+t[3][1])/2],o=[(t[1][0]+t[2][0])/2,(t[1][1]+t[2][1])/2]
  for(const q of t)k.rod(q,q,k.altura(...q)-.2,g+4,.09,'#c9cccb');for(const [a,b] of [[t[0],t[1]],[t[2],t[3]]]){const n=a===t[0]?[m,o]:[o,m],r=[k.punto(a,g+4),k.punto(b,g+4),k.punto(n[1],g+6.6),k.punto(n[0],g+6.6)];k.b.face('solid',r,'#eef0ee');k.b.face('solid',[...r].reverse(),'#d9dcda')}yield
  if(k.n===2)for(let i=0;i<12;i++){const q=EW(-1-(i%6)*2.6,54+floor(i/6)*3.2);caja(k,[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[q[0]+a,q[1]+b]),k.altura(...q)-.2,1.2+azar(i,4)*1.3,i%4===1?'#2f62b5':'#b3947a');if(i%6===5)yield}
  yield* filaCarritos(k,f.en(62,3.4),atan2(f.e.uz,f.e.ux),8,marcas.easy.manija)
 }
}
// Lo que va suelto en el lote: [punto, dibujo]. Los tótems además chocan.
const avisos=[
 {p:JT(132,9),giro:.213,alto:11.5,ancho:3.6,fondo:.6,base:6.6,color:'#3f9e3a',logo:logoJumbo,escala:1.55,y0:7.8},
 {p:AN(81.5,25),giro:.213+PI/2,alto:18.5,ancho:11,fondo:.7,base:13,color:'#f1f2f0',logo:logoAlkosto,escala:2.4,y0:13.2},
 {p:MK(36,41),giro:.9,alto:20,ancho:12,fondo:.7,base:14.5,color:'#e9ebea',logo:logoMakro,escala:2.2,y0:15.7},
 {p:ES(163,-22),giro:2.4,alto:20,ancho:12,fondo:.7,base:14.5,color:'#c8323a',logo:logoEasy,escala:2.4,y0:14.9}
]
export function murosInstitucionales(id,rect){
 for(const [q] of estaciones)for(const [x,z] of columnasDe(q))if(celdaDe([x,z])===id){const e=borde(q[0],q[1]);rect(x,z,4.4,1.1,atan2(e.uz,e.ux))}
 for(const t of avisos)if(celdaDe(t.p)===id){const g=min(.5,t.ancho*.2),d=t.ancho/2-g;for(const s of [-1,1])rect(t.p[0]+Math.cos(t.giro)*d*s,t.p[1]+sin(t.giro)*d*s,g,g,t.giro)}
}
export function* dibujar(b,t,n,_d,altura,T,mats){
 if(!celdasAlmacenes.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n)
 for(const [id,celda] of S.deId)if(celda===t.id){yield* dibujos[id](k);yield}
 for(const [q,c,f] of estaciones)if(celdaDe(medio(q))===t.id){gasolinera(k,q,c,f);yield}
 for(const a of avisos)if(celdaDe(a.p)===t.id){totem(k,a);yield}
 for(const q of canchas)if(celdaDe(medio(q))===t.id){yield* explanada(s,q,.24,'#5f9a55','grass');if(n)for(let i=0;i<4;i++)s.strip(q[i],q[(i+1)%4],.12,.27,'#e9ebe6','solid',true);yield}
 for(const l of lotes)yield* dibujarLote(k,s,l,t.id,mats)
}
