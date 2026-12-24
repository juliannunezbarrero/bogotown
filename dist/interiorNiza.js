// Apartaestudio de Niza: un ambiente de 5,4 × 5,8 m en el piso 9 de una torre
// de ladrillo de los años ochenta. Ejes locales en metros: u hacia el oriente
// (la ventana), v hacia el sur (la cocineta), y desde el piso terminado.
// Planta:  baño al noroccidente, clóset y cama contra el muro de ladrillo,
// poltrona y mesa junto al ventanal, cocineta al sur y la puerta al occidente.
import {ACABADO as A} from './casaObra.js'
const {PI,cos,sin}=Math
const ANCHO=5.4,FONDO=5.8,ALTO=2.4
const VENTANA={u:5.5,v0:1,v1:4.6,y0:.9,y1:2.2,lado:1}
const C={pared:0xe7dfcf,techo:0xf1eee6,ladrillo:0xa65a3a,zocalo:0x5e3b22,puerta:0x7b5131,marco:0x6a4529,tablilla:0x9b6a3d,
 aluminio:0xb4b9bc,granito:0x2b2a2a,baldosa:0xf0eee8,gabinete:0xd6cbb6,nevera:0xe9e9e6,negro:0x1d1e20,madera:0x8a5a33,
 cobija:0xb9822c,sabana:0xeeeae0,tela:0x66734a,cortina:0xd9ccb2,matera:0xb4643e,hoja:0x3d6b34,hojaClara:0x5f8f3d,tierra:0x3b2a1e,cromo:0xd5d8da}
// Lámparas: p en metros locales, c color, i intensidad. abajo: plafón o aplique.
const LAMPARAS=[
 {p:[2.75,2.22,3.0],c:[1,.80,.56],i:2.1,abajo:true}, // plafón de vidrio esmerilado
 {p:[4.82,.88,.25],c:[1,.74,.46],i:.42},             // lámpara de noche
 {p:[5.13,1.42,2.25],c:[1,.76,.5],i:.75},            // lámpara de pie junto a la poltrona
 {p:[2.35,1.5,5.48],c:[1,.86,.66],i:.38,abajo:true},  // tira bajo los gabinetes
 {p:[.85,2.2,1.0],c:[1,.86,.7],i:.55,abajo:true}      // baño
]
// Cajas que tapan la luz: [u0,y0,v0,u1,y1,v1]
const OCLUSORES=[
 [1.6,0,0,1.7,ALTO,2.1],[0,0,2,.55,ALTO,2.1],[1.3,0,2,1.7,ALTO,2.1],[.55,2.05,2,1.3,ALTO,2.1],
 [1.72,0,0,2.92,2.4,.62],[3.05,0,.06,4.5,.52,2],[3.05,0,0,4.5,1.02,.07],[4.6,0,.05,5.05,.56,.45],
 [4.18,.05,2.45,4.95,.62,3.25],[4.82,.05,2.45,4.95,.95,3.25],[4.22,.71,4.27,4.97,.75,5.02],
 [3.55,0,5.18,4.15,1.45,5.8],[1.25,.05,5.2,3.5,.9,5.8],[1.25,1.55,5.45,3.5,2.25,5.8],[0,.05,2.35,.42,.62,3.65]
]

export const niza={
 nombre:'Apartaestudio de Niza',piso:'Piso 9',
 ancho:ANCHO,fondo:FONDO,alto:ALTO,ventana:VENTANA,
 // Esquina noroccidental en el mundo y altura del piso sobre el terreno:
 // sobre la torre de ladrillo de la Calle 128B, por encima de sus 22 m.
 sitio:{x:-4202.7,z:-2952.9,sobre:26},
 lamparas:LAMPARAS,ambiente:[.075,.064,.05],oclusores:OCLUSORES,
 // Lo que no se atraviesa: [u0,v0,u1,v1,alto,desde?]. El baño solo se insinúa.
 solidos:[
  [0,0,1.7,2.1,ALTO],[1.72,0,2.92,.62,ALTO],[3.05,0,4.5,2,.6],[4.6,.05,5.05,.45,.6],[4.88,.6,5.3,1,1.5],
  [4.18,2.45,4.98,3.25,.95],[5.02,2.13,5.25,2.38,1.6],[4.22,4.27,4.97,5.02,.76],[4.37,3.74,4.83,4.18,.92],[4.37,5.1,4.83,5.55,.92],
  [3.55,5.18,4.15,5.8,1.75],[1.25,5.2,3.5,5.8,.92],[1.25,5.42,3.5,5.8,ALTO,1.46],[0,2.35,.43,3.65,1.05]
 ],
 entrada:{u:1.55,v:4.55,a:PI/2-.35},
 // E se ofrece al estar a menos de r del punto.
 usos:[
  {id:'cama',u:3.78,v:2.35,r:1.05,etiqueta:'Descansar · guardar la partida'},
  {id:'closet',u:2.32,v:1.12,r:.85,etiqueta:'Abrir el clóset'},
  {id:'llaves',u:.62,v:4.05,r:.72,etiqueta:'Llaves del garaje'},
  {id:'puerta',u:.6,v:4.9,r:.8,etiqueta:'Salir del apartamento'}
 ],
 // Frente al clóset: el jugador mira al cuarto y la cámara lo mira de frente.
 retrato:{u:2.32,v:1.16,a:PI,camara:[2.95,1.42,3.55],mira:[2.58,1.02,1.16]},
 // Hojas del clóset: [nombre, ángulo abierto]
 hojas:[['closetIzq',-1.75],['closetDer',1.75]],
 dibujar,construir
}

