// Barrio 20 de Julio. Santuario del Divino Niño, plazoleta, plaza de mercado,
// frentes de la Carrera 5A y andén hacia el Portal 20 de Julio.
// El Portal, sus plataformas y vagones siguen en los módulos de TransMilenio.
// Aquí solo se añaden puestos y mobiliario en el andén sureste de la Carrera 5A.
const {hypot,PI,cos,sin,atan2,min,max,floor,abs}=Math

export const predioSantuario=2220205609,predioMercado=2220451329
const celdaSantuario='5_51',celdaMercado='6_50'

// Marco de la nave: u hacia el occidente, v desde la plazoleta hacia el ábside.
// El origen es la esquina catastral de la Carrera 5A con la plazoleta.
const E=[1317.9,12862.3],AX=[-.291674,.956518],UX=[-.956518,-.291674]
const P=(u,v)=>[E[0]+u*UX[0]+v*AX[0],E[1]+u*UX[1]+v*AX[1]]
// Inversa de P: coordenadas del juego a (u,v).
const U=(x,z)=>[(x-E[0])*UX[0]+(z-E[1])*UX[1],(x-E[0])*AX[0]+(z-E[1])*AX[1]]
const giroNave=atan2(AX[1],AX[0])

// Predios de la Carrera 5A frente al santuario y a la plazoleta. El punto está
// sobre el eje de la calle y elige la fachada que da al andén.
const frentes={
 '5_50':[[2220201620,1354.6,12754.3],[2220201654,1339,12806.3],[2220201655,1340.8,12800.5],
  [2220201656,1343,12793.1],[2220201657,1346.1,12782.5],[2220201658,1350.2,12768.9]],
 '5_51':[[2220205593,1285.5,12985.5],[2220205611,1288,12977],[2220205617,1333.5,12824.6],
  [2220205618,1330.9,12833.3],[2220205619,1336.5,12814.8],[2220205623,1311.4,12898.6],
  [2220205624,1315.3,12885.7],[2220205625,1318.6,12874.4],[2220205626,1320,12869.9],
  [2220205627,1322.5,12861.6],[2220205647,1298.1,12943.2],[2220205648,1301.1,12933.3],
  [2220205649,1302.9,12927],[2220205650,1304.2,12922.7],[2220205651,1306.2,12916],
  [2220205673,1285.3,12986.3],[2220205674,1288,12977.1],[2220205675,1290.5,12968.9],
  [2220205676,1293.1,12959.9]],
}
const fichas=new Map(Object.entries(frentes).map(([c,l])=>[c,new Map(l.map(([id,x,z])=>[id,[x,z]]))]))
fichas.get(celdaSantuario).set(predioSantuario,'santuario')
fichas.set(celdaMercado,new Map([[predioMercado,'mercado']]))
// Antiguo convento al sur del santuario, con alas de teja alrededor de dos patios.
export const predioConvento=2220205610
fichas.get(celdaSantuario).set(predioConvento,'convento')
// Plaza Ferial frente al andén sureste de la Carrera 5A, camino del Portal.
// El SuperCADE ocupa el predio 2220209720 y el primer diente del lote catastral
// 2220209724, que también contiene el Portal. El resto de ese lote se vuelve a
// dibujar con el generador común para no alterar las cubiertas del Portal.
export const predioFerial=2220209719,predioSupercade=2220209720,lotePortal=2220209724
fichas.set('5_52',new Map([[predioFerial,'ferial'],[predioSupercade,'supercade'],[lotePortal,'lotePortal']]))
// Frentes intermedios del costado noroeste de la Carrera 5A hacia el Portal.
// s es la abscisa sobre el eje de la calle frente al predio. Colores y pisos
// según fotos de calle de marzo de 2025 (30A Sur 65 y 67, rumbos 290 y 300) y de
// agosto de 2025 (frente al SuperCADE y cerca del Portal, rumbo 300). La
// correspondencia de la hilera 2220209704 a 716 con cada fachada es aproximada.
const crujias={bahias:true,ventanas:true}
export const frentesPortal={
 '5_51':{2220205570:{s:306,estilo:{plantas:2,grafiti:true,color:'#b98a78',material:'clay',alero:'#3d6fb3',lateral:'#c9a08e'}}},
 '5_52':{
  // Edificio azul de la esquina con balcones de baranda blanca y locales.
  2220209683:{s:378.8,estilo:{...crujias,color:'#5a95dd',lateral:'#5a95dd',balcones:true,plantas:3,obra:false,calles:[[1226,13096]],cuarta:{retiro:3,alto:2.6,color:'#a65a3e'}}},
  2220209684:{s:387.5,estilo:{...crujias,color:'#5f9ae0',lateral:'#ecd6c8',balcones:true,obra:true}},
  // Casa blanca de dos pisos con friso de rombos y aviso verde.
  2220209685:{s:392.8,estilo:{color:'#ebe8e0',rombos:true,aviso:'#2f8a4e',local:true,obra:false}},
  // Edificio rojo de tres pisos con locales.
  2220209665:{s:406.5,estilo:{...crujias,color:'#b4443a',lateral:'#c98f78',obra:false}},
  2220209704:{s:438.8,estilo:{...crujias,color:'#d8c8a4',obra:false}},
  2220209705:{s:452,estilo:{...crujias,color:'#e6dcc6',obra:false}},
  2220209706:{s:459.5,estilo:{...crujias,color:'#cfc2a8',obra:false}},
  2220209707:{s:466.5,estilo:{...crujias,color:'#e2c3a0'}},
  2220209708:{s:473.5,estilo:{...crujias,color:'#e3a23b',aviso:'#2b2724',obra:false}},
  2220209709:{s:480.5,estilo:{...crujias,color:'#dcd3c0',obra:false}},
  // Bloque gris de obra y edificio de ladrillo de cinco pisos.
  2220209710:{s:487.5,estilo:{...crujias,color:'#a3a19b',material:'cement',obra:true}},
  2220209711:{s:494.5,estilo:{...crujias,color:'#e7e2d6',obra:false}},
  2220209712:{s:501.5,estilo:{...crujias,color:'#c98f78',material:'clay',lateral:'#c98f78',obra:false}},
  2220209713:{s:508.4,estilo:{...crujias,color:'#d9cfb8',obra:false}},
  2220209714:{s:515.4,estilo:{...crujias,color:'#e1d6bf',obra:false}},
  2220209715:{s:522.4,estilo:{...crujias,color:'#c9a9a2'}},
  2220209716:{s:529.4,estilo:{...crujias,color:'#ddd3bd',obra:false}},
 }
}
for(const [c,l] of Object.entries(frentesPortal))for(const [id,f] of Object.entries(l))fichas.get(c).set(+id,f)
// Vértices del diente del SuperCADE dentro del lote del Portal, en (u,v).
const dienteSupercade=[[-15.7,304.4],[-37.6,306.1]],corteSupercade=[-9.5,381.8]
let generico=null
export async function prepararCelda(id){
 if(id==='5_52'&&!generico)generico=(await import('./edificios.js')).edificios
}

// Partes del predio catastral del santuario. El colegio conserva su colisión
// completa. El patio cubierto queda libre entre columnas.
const colegio=[[1280.6,12742.9],[1304,12750.1],[1274.7,12844.4],[1261.77,12840.48],[1264.9,12830],
 [1258.7,12828.1],[1257.3,12832.9],[1250.4,12830.8],[1251.8,12825.8],[1213,12813.6],[1220.5,12787],
 [1231,12790.4],[1229.7,12795.2],[1259.6,12804.9],[1260.9,12800.2],[1268.6,12802.5],[1267.3,12807],
 [1270.5,12807.9],[1285.3,12760.5],[1275.3,12757.3]]
const rectL=(u0,u1,v0,v1)=>[P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1)]
const centroAbside=[15.4,58.5],radioAbside=12.5
const centroCupula=[13,74],radioCupula=6
const arco=(c,r,a0,a1,N)=>Array.from({length:N+1},(_,k)=>{const a=a0+(a1-a0)*k/N;return [c[0]+r*cos(a),c[1]+r*sin(a)]})
const columnasPatio=[]
for(const u of [33.2,43.1,52.8])for(const v of [10.4,21.4,32.4,43.4,54.2])columnasPatio.push([u,v])

// Huellas de colisión por pieza. Las gradas, el patio y los pasos laterales
// quedan transitables.
const huellasSantuario=[
 colegio,
 rectL(.3,30.5,-2.6,58.5),
 rectL(12.4,18.4,-4,-2.6),
 // Columnas del pórtico de la torre.
 rectL(12.8,13.3,-5.15,-4.65),rectL(17.5,18,-5.15,-4.65),
 arco(centroAbside,radioAbside,0,PI,10).map(([u,v])=>P(u,v)),
 arco(centroCupula,radioCupula,0,2*PI,12).slice(0,-1).map(([u,v])=>P(u,v)),
 // Casa parroquial con el pasaje del cuarto vano hacia el patio cubierto.
 rectL(31,39.475,-4,9.5),rectL(41.775,47.5,-4,9.5),
 rectL(.3,.75,58.5,69.5),
 ...columnasPatio.map(([u,v])=>rectL(u-.25,u+.25,v-.25,v+.25)),
]
export function huellasVeinteJulio(predio){
 return predio===predioSantuario?huellasSantuario:undefined
}

// Pasaje de la casa parroquial: cuarto vano de seis, entre u 39,475 y 41,775.
export const pasaje=[39.475,41.775]
// Terraza de ladrillo de la casa parroquial y del colegio, con dos peldaños de
// 15 cm, y gradas del santuario. Las cotas son alturas sobre el terreno.
// Sobre un piso propio el peatón no consulta las colisiones, así que cada
// región se detiene a 27 cm de los muros, menos que el radio del personaje.
// Fuera de ella la colisión normal lo detiene antes de tocar el muro.
const holgura=.27
const enTerraza=(u,v,m)=>v>-7-m&&v<-4-holgura&&u>30.8-m&&u<46-holgura||u>43-m&&u<46-holgura&&v>-103.3-m&&v<-4-holgura
function cotaVeinteJulio(u,v){
 if(enTerraza(u,v,0))return .3
 if(enTerraza(u,v,.35))return .15
 // Gradas del santuario a los lados del pórtico de la torre.
 if(v<-2.6-holgura&&v>-4.01&&(u>.3+holgura&&u<12.4-holgura||u>18.4+holgura&&u<30.5-holgura))return v>-3.07?.45:v>-3.54?.3:.15
 // Pasaje: a la cota de la terraza bajo los arcos y en rampa hasta el patio.
 // Empieza en la terraza, porque bajo el arco no hay muro que respetar.
 if(u>pasaje[0]+holgura&&u<pasaje[1]-holgura&&v>=-4.3&&v<9.5)return v<2?.3:.3*(9.5-v)/7.5
 return 0
}
// Gradas largas entre la plazoleta y la Carrera 5A (fotos de calle de la
// plazoleta, agosto de 2025, rumbo 110; foto de usuario de agosto de 2020):
// cinco peldaños de ladrillo con pasamanos metálicos que salvan el desnivel
// entre el andén de la calle y la plaza. En el juego el relieve es una
// pendiente continua de un 8 % hacia el colegio, así que el andén alto es un
// rellano horizontal con bordillo de 22 cm sobre la calzada, y los peldaños
// bajan hasta la rasante de la plaza. El borde del rellano queda a 0,54 m
// sobre el terreno: por encima de 0,58 m espacio.js deja de aplicar los
// sólidos a ras de suelo. Como la pendiente transversal va del 5,6 % al norte
// al 8,1 % junto al templo, el ancho del rellano sigue la tabla de abajo
// (0,32 m divididos por la pendiente medida en el relieve del juego, cada 7 m).
// Con cinco peldaños las contrahuellas quedan en 12,8 a 13,7 cm, menos que los
// 15 a 17 cm de la foto, y el desnivel total en 0,64 a 0,69 m.
export const gradasLargas={u0:0,huella:.45,N:5,bordillo:.22,v0:-109,v1:-10.5,pretil:1.2,grueso:.3,
 pasamanos:[-15.5,-41.5,-67.5,-93.5]}
const anchoAnden=[[-109,5.74],[-102,5.75],[-95,5.7],[-88,5.43],[-81,5],[-74,4.69],[-67,4.57],[-60,4.54],
 [-53,4.58],[-46,4.59],[-39,4.41],[-32,4.16],[-25,3.99],[-18,3.96],[-11,3.99],[-10.5,3.99]]
// Borde del andén alto (u del primer peldaño) y pie de las gradas en la sección v.
export function bordeAnden(v){
 const t=anchoAnden
 if(v<=t[0][0])return t[0][1]
 for(let k=1;k<t.length;k++)if(v<=t[k][0])return t[k-1][1]+(t[k][1]-t[k-1][1])*(v-t[k-1][0])/(t[k][0]-t[k-1][0])
 return t.at(-1)[1]
}
export const pieGradas=v=>bordeAnden(v)+(gradasLargas.N-1)*gradasLargas.huella
// Cotas absolutas del andén alto y de cada contrahuella en una sección v.
function nivelesGradas(v,alt){
 const {u0,bordillo,N}=gradasLargas,a=bordeAnden(v),fin=pieGradas(v)
 const alto=alt(...P(u0,v))+bordillo,bajo=alt(...P(fin,v))
 return {alto,paso:(alto-bajo)/N,a,fin}
}
// Superficie pisable de las gradas en (u,v), en cota absoluta, o null fuera.
export function superficieGradas(u,v,alt){
 const {u0,huella,v0,v1}=gradasLargas
 if(v<v0||v>v1||u<u0||u>=pieGradas(v))return null
 const {alto,paso,a}=nivelesGradas(v,alt)
 return u<a?alto:alto-(floor((u-a)/huella)+1)*paso
}
// Sobre un piso de pasarelas.js el control a pie no consulta los sólidos de
// espacio.js. Donde hay uno (pasamanos, pretil, puesto, árbol, fachada) no se
// devuelve piso y el control vuelve a la colisión normal.
let bloqueoSuelo=null,pidiendo=null
export function prepararSolidosVeinteJulio(){
 pidiendo??=import('./espacio.js').then(m=>{bloqueoSuelo=m.bloqueo}).catch(()=>{pidiendo=null})
 return pidiendo
}
function sobreSolido(x,z){
 if(!bloqueoSuelo){prepararSolidosVeinteJulio();return false}
 return bloqueoSuelo(x,z,.29,null,false,0)===1
}
export function pisoVeinteJulio(x,z,previo=0,alt){
 if(alt&&sobreSolido(x,z))return 0
 // Explanada y zócalo de la Plaza Ferial: pisables, a la cota del dibujo.
 const e=cotaExplanada(x,z)
 if(e!==null)return Math.abs(e-previo)<.49?e:0
 const [u,v]=U(x,z)
 if(alt){
  const s=superficieGradas(u,v,alt)
  if(s!==null){
   const h=s-alt(x,z)
   return h>0&&Math.abs(h-previo)<.49?h:0
  }
 }
 const h=cotaVeinteJulio(u,v)
 return h&&Math.abs(h-previo)<.49?h:0
}
export {cotaVeinteJulio,U as uvVeinteJulio,P as puntoVeinteJulio}

// Cerca de ladrillo con reja blanca de volutas sobre la Carrera 5A, desde el
// crucero hasta el frente del convento. El tramo sur queda fuera del predio
// del santuario y se registra como sólido de la celda.
const cercas=[{celda:celdaSantuario,u:.525,v0:69.5,v1:87.6}]

// Eje de la Carrera 5A desde la Calle 27 Sur hasta el acceso del Portal.
const eje=[[1354.6,12754.3],[1337,12813],[1308.7,12907.7],[1284.9,12987.5],[1282.5,12998.3],
 [1257.5,13069],[1195,13225.9],[1172.2,13284.7]]
function sobreEje(s,o){
 for(let k=0;k<eje.length-1;k++){
  const [a,b]=[eje[k],eje[k+1]],l=hypot(b[0]-a[0],b[1]-a[1])
  if(s<=l||k===eje.length-2){
   const dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
   // o>0 queda al sureste, lado de la Plaza Ferial.
   return [a[0]+dx*s+dz*o,a[1]+dz*s-dx*o,atan2(dz,dx)]
  }
  s-=l
 }
}
const celdaDe=(x,z)=>Math.round(x/256)+'_'+Math.round((z+115)/256)

// Mobiliario. Las carpas tienen mesa y lona. Las sombrillas, un poste central.
const lonas=['#c8463b','#2f6fb6','#e9e6df','#3d8f55','#d9772f','#c95b86']
const mobiliario=[]
{
 let k=0
 const poner=(tipo,x,z,a,extra={})=>mobiliario.push({tipo,x,z,a,color:lonas[k++%lonas.length],celda:celdaDe(x,z),...extra})
 // Plazoleta. Puestos sobre el andén alto de la Carrera 5A, junto al borde
 // de las gradas, y sombrillas sueltas.
 // La de v = −75,5 se aparta del árbol del andén en v = −72,5.
 for(const v of [-22,-35,-48,-61,-75.5,-87]){const [x,z]=P(3,v);poner('carpa',x,z,giroNave)}
 // Ventas del andén alto entre las carpas y en los extremos, como en la
 // panorámica de agosto de 2025 (sombrillas verdes y salmón sobre el borde).
 for(const v of [-28.5,-54.5,-80.5,-99,-105]){const [x,z]=P(3,v);poner('sombrilla',x,z,giroNave)}
 for(const v of [-13.5,-96.3]){const [x,z]=P(3,v);poner('carreta',x,z,giroNave)}
 // Extremo norte de la plazoleta, frente a la Calle 27 Sur (agosto de 2025).
 for(const [u,v] of [[14,-104],[31,-104]]){const [x,z]=P(u,v);poner('carpa',x,z,giroNave)}
 for(const [u,v] of [[20,-105],[25,-104.5],[37,-103]]){const [x,z]=P(u,v);poner('sombrilla',x,z,giroNave)}
 for(const [u,v] of [[12,-15],[30,-21],[41,-47],[22,-58],[10,-97],[37,-91]]){const [x,z]=P(u,v);poner('sombrilla',x,z,giroNave)}
 for(const [u,v] of [[17,-30],[35,-30],[17,-68],[35,-68],[26,-100],[8,-12],[39,-13]]){const [x,z]=P(u,v);poner('farol',x,z,giroNave)}
 // Segunda hilera de ventas entre las carpas y el eje de la plazoleta, más
 // sombrillas y carretas junto al colegio (foto plazoleta, ago. 2025; foto de 2019).
 for(const [u,v] of [[9,-28],[9,-42],[9,-55],[9,-68],[9,-81],[15,-35],[15,-62],[32,-55],[32,-80],[30,-38],[18,-88]]){const [x,z]=P(u,v);poner('sombrilla',x,z,giroNave)}
 for(const [u,v] of [[14,-48],[31,-95],[18,-20]]){const [x,z]=P(u,v);poner('carreta',x,z,giroNave)}
 // Frente de la plaza de mercado sobre la Carrera 6.
 const frenteMercado=atan2(44,2.7)
 for(const [x,z] of [[1376.4,12581.5],[1375.8,12590.8],[1375.2,12600.1],[1374.6,12609.4]])poner('carpa',x,z,frenteMercado)
 for(const [x,z] of [[1371.9,12586],[1371.2,12604.5]])poner('carreta',x,z,frenteMercado)
 // Andén sureste del recorrido al Portal, frente a la Plaza Ferial.
 for(const s of [300,326,352,392,418,470,496]){const [x,z,a]=sobreEje(s,7.4);poner('carpa',x,z,a)}
 for(const s of [365,445]){const [x,z,a]=sobreEje(s,8.8);poner('sombrilla',x,z,a)}
 for(const s of [322,340,405,483]){const [x,z,a]=sobreEje(s,5.4);poner('banca',x,z,a)}
}
export const mobiliarioVeinteJulio=mobiliario
const huellaMueble={carpa:[2.7,1.9],sombrilla:[.9,.9],farol:[.5,.5],carreta:[1.9,1.1],banca:[1.9,.5]}

