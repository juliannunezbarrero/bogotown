// Centros comerciales Altavista, El Ensueño, Milenio Plaza, Gran Plaza Bosa y Mi Centro El Porvenir. Las huellas, los cupos y
// las plazoletas están en centrosRestantesDatos.js; los logos, en centrosRestantesLogos.js; las rejas, en
// source/predios/cerramientos/centrosRestantes.json.
import {borde,desde,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {explanada} from './predioPolicia.js'
import {cargarPagina} from './relieve.js'
import {predios,pisosDe,lotes,plazoletas,arboles,setos,prados,terrazaEnsueno,terrazaBosa,cajaMilenio,pilotes,MP} from './centrosRestantesDatos.js'
import {sede,cara,caja as cajaFina,celdaDe,dentro,dibujarLote,franjas,lados,logoExito,logoDollarcity} from './almacenesMarcas.js'
import * as L from './centrosRestantesLogos.js'
const {min,max,floor,round,hypot,atan2}=Math
const LAD='ladrilloFoto',ladrillo='#b5714f',crema='#eceae4'
const medio=p=>p.reduce((s,q)=>[s[0]+q[0]/p.length,s[1]+q[1]/p.length],[0,0])
export const parqueaderos=lotes
const S=sede({predios,pisos:pisosDe,lotes,nombre:'centrosRestantes',quitar:plazoletas.map(p=>p[0]),otras:[celdaDe([-9402,13874]),...arboles.map(celdaDe),...setos.map(s=>celdaDe(s[0]))]})
export const celdasRestantes=S.celdas,sustituye=S.sustituye
export function arboladoOnce(id,d){
 S.arboladoOnce(id,d)
 if(!d[0].centrosRestantes){const previo=d[0].sinAnden;d[0].centrosRestantes=true;d[0].sinAnden=(x,z)=>previo?.(x,z)||prados.some(p=>dentro(p,x,z))}
 for(const a of arboles)if(celdaDe(a)===id&&!d[3].some(q=>hypot(q[0]-a[0],q[1]-a[1])<3))d[3].push([...a])
}
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}

// ---------- Piezas ----------
// Volumen suelto; de lejos no lleva la cara de abajo.
function caja(k,p,y,h,c,t=c){
 if(k.n===2)return cajaFina(k,p,y,h,c,t)
 const q=horario(p);for(const e of lados(q))k.paño(e,0,e.largo,y,h,c);k.piso(q,t,()=>y+h)
}
const nivel=(k,p)=>k.altura(...p)+.18
/** Cuerpo de un predio: muros hasta el punto más hondo del borde y cubierta; de cerca, con antepecho. */
function* cuerpo(k,{p,h,y,muro=crema,mat='solid',techo='#e4e3de',remate=muro,ante=.8}){
 const q=horario(p),pie=min(y,...q.map(c=>k.altura(...c)))-.4,E=lados(q)
 for(const e of E){
  k.paño(e,0,e.largo,pie,y+h-pie,muro,mat)
  if(k.n===2&&e.largo>1.2){const a=desde(e,0,-.3),c=desde(e,e.largo,-.3);k.b.face('solid',[k.punto(a,y+h-ante),k.punto(c,y+h-ante),k.punto(c,y+h),k.punto(a,y+h)],'#b9bbb9');k.b.face('solid',[k.punto(e.q,y+h),k.punto(e.a,y+h),k.punto(a,y+h),k.punto(c,y+h)],remate)}
 }
 yield
 k.piso(q,techo,()=>y+h-(k.n===2?ante:0));yield
 return E
}
/** Vidriera de una fachada: de cerca con montantes; de lejos, un solo paño. */
const vidriera=(k,f,u,v,h0,h1,paso=2.2,cruces=2,z=.12)=>k.n===2?f.vitrina(u,v,h0,h1,{paso,cruces,salida:z}):f.vidrio(u,v,h0,h1,z)
/** Alero corrido: caja de cerca, un paño de lejos. */
const alero=(k,f,h0,h1,z,c='#eef0ee')=>k.n===2?f.caja(f.W/2,z/2-.15,f.W+z,z,h0,h1,c):f.paño(0,f.W,h0,h1,c,.2)
/** Detalles que sólo se dibujan de cerca. */
const cerca=(k,...f)=>{if(k.n===2)for(const g of f)g()}

// Piso visto de lejos: pocos triángulos, un poco más arriba para que el pasto no lo atraviese.
function losa(k,p,c,m){
 const cola=k.T.ShapeUtils.triangulateShape(p.map(q=>new k.T.Vector2(...q)),[]).map(t=>t.map(i=>p[i])),tope=k.n?64:120,h=k.n?.34:.5
 while(cola.length){
  const t=cola.pop(),l=t.map((a,i)=>hypot(a[0]-t[(i+1)%3][0],a[1]-t[(i+1)%3][1])),j=l.indexOf(max(...l)),[a,b,d]=[t[j],t[(j+1)%3],t[(j+2)%3]],o=[(a[0]+b[0])/2,(a[1]+b[1])/2]
  if(l[j]>tope)cola.push([a,o,d],[o,b,d])
  else k.b.face(m,(((b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])>0)?[a,d,b]:[a,b,d]).map(([x,z])=>[x,h,z]),c,[a,b,d].flatMap(([x,z])=>[(x%32)/2,(z%32)/2]))
 }
}

