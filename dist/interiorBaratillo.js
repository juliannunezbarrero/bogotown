// El Baratillo: almacén de ropa de 8,4 × 6,4 m en un pasaje comercial de Unilago.
// Ejes locales en metros: u hacia el oriente (la vitrina y la puerta), v hacia el
// sur (los probadores), y desde el piso terminado.
// Planta: vitrina con maniquíes al oriente, ropa de calle contra el muro norte,
// dotaciones contra el sur, mesa de saldos en el centro, y al fondo la caja y
// dos probadores con su espejo. Por el vidrio se ve el pasaje, que tiene claraboya.
import {ACABADO as A} from './casaObra.js'
const {PI,cos,sin}=Math
const ANCHO=8.4,FONDO=6.4,ALTO=2.9
const VENTANA={u:8.4,v0:.3,v1:6.1,y0:.35,y1:2.4,lado:1}
const PUERTA=[2.6,3.8] // vano de la puerta sobre v
const C={pared:0xece6d8,techo:0xf2f0ea,rosa:0xc2447c,zocalo:0x3b3436,baldosa:0xdcd6c8,madera:0xa9794a,oscura:0x5b3b22,
 aluminio:0xb4b9bc,cromo:0xd5d8da,blanco:0xf2efe8,negro:0x1d1e20,maniqui:0xe6d3bf,cortina:0x7d2f52,carton:0xb58d5c}
// Tubos del techo: p en metros locales, c color, i intensidad.
const LAMPARAS=[
 {p:[1.9,2.8,1.7],c:[1,.93,.82],i:1.7,abajo:true},
 {p:[2.6,2.8,4.7],c:[1,.93,.82],i:1.7,abajo:true},
 {p:[5.3,2.8,1.7],c:[1,.94,.84],i:2,abajo:true},
 {p:[5.3,2.8,4.7],c:[1,.94,.84],i:2,abajo:true},
 {p:[7.7,2.7,1.4],c:[1,.86,.66],i:.8,abajo:true}, // vitrina norte
 {p:[7.7,2.7,5],c:[1,.86,.66],i:.8,abajo:true}    // vitrina sur
]
// Cajas que tapan la luz: [u0,y0,v0,u1,y1,v1]
const OCLUSORES=[
 [1.6,0,.6,2.2,1.02,3],[4.6,.7,2.75,6,.8,3.65],[3.3,.75,.15,6.8,1.6,.6],[4.3,.75,5.8,6.8,1.6,6.25],
 [2.2,0,4.6,2.26,2.1,6.4],[1.07,0,4.6,1.13,2.1,6.4],[0,.1,4.58,2.2,2,4.62]
]

export const baratillo={
 nombre:'El Baratillo',piso:'Unilago',
 ancho:ANCHO,fondo:FONDO,alto:ALTO,ventana:VENTANA,
 // Esquina noroccidental en el mundo y altura del piso sobre el terreno: sobre
 // la manzana de Unilago, cuyas azoteas no pasan de 26 m.
 sitio:{x:58,z:1500,sobre:34},
 lamparas:LAMPARAS,ambiente:[.17,.158,.14],oclusores:OCLUSORES,
 // Lo que no se atraviesa: [u0,v0,u1,v1,alto,desde?]
 solidos:[
  [1.6,.6,2.2,3,1.05],[0,0,1.6,.6,1.05],[0,.6,.35,3,2.3],[1.6,0,2.2,.6,1.05],
  [0,4.58,2.26,FONDO,2.15],[3.2,0,6.9,.66,1.75],[4.2,5.74,6.9,FONDO,1.75],[4.6,2.75,6,3.65,.95],
  [7.35,0,ANCHO,2.4,2.2],[7.35,4,ANCHO,FONDO,2.2],[2.75,6.3,3.75,FONDO,2]
 ],
 entrada:{u:6.95,v:3.2,a:-PI/2},
 vendedor:{u:1,v:1.8,a:PI/2},
 // E se ofrece al estar a menos de r del punto. grupo: qué parte del catálogo abre.
 usos:[
  {id:'caja',u:2.75,v:1.8,r:.9,etiqueta:'Ver el catálogo'},
  {id:'espejo',u:3,v:3.75,r:1,etiqueta:'Probarse ropa en el espejo'},
  {id:'calle',grupo:'Ropa de calle',u:5,v:1.2,r:1.15,etiqueta:'Mirar la ropa de calle'},
  {id:'dotaciones',grupo:'Dotaciones',u:5.4,v:5.2,r:1.15,etiqueta:'Mirar las dotaciones'},
  {id:'puerta',u:7.9,v:3.2,r:.8,etiqueta:'Salir a la calle'}
 ],
 // Frente al espejo del muro sur: la cámara queda donde está el espejo.
 retrato:{u:3,v:3.6,a:PI,camara:[3.63,1.42,6.05],mira:[3.26,1.02,3.6]},
 dibujar,construir
}

