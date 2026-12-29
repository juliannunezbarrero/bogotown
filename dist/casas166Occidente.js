// Casas y locales de la Calle 166 entre las carreras 54C y 55A, por los dos costados, según Street View (enero de 2025).
// Cada casa es una ficha con lo que se ve en su fachada; `casa` las dibuja todas. Las que no salen en las fotos siguen la misma
// familia: ladrillo, bandas claras, portones y rejas, sin avisos.
import {preparar166,materiales166,piezas166,frente,bordes,dist,azar,chocar,anchoLetras,via166,via54C,via55A} from './calle166Piezas.js'
import {pieles} from './casasPieles.js'
export const prepararCelda=preparar166
const {cos,sin,PI,max,min,round,tan,acos,floor}=Math

// --- Paleta ---
const BLANCO=0xe9e7e1,CREMA=0xdccfae,NEGRO=0x1c1e20,OLIVA=0x9d977a,CEMENTO=0xb9b5ab
// Ventanas: marco y hojas. `anchos` reparte las hojas a lo ancho y `travesanos` las cruza.
const VENTANAS={
 blanca:{marco:BLANCO,anchos:[.4,1.3,.5,1.3,.4],perfil:.085,alfeizar:BLANCO,cortina:0xb9bdc2,caida:.8},
 tres:{marco:BLANCO,anchos:[.45,1.5,.45],perfil:.075,alfeizar:BLANCO},
 dos:{marco:BLANCO,hojas:2},
 negra:{marco:NEGRO,anchos:[1,1,.8],travesanos:[.78]},
 amarilla:{marco:0xd4a552,perfil:.075,anchos:[.45,1.1,.55,1.2,.7],cortina:0x7d5e52,caida:.86},
 acero:{marco:0x9a9fa0,hojas:3,travesanos:[.5],reja:{paso:.16,color:0x9a9fa0,grueso:.018,rieles:[0,.33,.66,1]}},
 vinotinto:{marco:0x5a2620,hojas:3,cortina:0x7c2b26,caida:1},
 cafe:{marco:0x5b4636,hojas:3,cortina:0x6a4a3a,caida:.6},
 rombos:{marco:BLANCO,hojas:2,reja:{tipo:'rombos',paso:.1,color:BLANCO,grueso:.018}},
 barras:{marco:BLANCO,hojas:3,reja:{paso:.13,color:BLANCO,grueso:.02,rieles:[0,.5,1]}},
 cuadros:{marco:BLANCO,hojas:2,travesanos:[.33,.66],reja:{tipo:'cuadros',paso:.3,color:BLANCO,grueso:.02}}
}
// Puertas y portones: lámina con ranuras, vidrio con barrotes (`luz`: de y a, barrotes, color, fondo) o una pieza de la lámina de carpintería.
const PUERTAS={
 blanca:{color:BLANCO,luz:[.98,1.95,3,BLANCO,NEGRO]},negra:{color:0x24272b,ranuras:'v',paso:.17,sombra:0x0e1012},azul:{color:0x3a4166,ranuras:'v',paso:.2},gris:{color:0x8a8a88,ranuras:'v',paso:.2},
 verde:{color:0x48704f,ranuras:'v',paso:.24},vino:{color:0x4a1c1e,ranuras:'v',paso:.18},cafe:{color:0x4f4032,ranuras:'v',paso:.2},crema:{color:0xd8ccb0,ranuras:'paneles',luz:[1.1,1.9,3,0xd8ccb0,0x4a4c4e]}
}
// --- Fichas ---
// h: alto de cada piso. v: vuelo del segundo hacia arriba (uno, o uno por piso). r: retiro de la fachada detrás de la reja. m: [bajo, altos].
// izq y der: piel de los costados. p: por piso, lo que lleva la fachada, de izquierda a derecha vista desde la calle, en metros:
//  V ventana [a,e,y0,y1,tipo,más] · P puerta o portón [a,e,alto,tipo,más] · R reja con garaje detrás · L local abierto · F franja plana
//  B bulto que sale · K balcón · A aviso o dibujo por nombre. La y se mide desde la placa del piso.
export const fichas={
// Costado sur, de la 54C a la 55A (izquierda = oriente).
2212554307:{h:[2.75,2.5],ant:.5,v:.4,m:[['panete',0xdcd2b0],['tolete',0xc7cdbf]],der:['laja',0xece1ce],techo:['eternit',0xb9b7b0],placas:{1:[0x5d6063,.26,.06],2:[0x5d6063,.42,.2]},p:[
  [['F',0,9.53,0,.45,'panete',0x6a6d70],['L',.45,2.95,2.3,{lamina:'ca_estantes'}],['B',1.9,2.8,.05,.75,.3,0x3c6fb4],['P',3.55,4.75,2.3,'negra'],['P',5.2,7.6,2.3,'negra',{hojas:2}],['F',8.05,9.45,0,2.4,'panete',0x9fa7b2],['P',8.2,9.25,2.2,'gris',{color:0xa9b2bd}],['A',8.25,9.2,.3,2,'calcomanias']],
  [['F',3.45,9.5,.12,2.35,'tableta',0xa7958d],['V',.5,2.5,.8,2.15,'negra'],['V',6.4,8.7,.75,2.1,'vinotinto',{marco:0x2c1a1c,anchos:[.6,1,1,.6,.5],cortina:0xa8606a,caida:.9}],['A',.35,3.3,-.1,.68,'difuso']]],
 calle:{via:via54C,p:[
  [['F',0,14.6,0,.45,'panete',0x6a6d70],['P',.8,3.3,2.3,'negra',{hojas:2}],['P',4,4.95,2.2,'gris'],['P',5.7,8.3,2.3,'',{lamina:'c0'}],['V',9.1,10.6,.9,2.1,'barras'],['L',11.4,13.9,2.3,{lamina:'ca_estantes'}]],
  [['V',.9,2.9,.8,2.15,'negra'],['V',4.4,6.4,.8,2.15,'negra'],['V',8,10,.8,2.15,'negra'],['V',11.6,13.6,.8,2.15,'negra']]]}},
2212554306:{h:[2.75,2.5,2.45],ant:.2,v:[.5,.62],m:[['tolete',0xc3cfc3],['quemado',0xdae3d8]],izq:['laja',0xf2e7d0],techo:['eternit',0xb2aea6],placas:{1:[CREMA,.2,.05],2:[CREMA,.22,.22],3:[0x9c948a,.16,.3]},p:[
  [['P',.35,1.45,2.3,'vino'],['L',1.7,4.2,2.3,{lamina:'ca_colgados',toldo:0x4b1a22}],['P',4.6,6.2,2.3,'vino',{hojas:2}],['P',6.7,8.8,2.3,'cafe',{hojas:2}]],
  [['V',.7,2.3,.65,2.05,'vinotinto'],['V',3.6,5.2,.65,2.05,'vinotinto'],['V',6.6,8.2,.65,2.05,'vinotinto'],['A',2.5,4.9,-.02,.56,'redondo']],
  [['V',2.2,4,.6,1.95,'negra',{marco:0x2f4a3a,travesanos:[.5]}],['V',6.4,7.9,.6,1.95,'negra',{travesanos:[.5]}]]]},
2212554305:{h:[2.75,2.5,2.4],ant:.12,v:.5,m:[['tolete',0xb0b7ab],['quemado',0xbfc6bb]],techo:['eternit',0xb2aea6],placas:{1:[BLANCO,.18,.3],3:[BLANCO,.2,.45]},p:[
  [['P',.4,2.5,2.35,'cafe',{hojas:2}],['P',2.9,3.8,2.2,'cafe',{color:0x3c3a36}],['P',4.3,6.3,2.35,'cafe',{hojas:2,color:0x5c5442}],['P',6.7,8.5,2.35,'cafe',{hojas:2}]],
  [['V',.5,3.1,.55,2,'cafe',{alfeizar:BLANCO}],['V',3.6,5.3,.55,2,'cafe',{alfeizar:BLANCO,hojas:2}],['V',5.8,8.4,.55,2,'cafe',{alfeizar:BLANCO}]],
  [['V',.5,3.1,.5,1.9,'cafe',{alfeizar:BLANCO,cortina:0xb9b4a8,caida:.4}],['V',3.6,5.3,.5,1.9,'cafe',{alfeizar:BLANCO,hojas:2}],['V',5.8,8.4,.5,1.9,'cafe',{alfeizar:BLANCO,cortina:0xb9b4a8,caida:.4}]]]},
2212554304:{h:[2.7,2.45],ant:1.15,v:.7,m:[['panete',0xecebe8],['panete',0xdcdddb]],izq:['bloque',0xe2ebdb],der:[['pintado',.62],0xd9cdb4],vuelta:0x4b5661,techo:['plancha',0xc8c4ba],placas:{2:[0xa9abaa,.1,.04]},p:[
  [['P',.5,1.5,2.2,'gris',{color:0xa9b6c0}],['V',1.9,2.7,1.1,2,'dos'],['P',3.3,4.75,2.25,'azul',{color:0x3f4a58,hojas:2}],['V',5.1,5.85,1.85,2.45,'negra',{hojas:2,anchos:[1,1],travesanos:[]}],['V',6.6,7.35,1.85,2.45,'negra',{anchos:[1,1],travesanos:[]}],['A',5.25,7.75,.4,1.8,'alas']],
  [['V',.9,1.3,.4,2,'acero',{hojas:1}],['V',1.9,3.6,.75,2.05,'acero'],['V',5.5,7.6,.75,2.05,'acero'],['F',0,8.67,2.5,3.6,'cemento',0xd2d1cc],['A',3.9,5,-.05,.95,'rojizo']]],
 altillos:[[4.6,8.5,-11.5,-4.6,2,['bloque',0xe2ebdb]]],tanques:[[7.4,-6.2,2]]},
2212554303:{h:[4.45],ant:.1,m:[['panete',0x8b8e92]],techo:['eternit',0xa9a8a4],alero:[.85,.3,'eternit',0xa39f97],p:[
  [['F',0,1.35,0,.32,'tolete',0xcec0b3],['F',3.3,5,0,.32,'tolete',0xcec0b3],['P',1.45,3.2,2.25,'cafe',{color:0xb46c44,hojas:4,paso:.21,sombra:0x80482a,luz:[1.05,1.95,0,0,0x5c4636],orla:0xc9a58a}],['P',5.35,8.95,4,'vino',{color:0x91443e,hojas:2,paso:.2,sombra:0x5f2a26,largueros:[1.32,2.66]}],['A',3.55,4.6,.6,1.9,'rayon']]]},
2212554302:{h:[2.85,2.5,2.35],ant:.1,v:.45,m:[['co_salmon',0xe2d6cc],['co_salmon',0xf8efe4]],techo:['eternit',0xb9b5ac],alero:[.55,.32,'eternit',0x8f8c86],placas:{1:[CREMA,.24,.1]},p:[
  [['A',.22,.78,.45,2.05,'carta'],['L',1.05,5.35,2.4,{lamina:'ca_carnes',nevera:1,marco:BLANCO,hoja:1}],['A',5.75,6.55,.4,2.05,'carta'],['P',7.15,8.85,2.3,'crema',{hojas:2,color:0xcfc7b4}]],
  [['F',0,9.08,2.08,2.52,'panete',0xe4e2dc,.05],['V',.6,4.05,.6,2.08,'tres',{cortina:0xb5ab8c,caida:1,reja:{paso:.17,color:0xc9c0a2,grueso:.02,rieles:[0,.2,.5,.8,1]}}],['V',4.85,8.5,.45,2.08,'tres',{anchos:[.5,1.6,.5],cortina:0x9a9cae,caida:1,reja:{paso:.2,color:0xb9b6ac,grueso:.016,rieles:[0,.3,.65,1]}}],['A',.35,4.2,-.12,.6,'cerdito'],['A',4.3,9.05,-.12,1.2,'cerdito2']],
  [['V',.65,3.5,.5,1.95,'tres',{anchos:[.6,1.6,.9],travesanos:[.26,.8],alfeizar:null,cortina:0x9fb4ae,caida:.75}],['V',5.2,8.3,.5,1.95,'tres',{anchos:[.6,1.6,.9],travesanos:[.26,.8],alfeizar:null,cortina:0x9fb4ae,caida:.75}]]]},
2212554301:{h:[2.75,2.5,2.5],ant:1,v:.6,m:[['panete',0xc2b8a2],['panete',0xe6e0cf]],izq:['panete',0xcfd0cd],techo:['plancha',0xcdc9bf],placas:{1:[BLANCO,.18,.06],2:[BLANCO,.12,.04],3:[BLANCO,.12,.06]},p:[
  [['P',.6,3.5,2.35,'',{lamina:'g7'}],['P',4.1,5.05,2.2,'',{lamina:'p5'}],['V',5.8,8.3,.95,2.1,'barras']],
  [['V',.8,3.6,.75,2,'tres'],['V',5.4,8.2,.75,2,'tres']],
  [['V',.8,3.6,.75,2,'tres'],['V',5.4,8.2,.75,2,'tres']]],tanques:[[2.2,-6,0]]},
2212554300:{ring:[[-3888.5,-6837.3],[-3880,-6840],[-3875,-6827.1],[-3883.3,-6823.9]],h:[2.75,2.45,2.45,2.4],ant:.4,v:.5,m:[['tolete',0xdaeadd],['co_arena',0xf4e8de]],techo:['plancha',0xc6c2b8],placas:{1:[CEMENTO,.2,.05],2:[CEMENTO,.18,.05],3:[CEMENTO,.18,.05],4:[CEMENTO,.18,.05]},p:[
  [['P',.5,3.3,2.35,'',{lamina:'g3'}],['P',3.9,4.85,2.2,'',{lamina:'p4'}],['V',5.6,8.2,.95,2.1,'rombos']],
  [['V',.7,3.7,.7,1.95,'blanca'],['V',5.1,8.1,.7,1.95,'blanca']],[['V',.7,3.7,.7,1.95,'blanca'],['V',5.1,8.1,.7,1.95,'blanca']],[['V',.7,3.7,.7,1.95,'blanca'],['V',5.1,8.1,.7,1.95,'blanca']]],tanques:[[6.8,-7,0]]},
2212554299:{h:[2.75,2.5],ant:.75,v:.45,m:[['panete',0xa2746b],['quemado',0xe9f6e8]],techo:['eternit',0xb4b1aa],placas:{1:[BLANCO,.2,.05],2:[BLANCO,.24,.12]},p:[
  [['P',.5,1.45,2.2,'blanca'],['P',2,4.8,2.35,'blanca',{hojas:3}],['V',5.7,8.2,.95,2.1,'cuadros']],
  [['V',.7,4,.7,2,'blanca'],['V',5,8.3,.7,2,'blanca']]]},
2212554298:{h:[2.75,2.5,2.4],ant:.35,v:.5,m:[['tolete',0xc9c2b7],['co_arena',0xf0ded6]],techo:['plancha',0xbdb8ae],placas:{1:[0xb7ab92,.24,.05],2:[0xaba18c,.2,.07],3:[0xaba18c,.2,.07]},p:[
  [['F',0,9.12,0,.5,'panete',0x5f3a33],['P',.6,3.4,2.35,'crema',{hojas:3}],['P',4.1,5,2.2,'crema'],['V',5.7,7.9,.95,2.1,'barras']],
  [['V',.8,3.6,.62,2,'tres',{recerco:0xd2c8b2,cortina:0xd5d8d8,caida:.9}],['V',4.7,7.2,.62,2,'tres',{recerco:0xd2c8b2,cortina:0xd5d8d8,caida:.9}]],
  [['V',.8,3.6,.6,1.95,'tres',{recerco:0xd2c8b2}],['V',4.7,7.2,.6,1.95,'tres',{recerco:0xd2c8b2}]]]},
2212554297:{h:[2.7,2.5,2.5],ant:.3,v:.5,m:[['panete',0xa0665b],['panete',0xcb8a77]],junta:[0x8a5145,.3,.46],techo:['eternit',0xb9b7b2],placas:{2:[0x8d4638,.05,.015]},p:[
  [['A',.25,.75,1.05,1.6,'contador'],['P',.95,2.05,2.3,'blanca',{luz:[.9,2.05,2,0xe4e0d2,NEGRO]}],['P',2.15,4.75,2.3,'blanca',{hojas:2,luz:[.95,2.05,3,0xe4e0d2,NEGRO]}],['P',5.25,6.15,2.25,'blanca',{luz:[1.05,2,2,0xe4e0d2,NEGRO]}],['V',6.75,8.55,1.05,2.1,'barras',{hojas:1,cortina:0xe4e0d2,caida:1,reja:{paso:.22,color:NEGRO,grueso:.03,rieles:[0,1]}}]],
  [['V',.5,4.1,.72,2.05,'blanca'],['V',4.6,8.1,.72,2.05,'blanca'],['A',2.65,6.2,.02,.72,'matera']],
  [['V',.5,4.1,.72,2.05,'blanca'],['V',4.6,8.1,.72,2.05,'blanca'],['A',2.65,6.2,.02,.72,'matera2']]]},
2212554296:{h:[2.7,2.35],ant:.95,v:.45,m:[[['laja',2.7],0xc6d2e6],[['laja',2.7],0xe2eeff]],der:['bloque',0xe2ebdb],techo:['zinc',0xc9cbca],p:[
  [['P',.3,3.9,2.3,'negra',{hojas:3}],['P',4.4,5.25,2.2,'negra'],['V',5.9,7.8,.95,2.05,'negra',{reja:{paso:.12,color:NEGRO,grueso:.03,rieles:[0,1]}}],['A',5.35,6.6,0,.6,'cerquita']],
  [['V',1.4,3.8,.7,1.95,'negra',{cortina:0xc9c7c2,caida:.9}],['V',5.6,7.9,.7,1.95,'negra',{cortina:0xc9c7c2,caida:.9}],['F',0,9.02,2.35,3.3,'zinc',0xe6e9ec,.04]]],
 altillos:[[.3,4.2,-8.5,-2.2,1.5,['bloque',0xe2ebdb]],[5.2,8.8,-9.5,-4,2.1,['bloque',0xe2ebdb]]]},
2212554295:{h:[2.7,2.4,2.4],ant:.95,v:[.45,.6],m:[['panete',0xb9a98a],['panete',0xc9b893],['co_arena',0xe7dfcf]],izq:['bloque',0xe2ebdb],techo:['plancha',0xc4bfb4],placas:{1:[0xb5a582,.14,.04],2:[0x8f8674,.2,.1],3:[0xa89a80,.22,.2]},p:[
  [['V',.55,2.55,.95,2.05,'cuadros'],['P',3,3.85,2.2,'crema'],['P',4.25,5.1,2.2,'blanca'],['V',5.4,6.95,.95,2.05,'cuadros'],['P',7.2,8.8,2.45,'verde',{hojas:2}]],
  [['V',1.1,2.8,.75,1.95,'acero',{marco:0x55504a}],['V',3.9,4.6,.75,1.95,'acero',{marco:0x55504a,hojas:1}],['V',5.8,7.5,.75,1.95,'acero',{marco:0x55504a}]],
  [['V',1,2.7,.65,1.95,'dos',{cortina:0xdadad6,caida:1}],['V',4,5.4,.65,1.95,'dos',{cortina:0xdadad6,caida:1}],['V',6.5,7.9,.65,1.95,'dos',{cortina:0xdadad6,caida:1}],['F',0,8.95,2.45,3.35,'bloque',0xe2ebdb,.06]]]},
2212554294:{h:[3.5],ant:.15,m:[['cemento',0xc3c5bb]],techo:['zinc',0xa9b6c2],p:[
  [['F',0,9.08,2.55,3.65,'bloque',0xe2ebdb],['P',.5,3.9,2.45,'gris',{color:0x7f8a82,hojas:2}],['P',4.7,5.6,2.2,'cafe'],['V',6.6,8.2,1.2,2.1,'barras'],['A',.7,3.8,.35,1.9,'rayon2'],['A',5.8,8.8,.2,1,'rayon']]]},
2212554293:{h:[2.75,2.45],ant:.15,v:.5,m:[['tolete',0xd2ddcf],['quemado',0xe5f2e4]],izq:['bloque',0xe2ebdb],techo:['eternit',0xaaa69e],alero:[.5,.28,'zinc',0xd8dad8],placas:{1:[BLANCO,.2,.35]},p:[
  [['F',0,8.9,0,.55,'panete',0xcfcac0],['P',.5,3.2,2.35,'',{lamina:'c0'}],['P',3.8,4.7,2.2,'',{lamina:'p3'}],['P',5.4,8.2,2.35,'',{lamina:'g4'}]],
  [['V',.9,2.7,.75,2,'dos',{alfeizar:BLANCO}],['V',3.4,5.2,.75,2,'dos',{alfeizar:BLANCO}],['V',5.9,7.7,.75,2,'dos',{alfeizar:BLANCO}],['F',.7,7.95,.12,.66,'panete',0x9e6f66]]]},
2212554292:{h:[2.75,2.45],ant:.7,v:.4,m:[['tolete',0xd6cfc3],['co_arena',0xf0e0d2]],izq:['bloque',0xe2ebdb],techo:['zinc',0xf0f1ef],placas:{1:[CEMENTO,.18,.05]},p:[
  [['P',.6,3.4,2.35,'',{lamina:'g6'}],['V',4.2,6,.95,2.1,'cuadros'],['P',6.9,7.85,2.2,'',{lamina:'p1'}]],
  [['V',1.2,3.4,.75,2,'cafe'],['V',5.2,7.4,.75,2,'cafe']]]},
2212554291:{h:[2.85],ant:.55,m:[['pintado',0xe2e4d8]],techo:['eternit',0xb7b5ae],placas:{1:[0x6f8a72,.14,.05]},p:[
  [['F',0,8.8,0,.6,'panete',0x5f7a63],['P',.6,3.4,2.35,'verde',{hojas:2}],['V',4.1,5.7,.95,2.05,'rombos'],['P',6.6,7.5,2.2,'',{lamina:'p2'}]]]},
2212554290:{h:[2.75,2.45,2.45,2.4],ant:.35,v:.45,m:[['tableta',0xdde6da],['co_salmon',0xe3f2e2]],izq:['panete',0xc4bfb2],techo:['plancha',0xc6c2b8],placas:{1:[CREMA,.2,.05],2:[CREMA,.2,.05],3:[CREMA,.2,.05],4:[CREMA,.2,.08]},p:[
  [['P',.5,3.3,2.35,'',{lamina:'g0'}],['P',3.9,4.85,2.2,'',{lamina:'p0'}],['P',5.6,8.5,2.35,'',{lamina:'c0'}]],
  [['V',.8,4,.7,1.95,'blanca'],['V',5.2,8.4,.7,1.95,'blanca']],[['V',.8,4,.7,1.95,'blanca'],['V',5.2,8.4,.7,1.95,'blanca']],[['V',.8,4,.7,1.95,'blanca'],['V',5.2,8.4,.7,1.95,'blanca']]],tanques:[[7,-6,0]]},
2212083219:{h:[2.7,2.5,2.4],ant:.35,v:.45,m:[['panete',0xb4ac9a],['panete',0xe2d8bf]],techo:['zinc',0xc3c9cd],placas:{1:[0x7d4a3c,.22,.06],2:[0x7d4a3c,.16,.05],3:[0x7d4a3c,.2,.1]},p:[
  [['P',.5,3.3,2.3,'',{lamina:'g2'}],['P',4,4.95,2.15,'',{lamina:'p1'}],['V',5.8,8.3,.95,2.05,'barras']],
  [['V',.8,3.8,.72,2,'tres'],['V',5.1,8.1,.72,2,'tres']],[['V',.8,3.8,.7,1.95,'tres'],['V',5.1,8.1,.7,1.95,'tres']]]},
// Droguería de la esquina con la 55A: tableros verdes y mosaico de ladrillo en dos tonos.
2212083218:{h:[2.86,2.55],ant:1,v:.45,m:[['panete',0xc58e74],['panete',0xe2b597]],salpica:[0xb26a5b,0xecd2be],techo:['plancha',0xc2beb4],placas:{2:[0xb98a76,.1,.05]},p:[
  [['V',2.45,5.15,.68,2.2,'tres',{marco:0xf0efea,anchos:[.35,.35,1.1,.9,.35],cortina:0xd2d4d2,caida:.75}],['A',2.4,5.2,.63,2.25,'rejaAros']],
  [['F',0,2.88,-.02,3.55,'panete',0x6a9f77],['F',4.98,5.88,-.02,3.55,'panete',0x6a9f77],['V',2.95,4.92,.95,2.25,'tres',{anchos:[1.1,.45,.55],cortina:0xd9d8d2,caida:.6}],['V',5.95,6.95,.95,2.25,'tres',{anchos:[1],cortina:0xd9d8d2,caida:.6}],['A',3.25,7.3,-.04,.86,'evol']]],
 calle:{via:via55A,p:[
  [['L',.9,3.9,2.3,{lamina:'ca_estantes',marco:BLANCO}],['P',4.4,5.3,2.2,'blanca'],['V',6.2,8.6,.9,2.05,'barras'],['P',9.5,12.2,2.25,'',{lamina:'g0'}],['P',12.9,13.8,2.15,'',{lamina:'p0'}]],
  [['V',.3,1.5,.95,2.25,'tres',{anchos:[1],cortina:0xd9d8d2,caida:.6}],['F',1.6,2.5,-.02,3.55,'panete',0x6a9f77],['V',2.6,4.8,.95,2.25,'tres',{cortina:0xd9d8d2,caida:.6}],['F',4.9,8.3,-.02,3.55,'panete',0x6a9f77],['V',8.4,10.6,.95,2.25,'tres'],['F',10.7,14.7,-.02,3.55,'panete',0x6a9f77],['A',.25,4.6,-.04,.86,'evol']]]}},
// Costado norte, de la casa junto al parque a la 55A (izquierda = occidente).
2212554248:{h:[2.75],ant:.12,m:[['co_salmon',0xd8e8d8]],techo:['plancha',0xd8b4ac],placas:{1:[0xb8a888,.26,.55]},p:[
  [['F',0,8.04,0,.12,'cemento',0x9a968c],['V',1.1,3.1,.75,2.05,'rombos',{alfeizar:BLANCO}],['P',4.3,5.2,2.15,'verde',{color:0x274a35}],['P',5.7,7.8,2.3,'verde',{color:0x274a35,hojas:2}]]]},
2212554250:{h:[2.75,2.5,2.5,2.45],ant:.35,v:.35,m:[['co_salmon',0xe2d6ca],['co_salmon',0xf0e4d8]],der:['panete',0xdcdbdd],techo:['plancha',0xe2e0dc],placas:{1:[0x7a3c30,.08,.03]},p:[
  [['P',.5,3.2,2.35,'',{lamina:'g5'}],['V',4.1,5.7,.95,2.1,'rombos'],['P',6.5,7.45,2.15,'',{lamina:'p0'}]],
  ...[0,1,2].map(()=>[['A',.65,3.5,.42,2.2,'recerco'],['A',4.6,7.45,.42,2.2,'recerco'],['V',1.05,3.1,.7,2.05,'dos',{anchos:[.5,.8,.5]}],['V',5,7.05,.7,2.05,'dos',{anchos:[.5,.8,.5]}],['F',1.25,2.9,.02,.36,'panete',0xe6e2da],['F',5.2,6.85,.02,.36,'panete',0xe6e2da]])],tanques:[[2,-8,0]]},
2212554249:{h:[2.75,2.5,2.5,2.45],ant:.3,v:.5,m:[['co_salmon',0xd6e3d4],['panete',0xffffff]],techo:['eternit',0xb7b5b0],reja:{o:2.55,h:2.38,viga:.38,color:0x2a2d31,techo:['zinc',0x6b6f74],p:[['R',.12,3.9,{lamina:.35,paso:.2,grueso:.055,rieles:[0,1]}],['R',4,4.95,{lamina:.8,paso:.15,grueso:.045,rieles:[0,.5,1]}],['R',5.05,7.9,{lamina:.35,paso:.2,grueso:.055,rieles:[0,1]}]]},p:[
  [['V',.7,3,.7,1.95,'negra'],['P',4.1,5,2.15,'',{lamina:'p5'}],['V',5.6,7.6,.7,1.95,'negra']],
  ...[0,1,2].map(()=>[['V',1,3.75,.5,2.08,'negra',{anchos:[.9,1.1],travesanos:[.22],alfeizar:0x9c4a38}],['V',4.6,7.35,.5,2.08,'negra',{anchos:[1.1,.9],travesanos:[.22],alfeizar:0x9c4a38}],['F',.42,.68,.35,.62,'solid',0x6a6d70]])]},
2212554251:{h:[2.8,2.45,2.45,2.4],ant:.3,r:2.6,v:[.25,.62,.62],m:[['co_salmon',0xd2dfcf],['graniplast',0xbc7a72]],techo:['plancha',0xb9b2a8],reja:{o:0,h:2.42,viga:.38,color:OLIVA,techo:['eternit',0xa29c8e],p:[['R',.15,2.5,{lamina:.14,paso:.19,grueso:.05,rieles:[0,.5,1]}],['R',2.75,3.6,{lamina:.14,paso:.16,grueso:.04,rieles:[0,1]}],['R',3.85,7.85,{lamina:.14,paso:.19,grueso:.05,rieles:[0,.5,1],hojas:2}]]},p:[
  [['P',2.75,3.65,2.1,'',{lamina:'p5'}],['V',4.6,7.2,.8,2,'cafe']],
  ...[0,1,2].map(()=>[['F',.75,3.4,.05,2.32,'panete',0xf3dfba],['F',4.05,7.05,.05,2.32,'panete',0xf3dfba],['V',.82,3.33,.75,2.1,'amarilla',{anchos:[.4,.9,.4,.8]}],['V',4.12,6.98,.75,2.1,'amarilla']])],tanques:[[2.4,-8,0]]},
2212554252:{h:[4.1],ant:.7,m:[['cemento',0xa9a9a6]],izq:['bloque',0xe2ebdb],techo:['plancha',0xc6c1b6],marquesina:[.2,7.9,4.45,-1.2,2.5],p:[
  [['R',.35,6.5,2.35,{color:NEGRO,paso:.3,grueso:.03,rieles:[0,.5,1],hondo:2.2}],['F',.2,6.7,2.4,4.35,'solid',0x17181a,.07],['P',6.95,7.75,2.15,'gris',{color:0x4c5054}],['F',6.8,7.95,2.25,4.1,'cemento',0x85888b]]],
 altillos:[[.2,7.8,-16,-6.5,2.3,['bloque',0xe2ebdb],[['V',4.2,5.6,.8,1.9,'acero'],['V',6.1,7.4,.8,1.9,'dos']]],[.2,3.6,-6.5,-3.8,1.2,['tolete',0xe2d9cb]]],tanques:[[6.4,-5,0]]},
2212554253:{h:[3.35],ant:.15,m:[['panete',0xb27c77]],izq:['bloque',0xe2ebdb],techo:['eternit',0xb4b1a8],p:[
  [['P',.55,2.95,2.85,'azul',{hojas:2,paso:.26}],['V',3.6,4.55,1.15,1.95,'negra',{anchos:[1,1],travesanos:[]}],['V',5.05,6,1.15,1.95,'negra',{anchos:[1,1],travesanos:[]}],['F',0,7.97,0,.35,'panete',0x7c3a34]]],
 altillos:[[.4,7.4,-15,-8,1.9,['bloque',0xe2ebdb]]]},
2212554254:{h:[2.75,2.45],ant:.3,v:0,m:[['panete',0xa3a29b],['panete',0xadb0b0]],izq:['bloque',0xe2ebdb],techo:['plancha',0x57585a],alero:[.6,.1,'zinc',0x4c4e52],marquesina:[.2,7.7,2.72,0,.9],p:[
  [['F',4,7.7,0,.9,'panete',0xe6e5e0],['P',.4,3.6,2.4,'gris',{hojas:2}],['P',4.1,5.1,2.3,'gris',{color:0x77797a}],['P',5.4,7.6,2.4,'gris',{hojas:2}]],
  [['V',1,3.2,.85,2.05,'acero'],['V',4.7,6.9,.85,2.05,'acero'],['F',0,7.91,.05,.72,'panete',0x8f9597]]]},
2212554255:{h:[2.4],ant:.1,m:[['tolete',0xd7d2c6]],techo:['eternit',0xa6a39b],p:[[['P',.25,1.1,2.05,'verde'],['V',1.4,2.25,1,1.8,'negra',{anchos:[1,1],travesanos:[]}]]]},
2212554256:{h:[2.8,2.45],ant:.35,v:.2,m:[['panete',0x8f918f],['co_arena',0xf4e2cc]],der:['quemado',0xedf0da],techo:['zinc',0xf0f0ec],placas:{1:[CEMENTO,.16,.04],2:[0xb0a898,.14,.05]},marquesina:[.1,7.9,2.72,0,.36],p:[
  [['P',.4,2.9,2.35,'',{lamina:'c0'}],['P',3.4,4.3,2.2,'',{lamina:'p4'}],['P',4.9,7.6,2.35,'',{lamina:'c4'}],['A',5.1,7.4,.4,1.7,'rayon']],
  [['V',.5,1.7,.7,2,'tres',{anchos:[1,1]}],['V',2.1,3.3,.7,2,'tres',{anchos:[1,1]}],['V',4.3,5.6,.6,2.1,'tres',{anchos:[1,1]}],['V',6,7.3,.6,2.1,'tres',{anchos:[1,1]}]]]},
2212554257:{h:[2.75,2.45,2.4],ant:.35,v:.35,m:[['panete',0xdcd3bb],['panete',0xaebaa4]],der:['panete',0xa0ac96],techo:['eternit',0xb2afa6],placas:{1:[BLANCO,.18,.05],2:[BLANCO,.14,.05]},p:[
  [['P',.6,3.4,2.35,'',{lamina:'g1'}],['P',4,4.95,2.2,'',{lamina:'p1'}],['V',5.6,7.3,.95,2.1,'cuadros']],
  [['V',.8,3.4,.75,2,'tres'],['V',4.6,7.2,.75,2,'tres']],[['V',.8,3.4,.7,1.95,'tres'],['V',4.6,7.2,.7,1.95,'tres']]]},
2212554258:{h:[2.75,2.5],ant:.8,v:.4,m:[['quemado',0xe5f2e4],['co_salmon',0xe5f4e4]],techo:['zinc',0xc3c9cc],placas:{1:[BLANCO,.2,.06],2:[BLANCO,.16,.06]},p:[
  [['F',.15,.55,0,2.6,'panete',BLANCO],['F',3.75,4.15,0,2.6,'panete',BLANCO],['F',7.55,7.95,0,2.6,'panete',BLANCO],['P',.75,3.55,2.35,'',{lamina:'g0'}],['P',4.4,5.3,2.2,'',{lamina:'p0'}],['V',5.7,7.3,.95,2.1,'rombos']],
  [['V',.8,3.6,.72,2,'blanca'],['V',4.7,7.5,.05,2.1,'tres',{alfeizar:null}],['K',4.4,7.8,.7]]]},
2212083208:{h:[2.75,2.45],ant:.6,v:0,m:[['panete',0xcfc4a8],['co_salmon',0xedeada]],techo:['plancha',0x9a5a52],placas:{1:[CEMENTO,.2,.06],2:[0x7a3c34,.2,.1]},p:[
  [['P',.5,3.6,2.35,'',{lamina:'c0'}],['B',.3,4.4,2.36,2.5,1,0xe2912a],['P',4.6,5.5,2.2,'',{lamina:'p3'}],['P',6,7.9,2.35,'',{lamina:'c2'}]],
  [['V',.9,3.5,.75,2,'tres'],['V',4.8,7.4,.75,2,'tres']]]},
2212083209:{h:[2.75,2.45,2.4],ant:.35,r:3,v:.45,m:[['tolete',0xd6cdc1],['quemado',0xedeedf]],techo:['eternit',0xb5b2ab],reja:{o:0,h:2.4,viga:.24,color:0xd9d7d0,techo:['zinc',0xd8dcdc],p:[['R',.15,3.9,{paso:.14,grueso:.022,rieles:[0,.4,.6,1],puntas:0}],['R',4.1,5,{paso:.13,grueso:.022,rieles:[0,.5,1],lamina:.7}],['R',5.2,7.6,{paso:.14,grueso:.022,rieles:[0,.4,.6,1]}]]},placas:{1:[CEMENTO,.18,.05],2:[CEMENTO,.18,.05]},p:[
  [['P',4.1,5,2.1,'',{lamina:'p3'}],['V',.8,3.2,.85,2,'cafe']],
  [['V',.7,3.5,.72,2,'blanca'],['V',4.4,7.2,.72,2,'blanca']],[['V',.7,3.5,.7,1.95,'blanca'],['V',4.4,7.2,.7,1.95,'blanca']]]},
2212083210:{h:[2.85,2.5,2.5,2.4],ant:.35,v:.2,m:[['tableta',0xdae6da],['panete',0xa67a70]],techo:['zinc',0xf0f1ee],placas:{1:[BLANCO,.22,.06],2:[BLANCO,.2,.06],3:[BLANCO,.2,.06],4:[BLANCO,.2,.12]},p:[
  [['P',.6,3.4,2.4,'',{lamina:'c0'}],['P',4.1,5.05,2.2,'',{lamina:'p0'}],['P',5.8,8.9,2.4,'',{lamina:'g0'}]],
  ...[0,1,2].map(()=>[['V',.8,4,.7,2,'blanca'],['V',5.3,8.6,.7,2,'blanca']])],
 calle:{via:via55A,p:[
  [['P',.9,3.6,2.4,'',{lamina:'g1'}],['P',4.3,5.2,2.2,'',{lamina:'p1'}],['V',6.2,8.4,.95,2.1,'barras'],['V',9.6,11.8,.95,2.1,'barras'],['P',13,15.7,2.4,'',{lamina:'c0'}],['P',16.8,19.6,2.4,'',{lamina:'c0'}]],
  ...[0,1,2].map(()=>[['V',1,4,.7,2,'blanca'],['V',6,9,.7,2,'blanca'],['V',11.4,14.4,.7,2,'blanca'],['V',16.4,19.4,.7,2,'blanca']])]},tanques:[[3,-9,0]]}
}
const mios=new Set(Object.keys(fichas).map(Number))
export const sustituye=(id,celda,n)=>n!==0&&mios.has(id)

