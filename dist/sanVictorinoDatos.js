// San Victorino: la plaza Antonio Nariño, los edificios que la rodean y el comercio de ropa hasta la Calle 9.
// Metros del juego. Posiciones sobre la aérea de Esri y los lotes de Catastro.

import {genteMilenio} from './tercerMilenioGente.js'

// ---------- Plaza ----------
// Tres pisos: ladrillo de la Carrera 13, el gran paño del centro y las losas grises del oriente. Comparten los bordes.
export const plaza={
 norte:[[1203,8679],[1239,8682.9],[1292,8688],[1317,8690.4]],
 sur:[[1200,8731],[1222.5,8733],[1277.5,8737.4],[1316,8741.4]]
}
// Calle 12 peatonal, entre la plaza y las fachadas.
export const calle12=[[1200,8731],[1316,8741.4],[1319,8755.9],[1200,8744.2]]
export const mastiles=[[1246,8683],[1284,8732]]
// Muro bajo donde se sienta la gente, entre la plaza y la Calle 12: [x,z,x,z].
export const muretes=[[1224,8733.6,1243,8735.1],[1246.5,8735.4,1273,8737.5],[1279.5,8738.1,1299,8740.1]]
// Bancas de listones de las losas del oriente y canecas: x, z y rumbo.
export const bancas=[[1296.5,8700.5,.1],[1309.5,8701.8,.1],[1296,8717.5,.1],[1309,8718.8,.1],[1293.2,8730.6,.1],[1306.6,8732,.1]]
export const canecas=[[1305,8708],[1231,8729.6],[1288,8735.6],[1312.5,8727]]
// Árboles que se ven en la aérea sobre las losas y en la fila de la Calle 12; los que sobran del censo salen.
export const zonaArboles=([x,z])=>x>1199&&x<1319&&z>8690&&z<8743
export const arboles=[
 [1302.5,8696.5,6,1],[1313.5,8698,7,3],[1285.2,8709.4,6,5],[1294,8711.5,5,4],[1303.5,8712.5,7,1],[1289,8726,6,2],[1302,8727,7,1],
 [1230,8736.6,7,4],[1238.4,8737.6,7,0],[1247,8738.6,6,1],[1255.4,8739.4,7,3],[1264.4,8740.3,7,5],[1273.2,8741.2,8,2],[1282.4,8742.2,7,2],[1292.6,8743.3,8,0]
]

// ---------- Edificios de la plaza ----------
// predio: [pisos, estilo]. La huella y las medianeras son las del mapa.
export const fachadas={
 '5_35':{
  2220140067:[4,'sv_granate'],2220140068:[5,'sv_vitrinas'],2220140069:[5,'sv_central'],2220140070:[8,'sv_torre'],
  2220140071:[3,'sv_amarillo'],2220140072:[3,'sv_ladrillo'],2220140134:[8,'sv_blanco'],2220140152:[5,'sv_azul'],
  2220140038:[4,'sv_republicano'],2220140037:[3,'sv_cedi']
 },
 '5_34':{2220135942:[5,'sv_gris'],2220135941:[5,'sv_gris']},
 '4_34':{2219869716:[6,'sv_gris']}
}
// Calles que ven estas fachadas: x, z, x, z.
export const calles=[[1200,8738,1320,8748],[1224.6,8754,1221.9,8777.4],[1221.9,8777.4,1209.7,8809.8],[1316,8690,1318,8755],[1318.9,8761.1,1313,8812],[1189,8680,1184,8737],[1184,8737,1174.6,8754.9],[1130,8729,1184,8735]]