// --- Láminas del atlas -----------------------------------------------------------
function dibujar(g){
 const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const texto=(t,x,y,fuente,color)=>{g.font=fuente;g.fillStyle=color;g.fillText(t,x,y)}
 g.textAlign='center'
 // 1. Aviso de la caja (0,0,1024,200)
 R(0,0,1024,200,'#c2447c');R(12,12,1000,176,'#a83367')
 texto('El Baratillo',512,122,'italic bold 112px Georgia','#fff4dc');texto('ROPA DE CALLE Y DOTACIONES',512,168,'bold 28px Arial','#ffd76a')
 // 2. Rótulos de sección (0,210) · (512,210) · (0,310), de 500 × 90
 for(const [t,x,y] of [['ROPA DE CALLE',0,210],['DOTACIONES',512,210],['PROBADORES',0,310]]){R(x,y,500,90,'#fbf6ea');R(x,y+80,500,10,'#c2447c');texto(t,x+250,y+60,'bold 46px Arial','#3b2230')}
 // 3. Caja (512,310,240,90)
 R(512,310,240,90,'#ffd447');texto('CAJA',632,374,'bold 60px Arial','#30202a')
 // 4. Carteles pintados a mano (0,410,300,400) y (310,410,300,400)
 R(0,410,300,400,'#ffe24a');texto('AL PRECIO',150,520,'bold 48px Arial','#c0262d');texto('QUE ES',150,590,'bold 66px Arial','#c0262d')
 texto('Pregunte por',150,680,'26px Arial','#222');texto('su talla',150,716,'26px Arial','#222')
 R(310,410,300,400,'#f7f3ea');R(326,426,268,190,'#5f83a8');R(410,460,100,140,'#29435f');R(372,466,40,96,'#29435f');R(508,466,40,96,'#29435f');R(452,460,16,140,'#d9b24a')
 texto('DOTACIÓN',460,680,'bold 40px Arial','#26384a');texto('para su empresa',460,722,'26px Arial','#26384a')
 // 5. Afiches de reglas (620,410,400,190)
 R(620,410,400,190,'#fff');R(620,410,400,44,'#c2447c');texto('SEÑOR CLIENTE',820,442,'bold 28px Arial','#fff')
 g.textAlign='left';['· Máximo tres prendas por probador','· Cambios con la factura','· Sonría: lo estamos viendo'].forEach((t,i)=>texto(t,636,492+i*36,'22px Arial','#333'));g.textAlign='center'
 // 6. Cortina metálica cerrada del local vecino (620,610,400,400)
 R(620,610,400,400,'#8c9196');for(let y=610;y<1010;y+=16){R(620,y,400,3,'#5e6367');R(620,y+3,400,3,'#a8adb1')}
 R(700,760,240,110,'#fff');texto('SE ARRIENDA',820,806,'bold 30px Arial','#c0262d');texto('Informes en administración',820,844,'17px Arial','#222')
 // 7. Aviso de otro local del pasaje (0,820,600,90) y su vitrina a oscuras (0,920,600,100)
 R(0,820,600,90,'#1f4f7a');texto('RELOJERÍA EL MINUTO',300,880,'bold 42px Arial','#fff')
 R(0,920,600,100,'#1a2228');for(let i=0;i<9;i++){g.fillStyle='#cfc9b4';g.beginPath();g.arc(50+i*62,966,20,0,7);g.fill();R(49+i*62,952,3,15,'#222');R(49+i*62,965,11,3,'#222')}
}