// Sólidos lineales: pasamanos y pretiles de las gradas largas, y el muro con
// malla del costado noroeste de la Carrera 5A. Cada pieza mide 4 m como mucho
// y se registra en la celda de su punto medio.
const solidosLineales=[]
function tramoSolido(tipo,a,b,grueso,extra={}){
 const l=hypot(b[0]-a[0],b[1]-a[1]),N=max(1,Math.ceil(l/4))
 for(let k=0;k<N;k++){
  const p=[a[0]+(b[0]-a[0])*k/N,a[1]+(b[1]-a[1])*k/N],q=[a[0]+(b[0]-a[0])*(k+1)/N,a[1]+(b[1]-a[1])*(k+1)/N]
  const x=(p[0]+q[0])/2,z=(p[1]+q[1])/2
  solidosLineales.push({tipo,a:p,b:q,x,z,largo:l/N,grueso,angulo:atan2(q[1]-p[1],q[0]-p[0]),celda:celdaDe(x,z),
   inicio:k===0,fin:k===N-1,...extra})
 }
}
{
 const {v0,v1,pretil,pasamanos,grueso}=gradasLargas
 for(const v of pasamanos)tramoSolido('pasamanos',P(bordeAnden(v)-.5,v),P(pieGradas(v)+.3,v),.12,{v})
 tramoSolido('pretil',P(pretil,v0-grueso/2),P(pieGradas(v0)+.05,v0-grueso/2),grueso,{v:v0,lado:-1})
 tramoSolido('pretil',P(pretil,v1+grueso/2),P(pieGradas(v1)+.05,v1+grueso/2),grueso,{v:v1,lado:1})
}
// Muro con grafiti y malla del lote vacío al noroeste de la Carrera 5A, entre
// la bodega 2220205570 y la esquina de la calle que OSM llama Calle 30C Sur
// (fotos de calle de marzo de 2025, rumbos 290 y 20, y satélite). Va 6,35 m al
// noroeste del eje, detrás del andén, y dobla la esquina 27 m por esa calle.
const calle30C=[[1243.9,13103.1],[1174,13075]]
const muroLote=(()=>{
 const A=sobreEje(316.6,-6.35),B=sobreEje(329.5,-6.35),C=sobreEje(330,-6.35)
 const [c0,c1]=calle30C,l=hypot(c1[0]-c0[0],c1[1]-c0[1]),cx=(c1[0]-c0[0])/l,cz=(c1[1]-c0[1])/l
 // Línea de la calle 30C a 6,35 m hacia el lote (al norte de su eje).
 const nx=-cz,nz=cx,o=[c0[0]+nx*6.35,c0[1]+nz*6.35]
 // Intersección con la línea del muro sobre la Carrera 5A (tramo B-C).
 const dx=C[0]-B[0],dz=C[1]-B[1],det=dx*cz-dz*cx
 const t=((o[0]-B[0])*cz-(o[1]-B[1])*cx)/det
 const esquina=[B[0]+dx*t,B[1]+dz*t]
 return [A,B,esquina,[esquina[0]+cx*27,esquina[1]+cz*27]]
})()
export const muroNoroeste=muroLote
for(let k=0;k<muroLote.length-1;k++)tramoSolido('muro',muroLote[k],muroLote[k+1],.3,{tramo:k})
export const solidosVeinteJulio=solidosLineales

export function obstaculosTerrazas(id,rect){
 for(const m of mobiliario)if(m.celda===id){
  const [w,d]=huellaMueble[m.tipo]
  rect(m.x,m.z,w,d,m.a)
 }
 for(const s of solidosLineales)if(s.celda===id)rect(s.x,s.z,s.largo+(s.tipo==='muro'?.3:0),s.grueso,s.angulo)
 for(const c of cercas)if(c.celda===id){
  const [x,z]=P(c.u,(c.v0+c.v1)/2)
  rect(x,z,c.v1-c.v0,.45,giroNave)
 }
}
export const cercasVeinteJulio=cercas

export const celdasVeinteJulio=[...new Set(['5_50','5_51','6_50',...mobiliario.map(m=>m.celda),...solidosLineales.map(s=>s.celda)])].sort()
export function sustituye(id,sector){return fichas.get(sector)?.has(id)??false}

// Utilidades de dibujo. Las cotas son absolutas y se pasan a la malla
// relativas al terreno de cada vértice.
function kit(b,altura,T){
 const rel=([x,y,z])=>[x,y-altura(x,z),z]
 function cara(m,q,c,ref,s=.42){
  const [a,p,r]=q
  const ux=p[0]-a[0],uy=p[1]-a[1],uz=p[2]-a[2],vx=r[0]-a[0],vy=r[1]-a[1],vz=r[2]-a[2]
  let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
  if(ref){
   let cx=0,cy=0,cz=0
   for(const v of q){cx+=v[0];cy+=v[1];cz+=v[2]}
   cx/=q.length;cy/=q.length;cz/=q.length
   if(nx*(cx-ref[0])+ny*(cy-ref[1])+nz*(cz-ref[2])<0){q=[...q].reverse();nx=-nx;ny=-ny;nz=-nz}
  }
  const l=hypot(nx,ny,nz)||1
  let uv
  if(abs(ny)/l>.7)uv=q.flatMap(([x,,z])=>[x*s,z*s])
  else{const h=hypot(nx,nz)||1,tx=-nz/h,tz=nx/h;uv=q.flatMap(([x,y,z])=>[(x*tx+z*tz)*s,y*s])}
  b.face(m,q.map(rel),c,uv)
 }
 // Pared entre dos puntos del suelo. y0 y y1 son funciones o cotas absolutas.
 function pared(m,a,p,y0,y1,c,ref){
  const Y=(f,q)=>typeof f==='function'?f(q):f
  cara(m,[[a[0],Y(y0,a),a[1]],[p[0],Y(y0,p),p[1]],[p[0],Y(y1,p),p[1]],[a[0],Y(y1,a),a[1]]],c,[ref[0],(Y(y0,a)+Y(y1,a))/2,ref[1]])
 }
 // Polígono horizontal o inclinado según y(x,z).
 function tapa(m,q,y,c,arriba=true){
  const Y=typeof y==='function'?y:()=>y
  for(const ids of T.ShapeUtils.triangulateShape(q.map(([x,z])=>new T.Vector2(x,z)),[])){
   const t=ids.map(i=>q[i]),pts=t.map(([x,z])=>[x,Y(x,z),z])
   const cx=(t[0][0]+t[1][0]+t[2][0])/3,cz=(t[0][1]+t[1][1]+t[2][1])/3,cy=(pts[0][1]+pts[1][1]+pts[2][1])/3
   cara(m,pts,c,[cx,cy+(arriba?-5:5),cz])
  }
 }
 const suelo=([x,z],d=-.6)=>altura(x,z)+d
 // Punto interior junto al centro de un lado de un anillo exterior.
 const adentro=(a,p)=>{const l=hypot(p[0]-a[0],p[1]-a[1])||1;return [(a[0]+p[0])/2+(p[1]-a[1])/l*.5,(a[1]+p[1])/2-(p[0]-a[0])/l*.5]}
 // Muros de un anillo cualquiera, también cóncavo, con la normal hacia fuera.
 function paredes(m,q,y0,y1,c){
  const Q=exterior(q)
  for(let i=0;i<Q.length;i++){
   const a=Q[i],p=Q[(i+1)%Q.length],color=typeof c==='function'?c(i,a,p):c
   if(hypot(p[0]-a[0],p[1]-a[1])>.02)pared(typeof m==='function'?m(i,a,p):m,a,p,y0,y1,color,adentro(a,p))
  }
  return Q
 }
 // Volumen extruido hasta una cota absoluta con cubierta plana.
 function cuerpo(m,q,techo,c,cubierta,mc='cement'){
  paredes(m,q,p=>suelo(p),techo,c)
  if(cubierta)tapa(mc,q,techo,cubierta)
 }
 // Fachada sobre el borde a-p, con la normal hacia fuera de ref. La abscisa
 // crece hacia la derecha de quien mira la fachada.
 function marco(a,p,ref){
  let dx=p[0]-a[0],dz=p[1]-a[1]
  if((-dz)*(ref[0]-a[0])+dx*(ref[1]-a[1])>0){[a,p]=[p,a];dx=-dx;dz=-dz}
  const l=hypot(dx,dz);dx/=l;dz/=l
  const nx=-dz,nz=dx
  const punto=(s,y,o=0)=>[a[0]+dx*s+nx*o,y,a[1]+dz*s+nz*o]
  const f={a,l,dx,dz,nx,nz,punto,angulo:atan2(dz,dx),
   s:([x,z])=>(x-a[0])*dx+(z-a[1])*dz,
   rect(m,s0,s1,y0,y1,o,c){
    cara(m,[punto(s0,y0,o),punto(s1,y0,o),punto(s1,y1,o),punto(s0,y1,o)],c,punto((s0+s1)/2,(y0+y1)/2,o-1))
   },
   tri(m,q,o,c){cara(m,q.map(([s,y])=>punto(s,y,o)),c,punto(q[0][0],q[0][1],o-1))},
   // Semicírculo o anillo en el plano de la fachada.
   arco(m,sc,y,r0,r1,o,c,N=8,a0=0,a1=PI){
    for(let k=0;k<N;k++){
     const t0=a0+(a1-a0)*k/N,t1=a0+(a1-a0)*(k+1)/N
     const q=r0>0?[[sc+r0*cos(t0),y+r0*sin(t0)],[sc+r1*cos(t0),y+r1*sin(t0)],[sc+r1*cos(t1),y+r1*sin(t1)],[sc+r0*cos(t1),y+r0*sin(t1)]]
      :[[sc,y],[sc+r1*cos(t0),y+r1*sin(t0)],[sc+r1*cos(t1),y+r1*sin(t1)]]
     cara(m,q.map(([s,v])=>punto(s,v,o)),c,punto(sc,y,o-1))
    }
   },
   caja(s,y,o,w,h,d,c,m='solid'){
    const [x,,z]=punto(s,0,o)
    b.box(m,c,x,y+h/2-altura(x,z),z,w,h,d,atan2(dz,dx))
   },
   // Cuadrilátero con UV propias, sin invertir el orden.
   lamina(m,s0,s1,y0,y1,o,uv,c='#ffffff'){
    b.face(m,[punto(s0,y0,o),punto(s1,y0,o),punto(s1,y1,o),punto(s0,y1,o)].map(rel),c,uv)
   }
  }
  return f
 }
 function caja(m,c,x,y,z,w,h,d,a=0){b.box(m,c,x,y+h/2-altura(x,z),z,w,h,d,a)}
 function vara(m,c,a,p,r,s=r,N=6){b.rod(m,c,rel(a),rel(p),r,s,N)}
 return {b,altura,rel,cara,pared,paredes,adentro,tapa,cuerpo,marco,caja,vara,suelo}
}
const exterior=q=>{
 let s=0
 for(let i=0;i<q.length;i++){const a=q[i],p=q[(i+1)%q.length];s+=a[0]*p[1]-p[0]*a[1]}
 return s<0?q:[...q].reverse()
}

// Fachada aclarada: a la sombra de mediodía el ladrillo salía casi marrón y el
// real es rojo anaranjado claro (foto plazoleta, ago. 2025). Son los tintes de
// reserva sobre la textura común `clay`, cuando no hay lienzo (pruebas en Node).
const ladrilloLateral='#f4e6dc',ladrilloFachada='#e2bba7',franja='#b48a76'
// Material propio del templo: ladrillo rojo anaranjado con junta clara, en un
// lienzo creado al cargar la celda y con el mismo sombreado que `clay`. Con él
// los tintes pasan a casi blanco y el color lo da la textura.
let barroTemplo='clay',tonoFachada=ladrilloFachada,tonoLateral=ladrilloLateral,tonoFranja=franja
function materialTemplo(T,mats){
 if(!mats||mats.ladrilloTemplo||!mats.clay||typeof document==='undefined')return
 const c=document.createElement('canvas');c.width=c.height=512
 const g=c.getContext('2d')
 // Junta de mortero crema y 32 hiladas de piezas de 24 por 7 cm a soga, con
 // la escala de UV de la fachada (0,42 por metro, 2,38 m por repetición).
 g.fillStyle='#d8c7ae';g.fillRect(0,0,512,512)
 const tonos=['#c8653f','#bf5c38','#d06d45','#b9563a','#c4613e','#cc6a40','#b45237','#c76a48']
 let estado=91
 const variar=()=>((estado=Math.imul(estado,1664525)+1013904223)>>>0)/4294967296
 for(let j=0;j<32;j++)for(let i=-1;i<10;i++){
  const x=(i+.5*(j%2))*51.2,y=j*16
  g.fillStyle=tonos[Math.floor(variar()*tonos.length)]
  g.fillRect(x+1.6,y+1.6,48,12.8)
 }
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4
 const m=mats.clay.clone()
 m.map=map
 m.onBeforeCompile=mats.clay.onBeforeCompile
 m.customProgramCacheKey=mats.clay.customProgramCacheKey
 mats.ladrilloTemplo=m
}
const crema='#dcd2b6',portico='#e0c27a',madera='#4f3223',hierro='#1d1c1b',vidrio='#4e5f66'
const teja=['#a9543a','#96472f'],gris='#9a9d98',acero='#6d7175'

function ventanaArco(f,sc,w,y,h,o,n,c=crema,rejas=false){
 const r=w/2
 if(n){
  f.rect('solid',sc-r-.12,sc+r+.12,y-.14,y,o+.03,c)
  f.arco('solid',sc,y+h,r,r+.16,o+.02,c,n===2?8:5)
 }
 f.rect('glass',sc-r,sc+r,y,y+h,o+.01,vidrio)
 f.arco('glass',sc,y+h,0,r,o+.01,vidrio,n===2?8:4)
 if(rejas&&n===2){
  for(let k=1;k<4;k++)f.rect('solid',sc-r+k*w/4-.02,sc-r+k*w/4+.02,y,y+h+r*.8,o+.05,hierro)
  for(const t of [.33,.66])f.rect('solid',sc-r,sc+r,y+h*t-.02,y+h*t+.02,o+.05,hierro)
 }
}
function puertaArco(f,sc,w,y,h,o,n,c=madera,marcoColor=crema){
 const r=w/2
 f.rect('solid',sc-r,sc+r,y,y+h,o+.01,c)
 f.arco('solid',sc,y+h,0,r,o+.01,c,n===2?8:4)
 if(n){
  f.rect('solid',sc-r-.28,sc-r,y,y+h,o+.06,marcoColor)
  f.rect('solid',sc+r,sc+r+.28,y,y+h,o+.06,marcoColor)
  f.arco('solid',sc,y+h,r,r+.28,o+.06,marcoColor,n===2?9:5)
 }
 if(n===2){
  f.rect('solid',sc-.03,sc+.03,y,y+h,o+.03,'#2c1d14')
  for(const t of [.3,.62])f.rect('solid',sc-r+.15,sc+r-.15,y+h*t,y+h*t+.07,o+.03,'#3a281c')
  // Cuarterones en relieve: dos por hoja en cada tramo entre peinazos.
  const tramos=[[.06,.27],[.34,.59],[.66,.97]]
  for(const [a,b] of tramos)for(const [u0,u1] of [[sc-r+.22,sc-.1],[sc+.1,sc+r-.22]])
   if(u1-u0>.15)f.rect('solid',u0,u1,y+h*a,y+h*b,o+.045,'#6b4631')
  // Jambas en derrame: sombra a cada lado del vano.
  f.rect('solid',sc-r,sc-r+.1,y,y+h,o+.035,'#2a1b12')
  f.rect('solid',sc+r-.1,sc+r,y,y+h,o+.035,'#2a1b12')
 }
}

// Fachada a la plazoleta, torre del reloj y gradas. La torre centra el piñón.
function* fachada(K,n,F,mats){
 const f=K.marco(P(.3,-2.6),P(30.5,-2.6),P(15,20))
 const su=u=>f.s(P(u,-2.6))
 const cumbre=F+16.5,cornisa=F+12
 const sT0=min(su(12.4),su(18.4)),sT1=max(su(12.4),su(18.4))
 const sCentro=su(15.4)
 const sIzq=min(su(.3),su(30.5)),sDer=max(su(.3),su(30.5))
 const piso=(s,o=0)=>{const q=f.punto(s,0,o);return K.altura(q[0],q[2])}
 // Muro y piñón.
 K.cara(barroTemplo,[f.punto(sIzq,piso(sIzq)-.6),f.punto(sDer,piso(sDer)-.6),f.punto(sDer,cornisa),f.punto(sIzq,cornisa)],tonoFachada,f.punto(sCentro,F,-1))
 f.tri(barroTemplo,[[sIzq,cornisa],[sDer,cornisa],[sCentro,cumbre]],0,tonoFachada)
 if(n){
  // Hiladas oscuras del ladrillo, impostas y remates del piñón.
  for(let y=F+.9;y<cornisa-.6;y+=1.05)f.rect(barroTemplo,sIzq,sDer,y,y+.32,.015,tonoFranja)
  f.rect('solid',sIzq-.1,sDer+.1,cornisa-.45,cornisa+.05,.2,crema)
  // La imposta se interrumpe sobre los arcos de las puertas laterales.
  const cortes=[6.4,24.4].map(u=>su(u)).sort((a,b)=>a-b)
  let desde=sIzq-.1
  for(const c of [...cortes,sDer+1.85]){
   const hasta=min(c-1.75,sDer+.1)
   if(hasta>desde)f.rect('solid',desde,hasta,F+5.2,F+5.55,.12,crema)
   desde=c+1.75
  }
  for(const s0 of [sIzq,sDer])f.tri('solid',[[s0,cornisa],[sCentro,cumbre],[sCentro,cumbre+.45],[s0,cornisa+.45]],.16,crema)
 }
 yield
 // Pilastras y pináculos de esquina.
 for(const s of [sIzq+.55,sDer-.55]){
  const g0=piso(s,.18)
  f.caja(s,g0-.4,.18,1.1,cornisa+.9-(g0-.4),.5,n?tonoFranja:tonoFachada,barroTemplo)
  if(n){
   f.caja(s,cornisa+.5,.2,1.2,.9,1.1,crema)
   const [x,,z]=f.punto(s,0,.2)
   K.vara('solid',crema,[x,cornisa+1.4,z],[x,cornisa+3.1,z],.42,.02,n===2?8:4)
  }
 }
 // Gradas: tres peldaños sobre la rasante a cada lado de la torre.
 for(const [s0,s1] of [[sIzq,sT0-.02],[sT1+.02,sDer]])for(let k=0;k<3;k++){
  const o0=k*.47,o1=(k+1)*.47,h=.45-k*.15
  const N=max(1,Math.ceil((s1-s0)/3))
  for(let i=0;i<N;i++){
   const a=s0+(s1-s0)*i/N,c=s0+(s1-s0)*(i+1)/N
   const p=(s,o,dy)=>{const q=f.punto(s,0,o);q[1]=K.altura(q[0],q[2])+dy;return q}
   const centro=p((a+c)/2,(o0+o1)/2,h-3)
   K.cara('cement',[p(a,o0,h),p(c,o0,h),p(c,o1,h),p(a,o1,h)],'#a9a49a',centro)
   K.cara('cement',[p(a,o1,-.12),p(c,o1,-.12),p(c,o1,h),p(a,o1,h)],'#8f8a80',p((a+c)/2,o0,h/2))
  }
 }
 yield
 yield
 // Puertas laterales con ventana alta enrejada.
 for(const u of [6.4,24.4]){
  const s=su(u)
  puertaArco(f,s,2.7,piso(s,.6)+.45,3.3,.02,n)
  if(n)ventanaArco(f,s,1.35,F+6.3,3.1,.02,n,crema,true)
 }
 // Pórtico de la torre. La fachada de la torre está 1,4 m hacia la plaza.
 const y0=piso(sCentro,1.4)+.05
 puertaArco(f,sCentro,2.6,y0,3.2,1.42,n,'#2d2420',portico)
 if(n){
  for(const d of [-2.35,2.35]){
   const [x,,z]=f.punto(sCentro+d,0,2.3)
   K.vara('solid',portico,[x,y0-.25,z],[x,y0+4.1,z],.25,.22,n===2?10:6)
   f.caja(sCentro+d,y0+4.1,2.3,.7,.3,.7,crema)
  }
  f.rect('solid',sCentro-2.9,sCentro+2.9,y0+4.4,y0+5.05,2.66,portico)
  f.tri('solid',[[sCentro-3.1,y0+5.05],[sCentro+3.1,y0+5.05],[sCentro,y0+6.65]],2.68,portico)
  if(n===2)f.tri('solid',[[sCentro-2.5,y0+5.2],[sCentro+2.5,y0+5.2],[sCentro,y0+6.4]],2.72,'#d2b06a')
  const q=[f.punto(sCentro-3.1,y0+5.05,2.66),f.punto(sCentro+3.1,y0+5.05,2.66),f.punto(sCentro+3.1,y0+5.05,1.4),f.punto(sCentro-3.1,y0+5.05,1.4)]
  K.cara('solid',q,crema,[q[0][0],y0,q[0][2]])
 }
 yield
 // Torre: fuste, reloj, campanario y aguja octogonal.
 const torre=[P(12.4,-4),P(18.4,-4),P(18.4,2),P(12.4,2)]
 const tc=P(15.4,-1)
 let abajo=q=>K.suelo(q)
 for(const arriba of [cornisa+1.2,F+17.5,F+23.5]){
  for(let i=0;i<4;i++)K.pared(barroTemplo,torre[i],torre[(i+1)%4],abajo,arriba,tonoFachada,tc)
  abajo=arriba
 }
 K.tapa('solid',torre,F+23.5,gris)
 const frenteTorre=K.marco(torre[0],torre[1],tc)
 for(const g of [0,1,3].map(i=>K.marco(torre[i],torre[(i+1)%4],tc))){
  const m=g.l/2
  if(n){
   for(const y of [cornisa+1.2,F+17.5,F+23.5])g.rect('solid',-.15,g.l+.15,y-.35,y,.14,crema)
   for(const d of [-1.25,1.25]){
    g.rect('solid',m+d-.7,m+d+.7,F+18.6,F+21.6,.02,'#231c18')
    g.arco('solid',m+d,F+21.6,0,.7,.02,'#231c18',n===2?7:4)
    if(n===2)for(let k=0;k<5;k++)g.rect('solid',m+d-.68,m+d+.68,F+18.9+k*.55,F+19.05+k*.55,.06,'#6a5b4f')
   }
   if(g.a===frenteTorre.a&&g.l===frenteTorre.l)for(const d of [-.65,.65])g.rect('glass',m+d-.42,m+d+.42,F+7.6,F+10.6,.02,vidrio)
  }
  // Esfera del reloj.
  const r=1.3,y=F+14.9
  if(n)g.rect('solid',m-r-.25,m+r+.25,y-r-.25,y+r+.25,.04,crema)
  if(n&&mats?.rotulosVeinteJulio)g.lamina('rotulosVeinteJulio',m-r,m+r,y-r,y+r,.08,[0,0,.25,0,.25,.5,0,.5])
  else g.rect('solid',m-r,m+r,y-r,y+r,.06,'#eeeadf')
  yield
 }
 if(n)for(const [u,v] of [[12.6,-3.8],[18.2,-3.8],[18.2,1.8],[12.6,1.8]]){
  const [x,z]=P(u,v)
  K.vara('solid',crema,[x,F+23.5,z],[x,F+25.4,z],.32,.03,n===2?8:4)
 }
 K.vara('solid','#8a3b2c',[tc[0],F+23.5,tc[1]],[tc[0],F+33,tc[1]],2.85,.08,8)
 if(n){
  K.vara('steel','#3b3b3b',[tc[0],F+33,tc[1]],[tc[0],F+34.7,tc[1]],.06,.06,4)
  K.caja('steel','#3b3b3b',tc[0],F+33.9,tc[1],.9,.08,.08,giroNave+PI/2)
 }
 yield
}

