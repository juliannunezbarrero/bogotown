// Carrera 13 de la Calle 82 a la 87: frentes que no salían en las fotos del recorrido, andenes y mobiliario.
// Mirado predio por predio en fotos de calle (feb de 2025).
// Reutiliza las piezas y los materiales de la Zona T: ni un material ni una textura propios.
import {T as Tres,mats} from './render.js'
import {arbustoOnce} from './arborizacion.js'
import {enMarco,rumboDe,suerte} from './zonaTPlano.js'
import {materiales,caja,palo,cara,brillo,planta,HOJA,banca,poste,entre,cuerpo,LAD,CON} from './zonaT.js'
import {MEDIO as M,NORTE as N,SUR as S,en,bancas,bolardos,ciclas,canecas,postes,setos,arboles13,PIEDRA,obstaculos13} from './carrera13Plano.js'
import './carrera13Marcas.js'
const {cos,sin,PI,min,max,floor,ceil,round,hypot,abs}=Math
const Y=.355,NEGRO=0x1f2022,VIDRIO=0x4a555b,GRANO=0xa5654e

// ---------- Piezas ----------
// Ventana de una pieza: marco y vidrio, cuatro triángulos. Sin marco, dos.
const ventana=(e,s,y,w,h,D=.03,marco,g=.09,c=VIDRIO)=>{if(marco!==undefined)e.pa('solid',marco,s,y-g,w+2*g,h+2*g,D);e.pa('glass',c,s,y,w,h,D+.025)}
// Parteluces planos sobre un vidrio.
const divisiones=(e,s,y,w,h,n,D,c=NEGRO,g=.06)=>{for(let k=1;k<n;k++)e.pa('solid',c,s-w/2+k*w/n,y,g,h,D)}
// Sólo lo que se ve de una viga o un antepecho: frente, encima, debajo y cabezas.
const faja=(e,c,a,z,y,h,D,q,mat='solid')=>e.bloque(c,(a+z)/2,y,D,z-a,h,q,mat)
// Seto: cuerpo verde y matas que le rompen el borde.
function seto(e,a,z,y,h,D,q,c=0x35482a){
 faja(e,c,a+.05,z-.05,y,h*.72,D+.06,q-.12)
 for(let s=a+.35,k=0;s<z;s+=.95,k++){const [x,,Z]=e.p(s,0,D+q*(.35+.3*(k%2)));arbustoOnce(e.b,x,Z,h*1.25,y)}
}
const macetero=(e,a,z,y,h,D,q,c,verde)=>{faja(e,c,a,z,y,h,D,q);if(verde)seto(e,a,z,y+h-.03,verde,D,q)}
// Toldo tensado de tela: paño, caída y tirantes. `luz` enciende la tela por dentro.
function toldo(e,a,z,y,Y1,D0,D1,c,{caida=.2,tirantes=0,f=1.1}={}){
 e.plano(c,[[a,y,D1],[a,Y1,D0],[z,Y1,D0],[z,y,D1]],'calMonserrate',[f*.6,0,f*1.6,0,f*1.6,0,f*.6,0])
 if(caida)e.plano(c,[[a,y-caida,D1],[a,y,D1],[z,y,D1],[z,y-caida,D1]],'calMonserrate',brillo(f))
 for(let k=0;k<tirantes;k++){const s=a+(k+.5)*(z-a)/tirantes;e.vara(0x26282a,[s,y+.02,D1-.05],[s,Y1+1.1,D0+.02],.03,3)}
}
const bombillos=(e,a,z,y,D,paso=.8)=>{for(let s=a+paso/2;s<z;s+=paso)e.pa('warm',0xffffff,s,y,.09,.12,D)}
// Reja de barrotes planos sobre el andén.
function reja(e,a,z,y,h,D,c=0x1c1d1f,paso=.17){
 for(const q of [.08,h-.1])e.pa('solid',c,(a+z)/2,y+q,z-a,.05,D)
 for(let s=a;s<=z+.01;s+=paso)e.pa('solid',c,s,y,.035,h,D)
}
const marcoB=(b,A,B)=>Object.assign(entre(b,A,B),{b})