export const estilosVictorino={
 sv_granate:{mat:'concretoFoto',muro:'#8c3f38',mod:2.3,hb:4.3,hp:2.95,vano:'cinta',av:1.5,base:'#3a2b2a',cornisa:.2},
 sv_vitrinas:{mat:'concretoFoto',muro:'#6f604a',mod:2.5,hb:4.4,hp:2.9,vano:'reticula',pilar:'#5a4d3b',antepecho:'#38342f',nervio:.16,vuelo:.45,av:1.95,base:'#2b2a2d',barrotes:1,partes:3},
 sv_central:{mat:'concretoFoto',muro:'#bfaa84',mod:1.9,hb:4.5,hp:2.95,vano:'cinta',av:1.5,vuelo:.2,base:'#6b5d48'},
 sv_torre:{mat:'concretoFoto',muro:'#b79c67',mod:1.9,hb:4.4,hp:2.85,vano:'cinta',av:1.4,vuelo:.12,base:'#5b4c36'},
 sv_amarillo:{mat:'ladrilloFoto',muro:'#c09a5c',mod:3.2,hb:4.7,hp:2.8,vano:'hueco',av:1.3,anv:1.7,hv:1.25,base:'#d6d0c3'},
 sv_ladrillo:{mat:'ladrilloFoto',muro:'#ad6845',mod:4.7,hb:4.7,hp:2.8,vano:'hueco',av:1.3,anv:2.6,hv:1.2,base:'#dbd7ce'},
 sv_blanco:{mat:'concretoFoto',muro:'#e4e3df',mod:3,hb:4.8,hp:3,vano:'reticula',pilar:'#e8e7e3',antepecho:'#b2343a',nervio:.3,vuelo:.12,av:2.1,base:'#2f343a',partes:3},
 sv_azul:{mat:'concretoFoto',muro:'#b7a071',mod:2.5,hb:4.7,hp:3,vano:'reticula',pilar:'#ad9565',antepecho:'#a38b5b',nervio:.35,vuelo:.25,av:2.05,base:'#5a5040',partes:2},
 sv_republicano:{mat:'concretoFoto',muro:'#dd7c3a',mod:2.9,hb:4.6,hp:3.5,vano:'pares',av:2.2,base:'#d97334',cornisa:.45},
 sv_cedi:{mat:'concretoFoto',muro:'#54585f',mod:5.6,hb:5,hp:3.3,vano:'cinta',av:2.1,base:'#8f9294'},
 sv_gris:{mat:'concretoFoto',muro:'#94907f',mod:2.6,hb:4.7,hp:2.95,vano:'cinta',av:1.6,base:'#424640'}
}

