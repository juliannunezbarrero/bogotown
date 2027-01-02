// Línea 1 terminada, como se dibuja en las celdas cuando el metro está activado: estaciones con andenes laterales, puertas de
// andén, cubierta, pasarelas, escaleras, ascensores y edificios de acceso por pisos. El patio taller de El Corzo es de patioTaller.js.
// La planta y las cotas son de metroLinea.js; las primitivas, de metro.js. Cotas absolutas: metro.js descuenta el relieve.
import {preparar,asegurar,cotaLosa,BORDE,PUERTAS,PASO,COCHES,ALTO_PISO,franjaTramo,MECANICA} from './metroLinea.js'
import {bloque,barra,texto} from './metro.js'
import {fachadasMetro} from './metroFachadas.js'
import {altura as altura0} from './relieve.js'
import * as motor from './render.js'
const {abs,ceil,cos,floor,max,min,sin,PI}=Math

const granito='#c3beb4',borde='#d9a92c',hormigon='#a8a296',cubierta='#e3e0d8',techoArriba='#8e989b',vidrio='#5f7f88',vidrioClaro='#88a7ae'
const acero='#5d6467',rojo='#c8202e',blanco='#ecebe5',grisOscuro='#3b4144',madera='#9b7a55',verde='#2f7b5a',piso='#b8b2a6'

// Antes de rehacer las celdas en operación se prepara la línea: así las estaciones TM ya saben dónde dejar el hueco en la cubierta
// (metroLinea.planTM lo anota en pisoTM.huecosTechoTM, sin cotas).
export function prepararHuecosTM(){preparar()}
// Punto del marco de una estación: [x, y, z].
const P=(M,s,l,y)=>{const [x,z]=M.xz(s,l);return [x,y,z]}
// Vidrio de pasarelas, barandas y ascensores: transparente (se ve a través), con el mismo material que las ventanas del tren.
// (side 2 = DoubleSide y combine 1 = MixOperation de three, como en metroTren.js).
let vidrioListo=false
function vidrioEstacion(){
 if(vidrioListo)return 'vidrioEstacion'
 try{if(!motor.mats.vidrioEstacion)motor.addMat('vidrioEstacion',null,{transparent:true,opacity:.32,depthWrite:false,side:2,envMap:motor.mats.env,combine:1,reflectivity:.16,specular:0x5a5f63,shininess:70});vidrioListo=!!motor.mats.vidrioEstacion}catch{}
 return vidrioListo?'vidrioEstacion':'solid'
}
// Luz propia de los pisos internos: 75 % de la de los paneles del techo (blanca, un poco cálida) y 25 % de la de afuera, como el
// salón del tren; también de noche quedan alumbrados.
let interiorListo=false
function interior(){
 if(interiorListo)return 'interiorMetro'
 try{if(!motor.mats.interiorMetro)motor.addMat('interiorMetro',null,{side:2},'outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(.97,.96,.92)*mix(1.,.85,timeOfDay),.75);');interiorListo=!!motor.mats.interiorMetro;if(interiorListo)motor.Batch.sinUV.add('interiorMetro')}catch{}
 return interiorListo?'interiorMetro':'solid'
}
const cara=(b,c,pts,m=c===vidrioClaro?vidrioEstacion():'solid')=>b.face(m,pts,c)
// Caja alineada con el marco.
function caja(b,M,c,s0,s1,l0,l1,y0,y1,m='solid',sinTapa=false){
 const a=P(M,s0,l0,y0),bq=P(M,s1,l0,y0),cq=P(M,s1,l1,y0),d=P(M,s0,l1,y0)
 const A=P(M,s0,l0,y1),B=P(M,s1,l0,y1),C=P(M,s1,l1,y1),D=P(M,s0,l1,y1)
 if(!sinTapa)cara(b,c,[A,B,C,D],m)
 cara(b,c,[d,cq,bq,a],m)
 cara(b,c,[a,bq,B,A],m);cara(b,c,[cq,d,D,C],m);cara(b,c,[bq,cq,C,B],m);cara(b,c,[d,a,A,D],m)
}
// Losa inclinada a lo largo de s: tapa y canto.
function losaS(b,M,c,s0,s1,l0,l1,y0,y1,grueso=.35,m='solid'){
 const T=[P(M,s0,l0,y0),P(M,s1,l0,y1),P(M,s1,l1,y1),P(M,s0,l1,y0)]
 cara(b,c,T,m)
 cara(b,'#9f998d',T.map(([x,y,z])=>[x,y-grueso,z]).reverse(),m)
 for(const [i,j] of [[0,1],[1,2],[2,3],[3,0]])cara(b,'#9f998d',[T[i],T[j],[T[j][0],T[j][1]-grueso,T[j][2]],[T[i][0],T[i][1]-grueso,T[i][2]]],m)
}
// Escalera de huellas y contrahuellas entre dos cotas, a lo largo de s, en l0..l1.
function escalera(b,M,s0,s1,l0,l1,y0,y1,n){
 if(n<2){losaS(b,M,granito,s0,s1,l0,l1,y0,y1,.3);return}
 const k=max(2,ceil(abs(y1-y0)/.17)),ds=(s1-s0)/k,dy=(y1-y0)/k
 for(let i=0;i<k;i++){
  const a=s0+ds*i,y=y0+dy*(i+(dy>0?1:0))
  cara(b,granito,[P(M,a,l0,y),P(M,a+ds,l0,y),P(M,a+ds,l1,y),P(M,a,l1,y)])
  const yc=y0+dy*i,yd=y0+dy*(i+1),sc=dy>0?a:a+ds
  cara(b,'#a39d91',[P(M,sc,l0,min(yc,yd)),P(M,sc,l1,min(yc,yd)),P(M,sc,l1,max(yc,yd)),P(M,sc,l0,max(yc,yd))])
 }
 // Fondo y pasamanos.
 cara(b,'#9f998d',[P(M,s0,l1,y0-.3),P(M,s1,l1,y1-.3),P(M,s1,l0,y1-.3),P(M,s0,l0,y0-.3)])
 for(const l of [l0+.05,l1-.05]){
  barra(b,acero,P(M,s0,l,y0+.95),P(M,s1,l,y1+.95),.028)
  cara(b,vidrioClaro,[P(M,s0,l,y0+.05),P(M,s1,l,y1+.05),P(M,s1,l,y1+.9),P(M,s0,l,y0+.9)])
 }
}
const signo=(b,M,txt,s,l,y,giro,n,fondo=rojo,alto=.62,tinta=blanco,letra=.036)=>{
 const [x,,z]=P(M,s,l,y),w=txt.length*letra*6.1+.4
 bloque(b,'solid',fondo,x,y,z,w,alto,.07,giro)
 if(n===2){const u=sin(giro)*.05,v=cos(giro)*.05;for(const k of [1,-1])texto(b,txt,x-u*k,y,z+v*k,giro,letra,tinta)}
}
// Local comercial: tabiques, techo, vitrina con puerta y aviso con la marca; de cerca, luz, mostrador, estantes y, en los cafés,
// mesas. `frente`: cara hacia el pasillo; `o`: sentido hacia el pasillo.
const ALTO_LOCAL=2.9
function local(b,M,q,frente,o,n){
 const m=q.marca,fondoAviso=m?.fondo??'#e4e0d7',tinta=m?.tinta??'#3a3f42',nombre=m?.nombre??'LOCAL '+q.numero
 const y=q.y,Y=y+ALTO_LOCAL,atras=q.lado>0?q.l1:q.l0,mi=interior(),sc=(q.s0+q.s1)/2,largo=q.s1-q.s0
 const Lf=(f)=>frente+(atras-frente)*f   // de 0 (vitrina) a 1 (fondo)
 const pl=(s,l,yy)=>P(M,s,l,yy)
 // Tabiques a los lados y techo del local.
 for(const s0 of [q.s0,q.s1-.1])caja(b,M,'#ece8df',s0,s0+.1,min(frente,atras),max(frente,atras),y,Y,mi,true)
 cara(b,'#e7e3da',[pl(q.s0,frente,Y),pl(q.s1,frente,Y),pl(q.s1,atras,Y),pl(q.s0,atras,Y)],mi)
 // Aviso sobre la vitrina, con el nombre.
 caja(b,M,fondoAviso,q.s0,q.s1,min(frente,frente+o*.12),max(frente,frente+o*.12),Y-.55,Y,n?mi:'solid')
 // Los locales sin marca llevan el aviso liso (el texto es lo que más caras suma).
 if(n===2&&m){const [x,,z]=pl(sc,frente+o*.13,0),g=M.a+(o>0?0:PI);texto(b,rotulo(nombre),x,Y-.28,z,g,min(.05,(largo-.8)/(nombre.length*6.1)),tinta)}
 if(!n){cara(b,vidrio,[pl(q.s0,frente,y),pl(q.s1,frente,y),pl(q.s1,frente,Y-.55),pl(q.s0,frente,Y-.55)]);return}
 // Vitrina de vidrio con montantes y una puerta al centro.
 cara(b,vidrioClaro,[pl(q.s0+.1,frente,y+.05),pl(q.s1-.1,frente,y+.05),pl(q.s1-.1,frente,Y-.55),pl(q.s0+.1,frente,Y-.55)])
 // Montantes sólo en los bordes y en la puerta; un perfil por delante basta (sin tapas ocultas).
 const fr0=min(frente,frente+o*.06),fr1=max(frente,frente+o*.06)
 for(const t of [q.s0+.1,sc-.8,sc+.8,q.s1-.1])caja(b,M,acero,t-.03,t+.03,fr0,fr1,y,Y-.55,'solid',true)
 cara(b,acero,[pl(q.s0,frente+o*.06,y),pl(q.s1,frente+o*.06,y),pl(q.s1,frente+o*.06,y+.08),pl(q.s0,frente+o*.06,y+.08)])
 // Piso y luz del local.
 cara(b,m?.clase==='cafe'?'#b89a78':'#e3ded3',[pl(q.s0,atras,y+.012),pl(q.s1,atras,y+.012),pl(q.s1,frente,y+.012),pl(q.s0,frente,y+.012)],mi)
 if(n<2)return
 for(const t of [.3,.7])cara(b,'#fff6e0',[pl(q.s0+.6,Lf(t-.08),Y-.01),pl(q.s1-.6,Lf(t-.08),Y-.01),pl(q.s1-.6,Lf(t+.08),Y-.01),pl(q.s0+.6,Lf(t+.08),Y-.01)])
 const color=m?.fondo??'#9aa3a8',clase=m?.clase
 // Estantes contra el fondo, con filas de producto del color de la marca.
 const e0=min(Lf(.92),Lf(1)),e1=max(Lf(.92),Lf(1))
 caja(b,M,'#d9d4ca',q.s0+.3,q.s1-.3,e0,e1,y,y+2.1,mi)
 // Producto en los estantes: franjas de color en la cara que da al local.
 if(clase!=='cafe'&&clase!=='comida')for(const h of [.55,1.05,1.55]){const l=Lf(.91);cara(b,h===1.05?'#f0ece4':color,[pl(q.s0+.4,l,y+h),pl(q.s1-.4,l,y+h),pl(q.s1-.4,l,y+h+.32),pl(q.s0+.4,l,y+h+.32)],mi)}
 // Mostrador en L junto a un tabique.
 const c0=min(Lf(.35),Lf(.62)),c1=max(Lf(.35),Lf(.62))
 caja(b,M,clase==='cafe'?'#6b4f3a':clase==='comida'?color:'#cfd3d6',q.s0+.35,q.s0+.35+min(2.6,largo*.4),c0,c1,y,y+1.05,mi)
 caja(b,M,'#f2efe8',q.s0+.3,q.s0+.4+min(2.6,largo*.4),c0-.03,c1+.03,y+1.05,y+1.1,mi)
 // Cafés y comida: mesas pequeñas; tiendas: una góndola al medio.
 if(clase==='cafe'||clase==='comida'){for(const t of [sc+.6,q.s1-1.1])if(t<q.s1-.6){const l=Lf(.3);caja(b,M,'#f1ede6',t-.35,t+.35,l-.35,l+.35,y+.72,y+.76,mi);caja(b,M,acero,t-.04,t+.04,l-.04,l+.04,y,y+.72)}}
 else if(largo>4.5){const g0=min(Lf(.55),Lf(.7)),g1=max(Lf(.55),Lf(.7));caja(b,M,'#d9d4ca',sc,q.s1-.9,g0,g1,y,y+1.4,mi);caja(b,M,color,sc+.05,q.s1-.95,g0-.02,g1+.02,y+.9,y+1.2,mi)}
}
// Marcas de los locales comerciales: [nombre, fondo del aviso, letra, clase]. Sólo el nombre con sus colores, sin logos. Starbucks
// sólo en el norte y la ropa sólo en las estaciones grandes (Santa Isabel, Central, Calle 72).
const MARCAS={
 cafe:[['JUAN VALDEZ CAFE','#3b2a1e','#f2e6c9'],["TOSTAO'",'#b5202e','#ffffff'],['CREPES & WAFFLES','#5b3a29','#f3e4c8'],['STARBUCKS','#00704a','#ffffff',e=>e.i>=14]],
 comida:[['FRISBY','#e2231a','#ffffff'],["McDONALD'S",'#da291c','#ffc72c']],
 tienda:[['OXXO','#e31837','#ffd100'],['D1','#d71920','#ffffff'],['ARA','#e4032e','#ffd400'],['EXITO EXPRESS','#ffd100','#1a1a1a'],['DOLLARCITY','#1e9a4a','#ffffff']],
 drogueria:[['CRUZ VERDE','#00843d','#ffffff']],
 ropa:[['ARTURO CALLE','#1b1b1b','#ffffff'],['CHEVIGNON','#2b2b2b','#d9c9a3'],['ESPRIT','#e2001a','#ffffff'],['FALABELLA','#a7c600','#1c2a12']].map(m=>[...m,e=>[9,12,15].includes(e.i)])
}
// Negocios de barrio sin marca para el resto de los locales: [aviso, fondo, letra, clase].
const GENERICOS=[['PANADERIA','#c8842f','#fff8e8','cafe'],['DROGUERIA','#1f7a4d','#ffffff','drogueria'],['CELULARES','#1d4f91','#ffffff','tienda'],
 ['PAPELERIA','#f0c419','#1a1a1a','tienda'],['JUGOS','#e5672b','#ffffff','comida'],['OPTICA','#2f3a44','#ffffff','tienda'],['MINIMERCADO','#b3262e','#ffffff','tienda'],
 ['ZAPATERIA','#5a4636','#f3e4c8','tienda'],['HELADOS','#e0619a','#ffffff','comida'],['EMPANADAS','#d9a323','#2b1d0e','comida'],['FLORES','#4f8a3c','#ffffff','tienda'],
 ['CAJEROS','#203864','#ffd100','tienda'],['LIBRERIA','#7a2f3a','#f3e4c8','tienda'],['ARREGLOS','#6c7680','#ffffff','tienda']]