// ---------- De la 85 a la 86A, costado occidental ----------
function* brasserie(b,ring){
 const R=0xa8202b,x=297.4
 cuerpo(b,[[260,780],[x,780.3],[x,796.4],[260,796.2]],5.6,R,CON,[1])
 const e=marcoB(b,[x,780.3],[x,796.4]),{L,bloque,pa}=e
 e.salon(.3,L-.3,Y+.3,2.7,5,{fondo:0x7b3a2c,muro:0x8d2a2a,cielo:0x2a1a18,f:2.8});e.estantes(4,L-2,1.4,1.4,-4.8,[0xd9b25a,0x7a2d22,0x3f6b32,0xe8e4da],4,.24)
 for(const s of [.15,3.3,5.4,8.2,11.2,L-.15])bloque(R,s,Y,-.1,.42,3.1,.4,CON)
 for(const [a,z] of [[5.6,8],[8.4,11],[11.4,L-.4]])e.vidrio(a,z,.9,2.2,.05)
 bloque(R,L/2,3.4,-.1,L,2.2,.32,CON);bloque(0x8a1922,L/2,5.6,-.2,L,.16,.55)
 // Vanos oscuros del segundo cuerpo, y la placa con el escudo.
 for(let k=0;k<4;k++)pa('solid',0x351316,6.2+k*2.6,4.15,2,.95,.235)
 bloque(0xc4323a,2.9,4,.2,3.4,.86,.09);bloque(0xc4323a,2.9,4.86,.2,1.1,.34,.09);e.aviso('brasserie',2.9,4.16,.34,.3,6)
 pa('calMonserrate',0xf0e6d6,2.9,4.62,.3,.42,.3,1,brillo(5))
 yield
 toldo(e,4.6,L-.2,2.75,3.45,.2,2.75,0x8f8c86,{tirantes:5,f:1.4});faja(e,NEGRO,2.2,L-.2,2.7,.1,2.7,.1)
 for(const s of [4.6,8,11.6,L-.3])e.vara(NEGRO,[s,Y,2.7],[s,2.75,2.7],.045,4)
 bombillos(e,4.8,L-.4,2.58,2.55,1.1)
 // Murete rojo con matas redondas y, afuera, los cajones con seto.
 bloque(R,2.6,Y,1.3,4,.85,.3,CON);for(let k=0;k<4;k++){const [a,,c]=e.p(1.2+k*.85,0,1.45);arbustoOnce(b,a,c,.75,1.15)}
 macetero(e,4.8,8.4,Y,.5,2.35,.55,0x8c8a85,.7);macetero(e,8.7,L-.3,Y,.5,2.35,.55,0x8c8a85,.7)
 // Rampa y culata clara del costado norte.
 bloque(0xc9c5bd,.3,Y,.1,.3,2.4,2.6)
}
function* osk(b,ring){
 const O=0x3a2c26,x=296.6
 cuerpo(b,[[277,796.4],[x,796.7],[x,814.1],[277,813.4]],7.2,O,CON,[1])
 const e=marcoB(b,[x,796.7],[x,814.1]),{L,bloque,pa}=e
 e.salon(.3,L-.3,Y+.05,2.8,5,{fondo:0x7a4a2c,muro:0x5a3a26,cielo:0x1d1714,suelo:0x4b3626,f:2.7});e.estantes(5,L-2,1.2,1.6,-4.8,[0xd9b25a,0xb5762c,0x7a2d22,0xe8e4da],4,.24)
 for(let k=0;k<=6;k++)bloque(0x241d1a,.15+k*(L-.3)/6,Y,-.1,.24,2.9,.28)
 // Caja ciega en lámina oxidada, con sus juntas.
 bloque(O,L/2,3.2,-.1,L,4,.7);for(let k=1;k<8;k++)pa('solid',0x271d19,k*L/8,3.25,.05,3.9,.612);pa('solid',0x271d19,L/2,5.1,L,.05,.612)
 yield
 // Zaguán de madera y pérgola negra con lonas sobre la terraza.
 bloque(0x6a3f24,1.9,Y,.2,2.2,2.6,.1);for(let k=0;k<3;k++)pa('solid',0x4b2b18,1.2+k*.7,Y+.1,.06,2.4,.312)
 for(const y of [2.9])faja(e,NEGRO,.2,L-.1,y,.22,3.2,.14)
 toldo(e,3.4,L-.2,3,3.35,.6,3.2,0x4a423c,{caida:0,f:1.6});for(let k=0;k<=5;k++)e.vara(NEGRO,[3.4+k*(L-3.7)/5,Y,3.2],[3.4+k*(L-3.7)/5,3,3.2],.05,4)
 bombillos(e,3.6,L-.4,2.72,2,1)
 macetero(e,3.6,L-.3,Y,.55,2.5,.6,0x33251e,1.15);macetero(e,.2,.7,Y,.5,2.3,.8,0x33251e,1)
}
function* belleFarma(b,ring){
 const L0=[[259.6,764],[294.9,764.2],[294.9,777.6],[291.2,777.6],[291.2,780],[259.4,779.8]],H=20.4
 cuerpo(b,L0,H,GRANO,LAD)
 const e=marcoB(b,L0[1],L0[2]),{L,bloque,pa}=e
 // Cinco pisos con dos ventanales y las bandas del antepecho en soga parada.
 for(let k=0;k<5;k++){
  const y=5.5+k*3
  ventana(e,4.05,y,4.5,1.55,.02,0x5b3a2c,.1);ventana(e,11,y,5,1.55,.02,0x5b3a2c,.1)
  divisiones(e,4.05,y,4.5,1.55,3,.06);divisiones(e,11,y,5,1.55,4,.06)
  for(const [s,w] of [[4.05,5],[11,5.4]])pa(LAD,0x8d523e,s,y-.62,w,.42,.03,3)
 }
 const r=marcoB(b,L0[3],L0[4]);for(let k=0;k<5;k++)ventana(r,1.2,5.5+k*3,1.7,1.5)
 yield
 // Planta baja retirada bajo la losa: dos locales, columnas de ladrillo y la escalera.
 pa('solid',0x2b2422,L/2,Y,L,4.2,.03);bloque(0xbdb8ae,L/2,4.2,0,L,.28,1)
 for(const [s,w] of [[2.9,4],[8.1,2.3]]){pa('calMonserrate',0xdfe3e0,s,1.55,w,1.95,.05,1,brillo(3.6));e.vidrio(s-w/2,s+w/2,1.5,2.05,.2);bloque(NEGRO,s,3.5,.1,w+.1,.62,.16)}
 e.estantes(1.1,4.8,1.6,1.7,-.18,[0xe9ecec,0x4c8fb5,0x7fb069,0xd8d2c8],3.4,.3)
 e.aviso('belle',2.7,3.66,.3,.28,7);e.aviso('dermo',8.1,3.72,.17,.28,7)
 for(const [s,w] of [[.35,.7],[5.9,1.7],[9.7,.7],[12.2,.6]])bloque(GRANO,s,Y,0,w,3.9,.5,LAD)
 bloque(GRANO,4.6,Y,.4,9.2,1.1,.5,LAD);bloque(GRANO,4.6,Y,.9,9.2,.55,1.3,LAD)
 for(let k=0;k<6;k++){const [x,,z]=e.p(.8+k*1.55,0,1.5);k%3===1?planta(b,x,.95,z,6,.5,[0x8a3a2a,0xb5543a,0x5f7f3a],k):arbustoOnce(b,x,z,.55,.88)}
 for(let k=0;k<5;k++)bloque(k%2?0x4f5a55:0x586460,10.9,Y,.4,1.9,1.1-k*.2,.5+k*.42)
 for(const s of [9.95,11.9])e.vara(0x1c1d1f,[s,2.2,.5],[s,1.2,2.6],.03,4)
}
function* cimiBombon(b,ring){
 // Mitad sur: edificio blanco de cinco pisos. Mitad norte: concreto y vidrio, con el bar abajo.
 const B=0xe3e1da,G=0x55585a
 cuerpo(b,[[267.8,748.3],[295.4,748.3],[295.4,764.2],[267.4,763.8]],18.6,B,CON)
 const e=marcoB(b,[295.4,748.3],[295.4,764.2]),{L,bloque,pa}=e
 for(let k=0;k<5;k++){const y=4.3+k*2.95;for(const [s,w] of [[2.9,4.3],[12.6,3.8]]){ventana(e,s,y,w,1.35,.02);divisiones(e,s,y,w,1.35,4,.055);bloque(0xc9c6bd,s,y-.16,0,w+.4,.12,.14)}}
 // Cuerpo central en leve cuña.
 e.plano(B,[[5.6,3.3,.03],[5.6,18.6,.03],[8.4,18.6,.75],[8.4,3.3,.75]],CON,[0,0,0,5,1,5,1,0]);e.plano(0xc2c0b8,[[8.4,3.3,.75],[8.4,18.6,.75],[10.4,18.6,.03],[10.4,3.3,.03]],CON,[0,0,0,5,1,5,1,0])
 for(const [s,w] of [[2.9,4.2],[13.2,3.2]]){pa('calMonserrate',0x8d8a80,s,1.3,w,1.5,.04,1,brillo(1.6));e.vidrio(s-w/2,s+w/2,1.3,1.5,.08)}
 pa('solid',0x2b2c2c,8.2,1.2,2.6,2.1,.04);bloque(B,L/2,3.02,-.05,L,.3,.5,CON)
 for(let k=0;k<6;k++)bloque(0xb09a7c,8.4,Y,.1,2.4,.95-k*.15,.5+k*.38)
 for(const s of [7.1,9.7])e.vara(NEGRO,[s,2.1,.6],[s,1.2,2.8],.03,4)
 for(let k=0;k<9;k++){const [x,,z]=e.p(.8+k*1.8,0,-.5);arbustoOnce(b,x,z,.7,18.5)}
 yield
 const H=22.6;cuerpo(b,[[275,732.2],[297.6,732.4],[297.6,748.2],[275,748]],H,0x45484b,CON,[1])
 const f=marcoB(b,[297.6,732.4],[297.6,748.2]),l=f.L
 // Abajo, portada de madera y vidrio del bar; encima dos bandejas de concreto con la terraza oscura.
 f.salon(.4,l-.4,Y+.05,2.9,3,{fondo:0x5a3f28,muro:0x3a2d24,cielo:0x1c1a19,f:2.6})
 for(let k=0;k<6;k++){f.pa('calMonserrate',0xb59a6c,5+k*1.05,Y+.05,.95,2.75,-.3,1,brillo(1.8));f.pa('solid',0x2a2522,5.52+k*1.05,Y,.09,2.8,-.27)}
 f.bloque(0xa98a4e,12.8,Y,-.3,2.2,2.5,.12);f.luz(0xd9a860,12.8,.9,1.7,1.6,-.15,3)
 for(const [s,w] of [[.5,1],[l-.5,1]])f.bloque(GRANO,s,Y,-.3,w,3,.7,LAD)
 for(const [y,h] of [[3.25,1.15],[6.7,1]])f.bloque(G,l/2,y,-.4,l,h,1.1,CON)
 f.pa('calMonserrate',0x39332e,l/2,4.4,l-.6,2.3,-.6,1,brillo(2));bombillos(f,.8,l-.8,6.45,.2,1.2);f.bloque(0x9b9d9c,9.6,3,.2,.9,6,.7,CON)
 // Baranda con matas y cuatro pisos de vidrio en retícula de concreto.
 for(let k=0;k<11;k++){const [x,,z]=f.p(.7+k*1.44,0,.2);arbustoOnce(b,x,z,.9,7.65)}
 f.pa('vitrina93',0x9fb0b2,l/2,7.7,l-.4,1.05,.72);f.bloque(0xb9bab6,l/2,8.75,.66,l-.3,.07,.08)
 f.pa('glass',VIDRIO,l/2,7.7,l-1,H-8.3,-.35)
 for(let k=0;k<5;k++)f.bloque(0x8d908f,l/2,8.6+k*3.25,-.4,l-.6,.34,.42,CON)
 for(let k=0;k<4;k++)for(const s of [[1,4.6,8.4,12.2,l-.6],[.9,5.6,7.4,11,l-.6],[1.1,3.6,8.8,13,l-.6],[1,5.2,9.6,12.8,l-.6]][k])f.bloque(0x8d908f,s,8.94+k*3.25,-.4,.22,2.91,.36,CON)
 yield
 // Marquesina de varillas rojas y doradas, con el aviso.
 for(let k=0;k<8;k++){const s=.8+k*1.95;f.vara(k<4?0xb23a34:0xb8a258,[s,3.2,2.4],[s+(k%2?.9:-.9),4.3,.7],.025,3)}
 for(const [a,z,c] of [[.6,8.2,0xb23a34],[8.2,l-.4,0xb8a258]])f.bloque(c,(a+z)/2,3.12,2.35,z-a,.09,.09)
 f.aviso('cimi',2.4,3.5,.3,.74,8)
}
function* agadon(b,ring){
 const A=0x33404c,x=297.6
 cuerpo(b,[[286.6,732.2],[283,721.2],[x,721.2],[x,732.2]],4.6,0x6d5a48,CON,[2])
 // Techo de teja de la casa de atrás.
 b.face('solid',[[x-3,4.7,721.2],[x-3,4.7,732.2],[290,6.6,732.2],[290,6.6,721.2]].reverse(),0xa55a40);b.face('solid',[[290,6.6,721.2],[290,6.6,732.2],[284.4,4.6,732.2],[284.4,4.6,721.2]].reverse(),0x95503a)
 const e=marcoB(b,[x,721.2],[x,732.2]),{L,bloque,pa}=e
 e.salon(.2,L-.2,Y+.05,2.6,4.5,{fondo:0x5b4433,muro:0x46362c,cielo:0x191a1c,f:2.7});e.estantes(1.5,8,1.2,1.4,-4.3,[0xd9b25a,0xb5762c,0x7a2d22,0xe8e4da],4,.24)
 for(const s of [.12,3.8,7.4,L-.12])bloque(0x1b1f24,s,Y,-.1,.2,2.7,.22);e.vidrio(.3,3.6,.95,2);e.vidrio(3.9,7.3,.95,2)
 bloque(A,6.2,3.25,-.1,9.6,1.75,.35);bloque(0x7a5632,.75,3.3,-.05,1.4,1.5,.2);e.luz(0xd9a860,.75,3.6,1,.9,.17,2.4);e.aviso('agadon',5.6,3.85,.62,.27,7)
 // Lámparas de cuello de cisne, doradas.
 for(let k=0;k<6;k++){const s=2.2+k*1.62;e.vara(0xb89a4a,[s,4.75,.25],[s,4.95,.75],.02,3);bloque(0xb89a4a,s,4.8,.68,.26,.12,.24);pa('warm',0xffffff,s,4.76,.16,.05,.84)}
 yield
 toldo(e,.2,L-.1,2.7,3.2,.3,2,0xd6cfbf,{tirantes:4,f:1.7});for(const s of [.3,L/2,L-.2])e.vara(0x1b1f24,[s,Y,1.95],[s,2.7,1.95],.04,4);bombillos(e,.4,L-.3,2.4,1.9,1)
}
function* primi(b,ring){
 // Casa de ladrillo con techo de teja, su terraza de vidrio y el seto que dobla la esquina.
 const c=[[285.4,707],[297.6,704],[297.6,720.9],[285.2,720.9]];cuerpo(b,c,4.6,0xa8705a,LAD)
 const C=[291.5,6.9,713];for(let i=0;i<4;i++){const [x,z]=c[i],[X,Z]=c[(i+1)%4],g=(a,k)=>k+(a-k)*1.08;b.face('solid',[[g(x,C[0]),4.55,g(z,C[2])],C,[g(X,C[0]),4.55,g(Z,C[2])]],i%2?0xa3563c:0x934c36)}
 const e=marcoB(b,c[1],c[2]),{L,bloque,pa}=e
 // Ventana de arco con reja.
 pa('solid',0x2c211b,4.6,2.7,1.5,.75,.03);for(let k=0;k<4;k++){const q=j=>[4.6+.75*cos(j*PI/4),3.45+.65*sin(j*PI/4),.03];e.plano(0x2c211b,[[4.6,3.45,.03],q(k),q(k+1)])}
 e.luz(0xb98a4a,L/2+2,Y+.1,L-5.4,2.3,.03,2.8);e.vidrio(4.7,L-.7,Y+.1,2.3,.07);divisiones(e,L/2+2,Y+.1,L-5.4,2.3,6,.09,0x3a2a20,.12)
 yield
 // Cubierta de vidrio sobre marco negro.
 e.plano(0x9fb0b2,[[2.4,2.6,2.8],[2.4,3.3,.1],[L-.3,3.3,.1],[L-.3,2.6,2.8]],'vitrina93')
 for(let k=0;k<=5;k++){const s=2.4+k*(L-2.7)/5;e.vara(NEGRO,[s,3.3,.1],[s,2.6,2.8],.035,4);e.vara(NEGRO,[s,Y,2.8],[s,2.6,2.8],.045,4)}
 for(const [y,D] of [[2.6,2.8],[1.2,2.8]])e.vara(NEGRO,[2.4,y,D],[L-.3,y,D],.035,4);bombillos(e,2.8,L-.5,2.45,2.6,1.1)
 const borde=[[284.6,705],[298.6,700.2],[301.2,702.6],[301,721]]
 for(let i=1;i<4;i++){const m=marcoB(b,borde[i-1],borde[i]);m.bloque(0xa8705a,m.L/2,Y,-.3,m.L,.32,.3,LAD);seto(m,0,m.L,.64,1.05,-.6,.62)}
}