// Muros de la nave, crucero, ábside, cúpula y cubiertas.
function* nave(K,n,F){
 const cornisa=F+12,cruce=F+15.8
 const ref=P(15.4,25)
 const este=K.marco(P(.3,-2.6),P(.3,47),ref),oeste=K.marco(P(30.5,9.5),P(30.5,47),ref)
 K.pared(barroTemplo,P(.3,-2.6),P(.3,47),q=>K.suelo(q),cornisa,tonoLateral,ref)
 K.pared(barroTemplo,P(30.5,-2.6),P(30.5,47),q=>K.suelo(q),cornisa,tonoLateral,ref)
 // Pilastras y ventanas altas de medio punto con reja.
 if(n)for(const f of [este,oeste]){
  f.rect('solid',-.1,f.l+.1,cornisa-.55,cornisa,.18,crema)
  const N=floor(f.l/5.9)
  for(let i=0;i<=N;i++){
   const s=i*f.l/N,q=f.punto(s,0,.15),g0=K.altura(q[0],q[2])
   f.caja(s,g0-.4,.15,.75,cornisa-.15-(g0-.4),.32,'#e6cfc0','clay')
   if(i<N){
    // Tres ventanas de medio punto y un óculo por tramo, como en el corte longitudinal.
    const c=s+f.l/N/2
    for(const d of [-1.2,0,1.2])ventanaArco(f,c+d,.82,F+3.4,2.7,.02,n,crema,d===0)
    f.arco('glass',c,F+8.1,0,.5,.02,vidrio,n===2?10:6,0,2*PI)
    f.arco('solid',c,F+8.1,.5,.66,.04,crema,n===2?10:6,0,2*PI)
   }
   if(i%3===2)yield
  }
  yield
 }
 yield
 // Crucero con dos portadas de medio punto hacia la Carrera 5A.
 const crucero=[P(.3,47),P(30.5,47),P(30.5,58.5),P(.3,58.5)]
 for(let i=0;i<4;i++)K.pared(barroTemplo,crucero[i],crucero[(i+1)%4],q=>K.suelo(q),cruce,tonoLateral,P(15.4,52.7))
 const portadas=K.marco(P(.3,47),P(.3,58.5),P(15.4,52.7))
 if(n)portadas.rect('solid',-.1,portadas.l+.1,cruce-.6,cruce,.2,crema)
 for(const [v,w] of [[50.2,3.7],[55.3,4.5]]){
  yield
  const s=portadas.s(P(.3,v)),q=portadas.punto(s,0),y=K.altura(q[0],q[2])
  const h=5.1,r=w/2
  // Arco de descarga, tímpano con rosetón y reja forjada sobre madera.
  portadas.arco('clay',s,y+h,r,r+.55,.05,'#f6e6da',n===2?10:5)
  if(n){
   portadas.rect('solid',s-r-.55,s-r,y+h-.45,y+h,.07,crema)
   portadas.rect('solid',s+r,s+r+.55,y+h-.45,y+h,.07,crema)
   portadas.caja(s,y+h+r+.2,.08,.6,.6,.25,crema)
  }
  portadas.rect('solid',s-r,s+r,y,y+h,.03,'#6b4226')
  portadas.arco('clay',s,y+h,0,r,.025,'#efdccf',n===2?10:5)
  portadas.arco('solid',s,y+h+r*.48,0,.62*min(1,r/2),.05,hierro,n===2?12:6,0,2*PI)
  if(n===2){
   for(let k=1;k<8;k++)portadas.rect('solid',s-r+k*w/8-.025,s-r+k*w/8+.025,y+.05,y+h-.05,.07,hierro)
   for(const t of [.18,.5,.82])portadas.rect('solid',s-r,s+r,y+h*t-.03,y+h*t+.03,.07,hierro)
   portadas.rect('solid',s-.5,s+.5,y+h+r*.48-.02,y+h+r*.48+.02,.08,'#cfb98a')
   // Volutas de la reja forjada, en dos hileras por hoja.
   for(const t of [.34,.66])for(let k=0;k<4;k++)portadas.arco('solid',s-r+(k+.5)*w/4,y+h*t,.2,.27,.075,hierro,8,0,2*PI)
   portadas.arco('solid',s,y+h,r-.3,r-.18,.075,hierro,10)
  }
 }
 yield
 // Cubiertas: piñón frontal gris, dos naves de teja y linterna del crucero.
 // Los cierres no coinciden con la fachada ni con el muro del crucero.
 const pts=(u,v,y)=>{const [x,z]=P(u,v);return [x,y,z]}
 const gable=(u0,u1,v0,v1,eave,ridge,colores,cierres,bandas)=>{
  const um=(u0+u1)/2
  for(const [ua,ub] of [[u0,um],[u1,um]]){
   const N=bandas?Math.ceil((v1-v0)/bandas):1
   for(let i=0;i<N;i++){
    const va=v0+(v1-v0)*i/N,vb=v0+(v1-v0)*(i+1)/N
    const [x,z]=P((ua+ub)/2,(va+vb)/2)
    K.cara('solid',[pts(ua,va,eave),pts(ua,vb,eave),pts(ub,vb,ridge),pts(ub,va,ridge)],colores[i%colores.length],[x,eave-6,z])
   }
  }
  for(const v of cierres){
   const [x,z]=P(um,(v0+v1)/2)
   K.cara(barroTemplo,[pts(u0,v,eave),pts(u1,v,eave),pts(um,v,ridge)],tonoLateral,[x,eave,z])
  }
  if(n===2){
   const [x0,z0]=P(um,v0),[x1,z1]=P(um,v1)
   K.vara('solid',colores[1],[x0,ridge+.05,z0],[x1,ridge+.05,z1],.16,.16,4)
  }
 }
 gable(.3,30.5,-2.6,9.5,cornisa,F+16.5,[gris,'#8f928d'],[9.5],n?3:0)
 yield
 // Planta basilical: naves laterales bajas y nave central con claristorio.
 const claro=F+15.8,cumbreNave=F+19
 for(const [ua,ub] of [[.3,7.6],[30.5,23.2]]){
  const [x,z]=P((ua+ub)/2,28)
  // Las naves laterales también son de teja, como se ve en el satélite.
  const N=n?Math.ceil(37.8/1.6):1
  for(let i=0;i<N;i++){
   const va=9+37.8*i/N,vb=9+37.8*(i+1)/N
   K.cara('solid',[pts(ua,va,cornisa),pts(ua,vb,cornisa),pts(ub,vb,F+13.2),pts(ub,va,F+13.2)],teja[i%2],[x,cornisa-6,z])
  }
  // Muro del claristorio con ventanas pareadas.
  K.pared(barroTemplo,P(ub,9),P(ub,46.8),F+13.1,claro,tonoLateral,P(15.4,28))
  if(n){
   const g=K.marco(P(ub,9),P(ub,46.8),P(15.4,28)),M=floor(g.l/4.2)
   for(let k=0;k<M;k++){
    const sc=g.l*(k+.5)/M
    for(const d of [-.55,.55])g.rect('glass',sc+d-.38,sc+d+.38,F+13.7,F+15.2,.02,vidrio)
    g.rect('solid',sc-1.05,sc+1.05,F+13.55,F+13.7,.06,crema)
   }
   g.rect('solid',-.05,g.l+.05,claro-.3,claro,.12,crema)
  }
 }
 yield
 // Testeros del claristorio frente al nártex y al crucero.
 for(const v of [9,46.8]){
  const [x,z]=P(15.4,v<20?20:40)
  K.cara(barroTemplo,[pts(7.6,v,F+12),pts(23.2,v,F+12),pts(23.2,v,claro),pts(7.6,v,claro)],tonoLateral,[x,F+14,z])
 }
 gable(7.6,23.2,9,46.8,claro,cumbreNave,teja,[9,46.8],n?1.6:0)
 yield
 yield
 K.tapa('solid',crucero,cruce,gris)
 const ctr=P(15.4,52.75),cuad=[P(9.6,46.95),P(21.2,46.95),P(21.2,58.55),P(9.6,58.55)]
 for(let i=0;i<4;i++){
  const a=cuad[i],p=cuad[(i+1)%4]
  K.cara('solid',[[a[0],cruce+.05,a[1]],[p[0],cruce+.05,p[1]],[ctr[0],cruce+5.2,ctr[1]]],i%2?'#a6aba7':'#868b88',[ctr[0],cruce-3,ctr[1]])
 }
 if(n){
  K.caja('solid',crema,ctr[0],cruce+5,ctr[1],1.2,1.1,1.2,giroNave)
  K.vara('steel','#3b3b3b',[ctr[0],cruce+6.1,ctr[1]],[ctr[0],cruce+7.5,ctr[1]],.05,.05,4)
 }
 yield
 // Ábside semicircular con dos anillos de teja y media cúpula.
 const N=n===2?12:n?8:6
 const borde=arco(centroAbside,radioAbside,0,PI,N).map(([u,v])=>P(u,v))
 const centro=P(...centroAbside)
 for(let k=0;k<N;k++){
  K.pared(barroTemplo,borde[k],borde[k+1],q=>K.suelo(q),F+10,tonoLateral,centro)
  if(n){
   const g=K.marco(borde[k],borde[k+1],centro)
   g.rect('solid',-.05,g.l+.05,F+9.55,F+10,.12,crema)
   if(k%2===0||n===2)ventanaArco(g,g.l/2,.85,F+4.6,2.6,.02,n===2?1:0)
  }
 }
 const anillo=(r0,y0,r1,y1)=>{
  const A=arco(centroAbside,r0,0,PI,N),B=arco(centroAbside,r1,0,PI,N)
  for(let k=0;k<N;k++){
   const q=r1>0?[pts(...A[k],y0),pts(...A[k+1],y0),pts(...B[k+1],y1),pts(...B[k],y1)]:[pts(...A[k],y0),pts(...A[k+1],y0),pts(...B[0],y1)]
   K.cara('solid',q,teja[k%2],[centro[0],y0-8,centro[1]])
  }
 }
 yield
 anillo(radioAbside,F+10,8,F+12)
 const tambor=arco(centroAbside,8,0,PI,N).map(([u,v])=>P(u,v))
 for(let k=0;k<N;k++)K.pared(barroTemplo,tambor[k],tambor[k+1],F+11.9,F+13.2,tonoLateral,centro)
 anillo(8,F+13.2,4.6,F+15.6)
 anillo(4.6,F+15.6,0,F+16.9)
 // Tímpano de la media cúpula sobre la cubierta del crucero.
 const [cu,cv]=centroAbside,perfil=[[cu+8,F+13.2],[cu+4.6,F+15.6],[cu,F+16.9],[cu-4.6,F+15.6],[cu-8,F+13.2]]
 for(let k=0;k<perfil.length-1;k++){
  const [ua,ya]=perfil[k],[ub,yb]=perfil[k+1]
  K.cara(barroTemplo,[pts(ua,cv,ya),pts(ub,cv,yb),pts(cu,cv,F+13.2)],tonoLateral,pts(cu,cv+3,F+14))
 }
 yield
 // Capilla circular con arquería blanca y cúpula de teja.
 const M=n===2?16:n?12:8,cc=P(...centroCupula)
 const circulo=arco(centroCupula,radioCupula,0,2*PI,M).map(([u,v])=>P(u,v))
 for(let k=0;k<M;k++){
  K.pared(barroTemplo,circulo[k],circulo[k+1],q=>K.suelo(q),F+9,tonoLateral,cc)
  if(n){
   const g=K.marco(circulo[k],circulo[k+1],cc)
   g.rect('solid',-.02,g.l+.02,F+7.3,F+9,.06,'#e9e5da')
   g.rect('solid',g.l/2-.42,g.l/2+.42,F+7.5,F+8.4,.09,'#5a4a40')
   g.arco('solid',g.l/2,F+8.4,0,.42,.09,'#5a4a40',4)
  }
 }
 yield
 const lat=n===2?5:n?4:2,R=radioCupula+.25
 for(let j=0;j<lat;j++){
  const a0=j*PI/2/lat,a1=(j+1)*PI/2/lat
  const r0=R*cos(a0),r1=R*cos(a1),y0=F+9+R*.85*sin(a0),y1=F+9+R*.85*sin(a1)
  const A=arco(centroCupula,r0,0,2*PI,M),B=arco(centroCupula,r1,0,2*PI,M)
  for(let k=0;k<M;k++){
   const q=j<lat-1?[pts(...A[k],y0),pts(...A[k+1],y0),pts(...B[k+1],y1),pts(...B[k],y1)]:[pts(...A[k],y0),pts(...A[k+1],y0),pts(...B[0],y1)]
   K.cara('solid',q,teja[(k+j)%2],[cc[0],F+6,cc[1]])
  }
 }
 if(n){
  const cima=F+9+R*.85
  K.vara('solid',crema,[cc[0],cima-.1,cc[1]],[cc[0],cima+1.1,cc[1]],.6,.55,n===2?8:5)
  K.vara('steel','#3b3b3b',[cc[0],cima+1.1,cc[1]],[cc[0],cima+2.4,cc[1]],.05,.05,4)
 }
 yield
 // Cerca de ladrillo con reja blanca de volutas sobre la Carrera 5A, desde el
 // crucero hasta el frente del convento (fotos de calle de febrero de 2025).
 const vFin=cercas[0].v1
 const cerca=K.marco(P(.3,58.5),P(.3,vFin),P(10,64))
 K.pared('clay',P(.3,58.5),P(.3,vFin),q=>K.suelo(q),q=>K.suelo(q,2.4),'#e9c9b6',P(10,64))
 K.pared('clay',P(.75,58.5),P(.75,vFin),q=>K.suelo(q),q=>K.suelo(q,2.4),'#e9c9b6',P(-5,64))
 K.pared('clay',P(.3,vFin),P(.75,vFin),q=>K.suelo(q),q=>K.suelo(q,2.4),'#e9c9b6',P(.5,vFin-3))
 if(n){
  K.tapa('solid',[P(.25,58.5),P(.8,58.5),P(.8,vFin),P(.25,vFin)],(x,z)=>K.altura(x,z)+2.42,crema)
  const paso=n===2?.25:1
  const blanco='#f1efe8'
  let k=0
  for(let s=.12;s<cerca.l;s+=paso){
   const q=cerca.punto(s,0,-.22),y=K.altura(q[0],q[2])+2.42
   K.vara('solid',blanco,[q[0],y,q[2]],[q[0],y+1.2,q[2]],.02,.02,3)
   if(++k%60===0)yield
  }
  yield
  // Pasamanos y volutas en el plano de la reja.
  // Un marco por cada cara de la reja, para verla desde la calle y desde dentro.
  for(const g of [K.marco(P(.525,58.5),P(.525,vFin),P(10,64)),K.marco(P(.525,vFin),P(.525,58.5),P(-10,64))]){
   const y0=s=>{const q=g.punto(s,0);return K.altura(q[0],q[2])+2.42}
   const M=n===2?Math.ceil(g.l/1.6):Math.ceil(g.l/4)
   for(let k=0;k<M;k++){
    const s0=g.l*k/M,s1=g.l*(k+1)/M,ya=y0(s0),yb=y0(s1)
    for(const h of [1.2,.05])K.cara('solid',[g.punto(s0,ya+h,.03),g.punto(s1,yb+h,.03),g.punto(s1,yb+h+.06,.03),g.punto(s0,ya+h+.06,.03)],blanco,g.punto((s0+s1)/2,ya+h,-1))
    if(n===2)g.arco('solid',(s0+s1)/2,(ya+yb)/2+.62,.34,.4,.03,blanco,8,0,2*PI)
    if(k%24===23)yield
   }
   yield
  }
 }
 yield
}

