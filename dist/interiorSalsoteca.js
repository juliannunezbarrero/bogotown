// La Clave: salsoteca de 12 × 10,4 m en la Zona Rosa. Sin ventanas.
// Ejes locales en metros: u hacia el oriente (la puerta), v hacia el sur (las
// mesas), y desde el piso terminado.
// Planta: barra contra el muro norte, cabina del DJ al occidente bajo el aviso
// de neón, pista de losas de luz en el centro, y sofás con mesas contra el sur.
// Lo que se mueve (losas, bola, haces y gente) está en pistaSalsoteca.js.
import {ACABADO as A} from './casaObra.js'
const {PI}=Math
const ANCHO=12,FONDO=10.4,ALTO=3.6
export const PISTA={u0:3.6,v0:3.1,u1:8.4,v1:7.9,losas:8}
const C={muro:0x3a1f3f,ladrillo:0x5a2c2a,techo:0x14101a,piso:0x3a2a26,zocalo:0x120d14,madera:0x6b3a20,oscura:0x2b1912,laton:0xc79a4a,cromo:0xc9ccd0,
 negro:0x151417,sofa:0x7d1530,neon:0xff3d7a,ambar:0xffb44d,cian:0x46d8ff,espejo:0x6e7480}
const LAMPARAS=[
 {p:[4,2.7,1.4],c:[1,.66,.32],i:1.5,abajo:true},{p:[6,2.7,1.4],c:[1,.66,.32],i:1.5,abajo:true},{p:[8,2.7,1.4],c:[1,.66,.32],i:1.5,abajo:true}, // barra
 {p:[.7,2.6,5.3],c:[1,.22,.5],i:1.5}, // resplandor del neón
 {p:[2.6,2,9],c:[1,.55,.25],i:.75},{p:[6,2,9],c:[1,.55,.25],i:.75},{p:[9.4,2,9],c:[1,.55,.25],i:.75}, // mesas
 {p:[6,.7,5.5],c:[.62,.3,1],i:1.5}, // lo que sube de las losas
 {p:[11,2.9,5],c:[1,.62,.36],i:1,abajo:true},{p:[10.8,2.7,1.6],c:[.3,.6,1],i:.7}
]
const OCLUSORES=[[2.8,0,1.15,9.2,1.08,1.7],[.95,0,4.2,1.6,1.05,6.4],[.05,0,2.7,.75,1.9,3.4],[.05,0,7.2,.75,1.9,7.9],[1.2,0,9.7,10.8,.95,10.35]]
const MESAS=[2.6,6,9.4],BUTACAS=[3.3,4.3,7.3,8.3]

export const salsoteca={
 nombre:'La Clave',piso:'Zona Rosa',
 ancho:ANCHO,fondo:FONDO,alto:ALTO,
 // No hay ventana: la que pide la obra queda en un rincón y no alumbra.
 ventana:{u:ANCHO,v0:0,v1:.01,y0:3.58,y1:3.59,lado:1},
 sitio:{x:306,z:786,sobre:40},
 lamparas:LAMPARAS,ambiente:[.075,.05,.09],oclusores:OCLUSORES,
 // Lo que no se atraviesa: [u0,v0,u1,v1,alto,desde?]
 solidos:[
  [2.8,0,9.2,1.7,1.1],[0,4.2,1.6,6.4,1.1],[0,2.7,.8,3.4,1.9],[0,7.2,.8,7.9,1.9],[1.2,9.5,10.8,FONDO,1],
  ...MESAS.map(u=>[u-.55,8.6,u+.55,9.2,.75]),...BUTACAS.map(u=>[u-.2,1.85,u+.2,2.25,.8]),[.95,3.5,1.55,4.1,.8],[10.3,1.9,10.9,2.5,1.1]
 ],
 entrada:{u:10.4,v:5,a:-PI/2},
 vendedor:{u:6,v:.75,a:0},
 usos:[
  {id:'bailar',u:6,v:5.35,r:1.5,etiqueta:'Bailar'},
  {id:'barra',u:5.8,v:2.2,r:.95,etiqueta:'Pedir en la barra'},
  {id:'dj',u:2.2,v:5.3,r:.9,etiqueta:'Pedirle una canción al DJ'},
  {id:'puerta',u:11.5,v:5,r:.8,etiqueta:'Salir a la calle'}
 ],
 // Bailando: de perfil a la cámara, con el neón al fondo.
 retrato:{u:6,v:4.92,a:PI,camara:[7.95,1.48,5.95],mira:[5.7,1.1,5.05]},
 dibujar,construir
}