// ---------- De la 85 a la 86A, costado oriental ----------
function* central(b,ring){
 const x=317.4
 cuerpo(b,[[x,808],[340.6,809.4],[340.4,819.4],[x,818.4]],4.9,0x3a3836,CON,[3])
 const e=marcoB(b,[x,818.4],[x,808]),{L,bloque}=e
 e.salon(.2,L-.2,Y+.05,2.7,5,{fondo:0x6b4a35,muro:0x4a3830,cielo:0x1b1a1a,f:2.7});e.estantes(1,L-1.5,1.2,1.5,-4.8,[0xd9b25a,0x3f6b32,0x7a2d22,0xe8e4da],4,.24)
 bloque(0x232427,L/2,3.2,-.1,L,1.75,.4);for(let k=0;k<=5;k++)bloque(NEGRO,.1+k*(L-.2)/5,Y,-.1,.16,2.8,.2)
 yield
 toldo(e,.1,L-.1,2.75,3.25,.3,2.55,0xb9b6ae,{tirantes:4,caida:.12,f:1.6});e.vidrio(3,L,1.35,1.4,2.45);for(let k=0;k<=4;k++)e.vara(NEGRO,[3+k*(L-3.1)/4,Y,2.45],[3+k*(L-3.1)/4,2.75,2.45],.04,4)
 bombillos(e,.4,L-.3,2.55,2.2,1);macetero(e,3,L,Y,.62,1.9,.5,0x8a8984,.75)
}
function* diLucca(b,ring,norte){
 const W=0xe6e4de
 if(norte){
  // Entrada: muro blanco bajo, seto y la caja gris con el nombre.
  const x=322;cuerpo(b,[[x,783.6],[337.8,784.8],[337.3,794.4],[x,793.4]],4.4,W,CON,[3])
  const e=marcoB(b,[x,793.4],[x,783.6]),{L,bloque}=e
  e.salon(.2,L-.2,Y+.05,2.6,4,{fondo:0xb08a5a,muro:0xc9bfae,cielo:0x5a534a,f:2.8});for(const s of [.15,3.3,6.5,L-.15])bloque(W,s,Y,-.1,.28,2.7,.26);e.vidrio(3.5,6.3,.9,2.1)
  bloque(W,L/2,3.1,-.1,L,1.4,.3);bloque(0x85868a,6.6,3.5,.3,3.4,1.15,1.1);e.aviso('lucca',6.6,3.82,.42,1.42,5)
  toldo(e,.1,L-.2,2.65,3.2,.25,3.6,0xe9e7e1,{tirantes:0,f:1.8});bombillos(e,.4,L-.4,2.5,3.4,1)
  for(const s of [.2,L/2,L-.3])e.vara(0xcfcdc8,[s,Y,3.55],[s,2.65,3.55],.035,4)
  yield
  bloque(W,3.2,Y,4.6,3.4,1.25,.14);bloque(W,.6,Y,4.6,1.1,1.25,.14);macetero(e,5.6,L,Y,.45,4.4,.7,W,.85)
  return
 }
 const x=323;cuerpo(b,[[x,794],[341.4,794.8],[334.2,809],[x,808.2]],5.2,W,CON,[3])
 const e=marcoB(b,[x,808.2],[x,794]),{L,bloque}=e
 e.salon(.2,L-.2,Y+.05,2.6,4,{fondo:0xb08a5a,muro:0xc9bfae,cielo:0x5a534a,f:2.8});e.estantes(2,L-2,1.2,1.4,-3.8,[0xd9b25a,0x3f6b32,0x7a2d22,0xe8e4da],4,.24)
 for(let k=0;k<=4;k++)bloque(W,.15+k*(L-.3)/4,Y,-.1,.26,2.7,.26);bloque(W,L/2,3.05,-.1,L,.6,.3)
 // Galería blanca del segundo cuerpo.
 e.pa('glass',VIDRIO,L/2+1,3.8,8.6,1.1,.03);divisiones(e,L/2+1,3.8,8.6,1.1,9,.05,W,.1)
 yield
 // Cuatro parasoles blancos sobre la terraza y el muro con el número.
 for(let k=0;k<4;k++){const s=2+k*3.4,D=2.6,r=1.6,q=[[s-r,2.55,D-r],[s+r,2.55,D-r],[s+r,2.55,D+r],[s-r,2.55,D+r]];for(let i=0;i<4;i++)e.plano(i%2?0xe9e7e1:0xd8d6cf,[[s,3.15,D],q[i],q[(i+1)%4]],'calMonserrate',[3.2,0,1.2,0,1.2,0]);e.vara(0xcfcdc8,[s,Y,D],[s,3.1,D],.035,4);e.pa('warm',0xffffff,s,2.5,.14,.14,D+.1)}
 for(let k=0;k<4;k++){const s=2+k*3.4;bloque(0x8a6a48,s,1,2.1,1.5,.06,.9);for(const d of [-1.1,1.1])bloque(0x3a3a3a,s+d,Y,2.3,.42,.85,.42)}
 seto(e,7.4,L,Y,1.2,5.9,.55);bloque(W,3,Y,6,3.2,1.25,.14);bloque(W,6.2,Y,6,1.7,1.25,.14)
}
function* fourSeasons(b,ring){
 // Dos cuerpos de ladrillo: siete pisos al norte y cinco al sur, con ventanas rebajadas de marco blanco.
 const c=0xab6f58,W=0xdcd9d0
 cuerpo(b,[[320.8,742.7],[339.8,743.6],[338.2,765.6],[320.1,765.6]],22.4,c,LAD)
 cuerpo(b,[[320.1,765.6],[338.2,765.6],[336.9,784.6],[319.5,783.2]],16.6,c,LAD)
 // Arco rebajado: marco y vidrio de seis puntos, cada uno en dos caras.
 const arco=(e,s,y,w,h)=>{for(const [g,m,k,D] of [[.13,'solid',W,.02],[0,'glass',VIDRIO,.045]]){const a=w/2+g,t=y+h-.22;e.plano(k,[[s-a,y-g*.6,D],[s-a,t,D],[s+a,t,D],[s+a,y-g*.6,D]],m);e.plano(k,[[s-a,t,D],[s-a*.55,t+.22+g,D],[s+a*.55,t+.22+g,D],[s+a,t,D]],m)}}
 const e=marcoB(b,[319.5,783.2],[320.1,765.6]),{L,bloque,pa}=e
 for(let k=0;k<4;k++)for(const [z,w] of [[780.9,1.05],[778.3,.95],[776.6,.95],[773.7,1.35],[771.4,.8],[770,.8],[768.4,.8],[767,.8]])arco(e,783.2-z,4.75+k*2.95,w,1.45)
 for(const z of [769.7,768,766.4])arco(e,783.2-z,1.7,1.05,1.65)
 bloque(0x8b5744,L/2,3.95,0,L,.3,.12,LAD);bloque(0x8b5744,L/2,16.4,-.2,L,.35,.35,LAD)
 yield
 const g=marcoB(b,[320.1,765.6],[320.8,742.7]),l=g.L
 for(let k=0;k<6;k++)for(const [z,w] of [[763.4,1.05],[759.8,1.2],[755.5,1.35],[752.3,.85],[750.7,.85],[749.1,.85],[747.6,.85],[744.4,1.15]])arco(g,765.6-z,4.75+k*2.95,w,1.45)
 g.bloque(0x8b5744,l/2,22.2,-.2,l,.35,.35,LAD)
 // Terraza cerrada del restaurante: murete, matas, marco negro y la puerta de cuadrícula.
 g.salon(1,l-.6,Y+.05,2.7,.1,{fondo:0x7a5236,muro:0x5a4030,cielo:0x201d1c,f:2.5})
 for(const [a,z] of [[1.2,6.6],[12,l-.9]]){g.bloque(c,(a+z)/2,Y,2.7,z-a,1.45,.35,LAD);seto(g,a,z,1.75,.85,2.4,.5);g.vidrio(a,z,1.8,1.3,2.68)}
 g.pa('calMonserrate',0x7d6248,9.3,Y+.1,5.2,2.8,2.7,1,brillo(1.6));g.vidrio(6.7,11.9,Y+.1,2.8,2.98);for(let k=0;k<=6;k++)g.bloque(NEGRO,6.7+k*5.2/6,Y,2.95,.06,2.95,.07);for(const y of [1.1,1.85,2.6])g.pa('solid',NEGRO,9.3,y,5.2,.05,3.03)
 for(const s of [1.2,l-.9])g.vara(NEGRO,[s,1.7,2.95],[s,3.15,2.95],.05,4);g.bloque(NEGRO,l/2,3.12,.1,l-1.6,.16,3)
 yield
 // Pórtico de enredadera con la marquesina curva, la escalera y las dos banderas.
 const P=783.2-773.8
 for(let k=0;k<6;k++)bloque(k%2?0x9b8f7e:0xa89b89,P,Y,.1,2.7,1.15-k*.17,1.4+k*.4)
 for(const d of [-1.65,1.65]){bloque(0x39492c,P+d,Y,.1,.55,2.9,3.7);for(let k=0;k<5;k++){const [x,,z]=e.p(P+d*1.1,0,.6+k*.75);planta(b,x,3.1-k*.12,z,4,.55,[0x5f7a45,0x8fa070,0x46603a],k)}}
 for(let k=0;k<4;k++){const q=j=>[P-1.95*cos(j*PI/4),3.2+.75*sin(j*PI/4)],[a,y]=q(k),[z,h]=q(k+1);e.plano(0x232527,[[a,y,3.9],[a,y,0],[z,h,0],[z,h,3.9]]);e.plano(0x4b5f38,[[P,3.2,3.92],[a,y,3.92],[z,h,3.92]])}
 bloque(0x7a4a28,P,1.5,.05,2.4,1.9,.08);e.luz(0xf0c98a,P,1.6,1.1,1.6,.15,5);pa('warm',0xffffff,P,3.1,1.6,.06,2.4)
 for(const [d,q] of [[-1.5,[0xc8252c,0xf1efe9,0xc8252c]],[1.5,[0xf2c12e,0x2a4a9a,0xc8252c]]]){e.vara(0x8d9195,[P+d,3.6,3.4],[P+d*1.25,4.9,4.2],.025,3);q.forEach((k,j)=>e.plano(k,[[P+d*1.2+.02,4.7-j*.26,4.1],[P+d*1.2+.02,4.44-j*.26,4.05],[P+d*1.2+.5,4.2-j*.26,3.9],[P+d*1.2+.5,4.46-j*.26,3.95]]))}
 // Terraza del costado sur, con su pérgola plana.
 bloque(c,3.9,Y,3.2,7.4,.75,.35,LAD);seto(e,.2,7.6,1.08,.85,3.05,.55);bloque(NEGRO,3.9,3,.1,7.6,.16,3.5);for(const s of [.2,3.9,7.5])e.vara(NEGRO,[s,Y,3.4],[s,3.05,3.4],.05,4)
 e.luz(0xb98a4a,3.9,Y+.4,6.6,2.2,.04,2.6);bombillos(e,.4,7.4,2.9,2.4,.9)
}
function* sofitel(b,ring){
 const c=0xa9654d,W=0x8d5340,x=321.4,H=21.6
 cuerpo(b,[[x,708.4],[348.2,709.6],[344.8,743.8],[x,742.7]],H,c,LAD)
 const e=marcoB(b,[x,742.7],[x,708.4]),{L,bloque,pa}=e,C=L/2,V=0x3a5233
 // A lado y lado del eje: ventanas sueltas y la calle honda con antepechos verdes y remate en arco.
 for(const d of [-1,1]){
  for(let k=0;k<6;k++){const y=4.35+k*2.85
   for(const o of [15,8.6,.001+4.2])if(o>4.3||k<1||k>4)ventana(e,C+d*o,y,o>4.3?1.05:1.2,1.5,.02,0x7d3c25,.11)
  }
  for(const [o,w,y0] of [[11.8,2.9,6.9],[4.2,2.9,6.9]]){
   pa('solid',0x5a2c1d,C+d*o,y0,w,11.6,.02);pa('glass',VIDRIO,C+d*o,y0+.1,w-.3,11.4,.04);divisiones(e,C+d*o,y0+.1,w-.3,11.4,4,.06,0xd8d3c8,.05)
   for(let k=1;k<4;k++)bloque(V,C+d*o,y0-.5+k*2.85,.02,w+.05,.95,.32)
   e.plano(0x5a2c1d,[[C+d*o-w/2,18.5,.02],[C+d*o-w*.28,19.2,.02],[C+d*o+w*.28,19.2,.02],[C+d*o+w/2,18.5,.02]])
  }
 }
 bloque(W,C,H-.2,-.2,L,.35,.4,LAD);bloque(W,C,3.7,0,L,.22,.1,LAD)
 yield
 // Arco de entrada, puertas y la marquesina negra con el nombre a los dos lados.
 for(let k=0;k<6;k++){const q=(r,j,D)=>[C+r*cos(j*PI/6),2.9+r*.62*sin(j*PI/6),D];e.plano(0x3a2a22,[[C,2.9,.13],q(3.1,k,.13),q(3.1,k+1,.13)]);e.plano(0x7d3c25,[q(3.1,k,.15),q(3.45,k,.15),q(3.45,k+1,.15),q(3.1,k+1,.15)])}
 e.luz(0xd9a860,C,Y+.05,4.2,2.5,.14,3.4);e.vidrio(C-2.1,C+2.1,Y+.05,2.5,.2);divisiones(e,C,Y+.05,4.2,2.5,4,.22,0x3a2417,.14)
 for(let k=0;k<4;k++){const q=j=>[C-1.6*cos(j*PI/4),3+.55*sin(j*PI/4)],[a,y]=q(k),[z,h]=q(k+1);e.plano(0x232529,[[a,y,6.1],[a,y,.1],[z,h,.1],[z,h,6.1]]);e.plano(0x2c2e33,[[C,3,6.12],[a,y,6.12],[z,h,6.12]])}
 for(const d of [-1.6,1.6]){bloque(0x18191c,C+d,2.62,.1,.08,.42,6.02);e.vara(0x18191c,[C+d,Y,5.9],[C+d,2.7,5.9],.075,6);bloque(0x18191c,C+d,Y,5.75,.3,.4,.3)}
 pa('warm',0xffffff,C,2.6,1.6,.05,3);e.pa('calMonserrate',0x6b5442,C,Y+.012,2.9,.01,3)
 {const [A,B]=[e.p(C-1.65,0,.1),e.p(C-1.65,0,6.1)],[D,E]=[e.p(C+1.65,0,6.1),e.p(C+1.65,0,.1)];for(const [q,r] of [[A,B],[D,E]]){const k=marcoB(b,[q[0],q[2]],[r[0],r[2]]);k.aviso('sofitel',k.L/2,2.7,.27,.03,9)}}
 yield
 // Terrazas: al sur dos sombrillas verde pálido sobre vidrio; al norte, toldo claro.
 for(const s of [C-9,C-5]){const D=2.4,r=1.95,q=[[s-r,2.5,D-1.7],[s+r,2.5,D-1.7],[s+r,2.5,D+1.7],[s-r,2.5,D+1.7]];for(let i=0;i<4;i++){e.plano(i%2?0xa9b8a4:0xbccab6,[[s,3.35,D],q[i],q[(i+1)%4]],'calMonserrate',[3,0,1,0,1,0]);const [a,z]=[q[i],q[(i+1)%4]];e.plano(0xb2c1ad,[[a[0],2.32,a[2]],a,z,[z[0],2.32,z[2]]])}e.vara(0x4a4c4a,[s,Y,D],[s,3.3,D],.04,4);pa('warm',0xffffff,s,2.45,.5,.06,D+.1)}
 toldo(e,C+3,C+10.6,2.7,3.3,.15,3.4,0xcfcabd,{caida:.22,f:1.8});bombillos(e,C+3.4,C+10.4,2.5,3,1)
 for(const [a,z] of [[C-10.9,C-3],[C+3,C+10.7]]){e.luz(0xb98a4a,(a+z)/2,Y+.1,z-a,2.3,.03,2.6);e.vidrio(a,z,1.1,1.25,3.62)}
 for(let k=0;k<4;k++){const s=C+[-9.6,-4.6,4.6,8.8][k];bloque(0x8a6a48,s,1,1.9,1.1,.06,.9);for(const d of [-.95,.95])bloque(0x5a4636,s+d,Y,2.1,.42,.85,.42)}
 // Garaje gris del extremo sur y uno igual al norte.
 for(const s of [3,L-3]){bloque(0x55585c,s,Y,-.02,4.2,2.7,.1);divisiones(e,s,Y,4.2,2.7,5,.09,0x3f4246,.05)}
}
function* esquina86A(b,ring){
 // Torre angosta de ladrillo: un paño ciego entre dos calles de ventana y antepecho gris.
 const c=0xb07a5e,G=0x3b3f46,H=23.8,r=[[322.6,693],[338.4,693.4],[338,705.8],[322.4,705]];cuerpo(b,r,H,c,LAD)
 const e=marcoB(b,r[3],r[0]),{L,bloque,pa}=e
 for(const [s,w] of [[3.6,2.2],[9.4,1.9]]){pa('solid',G,s,2.9,w,H-3.3,.02);for(let k=0;k<7;k++)pa('glass',VIDRIO,s,3+k*2.95,w-.1,1.65,.045)}
 const n=marcoB(b,r[0],r[1]);for(const [s,w] of [[2.4,3.4],[8,3.6],[13.2,3]]){n.pa('solid',G,s,2.9,w,H-3.3,.02);for(let k=0;k<7;k++)n.pa('glass',VIDRIO,s,3+k*2.95,w-.1,1.65,.045)}
 yield
 bloque(c,6.4,Y,3.6,11,.4,.25,LAD);for(let k=0;k<9;k++){const [x,,z]=e.p(1.5+k*1.15,0,2.5+.6*(k%2));k%2?arbustoOnce(b,x,z,.8,.35):planta(b,x,.4,z,8,1,[0x7f9468,0x6b8458,0x93a57c],k)}
 bloque(0x26282b,1.1,Y,.1,2.2,2.1,.1)
 // Mojón de la Asociación Zona Rosa en la esquina.
 const m=marcoB(b,[318.2,691.9],[318.2,690.8]);m.bloque(0x7f7f7d,m.L/2,Y,-.6,m.L,1.75,.8,CON);m.bloque(0x6d6d6b,m.L/2,Y,-.68,m.L+.2,.25,.96,CON);m.aviso('rosa',m.L/2,1.5,.14,.23,2)
}