// Casa parroquial junto a la fachada: cuatro pisos de ladrillo con plinto de
// piedra y franjas crema. En planta baja hay dos ventanas y cuatro arcos
// abiertos con luneto de hierro y el monograma PNJ (fotos de calle, agosto de
// 2025). El cuarto vano es el pasaje hacia el patio cubierto.
const ladrilloParroquial='#d6a08c',piedra='#d3cab4',revoque='#ece7dc'
// Arcada: arranque de los arcos e intradós del pasaje a 3 m sobre la terraza,
// que está 0,3 m sobre el terreno en P(39,-4).
export const arcadaCasa={origen:[39,-4],terraza:.3,luz:3}
function* casaParroquial(K,n,mats){
 const [p0,p1]=pasaje,c=P(39.2,2.7)
 const Fo=K.altura(...P(...arcadaCasa.origen))+arcadaCasa.terraza,arco=Fo+arcadaCasa.luz,techo=Fo+15.4
 const bloques=[[31,p0],[p1,47.5]]
 for(const [ua,ub] of bloques){
  const q=[P(ua,-4),P(ub,-4),P(ub,9.5),P(ua,9.5)],ref=P((ua+ub)/2,2.7)
  for(let i=0;i<4;i++){
   const a=q[i],p=q[(i+1)%4],[u]=U((a[0]+p[0])/2,(a[1]+p[1])/2)
   // El muro que da al pasaje empieza sobre el arco. Debajo va el revoque.
   const alPasaje=Math.abs(u-p0)<.05||Math.abs(u-p1)<.05
   K.pared('clay',a,p,alPasaje?arco:x=>K.suelo(x),techo,ladrilloParroquial,ref)
  }
  K.tapa('solid',q,techo,'#c4c3bc')
 }
 // Cuerpo sobre el pasaje, con su intradós blanco.
 const puente=[P(p0,-4),P(p1,-4),P(p1,9.5),P(p0,9.5)]
 for(const [a,p] of [[puente[0],puente[1]],[puente[2],puente[3]]])K.pared('clay',a,p,arco,techo,ladrilloParroquial,c)
 K.tapa('solid',puente,techo,'#c4c3bc')
 K.tapa('solid',puente,arco,revoque,false)
 // Muros interiores del pasaje y piso de baldosa a la cota de la terraza.
 for(const u of [p0,p1]){
  const ref=P(u<40?u-3:u+3,2.7)
  K.pared('solid',P(u,-4),P(u,9.5),x=>K.suelo(x,1.1),arco,revoque,ref)
  // Zócalo oscuro hasta 1,1 m sobre el terreno.
  K.pared('solid',P(u,-4),P(u,9.5),x=>K.suelo(x),x=>K.suelo(x,1.1),'#8b7b6c',ref)
 }
 const piso=[]
 for(let v=-4;v<9.5;v+=1.5)piso.push(v)
 piso.push(9.5)
 for(let k=0;k<piso.length-1;k++){
  const va=piso[k],vb=piso[k+1]
  K.cara(pisoLadrillo,[P(p0,va),P(p1,va),P(p1,vb),P(p0,vb)].map(([x,z])=>[x,K.altura(x,z)+cotaVeinteJulio(40.6,U(x,z)[1])+.03,z]),'#c8a08a',(()=>{const [x,z]=P(40.6,(va+vb)/2);return [x,K.altura(x,z)-3,z]})())
 }
 yield
 const f=K.marco(P(31,-4),P(47.5,-4),c),o=K.marco(P(47.5,-4),P(47.5,9.5),c)
 const atras=K.marco(P(47.5,9.5),P(31,9.5),c)
 const sDe=u=>f.s(P(u,-4))
 const sp0=min(sDe(p0),sDe(p1)),sp1=max(sDe(p0),sDe(p1))
 // Cornisa y antepecho.
 for(const g of [f,o,atras])g.rect('solid',-.1,g.l+.1,techo-.55,techo,.16,crema)
 for(const g of [f,o,atras])K.pared('solid',g.punto(-.1,0,.1).filter((_,i)=>i!==1),g.punto(g.l+.1,0,.1).filter((_,i)=>i!==1),techo,techo+.6,ladrilloParroquial,c)
 if(!n){yield;return}
 // Seis vanos sobre la plazoleta. El cuarto, contado desde el santuario, es el pasaje.
 const vanos=Array.from({length:6},(_,k)=>sDe(31+2.75*(k+.5)))
 const arcos=new Set([2,3,4,5]),pasajeVano=3
 const plinto=(g,s0,s1)=>g.rect('solid',s0,s1,Fo-.6,Fo+1,.05,piedra)
 // Plinto de piedra salvo en los arcos.
 let desde=-.1
 for(const [k,s] of vanos.map((s,k)=>[k,s]).sort((a,b)=>a[1]-b[1])){
  if(!arcos.has(k))continue
  if(s-1.15>desde)plinto(f,desde,s-1.15)
  desde=s+1.15
 }
 plinto(f,desde,f.l+.1)
 for(const [k,s] of vanos.entries()){
  if(arcos.has(k)){
   const w=k===5?2.5:2.3,r=w/2
   if(k!==pasajeVano){
    // Zaguán de revoque blanco con puerta de madera al fondo.
    f.rect('solid',s-r,s+r,Fo-.2,arco,.012,revoque)
    f.rect('solid',s-.55,s+.55,Fo-.2,Fo+2.3,.02,'#5a3a26')
   }
   f.arco('clay',s,arco,r,r+.35,.03,'#c98e78',n===2?9:5)
   f.rect('solid',s-r-.12,s-r,Fo-.6,arco,.04,piedra)
   f.rect('solid',s+r,s+r+.12,Fo-.6,arco,.04,piedra)
   // Luneto de hierro con medallón PNJ.
   f.arco('solid',s,arco,0,r,.035,'#2b2a26',n===2?9:5)
   if(n===2)for(let j=1;j<6;j++){
    const t=PI*j/6
    f.tri('solid',[[s,arco],[s+r*cos(t-.04),arco+r*sin(t-.04)],[s+r*cos(t+.04),arco+r*sin(t+.04)]],.045,'#d7c9a4')
   }
   f.rect('solid',s-r,s+r,arco-.06,arco+.02,.045,'#d7c9a4')
   if(mats?.rotulosVeinteJulio)f.lamina('rotulosVeinteJulio',s-.34,s+.34,arco+.32,arco+.8,.06,[.25,0,.375,0,.375,.1875,.25,.1875])
   else f.rect('solid',s-.3,s+.3,arco+.35,arco+.75,.06,'#efe4c4')
  }else ventanaArco(f,s,1.5,Fo+1.1,2.2,.02,n,piedra,true)
 }
 yield
 // Pisos altos: ventanas de medio punto con arco de ladrillo y franjas crema.
 for(let p=0;p<3;p++){
  const y=Fo+4.9+p*3.5
  for(const g of [f,o,atras]){
   g.rect('solid',-.05,g.l+.05,y-.32,y-.08,.07,piedra)
   if(p===0)g.rect('solid',-.05,g.l+.05,arco+1.25,arco+1.45,.07,piedra)
   const N=g===f?6:max(2,floor(g.l/2.9))
   for(let k=0;k<N;k++){
    const s=g===f?vanos[k]:g.l*(k+.5)/N
    ventanaArco(g,s,1.25,y,1.9,.02,n,'#c98e78')
   }
  }
  yield
 }
 // Fachada lateral en planta baja y fondo hacia el patio con su arco de salida.
 for(let k=0;k<4;k++)ventanaArco(o,o.l*(k+.5)/4,1.3,Fo+1.1,2.2,.02,n,piedra)
 const sa=atras.s(P(40.625,9.5))
 atras.arco('clay',sa,arco,1.15,1.5,.03,'#c98e78',n===2?9:5)
 atras.arco('solid',sa,arco,0,1.15,.03,'#2b2a26',n===2?9:5)
 for(const s of [atras.l*.15,atras.l*.85])ventanaArco(atras,s,1.3,Fo+1.1,2.2,.02,n,piedra)
 yield
}

// Los pisos de ladrillo usan la textura de muro, que en planta se lee como
// aparejo de ladrillo. La textura común de adoquín sale casi granate aquí.
const pisoLadrillo='clay'
// Losa horizontal en el marco de la nave a una altura fija sobre el terreno,
// partida en piezas de paso máximo para seguir la rasante.
function losa(K,m,u0,u1,v0,v1,h,c,paso=2.5,filtro){
 const Nu=max(1,Math.ceil((u1-u0)/paso)),Nv=max(1,Math.ceil((v1-v0)/paso))
 for(let i=0;i<Nu;i++)for(let j=0;j<Nv;j++){
  const ua=u0+(u1-u0)*i/Nu,ub=u0+(u1-u0)*(i+1)/Nu,va=v0+(v1-v0)*j/Nv,vb=v0+(v1-v0)*(j+1)/Nv
  const [cx,cz]=P((ua+ub)/2,(va+vb)/2)
  if(filtro&&!filtro(cx,cz))continue
  K.cara(m,[P(ua,va),P(ub,va),P(ub,vb),P(ua,vb)].map(([x,z])=>[x,K.altura(x,z)+h,z]),c,[cx,K.altura(cx,cz)+h-3,cz])
 }
}
// Contrahuella entre dos puntos (u,v) desde h0 hasta h1 sobre el terreno,
// orientada hacia ref.
function contrahuella(K,a,b,h0,h1,c,ref,paso=2.5){
 const l=hypot(b[0]-a[0],b[1]-a[1]),N=max(1,Math.ceil(l/paso))
 for(let k=0;k<N;k++){
  const pa=P(a[0]+(b[0]-a[0])*k/N,a[1]+(b[1]-a[1])*k/N),pb=P(a[0]+(b[0]-a[0])*(k+1)/N,a[1]+(b[1]-a[1])*(k+1)/N)
  K.pared(pisoLadrillo,pa,pb,q=>K.altura(...q)+h0,q=>K.altura(...q)+h1,c,P(...ref))
 }
}

// Terraza de ladrillo frente a la casa parroquial y al colegio, con dos
// peldaños de 15 cm que doblan la esquina (fotos de calle, agosto de 2025).
// La cota coincide con pisoVeinteJulio.
function* terrazas(K,n){
 const tope='#f2d2c4',huella='#e8c4b4',canto='#c9a090',paso=n?2.5:6
 losa(K,pisoLadrillo,30.8,46,-7,-4,.3,tope,paso)
 losa(K,pisoLadrillo,43,46,-103.3,-7,.3,tope,paso)
 losa(K,pisoLadrillo,30.45,46,-7.35,-7,.15,huella,paso)
 losa(K,pisoLadrillo,30.45,30.8,-7,-4,.15,huella,paso)
 losa(K,pisoLadrillo,42.65,43,-103.3,-7.35,.15,huella,paso)
 losa(K,pisoLadrillo,42.65,46,-103.65,-103.3,.15,huella,paso)
 yield
 // Contrahuellas hacia la plazoleta. La referencia queda del lado de la
 // terraza para que la normal mire a la plaza.
 contrahuella(K,[30.8,-7],[46,-7],.15,.3,canto,[38,-5],paso)
 contrahuella(K,[30.8,-4],[30.8,-7],.15,.3,canto,[35,-5],paso)
 contrahuella(K,[43,-7],[43,-103.3],.15,.3,canto,[45,-50],paso)
 contrahuella(K,[43,-103.3],[46,-103.3],.15,.3,canto,[44.5,-90],paso)
 contrahuella(K,[30.45,-7.35],[42.65,-7.35],-.1,.15,canto,[38,-5],paso)
 contrahuella(K,[30.45,-4],[30.45,-7.35],-.1,.15,canto,[35,-5],paso)
 contrahuella(K,[42.65,-7.35],[42.65,-103.65],-.1,.15,canto,[45,-50],paso)
 contrahuella(K,[42.65,-103.65],[46,-103.65],-.1,.15,canto,[44.5,-90],paso)
 yield
}

// Pavimento de la plazoleta: losas grises de concreto separadas por franjas
// de ladrillo de 28 cm, con paños de ladrillo intercalados (panorámicas de
// agosto de 2020 y 2025). El gris es el suelo del juego. Las franjas y los
// paños quedan 8 cm por encima del terreno y fuera de la banda peatonal
// perimetral de la zona, que se dibuja a 16 cm. No hay superficies coplanares.
// La retícula arranca al pie de las gradas largas (u ≤ 7,55), no bajo los peldaños.
const plaza={u0:7.8,u1:42.3,v0:-106.9,v1:-7.6,Nu:7,Nv:20,franja:.28,alto:.08}
const colorFranja='#e3b9a8'
// Uno de cada nueve paños, sin alinearse en filas ni columnas.
const panoLadrillo=(i,j)=>(i*4+j*7)%9===0
function* plazoleta(K,n,id){
 if(!n)return
 const {u0,u1,v0,v1,Nu,Nv,franja,alto}=plaza,m=franja/2
 const us=Array.from({length:Nu+1},(_,i)=>u0+(u1-u0)*i/Nu),vs=Array.from({length:Nv+1},(_,j)=>v0+(v1-v0)*j/Nv)
 const aqui=(x,z)=>celdaDe(x,z)===id,paso=n===2?2.5:5
 for(const u of us){losa(K,pisoLadrillo,u-m,u+m,v0-m,v1+m,alto,colorFranja,paso,aqui);yield}
 for(let j=0;j<vs.length;j++){
  for(let i=0;i<Nu;i++)losa(K,pisoLadrillo,us[i]+m,us[i+1]-m,vs[j]-m,vs[j]+m,alto,colorFranja,5,aqui)
  if(j%5===4)yield
 }
 yield
 for(let i=0;i<Nu;i++){
  for(let j=0;j<Nv;j++)if(panoLadrillo(i,j))losa(K,pisoLadrillo,us[i]+m,us[i+1]-m,vs[j]+m,vs[j+1]-m,alto,'#efcdbf',paso,aqui)
  if(i%2)yield
 }
 yield
}
export const plazaVeinteJulio=plaza

// Patio cubierto con paneles solares sobre columnas metálicas.
function* patioCubierto(K,n,F){
 // Bóveda rebajada de placas traslúcidas.
 const alto=u=>F+6.2+2.6*sin(PI*min(1,max(0,(u-33)/20.6)))
 for(const [u,v] of columnasPatio){
  const [x,z]=P(u,v)
  K.vara('steel',acero,[x,K.altura(x,z)-.2,z],[x,alto(u)-.35,z],.2,.2,n===2?8:5)
 }
 yield
 const tramos=[[9.6,43.4,'#8d90ab','#7e819d'],[43.4,55,'#2a5bc0','#2552ac']]
 for(const [v0,v1,c0,c1] of tramos){
  const N=n?Math.ceil((v1-v0)/2.2):1
  for(let i=0;i<N;i++){
   const va=v0+(v1-v0)*i/N,vb=v0+(v1-v0)*(i+1)/N
   const U=n===2?8:n?6:4
   for(let k=0;k<U;k++){
    const ua=33+20.6*k/U,ub=33+20.6*(k+1)/U
    const pts=[[ua,va],[ub,va],[ub,vb],[ua,vb]].map(([u,v])=>{const [x,z]=P(u,v);return [x,alto(u),z]})
    const [x,z]=P(43.3,(va+vb)/2)
    K.cara('solid',pts,(i+k)%2?c1:c0,[x,alto(43.3)-9,z])
   }
  }
 }
 if(n){
  // Vigas bajo la cubierta y marco perimetral.
  for(const v of [10.4,21.4,32.4,43.4,54.2]){
   const [x0,z0]=P(32.9,v),[x1,z1]=P(53.6,v)
   K.vara('steel',acero,[x0,alto(32.9)-.3,z0],[x1,alto(53.6)-.3,z1],.14,.14,4)
  }
  for(const u of [33.2,43.1,52.8]){
   const [x0,z0]=P(u,9.6),[x1,z1]=P(u,55)
   K.vara('steel',acero,[x0,alto(u)-.32,z0],[x1,alto(u)-.32,z1],.12,.12,4)
  }
  if(n===2)for(let v=11.8;v<43;v+=2.2){
   const [x0,z0]=P(33,v),[x1,z1]=P(53.6,v)
   K.vara('solid','#c9cbd2',[x0,alto(33)+.04,z0],[x1,alto(53.6)+.04,z1],.025,.025,3)
  }
 }
 yield
 // Piso de adoquín bajo la cubierta.
 K.tapa('pavers',[P(31.2,9.6),P(55,9.6),P(55,56),P(31.2,56)],(x,z)=>K.altura(x,z)+.03,'#b9a49a')
 yield
}

// Colegio Salesiano Juan del Rizzo. Sobre la plazoleta hay un tramo antiguo de
// ladrillo con ventanas de medio punto junto a la casa parroquial y un bloque
// de pórticos de concreto con antepechos de ladrillo, ventanas corridas y
// locales en planta baja. Al occidente, sobre la Carrera 7, está Escala, la
// Escuela Salesiana de Capacitación Laboral, de ladrillo, con ventanas en
// banda y rótulo de letras sueltas hacia la calle, y ventanas de medio punto
// hacia el parqueadero (fotos de calle de febrero y agosto de 2025).
const tramoColegio=(a,p)=>{
 const [u,v]=U((a[0]+p[0])/2,(a[1]+p[1])/2),[ua]=U(...a),[up]=U(...p)
 if(Math.abs(ua-46.2)<1&&Math.abs(up-46.2)<1)return 'plaza'
 if(Math.abs(v+4.5)<.3&&u>46&&u<61)return 'antiguo'
 if(u>114&&Math.abs(ua-up)<1.5)return 'escalaCalle'
 if(Math.abs(v+15.8)<.6&&u>73&&u<115)return 'escalaPatio'
 return u>72?'escala':'colegio'
}
const tonoColegio={plaza:'#e4c4b2',antiguo:ladrilloParroquial,escalaCalle:'#d9b39a',escalaPatio:'#d9b39a',escala:'#d9b39a',colegio:'#e8d4c6'}
function* colegioSalesiano(K,n,mats){
 const q=exterior(colegio),altura=K.altura
 const techo=max(...q.map(p=>altura(...p)))+14.6
 K.cuerpo('clay',q,techo,(i,a,p)=>tonoColegio[tramoColegio(a,p)],'#b9b9b2','solid')
 if(!n){yield;return}
 const ventanas=(f,s0,s1,base)=>{
  for(let y=base+1.3;y+1.2<techo-.6;y+=3.5){
   f.rect('glass',s0,s1,y,y+1.15,.02,vidrio)
   f.rect('solid',s0-.15,s1+.15,y-.12,y,.07,'#d9d4c6')
   if(n===2)for(let s=s0+1.6;s<s1-.1;s+=1.6)f.rect('solid',s-.04,s+.04,y,y+1.15,.05,'#e5e1d5')
  }
 }
 for(let i=0;i<q.length;i++){
  const a=q[i],p=q[(i+1)%q.length],f=K.marco(a,p,K.adentro(a,p)),tipo=tramoColegio(a,p)
  // El marco siempre mira hacia fuera del polígono. Los muros cóncavos
  // del ala en L se ven desde el patio y llevan solo cornisa.
  f.rect('solid',-.05,f.l+.05,techo-.45,techo,.12,crema)
  if(f.l<6)continue
  const base=min(altura(...a),altura(...p))
  const sV=v=>{let s0=0,s1=f.l;for(let k=0;k<30;k++){const m=(s0+s1)/2,[x,,z]=f.punto(m,0);(U(x,z)[1]<v)===(U(...f.a)[1]<v)?s0=m:s1=m}return (s0+s1)/2}
  if(tipo==='plaza'){
   // Tramo antiguo al sur de v = −17 y pórticos al norte.
   const sCorte=sV(-17),antiguoAlInicio=U(...f.a)[1]>-17
   const [sa0,sa1]=antiguoAlInicio?[0,sCorte]:[sCorte,f.l],[sm0,sm1]=antiguoAlInicio?[sCorte,f.l]:[0,sCorte]
   const Na=max(2,Math.round((sa1-sa0)/3))
   for(let k=0;k<Na;k++){
    const s=sa0+(sa1-sa0)*(k+.5)/Na,y0=altura(...(([x,,z])=>[x,z])(f.punto(s,0)))
    if(k===1)puertaArco(f,s,1.6,y0+.3,3,.02,n,'#b08a3c',piedra)
    else ventanaArco(f,s,1.7,y0+1,2.4,.02,n,piedra,true)
    for(let p=0;p<3;p++)ventanaArco(f,s,1.3,y0+5+p*3.4,1.9,.02,n,'#c98e78')
   }
   f.rect('solid',sa0,sa1,base-.6,base+.9,.05,piedra)
   for(let p=0;p<3;p++)f.rect('solid',sa0,sa1,base+4.65+p*3.4,base+4.85+p*3.4,.07,piedra)
   yield
   // Pórticos: columnas y vigas grises, antepechos de ladrillo y bandas de vidrio.
   const M=max(1,Math.round((sm1-sm0)/6.4)),paso=(sm1-sm0)/M
   for(let k=0;k<=M;k++)f.rect('solid',sm0+k*paso-.25,sm0+k*paso+.25,base-.6,techo-.45,.12,'#a9a69e')
   for(let y=base+3.4;y<techo-1;y+=3.5)f.rect('solid',sm0,sm1,y-.18,y+.12,.1,'#a9a69e')
   for(let k=0;k<M;k++){
    const s0=sm0+k*paso+.3,s1=sm0+(k+1)*paso-.3,y0=altura(...(([x,,z])=>[x,z])(f.punto((s0+s1)/2,0)))
    // Locales con vitrina, puerta y aviso claro.
    f.rect('glass',s0+.1,s1-.1,y0+.35,y0+2.6,.02,'#6f7f86')
    f.rect('solid',s0+.1,s1-.1,y0+2.65,y0+3.15,.06,['#eef1ec','#2f7d4c','#eef1ec','#b23a32'][k%4])
    if(n===2){
     f.rect('solid',(s0+s1)/2-.04,(s0+s1)/2+.04,y0+.35,y0+2.6,.05,'#d9d6cf')
     f.rect('solid',s1-1.2,s1-.2,y0+.3,y0+2.5,.04,'#3b3f42')
    }
    for(let y=base+3.4+1.2;y+1.3<techo-.6;y+=3.5){
     f.rect('glass',s0,s1,y,y+1.35,.02,vidrio)
     if(n===2)for(let s=s0+1.5;s<s1-.1;s+=1.5)f.rect('solid',s-.04,s+.04,y,y+1.35,.05,'#e5e1d5')
    }
    if(k%3===2)yield
   }
  }else if(tipo==='antiguo'||tipo==='escalaPatio'){
   // Ventanas de medio punto con arco de ladrillo en todos los pisos.
   const N=max(2,Math.round(f.l/3.2)),pisos=tipo==='antiguo'?4:5,h=tipo==='antiguo'?3.4:2.85
   for(let k=0;k<N;k++){
    for(let p=0;p<pisos;p++)ventanaArco(f,f.l*(k+.5)/N,1.2,base+1+p*h,h-1.25,.02,n,tipo==='antiguo'?'#c98e78':'#c49577')
    if(k%2)yield
   }
   if(tipo==='escalaPatio')f.rect('solid',0,f.l,base-.6,base+.4,.05,'#9a8d80')
  }else if(tipo==='escalaCalle'){
   // Bandas de ventanas salientes en los pisos 1 a 4, torre de escalera de
   // ladrillo en la esquina sur y rótulo en el último piso.
   const s0=1.2,s1=f.l-4.2
   for(let p=0;p<4;p++){
    const y=base+1+p*2.85
    f.caja((s0+s1)/2,y-.25,.25,s1-s0+.4,2.05,.5,'#c7a88f','clay')
    f.rect('glass',s0,s1,y,y+1.6,.51,'#55626a')
    if(n===2)for(let s=s0+.9;s<s1;s+=.9)f.rect('solid',s-.03,s+.03,y,y+1.6,.53,'#2d3236')
   }
   f.caja((s1+.6+f.l)/2,base-.6,.3,f.l-s1-.6,techo+1.2-(base-.6),.6,'#d2ab92','clay')
   const ys=base+11.7
   if(mats?.rotulosVeinteJulio)f.lamina('rotulosVeinteJulio',s0+.5,s0+.5+9.6,ys,ys+2,.06,[.25,.1875,1,.1875,1,.5,.25,.5])
   else f.rect('solid',s0+.5,s0+10.1,ys+.7,ys+1.3,.06,'#e9e6df')
   f.rect('solid',s0,s1,base-.6,base+.2,.05,'#9a8d80')
  }else ventanas(f,.8,f.l-.8,base)
  yield
 }
 yield
}