const dibujos={
 // ---------- Altavista ----------
 // Esquina de la Caracas: ladrillo, vidrio en la punta y alero blanco.
 *2999220001(k){
  const p=predios[2999220001],c=[794,17542],y=nivel(k,[787,17549]),H=8.2;yield* cuerpo(k,{p,h:H,y,muro:ladrillo,mat:LAD,techo:crema})
  if(!k.n)return
  const f=cara(k,p[1],p[0],c,y),g=cara(k,p[0],p[3],c,y)
  for(const e of [f,g,cara(k,p[3],p[2],c,y)])alero(k,e,H-1.5,H,1.2)
  cerca(k,()=>vidriera(k,f,f.W-7,f.W-2.6,.2,6.6),()=>f.paño(.4,f.W-7.4,5.4,6.6,'#5b666b',.08),()=>f.paño(2,6,2.4,4.6,'#eceeed',.08),()=>g.paño(.2,g.W-.2,5.7,6.6,'#5b666b',.08),()=>vidriera(k,g,g.W-9,g.W-.6,.2,3),()=>g.paño(g.W-9,g.W-.6,3,5.4,'#f1f2f0',.12));yield
  // Paso cubierto de los carros, entre la esquina y el ala norte.
  {const q=[[791.5,17525.1],[795.4,17529.1],[812.4,17513.4],[831.9,17537.2],[817.4,17552.2],[810.2,17545.1]],h=k.altura(804,17524)+5.4;caja(k,q,h,1.1,'#eef0ee',crema);if(k.n===2)for(const a of [[800.6,17524.6],[812.3,17513.9],[830.8,17537],[822,17546]])k.rod(a,a,k.altura(...a)-.2,h,.25,'#e4e5e2')}yield
 },
 // Ala de la Calle 65C Sur: ladrillo con cinta de ventanas, muro azul y esquina de vidrio de los juegos.
 *2219709969(k){
  const p=predios[2219709969],c=[880,17480],y=nivel(k,[862,17456]),H=8.6;yield* cuerpo(k,{p,h:H,y,muro:ladrillo,mat:LAD,techo:crema})
  yield* franjas(k.n===2?k:{...k,n:0},[[832,17512],[884,17464],[893,17472],[846,17519]],y+H-.76,14,.3,'#cfd0cb')
  const f=cara(k,[808.1,17508.5],[887.1,17435.4],c,y),g=cara(k,[899.2,17424],[930.4,17476],c,y),e=cara(k,[885.9,17433.6],[899.2,17424],c,y),az='#24418f'
  g.paño(15,g.W,-3,H+.3,az,.12);if(!k.n)return
  f.paño(0,f.W-12,H-1,H+.2,'#eef0ee',.6);f.paño(12,f.W-14,5.8,7.4,'#5b666b',.1);f.paño(f.W-12,f.W,-.4,H+.2,az,.14);yield
  // Esquina de los juegos: celosía arriba, vidrio al medio y mural azul abajo.
  for(const [q,a,b] of [[g,0,15],[e,0,e.W]]){q.paño(a,b,6.4,H-.9,'#777d80',.1);vidriera(k,q,a,b,3.6,6.4,1.7,1);q.paño(a,b,-1.6,3.6,'#3f9fd8',.14);k.n===2?q.caja((a+b)/2,.7,b-a+1.2,1.8,H-.9,H+.9,'#eef0ee'):q.paño(a,b,H-.9,H+.9,'#eef0ee',.6)}yield
  cerca(k,()=>{for(const [q,b] of [[g,15],[e,e.W]]){for(let h=6.7;h<H-1;h+=.3)q.paño(.1,b-.1,h,h+.1,'#4c5255',.13);for(let u=1.6,i=0;u<b-1;u+=2.7,i++)q.paño(u,u+1.2,-.4+(i%3)*.5,.9+(i%3)*.6,['#7ec04a','#f0cf3a','#e98f3a'][i%3],.17)}},
   ()=>{for(let u=20,i=0;u<f.W-20;u+=11,i++)f.paño(u,u+4,.2,3,i%2?'#4a5458':'#8c5139',.1)});yield
 },
 // Cines Royal Films: caja alta naranja con la esquina verde, hacia la Caracas y el parqueadero.
 *2999220002(k){
  const p=predios[2999220002],c=[862,17540],y=nivel(k,[848,17556]),H=16.6,na='#c0714f',ve='#2f8a55';yield* cuerpo(k,{p,h:H,y,muro:'#d9d7d0',techo:'#cfcac0'})
  const f=cara(k,p[0],p[3],c,y),g=cara(k,p[3],p[2],c,y),W=f.W;f.paño(0,W,3.4,H+.1,na,.08);g.paño(0,g.W-8,3.4,H+.1,na,.08);g.paño(g.W-8,g.W,3.4,H+.1,ve,.09);if(!k.n)return
  // Borde inclinado del verde.
  {const P=(u,h)=>k.punto(f.en(u,.16),y+h);k.b.face('solid',[P(0,3.4),P(9.4,3.4),P(11.4,H+.1),P(0,H+.1)],ve)}
  f.paño(.1,W-.1,0,3.4,'#24407f',.1);f.logo(32.2,12.9,1.28,L.logoRoyal('#26356e'),.14);f.caja(20.4,.3,13,.5,9.4,13.2,'#3a3e42');f.paño(14.3,26.5,9.8,12.8,'#e7ebee',.62);yield
  cerca(k,()=>f.paño(2,8,13.6,14.8,'#e9eeea',.2),()=>{for(let u=12.4;u<W-1;u+=6.5)f.paño(u,u+.12,3.4,9.2,'#a35c3f',.12)},()=>vidriera(k,g,6,24,.2,3.2));yield
 },
 // Carrera 11: muro de ladrillo, cinta alta de ventanas y alero blanco que sube.
 *2220013056(k){
  const p=predios[2220013056],c=[925,17515],y=nivel(k,[935,17500]),H=7.4;yield* cuerpo(k,{p,h:H,y,muro:ladrillo,mat:LAD,techo:crema})
  yield* oriente(k,[[p[1],p[2]],[p[2],p[3]]],c,y,H)
  const g=cara(k,p[8],p[9],c,y);if(k.n){g.paño(0,g.W,5.2,H+.1,'#f1f2f0',.12);cerca(k,()=>vidriera(k,g,2,g.W-2,.2,3.4,2.6,1));yield}
 },
 *2999220003(k){
  const p=predios[2999220003],c=[940,17610],y=nivel(k,[957,17580]),H=7.4;yield* cuerpo(k,{p,h:H,y,muro:ladrillo,mat:LAD,techo:crema})
  yield* oriente(k,[[p[0],p[1]],[p[2],p[3]],[p[3],p[4]]],c,y,H);if(k.n<2)return
  // Puerta de la Carrera 11, con su marquesina.
  const f=cara(k,p[1],p[2],c,y);f.caja(f.W/2,1,8,2.4,3.2,3.5,'#eef0ee');vidriera(k,f,f.W/2-3,f.W/2+3,-.2,3.1,1.5,0);yield
 },
 // Entrada principal: gran alero blanco sobre dos columnas, vidriera y aleta verde inclinada.
 *2999220004(k){
  const p=predios[2999220004],c=[890,17606],y=nivel(k,[856,17627]),H=9;yield* cuerpo(k,{p,h:H,y,muro:'#d9d7d0',techo:crema})
  const f=cara(k,p[6],p[5],c,y),g=cara(k,p[6],p[0],c,y)
  // Alero: el canto sube hacia afuera.
  const A=[[850.5,17616.5],[868,17607.5],[880,17629],[859,17640]],m=medio(A),B=A.map(q=>[m[0]+(q[0]-m[0])*.86,m[1]+(q[1]-m[1])*.86])
  for(let i=0;i<4;i++){const j=(i+1)%4,q=[k.punto(B[j],y+9.4),k.punto(B[i],y+9.4),k.punto(A[i],y+12.6),k.punto(A[j],y+12.6)];k.b.face('solid',q,'#eceeec')}
  k.piso(horario(A),'#f3f3f0',()=>y+12.6);k.piso(horario(B),'#8d8f8e',()=>y+9.4,'solid',true);yield
  const V=[[864.6,17613.4,0],[860.2,17605.6,0],[856.4,17598.9,21],[864.6,17613.4,16.6]].map(([x,z,h])=>k.punto([x,z],y+h));k.b.face('solid',V,'#2f8f55');k.b.face('solid',[...V].reverse(),'#2a7d4a')
  if(!k.n)return
  for(const q of [[852.6,17618],[860,17632.6]])k.rod(q,q,k.altura(...q)-.2,y+9.5,.34,'#f1f2f0')
  vidriera(k,f,.6,f.W-.6,3.4,8.8,2.2,3);f.vidrio(.6,f.W-.6,-.2,3.2,.12,'#2b3438');f.paño(.6,f.W-.6,3.1,3.5,'#e8eae9',.2);yield
  cerca(k,()=>{for(const u of [4,8,12,16])f.paño(u,u+.14,-.2,3.1,'#e8eae9',.18)},()=>{for(let u=8,i=0;u<g.W-8;u+=9,i++)g.paño(u,u+6,.2,3,i%2?'#4a5458':'#56666c',.1)});yield
 },
 // Éxito: ladrillo, muros amarillos, valla azul del centro comercial y retícula de colores.
 *2220013057(k){
  const p=predios[2220013057],c=[905,17655],y=nivel(k,[856,17639]),H=9.8,am='#eab81e';yield* cuerpo(k,{p,h:H,y,muro:ladrillo,mat:LAD,techo:'#cbc4b6',remate:'#b9bcbb'})
  if(k.n===2)yield* franjas(k,[[872,17646],[925,17618],[952,17670],[888,17700]],y+H-.76,9,.3,'#b7b0a2')
  const f=cara(k,p[5],p[4],c,y),g=cara(k,p[3],p[2],c,y),e=cara(k,p[1],p[0],c,y),h0=-1
  f.paño(0,f.W,h0,H+.1,am,.1);g.paño(0,g.W,h0,H+.1,am,.1);e.paño(16.6,28,h0,H+.1,am,.1)
  if(k.n===2)e.caja(8.2,.35,15.4,.7,3.4,H+.4,'#2446b0');e.logo(8.2,3.6,1.3,L.logoAltavista,.74);if(!k.n)return
  if(k.n===2)f.logo(3.6,4,1.2,logoExito,.14);else f.paño(1.8,5.4,4.6,5.5,'#161513',.14);f.paño(9.6,10.8,.4,4.4,'#3b4650',.14);f.paño(11.6,12.4,.4,4.4,'#3b4650',.14);yield
  cerca(k,()=>{for(const [u,v] of [[9.6,10.8],[11.6,12.4]])f.paño(u,v,5.6,8,'#3b4650',.14)},
   ()=>{const C=['#23262a','#8fbf3a','#2a56b8','#23262a','#d8a13e'];for(let i=0;i<8;i++)for(let j=0;j<5;j++)e.paño(33+i*1.75,34.75+i*1.75,1+j*1.75,2.75+j*1.75,C[(i*3+j*2)%5],.1)});yield
  // Calle 67A Sur: rejillas altas y puertas de carga.
  const s=cara(k,p[0],p[15],c,y);cerca(k,()=>{for(const u of [6,16,42,52])s.paño(u,u+8,5.6,6.3,'#5c5f5e',.08);for(const u of [27,33])s.paño(u,u+4,1,5,'#9ba0a0',.1)});yield
 }
,
 // ---------- Gran Plaza El Ensueño ----------
 // Placa central con sus cubiertas nervadas, la entrada de la Calle 59C Sur y la del poniente.
 *2209904129(k){
  const p=predios[2209904129],c=[-5460,14640],y=nivel(k,[-5417,14578]),H=11.4,con='#aaa9a4';yield* cuerpo(k,{p,h:H,y,muro:'#b8a98a',techo:'#a5a5a0'})
  for(const [q,h,t] of terrazaEnsueno){if(h>1){if(k.n||h===4)caja(k,q,y+H-.9,h+.1,'#c9c8c0',t)}else if(k.n===2)k.piso(horario(q),t,()=>y+H-.78+h);yield}
  if(k.n===2)for(const q of [[[-5490,14594],[-5416,14606],[-5416,14628],[-5490,14613]],[[-5490,14653],[-5430,14662],[-5434,14683],[-5490,14671]],[[-5522,14626],[-5507,14641],[-5512,14663],[-5536,14659]],[[-5398,14656],[-5384,14671],[-5396,14684],[-5408,14682]]])yield* franjas(k,q,y+H+(q[0][0]===-5490?3.32:2.72),q[0][0]===-5490?22:9,.8,'#a9a69a')
  // Entrada de la Calle 59C Sur.
  const f=cara(k,p[3],p[2],c,y);f.paño(0,8,-1,H,con,.1);f.paño(8,f.W,-1,H+1.8,'#33373a',.1);f.paño(11,19.8,6.2,H+.6,'#e6e6e3',.5);f.logo(15.4,7.6,.76,L.logoGranPlaza('El Ensueño'),.54);if(k.n)f.logo(15.4,3.8,1.08,L.letreroBienvenidos,.4)
  aleta(k,f,[20,25.4],[19.2,23.8],3.6,14.6,'#2f74c4');yield
  // Entrada del poniente: aleta roja sobre las vitrinas.
  const o=nivel(k,[-5556,14635])-y,g=cara(k,p[13],p[12],c,y);g.paño(0,g.W,-1,H+.9,'#474b50',.1);aleta(k,g,[2,7],[1,8.6],o+6.4,o+14.6,'#c4343a')
  if(!k.n)return
  f.vidrio(11,19.8,-.2,3.6,.16,'#1f2629');g.vidrio(.6,g.W-.4,o-.2,o+6,.16,'#36444a');yield
  // Muro del sur: ladrillo claro con la valla blanca del nombre y las ventanas.
  const s=cara(k,p[10],p[9],c,y);s.paño(56,76,3.4,H+.4,'#e6e6e3',.4);s.logo(66,5.6,1.5,L.logoGranPlaza('El Ensueño'),.44);vidriera(k,s,24,40,1,9,2.6,3);yield
  cerca(k,()=>{for(let i=0;i<=4;i++)f.paño(11+i*2.17,11.1+i*2.17,-.2,3.6,'#c9cdcd',.2)},()=>{for(let i=0;i<=4;i++)g.paño(.6+i*3.2,.75+i*3.2,o-.2,o+6,'#c9cdcd',.2);g.paño(.6,g.W-.4,o+3.2,o+4.4,'#e5e6e2',.2)},()=>{for(let u=8;u<s.W-4;u+=8)s.paño(u,u+.1,0,H,'#a39474',.06)});yield
 },
 *2999220010(k){
  const p=predios[2999220010],c=[-5485,14548],y=nivel(k,[-5524,14548]),H=18,be='#c3b79c';yield* cuerpo(k,{p,h:H,y,muro:'#6d4a42',techo:'#eceae2'})
  const f=cara(k,p[4],p[0],c,y);f.caja(17,1.1,26,2.2,-1.5,13.2,be,be);if(k.n)f.caja(47,1.4,9,2.8,-1.5,11,be,be);if(k.n<2)return
  for(let i=0;i<4;i++){const x=-5509+i*13,z=14541+i*2;k.piso(horario([[x,z],[x+11,z+1.8],[x+8.6,z+20],[x-2.4,z+18.2]]),'#22303f',()=>y+H-.5)}yield
  for(let u=6.5;u<30;u+=4.5)f.paño(u,u+.08,-1,13.2,'#a89c80',2.24);for(const h of [3,6.4,9.8])f.paño(4,30,h,h+.08,'#a89c80',2.24);yield
 },
 // Gimnasio: concreto con el ventanal enmarcado.
 *2999220011(k){
  const p=predios[2999220011],c=[-5438,14562],y=nivel(k,[-5420,14562]),H=16.6;yield* cuerpo(k,{p,h:H,y,muro:'#aeada8',techo:'#eceae2'})
  const f=cara(k,p[2],p[1],c,y);if(k.n)f.paño(12.6,36.4,4.6,14.4,'#e9eae8',.16);f.vidrio(13.4,35.6,5.4,13.8,.2,'#48565e');if(k.n)f.logo(28.4,14.9,1.12,L.logoBodytech,.14);if(k.n<2)return
  for(let i=0;i<=12;i++)f.paño(13.4+i*1.84,13.5+i*1.84,5.4,13.8,'#c9cdce',.24);for(let j=0;j<=5;j++)f.paño(13.4,35.6,5.4+j*1.66,5.5+j*1.66,'#c9cdce',.24);yield
  f.caja(20,1,32,2,-.6,.7,'#a7a59e','#5a4c3c');for(let i=0;i<9;i++){const q=f.en(6+i*3.4,1);k.b.box('solid',i%2?'#6b3f3c':'#5c6d3c',q[0],y+1.2-k.altura(...q),q[1],1.2,1.1,1.1,i)}yield
 },
 *2999220012(k){
  const p=predios[2999220012],y=nivel(k,[-5416,14536]);yield* cuerpo(k,{p,h:5.4,y,muro:'#b4b3ad',techo:'#9a9a95'});const f=cara(k,p[2],p[1],[-5432,14535],y);f.paño(0,f.W,5,6.6,'#eceeec',.5);if(k.n)f.paño(9,11.4,0,2.4,'#7d8183',.08)
 },
 // Éxito: muro rojo con su valla.
 *2999220013(k){
  const p=predios[2999220013],c=[-5390,14600],y=nivel(k,[-5384,14596]),H=14;yield* cuerpo(k,{p,h:H,y,muro:'#c23a37',techo:'#eceae2'})
  const f=cara(k,p[2],p[1],c,y);f.paño(18,27.4,8.6,12.4,'#eab81e',.2);if(!k.n)return
  if(k.n===2){f.logo(22.7,9.2,1.9,logoExito,.24);for(let i=0;i<4;i++){f.paño(17.6,26.4,1.6+i*1.6,3+i*1.6,i===1?'#26282a':'#e9eae7',.16);f.logo(22,1.75+i*1.6,i===1?.8:.36,i===1?L.logoFranja('#e8e8e4'):L.logoGranPlaza('El Ensueño'),.2)}yield;for(const h of [4.4,8.6])for(const u of [3,10])f.paño(u,u+4,h,h+1.2,'#5b6468',.08)}else f.paño(17.6,26.4,1.6,7.8,'#d9dad6',.16)
  const g=cara(k,p[1],p[0],c,y);g.paño(1.6,3.2,0,12.6,'#4a4e52',.12);yield
 },
 // Cuerpo oriental: ladrillo claro, valla del nombre hacia la plazoleta y cubierta alta retirada.
 *2999220014(k){
  const p=predios[2999220014],c=[-5364,14640],y=nivel(k,[-5345,14656]),H=12.6,la='#b99f74';yield* cuerpo(k,{p,h:H,y,muro:la,mat:LAD,techo:'#b9b7b0'})
  if(k.n)caja(k,p.map(q=>[c[0]+(q[0]-c[0])*.8,c[1]+(q[1]-c[1])*.8]),y+H-.8,4.6,'#d9d7cf');caja(k,p.map(q=>[c[0]+(q[0]-c[0])*.9,c[1]+(q[1]-c[1])*.9]),y+(k.n?H+3.8:H),k.n?.9:4.7,'#f1f0ec');yield
  const f=cara(k,p[2],p[1],c,y),g=cara(k,p[1],p[0],c,y);f.paño(26.5,51.5,-1,6.4,'#d9d7cf',.8);f.logo(38,1.5,1.75,L.logoGranPlaza('El Ensueño'),.84);f.paño(0,18,-1,H-.4,'#3a3e42',.1);g.paño(2,14,6.6,12.4,'#e6e6e3',.3);if(k.n)g.logo(8,8.2,1.02,L.logoGranPlaza('El Ensueño'),.34);if(k.n)f.paño(22,46,9.4,10.4,'#e4e3dc',.5);yield
 },
 // Entrada de la plazoleta: vidriera, «Bienvenidos», alero claro y aleta verde.
 *2999220015(k){
  const p=predios[2999220015],c=[-5366,14694],y=nivel(k,[-5339,14690]),H=9.6;yield* cuerpo(k,{p,h:H,y,muro:'#bdb9ad',techo:'#b9b7b0'})
  caja(k,[[-5338,14676],[-5339.6,14713],[-5352,14715],[-5352,14676]],y+10.8,1.1,'#eeede8');const f=cara(k,p[2],p[1],c,y);f.vidrio(6,35,6.6,10.8,.12,'#47545a');if(k.n)f.paño(5,35,4.6,6.6,'#8f9294',.3);aleta(k,f,[35,42],[35,39],4.2,13.6,'#2f9a4a');if(!k.n)return
  f.vidrio(8,35,-.6,4.4,.14,'#2d383d');f.paño(11.5,32.5,6.75,10.4,'#1f2528',.19);f.logo(22,7.3,2.2,L.logoFranja('#ffffff','Bienvenidos'),.24);yield
  cerca(k,()=>{for(let u=8;u<=35;u+=2.25)f.paño(u,u+.1,-.6,10.8,'#c4c8c8',.18);f.caja(20,.8,14,1.6,2.9,3.2,'#5d6265')},()=>{const g=cara(k,p[3],p[2],c,y);for(let u=3;u<g.W-2;u+=4)g.paño(u,u+2.6,5.6,7.6,'#56646b',.1)});yield
 },
 // Caja azul con las vallas de las marcas.
 *2999220016(k){
  const p=predios[2999220016],c=[-5410,14706],y=nivel(k,[-5405,14719]),H=18.4,az='#2a62c0';yield* cuerpo(k,{p,h:H,y,muro:az,techo:'#eceae2'})
  const f=cara(k,p[2],p[1],c,y),W=f.W;f.paño(W-9.4,W-1,9.6,11.6,'#1d4a35',.12);f.paño(W-9.4,W-1,6.6,9.2,'#c9262d',.12);if(!k.n)return;f.paño(W-5,W-.4,4.4,6.2,'#e9eae8',.12)
  for(const h of [5,9.4])for(const [u,w] of [[2,3.2],[6,6.4],[13.4,3.6]])vidriera(k,f,u,u+w,h,h+3.8,1.6,1);yield
  if(k.n===2){f.logo(W-5.4,14.6,1.4,L.logoHappyCity,.14);f.logo(W-5.6,12,1.4,L.logoSurtitodo('#e4e4e0'),.14);f.logo(W-5.2,9.75,1.75,logoDollarcity,.14);f.logo(W-5.2,7.3,1.5,L.logoJamar,.16);yield}
 },
 *2999220017(k){
  const p=predios[2999220017],c=[-5538,14598],y=nivel(k,[-5552,14590]),H=8;yield* cuerpo(k,{p,h:H,y,muro:'#dc9f2c',techo:'#cfc9ba'});if(k.n<2)return
  const f=cara(k,p[3],p[2],c,y);for(let u=5;u<f.W;u+=6)f.paño(u,u+.08,-1,H,'#b98420',.06);f.paño(12,15,-.4,2.6,'#6f7476',.08);yield
 },
 // Esquina del poniente: caja de concreto y cubierta volada detrás.
 *2999220018(k){
  const p=predios[2999220018],c=[-5555,14660],y=nivel(k,[-5566,14660]),H=8;yield* cuerpo(k,{p,h:H,y,muro:'#b3b1aa',techo:'#a5a5a0'})
  caja(k,[[-5550,14645],[-5557,14647],[-5560,14673],[-5547,14675]],y+H-.8,3.6,'#ddd9cd');caja(k,[[-5547,14641],[-5562.5,14643],[-5567.5,14677],[-5545,14680]],y+11,.9,'#f1f0ec');if(k.n<2)return
  const f=cara(k,p[1],p[2],c,y);f.paño(10,12.6,-.4,2.4,'#7a7f82',.08);f.paño(19,23,1.4,2.6,'#8d9294',.08);for(const h of [2.6,5.3])f.paño(0,f.W,h,h+.05,'#96948d',.05);f.caja(16,3,30,3.4,-.6,.5,'#a7a59e','#4f7a3a');yield
 }
,
 // ---------- Milenio Plaza ----------
 // Ladrillo con muros escalonados hacia la avenida, valla azul sobre la puerta y claraboya larga.
 *2203657808(k){
  const p=predios[2203657808],y=nivel(k,[-9062,10515]),H=8.6,lad='#b9623c',az='#26439a';yield* cuerpo(k,{p,h:H,y,muro:lad,mat:LAD,techo:'#6d6f6b'})
  caja(k,[[-9194.4,10433],[-9183.3,10422.7],[-9075.5,10495.5],[-9086,10511]],y+H-.9,2,'#9aa3aa','#93a1af')
  caja(k,[[-9077,10430],[-9036,10456.5],[-9046,10470.5],[-9087,10442.5]],y+H-.8,5,'#d3d5d4','#efeeea');yield
  {const m=k.n===2?14:k.n?8:6,q=horario(Array.from({length:m},(_,i)=>[-9074.4+13*Math.cos(i*2*Math.PI/m),10474+9*Math.sin(i*2*Math.PI/m)]));if(k.n)caja(k,q,y+H-.8,1.3,'#8f999f','#7d8f98')}
  const c=[-9080,10490],a=cara(k,p[8],p[7],c,y),e=cara(k,p[11],p[10],[-9090,10540],y),s=cara(k,p[12],p[11],c,y),m=cara(k,p[9],p[8],c,y)
  a.logo(5.6,1.3,.98,L.logoMilenio(),.12);e.paño(0,14,7.4,11.6,az,.4);e.logo(7,7.6,.86,L.logoMilenio(false,'#f0f1f4'),.44)
  s.paño(0,s.W,-1,4.6,'#a9a398',.06);s.paño(0,s.W-2,4.6,5.6,'#dfddd6',.1);s.logo(5.4,5.9,1.05,L.logoBancoBogota,.14);s.logo(20,5.9,1.05,L.logoCajaSocial,.14);yield
  if(!k.n)return
  e.vidrio(11,16.4,-.3,4.6,.14,'#2b363b');e.vidrio(1.4,10,2.4,6.9,.14,'#3a474d');s.paño(3,s.W-8,4.8,5.5,'#4f5a5e',.14);a.vidrio(17,a.W-1,2.6,6.6,.12,'#39454b')
  {const g=cara(k,[-9036,10456.5],[-9046,10470.5],[-9060,10450],y);g.paño(5.6,14.4,9.6,12.2,'#22408f',.14);g.logo(10,10.3,1.02,L.logoRoyal('#f1f2f4'),.18)}yield
  cerca(k,()=>{for(let i=0;i<5;i++)m.caja(3.4+i*6.9,.25+(i%2)*.45,6.7,.5+(i%2)*.9,-1,H-1.6+(i*3%4)*.6,lad,lad,LAD)},
   ()=>{m.caja(18,2.6,30,.35,-1,1.7,lad,lad,LAD)},()=>{for(let i=0;i<=4;i++)e.paño(1.4+i*2.12,1.5+i*2.12,2.4,6.9,'#c9cdce',.18);e.paño(1.4,10,4.6,4.72,'#c9cdce',.18);for(let i=0;i<=3;i++)e.paño(11+i*1.77,11.1+i*1.77,-.3,4.6,'#c9cdce',.18);e.caja(13.7,.9,6,1.8,4.6,4.9,'#c9cbca')});yield
  cerca(k,()=>{for(let u=3;u<s.W-8;u+=3)s.paño(u,u+.12,4.8,5.5,'#e4e2db',.17);for(let u=4;u<a.W;u+=8)a.paño(u,u+.06,-1,H,'#8f4a2c',.05)},()=>{const g=cara(k,p[4],p[3],c,y);g.vidrio(24,32,-.8,2.6,.14,'#2b363b');g.paño(23.6,32.4,2.6,3.2,az,.3)},()=>{const g=cara(k,p[0],p[1],c,y),o=nivel(k,[-9196,10418])-y;g.vidrio(15,20,o-.2,o+2.8,.14,'#2b363b');g.paño(14.6,20.4,o+2.8,o+3.5,az,.3);g.paño(3,12,5,6.4,'#4f5a5e',.1);g.paño(23,34,5,6.4,'#4f5a5e',.1)});yield
 },
 // Metro: nave de bloque con cubierta de teja clara.
 *2999220020(k){
  const p=predios[2999220020],c=[-9155,10500],y=nivel(k,[-9140,10550]),H=8.2;yield* cuerpo(k,{p,h:H,y,muro:'#b7b0a2',techo:'#c9c0a9'});if(k.n<2)return
  yield* franjas(k,[[-9181,10451],[-9099,10509],[-9134,10556],[-9216,10502]],y+H-.76,16,.3,'#a79f8c');for(const q of [[-9180,10470],[-9170,10486],[-9160,10470],[-9150,10500],[-9140,10486],[-9190,10486],[-9130,10510],[-9155,10520]])caja(k,[[-1.1,-.8],[1.1,-.8],[1.1,.8],[-1.1,.8]].map(([a,b])=>[q[0]+a,q[1]+b]),y+H-.8,.9,'#e6e6e1')
  const s=cara(k,p[7],p[6],c,y),g=cara(k,p[7],p[0],c,y);for(const f of [s,g]){f.paño(0,f.W,H-1.1,H,'#8d877a',.05);for(let u=6;u<f.W;u+=6)f.paño(u,u+.3,-1.5,H-1.1,'#a59e90',.1)}yield
 }
,
 // ---------- Gran Plaza Bosa ----------
 // Muros blancos con la estrella, marco verde en la entrada de la Calle 65 Sur y canchas en la terraza.
 *2203710996(k){
  const p=predios[2203710996],y=nivel(k,[-9321,13772]),H=17.8,bl='#e7e8e5',ve='#2f9a4a';yield* cuerpo(k,{p,h:H,y,muro:bl,techo:'#a9aeb2'})
  for(const [q,h,t] of terrazaBosa){if(h>1){if(k.n)caja(k,q,y+H-.9,h,'#cbc2ab',t)}else if(k.n===2){k.piso(horario(q),t,()=>y+H-.7);for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4];k.rod(a,b,y+H-.62,y+H-.62,.06,'#e9ebe6')}}yield}
  const c=[-9350,13812],f=cara(k,p[4],p[2],c,y),W=f.W;f.paño(0,1.6,-.4,H,'#e99a2c',.14);f.paño(7,W,H-3.2,H+.4,ve,.5);f.paño(W-3.2,W,-.4,H-3.2,ve,.5);f.logo(18,6.9,2.55,L.logoGranPlaza('Bosa'),.14)
  const g=cara(k,p[0],p[10],c,y);g.paño(34.5,35.3,-1,H,'#e07f2c',.12);g.paño(35.3,g.W,-1,H,'#6f747b',.1);g.logo(18,8.8,1.75,L.logoGranPlaza('Bosa'),.14)
  const e=cara(k,p[8],p[6],c,y),o=nivel(k,[-9372,13867])-y;e.paño(0,2.6,o-.6,H,'#4a4e54',.1);e.logo(16.5,o+6.4,1.95,L.logoGranPlaza('Bosa'),.14);yield
  if(!k.n)return
  f.vidrio(35,W-3.4,10,H-3.4,.14,'#51616a');f.vidrio(35.4,W-3.4,-.4,4,.14,'#2a3439');f.paño(35,W-3.3,4,5.2,'#2f6fb5',.6);e.vidrio(30.4,37.6,o-.4,o+2.7,.14,'#2a3439');e.paño(29.4,38.6,o+2.7,o+4,ve,.7);e.paño(29.4,30.4,o-.6,o+2.7,ve,.7);yield
  cerca(k,()=>{f.paño(0,W-3.3,-.6,1.9,'#a79d8c',.08);for(let u=2;u<35;u+=1.6)f.paño(u,u+.06,1.9,H-3.3,'#cfd1cd',.06)},()=>{for(let i=0;i<=5;i++){f.paño(35.4+i*2.3,35.5+i*2.3,-.4,4,'#c9cdce',.18);f.paño(35+i*2.35,35.1+i*2.35,10,H-3.4,'#c9cdce',.18)}},()=>{g.paño(0,34.5,-1,1.6,'#a79d8c',.08);e.paño(2.6,29,o-.6,o+2,'#a79d8c',.08);for(let i=0;i<=3;i++)e.paño(30.4+i*2.35,30.5+i*2.35,o-.4,o+2.7,'#c9cdce',.18)});yield
 },
 *2999220030(k){
  const p=predios[2999220030],c=[-9305,13835],y=nivel(k,[-9276,13798]),H=21.5;yield* cuerpo(k,{p,h:H,y,muro:'#b3a68d',techo:'#e9e6da'})
  if(k.n===2){for(let i=0;i<4;i++){const u=[-9290-i*13,13815+i*12.6];k.piso(horario([[u[0],u[1]],[u[0]-10.6,u[1]+10.2],[u[0]-3.6,u[1]+17.4],[u[0]+7,u[1]+7.2]]),'#22303f',()=>y+H-.5)}yield}
  const f=cara(k,p[3],p[4],c,y),g=cara(k,p[1],p[2],c,y);f.paño(30,60,3.6,4.6,'#4f93a8',1.4);if(!k.n)return
  g.paño(0,3,-.4,H-1,'#8d9194',.1);for(const u of [34,42,50])f.paño(u-3,u+3,-.6,3.4,'#8f9496',.1);cerca(k,()=>{for(let h=4;h<H;h+=4.2)for(const q of [f,g])q.paño(0,q.W,h,h+.06,'#958970',.05)},()=>{for(let u=8;u<f.W;u+=9)f.paño(u,u+.06,0,H,'#958970',.05);f.caja(45,1,30,2.6,3.6,3.8,'#4f93a8')});yield
 },
 *2999220031(k){
  const p=predios[2999220031],c=[-9342,13870],y=nivel(k,[-9356,13883]),H=17.4;yield* cuerpo(k,{p,h:H,y,muro:'#8a5f50',mat:LAD,techo:'#a9aeb2'})
  if(!k.n)return
  const f=cara(k,p[3],p[2],c,y),g=cara(k,p[2],p[1],c,y);for(const [q,us] of [[f,[5.4,13.4]],[g,[5,13,21]]])for(const u of us)for(const h of [7.8,11.8])vidriera(k,q,u,u+6.4,h,h+2.2,1.6,0);f.paño(0,f.W,-1,1.6,'#5f4238',.08);yield
 },
 // Caja roja en voladizo, con los juegos de Happy City.
 *2999220032(k){
  const p=predios[2999220032],c=[-9396,13824],y=nivel(k,[-9403,13832]),H=16;yield* cuerpo(k,{p,h:H,y,muro:'#c3343f',techo:'#c9cbca'})
  const f=cara(k,p[0],p[4],c,y),g=cara(k,p[2],p[0],c,y);for(const q of [f,g])q.paño(0,q.W,-1.4,3,'#34373a',.08);if(!k.n)return
  vidriera(k,f,1.2,15,8,11.6,2,1);f.logo(22,11.6,1.15,L.logoHappyCity,.14);yield
  cerca(k,()=>f.logo(22,10,.9,L.logoSurtitodo('#ecece8'),.14),()=>f.paño(20,24.6,3.6,5,'#e9eae7',.14),()=>{for(let u=1;u<f.W;u+=5)f.caja(u,.3,.7,.7,-1,3,'#b9bbb8')},()=>f.paño(0,f.W,7.5,7.7,'#9a2630',.06),()=>{g.paño(g.W-10,g.W-2,-.8,3,'#111315',.12);g.paño(g.W-10.4,g.W-1.6,3,3.5,'#e2b52e',.3)});yield
 },
 *2999220033(k){
  const p=predios[2999220033],c=[-9338,13765],y=nivel(k,[-9332,13758]),H=21.5;yield* cuerpo(k,{p,h:H,y,muro:'#8f9396',techo:'#a9aeb2'})
  const f=cara(k,p[1],p[0],c,y),g=cara(k,p[0],p[3],c,y);g.paño(0,g.W,0,H,'#b8ab8c',.08);if(!k.n)return
  for(const [h,q] of [[15.6,'#1f3f94'],[14,'#c9282d'],[12.4,'#1d4a35']])f.paño(8,13.6,h,h+1.5,q,.14);yield
  cerca(k,()=>{f.logo(10.8,15.95,.5,L.logoFranja('#f1f2f4','Banco de Bogotá'),.18);f.logo(10.8,14.3,.92,L.logoSurtitodo('#f1f1ee'),.18);f.logo(10.8,12.4,1.4,logoDollarcity,.18)},()=>{for(const h of [10,14.4])for(const u of [1.4,5.4,9.4])g.vidrio(u,u+3,h,h+1.6,.14)},()=>{for(let h=2;h<H;h+=2.4)f.paño(0,f.W,h,h+.06,'#73777a',.05)});yield
 }