// --- Ayudantes ---
const igual=(p,q)=>dist(p,q)<.06
// Lienzo que además acepta la piel con escala, ['tableta',.5]: la misma textura con las piezas al doble.
const lienzo=(k,A,B,piso)=>{
 const f=k.lienzo(A,B,{piso}),lisa=f.cara;f.k=k
 f.cara=(m,c,a,e,l,h,o=0)=>{
  if(!Array.isArray(m))return lisa(m,c,a,e,l,h,o)
  if(e-a<.004||h-l<.004)return
  const [capa,E,fam='']=pieles[m[0]],K=capa*128+64,t=m[1]/E
  k.b.face('pielPopular'+fam,[f.P(e,l,o),f.P(e,h,o),f.P(a,h,o),f.P(a,l,o)],c,[K+e*t,l*t,K+e*t,h*t,K+a*t,h*t,K+a*t,l*t])
 }
 return f
}
// Mancha ovalada y trazo grueso, para dibujos de aviso y de muro.
const ovalo=(f,s,y,rs,ry,color,o,N=10,g=0)=>{const p=i=>f.P(s+rs*cos(g+i*2*PI/N),y+ry*sin(g+i*2*PI/N),o),c=f.P(s,y,o);for(let i=0;i<N;i+=2)f.b.face('solid',[c,p(i),p(i+1),p(i+2)],color)}
const trazo=(f,q,g,color,o)=>{for(let i=1;i<q.length;i++){const [a,b]=q[i-1],[c,d]=q[i],l=Math.hypot(c-a,d-b)||1,u=-(d-b)/l*g/2,v=(c-a)/l*g/2;f.b.face('solid',[f.P(a-u,b-v,o),f.P(c-u,d-v,o),f.P(c+u,d+v,o),f.P(a+u,b+v,o)],color)}}
const enredo=(a,e,l,h,w,g)=>Array.from({length:22},(_,i)=>{const t=i/21;return [a+(e-a)*(.08+.84*t+.1*sin(i*w)),(l+h)/2+(h-l)*.46*sin(i*w*.5+g)*cos(i*.31+g)]})
const aro=(f,s,y,r,g,color,o,N=8)=>{for(let i=0;i<N;i++){const a=i*2*PI/N,e=a+2*PI/N,p=(t,R)=>f.P(s+R*cos(t),y+R*sin(t),o);f.b.face('solid',[p(a,r-g),p(a,r+g),p(e,r+g),p(e,r-g)],color)}}
// A las letras de la calle les falta la Í: va como I con su tilde aparte.
const rotulo=(f,texto,s,y,alto,color,q={})=>{
 const liso=texto.replace('Í','I'),i=texto.indexOf('Í'),sep=q.sep??.14;f.texto(liso,s,y,alto,color,q);if(i<0||f.n<2)return
 const x=s+(anchoLetras(liso.slice(0,i),sep)+sep+.09-anchoLetras(liso,sep)/2)*alto;trazo(f,[[x-.03*alto,y+1.09*alto],[x+.1*alto,y+1.28*alto]],.12*alto,color,q.o)
}
const cerdo=(f,s,y,r,o)=>{const c=0xf0a9a8,d=0xd98a8c;ovalo(f,s-r*.75,y+r*.75,r*.35,r*.4,d,o);ovalo(f,s+r*.75,y+r*.75,r*.35,r*.4,d,o);ovalo(f,s,y,r,r*.92,c,o+.012);ovalo(f,s,y-r*.22,r*.45,r*.32,d,o+.024);for(const e of [-1,1]){ovalo(f,s+e*r*.38,y+r*.25,r*.12,r*.14,NEGRO,o+.024,6);ovalo(f,s+e*r*.16,y-r*.22,r*.07,r*.12,0x8a4a4c,o+.036,6)}}
const tablero=(f,a,e,l,h,o,sale,color)=>f.caja('solid',color,a,e,l,h,o,o+sale)