// Antiguo convento, predio 2220205610. Las alas de teja rodean dos patios con
// pavimento de anillos concéntricos (satélite y zonas 8 del juego). Hacia la
// Carrera 5A hay una crujía de un piso con muro de ladrillo, ventanas altas,
// alero de concreto y portón metálico negro con montante (fotos de calle, febrero
// de 2025). Detrás asoma una crujía de dos pisos con ventanas de medio punto.
// Al occidente queda un anexo bajo de cubierta plana.
const alasConvento=[
 // [u0,u1,v0,v1,pisos,cumbrera a lo largo de v]
 [.3,9.4,87.9,110.8,1,true],
 [9.4,46.8,87.9,94.6,2,false],
 [28.5,34.4,94.6,104.9,2,true],
 [9.4,46.8,104.9,110.8,2,false],
 [11.4,17.5,110.8,115.2,1,true],
]
const patiosConvento=[[19,99.75,[1.3,2.5,3.7]],[39.5,99.1,[1,2,3]]]
const ladrilloConvento='#dba48e'
function* convento(K,n){
 const pts=(u,v,y)=>{const [x,z]=P(u,v);return [x,y,z]}
 const cimaDe=(u0,u1,v0,v1)=>max(...[[u0,v0],[u1,v0],[u1,v1],[u0,v1]].map(([u,v])=>K.altura(...P(u,v))))
 for(const [u0,u1,v0,v1,pisos,largoV] of alasConvento){
  const q=rectL(u0,u1,v0,v1),alero=cimaDe(u0,u1,v0,v1)+(pisos===1?4.3:7.2)
  K.paredes('clay',q,x=>K.suelo(x),alero,ladrilloConvento)
  // Cubierta de teja a dos aguas con alero de 50 cm y piñones de ladrillo.
  const ancho=largoV?u1-u0:v1-v0,cumbre=alero+min(2.2,ancho*.32),o=.5
  const L=(a,b,y)=>largoV?pts(a,b,y):pts(b,a,y)
  const [a0,a1,b0,b1]=largoV?[u0,u1,v0,v1]:[v0,v1,u0,u1],am=(a0+a1)/2
  const N=n?max(1,Math.ceil((b1-b0)/1.8)):1
  for(const [ae,ac] of [[a0-o,am],[a1+o,am]])for(let k=0;k<N;k++){
   const ba=b0-o+(b1-b0+2*o)*k/N,bb=b0-o+(b1-b0+2*o)*(k+1)/N
   const c=L(am,(ba+bb)/2,alero-6)
   K.cara('solid',[L(ae,ba,alero-.18),L(ae,bb,alero-.18),L(ac,bb,cumbre),L(ac,ba,cumbre)],teja[k%2],c)
  }
  for(const b of [b0,b1])K.cara('clay',[L(a0,b,alero),L(a1,b,alero),L(am,b,cumbre)],ladrilloConvento,L(am,(b0+b1)/2,alero))
  if(n){
   const f=[0,1,2,3].map(i=>K.marco(q[i],q[(i+1)%4],P((u0+u1)/2,(v0+v1)/2)))
   for(const g of f){
    if(g.l<4)continue
    yield
    const y0=K.altura(...(([x,,z])=>[x,z])(g.punto(g.l/2,0)))
    g.rect('solid',-.05,g.l+.05,alero-.55,alero,.3,'#cfcac0')
    const M=max(1,floor(g.l/2.6))
    for(let k=0;k<M;k++){
     const s=g.l*(k+.5)/M
     if(pisos===1)g.rect('glass',s-.4,s+.4,y0+2.55,y0+3.25,.02,vidrio)
     else{
      g.rect('glass',s-.45,s+.45,y0+1.2,y0+2.5,.02,vidrio)
      ventanaArco(g,s,.8,y0+4.4,1.1,.02,n,crema)
     }
    }
   }
  }
  yield
 }
 // Portón negro con montante de vidrio en el centro de la crujía de la calle.
 const g=K.marco(P(.3,87.9),P(.3,110.8),P(5,99)),s=g.s(P(.3,99.35)),[x0,,z0]=g.punto(s,0),y0=K.altura(x0,z0)
 g.rect('solid',s-1.8,s+1.8,y0-.1,y0+3,.04,'#1f1f1f')
 if(n){
  g.rect('glass',s-1.8,s+1.8,y0+3,y0+3.6,.04,'#3a4247')
  for(const d of [-1.2,0,1.2])g.rect('solid',s+d-.45,s+d+.45,y0+3.1,y0+3.5,.05,'#f0efea')
  for(let k=1;k<12;k++)g.rect('solid',s-1.8+k*.3-.015,s-1.8+k*.3+.015,y0,y0+3,.06,'#2c2c2c')
  g.rect('solid',s+2.2,s+3,y0+2.3,y0+2.6,.05,'#eceae4')
 }
 yield
 // Anexo occidental de un piso con cubierta plana.
 const anexo=[P(46.8,79.6),P(59.9,79.6),P(59.9,109.7),P(46.8,109.7)]
 K.cuerpo('cement',anexo,cimaDe(46.8,59.9,79.6,109.7)+3.4,'#d8d0c4','#9c9a94','solid')
 yield
 // Patios con anillos de ladrillo y una fuente baja en el centro.
 if(n)for(const [cu,cv,radios] of patiosConvento){
  const c=P(cu,cv),M=n===2?24:12
  K.vara('cement','#b9b2a6',[c[0],K.altura(...c)-.1,c[1]],[c[0],K.altura(...c)+.55,c[1]],.7,.7,n===2?12:8)
  for(const r of radios){
   const A=arco([cu,cv],r-.13,0,2*PI,M),B=arco([cu,cv],r+.13,0,2*PI,M)
   for(let k=0;k<M;k++){
    const q=[A[k],A[k+1],B[k+1],B[k]].map(([u,v])=>{const [x,z]=P(u,v);return [x,K.altura(x,z)+.24,z]})
    K.cara(pisoLadrillo,q,colorFranja,[c[0],K.altura(...c)-3,c[1]])
    const [xa,za]=P(...B[k]),[xb,zb]=P(...B[k+1])
    K.pared(pisoLadrillo,[xa,za],[xb,zb],p=>K.altura(...p)-.1,p=>K.altura(...p)+.24,'#a8705f',c)
   }
  }
  yield
 }
}

// SuperCADE 20 de Julio, en el predio 2220209720 y el primer diente del lote
// del Portal. Dos niveles con pórtico de concreto a la vista: planta baja
// acristalada y retranqueada sobre antepecho de bloque, losa con balcón y
// baranda, muro cortina arriba y gran alero plano. La cubierta tiene una franja
// de paneles solares (fotos de calle de agosto de 2025 y satélite).
const huellaSupercade=[[-16.2,296],[-9.6,381.6],[-31.7,381.6],[-38.3,297.5]]
function* supercade(K,n){
 const [F0,F1,B1,B0]=huellaSupercade
 const lf=hypot(F1[0]-F0[0],F1[1]-F0[1]),d=[(F1[0]-F0[0])/lf,(F1[1]-F0[1])/lf]
 // Normal hacia dentro del edificio (hacia el fondo).
 let ni=[-d[1],d[0]]
 if(ni[0]*(B0[0]-F0[0])+ni[1]*(B0[1]-F0[1])<0)ni=[-ni[0],-ni[1]]
 const fr=(p,o)=>[p[0]+ni[0]*o,p[1]+ni[1]*o]
 const anillo=(o,e=0)=>[fr([F0[0]-d[0]*e,F0[1]-d[1]*e],o),fr([F1[0]+d[0]*e,F1[1]+d[1]*e],o),[B1[0]+d[0]*e-ni[0]*e,B1[1]+d[1]*e-ni[1]*e],[B0[0]-d[0]*e-ni[0]*e,B0[1]-d[1]*e-ni[1]*e]].map(([u,v])=>P(u,v))
 const Fo=max(...huellaSupercade.map(([u,v])=>K.altura(...P(u,v))))+.15
 const losa1=Fo+4,losa1b=Fo+4.35,cubierta=Fo+8.6,cubiertab=Fo+9.1
 const frente=(i)=>i===0
 // Planta baja retranqueada 2,4 m y acristalada sobre antepecho.
 const g0=anillo(2.4)
 const Q0=exterior(g0)
 for(let i=0;i<Q0.length;i++){
  const a=Q0[i],p=Q0[(i+1)%Q0.length],[ua,va]=U(...a),[up,vp]=U(...p)
  const esFrente=Math.abs(va-vp)>60&&max(ua,up)>-20
  if(esFrente){
   // Antepecho de bloque gris y vidrio encima, en franjas sin solape.
   K.pared('solid',a,p,x=>K.suelo(x),Fo+1,'#a9a7a1',K.adentro(a,p))
   K.pared('glass',a,p,Fo+1,losa1,'#7d8f96',K.adentro(a,p))
  }else K.pared('solid',a,p,x=>K.suelo(x),losa1,'#c9c6bf',K.adentro(a,p))
 }
 yield
 // Losa con balcón 30 cm fuera de la línea de fachada.
 const l1=anillo(-.3)
 K.tapa('solid',l1,losa1,'#bdb9b1',false)
 K.tapa('solid',l1,losa1b,'#a9a69f')
 K.paredes('solid',l1,losa1,losa1b,'#b4b0a8')
 // Planta alta con muro cortina retranqueado 1,2 m.
 const g1=anillo(1.2),Q1=exterior(g1)
 for(let i=0;i<Q1.length;i++){
  const a=Q1[i],p=Q1[(i+1)%Q1.length],[ua,va]=U(...a),[up,vp]=U(...p)
  const esFrente=Math.abs(va-vp)>60&&max(ua,up)>-20
  K.pared(esFrente?'glass':'solid',a,p,losa1b,cubierta,esFrente?'#86a0aa':'#c9c6bf',K.adentro(a,p))
 }
 yield
 // Cubierta: losa con alero de 1 m al frente y 0,5 m en los demás lados.
 const tc=anillo(-1,.5)
 K.tapa('solid',tc,cubierta,'#8d8a84',false)
 K.tapa('solid',tc,cubiertab,'#b4b2ad')
 K.paredes('solid',tc,cubierta,cubiertab,'#c4c0b8')
 if(n){
  // Franja de paneles solares a lo largo del eje.
  const m0=[(F0[0]+B0[0])/2,(F0[1]+B0[1])/2],m1=[(F1[0]+B1[0])/2,(F1[1]+B1[1])/2]
  const pf=(p,o)=>P(p[0]+ni[0]*o,p[1]+ni[1]*o)
  const N=n===2?14:5
  for(let k=0;k<N;k++){
   const t0=.06+.88*k/N,t1=.06+.88*(k+1)/N-.01
   const A=[m0[0]+(m1[0]-m0[0])*t0,m0[1]+(m1[1]-m0[1])*t0],B=[m0[0]+(m1[0]-m0[0])*t1,m0[1]+(m1[1]-m0[1])*t1]
   const q=[pf(A,-2.2),pf(B,-2.2),pf(B,2.2),pf(A,2.2)]
   K.tapa('solid',q,cubiertab+.25,'#2d4f93')
  }
  // Pórtico de columnas sobre la línea de fachada y baranda del balcón.
  const M=max(2,Math.round(lf/8.6)),giro=atan2(d[0]*UX[1]+d[1]*AX[1],d[0]*UX[0]+d[1]*AX[0])
  for(let k=0;k<=M;k++){
   const [x,z]=P(F0[0]+d[0]*lf*k/M+ni[0]*.4,F0[1]+d[1]*lf*k/M+ni[1]*.4)
   K.caja('solid','#bdb9b1',x,K.altura(x,z)-.3,z,.6,cubierta-K.altura(x,z)+.3,.6,giro)
  }
  const fb=K.marco(P(...fr(F0,-.25)),P(...fr(F1,-.25)),P(...fr(F0,10)))
  fb.rect('solid',0,fb.l,losa1b+.95,losa1b+1.02,.02,'#d6d6d2')
  if(n===2)for(let s=.5;s<fb.l;s+=1.6)fb.rect('solid',s-.025,s+.025,losa1b,losa1b+1,.02,'#cfcfca')
  // Montantes del muro cortina.
  const fm=K.marco(P(...fr(F0,1.2)),P(...fr(F1,1.2)),P(...fr(F0,10)))
  for(let s=1.8;s<fm.l;s+=n===2?1.8:3.6)fm.rect('solid',s-.04,s+.04,losa1b,cubierta,.02,'#dcdcd8')
  fm.rect('solid',0,fm.l,Fo+6.4,Fo+6.48,.02,'#dcdcd8')
 }
 yield
}

// Redibuja el lote catastral del Portal sin el diente del SuperCADE, con el
// mismo generador y la misma nivelación que ciudad.js.
export function lotePortalSinSupercade(ring){
 const cerca=([a,b])=>ring.findIndex(([x,z])=>{const [u,v]=U(x,z);return hypot(u-a,v-b)<1})
 const i1=cerca(dienteSupercade[0]),i2=cerca(dienteSupercade[1]),N=ring.length
 if(i1<0||i2<0||(i2-i1+N)%N!==1&&(i1-i2+N)%N!==1)return null
 const corte=P(...corteSupercade),r=ring.slice()
 const [a,b]=(i2-i1+N)%N===1?[i1,i2]:[i2,i1]
 if(b===0){r.splice(a,1,corte);r.splice(0,1)}
 else r.splice(a,2,corte)
 return r
}
function* restoLotePortal(b,predio,n,d,altura){
 if(!generico)return
 const ring=lotePortalSinSupercade(predio[3])??predio[3]
 const lote=[...predio];lote[3]=ring
 let bajo=Infinity,alto=-Infinity
 for(const p of ring){const h=altura(p[0],p[1]);bajo=min(bajo,h);alto=max(alto,h)}
 const medio=(alto+bajo)*.5,planta=max(3.4,min(lote[1]*2.9,alto-bajo+1.4))
 const cuatro=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],tres=cuatro.slice(0,3)
 let ultimoX=Infinity,ultimoZ,desnivel
 const local={alCompletar:b.alCompletar,face(m,pts,c,uv,norms){
  const cara=pts.length===4?cuatro:tres
  for(let k=0;k<pts.length;k++){
   const a=pts[k],x=a[0],y=a[1],z=a[2],p=cara[k]
   if(x!==ultimoX||z!==ultimoZ){ultimoX=x;ultimoZ=z;desnivel=medio-altura(x,z)}
   p[0]=x;p[1]=y+desnivel*min(1,max(0,(y-.16)/planta));p[2]=z
  }
  b.face(m,cara,c,uv,norms)
 }}
 const pasos=generico(local,[lote],n,d[6],d,b,true)
 if(pasos)yield* pasos
}