,
 // ---------- Mi Centro El Porvenir ----------
 // Galería gris de dos tonos con la entrada de vidrio, el muro morado del logo y dos cuerpos rojos.
 *2201220687(k){
  const p=predios[2201220687],c=[-11340,10885],y=nivel(k,[-11361,10863]),H=9.6,gr='#a3a5aa',os='#7b7d84',mo='#6a55b4',ro='#a2343a';yield* cuerpo(k,{p,h:H,y,muro:gr,techo:'#eceae4'})
  const f=cara(k,p[3],p[4],c,y),g=cara(k,p[1],p[2],c,y);f.paño(0,f.W,0,H+1,gr,.12);f.paño(8.4,20.4,-.6,7,mo,.35);f.logo(14.4,2.6,1,L.logoMiCentro,.4);f.vidrio(.6,8,-.2,7,.18,'#4c5960');f.paño(26,f.W,-1,8,ro,.7);g.paño(0,4,-1,7.8,ro,.6);yield
  for(const q of [[[-11332,10858],[-11325.5,10861],[-11335.5,10878],[-11343,10872]],[[-11362,10891],[-11353,10895.5],[-11364.5,10915.5],[-11373,10913]]])if(k.n)caja(k,q,y+H-.8,1.7,'#d9dbd9','#6f8087')
  // Costado de la alameda: paños de colores.
  const e=cara(k,p[8],p[9],c,y);e.paño(22,46,2,H-.6,mo,.1);if(!k.n)return
  g.paño(4,g.W,-1,3.4,os,.1);yield
  cerca(k,()=>{const j=cara(k,p[0],p[1],c,y);j.paño(0,j.W,-1,7.8,ro,.1)},()=>e.paño(74,80,2,H-.6,ro,.1),()=>f.paño(20.4,26,-1,3.4,os,.16),()=>f.paño(.6,8,3.1,4,'#8a8f92',.3),()=>{for(let i=0;i<=4;i++)f.paño(.6+i*1.83,.72+i*1.83,-.2,7,'#d5d8d8',.24);for(const h of [2.9,5.4])f.paño(.6,8,h,h+.1,'#d5d8d8',.24)},()=>{for(const u of [28,33])for(const h of [1.6,5])f.vidrio(u,u+3,h,h+(h>2?2:1.4),.76)},
   ()=>{for(let h=1.6;h<H;h+=1.6){g.paño(4,g.W,h,h+.05,'#8d8f95',.13);f.paño(20.4,26,h,h+.05,'#8d8f95',.18)}},()=>{for(let u=9.4;u<20;u+=2.1){const q=f.en(u,1.3);k.b.box('solid','#3f6234',q[0],y+.9-k.altura(...q),q[1],.6,2,.6,0)}});yield
 },
 // Supermercado Colsubsidio.
 *2999220040(k){
  const p=predios[2999220040],c=[-11305,10815],y=nivel(k,[-11326,10800]),H=8;yield* cuerpo(k,{p,h:H,y,muro:'#a9abae',techo:'#e6e5e0'})
  const f=cara(k,p[1],p[0],c,y);f.logo(14.6,4.2,.98,L.logoMercado,.2);if(!k.n)return
  vidriera(k,f,1.4,22,-.2,3.6,2.4,1);const g=cara(k,p[4],p[3],c,y);for(const u of [6,17,28])g.paño(u,u+8,5.4,6.6,'#5b666b',.1);yield
  cerca(k,()=>{for(const u of [1.4,8.2,15,21.8])f.caja(u,.25,.6,.5,-.6,4,'#c3c5c6')},()=>g.paño(0,g.W,-1,2.2,'#7b7d84',.08));yield
 },
 // Cines: caja amarilla.
 *2999220041(k){
  const p=predios[2999220041],c=[-11317,10837],y=nivel(k,[-11337,10825]),H=15,am='#dba23c';yield* cuerpo(k,{p,h:H,y,muro:am,techo:'#eceae4'})
  const f=cara(k,p[0],p[1],c,y),g=cara(k,p[3],p[0],c,y);f.logo(16.6,11,1.62,L.logoCinemark,.14);if(!k.n)return
  g.logo(12,10.4,1.05,L.logoMiCentro,.14);g.logo(33,11.2,1.4,L.logoCinemark,.14);yield
  if(k.n===2)yield* franjas(k,[[-11328,10815],[-11294,10839],[-11307,10859],[-11340,10836]],y+H-.76,9,.3,'#c9c6bc');cerca(k,()=>{for(let u=6.6;u<f.W;u+=6.6)f.paño(u,u+.06,0,H,'#b98530',.05);f.vidrio(1.2,4.6,-.2,3,.12);f.paño(1,4.8,3,3.3,'#c3c5c6',.3)});yield
 },
 // Cuerpo del sur: celeste, gris y la caja naranja volada sobre la entrada.
 *2999220042(k){
  const p=predios[2999220042],c=[-11385,10925],y=nivel(k,[-11394,10944]),H=9.4,na='#dd9a2f';yield* cuerpo(k,{p,h:H,y,muro:'#aeb0b1',techo:'#eceae4'})
  const f=cara(k,p[0],p[7],c,y),g=cara(k,p[0],p[1],c,y);f.paño(0,18.4,2.6,7.4,'#7ea6d8',.12);f.caja(34.4,.9,15.4,1.8,3,11,na,na);f.logo(38,5.2,.82,L.logoMiCentro,1.84);g.paño(0,g.W,-1,7,'#7ea6d8',.1);if(!k.n)return
  f.vidrio(28.4,34.4,4.6,9.6,1.84,'#4c5960');f.vidrio(28,41.4,-.2,3,.14,'#262d31');f.vidrio(2,17,-.2,2.6,.14,'#3a474d');yield
  cerca(k,()=>{for(let h=8;h<9.6;h+=.28)f.paño(28.4,34.4,h,h+.12,'#5f5a50',1.88);for(let i=0;i<=3;i++)f.paño(28.4+i*2,28.5+i*2,4.6,8,'#d5d8d8',1.88);for(let u=28;u<41.5;u+=2.2)f.paño(u,u+.1,-.2,3,'#d5d8d8',.18)},()=>{f.vidrio(12.6,16.6,4.4,6.4,.16);for(let u=2;u<=17;u+=3)f.paño(u,u+.1,-.2,2.6,'#d5d8d8',.18);for(const h of [2.4,4.8,7.2])f.paño(18.4,26.6,h,h+.05,'#939596',.05);f.paño(0,18.4,7.4,7.7,'#e9eae8',.2)});yield
 }
}
// Juegos del parque junto a Gran Plaza Bosa: piso de caucho y pasamanos azules.
const juegos=[-9402,13874]
function* parqueBosa(k,s){
 const [x,z]=juegos,p=Array.from({length:12},(_,i)=>[x+9*Math.cos(i*Math.PI/6),z+5.5*Math.sin(i*Math.PI/6)]);yield* explanada(s,p,.22,'#4a4d52','paving')
 const az='#2a4fae',g=k.altura(x,z);for(let i=0;i<5;i++)for(const d of [-1.2,1.2]){const q=[x-5+i*2.5,z+d];k.rod(q,q,g-.2,g+2.5,.06,az)}
 for(const d of [-1.2,1.2])k.rod([x-5,z+d],[x+5,z+d],g+2.45,g+2.45,.05,az);for(let i=0;i<11;i++)k.rod([x-5+i,z-1.2],[x-5+i,z+1.2],g+2.45,g+2.45,.035,'#e0b030');yield
}
// Caja azul de los cines de Milenio, sobre pilotes: los carros parquean debajo.
function* cinesMilenio(k){
 const q=cajaMilenio,c=[-9131,10428],g=k.altura(...MP(46,30)),y=g+3.4,H=11.2,az='#26439a',oc='#d2a560';caja(k,q,y,H,az,'#d9cdbd')
 if(k.n)k.piso(horario(q),'#5b5d60',()=>y,'solid',true)
 const f=cara(k,q[2],q[1],c,y),l=cara(k,q[3],q[2],c,y),tri=(f,a,b,d)=>{const P=(u,h)=>k.punto(f.en(u,.1),f.y+h),t=[P(...a),P(...b),P(...d)];k.b.face('solid',t,oc);k.b.face('solid',[...t].reverse(),oc)}
 tri(f,[26,0],[37,0],[37,4.6]);f.paño(37,f.W,0,4.6,oc);tri(l,[0,0],[l.W-3,0],[0,8.4]);f.logo(27,7.6,1.85,L.logoRoyal('#dfe2e8'),.14);yield
 if(!k.n)return
 for(const o of pilotes)k.rod(o,o,k.altura(...o)-.2,y+.1,.3,'#d9dbd9')
 f.caja(39,.3,13,.6,2.6,5.4,'#2a2c30');f.paño(32.8,45.2,2.9,5.1,'#a8562a',.64);cerca(k,()=>{for(let u=8;u<f.W;u+=8)f.paño(u,u+.07,4.6,H,'#1d3580',.05);for(const h of [3.9,7.6])f.paño(0,f.W,h,h+.07,'#1d3580',.05)});yield
}
// Aleta inclinada de las entradas: base y remate en metros de fachada.
function aleta(k,f,abajo,arriba,h0,h1,col,z=.7){
 const P=(u,h,s=z)=>k.punto(f.en(u,s),f.y+h),dos=q=>{k.b.face('solid',q,col);k.b.face('solid',[...q].reverse(),col)}
 dos([P(abajo[0],h0),P(abajo[1],h0),P(arriba[1],h1),P(arriba[0],h1)])
 if(k.n===2)for(const i of [0,1])dos([P(abajo[i],h0),P(arriba[i],h1),P(arriba[i],h1,0),P(abajo[i],h0,0)])
}
// Muros de la Carrera 11 de Altavista.
function* oriente(k,tramos,c,y,H){
 if(!k.n)return
 for(const [a,b] of tramos){const f=cara(k,a,b,c,y);f.paño(.3,f.W-.3,5.4,H-.8,'#6b7a82',.08);alero(k,f,H-.8,H+.3,1.3);cerca(k,()=>{for(let u=3;u<f.W-1;u+=3.4)f.paño(u,u+.25,5.4,H-.8,'#d8cfae',.12)});yield}
}
// Lo suelto que se rodea: [x, z, ancho, largo, giro].
const obstaculos=[[852.6,17618,.7,.7,0],[860,17632.6,.7,.7,0],[862.4,17609.5,.5,9,-.51],[800.6,17524.6,.5,.5,0],[822,17546,.5,.5,0],...pilotes.map(q=>[...q,.6,.6,.59])]
export function murosInstitucionales(id,rect){for(const o of obstaculos)if(celdaDe(o)===id)rect(...o)
 for(const [a,q] of setos)if(celdaDe(a)===id)rect((a[0]+q[0])/2,(a[1]+q[1])/2,hypot(q[0]-a[0],q[1]-a[1]),.9,atan2(q[1]-a[1],q[0]-a[0]))}