// --- Láminas del atlas ---------------------------------------------------------------
function dibujar(g){
 const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const azar=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(7)
 // 1. Óleo de los cerros con Monserrate (0,0,512,340)
 let gr=g.createLinearGradient(0,0,0,340);gr.addColorStop(0,'#8fb3d4');gr.addColorStop(.55,'#d9dccf');gr.addColorStop(1,'#e9d9b8');R(0,0,512,340,gr)
 for(let i=0;i<40;i++){g.fillStyle=`rgba(255,255,255,${.12+.2*azar()})`;g.beginPath();g.ellipse(azar()*512,30+azar()*90,30+azar()*50,8+azar()*10,0,0,7);g.fill()}
 const cerro=(base,amp,color,f)=>{g.fillStyle=color;g.beginPath();g.moveTo(0,340);for(let x=0;x<=512;x+=8)g.lineTo(x,base-amp*Math.pow(Math.sin(x/512*PI*f+.4),2)-amp*.3*Math.sin(x/37));g.lineTo(512,340);g.fill()}
 cerro(200,90,'#5d7d8a',1);cerro(225,95,'#3f6a52',1.3);cerro(258,40,'#56804a',2.2)
 g.fillStyle='#f3f1ea';R(236,96,16,12,'#f3f1ea');R(241,84,6,12,'#f3f1ea');g.fillStyle='#a9432f';g.beginPath();g.moveTo(234,96);g.lineTo(244,88);g.lineTo(254,96);g.fill()
 for(let i=0;i<90;i++){const x=azar()*512,y=270+azar()*60,w=8+azar()*18;R(x,y,w,6+azar()*8,['#b8613d','#c97a4e','#e4dccb','#9c4f34'][i%4]);R(x,y-3,w,3,'#7e3b28')}
 for(let i=0;i<900;i++){g.fillStyle=`rgba(${azar()>.5?255:0},${azar()>.5?255:0},${azar()>.5?255:40},.05)`;g.fillRect(azar()*512,azar()*340,3+azar()*7,1+azar()*2)}
 // 2. Calendario de la panadería (512,0,256,380)
 R(512,0,256,380,'#f7f4ec');gr=g.createLinearGradient(512,0,768,150);gr.addColorStop(0,'#e0566a');gr.addColorStop(1,'#f0b14a');R(524,12,232,140,gr)
 for(let i=0;i<14;i++){g.fillStyle=['#fff3','#ffd2','#a234'][i%3];g.beginPath();g.arc(530+azar()*220,30+azar()*110,8+azar()*18,0,7);g.fill()}
 g.fillStyle='#fff';g.font='bold 20px Georgia';g.textAlign='center';g.fillText('Feliz Navidad',640,90)
 g.fillStyle='#3b2a22';g.font='bold 15px Arial';g.fillText('PANADERÍA LA FLORESTA',640,176);g.font='11px Arial';g.fillText('Calle 128B · Domicilios 2 74 55 10',640,194)
 g.font='bold 22px Arial';g.fillStyle='#b8323c';g.fillText('DICIEMBRE 2026',640,226)
 g.font='bold 11px Arial';g.fillStyle='#555';'LMMJVSD'.split('').forEach((d,i)=>g.fillText(d,537+i*34,250))
 g.font='14px Arial';for(let d=1;d<=31;d++){const k=d+1,c=k%7,f=Math.floor(k/7);g.fillStyle=c===6||d===8||d===25?'#b8323c':'#333';g.fillText(String(d),537+c*34,272+f*22);if(d===22){g.strokeStyle='#1d5fb0';g.lineWidth=2;g.beginPath();g.arc(537+c*34,267+f*22,11,0,7);g.stroke()}}
 // 3. Lámina de Villa de Leyva (768,0,256,380)
 R(768,0,256,380,'#efe6d0');R(780,12,232,300,'#9cc0d8');R(780,190,232,122,'#cdb48c')
 for(let i=0;i<6;i++){const x=784+i*40;R(x,150,36,46,'#f4f1ea');R(x-2,142,40,10,'#a84a2d');R(x+12,168,10,28,'#3e5d3a')}
 g.fillStyle='#d9c39b';g.beginPath();g.moveTo(780,312);g.lineTo(896,200);g.lineTo(1012,312);g.fill()
 g.fillStyle='#2f3a36';g.font='bold 20px Georgia';g.textAlign='center';g.fillText('VILLA DE LEYVA',896,342);g.font='13px Georgia';g.fillText('BOYACÁ · COLOMBIA',896,362)
 // 4. Lomos de libros (0,400,1024,120)
 let x=0;while(x<1024){const w=14+azar()*22;R(x,400,w,120,['#7d2b2b','#2c4a6e','#d9c9a2','#3b5d3a','#a0632d','#1f1f23','#c9b43c','#6b4a7a','#e8e1d1'][Math.floor(azar()*9)]);R(x+2,412,w-4,3,'#e9d79a');R(x+2,500,w-4,3,'#e9d79a');R(x,400,1.5,120,'#0004');x+=w}
 // 5. Tablero de corcho con notas (0,540,300,220)
 R(0,540,300,220,'#6a4528');R(10,550,280,200,'#b98c5a')
 for(let i=0;i<500;i++){g.fillStyle=`rgba(80,50,20,${azar()*.3})`;g.fillRect(10+azar()*280,550+azar()*200,2,2)}
 const nota=(x,y,a,c,lineas)=>{g.save();g.translate(x,y);g.rotate(a);R(-48,-40,96,80,c);g.fillStyle='#c0392b';g.beginPath();g.arc(0,-32,5,0,7);g.fill();g.fillStyle='#223';g.font='12px "Comic Sans MS",cursive';g.textAlign='left';lineas.forEach((t,i)=>g.fillText(t,-42,-12+i*15));g.restore()}
 nota(64,610,-.06,'#fff59a',['Administración','vence el 5','$ 286.000'])
 nota(170,612,.05,'#ffd1dc',['Cita odontólogo','jueves 3 p. m.'])
 nota(240,700,-.04,'#c8f0ff',['Recibo del','agua: pagar'])
 nota(90,700,.07,'#fff',['Comprar:','arepas, huevos','café, panela'])
 // 6. Pantalla del televisor: partido de fútbol (580,540,320,180)
 R(580,540,320,180,'#2f7a32');for(let i=0;i<8;i++)R(580+i*40,540,20,180,'#348537')
 g.strokeStyle='#e8f5e8';g.lineWidth=2;g.strokeRect(600,560,280,150);g.beginPath();g.moveTo(740,560);g.lineTo(740,710);g.stroke();g.beginPath();g.arc(740,635,26,0,7);g.stroke()
 for(let i=0;i<14;i++){g.fillStyle=i<7?'#1e3f99':'#f2f2f2';g.beginPath();g.arc(620+azar()*240,575+azar()*120,4,0,7);g.fill()}
 R(590,548,150,22,'#101418');g.fillStyle='#fff';g.font='bold 13px Arial';g.textAlign='left';g.fillText('BOG  1 - 0  CAL   67\'',597,564)
 // 7. Foto en el portarretrato (0,780,200,150)
 gr=g.createLinearGradient(0,780,0,930);gr.addColorStop(0,'#8ec5e8');gr.addColorStop(.6,'#cfe3c9');gr.addColorStop(1,'#d8c08c');R(0,780,200,150,gr)
 g.fillStyle='#4c6b3f';g.beginPath();g.moveTo(0,870);g.quadraticCurveTo(100,820,200,860);g.lineTo(200,930);g.lineTo(0,930);g.fill()
 for(const [px,c] of [[60,'#c0392b'],[100,'#2c3e50'],[140,'#e2a03c']]){g.fillStyle=c;R(px-12,860,24,50,c);g.fillStyle='#c99a74';g.beginPath();g.arc(px,850,10,0,7);g.fill()}
 // 8. Tapete de lana con rombos (220,780,400,240)
 R(220,780,400,240,'#8c2f2b');for(let j=0;j<6;j++)for(let i=0;i<10;i++){const cx=240+i*40,cy=800+j*40;g.fillStyle=(i+j)%2?'#e0b54c':'#2e5f6b';g.beginPath();g.moveTo(cx,cy-16);g.lineTo(cx+16,cy);g.lineTo(cx,cy+16);g.lineTo(cx-16,cy);g.fill();g.fillStyle='#f1e7d0';g.beginPath();g.arc(cx,cy,4,0,7);g.fill()}
 g.strokeStyle='#f1e7d0';g.lineWidth=6;g.strokeRect(226,786,388,228)
 // 9. Tapete de la entrada (640,780,384,120)
 R(640,780,384,120,'#5b4a34');for(let i=0;i<2000;i++){g.fillStyle=`rgba(0,0,0,${azar()*.25})`;g.fillRect(640+azar()*384,780+azar()*120,2,2)}
 g.fillStyle='#d9c79e';g.font='bold 44px Georgia';g.textAlign='center';g.fillText('BIENVENIDOS',832,856)
 // 10. Imanes y lista de mercado de la nevera (640,910,384,110)
 R(640,910,384,110,'#e9e9e6')
 for(let i=0;i<7;i++){g.fillStyle=['#e74c3c','#f1c40f','#27ae60','#2980b9','#8e44ad','#e67e22','#16a085'][i];g.beginPath();g.arc(670+i*50,940+(i%2)*40,13,0,7);g.fill()}
 R(900,925,100,85,'#fff');g.fillStyle='#333';g.font='11px Arial';g.textAlign='left';['Domicilios:','Pizza 6 13 24','Droguería','Ferretería'].forEach((t,i)=>g.fillText(t,906,942+i*16))
}