// Plaza de mercado: muros con locales, cubierta de módulos piramidales y
// marquesina amarilla de placas plegadas sobre la Carrera 6.
function* mercado(K,anillo,n,mats){
 const q=exterior(anillo.filter((p,i,a)=>hypot(p[0]-a[(i+a.length-1)%a.length][0],p[1]-a[(i+a.length-1)%a.length][1])>.05))
 const cx=1436,cz=12602
 const alto=p=>K.altura(...p)+4.7
 for(let i=0;i<q.length;i++){
  const a=q[i],p=q[(i+1)%q.length]
  K.pared('clay',a,p,x=>K.suelo(x),alto,'#f0e2d8',K.adentro(a,p))
  const f=K.marco(a,p,K.adentro(a,p))
  if(!n||f.l<3)continue
  const y0=s=>{const t=f.punto(s,0);return K.altura(t[0],t[2])}
  f.rect('solid',-.05,f.l+.05,(y0(0)+y0(f.l))/2+3.4,(y0(0)+y0(f.l))/2+4.75,.08,'#ddd5c0')
  const N=max(1,floor(f.l/3.6))
  for(let k=0;k<N;k++){
   const s=f.l*(k+.5)/N,w=f.l/N*.8,y=y0(s)
   if((k+i)%3===0){
    f.rect('solid',s-w/2,s+w/2,y,y+2.9,.02,'#2b2724')
    if(n===2)for(const [d,c] of [[-.3,'#e7a33a'],[0,'#7fb546'],[.3,'#d6452f']])f.caja(s+d*w,y,.35,w*.28,.8,.5,c)
   }else{
    f.rect('steel',s-w/2,s+w/2,y,y+2.9,.03,'#8f9396')
    if(n===2)for(let r=1;r<8;r++)f.rect('solid',s-w/2,s+w/2,y+r*.36,y+r*.36+.03,.05,'#73777a')
   }
  }
  yield
 }
 // Cubierta: módulos de 8,9 por 8,8 m alineados con el lado largo.
 const a=[1382.8,12575.3],b=[1490.1,12586.6],l=hypot(b[0]-a[0],b[1]-a[1])
 const dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l,nx=-dz,nz=dx
 const dentro=(x,z)=>{
  let c=false
  for(let i=0,j=q.length-1;i<q.length;j=i++){
   const [xi,zi]=q[i],[xj,zj]=q[j]
   if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c
  }
  return c
 }
 const NS=12,NT=5,ls=l/NS,lt=44/NT
 const L=(s,t)=>[a[0]+dx*s+nx*t,a[1]+dz*s+nz*t]
 const signo=(()=>{const [x,z]=L(10,10);return dentro(x,z)?1:-1})()
 for(let i=0;i<NS;i++){
  for(let j=0;j<NT;j++){
   const s0=i*ls,s1=s0+ls,t0=signo*j*lt,t1=signo*(j+1)*lt
   const [mx,mz]=L((s0+s1)/2,(t0+t1)/2)
   if(!dentro(mx,mz))continue
   const alero=K.altura(mx,mz)+4.75,cima=alero+(n?2.3:1.6)
   const esq=[L(s0,t0),L(s1,t0),L(s1,t1),L(s0,t1)]
   for(let k=0;k<4;k++){
    const p0=esq[k],p1=esq[(k+1)%4]
    K.cara('solid',[[p0[0],alero,p0[1]],[p1[0],alero,p1[1]],[mx,cima,mz]],k%2?'#7f8587':'#5f6567',[mx,alero-4,mz])
   }
   if(n===2)K.caja('solid','#c6c9c6',mx,cima-.1,mz,1,.35,1,atan2(dz,dx))
  }
  yield
 }
 // Marquesina plegada en V sobre el frente occidental. Dos tramos siguen
 // el retranqueo catastral: el norte escalonado y el muro principal.
 for(const [m0,m1,o0] of [[[1382.5,12575],[1384.2,12593.6],-1.2],[[1388,12594.2],[1385.5,12619.3],-.3]]){
  const lm=hypot(m1[0]-m0[0],m1[1]-m0[1]),ex=(m1[0]-m0[0])/lm,ez=(m1[1]-m0[1])/lm
  let ox=-ez,oz=ex
  if(ox*(cx-m0[0])+oz*(cz-m0[1])>0){ox=-ox;oz=-oz}
  const Pm=(s,o)=>[m0[0]+ex*s+ox*o,m0[1]+ez*s+oz*o]
  const pts=(s,o,y)=>{const [x,z]=Pm(s,o);return [x,y,z]}
  const NV=max(1,Math.round(lm/2.4)),wv=lm/NV
  const yb=s=>K.altura(...Pm(s,.5))
  for(let k=0;k<NV;k++){
   const s0=k*wv,s1=s0+wv,sm=s0+wv/2
   const alto0=yb(s0)+5.05,alto1=yb(s1)+5.05,valle=yb(sm)+4.15
   K.cara('solid',[pts(s0,o0,alto0),pts(s0,4.6,alto0),pts(sm,4.6,valle),pts(sm,o0,valle)],'#e2b53b',pts(sm,2,valle-3))
   K.cara('solid',[pts(sm,o0,valle),pts(sm,4.6,valle),pts(s1,4.6,alto1),pts(s1,o0,alto1)],'#e2b53b',pts(sm,2,valle-3))
   if(n){
    K.cara('solid',[pts(s0,4.6,alto0),pts(sm,4.6,valle),pts(s1,4.6,alto1)],'#c99a2c',pts(sm,2,alto0))
    if(n===2&&k%3===1)K.vara('steel','#5f6366',pts(sm,.3,valle-.05),pts(sm,4.4,valle-.05),.05,.05,4)
   }
  }
 }
 // Letrero distrital y franjas de avisos bajo la marquesina, sobre el muro principal.
 const m0=[1388,12594.2],m1=[1385.5,12619.3]
 const g=K.marco(m0,m1,[cx,cz])
 if(n){
  const sc=g.l*.5,q0=g.punto(sc,0),y=K.altura(q0[0],q0[2])
  if(mats?.rotulosVeinteJulio){
   g.rect('solid',sc-3.95,sc+3.95,y+2.55,y+4.0,.12,'#1b3f78')
   g.lamina('rotulosVeinteJulio',sc-3.8,sc+3.8,y+2.62,y+3.92,.16,[0,.5,1,.5,1,1,0,1])
  }else g.rect('solid',sc-3.8,sc+3.8,y+2.62,y+3.92,.16,'#1f4f93')
  for(const [s0,s1,c] of [[.8,7.2,'#c8463b'],[17.8,24.4,'#e1b635']]){
   const q1=g.punto((s0+s1)/2,0),yy=K.altura(q1[0],q1[2])
   g.rect('solid',s0,s1,yy+3.0,yy+3.7,.14,c)
  }
 }
 yield
}

// Plaza Ferial: cuatro tramos escalonados con la pendiente, locales de
// ladrillo, franja blanca y cubierta clara a dos aguas por tramo.
function* ferial(K,anillo,n){
 const q=exterior(anillo)
 // Lados largos: el de mayor longitud define el eje del edificio.
 let i0=0
 for(let i=0;i<q.length;i++){
  const a=q[i],p=q[(i+1)%q.length],b=q[(i0+1)%q.length]
  if(hypot(p[0]-a[0],p[1]-a[1])>hypot(b[0]-q[i0][0],b[1]-q[i0][1]))i0=i
 }
 const a=q[i0],p=q[(i0+1)%q.length],l=hypot(p[0]-a[0],p[1]-a[1])
 const dx=(p[0]-a[0])/l,dz=(p[1]-a[1])/l
 // Ancho hacia el interior del anillo exterior.
 const ix=dz,iz=-dx
 const ancho=max(...q.map(([x,z])=>(x-a[0])*ix+(z-a[1])*iz))
 const L=(s,t)=>[a[0]+dx*s+ix*t,a[1]+dz*s+iz*t]
 // Cuatro tramos escalonados. Cada uno tiene locales de ladrillo en planta
 // baja, mezanine con antepecho crema y ventanas verdes, y una cubierta curva
 // clara sobre columnas, con el intradós oscuro y una ranura de luz entre el
 // antepecho y el alero (fotos de calle de marzo de 2025 y satélite).
 const N=4,tramo=l/N
 for(let k=0;k<N;k++){
  const s0=k*tramo,s1=s0+tramo
  const pie=max(...[L(s0,0),L(s1,0),L(s0,ancho),L(s1,ancho)].map(v=>K.altura(...v)))
  const baja=pie+3.5,mezanine=pie+6.4,alero=pie+8.1,cumbre=alero+2.1,vuelo=2.2
  const caja=[L(s0,0),L(s1,0),L(s1,ancho),L(s0,ancho)]
  K.paredes('clay',caja,v=>K.suelo(v),baja,'#e0b39f')
  K.paredes('solid',caja,baja,mezanine,'#e2dccd')
  K.tapa('solid',caja,mezanine,'#9a9890')
  const pt=([x,z],y)=>[x,y,z],centro=y=>pt(L((s0+s1)/2,ancho/2),y)
  // Losa del mezanine en voladizo de 1,4 m sobre los locales.
  for(const [t0,t1] of [[-1.4,0],[ancho,ancho+1.4]]){
   const q=[L(s0,t0),L(s1,t0),L(s1,t1),L(s0,t1)]
   K.tapa('solid',q,baja,'#bcb6aa',false)
   K.tapa('solid',q,baja+.3,'#c9c3b7')
   const borde=t0<0?t0:t1
   K.pared('solid',L(s0,borde),L(s1,borde),baja,baja+.3,'#d2ccbf',L((s0+s1)/2,ancho/2))
  }
  // Bóveda rebajada en seis franjas por faldón, con intradós oscuro.
  const R=n===2?6:n?4:2,T=t=>-vuelo+(ancho+2*vuelo)*t,Y=t=>alero+(cumbre-alero)*sin(PI*t)
  for(let r=0;r<R*2;r++){
   const ta=r/(R*2),tb=(r+1)/(R*2)
   const q=[pt(L(s0,T(ta)),Y(ta)),pt(L(s1,T(ta)),Y(ta)),pt(L(s1,T(tb)),Y(tb)),pt(L(s0,T(tb)),Y(tb))]
   K.cara('solid',q,r%2?'#ecebe6':'#e3e2dc',centro(alero-8))
   // Intradós 12 cm por debajo, para que no compita con la cara superior.
   K.cara('solid',q.map(([x,y,z])=>[x,y-.12,z]).reverse(),'#4b4a47',centro(cumbre+8))
  }
  // Testeros del arco separados unos centímetros del tramo vecino.
  if(n)for(const s of [s0+.03,s1-.03])for(let r=0;r<R*2;r++){
   const ta=r/(R*2),tb=(r+1)/(R*2)
   K.cara('solid',[pt(L(s,T(ta)),Y(ta)),pt(L(s,T(tb)),Y(tb)),pt(L(s,T(tb)),Y(tb)-.35),pt(L(s,T(ta)),Y(ta)-.35)],'#d6d5cf',pt(L((s0+s1)/2,ancho/2),Y(ta)))
  }
  if(n){
   // Columnas entre el antepecho y el alero.
   const C=max(2,Math.round(tramo/7))
   for(const t of [-.9,ancho+.9])for(let c=0;c<=C;c++){
    const [x,z]=L(s0+.4+(tramo-.8)*c/C,t)
    K.vara('solid','#cfc9bd',[x,baja+.3,z],[x,alero+.05,z],.2,.2,n===2?8:5)
   }
   for(const t of [0,ancho]){
    const f=K.marco(L(s0,t),L(s1,t),L((s0+s1)/2,ancho/2))
    // Friso de ventanas verdes en el antepecho del mezanine.
    const W=max(1,floor(f.l/1.6))
    for(let j=0;j<W;j++){
     const s=f.l*(j+.5)/W
     f.rect('glass',s-.45,s+.45,baja+1.1,baja+1.8,.02,'#5f8a6a')
    }
    f.rect('solid',-.05,f.l+.05,mezanine-.35,mezanine,.06,'#efeae0')
    // Locales hacia la Carrera 5A y hacia el Portal, con machones de ladrillo.
    const M=floor(f.l/3.4)
    for(let j=0;j<M;j++){
     const s=f.l*(j+.5)/M,w=f.l/M*.82,y=K.altura(...[f.punto(s,0)[0],f.punto(s,0)[2]])
     const abierto=(j+k)%3!==0
     f.rect(abierto?'solid':'steel',s-w/2,s+w/2,y,y+2.75,.03,abierto?'#2b2724':'#8f9396')
     if(abierto&&n===2)mercancia(f,s,w,y,j*7+k*13+(t?5:0))
     f.rect('solid',s-w/2,s+w/2,y+2.85,y+3.25,.07,avisos[(j+k*3)%avisos.length])
     if(n===2&&!abierto)for(let r=1;r<9;r++)f.rect('solid',s-w/2,s+w/2,y+r*.3,y+r*.3+.025,.05,'#6b6f72')
    }
    if(n===2)yield
   }
  }
  yield
 }
}

// Mercancía de un local abierto de la Plaza Ferial (foto 30A Sur 45 Cra 5A, mar.
// 2025, y foto de ago. 2021): ropa colgada en la boca del local, maniquíes o
// percheros al frente y, en algunos, un estante de calzado. Colores de la ropa
// observada: negro, blanco, rosados, rojo, verde azulado, gris, azul oscuro y
// beige. Cada local varía en mezcla y disposición; no lleva rótulos.
const ropa=['#1d1d20','#e8e6e1','#e3a1b4','#b5323a','#3e8c8a','#8b8e92','#2b3a5c','#c8b08c','#f0c8d2','#5a4a52']
function mercancia(f,s,w,y,h){
 // Zancada coprima con las diez tintas: prendas vecinas nunca repiten color.
 const paso=[1,3,7,9][(h>>2)%4],tono=i=>ropa[(h*5+i*paso)%ropa.length]
 // Prendas colgadas de un riel bajo el dintel, de largos distintos.
 const N=4+h%2
 for(let i=0;i<N;i++){
  const ds=-w*.38+w*.76*(i+.5)/N,largo=.62+((h+i*7)%4)*.12
  f.caja(s+ds,y+2.2-largo,.14,w*.76/N*.82,largo,.12,tono(i))
 }
 const variante=h%3
 if(variante===0){
  // Dos maniquíes: pantalón y blusa.
  for(const d of [-.24,.24]){
   const i=d<0?1:2
   f.caja(s+d*w,y,.42,.26,.92,.2,i===1?'#2b3a5c':'#1d1d20')
   f.caja(s+d*w,y+.92,.42,.38,.58,.24,tono(i+3))
   f.caja(s+d*w,y+1.5,.42,.12,.2,.12,'#d9c2a8')
  }
 }else if(variante===1){
  // Perchero bajo al frente con prendas apretadas.
  f.caja(s,y+1.45,.5,w*.6,.04,.04,'#6b6f72')
  for(const d of [-.24,.24])f.caja(s+d*w,y,.5,.04,1.45,.04,'#6b6f72')
  for(let i=0;i<5;i++)f.caja(s-w*.22+w*.11*i,y+1.43-(.75+(i%2)*.15),.5,w*.09,.75+(i%2)*.15,.22,tono(i+5))
 }else{
  // Estante de calzado a un lado y una prenda en maniquí al otro.
  const e=s-w*.27
  f.caja(e,y,.3,w*.3,1.55,.35,'#b08a5a')
  for(let r=0;r<3;r++)f.caja(e,y+.3+r*.42,.5,w*.26,.16,.1,r===1?'#e8e6e1':tono(r+1))
  f.caja(s+w*.27,y,.42,.26,.92,.2,'#1d1d20')
  f.caja(s+w*.27,y+.92,.42,.38,.58,.24,tono(6))
 }
}

// Casas de la Carrera 5A: locales con persiana, rejas, tanques y medianeras.
const pañetes=['#8d949b','#d9cfb8','#a9c3c8','#c9a9a2','#e1dccd','#9fb08a']
const avisos=['#c8463b','#1f5aa6','#e1b635','#2f8a4e','#e9e6df','#7a3d8f']
function* casa(K,anillo,plantas,id,calle,n,estilo={}){
 const limpio=anillo.filter((p,i,a)=>hypot(p[0]-a[(i+a.length-1)%a.length][0],p[1]-a[(i+a.length-1)%a.length][1])>.05)
 if(limpio.length<3)return
 const q=exterior(limpio),semilla=id%97
 plantas=estilo.plantas??plantas
 // Fachada: el lado cuya normal exterior mira a la calle y está más cerca.
 const elegir=calle=>{
  let frente,mejor=Infinity
  for(let i=0;i<q.length;i++){
   const a=q[i],p=q[(i+1)%q.length],l=hypot(p[0]-a[0],p[1]-a[1])
   if(l<1.6)continue
   const mx=(a[0]+p[0])/2,mz=(a[1]+p[1])/2,dx=(p[0]-a[0])/l,dz=(p[1]-a[1])/l
   const mira=(-dz)*(calle[0]-mx)+dx*(calle[1]-mz)
   const d=hypot(calle[0]-mx,calle[1]-mz)+(mira<0?40:0)
   if(d<mejor){mejor=d;frente=[a,p]}
  }
  return frente
 }
 const frente=elegir(calle)
 const otros=(estilo.calles??[]).map(elegir).filter(f=>f&&f[0]!==frente?.[0])
 const H=max(2.9,plantas*2.75)
 const techo=max(...q.map(p=>K.altura(...p)))+H-.25
 const obra=estilo.obra??semilla%3===0
 const color=estilo.color??(semilla%4===0?'#ecd6c8':pañetes[semilla%pañetes.length])
 for(let i=0;i<q.length;i++){
  const a=q[i],p=q[(i+1)%q.length],esFrente=frente&&a===frente[0]||otros.some(f=>f[0]===a)
  K.pared(estilo.material??(esFrente&&semilla%4?'solid':'clay'),a,p,x=>K.suelo(x),techo,esFrente?color:estilo.lateral??'#ecd6c8',K.adentro(a,p))
 }
 K.tapa('solid',q,techo,estilo.cubierta??['#a9a59d','#8f8a82','#b98a70','#9c9890','#c0a08a'][semilla%5])
 yield
 if(!frente)return
 // Planta parcial sobre la cubierta, retirada de la fachada (cuarta planta de
 // ladrillo del edificio azul, foto ago. 2025 frente al SuperCADE, rumbo 320).
 if(estilo.cuarta&&n){
  const [a0,p0]=frente,lf=hypot(p0[0]-a0[0],p0[1]-a0[1]),ux=(p0[0]-a0[0])/lf,uz=(p0[1]-a0[1])/lf
  const [ix,iz]=K.adentro(a0,p0),sg=Math.sign((ix-a0[0])*(-uz)+(iz-a0[1])*ux)||1
  const fondo=pt=>((pt[0]-a0[0])*(-uz)+(pt[1]-a0[1])*ux)*sg
  const {retiro,alto,color}=estilo.cuarta,r=[]
  for(let i=0;i<q.length;i++){
   const A=q[i],B=q[(i+1)%q.length],da=fondo(A)-retiro,db=fondo(B)-retiro
   if(da>=0)r.push(A)
   if(da*db<0){const t=da/(da-db);r.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])}
  }
  if(r.length>=3){
   const Q=K.paredes('clay',r,techo-.05,techo+alto,color)
   K.tapa('cement',Q,techo+alto,'#9c9890')
   // Dos ventanas pequeñas hacia la calle en el muro retirado.
   for(let i=0;i<Q.length;i++){
    const A=Q[i],B=Q[(i+1)%Q.length]
    if(Math.abs(fondo(A)-retiro)>.05||Math.abs(fondo(B)-retiro)>.05||hypot(B[0]-A[0],B[1]-A[1])<3)continue
    const g=K.marco(A,B,K.adentro(A,B)),L=g.l
    for(const s of [L*.3,L*.7]){g.rect('solid',s-.62,s+.62,techo+.75,techo+2.05,.03,'#e8e6e0');g.rect('glass',s-.55,s+.55,techo+.82,techo+1.98,.05,vidrio)}
   }
  }
  yield
 }
 for(const fr of [frente,...otros])yield* fachadaCasa(K,fr,plantas,semilla,techo,obra,n,estilo)
}
// Decoración de una fachada de casa: locales, ventanas, voladizos y remates.
function* fachadaCasa(K,frente,plantas,semilla,techo,obra,n,estilo){
 const f=K.marco(frente[0],frente[1],K.adentro(...frente)),l=f.l
 const y=K.altura(...[f.punto(l/2,0)[0],f.punto(l/2,0)[2]])+.04
 if(n){
  // Planta baja: local con persiana o puerta de reja, y franja de aviso.
  const local=estilo.local??semilla%5!==0
  if(estilo.grafiti)pañosGrafiti(f,.3,l-.3,s=>K.altura(...[f.punto(s,0)[0],f.punto(s,0)[2]]),.2,3.1,.04,semilla,n)
  else if(estilo.bahias){
   // Locales por crujías de unos 4 m, con persiana o vitrina y aviso propio.
   const M=max(1,Math.round(l/4))
   for(let j=0;j<M;j++){
    const s0=l*j/M+.25,s1=l*(j+1)/M-.25,abierto=(j+semilla)%3!==0
    f.rect(abierto?'solid':'steel',s0,s1,y,y+2.55,.03,abierto?'#2b2724':'#8f9396')
    if(abierto&&n===2)f.rect('glass',s0+.15,s1-.15,y+.9,y+2.3,.05,vidrio)
    if(!abierto&&n===2)for(let r=1;r<9;r++)f.rect('solid',s0,s1,y+r*.28,y+r*.28+.025,.05,'#6b6f72')
    f.rect('solid',s0-.1,s1+.1,y+2.6,y+3.1,.09,estilo.aviso??avisos[(j+semilla)%avisos.length])
   }
  }else if(local){
   const w=min(l-.6,max(2.2,l*.72))
   f.rect('steel',.3,.3+w,y,y+2.55,.03,semilla%2?'#8f9396':'#5f6b74')
   if(n===2)for(let r=1;r<9;r++)f.rect('solid',.3,.3+w,y+r*.28,y+r*.28+.025,.05,'#6b6f72')
   f.rect('solid',.2,.4+w,y+2.6,y+3.15,.09,avisos[semilla%avisos.length])
   if(l-w>1.4)f.rect('solid',l-1.15,l-.3,y,y+2.2,.03,'#e8e6e0')
  }else{
   f.rect('solid',l*.12,l*.12+1.05,y,y+2.2,.03,'#e8e6e0')
   if(l>3.2)f.rect('glass',l*.45,l*.45+min(2,l*.4),y+.9,y+2.1,.02,vidrio)
  }
  if(n===2&&!estilo.bahias&&!estilo.grafiti){
   const s0=local?.3:l*.12,ws=local?min(l-.6,max(2.2,l*.72)):1.05
   if(!local)for(let k=1;k<6;k++)f.rect('solid',s0+k*ws/6-.02,s0+k*ws/6+.02,y+.2,y+2.1,.06,hierro)
  }
  // Pisos altos con ventanas y rejas blancas, voladizo en la segunda planta.
  for(let piso=1;piso<plantas;piso++){
   const yy=y+piso*2.75+.75
   if(yy+1.3>techo)break
   // Balcón corrido con baranda blanca (edificio azul de la Calle 30C Sur).
   if(estilo.balcones&&piso<3){
    f.caja(l/2,yy-.85,.45,l-.5,.14,.9,'#ecebe5')
    f.caja(l/2,yy-.71,.86,l-.5,.95,.06,'#f3f2ee')
   }
   // Friso de rombos oscuros sobre blanco en la planta alta.
   if(estilo.rombos&&piso===plantas-1){
    const R=max(2,Math.round(l/1.4))
    for(let k=0;k<R;k++){
     const s=l*(k+.5)/R,r=l/R*.42,yc=yy+1.5
     f.tri('solid',[[s-r,yc],[s,yc-.18],[s+r,yc]],.04,'#2f5f48')
     f.tri('solid',[[s-r,yc],[s+r,yc],[s,yc+.18]],.04,'#2f5f48')
    }
   }
   const N=estilo.ventanas?max(1,Math.round(l/3.2)):l>6?2:1
   for(let k=0;k<N;k++){
    const w=min(2.1,l/N*.62),s=l*(k+.5)/N
    f.rect('solid',s-w/2-.08,s+w/2+.08,yy-.1,yy+1.3,.03,'#e8e6e0')
    f.rect('glass',s-w/2,s+w/2,yy,yy+1.2,.05,vidrio)
    if(n===2){
     for(let r=1;r<5;r++)f.rect('solid',s-w/2+r*w/5-.018,s-w/2+r*w/5+.018,yy,yy+1.2,.08,'#f1efe9')
     f.rect('solid',s-w/2,s+w/2,yy+.58,yy+.62,.08,'#f1efe9')
    }
   }
   if(piso===1&&semilla%2&&!estilo.balcones)f.caja(l/2,y+2.75-.05,.45,l-.1,.15,.9,'#c9c5bb')
  }
  if(estilo.alero)f.rect('solid',-.05,l+.05,techo-.45,techo,.12,estilo.alero)
  if(obra&&n===2){
   // Calado de ladrillo y varillas de la planta siguiente.
   f.rect('solid',l*.2,l*.8,techo-1.1,techo-.35,.03,'#7a4636')
   for(let s=.4;s<l;s+=l/4){
    const t=f.punto(s,0,-.25)
    K.vara('steel','#5a4b40',[t[0],techo,t[2]],[t[0],techo+.9,t[2]],.02,.02,3)
   }
  }
 }
 if(n===2&&semilla%2===0){
  const t=f.punto(l*.7,0,-2.2)
  K.vara('solid','#2b2b2b',[t[0],techo,t[2]],[t[0],techo+1.2,t[2]],.55,.55,8)
 }
 yield
}