const TURNO=['cafe','tienda','drogueria','comida','cafe','tienda','ropa','comida','tienda','cafe','ropa','tienda']
// Reparte marcas entre los locales de una estación: de 1 a 8 según cuántos tenga, sin repetir; los demás quedan como 'LOCAL n'.
function marcarLocales(e){
 // Se vuelve a repartir cuando asegurar() rehace las salas (llegó el relieve de detalle).
 const locales=e.accesos.flatMap(a=>(a.salas??[]).filter(q=>q.tipo==='comercial'))
 if(locales.every(q=>q.numero))return
 const cuantas=min(locales.length,locales.length>=30?10:locales.length>=15?8:locales.length>=8?6:locales.length>=3?3:locales.length)
 const usadas=new Set(),marcas=[]
 for(let k=0;marcas.length<cuantas&&k<60;k++){
  const clase=TURNO[k%TURNO.length],lista=MARCAS[clase].filter(m=>!m[3]||m[3](e)).filter(m=>!usadas.has(m[0]))
  if(!lista.length)continue
  const m=lista[(e.i*7+k)%lista.length];usadas.add(m[0]);marcas.push({nombre:m[0],fondo:m[1],tinta:m[2],clase})
 }
 // Las marcas se reparten a lo largo de la estación (no todas en el primer edificio).
 const paso=locales.length/max(1,marcas.length)
 locales.forEach((q,i)=>{const g=GENERICOS[(i*5+e.i*3)%GENERICOS.length];q.marca={nombre:g[0],fondo:g[1],tinta:g[2],clase:g[3],generico:true};q.numero=i+1})
 marcas.forEach((m,k)=>{locales[floor(k*paso+paso/2)%locales.length].marca=m})
}
const rotulo=t=>t.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'')
// Centros de las puertas de un tren detenido en la estación (los dos sentidos paran centrados).
let vanos=null
const vanosPuerta=()=>{if(!vanos){vanos=[];for(let k=0;k<COCHES;k++){const c=(k+.5)*PASO-COCHES*PASO/2;for(const d of PUERTAS)vanos.push(c+d)}}return vanos}