// ---------- De la 86A a la 87, costado occidental ----------
// Edificio de la 86A-17: terrazas corridas de ladrillo con celosía, tras reja y jardín.
function* terrazas(b,ring){
 const c=0xb58a6c,H=25.4,x=310.6
 cuerpo(b,[[286.6,611],[301.4,621.4],[x,621.3],[x,676-4],[296.8,676.4],[296.2,655.2],[287.2,650]],H,c,LAD)
 const e=marcoB(b,[x,621.3],[x,672]),{L,bloque,pa}=e
 const tramos=[[.2,18.6,2.9],[20.6,31.4,1.6],[33.4,L-.2,4.2]]
 for(let k=0;k<7;k++){
  const y=3.3+k*3
  for(const [i,[a,z,D]] of tramos.entries()){
   // Antepecho, su celosía, el cielo de madera y al fondo el vidrio en sombra.
   const q=a+(i===1?0:(k%2)*.7),f=z-(i===2?(k%2)*.9:0)
   e.plano(c,[[q,y,D],[q,y+1.15,D],[f,y+1.15,D],[f,y,D]],LAD,[0,0,0,.4,(f-q)/3,.4,(f-q)/3,0]);e.plano(0xc79f82,[[q,y+1.15,D],[q,y+1.15,D-.3],[f,y+1.15,D-.3],[f,y+1.15,D]])
   e.plano(0x7b5238,[[q,y,0],[q,y,D],[f,y,D],[f,y,0]]);for(const [s,r] of [[q,1],[f,-1]])e.plano(0xa67d61,r>0?[[s,y,0],[s,y+1.15,0],[s,y+1.15,D],[s,y,D]]:[[s,y,D],[s,y+1.15,D],[s,y+1.15,0],[s,y,0]],LAD)
   pa('solid',0x5c4131,(q+f)/2+(k%2?1:-1)*.8,y+.78,(f-q)*.62,.2,D+.02);pa('glass',VIDRIO,(a+z)/2,y+.4,(z-a)*.84,2,.04)
  }
  if(k<3)for(const s of [4,9.5,37,41.5]){const [X,,Z]=e.p(s,0,(s<20?2.9:4.2)-.4);arbustoOnce(b,X,Z,.6,y+1.05)}
 }
 yield
 {const f=marcoB(b,[x,672],[296.8,676.4]);for(let k=0;k<7;k++){f.pa('glass',VIDRIO,3.4,4+k*3,3,1.5,.04);f.pa('glass',VIDRIO,10.4,4+k*3,3.6,1.5,.04)};f.bloque(c,7,3,0,1.8,H-3,.5,LAD)}
 for(const s of [19.6,32.4])bloque(c,s,Y,0,2,H-.6,2.2,LAD)
 // Planta baja en columnas, la escalera y la portería.
 pa('solid',0x3a2c24,L/2,Y,L,2.9,.03);for(const s of [.6,6,12,26,37,43,L-.6])bloque(c,s,Y,.2,.9,2.9,1.6,LAD)
 e.luz(0xd9a860,29,Y+.8,3,2,.06,2.8);for(let k=0;k<5;k++)bloque(k%2?0xa58e76:0xb29b83,29,Y,.4,4.4,.8-k*.16,2+k*.5)
 const m=(a,z,h)=>bloque(0xa8765a,(a+z)/2,Y,5.1,z-a,h,.35,LAD)
 m(9,18.6,.55);reja(e,9,18.6,.9,1.35,5.25);m(18.6,22.6,2.3);m(33.6,L,2.3);reja(e,22.6,33.6,Y,2.2,5.25)
 for(let k=0;k<7;k++){const [X,,Z]=e.p(9.8+k*1.35,0,3.6);k%2?arbustoOnce(b,X,Z,1.6,.35):planta(b,X,.6,Z,9,1.3,HOJA,k)}
 // Paños de celosía sobre el parqueo del norte.
 for(const s of [2.6,5.4])pa('solid',0x6a4a38,s,1.2,1.3,1.7,1.82)
}
function* rigoletto(b,ring){
 const W=0xd9dadb,x=310.8
 cuerpo(b,[[291.3,611],[x,610.4],[x,621.2],[291.3,621.3]],6.3,W,CON)
 const e=marcoB(b,[x,610.4],[x,621.2]),{L,bloque,pa}=e
 bloque(W,L/2,3.1,-.05,L,.3,1.2);bloque(W,L/2,6,-.05,L,.3,1.2);for(const s of [.12,3.4,5.7,7.1,L-.12])bloque(W,s,3.1,0,.24,3,1.15)
 for(const [s,w] of [[1.8,3],[9,3.4]]){pa('solid',0xb49a6e,s,3.4,w,1.05,1);pa('glass',VIDRIO,s,4.45,w,1.5,1);divisiones(e,s,4.45,w,1.5,3,1.03,0x55585a);pa('solid',0x55585a,s,5.45,w,.06,1.03)}
 pa('solid',0x3a3f42,4.55,3.4,2.1,2.6,.05);seto(e,3.5,5.6,3.4,.9,.75,.4)
 // Placa gris con la R.
 bloque(0x5b5e60,6.4,3.5,1.12,1.5,2.3,.1);pa('calMonserrate',0xc9cbca,6.4,3.58,1.36,2.14,1.24,1,brillo(4));e.aviso('rigoletto',6.3,3.9,1.15,1.26,3)
 yield
 e.luz(0xc98a4a,8.6,Y,4,2.5,.05,2.4);e.vidrio(6.6,10.6,Y,2.5,.1);bloque(NEGRO,5,Y,.02,1.2,2.4,.08);pa('glass',0x8fb0a6,2.2,1.4,1.7,1.1,.04)
 reja(e,.1,3.2,Y,2.1,4.6);reja(e,8.4,L,Y,2.1,4.6)
}
function* casaGris(b,ring){
 const C=0x7c7d6e,x=310.9
 cuerpo(b,[[286,600.8],[x,600.3],[x,610.4],[286.3,610.8]],6.2,C,CON)
 const e=marcoB(b,[x,600.3],[x,610.4]),{L,bloque,pa}=e
 ventana(e,7,4.6,4.2,.7,.02,0x3a3b38,.05);divisiones(e,7,4.6,4.2,.7,5,.06);pa('solid',0xd8d8d2,2,3.5,2,1.9,.03);pa('glass',VIDRIO,2,3.75,1.45,1.4,.06);bloque(0x6a6b5e,L/2,6.1,-.1,L,.18,.4)
 bloque(0x2a2c2e,6.5,Y,.02,3.4,2.4,.08);ventana(e,2.2,1.2,1.6,1.2,.02)
 reja(e,.1,L-.1,Y,2.2,4.6);for(const s of [3.4,6.6])bloque(0xa83238,s,Y,4.55,.14,2.3,.12)
 yield
}
function* crossfit(b,ring){
 const G=0x6d7073,x=310.6
 cuerpo(b,[[290.8,590.7],[x,590.3],[x,600.2],[291.1,600.6]],6.6,G,CON)
 const e=marcoB(b,[x,590.3],[x,600.2]),{L,bloque,pa}=e
 pa('calMonserrate',0x35302c,L/2,3.1,L-.8,2.3,.03,1,brillo(3));for(const s of [.25,L-.25])bloque(G,s,Y,0,.5,5.2,1.1,CON);bloque(0x8a6e58,5.4,Y,.3,.8,5.1,.6,LAD)
 bloque(G,L/2,5.4,-.05,L,1.2,1.2,CON);e.aviso('crossfit',2.4,5.72,.5,1.17,5);bloque(0x55585b,L/2,2.8,0,L,.3,1.1);reja(e,.6,L-.6,3.1,.9,1.05,0x2a2c2e,.6)
 yield
 // Jardín alto del frente.
 for(let k=0;k<9;k++){const [X,,Z]=e.p(.7+k*1.1,0,2.2+.9*(k%3));k%4===2?planta(b,X,.4,Z,8,1.1,HOJA,k):arbustoOnce(b,X,Z,1.2+.5*(k%2),.35)}
}
// Balcones curvos blancos a lado y lado de un cuerpo de ladrillo.
function* balcones(b,ring){
 const c=0xb0705c,W=0xe2dfd6,x=308.8,H=22.8
 cuerpo(b,[[285.3,570.8],[x,570.4],[x,590.2],[285.8,590.8]],H,c,LAD)
 const e=marcoB(b,[x,570.4],[x,590.2]),{L,bloque,pa}=e,C=L/2
 bloque(c,C,3.3,0,5.4,H-3.6,1.1,LAD);bloque(c,C-1.7,4,1,2,H-4.6,.5,LAD)
 for(let k=0;k<7;k++){
  const y=3.5+k*2.75
  pa('glass',VIDRIO,C+1.1,y+.7,2,1.5,1.13);pa('glass',VIDRIO,C-1.5,y+.7,1.4,1.5,1.53)
  if(!k){pa('glass',VIDRIO,C,y+.6,4.9,1.8,1.56)}
  for(const d of [-1,1]){
   const a=C+d*2.7,z=C+d*(L/2-.3),q=[[0,1.1],[.35,1.75],[.72,1.55],[1,.5]].map(([t,D])=>[a+(z-a)*t,D])
   for(let j=0;j<3;j++){const [A,B]=d>0?[q[j],q[j+1]]:[q[j+1],q[j]]
    e.plano(W,[[A[0],y-.1,A[1]],[A[0],y+.5,A[1]],[B[0],y+.5,B[1]],[B[0],y-.1,B[1]]]);e.plano(0x8f9496,[[A[0],y+.92,A[1]],[A[0],y+1,A[1]],[B[0],y+1,B[1]],[B[0],y+.92,B[1]]]);if(k<4)e.plano(0x8f9496,[[A[0],y+.7,A[1]],[A[0],y+.74,A[1]],[B[0],y+.74,B[1]],[B[0],y+.7,B[1]]])
   }
   for(const [Q,k2] of [[y+.5,0xb8a796],[y-.1,0xc9c6bd]]){const r=[[a,Q,0],...q.map(([s,D])=>[s,Q,D]),[z,Q,0]],o=(d>0)===(Q>y)?r:r.reverse();e.plano(k2,[o[0],o[1],o[2],o[3]]);e.plano(k2,[o[0],o[3],o[4],o[5]])}
   pa('glass',VIDRIO,(a+z)/2,y+.5,abs(z-a)-.6,2,.05)
  }
 }
 yield
 // Zócalo de piedra clara, garaje de listones, puerta de madera y jardín.
 for(const [s,w] of [[2.2,4.2],[C,3.4],[L-2.2,4.2]])bloque(W,s,Y,0,w,3,1,CON)
 bloque(0x9a6a3c,C+3.1,Y,.3,3,2.6,.1);divisiones(e,C+3.1,Y,3,2.6,2,.42,0x4a4c4e,.1);for(let k=1;k<7;k++)pa('solid',0x3a2a20,C+3.1,Y+k*.37,3,.07,.415)
 e.luz(0xd9a860,C-3.6,Y,2.6,2.6,.35,3);bloque(0x9a6230,C-3,Y,.36,1.1,2.5,.08)
 for(let k=0;k<12;k++){const s=[.8,1.9,3,4.1,8.6,9.6,10.6,14.8,16,17.2,18.2,19][k],[X,,Z]=e.p(s,0,2.4+.8*(k%3));k%4===1?planta(b,X,.4,Z,7,.9,HOJA,k):arbustoOnce(b,X,Z,.8+.4*(k%3),.35)}
}
// Ladrillo y piedra crema: mirador curvo en el centro y balcones de hierro a los lados.
function* crema(b,ring){
 const c=0xa9705a,P=0xd9c49c,H=23.4,x=310.8
 cuerpo(b,[[284.8,551],[x,550.6],[x,570.2],[285.3,570.8]],H,c,LAD)
 const e=marcoB(b,[x,550.6],[x,570.2]),{L,bloque,pa}=e,a=6,z=14.4
 const q=[[a,0],[a+1.1,1.6],[a+3,2.6],[z-3,2.6],[z-1.1,1.6],[z,0]]
 for(let j=0;j<5;j++){const [A,B]=[q[j],q[j+1]];e.plano(P,[[A[0],2.9,A[1]],[A[0],H,A[1]],[B[0],H,B[1]],[B[0],2.9,B[1]]],CON,[0,0,0,7,1,7,1,0]);const m=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t+.04]
  for(let k=0;k<7;k++){const y=4+k*2.8,[s,D]=m(.04),[S,E]=m(.96);e.plano(VIDRIO,[[s,y,D],[s,y+1.35,D],[S,y+1.35,E],[S,y,E]],'glass')}}
 e.plano(P,[[a,H,0],[a+1.1,H,1.6],[z-1.1,H,1.6],[z,H,0]].reverse());e.plano(P,[[a+1.1,H,1.6],[a+3,H,2.6],[z-3,H,2.6],[z-1.1,H,1.6]].reverse())
 for(const s of [2.2,17.4])for(let k=0;k<7;k++){const y=3.6+k*2.8;ventana(e,s,y,1.9,2,.02,0xd8cdb8,.08);bloque(0x2b2f33,s,y-.12,.05,2.3,.12,.75);bloque(0x3a4044,s,y+.82,.7,2.3,.06,.08);if(k<4)divisiones(e,s,y,2.3,.85,8,.76,0x2b2f33,.035)}
 yield
 bloque(P,L/2,Y,0,L,2.7,.3,CON);bloque(P,L/2,3,-.05,L,.3,.7,CON);for(const s of [4.6,10,12.4,15])bloque(NEGRO,s,Y,.3,1.3,2.2,.06);e.luz(0xd9a860,8,Y+.2,1.6,2,.33,2.6);bloque(0x1d1e20,2.1,Y,.28,3,2.5,.06)
 seto(e,5,15.6,.7,.6,3,.7);bloque(0xa8604a,10.3,Y,2.9,10.8,.4,.95,LAD)
}
function* alisos(b,ring){
 const c=0xb06a52,x=307.6,H=24
 cuerpo(b,[[284.4,530.9],[x,530.5],[x,550.4],[284.8,551]],H,c,LAD)
 const e=marcoB(b,[x,530.5],[x,550.4]),{L,bloque,pa}=e
 // Tres cuerpos salidos sobre la planta baja en columnas.
 for(const [s,w,D] of [[4.1,7.2,2.6],[16.2,7.2,2.6]]){bloque(c,s,3.6,0,w,H-3.6,D,LAD);for(let k=0;k<7;k++){const y=4.6+k*2.8;pa('glass',VIDRIO,s-w*.22,y,w*.46,1.35,D+.03);pa('glass',VIDRIO,s+w*.28,y,w*.28,1.35,D+.03);if(s<9)pa('solid',0x8f523e,s,y-.35,w,.12,D+.02)}}
 for(let k=0;k<7;k++){const y=4.6+k*2.8;for(const s of [8.9,11.3])pa('glass',VIDRIO,s,y,1.7,1.35,1.03);pa(CON,0xb5a88f,10.2,y-1.35,4.6,1.2,1.02,3)}
 bloque(c,10.2,3.6,0,4.8,H-3.6,1,LAD)
 yield
 pa('solid',0x3b2b24,L/2,Y,L,3.2,.03);for(const s of [.6,4.2,7.8,12.4,16.2,L-.6])bloque(c,s,Y,1.6,.6,3.25,.7,LAD)
 e.luz(0xd9a860,10,Y+.2,2.4,2.2,.05,2.6);e.aviso('alisos',10.4,3.75,.3,1.05,2)
 bloque(0xa8604a,L/2,Y,5,L-.4,.75,.3,LAD);reja(e,.4,L-.4,1.1,1.1,5.15)
}
// La cara de la 86A: ladrillo, miradores ochavados y locales a la calle.
function* edificio86A(b,ring){
 const c=0xb98468,H=21.4;cuerpo(b,ring,H,c,LAD)
 for(const [i,j] of [[5,6],[7,8]]){const [x,z]=ring[i],[X,Z]=ring[j],e=marcoB(b,[x,z],[X,Z]),{L,pa,bloque}=e
  for(let k=0;k<6;k++){const y=4.6+k*2.85;if(L>7){pa('glass',VIDRIO,2,y,2.6,1.4,.04);bloque(c,6.2,y-.9,0,3.2,2.4,.7,LAD);pa('glass',VIDRIO,6.2,y,2.7,1.35,.73)}else pa('glass',VIDRIO,L/2,y,L*.7,1.4,.04)}
  pa('calMonserrate',0x6d5c4e,L/2,Y+.3,L-1,2.5,.03,1,brillo(3));e.vidrio(.5,L-.5,Y+.3,2.5,.09)
  yield
 }
}