// --- Construcción ----------------------------------------------------------------
function* construir(o,R){
 const X=ANCHO,Z=FONDO,Y=ALTO,W=VENTANA,[P0,P1]=PUERTA
 const c=(...a)=>o.caja(...a),r=(...a)=>o.rect(...a)
 const pintura={acabado:A.pintura},madera={acabado:A.madera},tela={acabado:A.tela},metal={acabado:A.metal},formica={acabado:A.laminado},baldosa={acabado:A.baldosa},luminoso={acabado:A.luminoso}
 // Piso, cielo raso y muros. El norte y el sur llevan una franja rosada.
 r('muro','y',0,0,0,X,Z,1,C.baldosa,baldosa);r('muro','y',Y,0,0,X,Z,-1,C.techo,pintura)
 r('muro','u',0,0,0,Z,Y,1,C.pared,pintura)
 for(const [v,s] of [[0,1],[Z,-1]]){r('muro','v',v,0,0,X,2.2,s,C.pared,pintura);r('muro','v',v,0,2.2,X,2.5,s,C.rosa,pintura);r('muro','v',v,0,2.5,X,Y,s,C.pared,pintura)}
 c(0,0,3,.015,.1,4.58,C.zocalo,formica);c(2.26,0,0,3.2,.1,.015,C.zocalo,formica);c(2.26,0,Z-.015,2.75,.1,Z,C.zocalo,formica);c(3.75,0,Z-.015,4.2,.1,Z,C.zocalo,formica)
 yield
 // Tubos del techo
 for(const [u,v] of [[1.9,1.7],[2.6,4.7],[5.3,1.7],[5.3,4.7]]){c(u-.62,Y-.06,v-.09,u+.62,Y,v+.09,0xd9dad8,metal,'t');c(u-.58,Y-.075,v-.06,u+.58,Y-.06,v+.06,0xfff8ea,luminoso,'t')}
 for(const v of [1.4,5])o.cilindro(7.7,v,.08,Y-.12,Y,0xffe9c4,luminoso,10,.08,false)
 yield* fachada(o,R)
 yield* pasaje(o,R)
 // Ropa de calle, contra el muro norte: barra corrida, repisa de doblados y rótulo
 perchero(o,3.3,6.8,.36,[0x5a7ba3,0x26272b,0x9c2f2a,0x4d6076,0x7e8894,0x3a4a37,0xb48a4a,0x32466b,0xd7d0c0,0x5d3a52],0)
 yield
 // Dotaciones, contra el sur: vigilancia, domiciliarios y overoles
 perchero(o,4.3,6.8,Z-.36,[0x1f2b45,0x1f2b45,0x1f2b45,0xe2602a,0xe2602a,0x2f4f7d,0x2f4f7d,0x3b3d40,0x7d8a4a,0x7d8a4a],3)
 yield
 // Repisas altas con pantalones doblados, y botas al pie de las dotaciones
 for(const [u0,u1,v0,v1] of [[3.3,6.8,.02,.36],[4.3,6.8,Z-.36,Z-.02]]){
  c(u0,1.86,v0,u1,1.89,v1,C.madera,madera,'')
  for(let u=u0+.08,i=0;u<u1-.3;u+=.4,i++)doblados(o,u,1.89,v0+.03,3+i%3,[0x35507a,0x26272b,0x6f7d8c,0x8a6a44,0x4b5a3c],i)
 }
 for(let i=0;i<6;i++){const u=4.42+i*.4;for(const d of [0,.13]){c(u+d,0,Z-.5,u+d+.1,.09,Z-.22,i%2?0x1b1b1d:0x6b4527,formica,'a');c(u+d,.09,Z-.34,u+d+.1,.26,Z-.22,i%2?0x232326:0x7a5230,formica,'a')}}
 yield
 o.lamina('v',.012,4.3,2.18,5.8,2.45,1,R.recorte(0,210,500,90));o.lamina('v',Z-.012,4.8,2.18,6.3,2.45,-1,R.recorte(512,210,500,90))
 // Mesa de saldos con montones de camisetas y un cajón de medias
 c(4.6,.74,2.75,6,.78,3.65,C.madera,madera,'')
 for(const [u,v] of [[4.66,2.81],[5.88,2.81],[4.66,3.53],[5.88,3.53]])c(u,0,v,u+.06,.74,v+.06,C.oscura,madera)
 c(4.66,.2,2.81,5.94,.23,3.59,C.oscura,madera,'')
 for(let i=0;i<6;i++)doblados(o,4.68+(i%3)*.4,.78,2.8+(i>2)*.43,3+(i*2)%4,[0xc94f4f,0x4f8a6b,0xe3b64a,0x4a6fa5,0xf0ece2,0x7c4a7d],i)
 for(let i=0;i<3;i++)c(4.75+i*.4,.23,2.95,5.07+i*.4,.5,3.45,C.carton,formica,'a')
 yield
 // Caja: mostrador en ele, vidriera de accesorios, registradora y bolsas
 c(1.6,0,0,2.2,.98,3,C.blanco,formica,'at');c(1.56,.98,0,2.24,1.02,3.04,C.madera,madera,'');c(0,.98,0,1.56,1.02,.6,C.madera,madera,'');c(0,0,.56,1.6,.98,.6,C.blanco,formica,'at')
 c(2.2,.12,.15,2.21,.86,2.85,C.rosa,formica,'ao')
 o.lamina('u',2.216,1.45,.4,2.05,.63,1,R.recorte(512,310,240,90))
 c(1.7,1.02,2.2,2.08,1.12,2.62,0x3a3c40,formica,'a');c(1.86,1.12,2.24,1.9,1.4,2.58,0x26282b,formica,'a');r('muro','u',1.855,2.27,1.15,2.55,1.37,-1,0x9cc7d6,luminoso)
 for(let i=0;i<4;i++)o.cilindro(1.8+.12*(i%2),.5+.16*i,.05,1.02,1.1,[0x6b4527,0x1b1b1d,0x8f2f2a,0xc9a85a][i],{acabado:A.cuero},12,.05) // correas enrolladas
 c(1.7,1.02,1.2,2.05,1.04,1.6,0xf4d9e4,formica,'a')
 for(let i=0;i<5;i++)c(.06,1.02+.03*i,.12,.42,1.048+.03*i,.48,i%2?0xf4d9e4:0xe9b9cf,formica,'a')
 yield
 // Estantería y aviso detrás de la caja
 c(0,0,.6,.02,2.05,3,C.oscura,madera,'ao')
 for(const y of [.05,.55,1.05,1.55,2.02])c(.02,y,.6,.35,y+.03,3,C.madera,madera,'o')
 for(const v of [.6,1.78,2.97])c(.02,.05,v,.35,2.05,v+.03,C.madera,madera,'ao')
 for(let f=0;f<4;f++)for(let k=0;k<4;k++){
  const v=.7+k*.58,y=.08+f*.5
  if((f+k)%3===2)c(.06,y,v,.32,y+.3,v+.44,k%2?C.carton:0xd9c7a8,formica,'a')
  else for(let i=0;i<4+(f+k)%3;i++)c(.05,y+i*.055,v,.32,y+.05+i*.055,v+.42,[0x35507a,0xf0ece2,0x9c2f2a,0x3a4a37,0x26272b,0xe3b64a][(f*3+k+(i>>1))%6],tela,'ao')
 }
 o.lamina('u',.02,.55,2.13,3.05,2.62,1,R.recorte(0,0,1024,200))
 o.lamina('u',.012,3.35,1.2,4.25,1.63,1,R.recorte(620,410,400,190))
 yield
 // Probadores: tabiques, dintel con rótulo, cortinas a medio correr y banquitos
 for(const u of [1.07,2.2])c(u,0,4.6,u+.06,2.1,Z,C.pared,pintura)
 c(0,2.0,4.58,2.26,2.12,4.64,C.madera,madera,'');o.lamina('v',4.57,.4,2.13,1.8,2.38,-1,R.recorte(0,310,500,90))
 o.barra([0,1.95,4.66],[2.2,1.95,4.66],.014,C.cromo,metal)
 cortina(o,.04,1.03,4.66);cortina(o,1.16,1.72,4.66)
 for(const u of [.3,1.45])c(u,.4,5.85,u+.45,.45,6.2,C.madera,madera,'');for(const u of [.33,.7,1.48,1.85])c(u,0,5.98,u+.03,.4,6.04,C.oscura,madera)
 for(const u of [.5,1.65])o.barra([u,1.6,Z-.01],[u,1.63,Z-.08],.01,C.cromo,metal)
 yield
 // Espejo de cuerpo entero, con marco. De cerca lo reemplaza la cámara del retrato.
 c(2.75,.12,Z-.06,3.75,2.0,Z,C.oscura,madera,'');r('muro','v',Z-.065,2.82,.19,3.68,1.93,-1,0xa9b9c0,metal)
 r('muro','y',.006,2.5,3.2,3.5,4.1,1,0x8c3f62,tela) // tapete
 // Carteles, cámara de vigilancia y ventilador de pared
 o.lamina('v',.012,2.45,1.05,3.05,1.85,1,R.recorte(0,410,300,400))
 o.lamina('v',Z-.012,3.82,1.1,4.22,1.64,-1,R.recorte(310,410,300,400))
 c(6.95,2.55,.02,7.05,2.65,.25,C.blanco,formica,'');o.cilindro(7,.28,.03,2.56,2.64,C.negro,formica,8)
 // Maniquíes de la vitrina, sobre su tarima
 for(const [v0,v1] of [[.05,2.35],[4.05,Z-.05]])c(7.4,0,v0,X-.08,.16,v1,C.madera,madera)
 for(const [v,a,b] of [[.75,0x5a7ba3,0x8fa9c4],[1.7,0x9c2f2a,0x26272b],[4.65,0x1f2b45,0x1b1f2b],[5.6,0xe2602a,0x35507a]]){maniqui(o,7.85,v,.16,a,b);yield}
}
// Vitrina de vidrio con zócalo, puerta de dos hojas y dintel.
function* fachada(o){
 const X=ANCHO,W=VENTANA,[P0,P1]=PUERTA,pintura={acabado:A.pintura},metal={acabado:A.metal}
 const muro=(v0,y0,v1,y1)=>o.rect('muro','u',X,v0,y0,v1,y1,-1,C.pared,pintura)
 muro(0,0,W.v0,ALTO);muro(W.v1,0,FONDO,ALTO);muro(W.v0,W.y1,W.v1,ALTO);muro(W.v0,0,P0,W.y0);muro(P1,0,W.v1,W.y0)
 const perfil=(y0,v0,y1,v1)=>o.caja(X-.03,y0,v0,X+.04,y1,v1,C.aluminio,metal,'')
 perfil(W.y1-.06,W.v0,W.y1,W.v1);perfil(W.y0,W.v0,W.y0+.05,P0);perfil(W.y0,P1,W.y0+.05,W.v1)
 for(const v of [W.v0,P0-.05,P1,W.v1-.05])perfil(v===P0-.05||v===P1?0:W.y0,v,W.y1,v+.05)
 const m=(P0+P1)/2
 for(const [a,b] of [[P0,m-.005],[m+.005,P1]]){perfil(.02,a,.1,b);perfil(2.2,a,2.34,b);perfil(.02,a,2.34,a+.04);perfil(.02,b-.04,2.34,b)}
 for(const v of [m-.1,m+.1])o.barra([X-.07,.9,v],[X-.07,1.3,v],.014,C.cromo,metal)
 for(const [a,b,y] of [[W.v0,P0,W.y0],[P0,P1,.02],[P1,W.v1,W.y0]])o.rect('vidrio','u',X,a,y,b,W.y1,-1,0xffffff,{luz:[0,0,0,0]})
 yield
}
// El pasaje al otro lado del vidrio: cerrado por todos lados, así nunca asoma
// la ciudad desde esta altura. Trae la luz fija: no se camina.
function* pasaje(o,R){
 const X=ANCHO+.05,F=X+3.2,v0=-4,v1=FONDO+4,H=3.1,luz=[.34,.32,.29,.5],baldosa={acabado:A.baldosa,luz},pintura={acabado:A.pintura,luz}
 o.paso=2 // sin subdividir: su luz no cambia
 o.rect('muro','y',0,ANCHO,v0,F,v1,1,0xc9c2b2,baldosa);o.rect('muro','y',H,ANCHO,v0,F,v1,-1,C.techo,pintura)
 o.rect('muro','y',H-.01,X+1,v0+.5,X+2.2,v1-.5,-1,0xeef4f8,{acabado:A.pintura,luz:[.25,.25,.26,1.5]}) // claraboya
 o.rect('muro','u',F,v0,0,v1,H,-1,0xd8d0be,pintura);o.rect('muro','v',v0,ANCHO,0,F,H,1,0xcfc7b5,pintura);o.rect('muro','v',v1,ANCHO,0,F,H,-1,0xcfc7b5,pintura)
 for(const [a,b,y0,y1] of [[v0,0,0,H],[FONDO,v1,0,H],[0,FONDO,ALTO,H]])o.rect('muro','u',X,a,y0,b,y1,1,C.pared,pintura)
 yield
 for(const a of [-3.4,3.6])o.lamina('u',F-.012,a,.02,a+2.6,2.5,-1,R.recorte(620,610,400,400),{luz})
 o.lamina('u',F-.012,-.2,2.35,3,2.8,-1,R.recorte(0,820,600,90),{luz});o.lamina('u',F-.012,-.2,.9,3,2.25,-1,R.recorte(0,920,600,100),{luz})
 o.rect('muro','u',F-.012,-.2,0,3,.9,-1,0x6c5a45,{acabado:A.madera,luz})
 // Banca del pasaje
 o.caja(F-.7,.4,4.4,F-.25,.46,6,C.madera,{acabado:A.madera,luz},'');for(const v of [4.5,5.82])o.caja(F-.65,0,v,F-.3,.4,v+.08,C.negro,{acabado:A.metal,luz})
 o.paso=.4
 yield
}
// Barra a 1,72 m con ganchos: una prenda cada 10 cm, de frente al vecino.
function perchero(o,u0,u1,v,colores,semilla){
 const metal={acabado:A.metal}
 o.barra([u0-.05,1.68,v],[u1+.05,1.68,v],.016,C.cromo,metal,8)
 for(const u of [u0-.05,(u0+u1)/2,u1+.05])o.barra([u,0,v],[u,1.68,v],.018,C.cromo,metal,8)
 const n=Math.floor((u1-u0)/.1)
 for(let i=0;i<n;i++){
  const k=(i*7+semilla)%11
  prenda(o,u0+.05+i*.1,v,1.6,.68+.03*(k%5),colores[(i>>1)%colores.length],.92+.02*k)
 }
}
// Camisa o chaqueta colgada: cuerpo, hombros caídos y el gancho.
function prenda(o,u,v,y,largo,color,brillo){
 const ex={acabado:A.tela,brillo},m=.24,h=.2,g=.022,b=y-largo
 for(const s of [-1,1]){
  o.cuadro('muro',[[u+s*g,b,v-m],[u+s*g,b,v+m],[u+s*g,y-.1,v+h],[u+s*g,y-.1,v-h]],[s,0,0],color,ex)
  o.cuadro('muro',[[u+s*g,y-.1,v-h],[u+s*g,y-.1,v+h],[u+s*g*.5,y,v+.06],[u+s*g*.5,y,v-.06]],[s,.15,0],color,ex)
  o.cuadro('muro',[[u-g,b,v+s*m],[u+g,b,v+s*m],[u+g,y-.1,v+s*h],[u-g,y-.1,v+s*h]],[0,0,s],color,ex)
  o.cuadro('muro',[[u-g,y-.1,v+s*h],[u+g,y-.1,v+s*h],[u+g*.5,y,v+s*.06],[u-g*.5,y,v+s*.06]],[0,.8,s*.6],color,ex)
 }
 o.barra([u,y-.01,v],[u,y+.09,v],.004,C.cromo,{acabado:A.metal},4)
}
// Montón de ropa doblada.
function doblados(o,u,y,v,n,colores,semilla){
 for(let i=0;i<n;i++){const d=.008*((i*3+semilla)%3);o.caja(u+d,y+i*.04,v+d,u+.3+d,y+.037+i*.04,v+.29+d,colores[(i+semilla)%colores.length],{acabado:A.tela},'a')}
}
// Cortina con pliegues, de u0 a u1.
function cortina(o,u0,u1,v){
 const n=14,a=(u1-u0)/n,onda=i=>v+.03*sin(i*PI/2)
 for(let i=0;i<n;i++)for(const s of [-1,1])o.cuadro('muro',[[u0+i*a,.12,onda(i)],[u0+(i+1)*a,.12,onda(i+1)],[u0+(i+1)*a,1.95,onda(i+1)],[u0+i*a,1.95,onda(i)]],[s*(onda(i)-onda(i+1))/a*.7,0,s],C.cortina,{acabado:A.tela})
}
// Maniquí sin cabeza, de pie sobre su base: pantalón, camisa y brazos.
function maniqui(o,u,v,y,camisa,pantalon){
 const tela={acabado:A.tela},piel={acabado:A.laminado},metal={acabado:A.metal}
 o.cilindro(u,v,.2,y,y+.02,C.cromo,metal,16)
 for(const s of [-1,1]){
  o.cilindro(u,v+s*.09,.055,y+.02,y+.12,C.maniqui,piel,8,.05,false)
  o.cilindro(u,v+s*.09,.075,y+.1,y+.86,pantalon,tela,10,.1,false)
  o.barra([u,y+1.36,v+s*.2],[u+.02,y+1.06,v+s*.27],.05,camisa,tela,8);o.barra([u+.02,y+1.07,v+s*.27],[u+.07,y+.8,v+s*.26],.036,C.maniqui,piel,8)
 }
 const anillo=(y0,y1,a0,b0,a1,b1,color,ex)=>{for(let i=0;i<14;i++){
  const p=k=>[cos(k/14*2*PI),sin(k/14*2*PI)],[a,b]=p(i),[d,e]=p(i+1)
  o.cuadro('muro',[[u+a0*a,y+y0,v+b0*b],[u+a0*d,y+y0,v+b0*e],[u+a1*d,y+y1,v+b1*e],[u+a1*a,y+y1,v+b1*b]],[(a+d)/2,b1<b0*.8?.7:0,(b+e)/2],color,ex)
 }}
 anillo(.8,1.1,.115,.18,.105,.165,camisa,tela);anillo(1.1,1.36,.105,.165,.12,.22,camisa,tela);anillo(1.36,1.45,.12,.22,.05,.06,camisa,tela)
 o.cilindro(u,v,.05,y+1.44,y+1.54,C.maniqui,piel,10,.045)
}