// Huecos en una franja l0..l1 (en |l|) de un andén: tramos de s libres entre s0 y s1.
function libres(s0,s1,huecos){
 let r=[[s0,s1]]
 for(const [u,v] of huecos)r=r.flatMap(([p,q])=>v<=p||u>=q?[[p,q]]:[[p,u],[v,q]].filter(([x,y])=>y-x>.05))
 return r
}
// ---------- Estación: un tramo de andén de desde..hasta (s absoluto) ----------
export function* dibujarTramoEstacion(b,i,desde,hasta,n){
 const e=asegurar(i),M=e.M,s0=desde-e.centro,s1=hasta-e.centro,y=e.yA,W=e.ancho
 // Andenes, con los huecos de las escaleras que suben del mezzanine.
 for(const m of [-1,1]){
  const huecos=e.escaleras.filter(q=>q.lado===m).map(q=>[abs(q.l0)<abs(q.l1)?abs(q.l0):abs(q.l1),abs(q.l0)<abs(q.l1)?abs(q.l1):abs(q.l0),q.s0,q.s1])
  const cortes=[...new Set([BORDE,W,...huecos.flatMap(([a,d])=>[a,d]).filter(v=>v>BORDE&&v<W)])].sort((a,d)=>a-d)
  for(let k=0;k+1<cortes.length;k++){
   const a=cortes[k],d=cortes[k+1],c=(a+d)/2
   for(const [u,v] of libres(s0,s1,huecos.filter(([p,q])=>c>p&&c<q).map(([,,u,v])=>[u,v])))
    // En tramos de 5 m para seguir el tablero, que no es recto.
    for(let w=u;w<v-.01;w+=5){const q=min(v,w+5);losaS(b,M,granito,w,q,m*a,m*d,y(w),y(q),.9)}
  }
  // Franja táctil amarilla junto a la orilla.
  if(n){
   cara(b,borde,[P(M,s0,m*BORDE,y(s0)+.006),P(M,s1,m*BORDE,y(s1)+.006),P(M,s1,m*(BORDE+.6),y(s1)+.006),P(M,s0,m*(BORDE+.6),y(s0)+.006)])
   // Las puertas de andén (vidrio que se abre con el tren) las arma metroMarcha.js.
  }
  // Fachada de la nave: antepecho y lamas verticales de aluminio con aberturas (ventilación natural, sin vidrio),
  // abierta donde llega la pasarela de un edificio.
  const bocas=e.puentes.filter(q=>(q.l0+q.l1)*m>0).map(q=>[q.s0,q.s1])
  for(const [u,v] of libres(s0,s1,bocas)){
   losaS(b,M,hormigon,u,v,m*W,m*(W+.25),y(u)+1.1,y(v)+1.1,1.1)
   if(n)for(let c=ceil(u/.9)*.9;c<v;c+=n===2?.9:1.8)bloque(b,'solid',n===2&&((c/.9)|0)%5===0?'#a65a3e':'#cfcac2',...P(M,c,m*(W+.12),(y(c)+1.1+y(c)+5.4)/2),.08,4.3,.42,M.a+PI/2)
  }
 }
 // Cubierta metálica liviana de lado a lado, con franjas abiertas para la ventilación y la claraboya al centro.
 const arco=n===2?10:n?6:4,R=W+.6,alto=s=>y(s)+5.4
 const curva=j=>{const t=-1+2*j/arco;return [t*R,2.2*(1-t*t)]}
 for(let j=0;j<arco;j++){
  const [l0,h0]=curva(j),[l1,h1]=curva(j+1),claro=n&&abs(l0+l1)<R*.25,abierto=n&&(j===1||j===arco-2)
  if(abierto)continue
  cara(b,claro?vidrioClaro:cubierta,[P(M,s0,l0,alto(s0)+h0),P(M,s0,l1,alto(s0)+h1),P(M,s1,l1,alto(s1)+h1),P(M,s1,l0,alto(s1)+h0)])
  cara(b,techoArriba,[P(M,s1,l0,alto(s1)+h0+.18),P(M,s1,l1,alto(s1)+h1+.18),P(M,s0,l1,alto(s0)+h1+.18),P(M,s0,l0,alto(s0)+h0+.18)])
 }
 for(let s=ceil((s0+e.medio)/9)*9-e.medio;s<=s1;s+=9){
  for(const m of [-1,1])bloque(b,'solid',blanco,...P(M,s,m*(W-.2),(y(s)+alto(s))/2),.3,alto(s)-y(s),.3,M.a)
  if(n)for(let j=0;j<arco;j++){const [l0,h0]=curva(j),[l1,h1]=curva(j+1);barra(b,blanco,P(M,s,l0,alto(s)+h0-.12),P(M,s,l1,alto(s)+h1-.12),.08)}
 }
 // Letreros con el nombre, colgados sobre cada andén, mirando a las vías.
 const nombre='METRO  '+rotulo(e.nombre)
 if(n)for(const c of [-48,0,48])if(c>=s0&&c<s1)for(const m of [-1,1])signo(b,M,nombre,c,m*(BORDE+.9),y(c)+3.2,M.a+(m>0?0:PI),n)
 yield
}
// Pasarela liviana y aireada del edificio a la nave, a nivel del andén: piso, antepecho de vidrio, postes y cubierta.
function pasarela(b,e,q,n){
 const M=e.M,{s0,s1,l0,l1}=q,y=q.y0
 caja(b,M,piso,s0,s1,l0,l1,y-.4,y)
 caja(b,M,techoArriba,s0-.2,s1+.2,l0,l1,y+3,y+3.2)
 for(const s of [s0,s1]){
  caja(b,M,acero,s-.04,s+.04,l0,l1,y+1.02,y+1.1)
  if(n)cara(b,vidrioClaro,[P(M,s,l0,y+.05),P(M,s,l1,y+.05),P(M,s,l1,y+1.02),P(M,s,l0,y+1.02)])
  for(let l=min(l0,l1);l<=max(l0,l1);l+=3)caja(b,M,blanco,s-.07,s+.07,l-.07,l+.07,y,y+3)
 }
}
// Escalera eléctrica: peldaños, balaustradas de vidrio, pasamanos negros y peines en las puntas.
function electrica(b,M,s0,s1,l0,l1,y0,y1,n){
 const a=min(l0,l1)+.1,d=max(l0,l1)-.1
 losaS(b,M,'#8f9496',s0,s1,a,d,y0,y1,.6)
 if(n===2){const k=max(2,ceil(abs(y1-y0)/.2));for(let i=1;i<k;i++){const s=s0+(s1-s0)*i/k,yy=y0+(y1-y0)*i/k+.005;cara(b,'#5d6265',[P(M,s-.03,a,yy),P(M,s+.03,a,yy),P(M,s+.03,d,yy),P(M,s-.03,d,yy)])}}
 for(const l of [a,d]){
  if(n)cara(b,vidrioClaro,[P(M,s0,l,y0+.1),P(M,s1,l,y1+.1),P(M,s1,l,y1+.95),P(M,s0,l,y0+.95)])
  barra(b,'#1b1d1e',P(M,s0,l,y0+1),P(M,s1,l,y1+1),.045)
  caja(b,M,'#c9ccce',s0-.04,s0+.04,l-.08,l+.08,y0,y0+1)
  caja(b,M,'#c9ccce',s1-.04,s1+.04,l-.08,l+.08,y1,y1+1)
 }
 for(const [s,yy] of [[s0,y0],[s1,y1]])caja(b,M,acero,s-.6,s+.6,a,d,yy,yy+.02)
}
// Ascensor: hueco de vidrio con perfiles de acero y caja de máquinas arriba; en cada piso, por la cara de acceso (s-r), un frente
// de acero con marco, puertas de dos hojas, botonera, indicador de piso encima y la señal azul de accesibilidad. La cabina
// (paredes de acero, pasamanos y luz) queda en el primer piso y se ve a través del vidrio.
function ascensor(b,M,q,pisos,n){
 const r=.95,y0=pisos[0],y1=pisos.at(-1)+2.6,perfil='#3c4447',acero='#b9bfc2',frente='#5a6164',S=q.s-r,Pp=(s,l,y)=>P(M,s,l,y)
 // Plano del frente (un poco afuera del hueco): rectángulo de l0 a l1 y de h0 a h1, a 'd' metros delante de la cara.
 const plano=(c,l0,l1,h0,h1,d=0)=>cara(b,c,[Pp(S-d,l0,h0),Pp(S-d,l1,h0),Pp(S-d,l1,h1),Pp(S-d,l0,h1)])
 for(const ds of [-r,r])for(const dl of [-r,r])caja(b,M,perfil,q.s+ds-.06,q.s+ds+.06,q.l+dl-.06,q.l+dl+.06,y0,y1+.55)
 caja(b,M,frente,q.s-r-.04,q.s+r+.04,q.l-r-.04,q.l+r+.04,y1+.1,y1+.55)
 if(!n){plano(frente,q.l-r,q.l+r,y0,y1,.04);return}
 // Travesaños en cada piso y vidrio en los tres lados que no son de acceso.
 for(const yy of pisos.map(v=>v+2.45)){
  caja(b,M,perfil,q.s-r,q.s+r,q.l-r-.05,q.l-r+.05,yy,yy+.1);caja(b,M,perfil,q.s-r,q.s+r,q.l+r-.05,q.l+r+.05,yy,yy+.1)
  caja(b,M,perfil,q.s+r-.05,q.s+r+.05,q.l-r,q.l+r,yy,yy+.1)
 }
 for(const l of [q.l-r,q.l+r])cara(b,vidrioClaro,[Pp(q.s-r,l,y0),Pp(q.s+r,l,y0),Pp(q.s+r,l,y1),Pp(q.s-r,l,y1)])
 cara(b,vidrioClaro,[Pp(q.s+r,q.l-r,y0),Pp(q.s+r,q.l+r,y0),Pp(q.s+r,q.l+r,y1),Pp(q.s+r,q.l-r,y1)])
 // Frente de cada piso: paneles macizos, marco de acero, dos hojas con la junta al medio; de cerca, botonera, indicador y señal.
 for(const yy of pisos){
  const arriba=min(y1,yy+2.6)
  plano(frente,q.l-r,q.l-.62,yy,arriba,.04);plano(frente,q.l+.62,q.l+r,yy,arriba,.04);plano(frente,q.l-.62,q.l+.62,yy+2.25,arriba,.04)
  plano(acero,q.l-.62,q.l-.52,yy,yy+2.25,.06);plano(acero,q.l+.52,q.l+.62,yy,yy+2.25,.06);plano(acero,q.l-.52,q.l+.52,yy+2.15,yy+2.25,.06)
  plano('#d3d7d9',q.l-.52,q.l+.52,yy+.02,yy+2.15,.03)
  if(n===2){
   plano('#7d8386',q.l-.012,q.l+.012,yy+.02,yy+2.15,.035)
   plano('#2b2f31',q.l+.7,q.l+.82,yy+.95,yy+1.3,.06);for(const h of [1.2,1.06])plano('#e8f4ff',q.l+.73,q.l+.79,yy+h-.03,yy+h+.03,.065)
   plano('#15181a',q.l-.28,q.l+.28,yy+2.3,yy+2.48,.06);plano('#ff9d2e',q.l-.08,q.l+.08,yy+2.33,yy+2.45,.065)
   plano('#1f5fb0',q.l+.66,q.l+.86,yy+1.55,yy+1.75,.06);plano('#ffffff',q.l+.72,q.l+.8,yy+1.59,yy+1.71,.065)
  }
 }
 // Cabina en el primer piso: piso, techo con luz y, de cerca, paredes de acero y pasamanos.
 cara(b,'#8d9295',[Pp(q.s-.82,q.l-.85,y0+.06),Pp(q.s+.85,q.l-.85,y0+.06),Pp(q.s+.85,q.l+.85,y0+.06),Pp(q.s-.82,q.l+.85,y0+.06)])
 cara(b,'#f4f6f2',[Pp(q.s-.82,q.l+.85,y0+2.3),Pp(q.s+.85,q.l+.85,y0+2.3),Pp(q.s+.85,q.l-.85,y0+2.3),Pp(q.s-.82,q.l-.85,y0+2.3)])
 if(n===2){
  for(const l of [q.l-.84,q.l+.84])cara(b,acero,[Pp(q.s-.82,l,y0+.06),Pp(q.s+.84,l,y0+.06),Pp(q.s+.84,l,y0+.9),Pp(q.s-.82,l,y0+.9)])
  cara(b,acero,[Pp(q.s+.84,q.l-.84,y0+.06),Pp(q.s+.84,q.l+.84,y0+.06),Pp(q.s+.84,q.l+.84,y0+.9),Pp(q.s+.84,q.l-.84,y0+.9)])
  for(const l of [q.l-.8,q.l+.8])barra(b,'#d9dcdd',Pp(q.s-.6,l,y0+.94),Pp(q.s+.7,l,y0+.94),.02)
 }
}

