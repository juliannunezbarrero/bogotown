// Frentes de la Calle 80 que se reconocen desde la calzada, de Héroes a la carrera 119. Cada predio conserva la huella del
// catastro y toma aquí su material, su ritmo de ventanas y sus piezas propias. El detalle va sólo en las caras que miran a la
// avenida y de cerca; las demás, y todo a media distancia, son una cara con las ventanas del sombreador (material `urbano`).
const {PI,abs,cos,floor,hypot,max,min,round,sin}=Math
const lerp=(a,b,t)=>a+(b-a)*t
// Eje aproximado de la avenida: decide qué caras le dan el frente.
const eje=[[-250,1443],[-400,1450],[-700,1322],[-1000,1190],[-1300,1081],[-1450,1042],[-1750,1022],[-2050,990],[-2350,943],[-2500,879],[-2800,743],[-3100,610],[-3400,471],[-3700,337],[-4000,202],[-4300,84],[-4600,49],[-5050,54],[-5350,45],[-5650,-2],[-5950,-65],[-6250,-83],[-6550,-65],[-7000,-55],[-7150,-84],[-7450,-173],[-7750,-268],[-8050,-404],[-8350,-561],[-8650,-715],[-8950,-871],[-9250,-999],[-9550,-1122],[-9700,-1211]]
export function alEje(x,z){
 let m=1e9,q=null
 for(let i=1;i<eje.length;i++){const [a,b]=eje[i-1],[c,d]=eje[i],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v))),X=a+u*t,Z=b+v*t,h=hypot(x-X,z-Z);if(h<m){m=h;q=[X,Z]}}
 return [m,q]
}
const LAD='ladrilloFoto',LISO='solid'
// Familias: m material y c color del muro de frente; f color de la cara lisa; paso entre ventanas; v ventana [ancho, alto, antepecho];
// marco, panel bajo la ventana, franja [color, cada cuántas crujías], t techo, h alto de piso, base del primer piso.
const familias={
 lago:{m:LAD,c:'#ab6049',f:'#a5593f',paso:3.4,v:[1.9,1.25,.95],marco:'#dcd8cd',h:2.75,t:'#8d8479'},
 rojo80:{m:LAD,c:'#a34a40',f:'#94443a',paso:3.3,v:[1.8,1.3,.95],marco:'#e4e1d8',h:2.9,t:'#8b857b',base:'locales',oscuro:'#2f2a29'},
 udara:{m:LISO,c:'#a99379',f:'#a08a70',paso:3,v:[1.25,1.75,.5],marco:'#4a433b',h:3.05,t:'#b9b1a2',base:'vitrina',oscuro:'#2c2a29',baranda:'#33302e'},
 vidrio:{m:LISO,c:'#4b5a63',f:'#4d5d67',cortina:true,h:3.7,t:'#8d9194',base:'vitrina',oscuro:'#1d2023'},
 crema:{m:LISO,c:'#d6c48f',f:'#c2ae80',paso:4.6,v:[3.2,1.45,.8],marco:'#c9c7bd',h:2.65,t:'#8f8a80',franja:['#8e463a',3]},
 naranja:{m:LAD,c:'#b0694c',f:'#a9613f',paso:3.2,v:[1.35,1.2,.95],marco:'#dedbd1',h:2.6,t:'#8c8378'},
 bbva:{m:LISO,c:'#97968d',f:'#83837c',paso:2.4,v:[2.25,1.5,1.05],marco:'#b4b3aa',h:3.2,t:'#9b978e',base:'vitrina',oscuro:'#262a30'},
 tecnico:{m:LISO,c:'#d9cfae',f:'#5b646c',paso:1.7,v:[1.6,2,.6],marco:'#2a3138',h:3.1,t:'#8d8f90',base:'locales',oscuro:'#3a3e42',franjas:'#2f56b4'},
 torre:{m:LAD,c:'#9d5c48',f:'#96604c',paso:3.1,v:[1.7,1.35,.9],marco:'#d9d2c4',h:2.55,t:'#97908a',franja:['#c6ae92',4]},
 madrigal:{m:LISO,c:'#dcdbd5',f:'#cfcdc4',paso:3.1,v:[1.8,1.2,.95],marco:'#6d7071',h:2.55,t:'#a8a59d',panel:'#d39a1f',alterna:2},
 azul80:{m:LISO,c:'#d4d3cc',f:'#c4c5c2',paso:3.2,v:[1.6,1.2,.95],marco:'#7d8284',h:2.5,t:'#a19e96',franja:['#3f69b0',5]},
 cortijo:{m:LAD,c:'#a85c46',f:'#9a5340',paso:3,v:[1.5,1.2,.95],marco:'#d6d3c9',h:2.55,t:'#3f7d4d',panel:'#2f8a45',alterna:2,cumbrera:1.5},
 zona80:{m:LAD,c:'#ab6147',f:'#9f5b41',paso:3,v:[1.4,1.2,.95],marco:'#d8d5cb',h:2.5,t:'#98938a',franja:['#34489a',4]},
 primavera:{m:LISO,c:'#d39a72',f:'#bd8a69',paso:2.7,v:[2.6,1.35,1],marco:'#6c7175',h:3.5,t:'#9b9790',base:'locales',oscuro:'#7d2622'},
 colegio:{m:LAD,c:'#a65b46',f:'#97523e',paso:3.6,v:[3.1,1.4,1.05],marco:'#d5d6d2',h:3.3,t:'#3565b0'},
 afidro:{m:LAD,c:'#ab684e',f:'#a8644a',paso:2.6,v:[1.25,1.1,1],marco:'#e2e0d8',h:2.5,t:'#8f8a81',colores:[[LAD,'#ab684e','#a8644a'],[LISO,'#3e6b48','#3e6b48'],[LAD,'#ab684e','#a8644a'],[LISO,'#8c3a37','#8c3a37']]}
}
// predio → [familia, pisos, opciones]
export const frentes={
 // Héroes a la 30
 1242757080:['lago',10],79831258:['lago',10],161344370:['lago',4],
 952541335:['rojo80',5],498409430:['udara',9],1331130946:['vidrio',7],
 118514147:['caja',1,{h:7.5,c:'#8f9294',frente:'corona'}],
 845624498:['caja',2,{h:7.4,c:'#cbbfa6',frente:'hamburguesas'}],2086879439:['estacion',1],
 412311579:['naranja',4],
 // Entrerríos, a los dos lados, y el conjunto del canal
 427195871:['crema',4],250568780:['crema',4],337742352:['crema',4],1347051906:['crema',4],411536910:['crema',4],
 1587519717:['crema',5],1601378601:['crema',5],783317127:['crema',5],1135595115:['crema',5],1150322833:['crema',5],900836834:['crema',5],
 344999587:['caja',1,{h:5.6,c:'#7b6a90',frente:'mural'}],
 // De la 68 a la 69
 2213549570:['naranja',6],2213549571:['naranja',6],2213549583:['bbva',6,{aviso:'bbva'}],2213549585:['naranja',5],2213549581:['naranja',5],
 2213553870:['colegio',3],2213549586:['tecnico',7],2213103140:['tecnico',7],2213103111:['caja',1,{h:5.8,c:'#c9552d',frente:'alfa'}],
 2213103106:['naranja',3,{t:'#6f927a'}],2213103107:['naranja',3,{t:'#6f927a'}],2213103105:['naranja',3,{t:'#6f927a'}],
 // Minuto de Dios a la Cali
 2210678312:['galeria',2],2210678313:['terrazas',4],2210174469:['naranja',6],
 2209666564:['afidro',4],2209666584:['afidro',4],2209166875:['afidro',4],2209166877:['afidro',4],
 2207729266:['primavera',3],2207282696:['torre',14],
 // Portal 80 a la 119
 2206000641:['madrigal',4],2206000640:['madrigal',4],2205583001:['madrigal',4],2205583000:['madrigal',4],
 2204170048:['azul80',5],2203825665:['torre',6],2203825664:['torre',6],2203825669:['torre',6],2203485696:['torre',6],
 2203481612:['zona80',5],2203481607:['zona80',5],2203481602:['zona80',5],
 2203485702:['caja',1,{h:10.4,c:'#d5d6d4',frente:'licores'}],2203153920:['caja',1,{h:7.6,c:'#d2d3d1',frente:'boveda'}],
 2203153921:['caja',1,{h:10.6,c:'#cdcfcf',frente:'cumbre'}],2203153922:['caja',1,{h:7.4,c:'#d6d8d8',frente:'lavado'}],
 2203149832:['cortijo',5],2203149829:['cortijo',5],2203149833:['cortijo',5]
}
export const sustituye=id=>id in frentes
const area=r=>r.reduce((s,a,i)=>{const b=r[(i+1)%r.length];return s+a[0]*b[1]-b[0]*a[1]},0)/2
// Bordes en sentido horario visto desde arriba: lo de afuera queda en (v,-u).
function bordes(r){
 const q=area(r)>0?r:[...r].reverse()
 return q.map((a,i)=>{const b=q[(i+1)%q.length],L=hypot(b[0]-a[0],b[1]-a[1]);return {a,b,L,u:(b[0]-a[0])/(L||1),v:(b[1]-a[1])/(L||1)}}).filter(e=>e.L>.05)
}
const alFrente=e=>{const x=(e.a[0]+e.b[0])/2,z=(e.a[1]+e.b[1])/2,[d,q]=alEje(x,z);return d<72&&((q[0]-x)*e.v-(q[1]-z)*e.u)/d>.35}
const mayor=L=>L.reduce((a,b)=>!a||b.L>a.L?b:a,null)
function pluma(b,altura,T,n){
 const pon=(m,p,c,uv)=>b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv)
 // De frente, el borde corre de derecha a izquierda: X(s) lo voltea para que s crezca hacia la derecha de quien mira.
 const cara=e=>{
  const P=(s,y,o=0)=>{const t=e.L-s;return [e.a[0]+e.u*t+e.v*o,y,e.a[1]+e.v*t-e.u*o]}
  const poli=(m,p,c,uv)=>pon(m,p,c,uv)
  const paño=(m,c,s0,s1,y0,y1,o=0)=>{if(s1-s0<.02||y1-y0<.02)return;const a=s0/3,w=s1/3;poli(m,[P(s0,y0,o),P(s1,y0,o),P(s1,y1,o),P(s0,y1,o)],c,[a,y0/3,w,y0/3,w,y1/3,a,y1/3])}
  // Con ventanas del sombreador si el bloque está suelto; ciega si es medianera o un paño muy corto.
  const lisa=(c,y0,y1,k,abierta=false)=>{const B=max(1,round(e.L/3)),h=min(15,k),a=2*1024+(abierta&&e.L>=2.4?256:512)+128,t=h*512+4*16+.25;poli('urbano',[P(0,y0),P(e.L,y0),P(e.L,y1),P(0,y1)],c,[a,t,a+B,t,a+B,t+h,a,t+h])}
  const caja=(m,c,s0,s1,y0,y1,o)=>{paño(m,c,s0,s1,y0,y1,o);poli(m,[P(s0,y1,o),P(s1,y1,o),P(s1,y1),P(s0,y1)],c);poli(m,[P(s0,y0),P(s1,y0),P(s1,y0,o),P(s0,y0,o)],c);poli(m,[P(s0,y0),P(s0,y0,o),P(s0,y1,o),P(s0,y1)],c);poli(m,[P(s1,y0,o),P(s1,y0),P(s1,y1),P(s1,y1,o)],c)}
  // Polígono convexo en el plano de la fachada, en cualquier orden de giro.
  const trazo=(p,x,y,k,c,o)=>{const g=p.reduce((s,q,i)=>{const w=p[(i+1)%p.length];return s+q[0]*w[1]-w[0]*q[1]},0);poli('solid',(g>0?p:[...p].reverse()).map(([s,h])=>P(x+s*k,y+h*k,o)),c)}
  return {...e,P,paño,lisa,caja,trazo}
 }
 const planta=(r,y,c,abajo=false)=>{for(const t of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){const g=t.map(i=>r[i]);if(((g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[1][1]-g[0][1])*(g[2][0]-g[0][0])>0)!==abajo)g.reverse();pon('solid',g.map(([x,z])=>[x,y,z]),c)}}
 return {pon,cara,planta,n}
}
// Letras y sellos: trazos sobre la fachada. Cada letra mide 1 de alto; `frase` los convierte en caras de cuatro puntos.
const arco=(x,y,a,b,g0,g1,m=6)=>Array.from({length:m},(_,i)=>[0,1].flatMap(k=>{const g=lerp(g0,g1,(i+k)/m)*PI;return [x+a*cos(g),y+b*sin(g)]}))
const letra={
 A:[[0,0,.36,1],[.72,0,.36,1],[.13,.34,.59,.34]],B:[[.07,0,.07,1],[.07,.95,.4,.95],[.07,.52,.42,.52],[.07,.05,.42,.05],...arco(.4,.735,.2,.215,-.5,.5,5),...arco(.42,.285,.23,.235,-.5,.5,5)],
 C:arco(.42,.5,.38,.46,.25,1.75,9),D:[[.07,0,.07,1],[.07,.95,.3,.95],[.07,.05,.3,.05],...arco(.3,.5,.36,.45,-.5,.5,7)],E:[[.07,0,.07,1],[.07,.95,.58,.95],[.07,.52,.5,.52],[.07,.05,.58,.05]],
 I:[[.07,0,.07,1]],L:[[.07,0,.07,1],[.07,.05,.56,.05]],M:[[.07,0,.07,1],[.07,1,.43,.3],[.43,.3,.79,1],[.79,0,.79,1]],N:[[.07,0,.07,1],[.07,1,.65,0],[.65,0,.65,1]],
 O:arco(.44,.5,.38,.46,0,2,11),R:[[.07,0,.07,1],[.07,.95,.36,.95],[.07,.5,.36,.5],...arco(.36,.725,.21,.225,-.5,.5,5),[.34,.5,.6,0]],S:[...arco(.3,.735,.23,.215,.15,1.5,6),...arco(.3,.27,.25,.22,.5,-.85,6)],
 T:[[0,.95,.64,.95],[.32,0,.32,1]],U:[[.07,.32,.07,1],[.61,.32,.61,1],...arco(.34,.32,.27,.27,1,2,6)],V:[[0,1,.34,0],[.68,1,.34,0]],X:[[0,0,.62,1],[0,1,.62,0]]
}
const avance={A:.86,B:.8,C:.86,D:.82,E:.74,I:.28,L:.7,M:1,N:.86,O:1,R:.78,S:.72,T:.76,U:.82,V:.82,X:.76}
export const anchoFrase=(t,aire=0)=>[...t].reduce((s,k)=>s+(k===' '?.45:avance[k]+aire),0)
const linea=(k,[a,b,d,e],x,y,alto,c,g,o)=>{const l=hypot(d-a,e-b)||1,u=-(e-b)/l*g/2,v=(d-a)/l*g/2,p=(d-a)/l*g*.2,r=(e-b)/l*g*.2;k.trazo([[a+u-p,b+v-r],[a-u-p,b-v-r],[d-u+p,e-v+r],[d+u+p,e+v+r]],x,y,alto,c,o)}
function frase(k,t,x,y,alto,c,g=.13,o=.1,aire=0){for(const q of t){if(q!==' ')for(const s of letra[q])linea(k,s,x,y,alto,c,g,o);x+=(q===' '?.45:avance[q]+aire)*alto}}