// --- Construcción --------------------------------------------------------------------
function* construir(o,R){
 const {caja,rect}=o,X=ANCHO,Z=FONDO,Y=ALTO
 const c=(...a)=>caja.call(o,...a),r=(...a)=>rect.call(o,...a)
 const pintura={acabado:A.pintura},madera={acabado:A.madera},tela={acabado:A.tela},metal={acabado:A.metal},formica={acabado:A.laminado},ladrillo={acabado:A.ladrillo},baldosa={acabado:A.baldosa},luminoso={acabado:A.luminoso}
 // Piso de tablilla en cuadros y baldosa en el baño
 r('muro','y',0,1.7,0,X,2.1,1,C.tablilla,{acabado:A.tablilla})
 r('muro','y',0,0,2.1,X,Z,1,C.tablilla,{acabado:A.tablilla})
 r('muro','y',0,0,0,1.6,2,1,0xdedad2,baldosa)
 r('muro','y',0,-.06,4.45,0,5.35,1,C.tablilla,{acabado:A.tablilla}) // umbral de la puerta
 // Cielo raso
 r('muro','y',Y,0,0,X,Z,-1,C.techo,pintura)
 yield
 // Muro occidental con la puerta de entrada (4,45 a 5,35)
 r('muro','u',0,2.1,0,4.45,Y,1,C.pared,pintura);r('muro','u',0,5.35,0,Z,Y,1,C.pared,pintura);r('muro','u',0,4.45,2.05,5.35,Y,1,C.pared,pintura)
 r('muro','u',0,0,0,2,Y,1,0xe3e6e1,pintura) // dentro del baño
 r('muro','u',0,0,0,2,1.5,1,C.baldosa,{acabado:A.baldosa,brillo:.99})
 // Muro sur
 r('muro','v',Z,0,0,X,Y,-1,C.pared,pintura)
 // Muro oriental con el ventanal
 r('muro','u',X,0,0,VENTANA.v0,Y,-1,C.pared,pintura);r('muro','u',X,VENTANA.v1,0,Z,Y,-1,C.pared,pintura)
 r('muro','u',X,VENTANA.v0,0,VENTANA.v1,VENTANA.y0,-1,C.pared,pintura);r('muro','u',X,VENTANA.v0,VENTANA.y1,VENTANA.v1,Y,-1,C.pared,pintura)
 // Muro norte de ladrillo a la vista, y baldosa dentro del baño
 r('muro','v',0,1.7,0,X,Y,1,C.ladrillo,ladrillo)
 r('muro','v',0,0,0,1.6,1.5,1,C.baldosa,baldosa);r('muro','v',0,0,1.5,1.6,Y,1,0xe3e6e1,pintura)
 yield
 // Tabiques del baño: costado oriental y frente con su vano (0,55 a 1,30)
 r('muro','u',1.7,0,0,2.1,Y,1,C.pared,pintura);r('muro','u',1.6,0,0,2,1.5,-1,C.baldosa,baldosa);r('muro','u',1.6,0,1.5,2,Y,-1,0xe3e6e1,pintura)
 r('muro','v',2.1,0,0,.55,Y,1,C.pared,pintura);r('muro','v',2.1,1.3,0,1.7,Y,1,C.pared,pintura);r('muro','v',2.1,.55,2.05,1.3,Y,1,C.pared,pintura)
 r('muro','v',2,0,0,.55,1.5,-1,C.baldosa,baldosa);r('muro','v',2,1.3,0,1.6,1.5,-1,C.baldosa,baldosa);r('muro','v',2,0,1.5,1.6,Y,-1,0xe3e6e1,pintura)
 r('muro','u',.55,2,0,2.1,2.05,1,C.pared,pintura);r('muro','u',1.3,2,0,2.1,2.05,-1,C.pared,pintura);r('muro','y',2.05,.55,2,1.3,2.1,-1,C.pared,pintura)
 // Marco del baño y hoja entreabierta hacia adentro
 marco(o,'v',2.1,.55,1.3,2.05,1)
 {
  const t=.72,a0=[.58,2.04],L=.7,e=[a0[0]+L*cos(t),a0[1]-L*sin(t)],n=[sin(t),cos(t)]
  const P=(p,d,y)=>[p[0]+n[0]*d,y,p[1]+n[1]*d]
  for(const [d,s] of [[.02,1],[-.02,-1]])o.cara('muro',[P(a0,d,0),P(e,d,0),P(e,d,2.02),P(a0,d,2.02)],[n[0]*s,0,n[1]*s],0xe8e1d2,pintura)
  o.cara('muro',[P(e,-.02,0),P(e,.02,0),P(e,.02,2.02),P(e,-.02,2.02)],[cos(t),0,-sin(t)],0xe8e1d2,pintura)
  o.barra(P([a0[0]+.6*cos(t),a0[1]-.6*sin(t)],.07,1),P([a0[0]+.6*cos(t),a0[1]-.6*sin(t)],.03,1),.012,C.cromo,metal)
 }
 // Baño: sanitario, lavamanos con espejo y la toalla
 c(.2,0,.05,.6,.42,.42,0xf4f4f2,formica,'a');c(.22,.42,.02,.58,.82,.2,0xf4f4f2,formica,'a');o.cilindro(.4,.48,.2,.32,.43,0xf4f4f2,formica,12,.22)
 c(.95,.72,.02,1.45,.86,.45,0xf4f4f2,formica,'');o.barra([1.2,.86,.08],[1.2,.98,.08],.012,C.cromo,metal);o.barra([1.2,.98,.08],[1.2,.98,.17],.01,C.cromo,metal)
 c(1.15,0,.02,1.25,.72,.12,0xf4f4f2,formica,'a');r('muro','v',.012,.98,1.05,1.42,1.65,1,0x9fb3bc,metal)
 c(1.62,.3,.25,1.66,1.3,1.3,0xf2f2f0,formica,'a') // cortina de la ducha recogida
 c(1.5,1.1,.6,1.6,1.65,1.1,0x3c6e8f,tela,'a') // toalla colgada del tabique
 yield
 // Zócalos de madera
 const z=(u0,v0,u1,v1)=>c(u0,0,v0,u1,.08,v1,C.zocalo,madera,'a')
 z(0,2.1,.015,4.45);z(0,5.35,.015,Z);z(0,Z-.015,1.25,Z);z(4.15,Z-.015,X,Z);z(X-.015,0,X,Z);z(1.7,0,X,.015);z(1.7,0,1.715,2.1);z(0,2.1,.55,2.115);z(1.3,2.1,1.7,2.115)
 // Puerta de entrada: vano, marco, hoja entamborada, chapa, mirilla y cadena
 r('muro','v',4.45,-.08,0,0,2.05,1,C.pared,pintura);r('muro','v',5.35,-.08,0,0,2.05,-1,C.pared,pintura);r('muro','y',2.05,-.08,4.45,0,5.35,-1,C.pared,pintura)
 marco(o,'u',0,4.45,5.35,2.05,1)
 c(-.08,0,4.45,-.04,2.05,5.35,C.puerta,madera,'a')
 for(const [v0,v1,y0,y1] of [[4.57,5.23,1.2,1.92],[4.57,5.23,.14,1.08]]){c(-.04,y0,v0,-.03,y1,v1,0x704a2c,madera,'ao')}
 o.barra([-.04,1.0,4.6],[.03,1.0,4.6],.022,0xc9a85a,metal)
 c(-.04,.97,4.57,-.02,1.08,4.63,0xc9a85a,metal,'ao');c(-.04,1.3,4.58,-.025,1.36,4.62,0xc9a85a,metal,'ao')
 o.barra([-.035,1.55,4.9],[-.02,1.55,4.9],.012,0xb7b0a0,metal)
 // Tapete de entrada
 o.lamina('y',.008,.12,4.55,.72,5.25,1,R.recorte(640,780,384,120),{acabado:0})
 c(.12,0,4.55,.72,.008,5.25,0x4a3b2a,tela,'at')
 yield
 // Ventanal: vano, alféizar de granito, marco de aluminio en cuatro naves con basculantes
 const W=VENTANA
 r('muro','v',W.v0,X,W.y0,W.u,W.y1,1,C.pared,pintura);r('muro','v',W.v1,X,W.y0,W.u,W.y1,-1,C.pared,pintura);r('muro','y',W.y1,X,W.v0,W.u,W.v1,-1,C.pared,pintura)
 c(X-.12,W.y0-.03,W.v0-.06,W.u,W.y0,W.v1+.06,C.granito,{acabado:A.piedra},'a')
 const al=C.aluminio,perfil=(u0,y0,v0,u1,y1,v1)=>c(u0,y0,v0,u1,y1,v1,al,metal,'')
 perfil(W.u-.05,W.y0,W.v0,W.u+.02,W.y0+.05,W.v1);perfil(W.u-.05,W.y1-.05,W.v0,W.u+.02,W.y1,W.v1)
 for(let i=0;i<=4;i++){const v=W.v0+(W.v1-W.v0)*i/4;perfil(W.u-.05,W.y0,v-(i===0?0:i===4?.05:.025),W.u+.02,W.y1,v+(i===0?.05:i===4?0:.025))}
 perfil(W.u-.05,1.74,W.v0,W.u+.02,1.79,W.v1)
 for(let i=0;i<4;i++){const v=W.v0+(W.v1-W.v0)*(i+.5)/4;c(W.u-.07,1.0,v+.28,W.u-.05,1.16,v+.31,0x8b9194,metal,'')} // manijas
 r('vidrio','u',W.u-.012,W.v0,W.y0,W.v1,W.y1,-1,0xffffff,{luz:[0,0,0,0]})
 // Cortinas de lino recogidas a los lados y su barra
 o.barra([X-.12,2.28,W.v0-.55],[X-.12,2.28,W.v1+.55],.014,0x3a2f27,metal)
 for(const [v0,v1] of [[W.v0-.5,W.v0+.08],[W.v1-.08,W.v1+.5]]){
  // Pliegues suaves: la normal sigue la onda de la tela.
  const n=16,ancho=(v1-v0)/n,onda=i=>X-.17+.035*Math.sin(i*PI/2),nor=i=>{const d=.035*PI/2*Math.cos(i*PI/2)/ancho;const l=Math.hypot(1,d);return [-1/l,0,d/l]}
  for(let i=0;i<n;i++){const a=v0+i*ancho,b=a+ancho
   o.cara('muro',[[onda(i),.06,a],[onda(i+1),.06,b],[onda(i+1),2.27,b],[onda(i),2.27,a]],nor(i).map((e,k)=>(e+nor(i+1)[k])/2),C.cortina,tela)}
 }
 yield
 // Afuera: jambas y alféizar exterior, fachada de ladrillo y la placa del piso de abajo
 const fuera=[.06,.055,.05,2.2],ex={acabado:A.ladrillo,luz:fuera}
 r('muro','v',W.v0,W.u,W.y0,X+.25,W.y1,1,0xb36a48,ex);r('muro','v',W.v1,W.u,W.y0,X+.25,W.y1,-1,0xb36a48,ex);r('muro','y',W.y1,W.u,W.v0,X+.25,W.v1,-1,0xb36a48,ex)
 c(W.u+.02,W.y0-.06,W.v0-.05,X+.33,W.y0,W.v1+.05,0x9a9a96,{acabado:A.piedra,luz:[.04,.04,.04,2.4]},'a')
 for(const [v0,v1,y0,y1] of [[-4,W.v0,-9,6],[W.v1,10,-9,6],[W.v0,W.v1,W.y1,6],[W.v0,W.v1,-9,W.y0-.06]])r('muro','u',X+.25,v0,y0,v1,y1,1,C.ladrillo,ex)
 for(const y of [-2.62,-.05,2.55])c(X+.25,y-.18,-4,X+.31,y,10,0xbdb6aa,{acabado:A.pintura,luz:fuera},'')
 // Ventanas vecinas: arriba, abajo y a los lados
 for(const [v0,v1,y0,y1] of [[W.v0,W.v1,-1.7,-.4],[W.v0,W.v1,3.5,4.8],[-3.4,-1.2,.9,2.2],[6.4,8.6,.9,2.2],[-3.4,-1.2,-1.7,-.4],[6.4,8.6,-1.7,-.4]]){
  r('muro','u',X+.26,v0,y0,v1,y1,1,0x28333a,{acabado:A.laminado,luz:[.02,.02,.025,1.1]})
  for(let i=0;i<=2;i++)c(X+.26,y0,v0+(v1-v0)*i/2-.025,X+.29,y1,v0+(v1-v0)*i/2+.025,al,{acabado:A.metal,luz:fuera},'')
 }
 yield
 // Clóset: cuerpo, maletero, interior con barra, ropa colgada y zapatos
 const cl={u0:1.72,u1:2.92,f:.62}
 c(cl.u0,0,0,cl.u0+.02,Y,cl.f,C.marco,madera,'a');c(cl.u1-.02,0,0,cl.u1,Y,cl.f,C.marco,madera,'a');c(cl.u0,2.22,0,cl.u1,Y,cl.f,C.marco,madera,'a');c(cl.u0,0,0,cl.u1,.08,cl.f,C.zocalo,madera,'a')
 r('muro','v',.02,cl.u0,.08,cl.u1,2.22,1,0xcab89a,madera);r('muro','y',.08,cl.u0,.02,cl.u1,cl.f,1,0xcab89a,madera)
 c(cl.u0+.02,1.86,.02,cl.u1-.02,1.88,cl.f-.02,0xcab89a,madera,'');o.barra([cl.u0+.02,1.76,.33],[cl.u1-.02,1.76,.33],.012,C.cromo,metal)
 const ropa=[0x2b3a55,0x8a2f2a,0xd8d2c0,0x3d4a32,0x1f1f22,0x6f7d8c,0xb27a3c,0x2b3a55,0x9b9b9b,0x5a2e4a,0x264a3a]
 ropa.forEach((col,i)=>{const u=cl.u0+.08+i*.095,largo=i%3===1?.95:i%4===0?.7:.82;o.barra([u+.03,1.76,.33],[u+.03,1.72,.33],.004,C.cromo,metal,4);c(u,1.72-largo,.12,u+.075,1.72,.52,col,tela,'')})
 for(let i=0;i<4;i++)c(cl.u0+.1+i*.26,.08,.15,cl.u0+.3+i*.26,.18,.45,[0x3a2a1f,0xeeeeee,0x1b1b1b,0x7a4b2b][i],formica,'a')
 c(cl.u0+.1,1.88,.1,cl.u0+.55,2.1,.5,0xb0895a,formica,'a');c(cl.u0+.62,1.88,.1,cl.u0+1.05,2.0,.52,0x7a8a9a,tela,'a')
 // Hojas del clóset (piezas que se abren con el ropero)
 for(const [nombre,u0,u1,bis] of [['closetIzq',cl.u0+.02,(cl.u0+cl.u1)/2,cl.u0+.02],['closetDer',(cl.u0+cl.u1)/2,cl.u1-.02,cl.u1-.02]]){
  o.pieza={nombre,eje:[bis,0,cl.f]}
  c(u0+.003,.09,cl.f,u1-.003,2.21,cl.f+.022,0x8a5d38,madera,'')
  for(const [y0,y1] of [[1.25,2.1],[.2,1.15]])c(u0+.07,y0,cl.f+.022,u1-.07,y1,cl.f+.03,0x7d5232,madera,'a')
  const m=nombre==='closetIzq'?u1-.05:u0+.05;c(m-.01,1.02,cl.f+.022,m+.01,1.18,cl.f+.05,0xc9a85a,metal,'')
  o.pieza=null
 }
 yield
 // Cama doble: base, colchón, sábana, cobija, almohadas y cabecero de madera
 const b={u0:3.05,u1:4.5,v0:.07,v1:2}
 c(b.u0,0,0,b.u1,1.02,.07,C.madera,madera,'a');c(b.u0+.06,.62,0,b.u1-.06,.9,.075,0x7a4c2b,madera,'a')
 for(const [u,v] of [[b.u0+.05,b.v1-.05],[b.u1-.05,b.v1-.05]])c(u-.035,0,v-.035,u+.035,.12,v+.035,0x4a2f1a,madera,'a')
 c(b.u0,.12,b.v0,b.u1,.3,b.v1,C.madera,madera,'a')
 c(b.u0+.02,.3,b.v0+.02,b.u1-.02,.5,b.v1-.02,C.sabana,tela,'a')
 // Cobija que cae por los lados y los pies
 c(b.u0-.015,.27,.62,b.u1+.015,.53,b.v1+.015,C.cobija,tela,'a')
 c(b.u0+.05,.53,1.55,b.u1-.05,.6,1.85,0x7c3a2c,tela,'a') // ruana doblada a los pies
 for(const u of [b.u0+.12,b.u0+.76])c(u,.5,.12,u+.57,.66,.52,0xf2efe8,tela,'a')
 // Mesa de noche con cajón, lámpara, libro y celular
 c(4.6,.06,.05,5.05,.56,.45,C.madera,madera,'a');c(4.62,0,.07,4.66,.06,.11,0x4a2f1a,madera,'a');c(4.99,0,.07,5.03,.06,.11,0x4a2f1a,madera,'a')
 c(4.62,0,.39,4.66,.06,.43,0x4a2f1a,madera,'a');c(4.99,0,.39,5.03,.06,.43,0x4a2f1a,madera,'a')
 c(4.64,.38,.45,5.01,.52,.46,0x7a4c2b,madera,'ao');c(4.8,.44,.46,4.85,.46,.48,0xc9a85a,metal,'')
 o.cilindro(4.82,.25,.07,.56,.62,0x6b5a45,formica,12,.05);o.barra([4.82,.62,.25],[4.82,.76,.25],.012,0x6b5a45,formica)
 o.cilindro(4.82,.25,.15,.74,.96,0xf6e3c0,luminoso,14,.1,false)
 c(4.66,.56,.3,4.82,.585,.43,0x1c4466,formica,'a');c(4.9,.56,.08,4.97,.568,.22,0x111111,formica,'a')
 // Cuadro de los cerros sobre la cama, con marco dorado
 cuadro(o,R,'v',0,3.32,1.3,4.24,1.9,1,R.recorte(0,0,512,340),0x8f6a2e)
 yield
 // Poltrona de tela verde mirando al televisor, con cojín y cobija
 const pu=4.18,pv=2.45
 for(const [u,v] of [[pu+.05,pv+.05],[pu+.72,pv+.05],[pu+.05,pv+.75],[pu+.72,pv+.75]])c(u-.025,0,v-.025,u+.025,.12,v+.025,0x3a2617,madera,'a')
 c(pu,.12,pv,pu+.8,.42,pv+.8,C.tela,tela,'a');c(pu+.04,.42,pv+.1,pu+.66,.52,pv+.7,0x75834f,tela,'a')
 c(pu+.64,.12,pv,pu+.8,.95,pv+.8,C.tela,tela,'a')
 c(pu,.12,pv,pu+.66,.62,pv+.1,C.tela,tela,'a');c(pu,.12,pv+.7,pu+.66,.62,pv+.8,C.tela,tela,'a')
 c(pu+.48,.52,pv+.22,pu+.64,.8,pv+.58,0xc8913a,tela,'a')
 // Lámpara de pie de bronce con pantalla de tela
 o.cilindro(5.13,2.25,.14,0,.03,0x4f3c22,metal,14,.13);o.barra([5.13,.03,2.25],[5.13,1.3,2.25],.012,0x9a7a3a,metal)
 o.cilindro(5.13,2.25,.2,1.28,1.55,0xf3dfb8,luminoso,16,.14,false)
 // Planta grande en matera de barro junto al ventanal
 o.cilindro(5.08,.8,.18,0,.36,C.matera,formica,14,.21);o.cilindro(5.08,.8,.19,.33,.35,C.tierra,formica,14,.19)
 hojas(o,5.08,.8,.35,1.45,22,C.hoja,C.hojaClara)
 // Matas del alféizar: cactus y una suculenta en materitas
 o.cilindro(X-.05,1.6,.05,W.y0,W.y0+.09,C.matera,formica,10,.06);o.cilindro(X-.05,1.6,.03,W.y0+.09,W.y0+.24,0x4f7a3a,formica,8,.025)
 o.cilindro(X-.06,3.9,.06,W.y0,W.y0+.08,0xe8e2d6,formica,10,.07);hojas(o,X-.06,3.9,W.y0+.08,W.y0+.2,7,0x6d9a54,0x8fb36a)
 o.cilindro(X-.08,2.55,.045,W.y0,W.y0+.1,0xf2efe8,formica,10,.045) // pocillo
 yield
 // Mesa de comedor con mantel individual y dos sillas de madera
 const mu=4.22,mv=4.27
 c(mu,.71,mv,mu+.75,.75,mv+.75,C.madera,madera,'')
 for(const [u,v] of [[mu+.04,mv+.04],[mu+.68,mv+.04],[mu+.04,mv+.68],[mu+.68,mv+.68]])c(u,0,v,u+.04,.71,v+.04,0x5d3a20,madera,'a')
 c(mu+.15,.75,mv+.05,mu+.6,.752,mv+.33,0xc9b38a,tela,'a');c(mu+.15,.75,mv+.42,mu+.6,.752,mv+.7,0xc9b38a,tela,'a')
 o.cilindro(mu+.38,mv+.2,.05,.752,.84,0xf2efe8,formica,10,.055);o.cilindro(mu+.55,mv+.55,.13,.752,.8,0xe0d6c6,formica,14,.15)
 for(let i=0;i<4;i++)o.cilindro(mu+.51+(i%2)*.07,mv+.52+(i>>1)*.07,.035,.78,.85,[0xe2b33a,0xc0392b,0x7cb342,0xf39c12][i],formica,8,.03)
 silla(o,mu+.37,3.96,-1);silla(o,mu+.37,5.33,1)
 yield
 // Cocineta: gabinetes, mesón de granito, lavaplatos, estufa de dos puestos, salpicadero de baldosa y alacena
 const k={u0:1.25,u1:3.5,v0:5.2}
 c(k.u0,.1,k.v0,k.u1,.86,Z,C.gabinete,formica,'a');c(k.u0+.03,0,k.v0+.05,k.u1,.1,Z,0x2a2522,formica,'a')
 for(let i=0;i<4;i++){const u=k.u0+i*.5625;c(u+.01,.12,k.v0-.02,u+.55,.84,k.v0,0xddd3c0,formica,'');c(u+.25,.7,k.v0-.04,u+.31,.72,k.v0-.02,0x9fa4a7,metal,'')}
 // Mesón con el hueco del lavaplatos
 const gr={acabado:A.piedra}
 c(k.u0-.02,.86,k.v0-.03,2.85,.9,Z,C.granito,gr,'a');c(3.35,.86,k.v0-.03,k.u1+.02,.9,Z,C.granito,gr,'a')
 c(2.85,.86,k.v0-.03,3.35,.9,5.3,C.granito,gr,'a');c(2.85,.86,5.7,3.35,.9,Z,C.granito,gr,'a')
 c(2.85,.82,5.3,3.35,.9,5.7,0xb9bdc0,metal,'t');r('muro','y',.82,2.85,5.3,3.35,5.7,1,0x8d9194,metal)
 o.barra([3.1,.9,5.72],[3.1,1.12,5.72],.012,C.cromo,metal);o.barra([3.1,1.12,5.72],[3.1,1.12,5.56],.012,C.cromo,metal)
 c(1.45,.9,5.27,2.15,.98,5.75,0xe8e8e6,formica,'a');for(const u of [1.63,1.97]){o.cilindro(u,5.5,.09,.98,1.0,0x222222,metal,14,.09);o.cilindro(u,5.5,.05,1.0,1.02,0x444444,metal,10,.04)}
 for(let i=0;i<2;i++)c(1.55+i*.5,.92,5.25,1.6+i*.5,.96,5.27,0x222222,formica,'a')
 r('muro','v',Z-.006,k.u0,.9,k.u1,1.52,-1,C.baldosa,{acabado:A.baldosa})
 c(k.u0,1.55,5.45,k.u1,2.25,Z,0xc9bda6,formica,'a')
 for(let i=0;i<4;i++)c(k.u0+i*.5625+.01,1.56,5.43,k.u0+(i+1)*.5625-.01,2.24,5.45,0xd9cfbb,formica,'')
 c(k.u0,1.53,5.46,k.u1,1.55,5.55,0xfff2d4,luminoso,'t')
 // Campana sobre la estufa
 c(1.4,1.48,5.4,2.2,1.55,Z,0xa9adb0,metal,'')
 // Cosas del mesón: greca, olla, tabla de picar, frutero, aceite, escurridor y toalla
 o.cilindro(2.35,5.6,.07,.9,1.12,0x9ea2a5,metal,12,.06);o.cilindro(2.35,5.6,.045,1.12,1.2,0x9ea2a5,metal,10,.02);c(2.41,1.0,5.58,2.47,1.06,5.62,0x111111,formica,'a')
 o.cilindro(1.97,5.5,.12,1.02,1.16,0x8d9194,metal,14,.12)
 c(2.48,.9,5.3,2.78,.92,5.5,0xb9874f,madera,'a');for(let i=0;i<3;i++)o.cilindro(2.58+i*.07,5.42,.035,.92,.98,[0xd84a2e,0xe5b93c,0x76a83a][i],formica,8,.03)
 o.cilindro(2.72,5.66,.03,.9,1.15,0xd2b64a,formica,8,.022)
 for(let i=0;i<5;i++)disco(o,3.42,1.02,5.3+i*.065,.095,i%2?0xf2efe8:0xd9e4ea) // platos en el escurridor
 c(3.36,.9,5.25,3.47,.94,5.62,0xbfc3c5,metal,'a')
 c(2.6,.6,k.v0-.05,2.72,.86,k.v0-.03,0xc0392b,tela,'a') // limpión colgado
 yield
 // Nevera pequeña con microondas encima, imanes y lista
 c(3.55,0,5.18,4.15,1.45,Z-.03,C.nevera,formica,'a');c(3.57,1.0,5.16,4.13,1.43,5.18,0xefefec,formica,'');c(3.57,.02,5.16,4.13,.98,5.18,0xefefec,formica,'')
 c(4.08,.65,5.12,4.1,.95,5.16,0xbfc3c5,metal,'');c(4.08,1.05,5.12,4.1,1.3,5.16,0xbfc3c5,metal,'')
 o.lamina('v',5.155,3.62,.45,4.0,.9,-1,R.recorte(640,910,384,110))
 c(3.58,1.45,5.25,4.12,1.75,5.72,0x2a2b2d,formica,'a');r('muro','v',5.245,3.62,1.5,3.95,1.7,-1,0x101214,{acabado:A.laminado})
 c(3.98,1.52,5.24,4.08,1.68,5.25,0x5a5c5f,metal,'')
 // Calendario de la panadería junto a la mesa
 o.lamina('v',Z-.004,4.45,1.3,4.85,1.9,-1,R.recorte(512,0,256,380))
 o.barra([4.65,1.92,Z-.006],[4.65,1.9,Z-.012],.004,0x777777,metal,4)
 yield
 // Mueble bajo con libros y televisor; repisa con libros y foto; lámina de Villa de Leyva
 c(0,.06,2.35,.42,.6,3.65,0x7a4c2b,madera,'a');c(.42,.08,2.4,.425,.56,2.98,0x6a4127,madera,'a')
 o.lamina('u',.43,2.98,.1,3.6,.55,1,R.recorte(0,400,560,120))
 c(.05,.6,2.62,.3,.64,3.38,0x1a1a1c,formica,'a');o.barra([.17,.64,3],[.17,.7,3],.02,0x1a1a1c,formica)
 c(.09,.7,2.55,.14,1.15,3.45,0x111113,formica,'a');o.lamina('u',.142,2.57,.72,3.43,1.13,1,R.recorte(580,540,320,180),{luz:[.95,.95,.95,0]})
 c(0,1.55,2.4,.24,1.58,3.6,0x7a4c2b,madera,'a');c(.02,1.58,2.45,.165,1.8,3.1,0x3a2a22,formica,'a');o.lamina('u',.17,2.45,1.58,3.1,1.8,1,R.recorte(560,400,460,120))
 portarretrato(o,R,.12,3.35,1.58)
 cuadro(o,R,'u',.01,2.55,1.88,3.05,2.3,1,R.recorte(768,0,256,380),0x2d2d2d)
 // Tablero de llaves con repisa y corcho junto a la puerta
 c(0,1.32,3.85,.03,1.62,4.3,0x8a5d38,madera,'a');for(let i=0;i<4;i++){const v=3.92+i*.1;o.barra([.03,1.4,v],[.07,1.42,v],.005,0xc9a85a,metal,4)}
 for(const [v,col] of [[3.92,0x2b6cb0],[4.02,0xc0392b],[4.22,0x27ae60]]){c(.045,1.27,v-.012,.06,1.4,v+.012,0xb8bcc0,metal,'');c(.04,1.22,v-.02,.065,1.28,v+.02,col,formica,'')}
 c(0,1.62,3.85,.14,1.64,4.3,0x8a5d38,madera,'a');c(.02,1.64,3.9,.12,1.66,4.08,0xf2efe8,formica,'a')
 o.lamina('u',.012,3.7,1.7,4.38,2.02,1,R.recorte(0,540,300,220))
 c(0,1.68,3.68,.01,2.04,4.4,0x6a4528,madera,'a')
 // Perchero con chaqueta y paraguas
 o.barra([.02,1.75,5.5],[.1,1.78,5.5],.008,0x4a2f1a,metal)
 c(.03,1.05,5.41,.15,1.62,5.6,0x2f3b45,tela,'a');c(.04,1.62,5.44,.13,1.74,5.57,0x2f3b45,tela,'a');c(.05,1.68,5.47,.12,1.77,5.54,0x263039,tela,'a')
 o.barra([.12,0,5.68],[.08,.85,5.66],.012,0x1d1d1d,metal);o.cilindro(.12,5.68,.06,0,.5,0x1f2833,tela,8,.02,false)
 yield
 // Tapete de rombos en el centro
 o.lamina('y',.012,1.95,2.35,3.95,3.75,1,R.recorte(220,780,400,240))
 c(1.95,0,2.35,3.95,.012,3.75,0x6b2420,tela,'at')
 // Plafón de vidrio esmerilado
 o.cilindro(2.75,3.0,.22,2.3,2.38,0xfff3dc,luminoso,18,.24,false);o.cilindro(2.75,3.0,.24,2.38,2.4,0xd9d4c8,metal,18,.24,false)
 for(let i=0;i<18;i++){const a=i/18*2*PI,b=(i+1)/18*2*PI;o.cara('muro',[[2.75,2.3,3],[2.75+.22*cos(a),2.3,3+.22*sin(a)],[2.75+.22*cos(b),2.3,3+.22*sin(b)]],[0,-1,0],0xfff6e4,luminoso)}
 // Interruptor y toma junto a la puerta; toma en la cocineta
 c(0,1.18,4.25,.012,1.3,4.33,0xf4f2ec,formica,'a');c(X-.012,.3,.6,X,.38,.66,0xf4f2ec,formica,'a');c(3.2,1.12,Z-.012,3.28,1.2,Z,0xf4f2ec,formica,'a')
}
// Marco de madera de un vano en el muro 'u' o 'v' a la cota c, de a0 a a1 y alto h.
function marco(o,eje,c,a0,a1,h,s){
 const ancho=.07,f=.018,b=(u0,y0,v0,u1,y1,v1)=>o.caja(u0,y0,v0,u1,y1,v1,C.marco,{acabado:A.madera},'a')
 if(eje==='u'){const u0=s>0?c:c-f,u1=s>0?c+f:c;b(u0,0,a0-ancho,u1,h+ancho,a0);b(u0,0,a1,u1,h+ancho,a1+ancho);b(u0,h,a0,u1,h+ancho,a1)}
 else{const v0=s>0?c:c-f,v1=s>0?c+f:c;b(a0-ancho,0,v0,a0,h+ancho,v1);b(a1,0,v0,a1+ancho,h+ancho,v1);b(a0,h,v0,a1,h+ancho,v1)}
}
// Lámina enmarcada sobre un muro, con paspartú.
function cuadro(o,R,eje,c,a0,b0,a1,b1,s,recorte,colorMarco){
 const d=.03,m=.035,ex={acabado:A.madera}
 const caja=(a,b,e,f)=>eje==='u'?o.caja(c,b,a,c+d*s,f,e,colorMarco,ex,'a'):o.caja(a,b,c,e,f,c+d*s,colorMarco,ex,'a')
 caja(a0-m,b0-m,a1+m,b0);caja(a0-m,b1,a1+m,b1+m);caja(a0-m,b0,a0,b1);caja(a1,b0,a1+m,b1)
 o.rect('muro',eje,c+(d-.008)*s,a0,b0,a1,b1,s,0xf2eee2,{acabado:A.pintura})
 o.lamina(eje,c+(d-.006)*s,a0+.04,b0+.04,a1-.04,b1-.04,s,recorte)
}
function portarretrato(o,R,u,v,y){
 o.caja(u-.012,y,v-.1,u+.012,y+.17,v+.1,0x2b2b2b,{acabado:A.laminado},'a')
 o.lamina('u',u+.013,v-.085,y+.015,v+.085,y+.155,1,R.recorte(0,780,200,150))
}
function silla(o,u,v,s){
 const m={acabado:A.madera},col=0x6e4426
 for(const [a,b] of [[-.2,-.19],[.2,-.19],[-.2,.19],[.2,.19]])o.caja(u+a-.02,0,v+b-.02,u+a+.02,.45,v+b+.02,col,m,'a')
 o.caja(u-.22,.45,v-.21,u+.22,.49,v+.21,col,m,'a')
 const vb=v+.19*s
 for(const a of [-.2,.2])o.caja(u+a-.02,.49,vb-.02,u+a+.02,.92,vb+.02,col,m,'a')
 o.caja(u-.22,.74,vb-.015,u+.22,.9,vb+.015,col,m,'a')
 o.caja(u-.18,.49,v-.17,u+.18,.53,v+.17,0xa8573a,{acabado:A.tela},'a')
}
// Mata de hojas anchas: cada una sale de un tallo que se abre desde la matera
// y cae en arco; la lámina se curva a lo largo y se dobla un poco en el nervio.
function hojas(o,u,v,y0,y1,n,c1,c2){
 for(let i=0;i<n;i++){
  const a=i*2.399,k=((i*7)%n)/n,alto=y0+(y1-y0)*(.45+.55*k),largo=(y1-y0)*(.32+.18*((i*3)%5)/5),ca=cos(a),sa=sin(a)
  const salida=.12+.25*(1-k),base=[u+ca*salida*.5,alto,v+sa*salida*.5]
  o.barra([u+ca*.02,y0,v+sa*.02],base,.006,0x4d6b2f,{acabado:A.madera},4)
  const col=new o.T.Color(c1).lerp(new o.T.Color(c2),(i*5%n)/n).getHex()
  const seg=5,borde=[],nervio=[]
  for(let j=0;j<=seg;j++){
   const t=j/seg,ancho=largo*.36*Math.sin(PI*Math.min(1,t*1.1)),caida=-largo*.55*t*t+largo*.25*t
   const d=salida*.5+largo*t
   nervio.push([u+ca*d,alto+caida,v+sa*d]);borde.push(ancho)
  }
  for(let j=0;j<seg;j++){
   const P=(q,w,lado)=>[q[0]-sa*w*lado,q[1]-Math.abs(w)*.18,q[2]+ca*w*lado]
   for(const lado of [1,-1]){
    const q=[nervio[j],P(nervio[j],borde[j],lado),P(nervio[j+1],borde[j+1],lado),nervio[j+1]]
    const n0=[-sa*.25*lado,1,ca*.25*lado]
    o.cara('muro',lado>0?q:[q[0],q[3],q[2],q[1]],n0,col,{acabado:A.laminado})
    o.cara('muro',lado>0?[q[0],q[3],q[2],q[1]]:q,n0.map(e=>-e),col,{acabado:A.laminado})
   }
  }
 }
}
// Plato parado en el escurridor: disco en el plano v.
function disco(o,u,y,v,r,col){
 for(let i=0;i<14;i++){const a=i/14*2*PI,b=(i+1)/14*2*PI,q=[[u,y,v],[u+r*cos(a),y+r*sin(a),v],[u+r*cos(b),y+r*sin(b),v]]
  o.cara('muro',q,[0,0,-1],col,{acabado:A.laminado});o.cara('muro',[q[0],q[2],q[1]],[0,0,1],col,{acabado:A.laminado})}
}
