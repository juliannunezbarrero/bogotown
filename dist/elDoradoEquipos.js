// Interior de la T1 · señales, tableros, avisos y aparatos del edificio.
import {F1,F2,F3,TECHO,LOSA,puertas,vacios,vacioEsquina,suelo1,columnas,dentro} from './elDoradoPlano.js'
import {acero,carbon,cartel} from './elDoradoPiezas.js'
import {ACABADO} from './elDoradoLuz.js'
import {salidas as vuelosSalida,llegadas as vuelosLlegada} from './elDoradoRotulos.js'
import {con,marco,pieza,puertaServicio,gabinete,extintor,salidaVerde,reloj,toma,colgante,cajaAviso,rociador,detector,parlante,difusor,domo,registro,rejilla,torno,cromo} from './elDoradoDetalle.js'
const {PI,abs,cos,sin,hypot,max,min,round}=Math
const BAJO=F2-LOSA,ALTO=F3-.5
const aire=(u,v)=>vacios.some(([a,b,c,d])=>u>a-.5&&u<c+.5&&v>b-.5&&v<d+.5)||dentro(vacioEsquina,u,v)

// --- Señales colgantes ------------------------------------------------------------------
// Cada fila: [español, inglés, flecha, pictograma, muelles]. La cara de atrás lleva
// lo suyo: una flecha vista por detrás apuntaría al revés.
const INTL=['Salidas Internacionales','International Departures'],NAL=['Salidas Nacionales','Domestic Departures'],LLI=['Llegadas Internacionales','International Arrivals'],LLN=['Llegadas Nacionales','Domestic Arrivals'],SAL=['Salida · Taxis','Exit · Taxis'],N2=['Salidas · Nivel 2','Departures · Level 2'],BAÑ=['Baños','Restrooms']
const CHI=['Check in 1 a 50','International check-in'],CHN=['Check in 51 a 98','Domestic check-in']
const i=(t,d,p,m)=>[...t,d,p,m]
const altas=[
 [60,-52,0,[i(INTL,'arriba','sale','AB')],[i(CHI,'arriba','mostrador')]],
 [112,-52,0,[i(INTL,'arriba','sale','AB'),i(CHI,'derecha','mostrador')],[i(CHI,'izquierda','mostrador'),i(SAL,'derecha','taxi')]],
 [164,-52,0,[i(INTL,'arriba','sale','AB')],[i(['Cambio de moneda','Currency exchange'],'arriba','cajero'),i(SAL,'derecha','taxi')]],
 [200,-52,0,[i(INTL,'arriba','sale','AB'),i(CHI,'derecha','mostrador')],[i(['Información','Information'],'arriba','info')]],
 [-18,30,PI/2,[i(NAL,'izquierda','sale','CD'),i(INTL,'arriba','sale','AB')],[i(CHN,'derecha','mostrador'),i(['Terraza de comidas','Food court'],'arriba','café')]],
 [-18.6,42.6,-PI/2,[i(['Terraza de comidas','Food court'],'arriba','café'),i(CHN,'derecha','mostrador')],[i(INTL,'arriba','sale','AB'),i(NAL,'izquierda','sale','CD')]],
 [-40,35,0,[i(NAL,'arriba','sale','CD'),i(CHN,'arriba','mostrador')],[i(SAL,'arriba','taxi')]],
 [-14,-10,PI/2,[i(INTL,'arriba','sale','AB')],[i(CHN,'derecha','mostrador'),i(SAL,'izquierda','taxi')]],
 [-68,31,PI/2,[i(NAL,'arriba','sale','CD'),i(BAÑ,'derecha','baño')],[i(BAÑ,'izquierda','baño'),i(SAL,'izquierda','taxi')]]
]
const bajas=[
 [76,-39.4,0,[i(SAL,'izquierda','taxi'),i(LLN,'arriba','llega')],[i(LLI,'arriba','llega'),i(SAL,'derecha','taxi')]],
 [146.2,-39.4,PI,[i(N2,'arriba','eléctrica'),i(BAÑ,'arriba','baño')],[i(LLI,'derecha','llega'),i(SAL,'izquierda','taxi')]],
 [111.2,-40,PI,[i(LLI,'arriba','llega'),i(SAL,'derecha','taxi')],[i(SAL,'izquierda','taxi'),i(LLN,'arriba','llega')]],
 [-9.4,24,PI/2,[i(LLN,'izquierda','llega'),i(SAL,'derecha','taxi')],[i(N2,'arriba','eléctrica'),i(SAL,'izquierda','taxi')]],
 [-7.4,-20,-PI/2,[i(LLN,'arriba','llega'),i(SAL,'arriba','taxi')],[i(N2,'arriba','eléctrica'),i(LLI,'arriba','llega')]],
 [-11.4,60.4,PI/2,[i(N2,'derecha','eléctrica'),i(LLN,'arriba','llega')],[i(SAL,'arriba','taxi')]],
 [190,-38.6,0,[i(N2,'arriba','eléctrica'),i(LLI,'arriba','llega')],[i(BAÑ,'izquierda','baño')]]
]
function* señales(o,R){
 const uv=l=>l.map(q=>R.fila(...q))
 for(const [u,v,a,f,b] of altas){colgante(o,u,v,F2+3.95,a,4.6,uv(f),uv(b),TECHO);yield}
 for(const [u,v,a,f,b] of bajas){colgante(o,u,v,F1+3.62,a,3.4,uv(f),uv(b),BAJO);yield}
 // Número de puerta en cubo colgante, legible desde los dos lados del vestíbulo.
 for(const q of puertas)for(const n of q.niveles){
  const y=(n===1?F1:F2)+3.62,b=Math.atan2(-q.nv,-q.nu),lado=q.tramo===8?1.6:-1.6,u=q.u-q.nu*5.4+q.tu*lado,v=q.v-q.nv*5.4+q.tv*lado,M=marco(u,v,[cos(b),sin(b)]),t=n===1&&!aire(u,v)?BAJO:TECHO,num=q.num[n]
  const cara=R.poner('g'+num,96,96,(g,e,f)=>{g.fillStyle='#f3c12c';g.fillRect(0,0,e,f);g.fillStyle='#1b1d1f';g.font='bold 74px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(String(num),48,52,86)})
  con(o,ACABADO.metal,false,()=>{pieza(o,M,-.5,.5,-.09,.09,y-.5,y+.5,0x1b1d1f,'');for(const s of [-.36,.36]){const [x,z]=M.p(s);o.barra([x,y+.5,z],[x,t,z],.012,acero,4)}})
  for(const [f,c] of [[.095,b],[-.095,b+PI]]){const [x,z]=M.p(0,f);cartel(o,x,y,z,c,.92,.92,cara,false)}
  yield
 }
}

// --- Tableros de vuelos: varias pantallas en un mismo marco ------------------------------
function* tableros(o,R){
 const S=R.tablero('Salidas','Departures',vuelosSalida),L=R.tablero('Llegadas','Arrivals',vuelosLlegada)
 // pie: cota del piso para los que van sobre postes; fondo: hasta dónde llegan los brazos.
 for(const [u,y,v,a,w,uv,{pie,fondo=.3,techo,m=3,k=2}={}] of [
  [-20,F2+5,-20.4,1.15,7.4,S,{techo:TECHO}],[30,F2+6.2,-68.6,PI/2,9,S,{fondo:.4,m:4}],[-80.6,F2+5.6,18,0,6,S,{fondo:.4}],
  [152.3,F1+3.1,-33.6,-PI/2,4.4,L,{pie:F1}],[-10.5,F1+3.15,-47.2,PI/2,4.2,L,{fondo:.38}],[-1.5,F1+3.1,34.8,PI,4,L,{pie:F1}]]){
  const M=marco(u,v,[cos(a),sin(a)]),h=w*.52,b=.09
  con(o,ACABADO.metal,false,()=>{
   pieza(o,M,-w/2,w/2,-.2,-.04,y-h/2,y+h/2,carbon,'f')
   for(const [s,t,c,d] of [[-w/2-b,w/2+b,h/2,h/2+b],[-w/2-b,w/2+b,-h/2-b,-h/2],[-w/2-b,-w/2,-h/2,h/2],[w/2,w/2+b,-h/2,h/2]])pieza(o,M,s,t,-.22,.035,y+c,y+d,0x2a2e31,'')
   if(pie!==undefined)for(const s of [-w*.32,w*.32]){pieza(o,M,s-.06,s+.06,-.30,-.18,pie,y+h/2,0x6e7679,'a');pieza(o,M,s-.2,s+.2,-.42,-.06,pie,pie+.02,0x8b9294,'a')}
   else if(techo)for(const s of [-w*.36,w*.36]){const [x,z]=M.p(s,-.12);o.barra([x,y+h/2+b,z],[x,techo,z],.035,0x596063,6)}
   else for(const s of [-w*.3,w*.3])for(const q of [-.25,.25])pieza(o,M,s-.05,s+.05,-fondo,-.2,y+h*q-.05,y+h*q+.05,0x596063,'pf')
  })
  con(o,ACABADO.luminoso,false,()=>cartel(o,u,y,v,a,w,h,uv,false))
  // Juntas entre pantallas y piloto de cada una.
  con(o,ACABADO.goma,true,()=>{
   for(let j=1;j<m;j++)pieza(o,M,-w/2+w*j/m-.014,-w/2+w*j/m+.014,0,.012,y-h/2,y+h/2,0x0b0d0f,'p');for(let j=1;j<k;j++)pieza(o,M,-w/2,w/2,0,.012,y-h/2+h*j/k-.014,y-h/2+h*j/k+.014,0x0b0d0f,'p')
   for(let j=0;j<m;j++)pieza(o,M,-w/2+w*(j+.94)/m-.012,-w/2+w*(j+.94)/m+.012,.035,.038,y-h/2-.05,y-h/2-.04,0x49e07a,'patid',{acabado:ACABADO.luminoso})
  })
  yield
 }
}

// --- Avisos: cajas de luz con marco, separadas del muro -----------------------------------
function* avisos(o,R){
 const arte=[['Bogotá','2.600 metros más cerca de las estrellas','#1b4f8c','#e4a63a'],['Colombia','El país de la belleza','#0f6b4f','#f0c23c'],['Eje Cafetero','Café, montaña y pueblos','#5a2e18','#c98b4b'],['Cartagena','Vuela al Caribe','#0d6f8f','#ee8a55'],['Bienvenidos','Welcome to Bogotá','#7a1f3d','#f0b23c']].map(a=>R.anuncio(...a))
 for(const [j,[u,y,v,a,w,fondo=.12]] of [[-80.6,F2+7,30,0,9,.4],[-80.6,F2+7,55,0,9,.4],[-80.6,F2+7,79,0,8,.4],[-62,F2+6.6,87.4,-PI/2,9,.2],[-31,F2+7,87.4,-PI/2,8,.2],[215.55,F2+6.6,-47.6,PI,9,.2],[-41.05,F2+6.4,-22.9,.943,8.4,.2],[196,F1+2.7,-42.55,PI/2,4,.25],[-14.55,F1+2.75,84.4,0,3.2,.25],[20.6,F2+3.6,-68.7,PI/2,5.2,.3],[-24.4,F3+2,76.6,0,5.6],[-24.4,F3+2,52.6,0,5.6],[-55.4,F2+5.4,-15.85,1.265,10.4,.2],[215.53,F1+2.8,-37.6,PI,3.6,.2]].entries()){
  const h=w*.56,M=marco(u,v,[cos(a),sin(a)]);cajaAviso(o,M,0,y,w,h,-fondo,.02,0x2a2d30,.06)
  con(o,ACABADO.luminoso,false,()=>cartel(o,u,y,v,a,w,h,arte[j%5],false,0xffffff,.01));yield
 }
}

// --- Aparatos del cielo raso bajo ---------------------------------------------------------
function* cielosBajos(o){
 const libre=(u,v)=>dentro(suelo1,u,v)&&dentro(suelo1,u+.7,v)&&dentro(suelo1,u-.7,v)&&dentro(suelo1,u,v+.7)&&!aire(u,v)&&!columnas.some(([a,b,y])=>y<F2-1&&hypot(a-u,b-v)<.95)
 // Van en los nudos de 3 m, entre las luminarias que pinta el sombreador.
 const poner=(k,u,y,v)=>[difusor,rociador,parlante,detector,difusor,rociador,registro,domo][k%8](o,u,y,v);let k=0
 for(let u=-12;u<215;u+=3)for(let v=-45;v<87;v+=3){
  if((u/3+v/3&1)||!libre(u,v)||(u*7+v)%5===0)continue
  poner(k,u,BAJO,v);if(++k%6===0)yield
 }
 yield
 for(let u=-60;u<-10;u+=6)for(let v=45;v<85;v+=6)if(v>75||u<-20){poner(k,u,ALTO,v);if(++k%6===0)yield}
 yield
 // Rejilla lineal de extracción a lo largo del cierre oriental y del vidrio de equipaje.
 const M=marco(0,-44.9,[0,1]);for(let u=33;u<130;u+=12)rejilla(o,M,u,u+4,.06,BAJO-.34,BAJO-.12)
 yield
}

// --- Seguridad contra incendios, relojes, cámaras y tomas ----------------------------------
function* seguridad(o,R){
 const N=marco(0,-68.95,[0,1]),E=marco(215.74,0,[-1,0]),S=marco(0,87.6,[0,-1]),L=marco(0,-42.8,[0,1]),G=marco(215.74,0,[-1,0]),D=marco(-14.8,0,[1,0]),O=marco(0,-62,[0,1]),K=marco(0,-66.4,[0,1])
 // Puertas de servicio: [muro, s, piso, opciones].
 for(const [M,s,y,q] of [[N,41.6,F2,{f:.055}],[E,-57.4,F2,{f:.03,doble:true,w:.9}],[O,211.4,F2,{f:.03,doble:true,w:.85,texto:'Policía Aeroportuaria',ingles:'Airport Police'}],[K,49,F2,{f:.03}],[S,27.6,F2,{f:.03,doble:true,w:.9}],[S,47,F2,{f:.03}],[S,67,F2,{f:.03,texto:'Escalera de emergencia',ingles:'Emergency stairs'}],
  [L,187.1,F1,{f:.04}],[L,200.4,F1,{f:.04,texto:'Sala de crisis',ingles:'Operations'}],[S,3.4,F1,{f:.04,doble:true,w:.9,texto:'Escalera de emergencia',ingles:'Emergency stairs'}],[D,28.9,F1,{f:.04}],[D,43.4,F1,{f:.04}],[marco(0,-47.6,[0,1]),-7.2,F1,{f:.04,w:.85}]]){puertaServicio(o,R,M,s,y,q);yield}
 for(const [M,s,y,f] of [[E,-54,F2,.03],[S,43.4,F2,.03],[S,30.6,F2,.03],[N,37.4,F2,.055],[L,190.4,F1,.04],[S,6.4,F1,.04],[S,12.6,F1,.04]]){gabinete(o,R,M,s,y,f);yield}
 for(const [M,s,y,f] of [[E,-52.9,F2,.03],[S,42.4,F2,.03],[S,64,F2,.03],[O,208.4,F2,.03],[K,46.4,F2,.03],[L,191.5,F1,.04],[G,-34.2,F1,.04],[S,7.5,F1,.04]]){extintor(o,R,M,s,y,f);yield}
 // En las columnas: extintor, tomas dobles, altavoz y cámara alternados.
 for(const [j,[u,v,y0,y1,r]] of columnas.entries())for(const y of y0<F2-1&&y1>F2+3?[F1,F2]:[y0]){
  const n=v<-20&&u>30?[0,1]:[1,0],M=marco(u,v,n),g=r*.94
  toma(o,marco(u,v,j%2?n:n.map(q=>-q)),0,y+.42,g-.004)
  if(j%5===1)extintor(o,R,M,0,y,g-.01)
  if(y===F2&&y1>F3&&j%3===0){
   const W=marco(u,v,[n[1],n[0]]);con(o,ACABADO.metal,true,()=>{pieza(o,W,-.035,.035,g-.01,g+.42,y+4.2,y+4.26,0xe4e3de,'p');pieza(o,W,-.09,.09,g-.01,g+.03,y+4.1,y+4.36,0xe4e3de,'p')})
   const [a,b]=W.p(0,g+.36);domo(o,a,y+4.2,b)
   if(j%2===0){const Q=marco(u,v,[-n[1],-n[0]]);con(o,ACABADO.perforado,true,()=>pieza(o,Q,-.13,.13,g-.01,g+.2,y+4.0,y+4.5,0xeceae4,'p'))}
  }
  yield
 }
 // Avisos de salida encendidos y relojes.
 for(const [u,v,a,d] of [[60,-37.4,0,'izquierda'],[128,-44.6,PI/2,undefined],[186,-37.4,PI,'derecha'],[-11.4,-12,-PI/2,'arriba'],[-10.6,36,PI/2,'derecha'],[-10.6,72,-PI/2,'izquierda'],[14,-44.6,PI/2,'izquierda']]){salidaVerde(o,R,u,F1+3.1,v,a,BAJO,d);yield}
 for(const [M,s,y,f,d] of [[E,-57.4,F2+2.55,.05,undefined],[S,67,F2+2.55,.05,undefined],[S,27.6,F2+2.55,.05,undefined],[N,41.6,F2+2.55,.07,undefined],[S,3.4,F1+2.55,.05,undefined]]){const [u,v]=M.p(s,f);salidaVerde(o,R,u,y,v,M.a,0,d);yield}
 for(const [u,v,a,y,t] of [[104,-46.2,0,F1+3.5,BAJO],[-11,-4,PI/2,F1+3.5,BAJO],[-36,64,0,F2+3.6,ALTO],[110,-49,0,F2+6.4,TECHO],[-20,24,PI/2,F2+6.4,TECHO]]){reloj(o,R,u,y,v,a,t);yield}
 // Prohibido fumar y desfibrilador.
 for(const [M,s,y,f,p] of [[E,-51.6,F2,.03,'nofumar'],[S,40.8,F2,.03,'nofumar'],[L,189.2,F1,.04,'nofumar'],[S,9.4,F1,.04,'nofumar'],[D,30-.4,F1,.04,'nofumar']]){const [u,v]=M.p(s,f+.012);con(o,0,true,()=>cartel(o,u,y+1.75,v,M.a,.3,.3,R.picto(p),false))}
 for(const [M,s,y,f] of [[L,192.6,F1,.04],[S,39.6,F2,.03]]){con(o,ACABADO.laminado,true,()=>{pieza(o,M,s-.2,s+.2,f,f+.17,y+1.05,y+1.5,0xeeeeea,'p');pieza(o,M,s-.2,s+.2,f+.17,f+.173,y+1.42,y+1.5,0x12824a,'patid')});const [u,v]=M.p(s,f+.175);con(o,0,true,()=>cartel(o,u,y+1.23,v,M.a,.26,.26,R.picto('desfibrilador'),false));yield}
 // Letrero corrido sobre los cajeros.
 con(o,ACABADO.metal,false,()=>pieza(o,D,18.9,27.1,.03,.5,F1+2.42,F1+3.12,0x1b1d1f,'p'));const [u,v]=D.p(23,.51);cartel(o,u,F1+2.77,v,D.a,3.6,.617,R.fila('Cajeros automáticos','ATM · Cash machines',undefined,'cajero'),false);yield
}

// --- Piso: guía podotáctil y flechas --------------------------------------------------------
function* suelo(o){
 o.fino=true;o.acabado=ACABADO.goma
 for(const q of puertas)for(const n of q.niveles){
  const y=(n===1?F1:F2)+.006,M=marco(q.u,q.v,[-q.nu,-q.nv]),l=q.eje==='u'?(n===1?7.4:10):q.eje==='v'?(n===1?7:12):n===1?5.4:4.2
  const cara=(a,b,c,d,k)=>o.cara('muro',[[a,c],[b,c],[b,d],[a,d]].map(([s,f])=>{const [u,v]=M.p(s,f);return [u,y,v]}),[0,1,0],k)
  // Cuatro nervios de guía y losetas de alerta en los extremos.
  for(let k=0;k<4;k++)for(let f=3.2;f<l;f+=2.4)cara(-.15+k*.085,-.105+k*.085,f,min(l,f+2.3),0xc7a148)
  for(const f of [2.55,l+.05])for(let k=0;k<6;k++)cara(-.45+k*.15,-.33+k*.15,f,f+.5,0xc7a148)
  yield
 }
 // Flechas hacia los torniquetes.
 for(const [u,v,a] of [[24,-60,PI],[27,-60,PI],[30,-60,PI],[-72,-8.4,-PI/2],[-72,-5.4,-PI/2],[-72,-2.4,-PI/2]])for(const p of [[[-.7,-.07],[.1,-.07],[.1,.07],[-.7,.07]],[[.1,-.3],[.7,0],[.1,.3]]])o.cara('muro',p.map(([x,z])=>[u+x*cos(a)-z*sin(a),F2+.006,v+x*sin(a)+z*cos(a)]),[0,1,0],0xd9a62e)
 o.fino=false;o.acabado=ACABADO.liso;yield
}
export function* equipos(o,R){
 yield* señales(o,R);yield* tableros(o,R);yield* avisos(o,R);yield* cielosBajos(o);yield* seguridad(o,R);yield* suelo(o)
}