// Grafiti: paños superpuestos con figuras redondas y trazos oscuros, sin
// texto, como los murales del muro de la Carrera 5A (fotos de calle, marzo de 2025).
// Paleta apagada del mural real (foto 30A Sur 65 y 67, mar. 2025): grises, negros,
// violetas y azules desaturados, con rostros realistas en grisalla y algún
// toque de color; no paños planos saturados.
const tintasGrafiti=['#5b5566','#8b8796','#34323a','#6d5a7a','#4f6680','#aaa49b','#26252b','#7c6f84','#5a6a60','#9b6a72']
const pielGrafiti=['#bdb7b0','#938d88','#d4cfc8','#76706d']
function pañosGrafiti(f,s0,s1,suelo,y0,y1,o,semilla,n){
 let s=s0,i=semilla
 const N=n===2?10:6
 while(s<s1-.3){
  // Fondos de color solapados, de alto y ancho variables, sin juntas.
  const w=1.3+((i*37)%23)/10,e=min(s1,s+w),base=suelo((s+e)/2),c=(s+e)/2
  const a=base+y0+(i%2?((i*5)%4)/10:0),b=base+y1-((i*7)%5)/10,h=b-a
  // Los fondos alternan 6 mm de separación para no ser coplanares donde se solapan.
  const p=o+(i%2?.006:0)
  f.rect('solid',max(s0,s-.3),e,a,b,p,tintasGrafiti[i%10])
  if(n){
   const tipo=i%4,r=min(w,h)
   if(tipo===0){
    // Rostro de mural: cabello oscuro detrás de un óvalo de piel y ojos.
    f.arco('solid',c,a+h*.56,0,r*.4,p+.016,'#2b2420',N,0,2*PI)
    f.arco('solid',c,a+h*.5,0,r*.31,p+.026,pielGrafiti[i%4],N,0,2*PI)
    if(n===2)for(const d of [-.1,.1])f.rect('solid',c+d*r-.05,c+d*r+.05,a+h*.55,a+h*.59,p+.036,'#1e1e22')
   }else if(tipo===1){
    // Letras inclinadas en trazos gruesos.
    const L=3,ancho=(e-s-.3)/L
    for(let j=0;j<L;j++){
     const x0=s+.15+j*ancho,x1=x0+ancho*.55,inc=ancho*.35
     const q=[[x0,a+.25],[x1,a+.25],[x1+inc,b-.3],[x0+inc,b-.3]]
     f.tri('solid',[q[0],q[1],q[2]],p+.016,tintasGrafiti[(i+j+3)%10])
     f.tri('solid',[q[0],q[2],q[3]],p+.016,tintasGrafiti[(i+j+3)%10])
    }
   }else if(tipo===2){
    // Burbuja grande con contorno oscuro.
    if(n===2)f.arco('solid',c,(a+b)/2,r*.4,r*.46,p+.026,'#1e1e22',N,0,2*PI)
    f.arco('solid',c,(a+b)/2,0,r*.4,p+.016,tintasGrafiti[(i+5)%10],N,0,2*PI)
   }else{
    // Franjas diagonales.
    for(let j=0;j<2;j++){
     const y=a+h*(.25+j*.35)
     f.tri('solid',[[s+.1,y],[e-.1,y+.5],[e-.1,y+.8]],p+.016,tintasGrafiti[(i+j+6)%10])
     f.tri('solid',[[s+.1,y],[e-.1,y+.8],[s+.1,y+.3]],p+.016,tintasGrafiti[(i+j+6)%10])
    }
   }
  }
  s=e;i++
 }
}

// Gradas largas: andén alto con cintas de ladrillo, bordillo hacia la calzada,
// cinco peldaños, pretiles en los extremos y pasamanos de dos barras. Las
// cotas salen de nivelesGradas, la misma función del piso del peatón.
function* gradasCalle(K,n,id){
 const {u0,huella,N,v0,v1,pretil,grueso}=gradasLargas
 const paso=n?2.5:6,Nv=Math.ceil((v1-v0)/paso)
 const ladrillo='#e3b9a8',canto='#c9a090',anden='#c9d4e2'
 const Q=(u,v,y)=>{const [x,z]=P(u,v);return [x,y,z]}
 const T=(u,v)=>K.altura(...P(u,v))
 const columnas=S=>[[u0,S.a,S.alto],...Array.from({length:N-1},(_,i)=>[S.a+i*huella,S.a+(i+1)*huella,S.alto-(i+1)*S.paso])]
 for(let j=0;j<Nv;j++){
  const va=v0+(v1-v0)*j/Nv,vb=v0+(v1-v0)*(j+1)/Nv,vm=(va+vb)/2
  if(celdaDe(...P(bordeAnden(vm),vm))!==id)continue
  // El borde del andén y los peldaños cambian de u a lo largo: cada pieza
  // une la sección va (A) con la vb (B).
  const A=nivelesGradas(va,K.altura),B=nivelesGradas(vb,K.altura)
  const ref=(u,y)=>Q(u,vm,y)
  // Andén alto.
  const tiras=n?[[S=>u0,S=>u0+.45,ladrillo],[S=>u0+.45,S=>S.a-.45,anden],[S=>S.a-.45,S=>S.a,ladrillo]]:[[S=>u0,S=>S.a,anden]]
  for(const [ia,ib,c] of tiras)K.cara(c===anden?'paving':pisoLadrillo,[Q(ia(A),va,A.alto),Q(ib(A),va,A.alto),Q(ib(B),vb,B.alto),Q(ia(B),vb,B.alto)],c,ref((ia(A)+ib(A))/2,A.alto-3))
  // Bordillo hacia la calzada.
  K.cara('cement',[Q(u0,va,T(u0,va)-.08),Q(u0,vb,T(u0,vb)-.08),Q(u0,vb,B.alto),Q(u0,va,A.alto)],'#9d988e',ref(u0+1,A.alto-.1))
  // Contrahuellas y huellas.
  for(let i=1;i<=N;i++){
   const ua=A.a+(i-1)*huella,ub=B.a+(i-1)*huella
   const ya=A.alto-(i-1)*A.paso,yb=B.alto-(i-1)*B.paso
   const za=i<N?A.alto-i*A.paso:T(ua,va)-.06,zb=i<N?B.alto-i*B.paso:T(ub,vb)-.06
   K.cara(pisoLadrillo,[Q(ua,va,za),Q(ub,vb,zb),Q(ub,vb,yb),Q(ua,va,ya)],canto,ref((ua+ub)/2-1,ya-.05))
   if(i<N)K.cara(pisoLadrillo,[Q(ua,va,za),Q(ua+huella,va,za),Q(ub+huella,vb,zb),Q(ub,vb,zb)],i%2?ladrillo:'#dcae9b',ref((ua+ub)/2+huella/2,za-3))
  }
  // Testeros en los extremos y pretiles de ladrillo.
  for(const [v,signo,S] of [[v0,-1,A],[v1,1,B]]){
   if(Math.abs(v-(signo<0?va:vb))>1e-6)continue
   for(const [ua,ub,y] of columnas(S)){
    K.cara(pisoLadrillo,[Q(ua,v,T(ua,v)-.06),Q(ub,v,T(ub,v)-.06),Q(ub,v,y),Q(ua,v,y)],canto,Q((ua+ub)/2,v-signo,y-.2))
    const p0=max(ua,pretil)
    if(ub<=p0)continue
    const [x,z]=P((p0+ub)/2,v+signo*grueso/2),giro=atan2(UX[1],UX[0])
    K.caja('clay','#c98f78',x,min(T(p0,v),T(ub,v))-.05,z,ub-p0,y+.45-min(T(p0,v),T(ub,v))+.05,grueso,giro)
    if(n)K.caja('cement','#c9c3b5',x,y+.45,z,ub-p0+.04,.06,grueso+.06,giro)
   }
  }
 }
 yield
 // Pasamanos: postes y dos barras que siguen la pendiente de los peldaños.
 for(const s of solidosLineales)if(s.tipo==='pasamanos'&&s.celda===id){
  const v=s.v,S=nivelesGradas(v,K.altura),{a,fin}=S
  const tramos=[[a-.5,S.alto],[a,S.alto],[fin,T(fin,v)],[fin+.3,T(fin+.3,v)]]
  for(const h of n?[.92,.48]:[.92])for(let k=0;k<tramos.length-1;k++){
   const [ua,ya]=tramos[k],[ub,yb]=tramos[k+1]
   K.vara('steel','#2a2c2e',Q(ua,v,ya+h),Q(ub,v,yb+h),.025,.025,n===2?6:4)
  }
  // Poste central en el centro de la tercera huella.
  for(const [u,y] of [tramos[0],[a+2.5*huella,S.alto-3*S.paso],tramos[3]])
   K.vara('steel','#2a2c2e',Q(u,v,y),Q(u,v,y+.95),.03,.03,n===2?6:4)
 }
 yield
}

// Explanada de ladrillo con franjas grises en diagonal frente a la Plaza Ferial
// y el SuperCADE (fotos de calle de marzo y agosto de 2025, satélite). Va desde la
// línea de fachada, común a la Plaza Ferial, al predio 2220209720 y al lote del
// Portal, hasta el borde del andén de la Carrera 5A: 2,6 m desde la calzada de
// la vía del juego, justo detrás de su andén de 2,57 m. Ese borde es una recta.
// La losa gris queda a 0,20 m y los rombos de ladrillo a 0,25 m, por encima
// de la senda de la zona 6 que el juego dibuja a 0,16 m. Es pisable a 0,23 m
// (cotaExplanada, la misma del apoyo de los muebles), con un escalón de esa
// altura desde el andén del juego, y sube por el zócalo de la Plaza Ferial.
const ferialO=[1291.7,13037.2],ferialS=[-.3665,.9304],ferialN=[-.9304,-.3665]
export const explanada={t1:207,w0:.05,borde:[13.84,.00365],alto:.2,rombo:.25,D:8,banda:.45}
const Ex=(t,w)=>[ferialO[0]+ferialS[0]*t+ferialN[0]*w,ferialO[1]+ferialS[1]*t+ferialN[1]*w]
export {Ex as puntoExplanada}
export const tvExplanada=(x,z)=>[(x-ferialO[0])*ferialS[0]+(z-ferialO[1])*ferialS[1],(x-ferialO[0])*ferialN[0]+(z-ferialO[1])*ferialN[1]]
// Desvío lateral respecto del eje de la Carrera 5A (positivo al sureste).
export function desvioEje(x,z){
 let mejor=null
 for(let k=0;k<eje.length-1;k++){
  const [a,b]=[eje[k],eje[k+1]],l=hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
  const t=max(0,min(l,(x-a[0])*dx+(z-a[1])*dz)),d=hypot(x-a[0]-dx*t,z-a[1]-dz*t)
  if(!mejor||d<mejor[0])mejor=[d,(x-a[0])*dz-(z-a[1])*dx]
 }
 return mejor[1]
}
// Ancho de la explanada hasta el borde del andén.
const anchoExplanada=t=>explanada.borde[0]+explanada.borde[1]*t
const nudosExplanada=[0,explanada.t1]
export const contornoExplanada=[...nudosExplanada.map(t=>[t,explanada.w0]),...nudosExplanada.slice().reverse().map(t=>[t,anchoExplanada(t)])]
export function enExplanada(x,z){
 const [t,w]=tvExplanada(x,z)
 return t>=0&&t<=explanada.t1&&w>=explanada.w0&&w<=anchoExplanada(t)
}
// Zócalo de la Plaza Ferial (foto 30A Sur 67, mar. 2025, rumbo 130): peldaños de
// ladrillo corridos a lo largo de su frente (t de 0 a 104,8 m en el catastro),
// entre la explanada y la línea de fachada. Tres contrahuellas de 0,13 m y
// huellas de 0,35 m; el rellano llega a la fachada. Alturas estimadas en la toma.
export const zocaloFerial={t0:.6,t1:104.2,peldaños:[1.45,1.1,.75],contrahuella:.13}
// Cota pisable sobre el relieve en la explanada (o null fuera): la del apoyo de
// los muebles y, en el zócalo, la de cada peldaño.
export function cotaExplanada(x,z){
 if(!enExplanada(x,z))return null
 const [t,w]=tvExplanada(x,z),base=explanada.alto+.03,{t0,t1,peldaños,contrahuella}=zocaloFerial
 if(t<t0||t>t1)return base
 let k=0
 for(const borde of peldaños)if(w<borde)k++
 return base+k*contrahuella
}
// Recorte de un polígono convexo o no por un semiplano a·p ≤ c.
function cortar(poli,ax,aw,c){
 const r=[]
 for(let i=0;i<poli.length;i++){
  const p=poli[i],q=poli[(i+1)%poli.length],dp=ax*p[0]+aw*p[1]-c,dq=ax*q[0]+aw*q[1]-c
  if(dp<=0)r.push(p)
  if(dp*dq<0){const k=dp/(dp-dq);r.push([p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k])}
 }
 return r
}
// Recorta contra el tramo [ta,tb] de la explanada, que es convexo.
function recorteExplanada(poli,ta,tb){
 const wa=anchoExplanada(ta),wb=anchoExplanada(tb),{w0}=explanada
 let r=cortar(poli,-1,0,-ta)
 r=cortar(r,1,0,tb)
 r=cortar(r,0,-1,-w0)
 // Borde del andén: w ≤ wa+(wb−wa)(t−ta)/(tb−ta).
 const m=(wb-wa)/(tb-ta)
 return r.length?cortar(r,-m,1,wa-m*ta):r
}
function* explanadaFerial(K,n,id){
 if(!n)return
 const {alto,rombo,D,banda}=explanada
 const Y=(t,w,h)=>{const [x,z]=Ex(t,w);return [x,K.altura(x,z)+h,z]}
 const aqui=(t,w)=>celdaDe(...Ex(t,w))===id
 // Abanico desde el centroide para seguir el relieve dentro de cada pieza.
 const pieza=(m,poli,h,c)=>{
  if(poli.length<3)return
  const ct=poli.reduce((s,p)=>s+p[0],0)/poli.length,cw=poli.reduce((s,p)=>s+p[1],0)/poli.length
  for(let i=0;i<poli.length;i++){
   const p=poli[i],q=poli[(i+1)%poli.length]
   K.cara(m,[Y(ct,cw,h),Y(...p,h),Y(...q,h)],c,Y(ct,cw,h-3))
  }
 }
 // Losa gris en piezas de 2,5 m a lo largo y tres franjas a lo ancho.
 const paso=n===2?2.5:5
 let k=0
 for(let s=0;s<nudosExplanada.length-1;s++){
  const ta=nudosExplanada[s],tb=nudosExplanada[s+1],M=Math.ceil((tb-ta)/paso)
  for(let i=0;i<M;i++){
   const t0=ta+(tb-ta)*i/M,t1=ta+(tb-ta)*(i+1)/M
   if(!aqui((t0+t1)/2,7))continue
   const w=t=>anchoExplanada(t)
   for(let f=0;f<3;f++){
    const a0=explanada.w0+(w(t0)-explanada.w0)*f/3,a1=explanada.w0+(w(t0)-explanada.w0)*(f+1)/3
    const b0=explanada.w0+(w(t1)-explanada.w0)*f/3,b1=explanada.w0+(w(t1)-explanada.w0)*(f+1)/3
    K.cara('cement',[Y(t0,a0,alto),Y(t1,b0,alto),Y(t1,b1,alto),Y(t0,a1,alto)],'#b9b6ae',Y((t0+t1)/2,(a0+a1)/2,alto-3))
   }
   // Canto hacia el andén.
   K.cara('cement',[Y(t0,w(t0),-.05),Y(t1,w(t1),-.05),Y(t1,w(t1),rombo),Y(t0,w(t0),rombo)],'#a9a59c',Y((t0+t1)/2,w(t0)-1,alto))
   if(++k%12===0)yield
  }
 }
 // Zócalo de la Plaza Ferial: huellas de ladrillo y contrahuellas de concreto.
 {
  const {t0,t1,peldaños,contrahuella}=zocaloFerial,base=explanada.alto+.035
  const bordes=[...peldaños,explanada.w0]
  for(let ta=t0;ta<t1-1e-6;ta+=paso){
   const tb=min(t1,ta+paso)
   if(!aqui((ta+tb)/2,1))continue
   for(let k=0;k<peldaños.length;k++){
    const wa=bordes[k],wb=bordes[k+1],y=base+(k+1)*contrahuella
    K.cara(pisoLadrillo,[Y(ta,wa,y),Y(tb,wa,y),Y(tb,wb,y),Y(ta,wb,y)],'#d9a990',Y((ta+tb)/2,(wa+wb)/2,y-3))
    K.cara('cement',[Y(ta,wa,y-contrahuella-.03),Y(tb,wa,y-contrahuella-.03),Y(tb,wa,y),Y(ta,wa,y)],'#857e74',Y((ta+tb)/2,wa+1,y))
   }
   if(++k%12===0)yield
  }
  for(const [t,signo] of [[t0,1],[t1,-1]])if(aqui(t+signo,1))for(let k=0;k<peldaños.length;k++){
   const wa=bordes[k],wb=bordes[k+1],y=base+(k+1)*contrahuella
   K.cara('cement',[Y(t,wa,base-.05),Y(t,wb,base-.05),Y(t,wb,y),Y(t,wa,y)],'#857e74',Y(t-signo,(wa+wb)/2,y))
  }
 }
 for(const [t,signo] of [[0,1],[explanada.t1,-1]])if(aqui(t+signo,7)){
  const w=anchoExplanada(t)
  K.cara('cement',[Y(t,explanada.w0,-.05),Y(t,w,-.05),Y(t,w,rombo),Y(t,explanada.w0,rombo)],'#a9a59c',Y(t+signo,w/2,alto))
 }
 yield
 // Rombos de ladrillo entre franjas grises a 45°: p = t + w y q = t − w.
 const b=banda/2*Math.SQRT2
 const i0=0,i1=Math.ceil((explanada.t1+20)/D),j0=Math.floor(-20/D),j1=Math.ceil(explanada.t1/D)
 k=0
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){
  const p0=i*D+b,p1=(i+1)*D-b,q0=j*D+b,q1=(j+1)*D-b
  const tw=(p,q)=>[(p+q)/2,(p-q)/2]
  const rombo0=[tw(p0,q0),tw(p1,q0),tw(p1,q1),tw(p0,q1)]
  const ct=(p0+p1+q0+q1)/4,cw=(p0+p1-q0-q1)/4
  if(ct<-D||ct>explanada.t1+D||!aqui(ct,7))continue
  for(let s=0;s<nudosExplanada.length-1;s++){
   const r=recorteExplanada(rombo0,nudosExplanada[s],nudosExplanada[s+1])
   if(r.length>=3){pieza(pisoLadrillo,r,rombo,'#e3b9a8');k++}
  }
  if(k>=14){k=0;yield}
 }
 yield
}