// --- Láminas del atlas -----------------------------------------------------------
function dibujar(g){
 const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const texto=(t,x,y,fuente,color)=>{g.font=fuente;g.fillStyle=color;g.fillText(t,x,y)}
 const neon=(t,x,y,fuente,color,ancho)=>{
  g.font=fuente;g.lineJoin='round';g.save();g.shadowColor=color;g.shadowBlur=34;g.strokeStyle=color;g.lineWidth=ancho
  g.strokeText(t,x,y);g.strokeText(t,x,y);g.restore();g.strokeStyle='#fff3f6';g.lineWidth=ancho*.38;g.strokeText(t,x,y)
 }
 g.textAlign='center'
 // 1. Neón de la cabina (0,0,1024,300)
 R(0,0,1024,300,'#120a10');neon('La Clave',470,190,'italic bold 190px Georgia','#ff3d7a',11);neon('SALSA · CUMBIA · BOGOTÁ',470,268,'bold 40px Arial','#46d8ff',4)
 // Dos claves de madera cruzadas
 for(const s of [-1,1]){g.save();g.translate(925,140);g.rotate(s*.6);g.lineWidth=9;g.shadowColor='#ffb44d';g.shadowBlur=26;g.strokeStyle='#ffb44d';g.strokeRect(-15,-90,30,180);g.restore()}
 // 2. Afiches (0,310) (250,310) (500,310), de 240 × 340
 R(0,310,240,340,'#e8b23a');g.fillStyle='#b3262e';g.beginPath();g.arc(120,450,84,0,7);g.fill()
 R(92,400,56,130,'#4a2412');R(84,392,72,16,'#e9dcc0');R(84,452,72,8,'#c79a4a') // conga
 texto('NOCHE DE',120,570,'bold 34px Arial','#2a1208');texto('CONGAS',120,612,'bold 46px Arial','#2a1208');texto('viernes',120,640,'22px Arial','#2a1208')
 R(250,310,240,340,'#163a52');for(let i=0;i<9;i++)R(262+i*25,330,12,170,i%2?'#46d8ff':'#ffb44d')
 g.fillStyle='#f3ead7';g.beginPath();g.arc(370,440,60,0,7);g.fill();g.fillStyle='#163a52';g.beginPath();g.arc(370,440,18,0,7);g.fill()
 texto('SOLO VINILO',370,560,'bold 32px Arial','#f3ead7');texto('de los que se rayan',370,600,'20px Arial','#f3ead7')
 R(500,310,240,340,'#f3ead7');texto('Se',620,390,'italic bold 60px Georgia','#b3262e');texto('enseña',620,460,'italic bold 60px Georgia','#b3262e');texto('a bailar',620,530,'italic bold 60px Georgia','#163a52')
 texto('Pregunte sin pena',620,600,'22px Arial','#2a1208')
 // 3. Carta de la barra (750,310,270,340)
 R(750,310,270,340,'#17211b');g.strokeStyle='#c79a4a';g.lineWidth=6;g.strokeRect(756,316,258,328);texto('LA BARRA',885,362,'bold 34px Arial','#ffd76a')
 g.textAlign='left';['Agua','Lulada','Aguapanela con queso','Picada para la mesa'].forEach((t,i)=>texto(t,774,424+i*54,'italic 23px Georgia','#f3ead7'));g.textAlign='center'
 // 4. Frente de la cabina (0,660,512,200): barras de ecualizador
 R(0,660,512,200,'#0d0b12');for(let i=0;i<24;i++){const h=30+130*Math.abs(Math.sin(i*1.7)*Math.cos(i*.6));for(let y=0;y<h;y+=14)R(8+i*21,846-y,16,10,y>100?'#ff3d7a':y>60?'#ffb44d':'#46d8ff')}
 // 5. Vinilo (520,660,200,200) y tapa de la consola (730,660,290,200)
 R(520,660,200,200,'#26242b');g.fillStyle='#08080a';g.beginPath();g.arc(620,760,94,0,7);g.fill();g.strokeStyle='#2c2c33';g.lineWidth=2;for(let r=36;r<92;r+=7){g.beginPath();g.arc(620,760,r,0,7);g.stroke()}
 g.fillStyle='#ff3d7a';g.beginPath();g.arc(620,760,30,0,7);g.fill();texto('LA CLAVE',620,765,'bold 11px Arial','#fff')
 R(730,660,290,200,'#1b1a20');for(let i=0;i<6;i++)for(let j=0;j<3;j++){g.fillStyle=['#46d8ff','#ffb44d','#ff3d7a'][j];g.beginPath();g.arc(760+i*46,690+j*38,9,0,7);g.fill()};for(let i=0;i<6;i++){R(757+i*46,790,6,56,'#4a4a52');R(749+i*46,800+(i*17)%34,22,12,'#d8d8dc')}
 // 6. Salida (0,870,300,120) y parlante (520,870,150,150)
 R(0,870,300,120,'#0c5a34');texto('SALIDA',150,952,'bold 66px Arial','#eafff2')
 R(520,870,150,150,'#101013');g.fillStyle='#26262b';g.beginPath();g.arc(595,945,68,0,7);g.fill();g.fillStyle='#0a0a0c';g.beginPath();g.arc(595,945,56,0,7);g.fill();g.fillStyle='#303037';g.beginPath();g.arc(595,945,20,0,7);g.fill()
}