// Avisos y dibujos. Sólo llevan lo que se lee en las fotos; lo ilegible queda en manchas.
const dibujos={
 cerdito(f,a,e,l,h,o){
  tablero(f,a,e,l,h,o,.16,0xa8201c);if(f.n<2)return;const p=o+.175,W=e-a,m=(a+e)/2
  f.cara('solid',0xc93a22,a+.05,e-.05,l+.27,h-.04,p);f.cara('solid',0x2a1512,a+.05,e-.05,l+.03,l+.27,p)
  rotulo(f,'EL',a+W*.1,l+.48,.19,0xfff6ea,{o:p+.014});rotulo(f,'CERDITO',a+W*.2,l+.3,.15,0xffdf4a,{o:p+.014});rotulo(f,'TIBANENSE',a+W*.73,l+.35,.23,0xffc24a,{o:p+.014,grueso:.18})
  cerdo(f,a+W*.45,l+.5,.13,p+.014);rotulo(f,'CARNE DE CERDO RICA Y NUTRITIVA',m,l+.17,.075,0xffffff,{o:p+.014});rotulo(f,'ESPECIALISTAS EN CARNE DE CERDO',m,l+.06,.06,0xf2d9a0,{o:p+.014})
 },
 cerdito2(f,a,e,l,h,o){
  tablero(f,a,e,l,h,o,.2,0x2c1c16);const p=o+.215,W=e-a,H=h-l,m=(a+e)/2
  if(f.n<2){f.cara('solid',0xee9030,a+.04,e-.04,l+H*.48,h-.03,p);return}
  f.cara('solid',0xf2a531,a+.04,e-.04,l+H*.62,h-.03,p);f.cara('solid',0xe0702a,a+.04,e-.04,l+H*.48,l+H*.62,p)
  // Tres platos: hoja verde, carne y tajadas claras.
  for(const [t,c] of [[.17,0x8a4326],[.5,0xf0e2b8],[.83,0x7a2f22]]){const s=a+W*t;trazo(f,[[s-W*.14,l+H*.36],[s+W*.13,l+H*.42]],H*.24,0xc4cf62,p+.014);ovalo(f,s,l+H*.42,W*.085,H*.12,c,p+.028,8);trazo(f,[[s-W*.07,l+H*.4],[s+W*.06,l+H*.5]],.035,0xf4d9a4,p+.042)}
  rotulo(f,'EL',a+W*.3,l+H*.8,.22,0xffffff,{o:p+.014});rotulo(f,'CERDITO',a+W*.34,l+H*.64,.18,0x3a1a10,{o:p+.014});cerdo(f,a+W*.53,l+H*.8,.16,p+.014)
  rotulo(f,'TIBANENSE',a+W*.79,l+H*.74,.25,0x3a1a10,{o:p+.014,grueso:.18});rotulo(f,'CARNE DE CERDO RICA Y NUTRITIVA',a+W*.68,l+H*.6,.07,0xffffff,{o:p+.014});rotulo(f,'PEDIDOS',m,l+.06,.19,0xffd23a,{o:p+.014})
 },
 carta(f,a,e,l,h,o){f.cara('solid',0xe9a02c,a,e,l,h,o+.03);if(f.n<2)return;f.cara('solid',0xd8622a,a+.03,e-.03,h-.3,h-.04,o+.044);for(let y=h-.42,i=0;y>l+.1;y-=.11,i++)f.cara('solid',0x5a2a18,a+.07,e-.09-(i*37%5)*.03,y,y+.045,o+.044)},
 evol(f,a,e,l,h,o){
  tablero(f,a,e,l,h,o,.2,0x3560b2);if(f.n<2)return;const p=o+.216,H=h-l,W=e-a,s=a+.55,y=l+H*.6,x=a+W*.6
  f.cara('solid',0xf0f1f2,a+.01,e-.01,l+.01,l+.045,p)
  for(const [i,j] of [[-1,0],[1,0],[0,-1],[0,1]]){ovalo(f,s+i*.17,y+j*.14,.17,.15,0xf2f3f4,p);ovalo(f,s+i*.17,y+j*.14,.13,.11,0x15181c,p+.012)}
  f.cara('solid',0xf2f3f4,s-.085,s+.085,y-.25,y+.25,p+.024);f.cara('solid',0xf2f3f4,s-.26,s+.26,y-.085,y+.085,p+.024);f.cara('solid',0xd8322c,s-.055,s+.055,y-.17,y+.17,p+.036);f.cara('solid',0xd8322c,s-.18,s+.18,y-.055,y+.055,p+.036)
  trazo(f,[[a+.1,l+.17],[a+.3,l+.17],[a+.36,l+.27],[a+.43,l+.08],[a+.5,l+.17],[a+.8,l+.17],[a+.86,l+.28],[a+.93,l+.09],[a+1,l+.17],[a+1.4,l+.17]],.016,0xeef2f6,p+.014)
  rotulo(f,'DROGUERÍAS',x-W*.13,l+H*.77,.13,0xf2f3f4,{o:p+.014});rotulo(f,'EVOLPHARMA',x+.1,l+H*.34,.33,0xf2f3f4,{o:p+.014,grueso:.19})
  f.cara('solid',0xd8322c,x-W*.23,x+W*.33,l+.09,l+.24,p+.014);rotulo(f,'TRABAJAMOS POR SU BIENESTAR',x+W*.05,l+.125,.08,0xffffff,{o:p+.028})
 },
 // El aviso azul de la esquina de la 54C no se alcanza a leer.
 difuso(f,a,e,l,h,o){tablero(f,a,e,l,h,o,.12,0x33479c);if(f.n<2)return;const p=o+.135,W=e-a
  for(const [t,c] of [[.5,0x4a72b8],[.6,0x6fa3c4],[.7,0x9cbccb],[.8,0xd2a8bb]])f.cara('solid',c,a+W*t,t>.75?e-.03:a+W*(t+.1),l+.03,h-.03,p)
  for(const [t,y,r] of [[.88,.55,.16],[.93,.25,.13],[.84,.2,.1]])aro(f,a+W*t,l+y,r,.022,0xc75a78,p+.014)
  for(const t of [.04,.13,.22,.31])f.cara('solid',0xd9dff0,a+W*t,a+W*(t+.06),h-.34,h-.12,p);f.cara('solid',0xb7c2e4,a+W*.04,a+W*.38,l+.3,l+.35,p);f.cara('solid',0xb7c2e4,a+W*.04,a+W*.34,l+.12,l+.21,p)},
 redondo(f,a,e,l,h,o){tablero(f,a,e,l,h,o,.07,0xc9c9cc);if(f.n<2)return;const s=(a+e)/2+.15,y=(l+h)/2;ovalo(f,s,y,.25,.25,0x33353c,o+.085);ovalo(f,s,y,.17,.17,0xd6d6da,o+.1);trazo(f,[[s-.1,y-.03],[s,y+.06],[s+.11,y-.02]],.05,0x33353c,o+.115)},
 rojizo(f,a,e,l,h,o){tablero(f,a,e,l,h,o,.14,0xc23a26);if(f.n<2)return;const p=o+.155,H=h-l;f.cara('solid',0xe8a04a,a+.06,e-.06,l+H*.42,l+H*.66,p);f.cara('solid',0xe06a3a,a+.06,e-.06,l+H*.72,h-.06,p);f.cara('solid',0xead9d0,a+.06,e-.06,l+.05,l+H*.24,p)},
 calcomanias(f,a,e,l,h,o){if(f.n<2)return;const R=azar(307);for(let i=0;i<9;i++){const s=a+.1+R()*(e-a-.35),y=l+R()*(h-l-.25);f.cara('solid',[0xd8d6cc,0x5a6d8c,0xc9b46a,0x3a3f48][i%4],s,s+.12+R()*.14,y,y+.12+R()*.14,o+.035)}},
 // Mural de alas: plumas largas de colores, anchas arriba y en gotas abajo, con filo oscuro y corona naranja.
 alas(f,a,e,l,h,o){if(!f.n)return
  const m=(a+e)/2,W=(e-a)/2,H=h-l,C=[0x2f57b8,0xd6402f,0xe8952c,0x2f9a56,0x6d3a96,0x3d8fc9,0xd65a2a,0x23407f],N=f.n===2?6:3,M=f.n===2?7:3,R=azar(166),pie=[.1,0,.12,.03,.22,.36]
  const w=t=>W*(t<.6?.5+.8*t:.98*max(.12,1-((t-.6)/.46)**2)**.5)
  for(const d of [-1,1]){
   const q=(p,c,z)=>f.b.face('solid',(d>0?p:[...p].reverse()).map(([u,t])=>f.P(m+d*(.04+u*(w(t)-.04)),l+H*t,o+z)),c)
   for(let i=0;i<8;i++){const t=.36+i*.08,T=t+.08;q([[1.09,t],[1.09,T],[0,T],[0,t]],0x202228,.014)}
   q([[.98,1],[.55,1.07],[.12,1.02],[.1,.99]],0xe8952c,.014)
   for(let i=0;i<N;i++){const p0=pie[floor(i*6/N)],x=i/N,X=(i+1)/N;q([[X+.01,p0+.05],[X+.01,.37],[x,.37],[x+.4/N,p0-.03]],0x202228,.015);for(let j=0;j<M;j++){const t=p0+(1-p0)*(j+.06)/M,T=p0+(1-p0)*(j+1-.06)/M,g=(R()-.5)*.05;q([[X-.02,t+g],[X-.02,min(1,T-g)],[x+.02,min(1,T+g)],[x+.02,t-g]],C[floor(R()*8)],.028)}}
  }},
 // Rayones abstractos: una curva que se enreda, sin letras.
 rayon(f,a,e,l,h,o){if(f.n===2)trazo(f,enredo(a,e,l,h,1.9,.4),.03,0x55595c,o+.03)},
 rayon2(f,a,e,l,h,o){if(f.n<2)return;const m=a+(e-a)*.55;trazo(f,enredo(a,m,l,h,1.7,.2),.15,0x6f927c,o+.034);trazo(f,enredo(a,m,l,h,1.7,.2),.04,0xc9d2c4,o+.048);trazo(f,enredo(m-.2,e,l,h-.2,2.2,1.1),.12,0x8c8099,o+.036)},
 contador(f,a,e,l,h,o){f.caja('solid',0xc9c6bb,a,e,l,h,o,o+.05);if(f.n===2)for(const [x,y] of [[.1,.3],[.28,.3],[.1,.08],[.28,.08]])f.cara('solid',0x5b5f60,a+x,a+x+.12,l+y,l+y+.16,o+.063)},
 matera(f,a,e,l,h,o){matera(f,a,e,l,h,o,1)},matera2(f,a,e,l,h,o){matera(f,a,e,l,h,o,0)},
 cerquita(f,a,e,l,h,o){if(f.n===2)f.reja(a,e,l,h,{o:o+.35,color:NEGRO,paso:.14,grueso:.018})},
 // Marco de ladrillo que sobresale, con escalones abajo.
 recerco(f,a,e,l,h,o){const c=0xdccfc2;if(f.n<2){f.cara('co_salmon',c,a,e,l,h,o+.02);return}
  for(const [x,X,y,Y] of [[a,a+.36,l+.3,h],[e-.36,e,l+.3,h],[a+.12,a+.36,l+.12,l+.3],[e-.36,e-.12,l+.12,l+.3],[a,e,h-.12,h]])f.caja('co_salmon',c,x,X,y,Y,o,o+.11)},
 // Reja blanca de barrotes con una fila de aros arriba y otra abajo.
 rejaAros(f,a,e,l,h,o){if(!f.n)return;const c=0xeeede8,p=.24;f.reja(a,e,l,h,{o:o+.1,color:c,paso:p,grueso:.024,rieles:[0,.18,.82,1]});if(f.n<2)return
  const N=round((e-a)/p);for(let i=0;i<N;i++)for(const y of [l+(h-l)*.09,h-(h-l)*.09])aro(f,a+(e-a)*(i+.5)/N,y,.1,.009,c,o+.112,8)}
}
// Matera en canal, más angosta abajo, con flores si las tiene.
function matera(f,a,e,l,h,o,flor){
 const p=(s,y,z)=>f.P(s,y,z),d=.34,c=0x26292c,q=[[a,h,o+d],[e,h,o+d],[e-.45,l,o+.12],[a+.45,l,o+.12]].map(v=>p(...v)),[A,B,C,D]=q,b=f.b
 b.face('solid',[C,B,A,D],c);if(!f.n)return
 const A0=p(a,h,o),B0=p(e,h,o),C0=p(e-.45,l,o),D0=p(a+.45,l,o);b.face('solid',[D0,D,A,A0],0x1b1d20);b.face('solid',[C,C0,B0,B],0x1b1d20);b.face('solid',[B,B0,A0,A],0x3d3a30)
 if(f.n<2)return
 f.caja('solid',0xd9d6cc,a-.04,e+.04,h-.035,h+.02,o+d-.04,o+d+.03,{bajo:false})
 const R=azar(round(a*70+l*9));if(flor)for(let s=a+.2;s<e-.2;s+=.26){const y=h+R()*.12;ovalo(f,s,y,.16,.12,0x47683a,o+.2+R()*.12,6,R()*3);if(R()<.6)ovalo(f,s+.05,y+.05,.05,.045,0xd23a34,o+.36,6)}
}
// Luz de puerta: cuadro oscuro con barrotes del color de la hoja.
const luces=(f,a,e,l,h,N,barra,fondo,o,marco)=>{f.cara('solid',marco??(N&&f.n<2?0x8f8f8a:fondo),a,e,l,h,o);if(!N)f.vidrio(a+.03,e-.03,l+.03,h-.03,o+.008,.3);if(N&&f.n===2){const w=(e-a-.12)/N;for(let i=0;i<N;i++)f.cara('solid',barra,a+.06+w*i+.025,a+.06+w*(i+1)-.025,l+.08,h-.06,o+.02)}}