export function* dibujar(b,t,n,_d,altura,T,mats){
 if(!celdasRestantes.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n)
 for(const [id,celda] of S.deId)if(celda===t.id){yield* dibujos[id](k);yield}
 if(celdaDe(medio(cajaMilenio))===t.id)yield* cinesMilenio(k)
 if(n===2&&celdaDe(juegos)===t.id)yield* parqueBosa(k,s)
 for(const [p,c,m] of plazoletas)if(celdaDe(medio(p))===t.id){if(n===2)yield* explanada(s,p,.2,c,m);else if(n)losa(k,p,c,m)}
 if(n===2)for(const [a,q] of setos)if(celdaDe(a)===t.id){const e=borde(a,q),m=max(1,round(e.largo/5));for(let i=0;i<m;i++){const [x,z]=desde(e,(i+.5)*e.largo/m);b.box('solid',i%2?'#4c6a35':'#557439',x,.55,z,e.largo/m,1.1,.9,atan2(e.uz,e.ux))}yield}
 for(const l of lotes){
  if(n<2)for(const p of l.pisos)if(celdaDe(medio(p))===t.id)losa(k,p,l.tono,'road')
  yield* dibujarLote(k,s,n===2?l:{...l,pisos:[],postes:[]},t.id,mats);yield
 }
}