// ---------- De la 86A a la 87, costado oriental ----------
// Las dos casas de Catastro dentro del lote ya no asoman sobre el muro: quedan como cobertizos.
function* cobertizo(b,ring){cuerpo(b,ring,2.5,0x8a7a64,CON);yield}
function* ladrilloOriental(b,ring){
 const c=0xa9664e,H=25.2;cuerpo(b,ring,H,c,LAD)
 const [x,z]=[332.6,575.5],e=marcoB(b,[332.8,587.2],[x,z]),{L,bloque,pa}=e
 for(let k=0;k<7;k++){const y=4.6+k*2.85;pa('glass',VIDRIO,4.6,y,7.4,1.5,.04);divisiones(e,4.6,y,7.4,1.5,4,.06);pa('glass',VIDRIO,10.3,y-.4,1.5,2,.04)}
 yield
 bloque(c,4.8,3,0,8.4,1.05,.9,LAD);bloque(0x2b2725,3.4,Y,.02,5,2.5,.05);e.luz(0xd9a860,7.3,Y,1.8,2.4,.05,2.8);bloque(c,10.9,Y,1.2,1.4,1.5,1.6,LAD);{const [X,,Z]=e.p(10.2,0,1.7);planta(b,X,.7,Z,8,.9,HOJA,3)}
}
function* doce87(b,ring){
 // En 2025 estaba en obra gris con malla: se deja la estructura terminada, losas claras y machones.
 const G=0xb9b4a8,H=28;cuerpo(b,ring,H,0x8d7f70,CON)
 const e=marcoB(b,[330.3,574.4],[329.6,547]),{L,bloque,pa}=e
 for(let k=0;k<9;k++){const y=3.2+k*2.75;pa('glass',VIDRIO,L/2,y+.7,L-1,1.9,.03);bloque(G,L/2,y,-.02,L,.7,.4,CON)}
 for(let k=0;k<=6;k++)bloque(0xa8927c,.5+k*(L-1)/6,3.2,0,.9,H-3.2,.25,LAD)
 yield
 pa('calMonserrate',0x7d6b56,L/2,Y,L-1,2.7,.03,1,brillo(2));e.vidrio(.5,L-.5,Y,2.7,.1)
}
function* oriente(b){
 // Muro de piedra del lote arbolado, con su portón pintado.
 const p=z=>enMarco(N,en(N,z),PIEDRA[2]),A=p(PIEDRA[0]),B=p(PIEDRA[1]),e=marcoB(b,A,B),{L,bloque,pa}=e
 for(const [a,z] of [[0,L*.63],[L*.63+5,L]]){bloque(0x988a70,(a+z)/2,Y-.1,-.4,z-a,2.65,.4,CON);bloque(0x8a8170,(a+z)/2,Y+2.55,-.46,z-a,.12,.52)}
 for(let k=0;k<110;k++){const s=suerte(k,1)*L,w=.32+.4*suerte(k,2),h=.2+.22*suerte(k,3),y=Y+2.2*suerte(k,4);if(s>L*.63-.8&&s<L*.63+5.8)continue;pa('solid',[0x8b7d64,0xa89a7e,0x83765f,0xaf9f82,0x97825f][k%5],s,y,w,h,.015)}
 bloque(0x1f2123,L*.63+2.5,Y,-.3,5,2.5,.12);for(let k=0;k<9;k++){const s=L*.63+.6+k*.48;e.plano([0xc9c6be,0xd87a35,0xc9c6be][k%3],[[s,1,-.165],[s+.1,2.1,-.165],[s+.42,2.2,-.165],[s+.3,1.1,-.165]])}
 yield
}

