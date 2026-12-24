// Calle 80, de Héroes al río Bogotá: puentes peatonales y huellas en metros del juego. Se edita a mano.
// Trazas: © colaboradores de OpenStreetMap (ODbL), corridas a la ortofoto 2017 de Catastro.
const {hypot}=Math
// Eje de un vano: C es el centro de la cubierta; s crece hacia el norte y t hacia su derecha.
const vano=(a,b)=>{
 const l=hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],C=[(a[0]+b[0])/2,(a[1]+b[1])/2]
 return {l,u,C,en:(s,t=0)=>[C[0]+u[0]*s-u[1]*t,C[1]+u[1]*s+u[0]*t]}
}
const red=p=>p.map(v=>Math.round(v*100)/100)
// Extremos de las dos cubiertas, leídos en la ortofoto.
export const ejeGuadua=vano([-9829.5,-1197.2],[-9806.3,-1249.8]),ejeGemelo=vano([-9826.5,-1255.4],[-9798.3,-1303.3])
// Tablero curvo: 1,4 m más alto en el centro que sobre los estribos (proporción de la foto de 2014).
export const APOYO=22.5,BORDE=.77
const fraccion=s=>Math.abs(s)>=APOYO?BORDE:1-(1-BORDE)*(s/APOYO)**2
const cortes=fin=>[-fin,-APOYO,-19,-15,-11,-7,-3.5,0,3.5,7,11,15,19,APOYO,fin]
export const finGuadua=29.5,finGemelo=28.5
const tablero=(e,fin,f=fraccion)=>cortes(fin).map(s=>[...red(e.en(s)),Math.round(f(s)*1e4)/1e4])
// La calzada norte va 1,3 m más alta que la sur: el de guadua se queda más bajo que el gemelo y el enlace sube entre los dos.
const PLANO=[.64,.84,.67],baja80=s=>{const b=s<0?PLANO[0]:PLANO[2];return Math.abs(s)>=APOYO?b:PLANO[1]-(PLANO[1]-b)*(s/APOYO)**2}
export const tableroGuadua=tablero(ejeGuadua,finGuadua,baja80),tableroGemelo=tablero(ejeGemelo,finGemelo)
const [sur,norte]=[tableroGuadua[0],tableroGuadua.at(-1)],[oeste,este]=[tableroGemelo[0],tableroGemelo.at(-1)]
// Rampas por longitud, de `f` a cero.
const baja=(pts,f)=>{const d=[0];for(let i=1;i<pts.length;i++)d.push(d[i-1]+hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return pts.map((p,i)=>[p[0],p[1],Math.round(f*(1-d[i]/d.at(-1))*1e4)/1e4])}
const parte=(a,b,n)=>Array.from({length:n-1},(_,i)=>red([a[0]+(b[0]-a[0])*(i+1)/n,a[1]+(b[1]-a[1])*(i+1)/n]))
const pieSur=[-9852.8,-1146.4]
export const rampaSur=baja([sur,...parte(sur,pieSur,7),pieSur],PLANO[0])
const vuelta=[[-9794.6,-1308],[-9758,-1326.3],[-9756.3,-1322.9],[-9790.3,-1305.8]]
export const rampaNorte=baja([este,vuelta[0],...parte(vuelta[0],vuelta[1],5),vuelta[1],vuelta[2],...parte(vuelta[2],vuelta[3],5),vuelta[3]],BORDE)
const nudo=[...red(ejeGuadua.en(finGuadua+1.7)),PLANO[2]],remate=[...red(ejeGuadua.en(finGuadua+6)),PLANO[2]]
export const enlace=[nudo,[-9815,-1251.1,.71],[-9824,-1250.4,.76],[-9827.2,-1251.6,BORDE],[-9827.6,-1253.6,BORDE],oeste]
export const munon=[norte,nudo,remate]
// Calzadas que pasan debajo: el centro de cada tablero va unos 7 m sobre la suya, y no queda menos de 4,9 m libres sobre los carriles. Ninguna fuente da la altura; sale de la proporción de las fotos.
const debajo=[[-9822,-1213,7],[-9826,-1267.5,7]]
export const pasarelas80=[
 ['Puente de Guadua',false,debajo,[['footway',3.1,tableroGuadua,[]]]],
 ['Puente de Guadua · gemelo',false,debajo,[['footway',3.1,tableroGemelo,[]]]],
 ['Puente de Guadua · rampas',false,debajo.map(r=>[...r,1]),[
  ['footway',3.2,rampaSur,[]],['footway',3.2,munon,[2]],['footway',3.2,enlace,[1,2]],['footway',3,rampaNorte,[]]
 ]]
]
// Las otras tres que faltaban sobre la 80, con la traza de OSM (500300842, 224456674 y 41785372). Los apoyos caen en separadores.
const tramo=(a,b,cortes)=>[a,...cortes.map(t=>red([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])),b],arriba=l=>l.map(p=>[p[0],p[1],1])
const P1=[-7506.86,-156.47],P2=[-7507.87,-194.99],P3=[-7507.55,-227.18],P4=[-7507.56,-232]
const portal=arriba([...tramo(P1,P2,[.12,.64,.9]),...tramo(P2,P3,[.76]).slice(1),P4])
const M1=[-7799.45,-255.01],M2=[-7777.17,-312.14],madrigal=arriba(tramo(M1,M2,[.05,.295,.48,.89]))
const B1=[-8407.94,-550.07],B2=[-8402.72,-577.61],B3=[-8398.5,-599.79],B4=[-8386.74,-661.81],bolivia=arriba([...tramo(B1,B2,[.2]),...tramo(B2,B3,[.5]).slice(1),...tramo(B3,B4,[.27]).slice(1)])
const sube=pts=>baja(pts,1),gradas=(a,b)=>['steps',2.4,sube([a,...parte(a,b,2),b]),[]]
pasarelas80.push(
 ['Calle 80 · pasarela del Portal',false,[[-7507.4,-178,5.72,1],[-7507.7,-207,5.72,1]],[
  ['footway',3,portal,[1,2,3,5]],
  ['footway',2.6,sube([P1,[-7480.97,-131.25],[-7478.07,-133.5],[-7493.14,-150.44]]),[]],
  ['footway',2.6,sube([P4,[-7520.89,-232.04],[-7520.93,-236.05],[-7481.65,-236.63]]),[]],
  ['steps',2.4,sube([P4,[-7501.16,-232.02],[-7481.84,-232.56]]),[]]]],
 ['Calle 80 · pasarela de Villas de Madrigal',false,[[-7797,-261.5,5.72,1],[-7788,-284.5,5.72,1],[-7781.5,-301,5.72,1]],[
  ['footway',2.4,madrigal,[1,2,3,4]],
  gradas(M1,[-7798.65,-243.77]),gradas(M2,[-7764.66,-307.4])]],
 ['Calle 80 · pasarela de Bolivia',false,[[-8404,-571,5.72,1],[-8401.8,-582.5,5.72,1],[-8397,-607,5.72,1]],[
  ['footway',2.8,bolivia,[1,3,5]],
  ['footway',2.6,sube([B1,[-8382.34,-537.61],[-8380.75,-540.81],[-8402.99,-551.62]]),[]],
  ['footway',2.6,sube([B4,[-8391.59,-663.49],[-8404.31,-630.47]]),[]]]]
)
// Andén que une el pie de la rampa norte con la ciclorruta de la Transversal 130.
export const andenes80=[[[-9790.3,-1305.8],[-9793.2,-1303.2],3],[[-9793.2,-1303.2],[-9793.6,-1296.6],3]]
// Senderos de OSM que repetían el puente a ras del suelo: sobra el que pasa por alguno de estos puntos de la traza.
export const sobraSendero=[[-9831.42,-1192.23],[-9828.03,-1246.81],[-9796,-1300.85]]
// Cotas del piso de una pieza, iguales a las de perfilPasarela.js: mandan los extremos y los quiebres; lo demás se reparte.
// Va aquí para que la cuadra no cargue los datos de todas las pasarelas; prueba_calle80.mjs compara las dos cuentas.
export function cotasPieza(q,altura){
 const alto=Math.max(...debajo.map(([x,z,h])=>altura(x,z)+h)),ancla=p=>{const y=altura(p[0],p[1])+.32;return y+Math.max(0,alto-y)*p[2]}
 const r=[],fija=q.map((p,i)=>!i||i===q.length-1||p[2]===0||p[2]===1||(p[2]-q[i-1][2])*(q[i+1][2]-p[2])<=0)
 let a=0
 for(let i=0;i<q.length;i++){
  if(!fija[i])continue
  r[i]=ancla(q[i])
  for(let j=a+1;j<i;j++)r[j]=Math.max(altura(q[j][0],q[j][1])+.32,r[a]+(r[i]-r[a])*(q[j][2]-q[a][2])/(q[i][2]-q[a][2]))
  a=i
 }
 return r
}
// Zona del ciclopuente: pisos.js deja subir aquí a quien va en bicicleta. En las demás pasarelas se camina.
export const enCiclopuente=(x,z)=>x> -9864&&x< -9746&&z> -1334&&z< -1136
// Los dos lotes de la carrera 119, que quedaban en losa clara: recebo con carros y buses parqueados. Contorno leído en la aérea de Esri.
export const suelos80=[
 // Plazoletas de ladrillo: la de la 68, junto a Ingruma; la de San Francisco, entre la avenida y la vía de servicio; y la del Portal 80.
 ['ladrillo',[[-3244,509.1],[-3145.1,554.6],[-3143.8,554],[-3144,551.2],[-3128,521.1],[-3128.1,504.9],[-3208.5,468.1],[-3208.9,466.6],[-3198.2,433.9],[-3200.3,429.6],[-3208.1,428.7]]],
 ['ladrillo',[[-4913,89],[-4819,91],[-4815,89],[-4811,82],[-4915,80]]],
 ['ladrillo',[[-7441.1,-219.2],[-7450.6,-221.9],[-7456.8,-213.7],[-7459.1,-208.2],[-7414.9,-195.1],[-7413.6,-195.5],[-7413.5,-196.8],[-7427.8,-223.6],[-7434.6,-220.3]]],
 ['ladrillo',[[-7421.3,-227.3],[-7426.2,-228.7],[-7426.5,-227.3],[-7408.7,-193.6],[-7406.1,-192.9],[-7400,-205.1],[-7404,-228.9],[-7415.5,-237]]],
 ['ladrillo',[[-7501,-225.8],[-7500.4,-223.9],[-7476.2,-218.1],[-7463.4,-209.9],[-7462.1,-210.4],[-7459.7,-214.4],[-7467,-229.5],[-7481.8,-231.2],[-7496.6,-230.7]]],
 ['ladrillo',[[-7463,-244.7],[-7462.9,-233.8],[-7452.8,-229.6],[-7452.9,-238.1],[-7449.6,-243.3],[-7445.5,-246.1],[-7442.4,-244.7],[-7439.8,-246],[-7439.6,-247.4],[-7447,-251],[-7453.1,-251]]],
 ['recebo',[[-9838,-1150],[-9819,-1194],[-9779,-1181.5],[-9737,-1164.5],[-9690,-1146],[-9681,-1141],[-9680,-1082],[-9716,-1083],[-9777,-1114]]],
 ['recebo',[[-9722,-1290],[-9679,-1411],[-9628,-1391],[-9567,-1338],[-9585,-1252],[-9592,-1212],[-9600,-1199],[-9625,-1211],[-9648,-1252],[-9673,-1273],[-9704,-1281]]]
]
// Tapias de bloque pintado hacia la calle: [puntos, alto, colores por tramo de 4 m]. Los huecos son los portones.
const pintada=['#b9c0a8','#a9b79c','#c9a7a4','#b7b1a4'],gris=['#a9a59b']
export const tapias=[
 [[[-9813.5,-1195.8],[-9789,-1185.2]],2.4,pintada],[[[-9783,-1182.6],[-9768.6,-1176.8]],2.4,pintada],[[[-9738.6,-1164.8],[-9708,-1152.4]],2.4,pintada],
 [[[-9838,-1150],[-9819.4,-1193]],2.2,gris],
 [[[-9720.8,-1293.5],[-9679,-1411]],2.3,gris],[[[-9600,-1199],[-9623,-1210],[-9647.4,-1251.6]],2.3,gris],[[[-9655,-1258.6],[-9673,-1272.9],[-9699,-1280]],2.3,gris]
]
// Filas de cupos: origen, paso, rumbo y cuántos.
const fila=(x,z,u,v,a,n)=>Array.from({length:n},(_,i)=>[x+u*i,z+v*i,a])
export const cupos80=[
 ['sur',[...fila(-9818,-1160,2.9,-1.2,.41,6),...fila(-9770,-1130,2.7,1.2,-.42,9),...fila(-9724,-1108,2.7,1.2,-.42,7)]],
 ['norte',[...fila(-9700,-1300,1.1,-3,1.9,10),...fila(-9668,-1392,3,1.2,.4,8),...fila(-9660,-1300,2.9,1,.35,12),...fila(-9655,-1325,2.9,1,.35,12),...fila(-9606,-1290,.5,3,1.4,12)]]
]
// Zonas verdes a lo largo de la avenida que quedaban en losa clara: [x desde, x hasta, lado (-1 norte, 1 sur), metros desde el eje].
// Sólo cambian el piso de base: calzadas, andenes, ciclorrutas y patios se pintan encima.
export const prados80=[
 [-2610,-2190,-1,62],[-3480,-3235,-1,62],[-5625,-5385,-1,60],[-2490,-2200,1,50],[-3640,-3500,-1,62],[-5385,-5155,-1,64],[-7760,-7490,1,56],[-8000,-7740,-1,64],[-8010,-7880,1,48],[-8290,-8125,-1,64],[-8360,-8265,1,46],
 [-8945,-8435,-1,62],[-8770,-8435,1,62],[-9125,-8945,-1,62],[-9130,-9040,1,62],[-9260,-9130,1,55],[-9600,-9130,-1,62]
]
