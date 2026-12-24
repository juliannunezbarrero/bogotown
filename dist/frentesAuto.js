import {volumen} from './frentes85.js'

// Frentes visibles desde la Autopista. Cada ficha liga el id de la huella
// a una composición y las aristas que dan al corredor. Los índices siguen
// el anillo del atlas, incluso cuando el lindero tiene varios retranqueos.
// Las composiciones sin foto son interpretaciones de uso, altura y frente.
export const inventarioAuto=[
 // Oriente. En orden de sur a norte.
 // A partir de z = -50 m
 [1977408582,'R',2],
 [170637339,'B',3],
 [996632515,'T',0],
 [232262490,'B',3],
 [919300292,'T',3],
 [352396438,'R',7],
 [2128292491,'B',6],
 [878868609,'O',0],
 [1726240470,'S',3],
 [487128604,'L',12,10],
 // A partir de z = -390 m
 [1267587508,'H',7],
 [957232187,'L',11,7,8],
 [2125228771,'C',14,9],
 [1259842529,'G',0,6],
 [1929637022,'T',0],
 [1172759830,'L',4],
 [1207044703,'B',5,7],
 [1418607634,'S',5,7],
 [914887670,'U',1],
 [345440731,'A',0],
 // A partir de z = -637 m
 [2119049673,'P',9],
 [707203540,'K',9,7,11],
 [1787609395,'E',10,8],
 [2109711251,'S',3],
 [735416160,'R',2],
 [1916834790,'B',5],
 [1333079227,'C',0],
 [1456295248,'M',3],
 [580948235,'U',3],
 [1070587580,'A',3],
 // A partir de z = -940 m
 [1932409518,'O',0],
 [1216486961,'C',0,6],
 [1933573071,'M',3],
 [598029061,'G',3,7],
 [1871642381,'T',5],
 [1061851223,'H',0,10],
 [1184956568,'H',8],
 [332136766,'K',5,1],
 [2131180115,'T',3],
 [2069001875,'U',7,0],
 // A partir de z = -1181 m
 [1157657761,'A',3],
 [2051580105,'C',3],
 [1234556642,'P',1],
 [468789997,'C',11,7],
 [818737419,'H',2,4],
 [968305656,'O',16,0],
 [1087850057,'M',4,0],
 [584816211,'C',5],
 [2143218379,'L',5],
 [519082565,'E',4],
 // A partir de z = -1494 m
 [1266026359,'L',3],
 [231043754,'H',1],
 [1555621169,'D',3],
 [1302992899,'G',3],
 [312455191,'A',7],
 [639549442,'C',0],
 [1163993841,'R',9],
 [1378524146,'B',3],
 [1532250184,'H',5],
 [2068588911,'P',19,21,23],
 // A partir de z = -1679 m
 [903095476,'G',0],
 [2019397407,'M',10,0],
 [72018429,'B',3],
 [1305444436,'U',6],
 [1533093596,'A',1],
 [730744878,'D',7],
 [1960121882,'K',13],
 [1249537928,'H',0],
 [1200375482,'T',0],
 [2092928224,'R',7],
 // A partir de z = -1975 m
 [15835465,'S',3],
 [303423772,'T',2],
 [807069279,'R',4],
 [501320727,'B',14,8],
 [222703149,'C',4],
 [2143897980,'M',1],
 [72396742,'R',6],
 [344251320,'P',7],
 [2143895497,'A',13],
 [548203688,'U',5,1,3],
 // A partir de z = -2289 m
 [90412419,'F',5],
 [1312792444,'H',17],
 [1744125921,'T',7],
 [177756502,'A',3,7],
 [290198248,'O',0],
 [1891952800,'R',4],
 [606535521,'T',0],
 [155541360,'S',6,4],
 [1232728488,'B',5,1],
 [285019509,'C',0],
 // A partir de z = -2474 m
 [428175290,'M',0],
 [1154849836,'B',6,0,7],
 [1539300441,'L',3],
 [218981907,'A',4],
 [846667812,'R',0],
 [69891378,'K',3],
 [1473994674,'F',5],
 [994648653,'O',2],
 [1978850512,'S',3],
 [378079098,'U',3],
 // A partir de z = -2739 m
 [699055957,'C',1],
 [595666703,'H',0],
 [1824078781,'A',1,5],
 [289773512,'H',3],
 // Occidente. En orden de sur a norte.
 // A partir de z = 119 m
 [285892402,'U',10],
 [252966151,'C',3,1],
 [621691204,'B',1],
 [315601523,'R',4],
 [824563892,'T',0],
 [2041450426,'H',4],
 [1704223267,'T',2],
 [1418807461,'R',3],
 [1661965381,'P',4],
 [301698879,'H',0],
 // A partir de z = -29 m
 [338822556,'C',1],
 [1039908164,'F',4],
 [412393885,'M',1],
 [688729003,'G',1],
 [1839508748,'H',1],
 [2093693765,'A',6],
 [72175756,'M',3],
 [972758480,'C',2],
 [312849116,'P',1],
 [798899858,'D',1],
 // A partir de z = -145 m
 [1953570581,'K',1],
 [1274686111,'A',3],
 [1209226705,'B',1],
 [789315888,'S',1],
 [1586642940,'C',2],
 [338689227,'M',0],
 [2109685392,'L',1],
 [642313624,'L',1],
 [627864714,'O',1],
 [795771892,'C',1],
 // A partir de z = -337 m
 [2117274548,'H',2],
 [1861048920,'P',1],
 [129227274,'G',0],
 [747632885,'C',1],
 [287894537,'O',1],
 [1200335189,'U',0],
 [269496570,'D',2,8],
 [873488392,'A',0],
 [1785000372,'G',3],
 [1335647338,'P',4],
 // A partir de z = -456 m
 [748633953,'H',10],
 [2117438756,'T',11,31,39],
 [1252462645,'D',3],
 [1528135311,'R',31,39],
 [1744534115,'B',1],
 [458281060,'M',3],
 [1181833871,'A',3],
 [1577181257,'K',3],
 [715772653,'H',2],
 [401935117,'C',3],
 // A partir de z = -850 m
 [182859389,'G',2],
 [727762191,'A',2],
 [1698087671,'P',1],
 [1149060747,'M',1],
 [1767834365,'C',0],
 [1421215123,'H',0],
 [1970889150,'A',1],
 [1518537412,'P',1],
 [409885520,'C',3],
 [1726503699,'D',1],
 // A partir de z = -973 m
 [424129281,'C',0],
 [1867325072,'P',1],
 [1347280707,'K',1],
 [1305590093,'O',1],
 [410780641,'S',1],
 [94971023,'H',1],
 [1363672942,'M',0],
 [219067251,'C',1],
 [660341067,'P',1],
 [733668775,'A',1],
 // A partir de z = -1073 m
 [1222564184,'H',1],
 [598168254,'L',0],
 [1978080556,'B',1],
 [1079616059,'D',5],
 [254818021,'E',1],
 [117560863,'L',2],
 [926969685,'C',1],
 [1874636518,'H',1],
 [288068732,'P',0],
 [1095781273,'D',1],
 // A partir de z = -1181 m
 [878912262,'L',3],
 [1677731313,'D',1],
 [756735408,'H',3],
 [1702985481,'M',1],
 [1123707925,'A',1],
 [1775368404,'G',0],
 [1042912080,'C',1],
 [1480201105,'L',1],
 [771057769,'L',1],
 [194323243,'E',1],
 // A partir de z = -1307 m
 [1611980558,'H',1],
 [1212014768,'E',1],
 [926014095,'M',1],
 [706183503,'D',1],
 [1820638926,'C',1],
 [2144379127,'P',1],
 [957296880,'C',1],
 [1624796871,'A',1],
 [663909348,'G',1],
 [1579591286,'M',2],
 // A partir de z = -1431 m
 [1021389230,'K',0],
 [264623091,'T',1],
 [1638696333,'R',0],
 [424720372,'M',0,2,6],
 [1395224948,'B',2],
 [1671444806,'L',1],
 [1631995051,'B',0,2,4],
 [1983274625,'O',5],
 [646478924,'S',12],
 [924187767,'R',20,9,24,35],
 // A partir de z = -1892 m
 [525586597,'B',62],
 [1307926381,'D',3],
 [435939651,'U',14,9,11,12],
 [1341435286,'T',3],
 [613078831,'B',1],
 [701340067,'R',7],
 [329602127,'A',1],
 [1399605591,'T',0],
 [1735449299,'F',22,24],
 [1087210792,'C',5,1],
 // A partir de z = -2190 m
 [1276448958,'R',1],
 [1503771973,'H',3],
 [954766864,'G',2,6],
 [576492361,'M',0],
 [136953567,'A',2],
 [919204449,'F',1],
 [250405757,'C',4],
 [772778435,'P',1],
 [252219584,'D',1],
 [753764094,'H',1],
 // A partir de z = -2366 m
 [440158830,'A',3],
 [682255344,'D',1],
 [774831424,'H',3],
 [1984457603,'G',1],
 [1440360569,'D',2],
 [910827321,'P',1],
 [353842262,'C',5],
 [1045006009,'H',1],
 [2073271872,'K',5,3,7],
 [125497284,'T',1],
 // A partir de z = -2496 m
 [30685628,'H',1],
 [434475341,'B',1],
 [1478088,'D',6],
 [796952373,'G',1],
 [1221615999,'A',2],
 [1329560012,'M',1],
 [2141303329,'H',3,1],
 [866079834,'G',1],
 [1079679784,'D',1],
 [1153468926,'G',1],
 // A partir de z = -2663 m
 [2132104339,'D',3],
 [1858597162,'M',3],
 [1627415555,'A',2],
 [17965356,'N',0],
 [1071966331,'C',1],
 [2061477809,'G',2],
 [919333963,'H',2],
 [1854516803,'G',1],
 [484606889,'D',2],
 [1010618197,'H',5],
 // A partir de z = -2968 m
 [1042748006,'H',1],
]
const frentes=new Map(inventarioAuto.map(([id,tipo,...caras])=>[id,{tipo,caras}]))
// Ritmo horizontal, mampostería o antepecho, perfilería y remate.
const paletas={
 R:[3.10,0xb36449,0x613732,0xeee0cf], // ladrillo y alféizares
 B:[3.76,0xae6653,0x674439,0xd5cbbb], // balcones pareados
 T:[2.89,0xdec9aa,0x754b45,0x944c39], // machones claros
 F:[3.46,0xaa6347,0x52484a,0xe4dbcb], // vivienda con paños de esquina
 O:[1.61,0x3c596c,0x172e3d,0x93b1ba], // vidrio y costillas de aluminio
 U:[2.09,0x53636b,0x20333e,0xe0ddce], // bandas de concreto blanco
 S:[1.49,0x526877,0x353d44,0x879494], // vidrio en tramos de doble altura
 K:[2.72,0x814739,0x51322f,0xe3d5bc], // marcos de ladrillo y piedra
 L:[2.92,0x9b6044,0x584138,0xd8ccc0], // institucional con pórtico
 E:[1.94,0xdddcd4,0x5b656a,0x992d31], // parasoles verticales
 A:[3.82,0x444e54,0x20282b,0xe4a837], // marquesina oscura
 C:[3.17,0xe1ded4,0x364b51,0xb34935], // vitrinas claras
 M:[3.53,0x985738,0x433832,0xd5c69b], // dinteles de ladrillo
 P:[3.35,0x969d9e,0x243438,0x426b6d], // pórtico metálico
 H:[2.74,0xc8b89d,0x503933,0x9d4e32], // casa con alero de teja
 G:[2.97,0x99533a,0x5c3d32,0xd4c5ac], // casa de ladrillo con reja
 D:[2.63,0xd4d3c9,0x494748,0x7b4337], // local en casa adaptada
 N:[4.54,0x8d9190,0x394349,0xcbcdd0]  // nave
}
export const fichaAuto=id=>frentes.get(id)
export function frenteAuto(b,nivel,tipo,x,z,u,v,w,pisos,paso,alto){
 if(!nivel||w<1.3)return
 const {placa,caja,vidrio,cerca}=volumen(b,nivel,x,z,u,v,w)
 const [modulo,base,metal,acento]=paletas[tipo]
 const n=Math.max(1,Math.ceil(w/modulo)),m=w/n
 const oficina='OUSK'.includes(tipo),casa='HGD'.includes(tipo)
 const negocio='ACMPN'.includes(tipo)
 // Dejar libres los rótulos originales, los accesos y sus vanos.
 const vuelo=casa?.49:negocio?.67:.26
 const remate=alto-.14
 caja(-.04,w+.04,remate,alto+.13,vuelo,.02,base)
 placa(0,w,alto+.037,alto+.12,vuelo+.015,acento)
 if(negocio||casa||tipo==='L'||tipo==='E'){
  const h=Math.min(alto-.19,paso+.06)
  caja(.02,w-.02,h-.24,h+.03,negocio?.93:.38,.01,metal)
  placa(.04,w-.04,h-.17,h-.086,negocio?.95:.4,acento)
  if(cerca&&negocio){
   for(let k=0;k<n;k++)placa(k*m+.08,(k+1)*m-.08,h-.052,h+.09,.96,base)
   if(tipo==='P'||tipo==='M')for(let k=0;k<=n;k++){
    const s=.09+(w-.18)*k/n
    caja(s-.074,s+.074,.15,h-.21,.37,.015,metal)
   }
  }
  if(casa&&cerca)for(let k=0;k<w-.13;k+=.48)placa(k,k+.094,remate+.045,alto+.14,vuelo+.025,metal)
 }
 if(pisos<2)return
 const inicio=.16+paso
 if(oficina){
  for(let j=1;j<pisos;j++){
   const y=.16+j*paso
   const altura=tipo==='U'?.81:tipo==='K'?.67:tipo==='S'&&j%2===0?.18:.43
   placa(0,w,y,y+altura,.19,base)
   vidrio(.03,w-.03,y+altura,y+paso-.14,.16,n)
   placa(0,w,y+paso-.14,y+paso,.2,metal)
   if(tipo==='U'||tipo==='K'||tipo==='S'&&j%2)
    caja(-.03,w+.03,y-.09,y+altura*.64,.39,.09,acento)
   if(cerca)placa(0,w,y+altura-.033,y+altura+.05,.22,metal)
  }
  const salto=tipo==='S'?4:tipo==='U'?5:tipo==='O'?2:3
  for(let k=0;k<=n;k+=salto){
   const a=Math.max(0,k*m-.085),e=Math.min(w,k*m+.085)
   caja(a,e,inicio,remate,tipo==='O'?.58:.42,.14,tipo==='K'?base:acento)
  }
  return
 }
 const retranqueo=tipo==='B'||tipo==='F'
 const vertical=tipo==='T'||tipo==='L'||tipo==='E'
 for(let j=1;j<pisos;j++){
  const y=.16+j*paso
  const dintel=y+paso-.32
  placa(0,w,y-.04,y+paso-.01,.08,base)
  placa(0,w,y+paso-.01,y+paso+.03,.135,metal)
  if(tipo==='L'||negocio)caja(0,w,y+.04,y+.22,.29,.09,acento)
  for(let k=0;k<n;k++){
   const s=m*k
   const balcon=retranqueo&&(tipo==='F'?(k===0||k===n-1):k%3!==2)
   const margen=m*(vertical?.19:balcon?.08:casa?.20:.133)
   const a=s+margen,e=s+m-margen
   const umbral=y+(balcon?.17:casa?.93:.76)
   placa(a,e,umbral,dintel,.135,metal)
   placa(a+.048,e-.048,umbral+.07,dintel-.082,.159,0x60707b,'glass')
   if(!cerca)continue
   const medio=s+m*.51
   placa(medio-.029,medio+.029,umbral,dintel,.18,metal)
   if(balcon){
    caja(s+.04,s+m-.04,y-.04,y+.16,.87,.08,acento)
    placa(s+.06,s+m-.06,y+.16,y+1.02,.82,0x54737e,'glass')
    placa(s+.04,s+m-.04,y+1.02,y+1.09,.85,metal)
    for(const p of [s+.1,s+m-.1])placa(p-.033,p+.033,y+.13,y+1.04,.86,metal)
   }else{
    caja(a-.068,e+.068,umbral-.117,umbral,.28,.08,vertical?metal:acento)
    if(casa||tipo==='R')placa(a,e,dintel-.48,dintel-.42,.18,metal)
    if(tipo==='G')for(let p=a+.13;p<e;p+=.19)placa(p,p+.028,umbral,dintel,.213,metal)
   }
  }
 }
 if(vertical)for(let k=0;k<=n;k++){
  const a=Math.max(0,m*k-.094),e=Math.min(w,m*k+.094)
  caja(a,e,inicio,remate,tipo==='E'?.63:.43,.06,acento)
 }
}