// ---------- De la 82 a la 85: los dos frentes que faltaban ----------
function* hooters(b,ring){
 const W=0xe2e0da,O=0xd9652f,x=313.4
 cuerpo(b,ring,6.6,W,CON,[0])
 const e=marcoB(b,[ring[0][0],992.6],[x,982.6]),{L,bloque,pa}=e
 e.salon(.2,L-.2,Y+.05,2.8,4,{fondo:0x9a5a30,muro:0x7a4a2c,cielo:0x2a201a,f:3});e.estantes(1,L-1,1.3,1.4,-3.8,[0xd9b25a,0xe8641f,0x7a2d22,0xe8e4da],4,.24)
 bloque(W,L/2,3.2,-.1,L,3.2,.3,CON);bloque(0x3a3d42,L/2,6.4,-.2,L,.8,.6);ventana(e,3,4.1,3,1.5,.22,0xcfcdc6,.08);ventana(e,7.6,4.1,3,1.5,.22,0xcfcdc6,.08)
 bloque(W,3,5.62,.1,3.4,.72,.14);e.aviso('hooters',3,5.74,.42,.27,8)
 yield
 toldo(e,.05,L-.05,2.65,3.6,.25,4,O,{caida:.32,f:2.2});bombillos(e,.3,L-.2,2.5,3.6,1)
 // Cierre de la terraza: tablas naranja y vidrio encima, sin el texto de la publicidad.
 for(let k=0;k<4;k++){const a=.2+k*(L-.4)/4;bloque(k%2?0xd9652f:0xe07038,a+(L-.4)/8,Y+.1,3.9,(L-.4)/4-.12,1.25,.08);e.vara(NEGRO,[a,Y,3.94],[a,2.65,3.94],.035,4)}
 e.vidrio(.2,L-.2,1.75,.8,3.95)
}
// Entrada del parqueadero de la 83: caseta negra con su franja y el paso libre a un lado.
function* parqueadero(b,ring){
 const e=marcoB(b,[292.4,978.4],[292.4,982]),{L,bloque}=e
 bloque(0x232428,L/2,Y,-2.4,L-.4,2.7,2.4);bloque(0x5a3a86,L/2,2.2,.01,L-.6,.7,.04);e.luz(0x2f8fb5,L/2,Y+.3,L-1,1.4,.03,3);bloque(0x18191b,L/2,3.05,-2.5,L-.2,.12,2.7)
 yield
}
function* storia(b,ring){
 const G=0x77736b,C=0x5d5146
 cuerpo(b,ring,9.4,G,CON,[0])
 const e=marcoB(b,ring[0],ring[1]),{L,bloque,pa}=e
 e.salon(.2,L-.2,Y+.05,2.8,5,{fondo:0x7a1f24,muro:0x5a2a22,cielo:0x1f1816,f:3});e.estantes(5.6,L-.6,1.2,1.5,-4.8,[0xd9b25a,0x7a2d22,0x3f6b32,0xe8e4da],4,.24)
 // Corazón rojo de la entrada.
 for(const d of [-1,1]){const q=[[0,1],[.75,1.75],[.62,2.45],[.25,2.5],[0,2.15]].map(([a,h])=>[4+d*a,h,.05]);e.plano(0xc4242c,[q[0],q[1],q[2],q[4]],'calMonserrate',brillo(6));e.plano(0xc4242c,[q[2],q[3],q[4]],'calMonserrate',brillo(6))}
 bloque(G,L/2,3.3,-.1,L,3.4,.35,CON);pa('glass',VIDRIO,L/2+.6,3.8,6.4,1.5,.27);bloque(C,1.6,3.6,.1,1.6,1.9,.2)
 bloque(0x6a6862,L/2,5.75,-.1,L,1.15,1);e.aviso('storia',L/2,6.1,.34,.92,6)
 yield
 // Tercer piso retirado, con matas, y la pérgola clara de arriba.
 bloque(G,L/2,6.9,-.3,L,.4,.8,CON);pa('glass',VIDRIO,L/2,7.5,7.6,1.2,.03);divisiones(e,L/2,7.5,7.6,1.2,7,.06)
 for(let k=0;k<8;k++){const [X,,Z]=e.p(.8+k*1.3,0,.3);arbustoOnce(b,X,Z,.6,7.2)}
 for(let k=0;k<9;k++)e.vara(0xc9cac6,[.4+k*(L-.8)/8,9.5,-2.6],[.4+k*(L-.8)/8,9.8,.9],.05,3);bloque(0xc9cac6,L/2,9.75,.85,L-.3,.1,.1)
 toldo(e,.1,L-.1,2.8,3.3,.3,2.3,0x5b4636,{caida:.12,f:1.8});bombillos(e,.4,L-.3,2.62,2,.9)
 seto(e,0,2.6,Y,1.7,2.3,.7);seto(e,4.6,L,Y,1.7,2.3,.7)
}