// ---------- Gente de la plaza ----------
// Azar fijo por lugar: los mismos en el mismo sitio.
export const suerte=(a,b=0)=>{const v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-Math.floor(v)}
// Sentados en el murete y en las bancas, corrillos de pie y quienes cruzan. Las rutas pasan por donde no hay puestos ni árboles.
export function genteVictorinoTM(){
 const l=[],{atan2,hypot,cos,sin,PI}=Math
 for(const [i,[x,z,X,Z]] of muretes.entries()){
  const L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L
  for(let s=.7,k=0;s<L-.5;s+=.95,k++)if(suerte(k,i+1)<.62)l.push({x:x+u*s,z:z+v*s-.02,a:atan2(v,-u),y:.0,clase:'sentado',desde:suerte(i,k)*.8})
 }
 for(const [i,[x,z,g]] of bancas.entries())for(const k of [-.5,.5])if(suerte(i,k)<.75)l.push({x:x+k*cos(g),z:z+k*sin(g),a:-g,y:.02,clase:'sentado',desde:suerte(k,i)*.7})
 for(const [i,[x,z,n]] of [[1252,8688,3],[1230,8696,4],[1273,8729,3],[1246,8715,3],[1297,8693.5,3],[1310,8710,4],[1266,8687,3],[1219,8737.5,4],[1258,8744,3],[1285,8747.5,3],[1306,8748.6,4],[1236,8743.6,3],[1262,8694,3],[1243,8691.5,3],[1222,8712,4],[1284,8694.5,3],[1268,8715.5,2],[1255,8723.5,3],[1288.5,8719.5,3],[1213,8697,3],[1239,8709.5,3],[1280,8685.5,2],[1210,8740.4,3],[1294,8751,3],[1272,8747.4,3]].entries())
  for(let k=0;k<n;k++){const g=k*2*PI/n+i,r=.45+.06*n;l.push({x:x+r*cos(g),z:z+r*sin(g),a:atan2(-cos(g),-sin(g)),y:0,clase:'pie',desde:.05+.05*(i%8)+.02*k})}
 const cruzan=[
  [[1202,8740],[1318,8751.6]],[[1318,8753.4],[1202,8742.4]],[[1204,8736],[1222,8739.6],[1316,8749.4]],[[1226,8744.6],[1316,8752.6]],
  [[1206,8684],[1234,8727]],[[1271,8686],[1251,8730]],[[1299.4,8691.5],[1299.4,8735.5]],[[1293,8691],[1272,8733]],[[1206,8716],[1264,8716.6],[1275,8733]],
  [[1277,8745.4],[1275.4,8735]],[[1208,8721.5],[1243,8724.5]],[[1316,8705.6],[1290,8705]],[[1220,8692],[1262,8727]]]
 for(let i=0;i<84;i++){
  const r=cruzan[i%cruzan.length],d=(suerte(i,3)-.5)*1.5
  l.push({clase:'camina',desde:.02+i/90,ruta:(i%2?r:[...r].reverse()).map(([x,z])=>[x+d*.5,z+d]),vel:.95+.45*suerte(i,9),parte:suerte(i,5)})
 }
 // Comercio: quien atiende cada puesto, compradores delante y paseantes por los andenes y el pasaje.
 for(const [i,[x,z,g,,piso]] of puestosAnden().entries()){
  const c=cos(g),s=sin(g),p=(a,d)=>({x:x+c*a-s*d,z:z+s*a+c*d,y:piso-.19}),mira=(a,d)=>atan2(c*a-s*d,s*a+c*d)
  l.push({...p(1.45,.1),a:mira(-1,.2),clase:'pie',desde:.05})
  if(suerte(i,8)<.55)l.push({...p(-.2,.95),a:mira(.1,-1),clase:'pie',desde:.15+.6*suerte(i,2)})
 }
 for(const [h,{r,n,y}] of paseos.entries())for(let i=0;i<n;i++){
  const d=(suerte(i,h+20)-.5)*.9,a=r[0],b=r.at(-1),L=hypot(b[0]-a[0],b[1]-a[1]),o=[-(b[1]-a[1])/L*d,(b[0]-a[0])/L*d]
  l.push({clase:'camina',y,desde:.02+i/n*.9,ruta:(i%2?r:[...r].reverse()).map(([x,z])=>[x+o[0],z+o[1]]),vel:.9+.45*suerte(i,h),parte:suerte(i,h+5)})
 }
 return l
}
// Por dónde se pasea: junto a las vitrinas, detrás de los puestos. y corrige el alto del andén sobre el piso de la plaza.
const paseos=[
 {r:[[1111,8969.4],[1146,8973.2],[1178,8976.4]],n:12,y:-.15},
 {r:[[1176,9086.4],[1274,9094.4]],n:18,y:-.12},{r:[[1281.2,9053],[1283.6,9012]],n:8,y:-.15},{r:[[1103.2,8979],[1102.7,9083]],n:16,y:-.15},
 {r:[[1376,9001],[1366.8,9091]],n:14,y:-.15},{r:[[1313,8867],[1384,8876]],n:12,y:.1},{r:[[1313.4,8868],[1303.4,8956]],n:12,y:.1}
]
// Se llena a media mañana y se vacía al cerrar los almacenes, a las seis.
const HORAS=[[0,.04],[4,.18],[7,.4],[10,.85],[12,1],[16,.95],[18,.6],[19.5,.25],[22,.08],[24,.04]]
export function aforoVictorino(h){
 for(let i=1;i<HORAS.length;i++){const [a,x]=HORAS[i-1],[b,y]=HORAS[i];if(h<=b)return x+(y-x)*(h-a)/(b-a)}
 return .04
}
export const planoVictorino={gente:()=>[...genteVictorinoTM(),...genteMilenio()],aforo:aforoVictorino,centro:[1190,9070],radio:520,piso:.19,tope:110}

