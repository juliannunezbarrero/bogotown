// Interior de la T1 · mobiliario suelto: bancas, mesas, terraza, papeleras,
// materas, puntos de carga y máquinas. Las posiciones vienen de la planta.
import {F1,F3,TECHO,informacion,bancas,mesas,papeleras,materas,ejePapelera,barrasAltas,jardineras,estacionesBasura,sillasBebe,puntosCarga,dispensadoras,telefonos,buzon,carritos,stands} from './elDoradoPlano.js'
import {acero,oscuro,carbon,oro,cartel} from './elDoradoPiezas.js'
import {suelto} from './elDoradoTrazos.js'
const {PI,cos,sin,floor,abs}=Math
const inox=0xaeb4b6,calida=0xffe2b4

// --- Plantas ------------------------------------------------------------------
// Hoja de dos caras: tramos de media nervadura con la normal volcada hacia arriba.
function hoja(o,P,anchos,lado,color){
 for(let i=1;i<P.length;i++){
  const A=P[i-1],B=P[i],a=anchos[i-1],b=anchos[i],q=[[A[0]-lado[0]*a,A[1],A[2]-lado[1]*a],[A[0]+lado[0]*a,A[1],A[2]+lado[1]*a],[B[0]+lado[0]*b,B[1],B[2]+lado[1]*b],[B[0]-lado[0]*b,B[1],B[2]-lado[1]*b]]
  if(b<.002)q.pop()
  const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],n=[-d[1]*lado[1],d[0]*lado[1]-d[2]*lado[0],d[1]*lado[0]],l=Math.hypot(...n)||1,k=n[1]<0?-1/l:1/l,m=n.map(e=>e*k)
  o.cara('muro',q,m,color);o.cara('muro',q,m.map(e=>-e),color)
 }
}
const verdes=[0x4f7a45,0x3f6a3b,0x5d8a4d,0x6b9650]
const plantas=[
 (o,u,v,y,e=1)=>{ // palma areca: penachos arqueados
  for(let i=0;i<15;i++){const a=i*2.4,c=cos(a),s=sin(a),r=(.35+.5*((i*7)%11)/11)*e,h=(.75+.85*((i*5)%9)/9)*e,L=[-s,c],p=t=>[u+c*r*t*t*1.25+c*.05,y+h*(1.55*t-.6*t*t),v+s*r*t*t*1.25+s*.05];hoja(o,[p(0),p(.35),p(.62),p(.85),p(1.05)],[.012,.03,.10,.085,0].map(w=>w*e),L,verdes[i%4])}
 },
 (o,u,v,y,e=1)=>{ // ficus de hoja ancha: tronco y copa por capas
  o.cilindro(u,v,.03*e,y,y+.75*e,0x6b4f35,5,.022*e);for(let i=0;i<34;i++){const a=i*2.4,f=i/34,c=cos(a),s=sin(a),r=(.13+.30*sin(PI*(.18+f*.75)))*e,h=(.42+f*.98)*e,p=(k,z)=>[u+c*r*k,y+h+z*e,v+s*r*k];hoja(o,[p(.2,0),p(.75,.06),p(1.35,-.03)],[.02*e,.085*e,0],[-s,c],verdes[(i*3)%4])}
 },
 (o,u,v,y,e=1)=>{ // lengua de suegra: láminas erguidas
  for(let i=0;i<14;i++){const a=i*2.4,q=.05+.2*((i*7)%10)/10,c=cos(a),s=sin(a),h=(.45+.55*((i*3)%8)/8)*e,p=(t,k)=>[u+c*(q+k),y+h*t,v+s*(q+k)];hoja(o,[p(0,0),p(.6,.04),p(1,.07)],[.03,.04,0],[-s,c],i%3?0x47704a:0x9aa758)}
 }
]
function* materasT1(o){
 for(const [i,[u,v,y]] of materas.entries()){
  const M=suelto(o,u,v,0,y),c=[0xdad7cd,0x3a3f42,0xb98d5a][i%3]
  M.usa(i%3===2?'madera':'concreto');if(i%2)M.torno(0,0,0,[[.29,0],[.41,.62],[.41,.7],[.36,.7]],c,14,false);else{M.caja(-.36,.36,-.36,.36,.05,.7,c,'at');M.usa('metal',true);M.caja(-.32,.32,-.32,.32,0,.05,carbon,'at');M.usa('concreto',true);for(const [a,b,d,e] of [[-.36,.36,-.36,-.31],[-.36,.36,.31,.36],[-.36,-.31,-.31,.31],[.31,.36,-.31,.31]])M.caja(a,b,d,e,.62,.72,c,'a')}
  M.usa('tela',true);M.disco(0,.64,0,.37,0x3b2c20,10);for(let k=0;k<4;k++)M.torno(.25*cos(k*1.7),.25*sin(k*1.7),.64,[[.06,0],[.03,.035]],0x8d8a80,5)
  o.fino=false;plantas[i%3](o,u,v,y+.62,1.05);yield
 }
}
// --- Asientos -----------------------------------------------------------------
const bancaT1=function*(o,G,u,v,a,n,y,j){
 const M=suelto(o,u,v,a,y),l=n*.62,c=j%3===1?0x3c4a5c:0x2a2e32
 M.usa('metal');M.caja(-l/2+.05,l/2-.05,-.03,.05,.31,.37,0x8f9698,'')
 for(const s of [-l*.36,l*.36]){M.caja(s-.03,s+.03,-.02,.04,.04,.31,0x8f9698,'at');M.caja(s-.035,s+.035,-.3,.3,.015,.045,inox,'a')}
 M.usa('metal',true);for(const s of [-l*.36,l*.36])for(const d of [-.27,.27])M.caja(s-.03,s+.03,d-.03,d+.03,0,.015,carbon,'at')
 const perfil=[[-.25,.40],[-.255,.43],[-.2,.452],[.1,.44],[.17,.465],[.235,.72],[.30,.94]]
 for(let i=0;i<n;i++){
  const s=(i-(n-1)/2)*.62
  M.usa('perforado');M.tira(s-.27,s+.27,perfil,c);M.tira(s-.27,s+.27,perfil.slice(3),c,'muro',-1);M.tira(s-.27,s+.27,[perfil[0],[.1,.42]],c,'muro',-1)
  M.usa('tela',true);M.tira(s-.235,s+.235,[[-.2,.457],[.09,.447]],0x3d444a);M.tira(s-.235,s+.235,[[.197,.56],[.283,.9]],0x3d444a)
 }
 // Brazos compartidos, y tomas con USB en uno de cada dos.
 for(let i=0;i<=n;i++){
  const s=(i-n/2)*.62;M.usa('metal',true);M.caja(s-.016,s+.016,-.15,-.10,.36,.64,inox,'at');M.usa('goma',true);M.caja(s-.028,s+.028,-.22,.2,.64,.668,carbon,'a')
  if(i%2){M.usa('laminado',true);M.caja(s-.055,s+.055,-.15,-.05,.37,.455,0x1b1f22,'a');M.usa('luminoso',true);for(const x of [-.012])M.placa(s+x,s+x+.03,.41,.42,-.152,0x59d0ff)}
 }
 yield
}
function silla(M,t,c){
 if(t===0){ // concha plástica con patas de madera
  const p=[[-.2,.43],[-.17,.455],[.11,.442],[.185,.48],[.215,.64],[.235,.84]];M.usa('laminado',true);M.tira(-.205,.205,p,c);M.tira(-.205,.205,p,c,'muro',-1)
  M.usa('madera',true);for(const x of [-1,1])for(const z of [-1,1])M.barra([x*.12,.44,z*.11],[x*.2,0,z*.19],.016,0xb98a55,3)
 }else if(t===1){ // tubo negro con asiento y espaldar de madera
  M.usa('madera',true);M.caja(-.2,.2,-.2,.19,.43,.455,0xa8743f,'a');M.caja(-.19,.19,.2,.22,.66,.86,0xa8743f,'a');M.usa('metal',true);for(const x of [-.18,.18]){M.barra([x,0,-.18],[x,.43,-.17],.012,carbon,3);M.barra([x,0,.23],[x,.86,.2],.012,carbon,3)}
 }else{ // metálica de color, espaldar de lamas
  M.usa('metal',true);M.caja(-.19,.19,-.19,.18,.435,.455,c,'a');for(const y of [.6,.74])M.caja(-.18,.18,.19,.205,y,y+.09,c,'air');for(const x of [-.18,.18]){M.barra([x,0,-.2],[x*.95,.44,-.16],.013,c,3);M.barra([x,0,.22],[x,.86,.19],.013,c,3)}
 }
}
function servicioMesa(M,i,terraza){
 M.usa('laminado',true);M.caja(-.045,.045,-.03,.03,.765,.86,carbon,'a');M.caja(-.035,.035,-.02,.02,.86,.875,0xffffff,'a')
 if((i*7)%5>2)return
 const a=(i%4)*PI/2,B=suelto(M.o,...M.P(.2*cos(a),.2*sin(a)),a,M.y0),c=[0xb3262a,0x2b2622,0xe0a11d][i%3]
 B.usa('laminado',true)
 if(terraza){B.caja(-.17,.17,-.12,.12,.765,.775,c,'a');B.cil(-.04,0,.07,.777,.785,0xf4f0e8,9);B.usa('tela',true);B.torno(-.04,0,.785,[[.045,0],[.05,.025],[.025,.05]],[0xc98a45,0xb5651d,0xd59a52][i%3],7);B.usa('laminado',true)}
 B.cil(terraza?.11:.06,.04,.028,.777,.885,i%2?0xc8202a:0xf4f0e8,7,.038);B.barra([terraza?.11:.06,.88,.04],[terraza?.13:.08,.97,.05],.004,0xe8453c,3)
 if(i%3===0)B.cil(-.1,terraza?-.07:.05,.03,.777,.86,0xf4f0e8,7,.038)
}
function* mesasT1(o){
 const conchas=[0xe9e4d8,0xd9973a,0x3f7f86,0xc65a3a]
 for(const [i,[u,v,y]] of mesas.entries()){
  // En la terraza cambian por zonas; abajo cada café conserva su propio juego.
  const alta=y===F3,t=alta?(floor(i/3)+i%3)%4:v<-50?(u<50?1:0):v<35?2:1
  const M=suelto(o,u,v,0,y)
  M.usa('metal');M.torno(0,0,0,[[.25,0],[.24,.02],[.04,.06]],oscuro,10,false);M.cil(0,0,.035,.06,.72,oscuro,6,.035,false)
  if(t%2){M.usa('laminado');M.caja(-.36,.36,-.36,.36,.728,.76,t===3?0xf0ece2:0xb98a55,'');M.usa('metal',true);M.caja(-.366,.366,-.366,.366,.732,.752,oscuro,'at')}
  else{M.usa(t?'piedra':'madera');M.torno(0,0,.725,[[.385,0],[.4,.035]],t?0xd8d3c8:0xc69a63,14)}
  servicioMesa(M,i,alta)
  yield
  for(const [k,a] of [0,PI/2,PI,PI*1.5].entries())silla(suelto(o,u+.72*cos(a),v+.72*sin(a),a+PI/2,y),t===3?0:t,t===0||t===3?conchas[(i+(t?k:0))%4]:0xb3322a)
  yield
 }
}
// --- Terraza ------------------------------------------------------------------
function* terraza(o,G){
 for(const [k,[a,b,c,d]] of barrasAltas.entries()){
  // El público se sienta del lado del local y mira al hall.
  const v=a===c,l=v?d-b:c-a,M=v?suelto(o,a,(b+d)/2,PI/2,F3):suelto(o,(a+c)/2,b,0,F3)
  M.usa('madera');M.caja(-l/2,l/2,-.2,.2,1.03,1.08,0xa8743f,'');M.usa('metal',true);M.caja(-l/2+.02,l/2-.02,-.17,.17,1.005,1.03,oscuro,'t')
  const n=Math.max(2,Math.round(l/2.3));for(let i=0;i<=n;i++){const s=-l/2+.12+(l-.24)*i/n;M.caja(s-.025,s+.025,-.025,.025,.02,1.005,oscuro,'at');M.caja(s-.03,s+.03,-.17,.17,0,.02,oscuro,'a')}M.barra([-l/2+.12,.25,0],[l/2-.12,.25,0],.018,inox,5);yield
  for(let i=0,m=floor(l/1.0);i<m;i++){
   if(i===4)yield
   const s=-l/2+(i+.5)*l/m,d=-.55;M.usa('metal',true);M.torno(s,d,0,[[.19,0],[.03,.04]],inox,9,false);M.cil(s,d,.02,.04,.7,inox,5,.02,false);M.torno(s,d,.3,[[.13,0],[.13,.02]],inox,7,false)
   M.usa('tela',true);M.torno(s,d,.7,[[.13,0],[.18,.02],[.17,.06]],[0x2a2e32,0xb3322a,0xa8743f][(k+(i%4===3?1:0))%3],9)
   if((i*5+k)%7<2){M.usa('laminado',true);M.cil(s+.12,-.02,.028,1.08,1.19,0xf4f0e8,7,.038);M.cil(s-.08,-.03,.075,1.08,1.09,0xf4f0e8,9);M.usa('tela',true);M.torno(s-.08,-.03,1.09,[[.05,0],[.03,.04]],0xc98a45,7)}
  }
  yield
 }
 // Jardineras que parten el salón y sostienen la pérgola de lamas.
 for(const [u,a,b] of jardineras){
  const M=suelto(o,u,(a+b)/2,PI/2,F3),l=b-a;M.usa('madera');M.caja(-l/2,l/2,-.2,.2,.06,.62,0x9b6c3e,'at');M.usa('metal',true);M.caja(-l/2+.04,l/2-.04,-.17,.17,0,.06,carbon,'at');for(const d of [-.2,.17])M.caja(-l/2,l/2,d,d+.03,.62,.65,oscuro,'a');for(const s of [-l/2,l/2-.03])M.caja(s,s+.03,-.17,.17,.62,.65,oscuro,'a');M.usa('tela',true);M.caja(-l/2+.03,l/2-.03,-.17,.17,.58,.6,0x3b2c20,'aifrd')
  for(let i=0,n=9;i<n;i++){const [x,z]=M.P(-l/2+.35+i*(l-.7)/(n-1),0);plantas[i%3===1?0:2](o,x,z,F3+.58,i%3===1?.55:.72);if(i%2)yield}
  M.usa('metal');for(const s of [-l/2+.1,l/2-.1])M.caja(s-.045,s+.045,-.045,.045,.06,2.95,oscuro,'at');yield
 }
 const [A,B]=jardineras,M=suelto(o,A[0],A[1],0,F3),L=B[0]-A[0],W=A[2]-A[1]
 // d negativo corre hacia el sur: el marco mira al norte.
 M.usa('metal');for(const d of [-.1,-W+.1])M.caja(-.2,L+.2,d-.04,d+.04,2.88,3.1,oscuro,'');M.usa('madera');for(let i=0,n=22;i<n;i++){const s=L*i/(n-1);M.caja(s-.03,s+.03,-W-.25,.25,3.1,3.24,0xa8743f,'');if(i%11===10)yield}
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){const s=(i+.5)*L/4,d=-W/2+(j-1)*1.75,h=2.25+((i+j)%3)*.14;M.usa('metal',true);M.barra([s,3.1,d],[s,h+.2,d],.007,carbon,3);M.usa('tela',true);M.torno(s,d,h,[[.17,0],[.19,.08],[.11,.2],[.03,.22]],(i+j)%2?0xc69a63:0xe3cfa8,9);M.usa('luminoso',true);M.disco(s,h+.015,d,.15,calida,8,0,-1)}
 yield
 // Lámparas de campana sobre las demás mesas, colgadas del cielo raso.
 for(const [i,[u,v,y]] of mesas.entries())if(y===F3&&(u<A[0]||u>B[0])&&i%3===1){const Q=suelto(o,u,v,0,F3);Q.usa('metal',true);Q.barra([0,TECHO-F3,0],[0,2.62,0],.008,carbon,3);Q.torno(0,0,2.3,[[.34,0],[.3,.12],[.07,.26],[.03,.34]],0x2b2622,12);Q.usa('luminoso',true);Q.disco(0,2.33,0,.29,calida,10,0,-1)}
 yield
 // Punto de basuras: tres bocas por color, repisa de bandejas y rótulos.
 for(const [k,[u,v,f]] of estacionesBasura.entries()){
  const Q=suelto(o,u,v,f>0?0:PI,F3);Q.usa('laminado');Q.caja(-.95,.95,-.25,.27,.05,1.02,0x5b4632,'at');Q.usa('piedra');Q.caja(-.97,.97,-.27,.28,1.02,1.06,0xe6e2d8,'');Q.usa('metal',true);Q.caja(-.9,.9,-.2,.25,0,.05,carbon,'at')
  for(let i=0;i<3;i++){const s=(i-1)*.62,c=[0xf4f5f2,0x1a1c1e,0x2f8a43][i];Q.usa('laminado',true);Q.caja(s-.28,s+.28,-.27,-.25,.1,.98,c,'d');Q.usa('metal',true);Q.caja(s-.19,s+.19,-.276,-.27,.72,.9,0x0c0d0e,'d');Q.caja(s-.19,s+.19,-.3,-.27,.9,.92,inox,'');Q.impreso(s-.2,s+.2,.24,.64,-.274,G.residuo(i))}
  for(let i=0;i<9;i++){Q.usa('laminado',true);Q.caja(-.75,-.33,-.12,.18,1.06+i*.02,1.072+i*.02,i%2?0x2b2622:0xb3322a,i===8?'a':'at')}Q.usa('metal',true);Q.caja(-.95,.95,.24,.28,1.06,1.3,oscuro,'a');Q.cil(.5,.02,.05,1.06,1.24,0xe9ecec,8);Q.cil(.7,.05,.045,1.06,1.2,0xe0a11d,8);yield
 }
 for(const [i,[u,v,f]] of sillasBebe.entries()){
  const Q=suelto(o,u,v,f>0?0:PI,F3),c=0xb98a55;Q.usa('madera',true);for(const x of [-.2,.2])for(const z of [-.2,.2])Q.barra([x*1.1,0,z*1.15],[x*.8,z>0?.98:.74,z*.8],.018,c,4)
  Q.caja(-.17,.17,-.13,.15,.5,.53,c,'');Q.caja(-.17,.17,.14,.17,.6,.92,c,'');for(const x of [-.18,.16])Q.caja(x,x+.02,-.16,.16,.7,.74,c,'');Q.caja(-.17,.17,-.17,-.14,.68,.74,c,'');Q.barra([-.2,.24,-.2],[.2,.24,-.2],.012,c,4);Q.usa('tela',true);Q.caja(-.02,.02,-.13,-.11,.53,.7,i%2?0xb3322a:0x2a2e32,'');yield
 }
}
// --- Reciclaje, carga y máquinas ----------------------------------------------
function* sueltos(o,G){
 // Tres cuerpos de acero con tapa del color de la norma: blanco, negro y verde.
 for(const [u,v,y] of papeleras){
  const M=suelto(o,u,v,ejePapelera(u,v)==='u'?0:PI/2,y)
  M.usa('metal');M.caja(-.64,.64,-.2,.2,.04,.78,inox,'at');M.usa('metal',true);M.caja(-.6,.6,-.17,.17,0,.04,carbon,'at')
  for(let i=0;i<3;i++){
   const s=(i-1)*.425,c=[0xf4f5f2,0x202326,0x2f8a43][i];M.usa('laminado',true)
   for(const f of [1,-1]){M.cara([[s-.2,.78,-f*.21],[s+.2,.78,-f*.21],[s+.2,.94,-f*.21],[s-.2,.94,-f*.21]],[0,0,-f],c);M.cara([[s-.2,.94,-f*.21],[s+.2,.94,-f*.21],[s+.2,1.02,0],[s-.2,1.02,0]],[0,.93,-f*.36],c);M.cara([[s-.13,.82,-f*.214],[s+.13,.82,-f*.214],[s+.13,.91,-f*.214],[s-.13,.91,-f*.214]],[0,0,-f],0x0c0d0e);M.impreso(s-.17,s+.17,.36,.70,-f*.206,G.residuo(i),0xffffff,0,f<0)}
   for(const f of [1,-1])M.cara([[s+f*.2,.78,-.21],[s+f*.2,.78,.21],[s+f*.2,.94,.21],[s+f*.2,1.02,0],[s+f*.2,.94,-.21]],[f,0,0],c)
   if(i){M.usa('metal',true);M.caja(s-.222,s-.203,-.215,.215,.06,1.0,oscuro,'a')}
  }
  yield
 }
 // Punto de carga: columna con repisa redonda, tomas y anillo de luz.
 for(const [u,v,y] of puntosCarga){
  const M=suelto(o,u,v,PI/4,y);M.usa('metal');M.torno(0,0,0,[[.3,0],[.3,.03],[.1,.06]],oscuro,14,false);M.usa('laminado');M.caja(-.16,.16,-.09,.09,.05,2.05,0x0f2430,'a');M.usa('madera');M.torno(0,0,.98,[[.27,0],[.3,.015],[.3,.04]],0xb98a55,18);M.usa('luminoso',true);M.torno(0,0,.955,[[.272,0],[.272,.022]],0x59d0ff,18,false);M.caja(-.165,.165,-.095,.095,2.05,2.075,0x7df0a8,'a')
  for(const f of [0,1])M.impreso(-.15,.15,1.25,1.74,f?.094:-.094,G.carga(),0xffffff,0,!!f)
  M.usa('metal',true);for(const f of [-1,1])for(let i=0;i<2;i++){M.caja(-.13+i*.14,-.01+i*.14,f>0?.09:-.1,f>0?.1:-.09,1.06,1.16,0xe9ecec,'');M.caja(-.10+i*.14,-.04+i*.14,f>0?.1:-.103,f>0?.103:-.1,1.09,1.13,carbon,'')}
  // Un par de teléfonos conectados.
  M.usa('laminado',true);for(const [s,d,g] of [[.19,-.12,.4],[-.2,.1,1.1]]){const Q=suelto(o,...M.P(s,d),g,y);Q.caja(-.04,.04,-.075,.075,1.022,1.032,carbon,'a');Q.usa('luminoso',true);Q.cara([[-.035,1.0325,-.068],[.035,1.0325,-.068],[.035,1.0325,.068],[-.035,1.0325,.068]],[0,1,0],0x9fd6ee);Q.usa('goma',true);const [a,b]=M.P(s*.3,d*.9),[c,e]=Q.P(0,-.075);o.barra([c,y+1.03,e],[a,y+1.1,b],.004,0xf4f0e8,3)}
  yield
 }
 // Dispensadoras de pasabocas y bebidas, de espaldas al muro.
 for(const [u,v,n,y] of dispensadoras)for(let i=0;i<n;i++){
  const M=suelto(o,u,v+i+.5,-PI/2,y),c=[0xb3262a,0x1f5f8b,0x24282c][i%3] // el frente mira al oriente
  M.usa('laminado');M.caja(-.47,.47,-.78,0,.06,1.92,c,'ad');M.usa('metal',true);M.caja(-.44,.44,-.72,-.03,0,.06,carbon,'atd');M.usa('laminado',true);M.placa(-.43,.43,.12,1.72,-.784,0x15181b);M.usa('luminoso',true);M.placa(-.43,.43,1.75,1.88,-.785,0xf6f2e6);M.impreso(-.42,.42,.13,1.71,-.788,G.maquina());M.vidrio(-.39,.24,.42,1.67,-.8,.06);M.usa('metal',true);M.caja(-.42,.27,-.81,-.785,1.67,1.69,inox,'');M.caja(-.42,.27,-.81,-.785,.4,.42,inox,'');M.caja(-.36,.16,-.83,-.785,.16,.19,inox,'');yield
 }
 { // Teléfonos públicos y buzón
  const [u,a,b,y]=telefonos,M=suelto(o,u,(a+b)/2,-PI/2,y),l=b-a;M.usa('metal');M.caja(-l/2,l/2,-.06,0,.5,2.0,0x59636a,'d')
  for(let i=0;i<3;i++){const s=(i-1)*.6;M.usa('metal',true);M.caja(s-.17,s+.17,-.16,-.06,.95,1.45,0x1d4f8f,'d');M.caja(s-.14,s-.07,-.21,-.16,1.02,1.4,carbon,'d');M.caja(s-.15,s-.06,-.23,-.16,1.0,1.08,carbon,'d');M.caja(s-.15,s-.06,-.23,-.16,1.34,1.42,carbon,'d');M.barra([s-.1,1.0,-.18],[s+.02,.86,-.14],.007,inox,3);M.barra([s+.02,.86,-.14],[s+.1,1.0,-.1],.007,inox,3);M.usa('luminoso',true);M.placa(s-.02,s+.14,1.33,1.41,-.162,0xa9d8b8);M.usa('laminado',true);for(let k=0;k<12;k++)M.placa(s-.01+k%3*.05,s+.03+k%3*.05,1.08+floor(k/3)*.055,1.115+floor(k/3)*.055,-.162,0xd5d9da);M.impreso(s-.17,s+.17,1.58,1.92,-.065,G.telefono());M.cara([[s+.29,.95,-.42],[s+.29,.95,-.06],[s+.29,1.9,-.06],[s+.29,1.9,-.3]],[1,0,0],0xcfe0dd,'tabique',{alfa:.22})}
  yield
  const [p,q,h]=buzon,B=suelto(o,p,q,-PI/2,h);B.usa('laminado');B.caja(-.23,.23,-.2,.2,.18,1.12,0xc4202b,'at');B.tira(-.23,.23,[[-.2,1.12],[-.14,1.24],[0,1.29],[.14,1.24],[.2,1.12]],0xc4202b);for(const [s,n] of [[-.23,-1],[.23,1]])B.cara([[s,1.12,-.2],[s,1.12,.2],[s,1.24,.14],[s,1.29,0],[s,1.24,-.14]],[n,0,0],0xc4202b);B.usa('metal',true);for(const x of [-.17,.17])B.caja(x-.03,x+.03,-.15,.15,0,.18,carbon,'at');B.caja(-.17,.17,-.215,-.2,1.0,1.04,carbon,'d');B.caja(-.19,.19,-.23,-.2,1.045,1.06,inox,'');B.impreso(-.16,.16,.55,.87,-.204,G.correo());yield
 }
 // Carritos de equipaje encajados unos en otros.
 for(const [u,v,a,n,y] of carritos){
  for(let i=0;i<n;i++){
   const M=suelto(o,u+cos(a)*(i*.27+.45),v+sin(a)*(i*.27+.45),a,y);M.usa('metal',true)
   for(const z of [-.25,.25]){M.barra([-.42,.14,z],[.42,.2,z*.8],.015,inox,3);M.barra([-.42,.14,z],[-.46,1.0,z],.015,inox,3)}
   for(const x of [-.25,.05,.32])M.barra([x,.17,-.24],[x,.17,.24],.009,inox,3);for(const h of [.42,.68])M.barra([-.445,h,-.25],[-.445,h,.25],.01,inox,3)
   M.usa('laminado',true);M.caja(-.49,-.44,-.27,.27,.98,1.03,0xb3262a,'');M.caja(-.455,-.44,-.2,.2,.74,.94,0x1467a0,'');M.usa('goma',true);for(const [x,z] of [[-.38,.25],[-.38,-.25],[.4,0]])M.caja(x-.05,x+.05,z-.018,z+.018,0,.1,carbon,'a')
   if(i%3===2)yield
  }
  yield
 }
 // Stand publicitario: isla curva, pantalla alta y material de turismo.
 for(const [u,v,y] of stands){
  const M=suelto(o,u,v,PI,y);M.usa('laminado');M.caja(-1.5,1.5,-.95,.95,0,.05,0xe9e4d8,'a');M.caja(-1.35,1.35,.55,.75,.05,2.6,0x17120f,'a');M.usa('luminoso',true);M.caja(-1.37,1.37,.53,.55,2.55,2.6,calida,'')
  M.impreso(-1.28,1.28,1.1,2.5,.545,G.colombia());M.impreso(-1.28,1.28,.3,2.4,.755,G.colombia(),0xffffff,0,true)
  M.usa('madera');for(let i=0;i<8;i++){const p=PI*(1+i/8),q=PI*(1+(i+1)/8),m=(p+q)/2;M.cara([[.95*cos(p),.05,.1+.7*sin(p)],[.95*cos(q),.05,.1+.7*sin(q)],[.95*cos(q),1.02,.1+.7*sin(q)],[.95*cos(p),1.02,.1+.7*sin(p)]],[cos(m),0,sin(m)],i%2?0xb98a55:0xa8743f);M.usa('piedra');M.cara([[0,1.05,.2],[1.05*cos(p),1.05,.1+.8*sin(p)],[1.05*cos(q),1.05,.1+.8*sin(q)]],[0,1,0],0xf0ece4);M.cara([[1.05*cos(p),1.01,.1+.8*sin(p)],[1.05*cos(q),1.01,.1+.8*sin(q)],[1.05*cos(q),1.05,.1+.8*sin(q)],[1.05*cos(p),1.05,.1+.8*sin(p)]],[cos(m),0,sin(m)],0xf0ece4);M.usa('madera')}
  M.usa('laminado',true);for(let i=0;i<4;i++)for(let j=0;j<3;j++)M.caja(-.5+i*.22,-.36+i*.22,-.2+(i%2)*.04,0+(i%2)*.04,1.05+j*.006,1.055+j*.006,[0x2a8a7a,0xf0b43a,0xc23a2c,0x2a5a7a][i],'a');M.cil(.55,-.1,.045,1.05,1.2,0xe9ecec,8);yield
 }
}
export function* mobiliario(o,G){
 // Puntos de información: isla con vidrio frontal, pantallas y volantes.
 for(const [u,v,y] of informacion){
  const M=suelto(o,u,v,0,y) // el público llega por el lado de v creciente
  M.usa('laminado');M.caja(-1.8,1.8,-1.2,1.2,.08,1.02,0xf0efea,'at');for(const [q,n] of [[[[-1.3,.72],[1.3,.72]],-1],[[[-1.3,-.72],[1.3,-.72]],1]])M.cara([[q[0][0],0,q[0][1]],[q[1][0],0,q[1][1]],[q[1][0],1.02,q[1][1]],[q[0][0],1.02,q[0][1]]],[0,0,n],0xc9c4b8);for(const s of [-1,1])M.cara([[s*1.3,0,-.72],[s*1.3,0,.72],[s*1.3,1.02,.72],[s*1.3,1.02,-.72]],[-s,0,0],0xc9c4b8);M.usa('metal',true);M.caja(-1.74,1.74,-1.14,1.14,0,.08,carbon,'at');M.usa('piedra');for(const [a,b,c,d] of [[-1.86,1.86,-1.26,-.72],[-1.86,1.86,.72,1.26],[-1.86,-1.3,-.72,.72],[1.3,1.86,-.72,.72]])M.caja(a,b,c,d,1.02,1.07,0x2a2c2e,'');M.usa('metal',true);M.caja(-1.82,1.82,-1.22,1.22,.9,.95,oro,'at');M.caja(-1.86,1.86,-1.262,1.262,1.07,1.08,oro,'at');M.usa('luminoso',true);M.caja(-1.8,1.8,-1.21,1.21,.985,1.0,calida,'at')
  M.usa('madera',true);for(let s=-1.7;s<1.7;s+=.14)M.placa(s,s+.07,.12,.86,-1.206,0xb98a55)
  M.usa('metal');for(const s of [-1.6,1.6])M.caja(s-.04,s+.04,.86,.94,1.07,2.62,inox,'at')
  for(const [q,g] of [[-.85,PI/2],[-.942,-PI/2]])cartel(o,u,y+3.0,v+q,g,3.3,.75,G.señal('Información','Information'),false);M.usa('metal');M.caja(-1.7,1.7,.862,.93,2.6,3.4,carbon,'')
  M.usa('laminado',true);for(const s of [-.9,.6]){M.caja(s-.22,s+.22,-.5,-.46,1.2,1.48,carbon,'');M.caja(s-.03,s+.03,-.5,-.46,1.07,1.2,oscuro,'at');M.impreso(s-.2,s+.2,1.22,1.46,-.455,G.pantalla(),0xffffff,0,true)}
  M.usa('tela',true);for(let i=0;i<5;i++)for(let j=0;j<4;j++)M.caja(-1.5+i*.16,-1.38+i*.16,-1.1,-.9,1.08+j*.008,1.086+j*.008,[0x1467a0,0xf0b43a,0xc23a2c,0x2f8a43,0xe9e4d8][i],'a');M.usa('metal',true);M.torno(1.3,-1.0,1.08,[[.05,0],[.045,.025],[.012,.045]],oro,9);yield
 }
 for(const [j,[u,v,a,n,y]] of bancas.entries())yield* bancaT1(o,G,u,v,a,n,y,j)
 yield* mesasT1(o);yield* terraza(o,G);yield* sueltos(o,G);yield* materasT1(o)
 o.acabado=0;o.fino=false
}