// ---------- Suelo y mobiliario ----------
// Focos de la noche sobre el andén: bares, vitrinas y porterías. [x,z,fuerza,radio]
const focos=[
 ...[784,788,792].map(z=>[301,z,.7,2.4]),...[799,803,807,811].map(z=>[301,z,.7,2.4]),...[767,771].map(z=>[297.5,z,.6,2.6]),...[734,738,742,746].map(z=>[299.6,z,.8,2.8]),...[723,727,731].map(z=>[300,z,.75,2.4]),
 ...[810,814,818].map(z=>[315,z,.6,2]),...[786,790,795,799,803,807].map(z=>[318,z,.65,2.6]),[316,773.8,1.1,2.6],...[778,782,746,750,754,760].map(z=>[316.6,z,.55,2.2]),[316,725.6,1.1,2.8],...[717,721,730,734].map(z=>[317.6,z,.6,2.4]),
 // De la 82 a la 84A, lo que sale por las puertas de cada costado: [z sur,z norte,d,fuerza].
 ...[[1112,1094,-8,.5],[1093,1073,-8,.75],[1071,1051,-5.2,.65],[1049,1036,-8,.4],[1011,984,-5.6,.75],[982,940,-5.2,.6],[938,917,-8,.75],[1112,1104,7,.4],[1101,1070,11.6,.5],[1066,1024,11,.35],[1020,993,11,.55],[980,943,13,.75],[941,916,9.4,.6]].flatMap(([a,z,d,f])=>Array.from({length:round((a-z)/4)+1},(_,k)=>[...enMarco(S,en(S,a-k*4),d),f,2.5])),
 ...postes.map(([m,s,d])=>[...enMarco(m,s,d+(d>0?-1:1)),.9,3.2])
]
const luzPiso=(x,z)=>{let l=.08;for(const [X,Z,f,r] of focos){const d=((x-X)**2+(z-Z)**2)/(r*r);if(d<9)l+=f*Math.exp(-d*.5)}return min(1.5,l)}
// Paño de adoquín en un marco de calle; las caras miran hacia arriba.
function pano(b,m,s0,s1,d0,d1,c,{y=Y,t=1.28,paso=3.4,mat='baldosaT'}={}){
 const n=max(1,ceil((s1-s0)/paso-.01)),k=max(1,ceil((d1-d0)/paso-.01)),fino=mat==='baldosaT'
 for(let i=0;i<n;i++)for(let j=0;j<k;j++){
  const q=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,e])=>[s0+(s1-s0)*a/n,d0+(d1-d0)*e/k]),p=q.map(([s,d])=>{const [x,z]=enMarco(m,s,d);return [x,y,z]})
  b.face(mat,p,Array.isArray(c)?c[(i*7+j*3)%c.length]:c,q.flatMap(([s,d])=>[d/t,s/t]),fino?p.map(([x,,z])=>[0,1+luzPiso(x,z),0]):null)
 }
}
const LADO=[0xbfa390,0xbb9f8c,0xc2a794],CARRO=[0x9f7d73,0x9c7a70,0xa28076],GRIS=0x8f8d88
function* sueloMedio(b){
 const z=(a,e)=>[en(M,a),en(M,e)],A=(a,e,d0,d1,c=LADO,o)=>pano(b,M,...z(a,e),d0,d1,c,o)
 // Calzada en adoquín, con la cañuela de rejilla y la raya blanca discontinua de cada lado.
 A(828,697,-3.3,3.3,CARRO,{y:.212,t:1.5,paso:3.3});yield
 for(const d of [-3.45,3.45])A(828,697,d-.15,d+.15,0x5d5b57,{y:.212,mat:'solid',paso:4.4})
 for(let q=825;q>700;q-=3.6)for(const d of [-2.55,2.55])A(q,q-1.3,d-.06,d+.06,0xe4e0d6,{y:.222,mat:'solid'})
 yield
 // Occidente: del bordillo al frente de cada predio.
 for(const [a,e,d1] of [[827,813.8,12.4],[813.8,797,9],[797,780.4,9.1],[780.4,777.6,18],[777.6,764.2,14.6],[764.2,748.3,14.4],[748.3,732.3,12.6],[732.3,721,12.8],[721,702.6,9.4]])A(a,e,3.85,d1)
 yield
 // Oriente, con las terrazas.
 for(const [a,e,d1] of [[827,818,5.2],[818,808,8.2],[808,793.6,13.6],[793.6,783.4,12.6],[783.4,765.6,10.2],[765.6,742.7,10.6],[742.7,708.4,11],[708.4,692.8,11]])A(a,e,-d1,-3.85)
 // Guía táctil gris corrida a cada lado.
 for(const [a,e,d] of [[826,702,7.4],[783,697,-5.2]])A(a,e,d-.18,d+.18,GRIS,{y:Y+.006,t:.52,paso:4.4})
 yield
}
// Andenes de la 82 a la 84A: [z sur,z norte,d de la fachada]. Cada celda dibuja los suyos.
const ANDENES={
 1:[[1115,1102,8.6],[1102,1070,13.9],[1070,1037,13.4],[1037,992,13.6],[992,982.2,13],[982.2,978,10.2],[978,968,13.4],[968,942,15.8],[942,928,10.3],[928,914,14.6]],
 '-1':[[1112.6,1093,9.6],[1093,1083,10.6],[1083,1072.2,10.9],[1072.2,1060,6.2],[1060,1050,5.9],[1050,1037,11.2],[1037,1034,7.4],[1034,1012,7.6],[1012,1003,10.9],[1003,992.4,5.7],[992.4,983,10.6],[983,939.4,5.8],[939.4,916,10.4]]
}
function* sueloSur(b,celda){
 for(const lado of [1,-1])for(const [a,z,d] of ANDENES[lado]){
  if('1_'+floor(((a+z)/2+243)/256)!==celda)continue
  const s0=en(S,a),s1=en(S,z)
  if(lado>0)pano(b,S,s0,s1,2.95,d,[0xb18c7b,0xad8877,0xb59080]);else pano(b,S,s0,s1,-d,-3.65,LADO)
  pano(b,S,s0,s1,lado*4.6-.16,lado*4.6+.16,GRIS,{y:Y+.006,t:.52,paso:4.4})
  yield
 }
}
function* sueloNorte(b){
 const A=(a,e,d0,d1,c,o)=>pano(b,N,en(N,a),en(N,e),d0,d1,c,o),ROJO=[0xb08572,0xac806d,0xb48a77],LOSA=[0x9c9a94,0x96948e,0xa3a19b]
 A(666,621.4,3.75,9,ROJO);A(666,621.4,9,14,ROJO);A(621.4,590.2,3.75,13.2,LOSA);A(590.2,570.4,3.75,7.6,LOSA);A(570.4,550.6,3.75,10,ROJO);A(550.6,538,3.75,8.6,LOSA);A(550.6,538,8.6,13.4,ROJO)
 yield
 A(588,574.6,-10.6,-3.8,LOSA);A(664,589,-7.5,-5.1,LOSA);A(574.6,546,-7.6,-5.2,LOSA)
}
function* muebles(b,m,celda){
 const aqui=([k,s,d])=>k===m&&(!celda||'1_'+floor((enMarco(k,s,d)[1]+243)/256)===celda)
 for(const q of bancas)if(aqui(q))banca(b,q)
 for(const [k,s,d] of bolardos.filter(aqui)){palo(b,k,0x4a5355,[s,Y,d],[s,Y+.78,d],.075,5,.07);cara(b,k,[[s-.06,Y+.78,d-.06],[s-.06,Y+.78,d+.06],[s+.06,Y+.78,d+.06],[s+.06,Y+.78,d-.06]],0x5b6466)}
 yield
 for(const [k,s,d] of ciclas.filter(aqui)){for(const o of [-.38,.38])palo(b,k,0x4a5355,[s,Y,d+o],[s,Y+.8,d+o],.03,4);palo(b,k,0x4a5355,[s,Y+.8,d-.4],[s,Y+.8,d+.4],.03,4)}
 for(const [k,s,d] of canecas.filter(aqui))for(const o of [-.32,.32]){palo(b,k,0x85898a,[s+o,Y+.12,d],[s+o,Y+.95,d],.21,7,.24,'steel');palo(b,k,0x6b6f70,[s+o,Y+.95,d],[s+o,Y+1.1,d],.24,7,.12,'steel')}
 for(const q of postes)if(aqui(q))poste(b,q)
 for(const [k,za,zb,d,q,h,c,verde] of setos)if(k===m){
  const [A,B]=d>0?[enMarco(m,en(m,zb),d),enMarco(m,en(m,za),d)]:[enMarco(m,en(m,za),d),enMarco(m,en(m,zb),d)]
  macetero(marcoB(b,A,B),0,za-zb,Y,h,0,q,c,verde);yield
 }
}