// ---------- Comercio: GranSan, Lo Nuestro y Visto ----------
// Frentes de izquierda a derecha mirando desde la calle. Las alturas van sobre el terreno de cada esquina: la cuadra sube
// cinco metros de la Carrera 11 a la Décima y las cubiertas suben con ella.
export const gransan={id:2220144139,o:[1291.5,9067.6],NO:[1300.2,8990],NE:[1372.4,8996.2],SE:[1362.2,9096.6],SO:[1289.8,9088],franja:4.3,tope:11.4,retiro:2.7}
// Carpas del Madrugón: a-b es la culata del frente, c queda detrás de b y d detrás de a.
export const carpas=[
 {id:4200000001,a:[1092.8,8972.6],b:[1068.5,8970],c:[1060,9026],d:[1084.5,9028.5],alero:4.3,flecha:4.4,frente:'cinema',logo:true},
 {id:4200000002,a:[1146,8977.4],b:[1112.5,8973.8],c:[1111.5,9038.5],d:[1143.4,9041.5],alero:4.6,flecha:5.6},
 {id:4200000003,a:[1160,8979],b:[1146.6,8977.5],c:[1146,9005.5],d:[1159.4,9006.8],alero:4.4,flecha:3},
 {id:4200000004,a:[1180.4,8981],b:[1160.4,8979],c:[1159.8,9006.8],d:[1179,9008.4],alero:4.4,flecha:3.6},
 {id:4200000005,a:[1143.8,9050.6],b:[1183.6,9054.2],c:[1186.6,9009.4],d:[1146,9006],alero:4.6,flecha:5.4},
 {id:4200000006,a:[1276.3,9032],b:[1278,9007.6],c:[1188.4,8999.2],d:[1186.6,9024],alero:5,flecha:4.6},
 {id:4200000007,a:[1274.6,9056.4],b:[1276.3,9032],c:[1186.6,9024],d:[1184.8,9048.8],alero:5,flecha:4.6,entrada:true},
 {id:4200000008,a:[1154,9081.6],b:[1172.4,9083.1],c:[1174.4,9054],d:[1156.6,9052.4],alero:4.1,flecha:3.6,logo:true}
]
// Locales de un piso con cubierta plana: anillo que empieza en la esquina izquierda del frente; caras con vitrina.
export const locales=[
 {id:4200000011,r:[[1278.2,8989.6],[1181,8980.9],[1179.6,8999],[1277.6,9007.3]],alto:4.6,caras:[0,3],tono:'#c9c6bd'},
 {id:4200000012,r:[[1173,9083.2],[1276.6,9091.6],[1277,9086.2],[1173.4,9077.6]],alto:4,caras:[0],tono:'#3a3b3e',toldo:true},
 {id:4200000013,r:[[1262.4,9085],[1277,9086.2],[1274.9,9056.8],[1261.4,9055.6]],alto:5.2,caras:[1],tono:'#dcd9d0'}
]
export const visto={id:2219877888,NO:[1017.2,8965.7],NE:[1046,8968.7],SE:[1030.8,9075.3],SO:[1002,9072],podio:12.6,torre:37.5,retiro:1.6}
// Predios del mapa que se cambian por lo de arriba: la bodega, la tira y las casas que ya no existen.
export const demolidos={'4_36':[2219877889],'5_36':[2220144131,2220144132,2220144133,2220144134,2220144135]}
// Pisos pintados del andén: amarillo, azul y rojo. Cuadriláteros de izquierda a derecha y ancho hacia la calle.
export const pintados=[{a:[1174,9083.6],b:[1276,9092],ancho:4.6,tonos:['#c9a23a','#4f7fb0','#c9a23a','#4f7fb0','#c9a23a','#8f5a4a']},{a:[1278,9050],b:[1280.6,9012],ancho:2.6,tonos:['#c9a23a','#4a76a8']},{a:[1277,9030.5],b:[1277.9,9019],ancho:4,tonos:['#b23d3a']}]
// Pisos: esquinas de izquierda a derecha por el norte, luego el sur, y en cuántos cuadros se parten.
export const ladrillos=[[[1094,8974],[1111.6,8976],[1111.6,9090],[1093,9088],4,26],[[1111.6,9080],[1276.4,9090.5],[1276.4,9097.5],[1111.6,9090],36,2]]
export const materasRojas=[[1183,9090.4],[1201,9092],[1219,9093.6],[1240,9095.4],[1262,9097.2],[1165,9089],[1147,9088]]
// Puestos fijos con sombrilla o carpa sobre los andenes: eje de la calle, lado, separación del eje, desde, hasta y cada cuánto.
// Sólo donde el andén pasa de tres metros: el puesto va contra el sardinel y queda paso junto a las vitrinas.
export const hileras=[
 {a:[1312,8859.3],b:[1390,8869.4],lados:[4.5],cada:7},                   // Calle 11 hacia la Décima
 {a:[1307,8863],b:[1296.4,8959.5],lados:[-4.5],cada:7.5},                // Carrera 11, de la 11 a la 10
 {a:[1317.6,8773],b:[1309.6,8841],lados:[4.4],cada:8},                   // Carrera 11, al sur de la plaza
 {a:[1221.9,8777.4],b:[1216.9,8794.4],lados:[-4.5,4.5],cada:7},          // Carrera 12, junto al republicano
 {a:[1216.9,8794.4],b:[1209.7,8809.8],lados:[-4.5,4.5],cada:7},
 {a:[1106.4,8929],b:[1119.6,8902.6],lados:[4.4],cada:7},                 // Carrera 12A
 {a:[1099.6,8858],b:[1086,8884],lados:[-4.5,4.5],cada:7},                // Carrera 13, de la 11 a la 10
 {a:[1173.6,8757.4],b:[1154.6,8782.2],lados:[4.5],cada:7},
 {a:[1108,8959],b:[1150,8963.6],lados:[5.6],cada:7.5,piso:.04},                   // Calle 10, frente al Madrugón
 {a:[1174,8966.2],b:[1244,8972.9],lados:[4.4],cada:8,piso:.04},
 {a:[1103.4,8982],b:[1102.4,9078],lados:[-3.6,3.6],cada:7,piso:.04},              // Pasaje entre las carpas, antes Carrera 12A
 // Mercado de pulgas afuera del parque: tendidos en el piso, con algún puesto de sombrilla.
 {a:[1192,9106.6],b:[1282,9112.4],lados:[0],cada:4.6,piso:.07,tendido:true},
 {a:[1360.5,9132],b:[1343.4,9432],lados:[0],cada:7,piso:.07,tendido:true}
]
// Puestos de sombrilla y carpa de cada hilera: [x,z,rumbo,tipo,piso,tendido].
export function puestosAnden(){
 const l=[]
 for(const [h,{a,b,lados,cada,piso=.29,tendido=false}] of hileras.entries()){
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L]
  for(const o of lados)for(let s=4,i=0;s<L-3;s+=cada,i++){const e=s+(suerte(i,h*3+o)-.5)*2.4;l.push([a[0]+u[0]*e-u[1]*o,a[1]+u[1]*e+u[0]*o,Math.atan2(u[1],u[0])+(o<0?Math.PI:0),Math.floor(suerte(i+7,h+o)*6),piso,tendido&&i%5!==2])}
 }
 return l
}