// --- Construcción ----------------------------------------------------------------
function* construir(o,R){
 const X=ANCHO,Z=FONDO,Y=ALTO,P=PISTA
 const c=(...a)=>o.caja(...a),r=(...a)=>o.rect(...a)
 const pintura={acabado:A.pintura},madera={acabado:A.madera},cuero={acabado:A.cuero},metal={acabado:A.metal},formica={acabado:A.laminado},luminoso={acabado:A.luminoso},ladrillo={acabado:A.ladrillo}
 const luz=n=>({luz:[n,n,n,0]})
 // Piso alrededor de la pista, que es de losas de luz; techo negro y muros.
 for(const [a,b,e,f] of [[0,0,X,P.v0],[0,P.v1,X,Z],[0,P.v0,P.u0,P.v1],[P.u1,P.v0,X,P.v1]])r('muro','y',0,a,b,e,f,1,C.piso,madera)
 r('muro','y',-.02,P.u0,P.v0,P.u1,P.v1,1,C.negro,formica)
 r('muro','y',Y,0,0,X,Z,-1,C.techo,pintura)
 r('muro','u',0,0,0,Z,Y,1,C.ladrillo,ladrillo);r('muro','v',0,0,0,X,Y,1,C.muro,pintura);yield
 r('muro','v',Z,0,0,X,Y,-1,C.ladrillo,ladrillo);r('muro','u',X,0,0,Z,Y,-1,C.muro,pintura);yield
 for(const [a,b,e,f] of [[0,0,X,.02],[0,Z-.02,X,Z],[0,0,.02,Z],[X-.02,0,X,4.3],[X-.02,5.7,X,Z]])c(a,0,b,e,.14,f,C.zocalo,formica)
 // Borde de latón de la pista y tubos de neón en lo alto de los muros
 for(const [a,b,e,f] of [[P.u0-.05,P.v0-.05,P.u1+.05,P.v0],[P.u0-.05,P.v1,P.u1+.05,P.v1+.05],[P.u0-.05,P.v0,P.u0,P.v1],[P.u1,P.v0,P.u1+.05,P.v1]])r('muro','y',.004,a,b,e,f,1,C.laton,metal)
 o.barra([.3,3.2,.05],[X-.3,3.2,.05],.022,C.cian,luminoso);o.barra([.3,3.2,Z-.05],[X-.3,3.2,Z-.05],.022,C.neon,luminoso);o.barra([X-.05,3.2,.3],[X-.05,3.2,Z-.3],.022,C.ambar,luminoso)
 // Estructura del techo de donde cuelgan la bola y los reflectores
 for(const v of [P.v0+.4,P.v1-.4])for(const y of [3.2,3.42])o.barra([2.6,y,v],[9.4,y,v],.02,C.cromo,metal)
 for(let i=0;i<14;i++)for(const v of [P.v0+.4,P.v1-.4])o.barra([2.6+i*.5,i%2?3.2:3.42,v],[3.1+i*.5>9.4?9.4:3.1+i*.5,i%2?3.42:3.2,v],.01,C.cromo,metal,4)
 yield
 // --- Barra ---
 c(2.8,0,1.2,9.2,1.02,1.62,C.madera,madera,'at');c(2.75,1.02,1.1,9.25,1.08,1.72,C.oscura,madera,'')
 for(let u=2.95;u<9;u+=.62)c(u,.16,1.62,u+.5,.92,1.64,C.oscura,madera,'an')
 r('muro','v',1.645,2.8,.03,9.2,.08,1,C.ambar,luminoso);o.barra([2.8,.22,1.8],[9.2,.22,1.8],.022,C.laton,metal,8)
 for(const u of BUTACAS){o.cilindro(u,2.05,.17,0,.03,C.cromo,metal,14);o.cilindro(u,2.05,.025,.03,.7,C.cromo,metal,8,.025,false);o.cilindro(u,2.05,.18,.7,.78,C.sofa,cuero,14)}
 yield
 // Estantería con espejo, repisas iluminadas y botellas sin marca
 r('muro','v',.02,2.8,.95,9.2,2.75,1,C.espejo,metal);c(2.8,0,0,9.2,.92,.38,C.oscura,madera,'an');c(2.72,.92,0,9.28,.96,.4,C.madera,madera,'n')
 for(const y of [1.42,1.9,2.38]){c(2.8,y,.02,9.2,y+.03,.3,C.oscura,madera,'n');r('muro','v',.302,2.8,y,9.2,y+.025,1,C.ambar,luminoso)}
 for(const u of [2.76,5.98,9.2])c(u,.96,.02,u+.04,2.78,.32,C.madera,madera,'n')
 const vidrios=[0x3e7a3c,0xb5651d,0xd9e6ea,0x7a1f2b,0x2d5fa0,0xe0b04a,0x5a3416]
 for(let f=0;f<4;f++){for(let i=0;i<20;i++){
  if((i*7+f*3)%9===0)continue
  const u=2.98+i*.31,y=[.96,1.45,1.93,2.41][f],h=.2+.02*((i*5+f)%4),color=vidrios[(i*3+f*2)%7],q=.034+.004*(i%3)
  o.cilindro(u,.17,q,y,y+h,color,{...formica,brillo:1.3},7);o.cilindro(u,.17,.014,y+h,y+h+.09,color,formica,5)
 }yield}
 for(let i=0;i<7;i++)o.cilindro(3.5+i*.16+(i>3?3.6:0),1.3,.032,1.08,1.2,0xd6e2e6,formica,8,.038) // vasos
 c(8.4,1.08,1.2,8.9,1.36,1.55,C.negro,formica);for(const u of [4,6,8]){o.barra([u,Y,1.4],[u,2.85,1.4],.008,C.negro,metal,4);o.cilindro(u,1.4,.15,2.66,2.86,C.laton,metal,14,.05);o.cilindro(u,1.4,.06,2.62,2.7,0xffd9a0,luminoso,8)}
 o.lamina('v',.015,1.1,1.1,2.1,2.36,1,R.recorte(750,310,270,340),luz(.75))
 yield
 // --- Cabina del DJ ---
 c(.95,0,4.2,1.55,.98,6.4,C.negro,formica,'at');c(.9,.98,4.15,1.62,1.04,6.45,C.oscura,madera,'')
 o.lamina('u',1.555,4.25,.06,6.35,.94,1,R.recorte(0,660,512,200),luz(1.25))
 for(const v of [4.72,5.88]){c(1.02,1.04,v-.24,1.5,1.12,v+.24,0x26242b,formica);o.rect('rotulo','y',1.124,1.05,v-.21,1.47,v+.21,1,0xffffff,{uv:uv(R.recorte(520,660,200,200)),...luz(.7)});o.barra([1.08,1.16,v+.2],[1.24,1.14,v+.05],.007,C.cromo,metal,4)}
 c(1.05,1.04,5.02,1.48,1.11,5.58,C.negro,formica);o.rect('rotulo','y',1.114,1.05,5.02,1.48,5.58,1,0xffffff,{uv:uv(R.recorte(730,660,290,200)),...luz(.9)})
 o.lamina('u',.03,3.4,1.95,7.2,3.06,1,R.recorte(0,0,1024,300),luz(1.9))
 yield
 // Parlantes a lado y lado, y un par de congas junto a la cabina
 for(const v of [2.72,7.22]){c(.06,0,v,.72,1.88,v+.66,C.negro,formica);for(const y of [.1,.72,1.3])o.lamina('u',.725,v+.05,y,v+.61,y+.54,1,R.recorte(520,870,150,150),luz(.45))}
 for(const [u,v,k] of [[1.12,3.68,0x8f3b1c],[1.42,3.95,0xa8672a]]){o.cilindro(u,v,.11,0,.36,k,madera,14,.16,false);o.cilindro(u,v,.16,.36,.74,k,madera,14,.135);o.cilindro(u,v,.14,.72,.755,C.cromo,metal,14,.14,false);o.cilindro(u,v,.13,.75,.765,0xeadfc6,cuero,14)}
 yield
 // --- Sofás y mesas contra el sur ---
 c(1.2,.0,9.55,10.8,.3,Z-.02,C.negro,formica,'as');c(1.2,.3,9.5,10.8,.46,Z-.02,C.sofa,cuero,'as');c(1.2,.46,Z-.24,10.8,1,Z-.02,C.sofa,cuero,'as')
 for(let u=1.6;u<10.8;u+=.4)c(u-.006,.47,Z-.246,u+.006,.98,Z-.236,C.negro,cuero,'as') // costuras
 for(const u of MESAS){
  o.cilindro(u,8.9,.22,0,.03,C.negro,metal,14);o.cilindro(u,8.9,.035,.03,.7,C.negro,metal,8,.035,false);c(u-.5,.7,8.62,u+.5,.74,9.18,C.oscura,madera,'')
  o.cilindro(u+.05,8.9,.045,.74,.83,0xff9a4a,luminoso,10,.055) // vela
  for(const [d,e] of [[-.32,8.75],[-.2,9.02],[.3,8.8]])o.cilindro(u+d,e,.03,.74,.85,0xe8c27a,formica,8,.036)
 }
 for(let i=0;i<3;i++)o.lamina('v',Z-.012,1.9+i*3.4,1.3,2.9+i*3.4,2.72,-1,R.recorte(i*250,310,240,340),luz(.62))
 yield
 // --- Puerta de dos hojas con ojo de buey, cortina y salida ---
 c(X-.05,0,4.3,X,2.35,4.4,C.laton,metal,'ae');c(X-.05,0,5.6,X,2.35,5.7,C.laton,metal,'ae');c(X-.05,2.25,4.4,X,2.35,5.6,C.laton,metal,'e')
 for(const [a,b] of [[4.4,4.995],[5.005,5.6]]){c(X-.035,.02,a,X,2.25,b,0x5a1022,cuero,'ae');const m=(a+b)/2;c(X-.05,1.5,m-.14,X-.03,1.78,m+.14,C.laton,metal,'e');r('muro','u',X-.052,m-.11,1.53,m+.11,1.75,-1,C.ambar,luminoso)}
 for(const v of [4.93,5.07])o.barra([X-.09,.95,v],[X-.09,1.3,v],.014,C.laton,metal)
 o.lamina('u',X-.012,4.6,2.5,5.4,2.82,-1,R.recorte(0,870,300,120),luz(1.1))
 // Perchero de sacos y mesa alta al norte de la puerta
 o.cilindro(10.6,2.2,.24,0,.03,C.negro,metal,14);o.cilindro(10.6,2.2,.03,.03,1.02,C.negro,metal,8,.03,false);o.cilindro(10.6,2.2,.33,1.02,1.06,C.oscura,madera,18);o.cilindro(10.6,2.2,.04,1.06,1.14,0xff9a4a,luminoso,10,.05)
 yield
}
const uv=([x0,y0,x1,y1])=>[x0,y0,x1,y0,x1,y1,x0,y1]