// Predio: [frente, color de lejos, material, alto, vidrio]. De media distancia y lejos sólo queda el volumen con su color.
const predios={
 2048628793:[brasserie,0xa8202b,5.6],1510414530:[osk,0x3a2c26,7.2],1402076131:[belleFarma,0xa5654e,20.4],2141511960:[cimiBombon,0xc4c3bd,20],1047842794:[agadon,0x4a4d50,4.8],1752576785:[primi,0xa3563c,5.4],
 38448344:[parqueadero,0x4a4c4e,0],1322493625:[hooters,0xe2e0da,6.8],903307517:[storia,0x77736b,8.9],
 1986798247:[central,0x3a3836,4.9],1947138859:[(b,r)=>diLucca(b,r,false),0xe6e4de,5.2],1812365347:[(b,r)=>diLucca(b,r,true),0xe6e4de,4.4],
 1555523017:[terrazas,0xb58a6c,25.4],1185798449:[rigoletto,0xd9dadb,6.3],1460846523:[casaGris,0x7c7d6e,6.2],1422445240:[crossfit,0x6d7073,6.6],576745755:[balcones,0xb0705c,22.8],744925848:[crema,0xb98a6c,23.4],904737629:[alisos,0xb06a52,24],
 1862060785:[edificio86A,0xb98468,21.4],1989080014:[cobertizo,0x8a7a64,2.5],1805583926:[cobertizo,0x8a7a64,2.5],1617989322:[ladrilloOriental,0xa9664e,25.2],183658706:[doce87,0xa39a8c,28],
 1966729949:[fourSeasons,0xab6f58,20],1432027317:[sofitel,0xa9654d,21.6],1909111099:[esquina86A,0xb07a5e,23.8]
}
export const reemplazos13=new Set(Object.keys(predios).map(Number))
// El volumen sencillo cuesta menos que el edificio genérico de esa distancia.
export const sustituye=id=>reemplazos13.has(id)
function volumen(b,anillo,[,c,H],n){
 if(!H)return
 // Sin las muescas de menos de tres metros, que de lejos no se ven.
 const ring=anillo.filter(([x,z],i,l)=>{const [X,Z]=l[(i+1)%l.length];return l.length<6||hypot(X-x,Z-z)>3})
 cuerpo(b,ring,H,c,'solid')
 if(!n||H<9)return
 for(let i=0;i<ring.length;i++){
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=hypot(X-x,Z-z);if(l<7||abs(X-x)>abs(Z-z)||(x+X<620)!==(Z>z))continue
  const e=entre(b,[x,z],[X,Z]);for(let y=4.4;y<H-2;y+=5.8)e.pa('glass',VIDRIO,l/2,y,l*.8,2.6,.12)
 }
}
export function* carrera13(b,t,n,d){
 if(n===2)materiales()
 for(const [id,,,ring] of d[1]){
  const q=predios[id];if(!q)continue
  if(n===2)yield* q[0](b,ring);else volumen(b,ring,q,n)
  yield
 }
 if(n!==2)return
 if(t.id==='1_3'){yield* sueloMedio(b);yield* muebles(b,M);yield* oriente(b);yield* sueloNorte(b);yield* muebles(b,N)}
 else{yield* sueloSur(b,t.id);yield* muebles(b,S,t.id)}
}
export function obstaculosTerrazas(id,rect){
 if(/^1_[345]$/.test(id))obstaculos13(rect,id)
 // Vallas de obra de la acera norte de la Calle 85 (calle85.js).
 if(id==='1_4')for(const [x,z,X,Z] of [[111.2,824.5,147.5,825.75],[147.6,823.95,210,826.12]])rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.3,Math.atan2(Z-z,X-x),0,false)
}
// Los avisos genéricos de estos predios, y las franjas de jardín que quedan bajo el piso nuevo, sobran.
export function arboladoOnce(id,d){
 if(!/^1_[345]$/.test(id))return
 for(const [m,z,k,h] of arboles13){const [x,Z]=enMarco(m,en(m,z),k);if('1_'+floor((Z+243)/256)===id&&!d[3].some(a=>hypot(a[0]-x,a[1]-Z)<3))d[3].push([round(x*10)/10,round(Z*10)/10,h,4,1,1])}
 const mios=d[1].filter(p=>reemplazos13.has(p[0])).map(p=>p[3])
 const cerca=(x,z)=>mios.some(r=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[j],[A,C]=r[i],u=A-a,v=C-c,k=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));if(hypot(x-a-k*u,z-c-k*v)<1.6)return true;if((c>z)!==(C>z)&&x<(A-a)*(z-c)/(C-c)+a)s=!s}return s})
 if(d[6])d[6]=d[6].filter(([x,z])=>!cerca(x/10,z/10))
 if(d[8]){
  const [i,j]=id.split('_').map(Number)
  d[8]=d[8].filter(([a,c,u,v])=>!bajoPiso(i*256+(a+u/2)*.01,j*256-115+(c+v/2)*.01))
 }
}
// Andenes que lleva este módulo, de fachada a fachada.
const bajoPiso=(x,z)=>x>296&&x<323&&z>697&&z<827||x>306&&x<324&&z>538&&z<668