function* bloque(w,r,y0,pie,nombre,pisos,op){
 const F=familias[nombre],{n}=w,h=F.h,H=pisos*h+(F.base?.6:.3),tapa=op.t??F.t
 let k=0
 for(const e of bordes(r)){
  const q=w.cara(e),fr=n===2&&e.L>1.6&&alFrente(e),tono=F.colores?F.colores[abs(round((e.a[0]+e.b[0])/2/11))%F.colores.length]:[F.m,F.c,F.f]
  k++
  if(!fr){q.lisa(tono[2],y0,y0+H,pisos,!F.base);if(n&&pie<y0-(n===2?.05:.7))q.paño('solid','#7c776d',0,e.L,pie,y0);continue}
  q.paño(tono[0],tono[1],0,e.L,pie,y0+H)
  let desde=0
  if(F.base&&e.L>4){
   desde=1;const a=h+.45
   q.paño('solid',F.oscuro,.25,e.L-.25,y0+.05,y0+a-.55,.05)
   if(F.base==='vitrina')for(let s=.5;s<e.L-2;s+=3.1)q.paño('glass','#56666f',s,min(e.L-.5,s+2.85),y0+.35,y0+a-.8,.09)
   else for(let s=.5,i=0;s<e.L-2.4;s+=3.6,i++){const t=min(e.L-.5,s+3.3),z=floor(abs(sin(i*7.3+e.a[0]))*4);q.paño(z===1?'glass':'solid',['#8d9193','#5d6d74','#a5a7a4','#77604a'][z],s,t,y0+.12,y0+a-.95,.09);q.caja('solid',['#26436f','#8c2a26','#d8d6cd','#2f3436','#c9992b'][(i*3+k)%5],s,t,y0+a-.85,y0+a-.2,.22)}
   yield
  }
  if(F.cortina){
   for(let i=desde;i<pisos;i++){q.paño('glass','#667883',.1,e.L-.1,y0+i*h+1,y0+(i+1)*h+.9,.06);q.caja('solid','#2a3035',0,e.L,y0+i*h+.75,y0+i*h+1,.16)}
   const m=max(1,round(e.L/1.6));for(let i=1;i<m;i++)q.paño('solid','#3b464d',e.L*i/m-.03,e.L*i/m+.03,y0+h+1,y0+H,.08)
   yield;continue
  }
  const m=max(1,floor((e.L-.5)/F.paso)),s0=(e.L-m*F.paso)/2,[W,A,B]=F.v
  for(let i=0;i<m;i++){
   const c=s0+(i+.5)*F.paso,ww=min(W,F.paso-.12,e.L-.4)
   // Una de cada tantas crujías va en el otro color: las torres de escaleras.
   if(F.franja&&i%F.franja[1]===1&&e.L>7)q.paño('solid',F.franja[0],c-F.paso/2,c+F.paso/2,y0+desde*h,y0+H,.04)
   for(let j=desde;j<pisos;j++){
    const y=y0+j*h+B+(F.base?.45:0)
    if(F.panel&&(i+1)%(F.alterna??1)===0)q.paño('solid',F.panel,c-ww/2-.06,c+ww/2+.06,y-B+.12,y,.05)
    q.paño('solid',F.marco,c-ww/2-.08,c+ww/2+.08,y-.08,y+A+.08,.06)
    q.paño('glass',(i+j*3+k)%4?'#5b6b73':'#8c9698',c-ww/2,c+ww/2,y,y+A,.09)
    if(ww>1.5)q.paño('solid',F.marco,c-.03,c+.03,y,y+A,.11)
    if(F.baranda&&(i+j)%2===0)q.caja('solid',F.baranda,c-ww/2-.25,c+ww/2+.25,y-.1,y+.55,.3)
   }
   if(i%8===7)yield
  }
  if(F.franjas)for(const [j,f] of [[pisos,1],[pisos-2,.45],[max(2,pisos-4),.75]])q.paño('solid',F.franjas,.05,e.L*f,y0+j*h-.75,y0+j*h-.1,.12)
  else if(!F.panel)q.paño('solid',tono[0]===LAD?'#8c8276':tono[1],0,e.L,y0+H-.22,y0+H,.07)
 }
 yield
 w.planta(r,y0+H,tapa)
 if(F.cumbrera&&n)yield* aleroVerde(w,r,y0+H,F)
 if(op.aviso==='bbva'&&n===2){const e=mayor(bordes(r).filter(alFrente));if(e){const q=w.cara(e);q.caja('solid','#1b3f78',e.L*.36,e.L*.9,y0+2.95,y0+3.75,.3);frase(q,'BBVA',e.L*.42,y0+3.08,.54,'#eef1f4',.2,.36,.04)}}
}
// Cubierta verde a dos aguas sobre las barras del Cortijo: el alero que se ve desde la avenida y los copetes de las escaleras.
function* aleroVerde(w,r,y,F){
 for(const e of bordes(r)){
  if(e.L<5||!alFrente(e))continue
  const q=w.cara(e),c=F.t,g=y+F.cumbrera
  w.pon('solid',[q.P(-.3,y-.15,.55),q.P(e.L+.3,y-.15,.55),q.P(e.L+.3,g,-3.2),q.P(-.3,g,-3.2)],c);w.pon('solid',[q.P(e.L+.3,y,-3.2),q.P(-.3,y,-3.2),q.P(-.3,g,-3.2),q.P(e.L+.3,g,-3.2)],c)
  if(w.n===2)for(let s=9;s<e.L-6;s+=19){q.caja(LAD,'#a85c46',s-2.2,s+2.2,y-5*F.h,y+.6,.7);w.pon('solid',[q.P(s-2.4,y+.6,.85),q.P(s+2.4,y+.6,.85),q.P(s,y+2,.85)],c);for(let j=0;j<5;j++)q.paño('glass','#5b6b73',s-.8,s+.8,y-(j+1)*F.h+.9,y-(j+1)*F.h+2.1,.76)}
 }
 yield
}
const dibujosCaja={
 // Corona Listo: caja negra con la casa roja y «LISTO MUNDO CERÁMICO», sobre bodega gris.
 *corona(q,y,H,L){
  const c=L*.5,a=min(L-2,13),blanco='#dedcd6',casa=(x,g,k,o)=>{q.trazo([[.2,.2],[.8,.2],[.8,.52],[.5,.8],[.2,.52]].slice(0,4),x,g,k,blanco,o);q.trazo([[.2,.2],[.5,.8],[.2,.52]],x,g,k,blanco,o);q.trazo([[.4,.2],[.6,.2],[.6,.42],[.4,.42]],x,g,k,'#a52b31',o+.03)}
  q.caja('solid','#26282b',c-a/2,c+a/2,y,y+H+1.2,.5);q.trazo([[0,0],[1,0],[1,1],[0,1]],c-.85,y+H-.7,1.7,'#a52b31',.54);casa(c-.85,y+H-.7,1.7,.57)
  yield
  frase(q,'LISTO',c-anchoFrase('LISTO',.28)*.75,y+H-2.6,1.5,blanco,.1,.56,.28)
  const g=.62,x=c-anchoFrase('MUNDO CERAMICO',.12)*g/2;frase(q,'MUNDO CERAMICO',x,y+H-3.6,g,blanco,.13,.56,.12)
  // Tilde de CERÁMICO.
  q.trazo([[.3,1.1],[.42,1.1],[.58,1.32],[.44,1.32]],x+anchoFrase('MUNDO CER',.12)*g,y+H-3.6,g,blanco,.56)
  q.paño('glass','#4e5d65',c-a/2+.8,c+a/2-.8,y+.1,y+2.9,.56)
  if(L>a+12){q.paño('solid','#a52b31',1,5,y+H-4,y+H,.2);casa(1,y+H-4,4,.24)}
 },
 *hamburguesas(q,y,H,L){
  q.paño('glass','#4f5c62',.6,L-.6,y+.2,y+2.9,.08);q.paño('solid','#55433a',.3,L-.3,y+3,y+4,.12)
  for(let s=L*.32;s<L*.32+3.4;s+=.34)q.caja('solid','#b9b8b2',s,s+.2,y+3.2,y+H+.9,.35)
  // Arcos dorados.
  for(const d of [-.42,.42])for(const s of arco(d,0,.36,1.5,0,1,9))linea(q,s,L*.72,y+4.5,1.1,'#e8b21c',.2,.16)
  yield
 },
 // Muro pintado de la 63: morado con manchas. El dibujo es libre.
 *mural(q,y,H,L){
  for(let s=1.5,i=0;s<L-4;s+=5.2,i++){q.trazo([[0,.3],[3.6,.9],[2.6,2.7],[.5,2.2]],s,y+.2,1,['#d98032','#c9562f','#e0a43c','#5d4c8c'][i%4],.08);q.trazo([[.8,.7],[2.8,1],[2.5,1.9],[1.2,1.7]],s,y+.2,1,'#e9dcc7',.1)}
  yield
 },
 *alfa(q,y,H,L){q.caja('solid','#c9552d',L*.15,L*.85,y+3,y+H+.7,.3);q.paño('glass','#5c6b71',L*.18,L*.82,y+.3,y+2.9,.1);for(let s=L*.18;s<L*.84;s+=2.6)q.paño('solid','#e7e4dc',s,s+.16,y+.2,y+3,.14);yield},
 // La Nacional de Licores: cuerpo más alto a la derecha, vallas, portón de parqueadero y el sello redondo sobre el remate.
 *licores(q,y,H,L){
  const a=L*.5,c='#253f66',x=L*.75;q.caja('solid','#c4c6c5',a,L,y+H-.2,y+H+1.8,.25);for(let s=1;s<L;s+=3.4)q.paño('solid','#bfc1c0',s,s+.05,y+1,y+H,.05)
  q.paño('solid','#1d2529',a-9,a-4.6,y,y+3.2,.08);q.paño('solid','#2c5c94',a-10,a-4,y+3.4,y+4.9,.12)
  q.paño('solid','#2c4a36',a+.8,a+4.2,y+3.6,y+9.2,.12);q.paño('solid','#c29a3c',a+5.2,a+8.6,y+3.6,y+9.4,.12);q.paño('solid','#7b2220',a+5.8,a+8,y+4.4,y+8.4,.16)
  q.paño('glass','#46545b',a+10,L-1,y+3.4,y+6.6,.1);q.paño('solid','#c2402c',a+5,L-.6,y,y+3,.06);q.paño('glass','#39444a',a+6,L-2,y+.3,y+2.6,.1)
  yield
  for(const s of arco(0,0,1.25,1.25,0,2,16))linea(q,s,x,y+H+3.15,1,c,.2,.3)
  frase(q,'N',x-.55,y+H+2.4,1.5,c,.16,.34);linea(q,[-.62,0,.62,0],x,y+H+3.15,1,c,.16,.35)
  for(const [t,h,g] of [['LA NACIONAL',H+.75,.72],['DE LICORES',H-.15,.6]])frase(q,t,x-anchoFrase(t,.06)*g/2,y+h,g,c,.17,.34,.06)
  yield
 },
 // Bodega de la bóveda de vidrio y base naranja.
 *boveda(q,y,H,L){
  const c=L*.5,r=min(5,L*.42),p=j=>[r*cos(j/8*PI),r*.55*sin(j/8*PI)];q.paño('solid','#c2502f',0,L,y,y+3,.06);q.paño('glass','#52626b',c-r,c+r,y+3.2,y+6.4,.5)
  for(let i=0;i<8;i++){const [a,b]=p(i),[d,e]=p(i+1);q.trazo(i===0?[[a,0],[d,0],[d,e]]:i===7?[[a,0],[d,0],[a,b]]:[[a,0],[d,0],[d,e],[a,b]],c,y+6.4,1,'#5d6d75',.5);q.trazo([[a,b],[d,e],[d*1.09,e*1.09],[a*1.09,b*1.09]],c,y+6.4,1,'#d8d7cf',.6)}
  yield
 },
 // Bodega blanca alta; al oriente, el frente azul y naranja con torre de vidrio.
 *cumbre(q,y,H,L){
  if((q.a[0]+q.b[0])/2< -9390){
   if(L<20)return
   for(const [s,h] of [[3,5],[9,5],[12,5],[20,5.6]])q.paño('solid','#59605f',s,s+2,y+h,y+h+.9,.06)
   q.caja('solid','#8d9190',L*.55,L*.85,y+3.6,y+3.85,1.4);q.paño('solid','#6d716f',L*.57,L*.83,y,y+3.5,.08);yield;return
  }
  if(L<20)return
  q.paño('solid','#d98a3a',0,L,y+3.4,y+H-1.8,.1);q.paño('solid','#2f5fae',0,L,y,y+1.4,.12);q.paño('glass','#4d5c64',.8,L-.8,y+1.4,y+3.4,.1)
  yield;q.caja('solid','#2f5fae',L*.72,L*.82,y,y+H+.6,1.6);q.caja('glass','#6a7f8a',L*.82,L*.94,y,y+H,1.5)
 },
 *lavado(q,y,H,L){
  q.paño('solid','#2d5bb0',0,L,y+H-1.6,y+H-1.25,.08);const m=max(1,round(L/7));for(let i=0;i<m;i++){const a=L*i/m+.5,b=L*(i+1)/m-.5;q.paño('solid',i?'#8e9293':'#1f2427',a,b,y,y+4.2,.08);q.paño('glass','#5a6a72',a,b,y+4.5,y+5.6,.08);q.caja('solid','#26509c',a-.45,a,y,y+H-1.6,.25)}
  yield
 }
}
function* caja(w,r,y0,pie,op){
 const {n}=w,H=op.h,L=bordes(r).map(w.cara),m=mayor(L.filter(alFrente))
 for(const q of L){
  q.paño('solid',op.c,0,q.L,pie,y0+H)
  if(!n||q.L<5||!alFrente(q))continue
  if(n===2&&(op.frente==='cumbre'||q===m))yield* dibujosCaja[op.frente](q,y0,H,q.L)
  else if(n===1&&q===m)q.paño('solid',{corona:'#26282b',licores:'#c4c6c5',alfa:'#c9552d',boveda:'#5d6d75'}[op.frente]??op.c,q.L*.3,q.L*.7,y0+H*.4,y0+H+.8,.15)
 }
 w.planta(r,y0+H,'#b9b9b4');yield
}
// Marquesina roja y negra de Texaco sobre columnas, con sus surtidores.
const marquesina=r=>{const q=mayor(bordes(r).filter(alFrente))??mayor(bordes(r)),W=min(q.L,19),a=(q.L-W)/2,p=(s,o)=>{const t=q.L-a-s;return [q.a[0]+q.u*t+q.v*o,q.a[1]+q.v*t-q.u*o]};return {W,D:11,p}}
export const columnasEstacion=r=>{const {W,D,p}=marquesina(r);return [.2,.8].flatMap(s=>[-.3,-.75].map(o=>p(W*s,D*o)))}
const cuadro=([x,z],a,b)=>[[x-a,z-b],[x+a,z-b],[x+a,z+b],[x-a,z+b]]
function* estacion(w,r,y0){
 const {W,D,p}=marquesina(r),y=y0+4.9,e=[p(0,0),p(W,0),p(W,-D),p(0,-D)]
 for(const l of bordes(e)){const k=w.cara(l);k.paño('solid','#b92a2c',0,l.L,y,y+.75);k.paño('solid','#1d1f21',0,l.L,y+.75,y+1.15)
  if(w.n===2&&alFrente(l))frase(k,'TEXACO',l.L/2-anchoFrase('TEXACO',.05)*.28,y+.1,.56,'#eeeceb',.2,.05,.05)}
 w.planta(e,y+1.15,'#8f9192');w.planta(e,y,'#d4d3cd',true)
 if(!w.n)return
 for(const c of columnasEstacion(r)){
  for(const l of bordes(cuadro(c,.18,.18)))w.cara(l).paño('solid','#c9c8c3',0,l.L,y0-.3,y)
  for(const l of bordes(cuadro(c,.4,.75))){const k=w.cara(l);k.paño('solid','#b92a2c',0,l.L,y0-.2,y0+1.9);k.paño('solid','#2b2d2f',.08,l.L-.08,y0+.95,y0+1.5,.02)}
 }
 yield
}
// Galería del Recinto de San Francisco: locales abajo, segundo piso blanco con ventana corrida y línea roja.
function* galeria(w,r,y0,pie){
 const {n}=w,H=6.6
 for(const e of bordes(r)){
  const q=w.cara(e);q.paño('solid','#d9d8d2',0,e.L,pie,y0+H)
  if(n!==2||e.L<12||!alFrente(e))continue
  q.paño('solid','#b5322f',0,e.L,y0+H-.28,y0+H,.12);q.caja('solid','#c9c8c1',0,e.L,y0+3.15,y0+3.4,1.5)
  for(let s=.6,i=0;s<e.L-3.7;s+=4.1,i++){
   const z=(i*5+2)%7;q.paño(z===3?'glass':'solid',['#c6c7c4','#c6c7c4','#4f4a45','#5c6b71','#b9bab7','#c6c7c4','#8a6f52'][z],s,s+3.6,y0+.1,y0+2.7,.05)
   if(z%2)q.caja('solid',['#b6302d','#d8a42c','#2d2f31','#2f5a9c'][i%4],s,s+3.6,y0+3.4,y0+4.1,.15)
   q.paño('solid','#4c5357',s,s+3.4,y0+4.5,y0+5.3,.05);for(let k=0;k<3;k++)q.paño('glass','#6b7a80',s+.1+k*1.1,s+1.1+k*1.1,y0+4.58,y0+5.22,.08)
   if(i%5===4)yield
  }
 }
 w.planta(r,y0+H,'#b7b3a8')
}
// Las casas en gradas que asoman detrás de la galería.
function* terrazas(w,r,y0,pie){
 const {n}=w,h=3
 for(const e of bordes(r)){
  const q=w.cara(e),fr=n===2&&e.L>30&&alFrente(e)
  if(!fr){q.lisa('#cbc8bd',y0,y0+4*h,4);continue}
  q.paño('solid','#d8d6cd',0,e.L,pie,y0+4*h)
  for(let s=1,i=0;s<e.L-8;s+=9,i++){q.caja('solid',i%2?'#cfa888':'#d8d6cd',s,s+3.6,y0+2.5*h,y0+3.5*h,1.1);q.paño('solid','#8b9092',s+4.2,s+8,y0+2.7*h,y0+3.6*h,.06);for(const k of [0,1.3,2.6])q.paño('glass','#62727a',s+4.3+k,s+5.4+k,y0+2.75*h,y0+3.55*h,.09);if(i%4===3)yield}
 }
 w.planta(r,y0+4*h,'#9f9b91')
}
export function* dibujarFrentes(b,n,d,altura,T){
 const w=pluma(b,altura,T,n)
 for(const [num,,,r] of d[1]){
  const f=frentes[num];if(!f)continue
  const [familia,pisos,op={}]=f,cotas=r.map(q=>altura(q[0],q[1])),y0=[...cotas].sort((a,b)=>a-b)[cotas.length>>1]+.18,pie=min(...cotas)-.4
  if(familia==='caja')yield* caja(w,r,y0,pie,op)
  else if(familia==='estacion')yield* estacion(w,r,y0)
  else if(familia==='galeria')yield* galeria(w,r,y0,pie)
  else if(familia==='terrazas')yield* terrazas(w,r,y0,pie)
  else yield* bloque(w,r,y0,pie,familia,pisos,op)
  yield
 }
}
// Los usa también la Avenida Ciudad de Cali (caliFrentes.js).
export {arco,bordes,frase,linea,mayor,pluma}