// Placa o cubierta de un lote, con la textura medida desde su fachada: las canales van de la calle al fondo.
function techar(k,f,r,[m,color],y){
 const [capa,E,fam='']=pieles[m],K=capa*128+64,uv=([x,z])=>{const X=x-f.A[0],Z=z-f.A[1];return [K+(X*f.u+Z*f.v)/E,(Z*f.u-X*f.v)/E]}
 for(const t of k.T.ShapeUtils.triangulateShape(r.map(([x,z])=>new k.T.Vector2(x,z)),[])){
  let q=t.map(i=>r[i]);if((q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])>0)q=q.reverse()
  k.b.face('pielPopular'+fam,q.map(([x,z])=>[x,f.piso+y-k.altura(x,z),z]),color,q.flatMap(uv))
 }
}
// Lo que cuelga de un piso. y: cota de su placa; o: plano de la fachada.
const pon={
 V(f,[,a,e,l,h,tipo,mas],y,o){
  const t={...VENTANAS[tipo],...mas},n=f.n,hondo=n===2?.1:0;l+=y;h+=y
  if(n===2)f.jambas('solid',t.recerco??0x9d968a,a,e,l,h,hondo,o)
  if(n===1){if(t.anchos?.length>3)t.anchos=[1,1,1];t.travesanos=[];if(t.reja)t.reja={...t.reja,paso:.3,tipo:'barras'}}
  f.ventana(a,e,l,h,{...t,o:o-hondo+.02})
  // A media distancia la cortina es un solo cuadro: el color de la casa no cambia al acercarse.
  if(n===1&&t.cortina&&t.caida>.5)f.cara('solid',t.cortina,a+.1,e-.1,h-(h-l)*t.caida+.05,h-.08,o+.045)
  if(n===2){if(t.recerco)for(const q of [[a-.14,a,l-.1,h+.14],[e,e+.14,l-.1,h+.14],[a,e,h,h+.14]])f.caja('solid',t.recerco,...q,o,o+.05);if(t.alfeizar)f.caja('solid',t.alfeizar,a-.07,e+.07,l-.09,l,o,o+.1)}
 },
 P(f,[,a,e,h,tipo,mas],y,o){
  const t={...PUERTAS[tipo],...mas},n=f.n,hondo=n===2?.12:0,p=o-hondo+.02;h+=y
  if(n===2)f.jambas('solid',0x6d675e,a,e,y,h,hondo,o)
  if(t.lamina){f.lamina(t.lamina,(a+e)/2,y,e-a,h-y,p,t.color);return}
  const N=t.hojas??1,w=(e-a)/N;f.porton(a,e,y,h,{...t,hojas:N,o:p})
  if(t.largueros)for(const z of t.largueros)f.cara('solid',t.sombra,a,e,y+z-.035,y+z+.035,p+.02)
  if(t.luz&&n){const [l,H,b,c,g]=t.luz;for(let i=0;i<N;i++){const m=t.orla?.3:.12,s=a+w*i+w*m,S=a+w*(i+1)-w*m;luces(f,s,S,y+l,y+H,b,c,g,p+.024,t.orla)}}
  if(n===2)f.cara('solid',0x2b2d2f,e-w+.07,e-w+.11,y+.95,y+1.1,p+.03)
 },
 // Garaje a la vista detrás de su reja.
 R(f,[,a,e,h,t],y,o){const n=f.n;h+=y;if(n===2){const g=t.hondo??1.2;f.jambas('solid',0x4a4640,a,e,y,h,g,o);f.cara('cemento',0x6e6a62,a,e,y,h,o-g)}else f.cara('solid',0x2e2c2a,a,e,y,h,o+.012);f.reja(a,e,y,h,{...t,o:o+(n===2?-.05:.04)})},
 // Local abierto: cuarto de un metro con su surtido al fondo.
 L(f,[,a,e,h,t],y,o){
  const n=f.n,g=1;h+=y
  if(n<2){f.lamina(t.lamina,(a+e)/2,y,e-a,h-y,o+.02,0xb0b0b0);if(t.toldo)f.hoja('solid',t.toldo,a-.1,e+.1,o,h+.36,o+.7,h+.12);return}
  f.jambas('solid',0x77736a,a,e,y,h,g,o);f.lamina(t.lamina,(a+e)/2,y,e-a,h-y,o-g,0xc9c4bc)
  if(t.marco)for(const s of [a,e-.07])f.caja('solid',t.marco,s,s+.07,y,h,o-.1,o+.03)
  if(t.hoja){f.caja('solid',BLANCO,a+.1,a+1,y,h-.05,o-.75,o-.7);luces(f,a+.18,a+.92,y+1,h-.2,6,BLANCO,NEGRO,o-.688)}
  // Nevera de carnes con el frente en franjas y vidrio inclinado.
  if(t.nevera){const s=e-2.3,S=e-.35;f.caja('solid',0x1d1a19,s,S,y,y+.72,o-.95,o-.3);f.cara('solid',0xe0a02a,s+.03,S-.03,y+.42,y+.62,o-.288);f.cara('solid',0xc8482a,s+.03,S-.03,y+.2,y+.3,o-.288);f.hoja('solid',0xb0524a,s+.05,S-.05,o-.9,y+.95,o-.4,y+.74);f.b.face('glass',[f.P(S,y+.72,o-.3),f.P(S,y+1.25,o-.62),f.P(s,y+1.25,o-.62),f.P(s,y+.72,o-.3)],0x8a9a9c);f.caja('solid',0x2a2624,s,S,y+1.25,y+1.3,o-.95,o-.6)}
  if(t.toldo)f.hoja('solid',t.toldo,a-.1,e+.1,o,h+.36,o+.7,h+.12)
 },
 F(f,[,a,e,l,h,m,c,sale=.016],y,o,huecos){const v=f.n===2?huecos:[];f.muro(m,c,a,min(e,f.S1??f.L),y+l,y+h,v,o+sale);if(sale>.03&&f.n)f.hoja(m,c,a,min(e,f.S1??f.L),o,y+h,o+sale,y+h)},
 B(f,[,a,e,l,h,sale,c,m='solid'],y,o){f.caja(m,c,a,e,y+l,y+h,o,o+sale)},
 // Balcón: placa y baranda por los tres lados.
 K(f,[,a,e,sale,color=BLANCO],y,o){f.caja('panete',0xcfcabf,a,e,y-.16,y+.02,o,o+sale);const h=y+.95;f.reja(a,e,y+.02,h,{o:o+sale-.04,color,paso:.13,grueso:.02,rieles:[0,1]});if(f.n===2)for(const [A,B] of [[[a+.03,o],[a+.03,o+sale-.04]],[[e-.03,o+sale-.04],[e-.03,o]]]){const g=f.k.lienzo(f.punto(...A),f.punto(...B),{piso:f.piso});g.reja(0,g.L,y+.02,h,{o:0,color,paso:.13,grueso:.02,rieles:[0,1]})}},
 A(f,[,a,e,l,h,nombre],y,o){dibujos[nombre](f,a,e,y+l,y+h,o)}
}
const ABRE=new Set(['V','P','R','L'])
const hueco=(q,y)=>q[0]==='V'?[q[1],q[2],y+q[3],y+q[4]]:[q[1],q[2],y,y+q[3]]
// Una fachada completa. Y: cota de cada placa; O: plano de cada piso; x0 y x1: cuánto se estira el voladizo en las puntas de esquina.
function* fachada(k,f,c,p,Y,O,x0=0,x1=0){
 const n=k.n,L=f.L,J=Y.length-2,fondo=-(c.r??0)
 for(let j=0;j<=J;j++){
  const o=O[j],a=o>0?-x0*o:0,e=o>0?L+x1*o:L,y=Y[j],[m,color]=c.m[min(j,c.m.length-1)],alto=j===J?Y[j+1]+c.ant:Y[j+1],
   // Si la calle de la esquina sube o baja, cada puerta arranca de su pedazo de andén.
   cota=q=>j||!c.enCuesta?y:k.altura(...f.punto((q[1]+q[2])/2))+.3-f.piso,huecos=n===2?p[j].filter(q=>ABRE.has(q[0])).map(q=>hueco(q,cota(q))):[]
  f.S1=e;f.muro(m,color,a,e,j?y:-.7,alto,huecos,o)
  // Mosaico de dos tonos: juntas claras y piezas rojas salteadas.
  if(c.salpica&&n){const R=azar(j*31+round(L*10)),[rojo,junta]=c.salpica,libre=[...p[j].filter(q=>ABRE.has(q[0])).map(q=>hueco(q,cota(q))),...p[j].filter(q=>q[0]==='F').map(q=>[q[1],q[2],y+q[3],y+q[4]])],D=n===2?.165:.5,A=n===2?.3:.9
   for(let z=y+D,i=0;z<alto;z+=D,i++){if(n===2)f.muro('solid',junta,a,e,z-.007,z+.007,libre,o+.012);for(let s=a+.03+(i*.37%1)*A*3;s<e-A;s+=A*3*(R()<.12?.5:1))if(!libre.some(([q,Q,l,h])=>s+A/2>q&&s<Q&&z>l&&z-D<h))f.cara('solid',rojo,s,s+A/2,z-D+.01,z-.01,o+.012)}}
  // Enchape de tableta grande: sólo sus juntas.
  if(c.junta&&n===2){const [color,D,A]=c.junta;for(let z=y+D;z<alto-.05;z+=D)f.muro('solid',color,a,e,z-.008,z+.008,huecos,o+.012);for(let s=a+A;s<e-.05;s+=A)f.muro('solid',color,s-.007,s+.007,max(y,0),alto,huecos,o+.013)}
  // Costados y panza del voladizo, desde el plano de abajo.
  const o0=j?O[j-1]:fondo
  if(j&&o>o0+.02)f.hoja('cemento',0x9a958b,e,a,o0,y,o,y)
  if(j&&o>fondo+.02){const [mv,cv]=c.vuelta?['panete',c.vuelta]:[m,color];if(!x0){const g=lienzo(k,f.punto(0,fondo),f.punto(0,o),f.piso);g.cara(mv,cv,0,g.L,y,alto)}if(!x1){const g=lienzo(k,f.punto(L,o),f.punto(L,fondo),f.piso);g.cara(mv,cv,0,g.L,y,alto)}}
  for(const q of p[j]){pon[q[0]](f,q,cota(q),o,huecos);if(q[0]==='A')yield}
  if(n===2)yield
 }
 for(const [i,[color,alto,sale]] of Object.entries(c.placas??{})){const j=+i,o=max(O[min(j,J)],O[j-1])+sale,a=O[1]>0?-x0*o:0,e=O[1]>0?L+x1*o:L;f.caja('panete',color,a,e,Y[j]-alto*.6,Y[j]+alto*.4,fondo,o)}
 // Techo del voladizo y remate del antepecho.
 const o=O[J],a=o>0?-x0*o:0,e=o>0?L+x1*o:L
 if(o>fondo)f.hoja(c.techo[0],c.techo[1],a,e,fondo,Y[J+1],o,Y[J+1])
 if(n===2&&c.ant>.05)f.caja('cemento',0xc4c0b6,a,e,Y[J+1]+c.ant,Y[J+1]+c.ant+.06,o-.16,o+.03,{atras:true})
 if(c.alero){const [sale,alto,m,t]=c.alero,y=Y[J+1]+c.ant;f.hoja(m,t,-.05,L+.05,-1.5,y+alto,o+sale,y);f.hoja(m,0x6a675f,L+.05,-.05,-1.5,y+alto-.05,o+sale,y-.05);f.cara(m,t,-.05,L+.05,y-.05,y,o+sale);if(n===2)for(let s=.4;s<L;s+=1.4)f.caja('solid',0x3a3a3a,s,s+.07,y-.17,y-.05,o,o+sale*.85)}
}
// Altillo sobre la placa: [s0,s1,o0,o1,alto,[piel,color],ventanas al frente] desde la cota y.
function bloque(k,f,[a,e,o0,o1,alto,[m,c],ventanas=[]],y){
 const q=[[a,o1],[e,o1],[e,o0],[a,o0]].map(([s,o])=>f.punto(s,o))
 q.forEach((A,i)=>{const g=lienzo(k,A,q[(i+1)%4],f.piso);g.cara(m,c,0,g.L,y,y+alto)})
 f.hoja('eternit',0xaaa69d,a-.15,e+.15,o0-.15,y+alto+.02,o1+.25,y+alto+.02);f.hoja('solid',0x55524c,e+.15,a-.15,o0-.15,y+alto-.02,o1+.25,y+alto-.02);f.cara('solid',0x6f6b64,a-.15,e+.15,y+alto-.02,y+alto+.02,o1+.25)
 for(const q of ventanas)pon.V(f,q,y,o1+.1)
}
// Antejardín cerrado con reja, viga y techo liviano. o: plano de la reja.
function* cerrado(k,f,c){
 const {o,h,viga,color,techo,p}=c.reja,L=f.L,fondo=-(c.r??0),n=k.n,y=h+viga
 f.caja('solid',color,0,L,h,y,o-.18,o+.06,{atras:true});f.hoja(techo[0],techo[1],0,L,fondo,y+.12,o,y-.02);f.hoja('solid',0x55524a,L,0,fondo,y+.08,o-.1,y-.06)
 for(const [A,B] of [[[0,fondo],[0,o]],[[L,o],[L,fondo]]]){const g=lienzo(k,f.punto(...A),f.punto(...B),f.piso);g.cara('solid',color,0,g.L,h,y+.05);if(n)g.reja(0,g.L,.02,h,{o:0,paso:.22,grueso:.04,color,rieles:[0,1],lamina:.3})}
 if(n)f.hoja('losas',0x9a958c,0,L,fondo,.02,o,.012)
 let s0=0;for(const [,a,e] of [...p,[0,L,L]]){if(a-s0>.02)f.caja('solid',color,s0,a,0,h,o-.14,o+.02,{atras:true});s0=e}
 for(const [,a,e,t] of p){f.reja(a,e,.03,h,{color,...t,o:o-.05});if(t.hojas&&n===2)f.cara('solid',color,(a+e)/2-.06,(a+e)/2+.06,.03,h,o-.035)}
 yield
}
function* casa(k,c,ring){
 const n=k.n,{A,B}=frente(ring,via166),piso=(k.altura(...A)+k.altura(...B))/2+.3,f=lienzo(k,A,B,piso),r=c.r??0
 const Y=[0];for(const h of c.h)Y.push(Y.at(-1)+h)
 const O=c.h.map((_,j)=>j?-r+(Array.isArray(c.v)?c.v[min(j-1,c.v.length-1)]:c.v??0):-r),alto=Y.at(-1)
 const suelo=r?ring.map(p=>igual(p,A)?f.punto(0,-r):igual(p,B)?f.punto(f.L,-r):p):ring,lados=bordes(suelo),i0=lados.findIndex(([P])=>igual(P,f.punto(0,-r))),N=lados.length
 const otra=c.calle&&frente(ring,c.calle.via),i1=otra?lados.findIndex(([P])=>igual(P,otra.A)):-1,propios=new Map([[(i0+N-1)%N,c.izq],[(i0+1)%N,c.der]].filter(q=>q[1]&&q[0]!==i1))
 const muro=c.costado??['bloque',0xf0e0d8]
 for(const [i,[P,Q]] of lados.entries()){
  if(i===i0||i===i1)continue
  const [m,color]=propios.get(i)??muro,g=lienzo(k,P,Q,piso);g.cara(m,color,0,g.L,-.7,alto+c.ant)
  if(n===2&&c.ant>.05){g.caja('cemento',0xc4c0b6,0,g.L,alto+c.ant,alto+c.ant+.06,-.14,.01,{bajo:false,atras:true});if(c.ant>.3)lienzo(k,Q,P,piso).cara(m,color,0,g.L,alto,alto+c.ant,.13)}
 }
 techar(k,f,lados.map(([P])=>P),c.techo,alto)
 yield
 // En la esquina el voladizo da la vuelta: cada cara se estira hasta el inglete.
 let x0=0,x1=0,g
 if(otra){g=lienzo(k,otra.A,otra.B,piso);const e=tan(acos(f.u*g.u+f.v*g.v)/2);if(igual(otra.B,A))x0=e;else x1=e}
 yield* fachada(k,f,c,c.p,Y,O,x0,x1);if(n<2)yield
 if(g){yield* fachada(k,g,{...c,alero:null,enCuesta:true},c.calle.p,Y,O,x1,x0);yield}
 if(c.reja)yield* cerrado(k,f,c)
 if(!n)return
 if(c.marquesina){const [a,e,y,o0,o1]=c.marquesina,m=O[0];f.hoja('zinc',0xe6eaec,a,e,m+o0,y+.16,m+o1,y);f.hoja('zinc',0xa9b0b4,e,a,m+o0,y+.13,m+o1,y-.03);f.cara('solid',BLANCO,a,e,y-.06,y+.02,m+o1);if(n===2&&o1>1)for(let s=a;s<=e+.01;s+=(e-a)/4)f.caja('solid',BLANCO,min(s,e-.05),min(s,e-.05)+.05,y-.1,y-.04,m,m+o1)}
 for(const q of c.altillos??[])bloque(k,f,q,alto)
 for(const [s,o,y] of c.tanques??[])k.tanque(f.punto(s,o),piso+alto+y+.05,{color:0x25292e})
 yield
}
// Lo único que se sale de su lote a la altura de la gente: el antejardín enrejado de la casa blanca (2212554249).
export function murosInstitucionales(id,rect){
 if(id!=='-15_-26')return
 const A=[-3908.6,-6844.1],B=[-3901.1,-6847],L=dist(A,B),u=(B[0]-A[0])/L,v=(B[1]-A[1])/L,o=2.55,P=(s,t)=>[A[0]+u*s-v*t,A[1]+v*s+u*t]
 chocar(rect,P(0,o-.05),P(L,o-.05),.16);chocar(rect,P(.05,0),P(.05,o),.12);chocar(rect,P(L-.05,0),P(L-.05,o),.12)
}
// Potrero entre la casa gris y la del toldo blanco: pasto y matas contra el muro.
const POTRERO=[[-3945.1,-6828.4],[-3938.3,-6831.4],[-3943.9,-6846],[-3951.8,-6846.2]]
function potrero(k){
 k.pintura(POTRERO,0x99c67c,.34,'grass');if(k.n<2)return
 for(const [x,z,r,a] of [[-3946.9,-6831.6,.6,.9],[-3947.8,-6833.6,.5,.7],[-3949.6,-6838.8,.8,1.3],[-3945.8,-6843.6,.7,1],[-3938.9,-6832.6,.4,.6]])k.arbusto([x,z],{r,alto:a,verde:0x66804a,y:.34})
}
export function* dibujar(b,t,n,d,altura,T,mats){
 materiales166(T,mats)
 if(!n)return
 const k=piezas166(b,altura,T,n);k.T=T
 if(t.id==='-15_-26')potrero(k)
 for(const [id,,,ring] of d[1]){const c=fichas[id];if(c){yield* casa(k,c,c.ring??ring);yield}}
}