// Muro con grafiti de 2,9 m y malla eslabonada de 2 m encima, con postes y
// dos tensores. El lote de detrás es de tierra (satélite).
const muroAlto=2.9,mallaAlta=2
function* muroCalle(K,n,id){
 for(const s of solidosLineales)if(s.tipo==='muro'&&s.celda===id){
  const [a,b]=[s.a,s.b],dx=(b[0]-a[0])/s.largo,dz=(b[1]-a[1])/s.largo
  // La calle queda en (dz, −dx) del recorrido A → esquina → Calle 30C, el
  // mismo lado que el desvío positivo de sobreEje.
  const nx=dz,nz=-dx,e=.125
  const off=(p,o)=>[p[0]+nx*o,p[1]+nz*o]
  const calleA=off(a,e),calleB=off(b,e),loteA=off(a,-e),loteB=off(b,-e)
  const ref=off([(a[0]+b[0])/2,(a[1]+b[1])/2],-1)
  const sueloP=p=>K.suelo(p),arriba=p=>K.altura(...p)+muroAlto
  K.pared('cement',calleA,calleB,sueloP,arriba,'#b8b2a6',ref)
  K.pared('cement',loteA,loteB,sueloP,arriba,'#a39d92',off([(a[0]+b[0])/2,(a[1]+b[1])/2],1))
  const ya=K.altura(...a)+muroAlto,yb=K.altura(...b)+muroAlto
  K.cara('cement',[[calleA[0],ya,calleA[1]],[calleB[0],yb,calleB[1]],[loteB[0],yb,loteB[1]],[loteA[0],ya,loteA[1]]],'#8f8a80',[(a[0]+b[0])/2,ya-3,(a[1]+b[1])/2])
  if(s.inicio&&s.tramo===0||s.fin&&s.tramo===muroLote.length-2){
   const p=s.inicio&&s.tramo===0?a:b,q=s.inicio&&s.tramo===0?[a[0]-dx,a[1]-dz]:[b[0]+dx,b[1]+dz]
   K.pared('cement',off(p,e),off(p,-e),sueloP,arriba,'#a39d92',[2*p[0]-q[0],2*p[1]-q[1]])
  }
  if(n){
   const f=K.marco(calleA,calleB,ref)
   pañosGrafiti(f,.05,f.l-.05,t=>K.altura(...[f.punto(t,0)[0],f.punto(t,0)[2]]),.15,muroAlto-.1,.02,floor(s.x*7+s.z*3)%97,n)
  }
  // Malla eslabonada: postes cada 2 m, tensores y retícula fina.
  if(n){
   const M=max(1,Math.round(s.largo/2))
   for(let k=0;k<=M;k++){
    if(k===M&&!s.fin)continue
    const p=[a[0]+(b[0]-a[0])*k/M,a[1]+(b[1]-a[1])*k/M],y=K.altura(...p)+muroAlto
    K.vara('steel','#5f6366',[p[0],y-.1,p[1]],[p[0],y+mallaAlta,p[1]],.03,.03,n===2?6:4)
   }
   for(const h of [mallaAlta,mallaAlta*.5,.05])K.vara('steel','#6d7175',[a[0],ya+h,a[1]],[b[0],yb+h,b[1]],.012,.012,3)
   if(n===2){
    const R=Math.ceil(s.largo/.3)
    for(let k=0;k<=R;k++){
     const t=k/R,p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],y=K.altura(...p)+muroAlto
     const q0=[p[0]-dx*.012,y,p[1]-dz*.012],q1=[p[0]+dx*.012,y,p[1]+dz*.012]
     const malla=[q0,q1,[q1[0],y+mallaAlta,q1[2]],[q0[0],y+mallaAlta,q0[2]]]
     K.cara('steel',malla,'#7b8084',[p[0]+nx,y+1,p[1]+nz])
     K.cara('steel',malla.slice().reverse(),'#7b8084',[p[0]-nx,y+1,p[1]-nz])
    }
    for(let r=1;r<7;r++){
     const h=r*mallaAlta/7
     const fila=[[a[0],ya+h-.012,a[1]],[b[0],yb+h-.012,b[1]],[b[0],yb+h+.012,b[1]],[a[0],ya+h+.012,a[1]]]
     K.cara('steel',fila,'#7b8084',[(a[0]+b[0])/2+nx,(ya+yb)/2+h,(a[1]+b[1])/2+nz])
     K.cara('steel',fila.slice().reverse(),'#7b8084',[(a[0]+b[0])/2-nx,(ya+yb)/2+h,(a[1]+b[1])/2-nz])
    }
   }
  }
  yield
 }
}
// Suelo de tierra del lote, a 6 cm, en celdas de 2,5 m recortadas al contorno.
const loteVacio=[...muroLote,[1217.1,13076.7],[1231.7,13044.7],[1254.4,13054]]
export const contornoLote=loteVacio
function* loteTierra(K,n,id){
 if(!n)return
 const xs=loteVacio.map(p=>p[0]),zs=loteVacio.map(p=>p[1])
 const x0=min(...xs),x1=max(...xs),z0=min(...zs),z1=max(...zs),paso=2.5
 const dentro=([x,z])=>{
  let c=false
  for(let i=0,j=loteVacio.length-1;i<loteVacio.length;j=i++){
   const [xi,zi]=loteVacio[i],[xj,zj]=loteVacio[j]
   if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c
  }
  return c
 }
 // Lejos del muro: a 0,3 m o más de su eje, para no tocar sus caras.
 const libre=([x,z])=>{
  for(let k=0;k<muroLote.length-1;k++){
   const [a,b]=[muroLote[k],muroLote[k+1]],dx=b[0]-a[0],dz=b[1]-a[1],t=max(0,min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)))
   if(hypot(x-a[0]-dx*t,z-a[1]-dz*t)<.3)return false
  }
  return true
 }
 let k=0
 for(let x=x0;x<x1;x+=paso)for(let z=z0;z<z1;z+=paso){
  const q=[[x,z],[x+paso,z],[x+paso,z+paso],[x,z+paso]]
  if(!q.every(p=>dentro(p)&&libre(p))||celdaDe(x+paso/2,z+paso/2)!==id)continue
  K.cara('cement',q.map(([x,z])=>[x,K.altura(x,z)+.06,z]),(floor(x/paso)+floor(z/paso))%2?'#a8916f':'#9f8866',[x+1,K.altura(x,z)-3,z+1])
  if(++k%40===0)yield
 }
}

// Mobiliario de calle.
// Altura del apoyo de un mueble sobre el terreno: andén alto, peldaño o explanada.
export function apoyoMueble(x,z,alt){
 const s=superficieGradas(...U(x,z),alt)
 if(s!==null)return s-alt(x,z)
 return cotaExplanada(x,z)??0
}
function mueble(K,m,n){
 const {x,z,a,color}=m,y=K.altura(x,z)+apoyoMueble(x,z,K.altura)
 const ca=cos(a),sa=sin(a)
 const L=(s,d,h)=>[x+ca*s-sa*d,y+h,z+sa*s+ca*d]
 if(m.tipo==='carpa'){
  // Mesa de tablas con mantel claro y mercancía a la vista por los dos lados,
  // bajo carpa blanca o de color (foto ago. 2025, plazoleta, rumbo 110): no hay
  // paneles ni cajones oscuros.
  K.caja('solid','#a07a52',x,y+.72,z,2.4,.06,1.3,a)
  if(n){
   K.caja('solid','#d8d2c4',x,y+.08,z,2.3,.62,1.2,a)
   for(const [s,d] of [[-1.25,-.85],[1.25,-.85],[-1.25,.85],[1.25,.85]])K.vara('steel','#8d9196',L(s,d,0),L(s,d,d<0?2.5:2.15),.03,.03,4)
   if(n===2){
    const frutas=['#e7a33a','#d6452f','#7fb546','#f0d64a','#c9467a','#3f8fc4']
    for(let k=0;k<4;k++)for(const d of [-.32,.32]){
     const [px,,pz]=L(-.9+k*.6,d,0)
     K.caja('solid',frutas[(k+floor(x)+(d>0?2:0))%6],px,y+.78,pz,.5,.2,.5,a)
    }
    // Lona trasera recogida a media altura, clara y traslúcida a la vista.
    K.cara('solid',[L(-1.3,.88,1.25),L(1.3,.88,1.25),L(1.3,.88,2.1),L(-1.3,.88,2.1)],'#e6e1d4',L(0,0,1))
    K.cara('solid',[L(1.3,.88,1.25),L(-1.3,.88,1.25),L(-1.3,.88,2.1),L(1.3,.88,2.1)],'#e6e1d4',L(0,1.8,1))
   }
  }
  K.cara('solid',[L(-1.4,-1.0,2.55),L(1.4,-1.0,2.55),L(1.4,1.0,2.2),L(-1.4,1.0,2.2)],color,[x,y,z])
 }else if(m.tipo==='sombrilla'){
  K.vara('steel','#d9d9d9',L(0,0,0),L(0,0,2.45),.03,.03,4)
  const N=n===2?8:6,r=1.35
  for(let k=0;k<N;k++){
   const t0=k*2*PI/N,t1=(k+1)*2*PI/N
   K.cara('solid',[[x+r*cos(t0),y+2.2,z+r*sin(t0)],[x+r*cos(t1),y+2.2,z+r*sin(t1)],[x,y+2.6,z]],k%2?color:'#f2efe6',[x,y,z])
  }
  if(n)K.caja('solid','#6b5a48',x,y,z,.8,.8,.6,a)
 }else if(m.tipo==='farol'){
  K.caja('cement','#8a8a86',x,y-.2,z,.5,.6,.5,a)
  K.vara('steel','#3d4246',[x,y,z],[x,y+11.2,z],.14,.08,n===2?8:5)
  if(n)for(let k=0;k<3;k++){
   const t=a+k*2*PI/3,px=x+cos(t)*1.4,pz=z+sin(t)*1.4
   K.vara('steel','#3d4246',[x,y+9.8+k*.35,z],[px,y+10.6+k*.35,pz],.05,.05,4)
   K.caja('solid','#2e3236',px,y+10.35+k*.35,pz,.55,.25,.3,t)
   K.caja('solid','#f3ead2',px,y+10.3+k*.35,pz,.4,.06,.2,t)
  }
 }else if(m.tipo==='carreta'){
  K.caja('solid','#8a5a34',x,y+.45,z,1.8,.35,1,a)
  if(n){
   for(const s of [-.6,.6])K.vara('solid','#262626',L(s,-.52,.3),L(s,.52,.3),.3,.3,n===2?8:5)
   if(n===2)K.caja('solid',color==='#e9e6df'?'#e7a33a':'#d6452f',x,y+.8,z,1.6,.25,.85,a)
  }
 }else if(m.tipo==='banca'){
  K.caja('cement','#a8a39a',x,y,z,1.8,.45,.45,a)
 }
}

let rotulosListos=false
function rotulos(T,mats){
 if(!mats||mats.rotulosVeinteJulio||typeof document==='undefined')return
 const c=document.createElement('canvas');c.width=1024;c.height=512
 const g=c.getContext('2d')
 // Letrero de la plaza, mitad superior del lienzo.
 g.fillStyle='#1f4f93';g.fillRect(0,0,1024,256)
 g.fillStyle='#2f8a4e';g.fillRect(0,222,1024,34)
 g.fillStyle='#ffffff';g.textAlign='center';g.textBaseline='middle'
 g.font='bold 58px Arial, Helvetica, sans-serif';g.fillText('PLAZA DISTRITAL DE MERCADO',512,70,980)
 g.font='bold 96px Arial, Helvetica, sans-serif';g.fillText('20 DE JULIO',512,158,940)
 // Esfera del reloj, cuadro inferior izquierdo. El resto queda transparente.
 g.fillStyle='#f4f1e6';g.beginPath();g.arc(128,384,118,0,2*PI);g.fill()
 g.lineWidth=9;g.strokeStyle='#26221e';g.stroke()
 g.fillStyle='#26221e';g.font='bold 30px Georgia, serif'
 for(const [t,k] of [['XII',0],['III',3],['VI',6],['IX',9]]){
  const ang=k*PI/6-PI/2;g.fillText(t,128+cos(ang)*84,384+sin(ang)*84)
 }
 g.lineWidth=4
 for(let k=0;k<12;k++){
  if(k%3===0)continue
  const ang=k*PI/6-PI/2
  g.beginPath();g.moveTo(128+cos(ang)*92,384+sin(ang)*92);g.lineTo(128+cos(ang)*106,384+sin(ang)*106);g.stroke()
 }
 g.lineCap='round';g.lineWidth=9
 g.beginPath();g.moveTo(128,384);g.lineTo(128+cos(-2.62)*52,384+sin(-2.62)*52);g.stroke()
 g.lineWidth=6
 g.beginPath();g.moveTo(128,384);g.lineTo(128+cos(-.52)*78,384+sin(-.52)*78);g.stroke()
 // Letras sueltas de Escala sobre fondo transparente, x 256 a 1024 e y 256 a 416.
 g.lineCap='butt';g.fillStyle='#e9e6df';g.strokeStyle='#6d5a4d';g.lineWidth=2
 g.font='bold 64px Arial, Helvetica, sans-serif';g.fillText('ESCALA',640,296,720);g.strokeText('ESCALA',640,296,720)
 g.font='bold 34px Arial, Helvetica, sans-serif';g.fillText('ESCUELA SALESIANA',640,350,720)
 g.font='bold 30px Arial, Helvetica, sans-serif';g.fillText('DE CAPACITACIÓN LABORAL',640,392,740)
 // Medallón PNJ de los lunetos, x 256 a 384 e y 416 a 512.
 g.fillStyle='#efe4c4';g.beginPath();g.ellipse(320,464,58,40,0,0,2*PI);g.fill()
 g.lineWidth=4;g.strokeStyle='#8a6a3a';g.stroke()
 g.fillStyle='#8c2f22';g.font='bold 34px Georgia, serif';g.fillText('PNJ',320,466,100)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mats.rotulosVeinteJulio=new T.MeshPhongMaterial({map,alphaTest:.3,specular:0x080808,shininess:10})
 rotulosListos=true
}
export const rotulosCreados=()=>rotulosListos

// Árbol del aparcabicicletas frente al muro con grafiti: en foto (30A Sur 65,
// mar. 2025, rumbo 300) está en la franja de ladrillo junto al bordillo y el
// paso peatonal queda entre el árbol y el muro. Los datos lo ponían a 1 m del
// muro (5,2 m del eje); se traslada a 3,7 m del eje, en la misma abscisa.
export const arbolBici={de:[1254.6,13061.6],a:[1256.0,13062.1]}
export function arboladoOnce(id,d){
 if(id!=='5_51')return
 for(const t of d[3])if(hypot(t[0]-arbolBici.de[0],t[1]-arbolBici.de[1])<.3){t[0]=arbolBici.a[0];t[1]=arbolBici.a[1]}
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(n)rotulos(T,mats)
 materialTemplo(T,mats)
 const propio=!!mats?.ladrilloTemplo
 barroTemplo=propio?'ladrilloTemplo':'clay'
 tonoFachada=propio?'#fff3ea':ladrilloFachada
 tonoLateral=propio?'#fff8f2':ladrilloLateral
 tonoFranja=propio?'#c9a291':franja
 const K=kit(b,altura,T)
 const seleccion=fichas.get(t.id)
 if(seleccion)for(const [id,plantas,,anillo] of d[1]){
  const ficha=seleccion.get(id)
  if(!ficha)continue
  if(ficha.estilo){
   const [x,z]=sobreEje(ficha.s,0)
   yield* casa(K,anillo,plantas,id,[x,z],n,{...ficha.estilo,calles:ficha.estilo.calles})
  }else if(ficha==='santuario'){
   const F=altura(...P(17,20))+.4
   yield* fachada(K,n,F,mats)
   yield* nave(K,n,F)
   yield* casaParroquial(K,n,mats)
   yield* terrazas(K,n)
   yield* patioCubierto(K,n,F)
   yield* colegioSalesiano(K,n,mats)
  }else if(ficha==='mercado')yield* mercado(K,anillo,n,mats)
  else if(ficha==='ferial')yield* ferial(K,anillo,n)
  else if(ficha==='convento')yield* convento(K,n)
  else if(ficha==='supercade')yield* supercade(K,n)
  else if(ficha==='lotePortal'){
   const predio=d[1].find(p=>p[0]===id)
   yield* restoLotePortal(b,predio,n,d,altura)
  }
  else yield* casa(K,anillo,plantas,id,ficha,n)
  yield
 }
 if(t.id==='5_50'||t.id==='5_51'){
  yield* plazoleta(K,n,t.id)
  yield* gradasCalle(K,n,t.id)
 }
 if(t.id==='5_51'||t.id==='5_52'){
  yield* explanadaFerial(K,n,t.id)
  yield* muroCalle(K,n,t.id)
  yield* loteTierra(K,n,t.id)
 }
 let k=0
 for(const m of mobiliario)if(m.celda===t.id){
  if(!n&&m.tipo!=='farol'&&m.tipo!=='carpa')continue
  mueble(K,m,n)
  if(++k%3===0)yield
 }
}