// ---------- Edificios de acceso ----------
// Fachadas según los renders oficiales de cada estación (metroFachadas.js): franjas por altura de planta baja comercial, vidrio,
// paneles, marcos y lamas de madera o barro; en la cara de la calle, el mural de paisaje y el logo del metro.
const MATERIAL={louver:1,panel:2,vidrio:3,marco:4,planta_baja:5}
// Logo: aro rojo con la M de dos montañas sobre blanco (las mismas cotas que el marcador de las casetas).
const M_FUERA=[[57,463],[268,170],[388,322],[460,230],[637,463]],M_DENTRO=[[135,578],[312,316],[412,458],[490,343],[610,515]]
export function* dibujarAccesos(b,i,n){
 const mi0=interior()
 const e=asegurar(i),M=e.M,F=fachadasMetro[i]
 for(const a of e.accesos){
  const {s0,s1,l0,l1}=a,arriba=a.mezz?a.yV:a.yA,top=arriba+ALTO_PISO
  // Losas de cada piso con su cielo raso, con los huecos de las escaleras.
  for(const [,yy] of a.niveles){
   // Hueco de cada tramo que llega a este piso: escalera fija y eléctrica al lado (franjaTramo).
   const huecos=a.tramos.filter(t=>abs(max(t.y0,t.y1)-yy)<.05).map(t=>[min(t.s0,t.s1),max(t.s0,t.s1),...franjaTramo(t)])
   const ls=[...new Set([l0,l1,...huecos.flatMap(([,,p,q])=>[p,q]).map(v=>max(l0,min(l1,v)))])].sort((x,z)=>x-z)
   for(let k=0;k+1<ls.length;k++){
    const c=(ls[k]+ls[k+1])/2
    const [u0,v0]=yy===a.y1||yy===a.sotano?[a.b0,a.b1]:[s0,s1]
    for(const [u,v] of libres(u0,v0,huecos.filter(([,,p,q])=>c>p&&c<q).map(([u,v])=>[u,v])))caja(b,M,yy===a.y1?'#b4ada0':piso,u,v,ls[k],ls[k+1],yy-.3,yy,interior())
   }
   yield
  }
  // Cubierta, con hueco donde la atraviesa una escalera (en el mezzanine, las que suben a los andenes).
  {const huecos=a.tramos.filter(t=>min(t.y0,t.y1)<top&&max(t.y0,t.y1)>top).map(t=>{const [p,q]=franjaTramo(t);return [min(t.s0,t.s1),max(t.s0,t.s1),p-.1,q+.1]})
   const ls=[...new Set([l0-.3,l1+.3,...huecos.flatMap(([,,p,q])=>[p,q]).map(v=>max(l0-.3,min(l1+.3,v)))])].sort((x,z)=>x-z)
   for(let k=0;k+1<ls.length;k++){const c=(ls[k]+ls[k+1])/2
    for(const [u,v] of libres(s0-.3,s1+.3,huecos.filter(([,,p,q])=>c>p&&c<q).map(([u,v])=>[u,v])))caja(b,M,techoArriba,u,v,ls[k],ls[k+1],top,top+.45)}}
  // Cielo raso del último piso y paneles de luz bajo cada losa: filas a lo largo, cada 4 m, fuera de los huecos de las escaleras.
  if(n){
   const mi=interior(),bajo=[...a.niveles.slice(1).map(([,y])=>y-.31),top-.01]
   cara(b,'#ece9e2',[P(M,s0,l0,top-.01),P(M,s0,l1,top-.01),P(M,s1,l1,top-.01),P(M,s1,l0,top-.01)],mi)
   const tapa=a.tramos.map(t=>{const [p,q]=franjaTramo(t);return [min(t.s0,t.s1)-.5,max(t.s0,t.s1)+.5,p-.3,q+.3]})
   const filas=l1-l0>9?[l0+(l1-l0)*.28,l0+(l1-l0)*.72]:[(l0+l1)/2]
   for(const y of bajo)for(const lc of filas)for(let sc=s0+2;sc<s1-1.4;sc+=4){
    if(tapa.some(([u,w,p,q])=>sc+.7>u&&sc-.7<w&&lc+.2>p&&lc-.2<q))continue
    cara(b,'#fffdf4',[P(M,sc-.7,lc-.18,y-.005),P(M,sc-.7,lc+.18,y-.005),P(M,sc+.7,lc+.18,y-.005),P(M,sc+.7,lc-.18,y-.005)],mi)
   }
  }
  const pisos=[a.y1,...a.niveles.slice(1).map(([,y])=>y),top],H=top-a.y1,franjas=F.franjas.map(([f0,f1,m])=>[a.y1+f0*H,a.y1+f1*H,m])
  const [horizontal,paso,anchoLama]=F.lamas,color=m=>F.paleta[MATERIAL[m]]
  // Si la planta baja es más corta que el edificio (mezzanine sobre la calle), sus muros van aparte de los de los pisos altos.
  const partido=a.b0>s0+.01||a.b1<s1-.01
  for(const baja of partido?[true,false]:[null])
  for(const [eje,v,lim0,lim1,adentro] of baja?[['s',a.b0,l0,l1,1],['s',a.b1,l0,l1,-1],['l',l0,a.b0,a.b1,1],['l',l1,a.b0,a.b1,-1]]:[['s',s0,l0,l1,1],['s',s1,l0,l1,-1],['l',l0,s0,s1,1],['l',l1,s0,s1,-1]]){
   const pt=(t,h)=>eje==='s'?P(M,v,t,h):P(M,t,v,h),pi=(t,h)=>eje==='s'?P(M,v+adentro*.12,t,h):P(M,t,v+adentro*.12,h)
   const po=(t,h,d)=>eje==='s'?P(M,v-adentro*d,t,h):P(M,t,v-adentro*d,h)
   // Zócalo hasta el terreno: en pendiente el piso del edificio queda arriba del suelo en alguna punta.
   if(baja!==false){const [x0,,z0]=pt(lim0,0),[x1,,z1]=pt(lim1,0),suelo=min(altura0(x0,z0),altura0(x1,z1))-.3;if(suelo<a.y1-.05)cara(b,hormigon,[pt(lim0,suelo),pt(lim1,suelo),pt(lim1,a.y1),pt(lim0,a.y1)])}
   const calle=eje==='l'&&abs(v-(a.m>0?l0:l1))<.01||a.mezz
   for(let k=0;k+1<pisos.length;k++){
    if(baja===true&&k>0||baja===false&&k===0)continue
    const y0=pisos[k],y1=pisos[k+1]
    let huecos=[]
    for(const p of a.puertas)if(k===0&&p.eje===eje&&abs(v-(eje==='s'?p.s:p.l))<.01){const c=eje==='s'?p.l:p.s;huecos.push([c-1.8,c+1.8,y0+2.6])}
    if(!a.mezz&&abs(y0-a.yA)<.01&&eje==='l'&&abs(v-(a.m>0?l0:l1))<.01)huecos.push([a.sb-1.8,a.sb+1.8,y0+3])
    if(abs(y0-a.yV)<.01&&eje==='l')for(const q of a.salidas)if(abs(v-q.lf)<.01)huecos.push([q.s-1.6,q.s+1.6,y0+2.7])
    if(!a.mezz&&abs(y0-a.yV)<.01&&eje==='l'&&abs(v-(a.m>0?l0:l1))<.01)for(const c of a.cruces)huecos.push([c.s-c.ancho/2+.2,c.s+c.ancho/2-.2,y0+2.7])
    huecos.sort((x,z)=>x[0]-z[0])
    let t=lim0
    // Un tramo de muro entre u y w en este piso: las franjas de la estación que caen en él, con sus lamas y columnas.
    const panel=(u,w)=>{if(w-u<.05)return
     for(const [f0,f1,m] of franjas){
      const ya=max(y0,f0),yb=min(y1,f1);if(yb-ya<.02)continue
      cara(b,!n&&m==='louver'?F.paleta[0]:color(m),[pt(u,ya),pt(w,ya),pt(w,yb),pt(u,yb)])
      if(!n)continue
      if(m==='louver'){
       const pasoN=n===2?paso:paso*2
       if(horizontal)for(let y=ya+pasoN*.5;y<yb;y+=pasoN)cara(b,F.paleta[0],[po(u,y,.07),po(w,y,.07),po(w,min(yb,y+anchoLama),.07),po(u,min(yb,y+anchoLama),.07)])
       else for(let c=ceil((u-lim0)/pasoN)*pasoN+lim0;c+anchoLama<w;c+=pasoN)cara(b,F.paleta[0],[po(c,ya,.07),po(c+anchoLama,ya,.07),po(c+anchoLama,yb,.07),po(c,yb,.07)])
      }
      // Planta baja: vitrinas con columnas grises cada 6 m.
      if(m==='planta_baja')for(let c=ceil((u-lim0)/6)*6+lim0;c+.5<w;c+=6)cara(b,'#8f9296',[po(c,ya,.1),po(c+.5,ya,.1),po(c+.5,yb,.1),po(c,yb,.1)])
      // Canto de la losa voladiza entre franjas de marco.
      if(m==='marco')cara(b,color(m),[po(u,yb,.35),po(w,yb,.35),pt(w,yb),pt(u,yb)])
     }
     // Por dentro, muro claro con la franja de ventanas.
     if(n){const mi=interior();cara(b,'#dcd8cf',[pi(u,y0),pi(w,y0),pi(w,y0+1.1),pi(u,y0+1.1)],mi);cara(b,'#dcd8cf',[pi(u,y1-1),pi(w,y1-1),pi(w,y1-.3),pi(u,y1-.3)],mi)
      cara(b,'#dcd8cf',[pi(u,y0+1.1),pi(w,y0+1.1),pi(w,y1-1),pi(u,y1-1)],mi)}
    }
    for(const [u,w,h] of huecos){panel(t,u);cara(b,hormigon,[pt(u,h),pt(w,h),pt(w,y1),pt(u,y1)]);t=w}
    panel(t,lim1)
   }
   // En la cara de la calle, el mural de paisaje (verde y azul, como los de los renders) y el logo del metro.
   if(calle&&n&&baja!==true){
    const Lf=lim1-lim0,ubicar=(lado,w)=>lado==='izquierda'?lim0+Lf*.05:lado==='derecha'?lim1-Lf*.05-w:lim0+(Lf-w)/2
    // Huecos de esta cara (pasarela al andén, pasarelas del segundo piso, salidas y puertas), en [t0, t1, y0, y1]: el mural y el
    // logo no los tapan. Se corren al tramo libre más grande a su altura y, si no caben, no van.
    const bocas=[]
    if(!a.mezz&&eje==='l'&&abs(v-(a.m>0?l0:l1))<.01){bocas.push([a.sb-1.8,a.sb+1.8,a.yA,a.yA+3]);for(const c of a.cruces)bocas.push([c.s-c.ancho/2,c.s+c.ancho/2,a.yV,a.yV+2.7])}
    if(eje==='l')for(const q of a.salidas)if(abs(v-q.lf)<.01)bocas.push([q.s-1.6,q.s+1.6,a.yV,a.yV+2.7])
    for(const p of a.puertas)if(p.eje===eje&&abs(v-(eje==='s'?p.s:p.l))<.01){const c=eje==='s'?p.l:p.s;bocas.push([c-1.8,c+1.8,a.y1,a.y1+2.6])}
    const acomodar=(u,w,y0,y1)=>{
     const tapa=bocas.filter(([,,h0,h1])=>h0<y1+.4&&h1>y0-.4).map(([t0,t1])=>[t0-.6,t1+.6]).sort((x,z)=>x[0]-z[0])
     if(!tapa.some(([t0,t1])=>t0<u+w&&t1>u))return [u,w]
     let mejor=null,t=lim0+.4
     for(const [t0,t1] of [...tapa,[lim1-.4,lim1-.4]]){if(t0-t>(mejor?mejor[1]-mejor[0]:0))mejor=[t,t0];t=max(t,t1)}
     if(!mejor||mejor[1]-mejor[0]<3)return null
     const ancho=min(w,mejor[1]-mejor[0]);return [mejor[0]+(mejor[1]-mejor[0]-ancho)/2,ancho]
    }
    const lugarMural=F.mural?(()=>{const w0=F.mural[1]*Lf,h=F.mural[2]*H,yt=top-.08*H,yb=max(franjas[0][1]+.3,yt-h);const r=acomodar(ubicar(F.mural[0],w0)-.25,w0+.5,yb-.25,yt+.25);return r&&{u:r[0]+.25,w:r[1]-.5,yt,yb}})():null
    if(lugarMural){
     const {u,w,yt,yb}=lugarMural,q=(x,y)=>po(u+x*w,yb+y*(yt-yb),.12)
     cara(b,'#f1efe8',[po(u-.25,yb-.25,.11),po(u+w+.25,yb-.25,.11),po(u+w+.25,yt+.25,.11),po(u-.25,yt+.25,.11)])
     cara(b,'#8fc6e2',[q(0,.45),q(1,.45),q(1,1),q(0,1)])
     cara(b,'#2f7f4a',[q(0,0),q(1,0),q(1,.5),q(.62,.78),q(.35,.55),q(0,.7)])
     cara(b,'#6cb35a',[q(0,0),q(1,0),q(1,.32),q(.45,.4),q(0,.22)])
     if(n===2)for(let k=0;k<6;k++){const x=.1+k*.14;cara(b,k%2?'#e8e2d4':'#c9c3b5',[q(x,.32),q(x+.08,.32),q(x+.08,.4+.07*((k*7)%3)),q(x,.4+.07*((k*7)%3))])}
    }
    const R=max(1,min(2.2,H*.07)),cy=min(top-R-.4,a.y1+F.logo[1]*H),lugarLogo=acomodar(ubicar(F.logo[0],2*R),2*R,cy-R,cy+R)
    const cu=lugarLogo?lugarLogo[0]+R:0,L=(x,y,d)=>po(cu+x*R,cy+y*R,d)
    if(lugarLogo)for(let k=0;k<20;k++){const a0=k*PI/10,a1=(k+1)*PI/10,[c0,s0,c1,s1]=[cos(a0),sin(a0),cos(a1),sin(a1)]
     cara(b,'#ffffff',[L(0,0,.13),L(c0*.87,s0*.87,.13),L(c1*.87,s1*.87,.13)])
     cara(b,'#e41b0b',[L(c0*.86,s0*.86,.14),L(c0,s0,.14),L(c1,s1,.14),L(c1*.86,s1*.86,.14)])}
    const Q=([x,y])=>[(x-347.5)/347.5,-(y-347.5)/347.5]
    if(lugarLogo)for(let k=0;k+1<M_FUERA.length;k++){const [p0,p1,p2,p3]=[Q(M_FUERA[k]),Q(M_FUERA[k+1]),Q(M_DENTRO[k+1]),Q(M_DENTRO[k])];cara(b,'#e41b0b',[L(...p0,.15),L(...p1,.15),L(...p2,.15),L(...p3,.15)])}
   }
  }
  // Anexos del lote: volúmenes cerrados con las mismas franjas de fachada, zócalo hasta el terreno y cubierta.
  for(const [u0,u1,w0,w1] of a.anexos){
   for(const [eje,v,lim0,lim1] of [['s',u0,w1,w0],['s',u1,w0,w1],['l',w0,u0,u1],['l',w1,u1,u0]]){
    const pt=(t,h)=>eje==='s'?P(M,v,t,h):P(M,t,v,h)
    {const [x0,,z0]=pt(lim0,0),[x1,,z1]=pt(lim1,0),suelo=min(altura0(x0,z0),altura0(x1,z1))-.3;if(suelo<a.y1-.05)cara(b,hormigon,[pt(lim0,suelo),pt(lim1,suelo),pt(lim1,a.y1),pt(lim0,a.y1)])}
    for(const [f0,f1,m] of franjas)cara(b,m==='louver'?F.paleta[0]:color(m),[pt(lim0,f0),pt(lim1,f0),pt(lim1,f1),pt(lim0,f1)])
    if(n)for(const [,f1,m] of franjas)if(m==='marco'){const d=eje==='s'?(v===u0?-1:1):(v===w0?-1:1),po=(t,h)=>eje==='s'?P(M,v+d*.35,t,h):P(M,t,v+d*.35,h);cara(b,color(m),[po(lim0,f1),po(lim1,f1),pt(lim1,f1),pt(lim0,f1)])}
   }
   caja(b,M,techoArriba,u0-.3,u1+.3,w0-.3,w1+.3,top,top+.45)
  }
  yield
  // Calle: letrero de la entrada, taquilla y punto de información.
  for(const p of a.puertas)p.eje==='l'?signo(b,M,'METRO  '+rotulo(e.nombre),p.s,p.l+p.o*.4,a.y1+3.3,M.a+(p.o>0?0:PI),n):signo(b,M,'METRO  '+rotulo(e.nombre),p.s+p.o*.4,p.l,a.y1+3.3,M.a+(p.o>0?-PI/2:PI/2),n)
  // Rampas de la acera a las puertas: losa de concreto con sus costados hasta el terreno.
  // Puentes de la calle al segundo piso: tablero con cubierta sobre la calzada, columnas en la punta y escalera hasta la acera
  // (a lo largo de l: se dibuja en el marco girado 90°, que conserva el sentido de las caras).
  for(const q of a.salidas){
   const Mt={xz:(u,w)=>M.xz(-w,u)}
   pasarela(b,e,{s0:q.s-1.6,s1:q.s+1.6,l0:min(q.lf,q.lh),l1:max(q.lf,q.lh),y0:a.yV},n)
   escalera(b,Mt,q.lh,q.le,-(q.s+1.3),-(q.s-1.3),a.yV,q.g,n)
   for(const d of [-1.3,1.3])caja(b,M,hormigon,q.s+d-.25,q.s+d+.25,q.lh-.25,q.lh+.25,q.g-1,a.yV-.4)
   yield
  }
  for(const q of e.losas)if(q.entrada&&q.acceso===a&&!q.puenteCalle){
   const Y=(s,l)=>cotaLosa(q,s,l),T=(s,l,d=0)=>P(M,s,l,Y(s,l)+d)
   cara(b,'#b9b5ab',[T(q.s0,q.l0),T(q.s1,q.l0),T(q.s1,q.l1),T(q.s0,q.l1)])
   if(q.eje==='l')for(const s of [q.s0,q.s1])cara(b,hormigon,[T(s,q.l0,-.8),T(s,q.l1,-.8),T(s,q.l1),T(s,q.l0)])
   else for(const l of [q.l0,q.l1])cara(b,hormigon,[T(q.s0,l,-.8),T(q.s1,l,-.8),T(q.s1,l),T(q.s0,l)])
   if(q.eje==='l'){const lf=Y(q.s0,q.l0)<Y(q.s0,q.l1)?q.l0:q.l1;cara(b,hormigon,[T(q.s0,lf,-.8),T(q.s1,lf,-.8),T(q.s1,lf),T(q.s0,lf)])}
   else{const sf=Y(q.s0,q.l0)<Y(q.s1,q.l0)?q.s0:q.s1;cara(b,hormigon,[T(sf,q.l0,-.8),T(sf,q.l1,-.8),T(sf,q.l1),T(sf,q.l0)])}
  }
  if(n){
   const [ts,tl]=a.mezz?[s0+6,l1-2]:[(s0+s1)/2+6,a.m>0?l0+2.5:l1-2.5]
   caja(b,M,madera,ts-1.6,ts+1.6,tl-.5,tl+.5,a.y1,a.y1+1.1)
   // Vestíbulo o mezzanine: torniquetes en fila, taquilla y máquinas de recarga.
   const yv=a.yV,fs=a.mezz?s0+12:(s0+s1)/2+5,lc=a.mezz?(l0+l1)/2+3:(a.m>0?l0+4:l1-4),ancho=4
   // Torniquetes en el borde del área paga (ficha oficial); sin ficha, una fila junto a la taquilla.
   const filas=a.torniquetes.length?a.torniquetes:[{s:fs,l0:lc-ancho/2,l1:lc+ancho/2,y:yv}]
   for(const t of filas){
    const k=max(2,floor((t.l1-t.l0)/.9))
    for(let j=0;j<=k;j++){const l=t.l0+j*(t.l1-t.l0)/k;caja(b,M,acero,t.s-.45,t.s+.45,l-.1,l+.1,t.y,t.y+1.05)}
    caja(b,M,'#cfd4d6',t.s-.06,t.s+.06,t.l0,t.l1,t.y+1.05,t.y+1.1)
   }
   // Salas de la ficha: técnicas (gris, puerta metálica), baños (letrero azul) y locales (vitrina y aviso).
   const COLOR={tecnica:'#c9cbc8',banos:'#e8ecef',comercial:'#e9e3d6'}
   marcarLocales(e)
   for(const q of a.salas){
    const frente=q.lado>0?q.l0:q.l1,o=q.lado>0?-1:1
    if(q.tipo==='comercial'){local(b,M,q,frente,o,n);continue}
    caja(b,M,COLOR[q.tipo],q.s0,q.s1,q.l0,q.l1,q.y,q.y+2.6)
    const F=(s0,s1,y0,y1,c)=>caja(b,M,c,s0,s1,frente+o*.01,frente+o*.04,q.y+y0,q.y+y1)
    if(q.tipo==='banos'){const c=(q.s0+q.s1)/2;F(c-.5,c+.5,0,2.1,'#7d8a94');if(n===2)F(c-.6,c+.6,2.2,2.5,'#1f63b5')}
    else{const c=(q.s0+q.s1)/2;F(c-.55,c+.55,0,2.1,'#5c6166');if(n===2)F(c-.3,c+.3,2.15,2.35,'#e0a526')}
   }
   // Mobiliario del salón: bancas de acero y madera, pantallas con la línea (azul, puntos blancos) y canecas.
   if(n)for(const q of a.muebles??[]){
    const {s:c,l,y}=q
    if(q.tipo==='banca'){if(n<2)continue;caja(b,M,madera,c-.9,c+.9,l-.22,l+.22,y+.42,y+.47,mi0);for(const t of [c-.8,c+.8])caja(b,M,acero,t-.03,t+.03,l-.2,l+.2,y,y+.42,'solid',true);caja(b,M,madera,c-.9,c+.9,l+.18,l+.22,y+.47,y+.85,mi0)}
    else if(q.tipo==='pantalla'){caja(b,M,grisOscuro,c-.06,c+.06,l-.55,l+.55,y,y+2.1,mi0);if(n===2)for(const k of [1,-1]){const x=c+k*.065;cara(b,'#1f4fa3',k>0?[P(M,x,l-.48,y+1.1),P(M,x,l+.48,y+1.1),P(M,x,l+.48,y+2),P(M,x,l-.48,y+2)]:[P(M,x,l+.48,y+1.1),P(M,x,l-.48,y+1.1),P(M,x,l-.48,y+2),P(M,x,l+.48,y+2)]);cara(b,blanco,k>0?[P(M,x+k*.002,l-.4,y+1.5),P(M,x+k*.002,l+.4,y+1.5),P(M,x+k*.002,l+.4,y+1.53),P(M,x+k*.002,l-.4,y+1.53)]:[P(M,x+k*.002,l+.4,y+1.5),P(M,x+k*.002,l-.4,y+1.5),P(M,x+k*.002,l-.4,y+1.53),P(M,x+k*.002,l+.4,y+1.53)])}}
    else if(n===2){caja(b,M,'#3f6d4e',c-.22,c+.22,l-.22,l+.22,y,y+.9,mi0)}
   }
   // Cicloparqueaderos: soportes en U en fila.
   if(n===2)for(const q of a.bicis)for(let c=q.s0+.6;c<q.s1-.3;c+=.9){const l0=q.l0+.4,l1=q.l1-.4;caja(b,M,acero,c-.03,c+.03,l0,l0+.06,q.y,q.y+.8);caja(b,M,acero,c-.03,c+.03,l1-.06,l1,q.y,q.y+.8);caja(b,M,acero,c-.03,c+.03,l0,l1,q.y+.75,q.y+.8)}
   for(const k of [0,1])caja(b,M,verde,fs+2+k*1.3,fs+2.8+k*1.3,lc+ancho/2+.3,lc+ancho/2+.9,yv,yv+1.7)
   if(n===2){
    signo(b,M,a.mezz?'NIVEL 2  MEZZANINE':'NIVEL 2  VESTIBULO',fs,lc,yv+2.6,M.a+PI/2,n,grisOscuro,.5)
    signo(b,M,'NIVEL 1  CALLE',(s0+s1)/2,(l0+l1)/2,a.y1+2.6,M.a+PI/2,n,grisOscuro,.5)
    if(!a.mezz)signo(b,M,'NIVEL 3  ANDEN',a.sb,(l0+l1)/2,a.yA+2.6,M.a+PI/2,n,grisOscuro,.5)
   }
  }
  // Pasarelas del segundo piso hacia el otro costado (se dibujan con el primer edificio): piso, antepechos con vidrio, cubierta
  // y una franja del color del área (morado metro, rojo TransMilenio).
  if(a===e.accesos[0])for(const c of e.cruces.filter(c=>!c.omitida)){
   const w=c.ancho/2,Q=(s,l,y)=>P(M,s,l,y),ya=c.yA,yb=c.yB,franja=c.tipo==='paga_tm'?'#c8202e':c.tipo==='sin_pago'?'#e0a526':'#7b3f98'
   cara(b,piso,[Q(c.s-w,c.lA,ya),Q(c.s+w,c.lA,ya),Q(c.s+w,c.lB,yb),Q(c.s-w,c.lB,yb)])
   cara(b,hormigon,[Q(c.s-w,c.lA,ya-.5),Q(c.s-w,c.lB,yb-.5),Q(c.s+w,c.lB,yb-.5),Q(c.s+w,c.lA,ya-.5)])
   // Antepechos de los dos costados; donde sale la escalera a TransMilenio (c.bajada) o el rellano del ascensor, con su abertura.
   const yl=l=>ya+(yb-ya)*(l-c.lA)/(c.lB-c.lA||1)
   for(const d of [-w,w]){
    const bocas=[]
    if(c.bajada&&Math.sign(c.bajada.s0-c.s)===Math.sign(d))bocas.push([c.bajada.l-c.bajada.w-.1,c.bajada.l+c.bajada.w+.1])
    if(c.ascTM&&Math.sign(c.ascTM.s-c.s)===Math.sign(d))bocas.push([c.ascTM.l-.95,c.ascTM.l+.95])
    const lo=min(c.lA,c.lB),hi=max(c.lA,c.lB),tramos=[];let t=lo
    for(const [u,v] of bocas.sort((p,q)=>p[0]-q[0])){if(u>t)tramos.push([t,u]);t=max(t,v)}
    if(t<hi)tramos.push([t,hi])
    for(const [u,v] of tramos){
     const [p,q]=c.lA<c.lB?[u,v]:[v,u]
     cara(b,hormigon,[Q(c.s+d,p,yl(p)-.5),Q(c.s+d,q,yl(q)-.5),Q(c.s+d,q,yl(q)+1),Q(c.s+d,p,yl(p)+1)])
     cara(b,franja,[Q(c.s+d,p,yl(p)+1),Q(c.s+d,q,yl(q)+1),Q(c.s+d,q,yl(q)+1.15),Q(c.s+d,p,yl(p)+1.15)])
     if(n)cara(b,vidrioClaro,[Q(c.s+d,p,yl(p)+1.15),Q(c.s+d,q,yl(q)+1.15),Q(c.s+d,q,yl(q)+2.6),Q(c.s+d,p,yl(p)+2.6)])
    }
   }
   // Bajada a la estación de TransMilenio del separador: escalera con barandas de vidrio y franja roja, y ascensor.
   if(c.bajada){
    const q=c.bajada,[r0,r1,ry]=q.rellano
    for(const [u,v,ya,yb] of q.tramos)escalera(b,M,u,v,q.l-q.w,q.l+q.w,ya,yb,n)
    caja(b,M,granito,r0,r1,q.l-q.w,q.l+q.w,ry-.3,ry)
    // Barandas: franja roja y vidrio a los dos lados de los tramos y del descanso.
    for(const [u,v,ya,yb] of [q.tramos[0],[r0,r1,ry,ry],q.tramos[1]])for(const l of [q.l-q.w-.04,q.l+q.w+.04]){
     cara(b,'#c8202e',[Q(u,l,ya+1),Q(v,l,yb+1),Q(v,l,yb+1.1),Q(u,l,ya+1.1)])
     if(n)cara(b,vidrioClaro,[Q(u,l,ya),Q(v,l,yb),Q(v,l,yb+1),Q(u,l,ya+1)])
    }
   }
   if(c.ascTM)ascensor(b,M,c.ascTM,[c.ascTM.paradas[1].y,c.ascTM.paradas[0].y],n)
   const h=min(2.75,c.libre-.1)
   cara(b,techoArriba,[Q(c.s-w-.3,c.lA,ya+h),Q(c.s-w-.3,c.lB,yb+h),Q(c.s+w+.3,c.lB,yb+h),Q(c.s+w+.3,c.lA,ya+h)])
   if(c.lC!=null){
    const s0=min(c.s,c.sB)-w,s1=max(c.s,c.sB)+w,L0=c.lB,L1=c.lC,y=yb
    cara(b,piso,[Q(s0,L0,y),Q(s1,L0,y),Q(s1,L1,y),Q(s0,L1,y)])
    cara(b,hormigon,[Q(s0,L0,y-.5),Q(s0,L1,y-.5),Q(s1,L1,y-.5),Q(s1,L0,y-.5)])
    cara(b,hormigon,[Q(s0,L1,y-.5),Q(s1,L1,y-.5),Q(s1,L1,y+1),Q(s0,L1,y+1)])
    cara(b,franja,[Q(s0,L1,y+1),Q(s1,L1,y+1),Q(s1,L1,y+1.15),Q(s0,L1,y+1.15)])
    if(n)cara(b,vidrioClaro,[Q(s0,L1,y+1.15),Q(s1,L1,y+1.15),Q(s1,L1,y+2.6),Q(s0,L1,y+2.6)])
    cara(b,techoArriba,[Q(s0,L0,y+h),Q(s0,L1,y+h),Q(s1,L1,y+h),Q(s1,L0,y+h)])
   }
  }
  // Escaleras fijas y eléctricas entre los pisos.
  for(const q of a.descansos??[])caja(b,M,granito,q.s0,q.s1,q.l0,q.l1,q.y0-.3,q.y0)
  for(const t of a.tramos){const w=t.w??.8;escalera(b,M,t.s0,t.s1,t.l-w,t.l+w,t.y0,t.y1,n);electrica(b,M,t.s0,t.s1,t.l+t.lado*(w+.05),t.l+t.lado*(w+.05+MECANICA),t.y0,t.y1,n)}
  // Sótano: losa, cielo raso bajo la losa de la calle, muros y luces.
  if(a.sotano!=null){
   const yS=a.sotano,t=.15
   caja(b,M,piso,s0,s1,l0,l1,yS-.3,yS)
   for(const [u,v,p,q] of [[s0,s1,l0,l0+t],[s0,s1,l1-t,l1],[s0,s0+t,l0,l1],[s1-t,s1,l0,l1]])caja(b,M,'#c9c6bd',u,v,p,q,yS,a.y1-.3)
   if(n)for(let c=s0+3;c<s1-2;c+=6)caja(b,M,'#ffffff',c,c+1.6,(l0+l1)/2-.3,(l0+l1)/2+.3,a.y1-.36,a.y1-.32)
   if(n===2)signo(b,M,'SOTANO  CICLOPARQUEADEROS',(s0+s1)/2,(l0+l1)/2,yS+2.6,M.a+PI/2,n,grisOscuro,.5)
   // Cicloparqueadero: filas dobles de soportes en U (uno cada 0,9 m), con franja amarilla en el piso y bicis en parte de los
   // puestos. Soportes y bicis son planos de dos caras (no cajas): son miles y van bajo tierra.
   const doble=(c,u,l0,l1,h0,h1)=>{const q=[P(M,u,l0,yS+h0),P(M,u,l1,yS+h0),P(M,u,l1,yS+h1),P(M,u,l0,yS+h1)];cara(b,c,q);cara(b,c,q.slice().reverse())}
   for(const f of a.filasBici){
    caja(b,M,borde,f.s0,f.s1,f.l-1.85,f.l-1.75,yS,yS+.01);caja(b,M,borde,f.s0,f.s1,f.l+1.75,f.l+1.85,yS,yS+.01)
    if(n<2)continue
    for(let c=f.s0+.45,k=0;c<f.s1;c+=.9,k++){
     // Soporte en U invertida: dos patas y el travesaño, planos a lo largo de la fila.
     doble(acero,c,f.l-.45,f.l-.39,0,.85);doble(acero,c,f.l+.39,f.l+.45,0,.85);doble(acero,c,f.l-.39,f.l+.39,.79,.85)
     // Bicis estacionadas en parte de los puestos, de perfil junto al soporte: dos ruedas y el cuadro.
     for(const m of [-1,1]){if((k*7+(m>0?3:0)+((a.s0*13)|0))%3)continue
      const col=['#c0392b','#2c6fb5','#2f2f2f','#e0a526','#3e8e41'][(k+(m>0?2:0))%5],l0=f.l+m*.15,l1=f.l+m*1.75,ls=min(l0,l1),le=max(l0,l1),u=c+.1
      const rueda=lc=>{const q=[];for(let i=0;i<8;i++){const t=i*PI/4+PI/8;q.push(P(M,u,lc+.31*Math.cos(t),yS+.33+.31*Math.sin(t)))}
        // Octágono en tres cuadriláteros (las caras llevan coordenadas de textura para cuatro esquinas).
        for(const [i,j,k,l] of [[0,1,2,3],[0,3,4,7],[4,5,6,7]]){const c4=[q[i],q[j],q[k],q[l]];cara(b,'#1d1f21',c4);cara(b,'#1d1f21',c4.slice().reverse())}}
      rueda(ls+.31);rueda(le-.31)
      doble(col,u,ls+.31,le-.31,.42,.5);doble(col,u,ls+.5,ls+.56,.5,.88);doble('#1d1f21',u,ls+.38,ls+.72,.88,.93)
     }
    }
   }
  }
  // Boca de la escalera al sótano en la planta baja: letrero colgado.
  if(n&&a.sotano!=null)for(const t of a.tramos)if(min(t.y0,t.y1)<a.y1-1){const arriba=t.y1>t.y0?t.s1:t.s0,d=Math.sign(arriba-(t.y1>t.y0?t.s0:t.s1))
   signo(b,M,'SOTANO  CICLOPARQUEADEROS',arriba+d*1.2,t.l+t.lado*.6,a.y1+2.5,M.a+(d>0?-PI/2:PI/2),n,'#1f5fa8',.42)}
  ascensor(b,M,a.asc,[...(a.sotano!=null?[a.sotano]:[]),...a.niveles.map(([,y])=>y)],n)
  if(!a.mezz)pasarela(b,e,e.puentes.find(q=>q.acceso===a),n)
  yield
 }
}
