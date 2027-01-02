import {R} from './nivelGrafico.js'
import {numeroCarriles} from './demarcacion.js'
import {interiorAutonorte,andenesExteriores,dibujarSeparadoresNorte} from './medianaNorte.js'
import {sectorUrbano,sectorRural,alcanceCelda} from './urbana.js'
import {completar85} from './frentes85.js'
import {troncosTM} from './estacionesTM.js'
import {ejeMetro} from './metroDatos.js'
import {ejesAnden,acabadoAnden,sendaCaracas,rematesPeatonales,anotarRemates,enfrentados} from './corredores.js'
import {redAgua} from './aguaDatos.js'
import {bordeSeco} from './cauces.js'
import {cauces,quebradas,fajaDePasto,senderoARas} from './crucesZonas.js'
import {vadoParqueo93} from './parqueo93.js'
import {jardines} from './jardines.js'
import {prepararSede,calleAntigua,entornoNorte,conjuntoDe,dibujarConjuntos} from './sedes.js'
import {parque,ajustarArbolesParque} from './parque.js'
import {dibujarParques} from './parques.js'
import {T,Batch,scene,mats,mobile,renderer} from './render.js'
import {llegada,cuadro as pausa} from './turnos.js'
import {devolverMalla,empacar,soltarMalla,plegarAlSubir,vaciarLienzo} from './soltar.js'
import {telefono} from './telefono.js'
import {descomprimir} from './chico.js'
import {sectoresNorte} from './extensionNorte.js'
import {altura,cargarPagina,revisionRelieve} from './relieve.js'
import {coberturaSuelo} from './sueloPintado.js'
import {registrar,retirar} from './espacio.js'
import {edificios,preparar as prepararMuros} from './edificios.js'
import {eje93} from './eje93.js'
import {separadores} from './separadores.js'
import {arborizacion} from './arborizacion.js'
import {enCebra94,recortarCruce94,sustituyeCruce94,vadosCalle94,sobreCalzada94} from './cruces94.js'
import {asignarNiveles,bordillosEnSuperficie,excavado} from './desniveles.js'
import {arbolesFueraDeObra,dibujarMetro,sustituyePredioMetro} from './metro.js'
import {ajustarSenderosCruces,dibujarFerrocarril} from './crucesEspeciales.js'
import {patioLiceo} from './patioLiceo.js'
import {separarLiceo} from './revision100.js'
import {arbolesSinObras,dibujarObras} from './obras.js'
import {despejarTM} from './despejeTM.js'
import {canchaDe,deFutbol,pintarCanchas,pisoCancha} from './canchas.js'
import {arbolesLibres} from './arbolesLibres.js'
import {ponerPaseos} from './paseosPeatonales.js'
const {abs,hypot,ceil,min,max,floor}=Math
const metros=path=>{for(const p of path){p[0]/=10;p[1]/=10}}
// Puntos en metros, sobre los espacios libres del andén. Se incorporan
// antes de proyectar paraderos, vados y obstáculos. No duplicar el censo.
const filaArboles=(x,z,dx,dz,n)=>Array.from({length:n},(_,k)=>[x+k*dx,z+k*dz,8+(k*7)%6,3+k%3])
const copasNorte={
 '4_4':[[913.2,980.2,7.5,3,18],[922.9,986.4,12,2],[939.6,984.1,9,3],[904,983.6,10,2],[910.2,984.7,8,3],[927.4,987.3,11,2],[935.3,988.7,8.5,4],
        [944,990.4,10,3],[952.3,991.9,9,2],[960.8,993.5,12,2],[971.2,995.1,10,4],
        [981.4,999.6,11,3],[979.5,1006.9,10,2],[977,1015.3,12,4],[974.1,1024.5,9,2],[971.3,1033.6,10,2]],
 '4_5':[[946.7,1085.1,12,2],[952.9,1073.1,14,7,13],[968.9,1041.7,11,2],[966.4,1049,9,3],[960.2,1072.5,9,4],[951.5,1092.7,10,2],
        [946.5,1106.2,12,3],[937.7,1103.1,8.5,4],[915.2,1095.7,9.5,2],[905.4,1092.3,9,4]],
 '3_5':[[895.3,1089,10,2],[850.6,1073.9,11,3],[855.5,1059.3,8,2],[860,1047,10,4]],
 '2_2':[...filaArboles(624.7,445,-.02,-5.4,14),...filaArboles(617,442,-.03,-8,9),
        [621,442,16,5],[621,425,17,5],[612,419,15,4],[624,419,13,3],[619,396,14,5]],
 '2_3':[[562,632,11,4],[587,636,10,5],[591,650,12,4],[566,636,9,4],[596,658,11,3],[590,641,13,3],[570,634,10,4],[582,655,9,3]],
 '2_8':[...filaArboles(481,1812,-1.28,10.45,11),...filaArboles(462,1973,9,.98,9),
        ...filaArboles(557,1816,-1,10.1,9),...filaArboles(475,1925,9,.88,6),
        ...filaArboles(467,1982,-1.2,10,4),...filaArboles(537,1977,-1.2,10,4),
        ...filaArboles(498,2012,10,1.1,4),...filaArboles(566,1985,8,1,2),
        [608,1981,11,4],[619,1997,13,3],[612,2011,12,4],[630,2028,14,5],[572,1883,11,3]],
 '3_8':[...filaArboles(672,1980,-1.3,10.2,6),...filaArboles(682,1891,-1.3,10.2,6)],
 '5_6':[[1392.1,1483,11,3],[1393.9,1491,10,4],[1395.7,1499,12,5],
        [1397.6,1507,9,3],[1399.4,1515,13,4],[1401.2,1523,11,3],
        [1403.5,1533,10,4],[1405.8,1543,12,3]],
 '2_5':[[542.8,1164.6,8,3],[540.6,1182.5,11,4],[538.3,1200.3,9,3]],
 '3_2':[[655.3,328.3,10,3],[655.5,310.3,8,4]],
 '2_7':[[491.9,1551.3,8,4],[489.6,1569.1,12,3]],
 '1_10':[[379.7,2439.8,9,4]],
 '-1_-3':[[-376.8,-929.7,8,3],[-382.2,-946.9,9,4]],
 '-3_-8':[[-777.9,-2087.9,9,4],[-775.9,-2069.6,10,3],[-788.4,-2120.3,10,4],[-781.9,-2103.5,7,3]]
}
function abrir(d,id){
 // Todos los predios de la celda, también los que se retiran abajo: apagan su silueta lejana.
 const ids=d[1].map(p=>p[0]>>>0)
 if(typeof completar85==='function'&&(id==='2_4'||id==='1_4'||id==='0_4'))completar85(d,id)
 if(typeof ajustarSenderosCruces==='function')d[2]=ajustarSenderosCruces(d[2],id)
 d[1]=separarLiceo(d[1])
 asignarNiveles(d[0],id)
 if(d[0].some(via=>via[6]===3)){
  // La lista nueva conserva lo que las zonas de source/cruces anotaron en la vieja.
  const {zonaTM,bajoTablero}=d[0];d[0]=d[0].filter(via=>via[6]!==3)
  if(zonaTM)Object.assign(d[0],{zonaTM,bajoTablero})
 }
 d[4]=bordillosEnSuperficie(d[4],id,d[8])
 // Con la red y no con la lista: varios módulos rehacen los bordillos de su cuadra.
 if(d[4].retirados)d[0].retirados=d[4].retirados
 for(const via of d[0]){
  metros(via[3])
  if(via[2]==='Calle 90'&&via[0]===518&&via[3].every(([x,z])=>Math.abs(x)<=128&&Math.abs(z-289)<1))via[0]=368
 }
 for(const predio of d[1])metros(predio[3])
 if(d[1].some(p=>sustituyePredioMetro(p[0])))d[1]=d[1].filter(p=>!sustituyePredioMetro(p[0]))
 for(const zona of d[2])metros(zona[1])
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 const retirarTM=troncosTM[id]
 if(retirarTM)d[3]=d[3].filter(([x,z])=>!retirarTM.some(([u,v])=>x===u&&z===v))
 d[3]=arbolesSinObras(id,arbolesFueraDeObra(id,d[3]))
 if(typeof conjuntoDe==='function')for(const {mod} of conjuntoDe(id)??[])mod.arboladoOnce?.(id,d)
 for(const a of copasNorte[id]??[]){
  if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<20))d[3].push([...a])
 }
 // Separador de la 100 con la Novena. Las copas del inventario atraviesan
 // las vigas de la calzada mixta y el carril de TransMilenio (losa a 6,2 m).
 if(id==='0_-3'||id==='1_-3')for(const a of d[3]){
  const [x,z]=a
  if(x===99.5&&z===-990.6||x===129&&z===-990.5||x===127.1&&z===-982)a[2]=Math.min(a[2],3.5)
 }
 // El muestreo sobre el eje de la calle ubicaba dos copas en los
 // accesos de Unilago y Alta Tecnología, y otra en el borde del andén.
 // Copas sobre la 97. Los tres arbustos del Loft se alinean con el antejardín.
 for(const a of d[3])if(a[3]===8&&a[0]<=-463&&a[0]>=-472&&a[1]>=-655&&a[1]<=-651){
  if(a[0]===-463.5&&a[1]===-654.3||a[0]===-467.4&&a[1]===-653||a[0]===-471.2&&a[1]===-651.8){
   a[0]-=.3;a[1]-=.8;a[2]=1.6
  }
 }
 if(d[1].some(([id])=>id===1498816433)){
  for(const a of [[-504.2,-641.8,10,2],[-424.4,-681.2,4.5,2],[-422.3,-674.5,4.5,2],[-639.2,-582.8,6.8,2]]){
   if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<4))d[3].push(a)
  }
 }
 // Referencia de la transversal 21. Dejar libre el arco de entrada del hotel.
 for(const a of d[3])if(a[0]===-618.1&&a[1]===-719.1){a[0]=-613.2;a[1]=-704.7}
 // Dos arbustos del censo caían sobre la guía táctil de la Zona T; en foto no están.
 if(id==='1_4')d[3]=d[3].filter(([x,z])=>!(x===372.2&&z===1024.8||x===380.2&&z===1025.4))
 if(d[3].some(([x,z])=>x===91.2&&z===1538.9)){
   d[3]=d[3].filter(([x,z])=>!(x===91.2&&z===1538.9||x===34.6&&z===1422.4))
   for(const a of d[3])if(a[0]===94.2&&a[1]===1436.1){a[0]=91.2;a[1]=1434;a[2]=13}
 }
 if(id==='2_5'&&d[6])d[6]=d[6].filter(([x,z])=>!(x>=5620&&x<6070&&z>=11540&&z<=11880))
 if(d[1].some(([id])=>id===290958839)){
   for(const [x,z,h,t] of [[416.9,1085.7,12,3],[417.2,1072.6,9,4],[421.7,1062.3,11.6,4],[423.4,1106,12.7,4],[436.7,1109,11.5,4],[447.2,1109,10.8,3],[454.3,1111,13,4],[463.2,1111.7,11,4],[471.6,1112.3,9.1,4]]){
    if(!d[3].some(([u,v])=>(x-u)**2+(z-v)**2<5))d[3].push([x,z,h,t])
   }
 }
 for(const p of d[4])metros(p)
 const calle72=typeof conjuntoDe==='function'?conjuntoDe(id)?.find(g=>g.mod.despejarCentroCali72)?.mod:null
 if(id==='-23_4')calle72?.redondearAndenServiteca(d)
 for(const p of d[0].retirados??[])metros(p)
 for(let i=6;i<=7;i++)for(const p of d[i]||[]){p[0]/=10;p[1]/=10;p[2]/=1000;p[3]/=i===6?10:100}
 for(const p of d[5]){p[1]/=10;p[2]/=10}
 if(id==='-24_4')calle72?.despejarCentroCali72(d)
 despejarTM(id,d)
 // La antigua cuadrícula recortaba los índices al borde del mapa. Los
 // registros exteriores de las ampliaciones pertenecen a su propia celda.
 const [columna,fila]=id.split('_').map(Number)
 if(fila>=-61&&fila<=6&&Math.abs(columna*256-.32*(fila*256-115)+705)<300){
  d[4]=andenesExteriores(d[4])
  d[0].sinAnden=interiorAutonorte
 }
 d[5]=d[5].filter(([tipo,x,z])=>tipo!==1||
  Math.round(x/256)===columna&&Math.round((z+115)/256)===fila)
 if(d[3].some(([x,z])=>x>384&&x<540&&z> -156&&z< -125)){
  for(const a of d[3])if(a[0]>386&&a[0]<539&&a[1]>-155&&a[1]<-144){
   a[2]=Math.max(a[2],12);a[3]=2
  }
  for(const x of [402.4,410.5,418.9,434.2,463,475.4,493,502,521.3]){
    if(!d[3].some(([a,b])=>Math.hypot(a-x,b+146)<3.4))d[3].push([x,-146.2,12+x%3,2])
  }
  ajustarArbolesParque(d[3],d[2])
  d[6]=(d[6]||[]).filter(([x,z])=>!(x>385&&x<433&&z<-116&&z>-132))
 }
 d[3]=arbolesLibres(id,d)
 ponerPaseos(id,d)
 if(id==='-24_4'&&calle72)d[3]=d[3].filter(([x,z])=>!calle72.arbolEnSeparadorCali72(x,z))
 d.ids=ids
 return d
}
const enCentro=(x,z)=>x>-97&&x<102&&z>-235&&z<6||x>94&&x<176&&z>-142.55&&z<-134.65||x>-41&&x<-33&&z>=0&&z<18
// Esquinas donde prolongar el encuentro exterior invadiría el muro
// u otra acera, incluso de la celda contigua. Claves en decímetros.
const esquinasOcupadas=new Set([
 -1927557398,-1898177444,-1895097359,-1857350399,-1851074953,-1804560201,-1804035905,-1803249471,-1802594114,-1802069834,
 -1801257646,-1800471218,-1800012499,-1799946939,-1799750343,-1790601747,-1790274077,-1789028919,-1788897858,-1788766764,
 -1788176933,-1780659036,-1780508756,-1779853391,-1757199356,-1757133809,-1756740584,-1756512513,-1754324463,-1751571449,
 -1745261654,-1734355536,-1731458735,-1730803379,-1727526410,-1727264255,-1723398079,-1723135924,-1709649054,-1676456022,
 -1675210826,-1654325453,-1653932246,-1638279517,-1606028312,-1595934734,-1594376875,-1593860511,-1585638230,-1585245056,
 -1556154938,-1502154841,-1499215560,-1478282613,-1477561702,-1461182164,-1457498353,-1443940976,-1443220065,-1434511425,
 -1433987145,-1432153162,-1431694419,-1431563359,-1409955642,-1348418280,-1308162309,-1303058967,-1297304123,-1243980004,
 -1243324650,-1227675552,-1223824626,-1219827410,-1184094029,-1143697174,-1143645472,-1140041110,-1132635266,-1126999475,
 -1116959151,-1112175758,-1097494840,-1090535983,-1055749073,-1051697303,-1036295752,-1036230205,-1036033618,-1035771444,
 -1035443801,-1028746807,-1025287064,-1025155981,-1024959395,-1024369577,-1018515214,-1017014406,-1016745656,-1010200712,
 -1007906858,-1006137300,-1005610605,-998270609,-989972298,-988861567,-972823686,-972120893,-972102755,-964915055,
 -962042752,-948673917,-948295600,-948084100,-947640329,-942593637,-940155732,-938193165,-935830245,-935371484,
 -931010942,-930683272,-922701825,-919260840,-908310800,-900530928,-898157831,-891029885,-888788379,-865062406,
 -849875581,-840108231,-838862988,-837703485,-830343435,-825501561,-822204945,-819516983,-817051794,-815716819,
 -804535633,-797195635,-788781427,-782192329,-780875982,-776346788,-773601524,-771967695,-764138348,-755046052,
 -746665444,-746472877,-745358705,-728904342,-716579994,-708462181,-707216938,-703144678,-702489313,-682710235,
 -680478446,-679233203,-656351107,-654395273,-640099551,-629098480,-627787701,-622190280,-621534915,-613095357,
 -607131176,-601364028,-599083149,-595517038,-595189368,-594534014,-593957879,-593813119,-593750580,-593092218,
 -591129478,-583930526,-574413390,-574347843,-574085720,-573954617,-573299252,-571099405,-567338137,-556790495,
 -554497278,-551097531,-550105765,-538605177,-524290428,-509272307,-508616942,-505206984,-503110644,-502455291,
 -502123630,-501734395,-501599333,-488312250,-487591349,-485750919,-484565124,-484237455,-483582101,-482861206,
 -482205840,-481097022,-474153291,-473474428,-472437315,-470591649,-468510811,-459996281,-453906019,-453578349,
 -419563683,-419378617,-406180550,-406115003,-405852880,-394591617,-379179317,-378523963,-378196293,-367526699,
 -330107458,-314515244,-314187574,-313859855,-313204490,-300550525,-298371463,-294013809,-293423978,-290171444,
 -287025756,-245675331,-245020024,-217826622,-215926057,-210443371,-206576766,-201526441,-200215633,-198646327,
 -196155713,-194779723,-190125507,-174812575,-169088685,-157533207,-147377818,-145845806,-141763630,-127542696,
 -124545896,-95628866,-94379161,-93789344,-93527211,-23537108,-22816150,-17606967,-16951614,-16623946,
 12636733,18470088,28011061,28725568,29249789,30397777,53794187,104060163,105267054,107467819,
 110875725,112082950,122086104,126082289,131666185,139542812,147213167,154815356,199487473,200011753,
 200732646,205637681,212256878,216655957,217499398,217573701,220719189,224053059,228074339,232708108,
 248437033,254998245,266067161,349639770,351177070,351999066,357176409,359135011,360197496,365338460,
 367483427,369401692,394379199,412138586,412603389,412924047,414302362,415700705,415744252,416201812,
 416552572,418496082,419015677,419474403,420271098,420654242,420927029,422028523,422368454,422943817,
 424717474,426107418,447237413,449793221,466892002,467416228,485866757,485997892,496081952,497792795,
 501921557,503090969,511610524,515206291,520922348,530296668,531160876,540124398,543644445,563369260,
 563827960,564978193,570533158,570986139,571182809,580237130,585084897,587439017,600811949,601467302,
 610670120,611194417,611915316,612636210,613160490,619592502,628769133,629127394,645716013,650396403,
 660183591,664817036,667184064,678468115,682024201,684288273,708260386,716935260,718378944,724537451,
 740019382,740215978,740281536,743612340,744775037,745561380,749804718,749935812,750066872,758322313,
 758644569,764542806,764784868,768589818,769114114,769310733,770710404,773398165,779258883,779296402,
 779521065,779848714,779979808,780110869,782939928,783595293,794555969,797163407,801371766,805251591,
 812709159,818690897,826400009,829480711,834256782,836168835,836558137,836951841,839637169,842848918,
 843896467,844029268,850320047,888484479,891179143,907371649,922446092,922947022,922965033,930547316,
 930940502,931071595,931202656,1096782825,1147965014,1148685908,1149210190,1225563838,1226284736,1227005628,
 1227464371,1227595432,1755728902,1756384266,1756777513,1756908563,1757039646
])
function suelo(...args){
 for(const _ of fasesSuelo(...args)){}
}
const aguaPropia=malla=>malla==='simonBolivar'||malla==='lagartos'||malla==='canal'||malla==='humedal'
function* fasesSuelo(b,i,j,[red,predios,zonas,arboles,bordes,,,pasos=[]],nivel,obra94){
 if(cauces.has(i+'_'+j))zonas=zonas.flatMap(q=>q[0]>=6&&q[0]<=8?senderoARas(q[1]).map(r=>[q[0],r,...q.slice(2)]):[q])
 // Pisos de predios sin adoquinar: [material, color, metros por repetición, desnivel]. Los usan las
 // zonas de plaza con apellido ([5,puntos,'recebo']) y, para la tierra, la máscara de sueloPintado.js.
 const pisosPredio={
  asfalto:['road',0xb3b1aa,6.3,0],
  tierra:['old',0xf3c8ab,5.3,.002],
  recebo:['old',0xf8efdc,4.7,.004],
  losa:['paving',0xcfcabc,3.2,0],
  adoquin:['pavers',0xc4bdb4,5,0], // plazoleta con senderos encima
  patio:['paving',0xcfcabc,3.2,0] // Como losa, pero sólo de cerca (niza.js).
 }
 // La V corrida le dice a suelos.js que ese concreto es tierra suelta: más clara y pareja.
 // Reservar un intervalo fuera de las UV de las ciclorrutas del sur.
 const suelta=-32768
 let corrido=0
 // Vías recién construidas (boyacaNorte.js): la misma señal pide a suelos.js asfalto parejo, sin grietas ni parches.
 const recien=typeof conjuntoDe==='function'?conjuntoDe(i+'_'+j)?.find(g=>g.mod.viaNueva)?.mod.viaNueva:null,carpeta=(x,z)=>recien?.(x,z)?-8192:0
 // El tablero de la T1 ya incluye las dos rampas hasta la cota del suelo.
 // Mantener sus ejes en la red de tráfico, fuera del pavimento de Llegadas.
 const vias=red.filter(via=>abs(via[6]||0)<2&&!(via[6]===1&&via[2]==='Salidas'))
 const X=i*256-128,Z=j*256-243,alta=i>=3||j>46&&altura(X+128,Z+128)>55,quebrada=quebradas.has(i+'_'+j),fina=alta||quebrada||cauces.has(i+'_'+j) // en los taludes de un cauce hondo, como en ladera
 // Calles y pisos del centro histórico (candelariaCalles.js).
 const centro=typeof conjuntoDe==='function'?conjuntoDe(i+'_'+j)?.find(g=>g.mod.pisoCentro)?.mod.pisoCentro(i,j,T,mats,vias):null,propios={}
 if(centro?.preparar)yield* centro.preparar(nivel,b)
 // Piso de los lotes con su contorno real (calle13.js): cambia sólo el material de base; andenes y calzadas siguen igual.
 const campo=typeof conjuntoDe==='function'?conjuntoDe(i+'_'+j)?.find(g=>g.mod.pisoLotes)?.mod.pisoLotes(i,j,T):null
 if(campo)yield* campo.preparar(nivel,b)
 // Piso de los barrios con receta propia (casasBarrios.js).
 const barrio=typeof conjuntoDe==='function'?conjuntoDe(i+'_'+j)?.find(g=>g.mod.pisoBarrio)?.mod.pisoBarrio(i+'_'+j,T,mats):null
 // Compensar el tono cálido del concreto de base para dejar la banda gris.
 const concretoCiclo=0xa2b0ce,asfaltoCiclo=0xc4c8cf
 // Batch copia las UV al recibir cada cara. Reutilizamos las coordenadas de
 // trabajo en vez de crear una lista y un par por cada vértice del suelo.
 const uv=[0,0,0,0,0,0,0,0]
 function planoOriginal(m,c,pts,rep){
   for(let k=0;k<pts.length;k++){
    uv[k*2]=pts[k][0]/rep
    uv[k*2+1]=pts[k][2]/rep+corrido
   }
   b.face(m,pts,c,uv)
 }
 function uvSardinel(s,e,alto,bajo){
  uv[0]=uv[6]=s;uv[2]=uv[4]=e
  uv[1]=uv[3]=alto/1.42-12289
  uv[5]=uv[7]=bajo/1.42-12289
  return uv
 }
 function tramoRecortado(m,c,caras,rep){
  for(const cara of caras)for(let j=2;j<cara.length;j++)planoOriginal(m,c,[cara[0],cara[j-1],cara[j]],rep)
 }
 function plano(m,c,pts,rep){
  const corte=obra94&&(m==='paving'||m==='old'||m==='pavers'||m==='paint')&&obra94.recortarCruce94(pts)
  if(corte)tramoRecortado(m,c,corte,rep)
  else planoOriginal(m,c,pts,rep)
 }
 // Cada hilera conserva su par final. Si las dos esquinas coinciden
 // al milímetro, el siguiente adoquín sólo añade dos vértices más.
 function continua(fila,m,c,pts,rep,local){
   const corte=obra94&&obra94.recortarCruce94(pts)
   if(corte){
    tramoRecortado(m,c,corte,rep)
    fila.B=null;fila.C=null
    return
   }
   const [A,B,C,D]=pts,o=b.chunks?.[m]
   const igual=(a,p)=>a[0]===p[0]&&a[1]===p[1]&&a[2]===p[2]
   if(o&&fila.B&&igual(A,fila.B)&&igual(D,fila.C)){
    const i=fila.i,j=o.pos.length/3,k=3*i
    o.pos.push(B[0],B[1],B[2],C[0],C[1],C[2])
    if(o.u){
     if(local)o.u.push(local[2],local[3],local[4],local[5])
     else o.u.push(B[0]/rep,B[2]/rep,C[0]/rep,C[2]/rep)
    }
    o.n.push(0,1,0,0,1,0)
    o.c.push(o.c[k],o.c[k+1],o.c[k+2],o.c[k],o.c[k+1],o.c[k+2])
    o.i.push(i,j,j+1,i,j+1,i+1)
    fila.i=j
   }else{
    if(local)b.face(m,pts,c,local)
    else plano(m,c,pts,rep)
    const lote=b.chunks?.[m]
    if(!lote)return
    fila.i=lote.pos.length/3-3
   }
   fila.B=B;fila.C=C
 }
 // Los planos se subdividen en la ladera para seguir la elevación y mantener el asfalto por encima.
 const paso=alta?(nivel===2?2:nivel?4:8):nivel===2?4:nivel?8:16, verde=i>=6&&(!predios.length||vias.length<4)||(j>46||i< -11)&&!predios.length&&vias.length<4||sectorRural(i,j)
 // Cada retícula reutiliza sus esquinas. Al cambiar de material, color
 // o eje vial se crea una nueva para conservar las normales y las UV.
 function reticula(m,c,y,rep,columnas,filas,v0=0){
  const q=new Int32Array(columnas*filas)
  let o,color
  const vertice=(i,x,z)=>{
   if(q[i])return q[i]-1
   const n=o.pos.length/3
   o.pos.push(x,y,z);o.n.push(0,1,0);o.c.push(color.r,color.g,color.b);if(o.u)o.u.push(x/rep,z/rep+v0)
   q[i]=n+1
   return n
  }
  return (k,x,z,X,Z,u,v,U,V)=>{
   // La primera cara abre el lote en Batch. El dibujo también funciona
   // con los consumidores de pruebas que sólo aceptan caras completas.
   if(!o){
    corrido=v0;plano(m,c,[[x,y,z],[X,y,Z],[u,y,v],[U,y,V]],rep);corrido=0
    o=b.chunks?.[m]
    if(o){
     color=new T.Color(c)
     const j=o.pos.length/3-4
     q[k]=j+1;q[k+1]=j+2;q[k+columnas+1]=j+3;q[k+columnas]=j+4
    }
    return
   }
   const a=vertice(k,x,z),e=vertice(k+1,X,Z),f=vertice(k+columnas+1,u,v),g=vertice(k+columnas,U,V)
   o.i.push(a,e,f,a,f,g)
  }
 }
 const lado=1+256/paso,base=alta||quebrada?(nivel===2?.037:nivel?-.045:-.2):fina&&nivel===2?.037:.083
 const filasPorTurno=min(16,max(1,floor(256/(lado-1))))
 let cotas=alta&&!verde&&X+256>1050?new Float64Array(lado).fill(NaN):null
 let siguientes=cotas?new Float64Array(lado):null
 function cota(fila,i,x,z){
  const h=fila[i]
  return Number.isNaN(h)?(fila[i]=altura(x,z)):h
 }
 // Manchas aprobadas (source/vacios/pintar.mjs): bloques de 16 m que van en pasto (1) o tierra (2).
 const pintado=coberturaSuelo(i,j)
 // Bajo los predios con lindero propio, la losa base repite el piso de encima: en las laderas asoma
 // entre las caras grandes de la zona y se veía como parches de concreto. Sólo bloques enteros.
 const patio=typeof conjuntoDe==='function'?conjuntoDe(i+'_'+j)?.find(g=>g.mod.patioAsfalto)?.mod.patioAsfalto(i+'_'+j):null
 const lotes=[...zonas.filter(q=>q[2]==='prado'||pisosPredio[q[2]]),...(patio??[])],bajo=lotes.length?Array(256):null
 const faja=fajaDePasto(i,j,red)
 let pruebasDeSuelo=0
 for(const [,r,piso] of lotes){
  // No probar toda la celda por cada predio pequeño. Un bloque que
  // quepa en el polígono debe tener las cuatro esquinas en sus límites.
  let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity
  for(const p of r){
   x0=min(x0,p[0]);x1=max(x1,p[0]);z0=min(z0,p[1]);z1=max(z1,p[1])
  }
  const dentro=(x,z)=>{
   let s=false
   for(let a=0,c=r.length-1;a<r.length;c=a++)if((r[a][1]>z)!==(r[c][1]>z)&&x<(r[c][0]-r[a][0])*(z-r[a][1])/(r[c][1]-r[a][1])+r[a][0])s=!s
   return s
  }
  for(let k=0;k<256;k++){
   const x=X+(k>>4)*16,z=Z+(k&15)*16
   if(x+.1<x0||x+15.9>x1||z+.1<z0||z+15.9>z1)continue
   pruebasDeSuelo+=r.length
   if(pruebasDeSuelo>12000){pruebasDeSuelo=0;yield}
   if(dentro(x+8,z+8)&&dentro(x+.1,z+.1)&&dentro(x+15.9,z+.1)&&dentro(x+.1,z+15.9)&&dentro(x+15.9,z+15.9))bajo[k]=piso
  }
 }
 // Predios con pasto propio (predioClub.js): su piso base no va en concreto.
 const prados=typeof conjuntoDe==='function'?conjuntoDe(i+'_'+j)?.map(g=>g.mod.pradoBase?.(i+'_'+j)).filter(Boolean)??[]:[],prado=prados.length<2?prados[0]??null:(...a)=>prados.some(f=>f(...a))
 let cesped,concreto
 const bases={}
 for(let x=X;x<X+256;x+=paso){
  if(x>X&&(x-X)%(filasPorTurno*paso)===0){
   // Al reanudar el cálculo ya puede estar disponible una página del MDT.
   cotas?.fill(NaN)
   yield
  }
  siguientes?.fill(NaN)
  let k=0
  for(let z=Z;z<Z+256;z+=paso,k++){
   const bloque=(x-X)>>4<<4|(z-Z)>>4,pinta=bajo?.[bloque]??(pintado?.[bloque]===2?'tierra':pintado?.[bloque]?'prado':0),piso=pisosPredio[pinta],monte=!piso&&(verde||pinta==='prado'||barrio?.jardin||prado?.(x+paso*.5,z+paso*.5,paso*.5)||red.sinAnden?.(x+paso*.5,z+paso*.5)&&!red.asfalto?.(x+paso*.5,z+paso*.5)||faja?.(x+paso*.5,z+paso*.5)||alta&&x>1050&&(
    Math.abs(cota(cotas,k,x,z)-cota(siguientes,k+1,x+paso,z+paso))>paso*.205||
    Math.abs(cota(siguientes,k,x+paso,z)-cota(cotas,k+1,x,z+paso))>paso*.205||
    altura(x+paso*.5,z+paso*.5)>113
   ))
   // Compensar el ocre de la textura solo en el concreto de fondo.
   // Conservar los accesos, las franjas podotáctiles y el adoquín local.
   const propio=centro?.suelo(x+paso*.5,z+paso*.5,monte)??campo?.suelo(x+paso*.5,z+paso*.5)
   const losa=propio?(propios[propio[3]??propio[0]]??=reticula(propio[0],propio[1],base,propio[2],lado,lado,propio[4]?suelta:0)):monte?(cesped??=reticula('grass',red.tonoPasto??0x719177,base,7,lado,lado)):piso?(bases[pinta]??=reticula(piso[0],piso[1],base,piso[2],lado,lado,piso[0]==='old'?suelta:0)):(concreto??=reticula('paving',0xc5dcf7,base,4.15,lado,lado))
   losa(((x-X)*lado+z-Z)/paso,x,z,x,z+paso,x+paso,z+paso,x+paso,z)
   // La cuadra siguiente ya es de ladera y su piso va 4,6 cm más abajo: un canto cierra la rendija por la que se veía el cielo.
   if(nivel===2&&i===2&&!alta&&!propio&&x+paso===X+256){const E=X+256,m=monte?'grass':piso?piso[0]:'paving';b.face(m,[[E,base,z+paso],[E,-.3,z+paso],[E,-.3,z],[E,base,z]],monte?red.tonoPasto??0x719177:piso?piso[1]:0xc5dcf7,[z+paso,base,z+paso,-.3,z,-.3,z,base].map(v=>v/(monte?7:4.15)))}
  }
  const anterior=cotas;cotas=siguientes;siguientes=anterior
 }
 yield
 // Cortar por metros y por cantidad de esquinas. Un solo borde puede
 // contener cientos de losas en una cuadra en pendiente.
 const umbral=nivel===2?(alta?48:90):nivel?150:260
 let recorrido=0
 function* tramo(r,cb){
   for(let k=1;k<r.length;k++){
    const [x,z]=r[k-1],[a,h]=r[k],dx=a-x,dz=h-z,l=hypot(dx,dz)
    if(l<.02)continue
    if(recorrido>=umbral){recorrido=0;yield}
    recorrido+=l+9
    const u=dx/l,v=dz/l
    const P=(s,w,y)=>[x+s*u-w*v,y,z+s*v+w*u]
    const banda=(m,c,a,b,w,W,y,rep=3.2)=>plano(m,c,[P(a,W,y),P(b,W,y),P(b,w,y),P(a,w,y)],rep)
    const partes=cb(l,P,banda,x,z,u,v,k)
    if(partes)yield* partes
   }
 }
 // Cada borde comparte su bisectriz con el tramo siguiente. Se limita
 // la unión en curvas cerradas para no invertir las caras más cortas.
 function extremos(tramos){
  // Algunos anillos se cortan incluso en mitad de una esquina. Buscar
  // también la arista contigua de otra parte dentro de la misma celda.
  const entrada=new Map(),salida=new Map()
  const vincular=(m,a,d)=>m.set(a+'',m.has(a+'')?null:d)
  for(const r of tramos){
   const n=r.length-1
   if(n<1)continue
   vincular(entrada,r[n],r[n-1]);vincular(salida,r[0],r[1])
  }
  return (p,s)=>(s<0?entrada:salida).get(p+'')
 }
 // Los extremos redondos de las vías transversales pueden sobresalir
 // del sardinel recto de un separador. Rectificar sólo abultamientos
 // cortos entre dos tramos alineados y orientados en el mismo sentido.
 function rectificar(r){
  if(r.length<5)return r
  let quitar,i=0
  for(let j=1;j<r.length;j++){
   const A=r[j-1],x=r[j][0]-A[0],z=r[j][1]-A[1]
   if(x*x+z*z<45)continue
   if(i&&j-i>2&&j-i<=7){
    const [X,Z]=r[i],a=A[0]-X,b=A[1]-Z,l=hypot(a,b),u=X-r[i-1][0],v=Z-r[i-1][1]
    if(l>1.15&&l<9.5&&abs(a*z-b*x)<.039*(a*x+b*z)&&abs(a*v-b*u)<.039*(a*u+b*v)){
     let k=i+1
     for(;k<j-1;k++){
      const dx=r[k][0]-X,dz=r[k][1]-Z,t=a*dx+b*dz,w=(a*dz-b*dx)/l
      if(t<0||t>l*l||w<.06||w>1.43)break
     }
     if(k===j-1){
      quitar??=new Set()
      for(let k=i+1;k<j-1;k++)quitar.add(k)
     }
    }
   }
   i=j
  }
  return quitar?r.filter((_,k)=>!quitar.has(k)):r
 }
 const rio127=typeof conjuntoDe==='function'?conjuntoDe(i+'_'+j)?.find(g=>g.mod.interior127)?.mod:null
 const interior127=rio127?.interior127
 const andenPropio=typeof conjuntoDe==='function'?conjuntoDe(i+'_'+j)?.find(g=>g.mod.andenPropio)?.mod.andenPropio:null
 const pastoAnden=typeof conjuntoDe==='function'?conjuntoDe(i+'_'+j)?.find(g=>g.mod.andenVerde)?.mod.andenVerde:null
 // Separadores de pasto de la 86, la 87 y la Novena en La Cabrera (laCabrera.js).
 // Donde se cruzan dos avenidas (la 63 con la Boyacá, la 80 con la Cali), responde la primera que tenga el punto.
 const verdes=typeof conjuntoDe==='function'?conjuntoDe(i+'_'+j)?.map(g=>g.mod.separadorVerde).filter(Boolean)??[]:[]
 const verde54=verdes.length<2?verdes[0]??null:Object.assign((x,z)=>{for(const f of verdes){const w=f(x,z);if(w)return w}return 0},{
  sinPintar:(x,z)=>Math.max(...verdes.map(f=>f.sinPintar?.(x,z)??0)),
  acabado:(...a)=>{for(const f of verdes){const q=f.acabado?.(...a);if(q)return q}},duro:(x,z)=>verdes.find(f=>f(x,z))?.duro?.(x,z)})
 // En la Séptima, solo el eje longitudinal tiene pavimento específico.
 const cicloPropio=typeof conjuntoDe==='function'?conjuntoDe(i+'_'+j)?.find(g=>g.mod.ciclorutaOriginal)?.mod:null
 const cicloPintado=typeof conjuntoDe==='function'?conjuntoDe(i+'_'+j)?.find(g=>g.mod.ciclorutaPintada)?.mod:null
 bordes=(cicloPropio?.bordesSeptima?.(bordes)??bordes).map(rectificar)
 if(centro)bordes=centro.bordes(bordes)
 const bordillo=extremos(bordes),ciclo=extremos(zonas.filter(([t])=>t===7).map(([,r])=>r))
 function unir(r,k,P,u,v,l,ancho,continuar=bordillo){
  const n=r.length-1,cerrada=r[0][0]===r[n][0]&&r[0][1]===r[n][1]
  const extremo=(i,s)=>{
   const q=r[i+s]||(cerrada?r[s<0?n-1:1]:continuar(r[i],s))
   if(!q)return 0
   const a=q[0]-r[i][0],d=q[1]-r[i][1],L=hypot(a,d)
   const giro=(u*d-v*a)/max(.001,L+s*(u*a+v*d))
   const tope=min(1.31,.47*min(l,L)/ancho)
   // El límite por longitud evita pliegues en la cara interior. Hacia
   // el exterior, aplicarlo abría una cuña entre losas consecutivas.
   if(giro < -tope&&continuar===bordillo&&tope<1.31){
    const clave=Math.round(r[i][0]*10)*65536+Math.round(r[i][1]*10)
    if(!esquinasOcupadas.has(clave))return max(-1.31,giro)
   }
   return max(-tope,min(tope,giro))
  }
  const a=extremo(k-1,-1),d=(a+extremo(k,1))/l
  return [(s,w,y)=>P(s+w*(a-s*d),w,y),a,l*d-a]
 }
 // El ángulo de los pasos se mide sobre el eje de la vía, no del andén.
 const cruces=nivel?pasos.map(([x,z,a,w])=>[x,z,Math.cos(a),Math.sin(a),w]):[]
 // Recortar la ciclorruta contra cada triángulo del andén o del asfalto.
 // Las intersecciones llevan la altura interpolada del mismo plano que pisan,
 // también en las pendientes y en los rebajes de los pasos peatonales.
 const ciclos=[],ciclosPorCelda=new Map(),ladoCiclo=12
 const claveCiclo=(i,j)=>i*65536+j
 function recorte(p,a,b,c){
  if(!p.length)return p
  const r=[]
  let u=p[p.length-1],h=a*u[0]+b*u[1]+c
  for(const v of p){
   const H=a*v[0]+b*v[1]+c
   if((H>=0)!==(h>=0)){
    const t=h/(h-H)
    if(t>1e-8&&t<1-1e-8)r.push([u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t,u[2]+(v[2]-u[2])*t])
   }
   if(H>=0)r.push(v)
   h=H;u=v
  }
  return r
 }
 function superficie(m,c,pts,rep){
  plano(m,c,pts,rep)
  if(ciclos.length)proyectar(pts,false)
 }
 function proyectar(pts,calle){
  const [A,B,C,D]=pts
  const x0=min(A[0],B[0],C[0],D[0]),x1=max(A[0],B[0],C[0],D[0])
  const z0=min(A[2],B[2],C[2],D[2]),z1=max(A[2],B[2],C[2],D[2])
  const cx=floor(x0/ladoCiclo),cz=floor(z0/ladoCiclo)
  // Una cara que cruza la cuadrícula conserva el orden de los tramos.
  // Las caras pequeñas consultan la lista de su celda en ese mismo orden.
  const candidatos=cx===floor(x1/ladoCiclo)&&cz===floor(z1/ladoCiclo)?ciclosPorCelda.get(claveCiclo(cx,cz)):ciclos
  if(!candidatos)return
  for(const r of candidatos){
   if(x0>r.x1||x1<r.x0||z0>r.z1||z1<r.z0)continue
   const {x,z,u,v,l,a,d,P}=r
   const lado=([X,y,Z])=>(Z-z)*u-(X-x)*v
   const i=lado(A),j=lado(B),k=lado(C),h=lado(D)
   if(min(i,j,k,h)>1.18||max(i,j,k,h)<-1.18)continue
   const local=([X,y,Z],w)=>[(X-x)*u+(Z-z)*v,w,y+altura(X,Z)]
   const emitir=(q,tinta,tinte,offset,escala)=>{
    if(q.length<3)return
    const puntos=q.map(([s,w,y])=>{
     const p=P(s,w,y+offset)
     p[0]=Math.fround(p[0]);p[2]=Math.fround(p[2])
     p[1]-=altura(p[0],p[2])
     return p
    })
    const A=puntos[0]
    for(let k=2;k<puntos.length;k++){
     const B=puntos[k-1],C=puntos[k]
     if((B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])>1e-6)plano(tinta,tinte,[A,B,C],escala)
    }
   }
   const cruce=calle&&abs(u*(B[2]-A[2])-v*(B[0]-A[0]))>.58*hypot(B[0]-A[0],B[2]-A[2])
   // Sobre la vía de losas del barrio, que va 6 o 13 mm más alta que el asfalto (barrio.cota), la ciclorruta sube a
   // 17: cuatro por encima de la losa y todavía debajo de las cebras. A un milímetro parpadeaba.
   const sobre=calle&&barrio?.calzada?.017:.007,marca=calle?sobre+.005:.023
   const pieza=q=>{
    for(const m of r.marcas)if(min(q[0][0],q[1][0],q[2][0])<=m.s+.95&&max(q[0][0],q[1][0],q[2][0])>=m.s-.95){
     m.capas.push([q[0],q[1],q[2],calle?sobre+.007:.025])
    }
    q=recorte(recorte(q,1,-a,0),-1,-d,l)
    q=recorte(recorte(q,0,1,1.18),0,-1,1.18)
    if(q.length<3)return
    const verde=calle&&r.pintada
    if(verde)emitir(q,'paint',0x83a65c,sobre,1)
    else if(calle)emitir(q,'road',asfaltoCiclo,sobre,6.3)
    else emitir(q,'old',concretoCiclo,.016,3.2)
    if(nivel<2)return
    if(verde){
     let s0=l,s1=0
     for(const [s] of q){s0=min(s0,s);s1=max(s1,s)}
     for(let s=floor(s0/1.5)*1.5;s<s1;s+=1.5)for(const signo of [-1,1]){
      const borde=recorte(recorte(q,0,signo,-.78),0,-signo,1.18)
      emitir(recorte(recorte(borde,1,0,-s),-1,0,s+.75),'paint',0xd9d6c6,marca,1)
     }
     return
    }
    if(calle)for(const signo of [-1,1])emitir(recorte(q,0,signo,cruce?-1.07:-1.111),'paint',0xc9c5b5,marca,1)
    const linea=recorte(recorte(q,0,1,.046),0,-1,.046)
    if(linea.length<3)return
    let s0=l,s1=0
    for(const [s] of linea){s0=min(s0,s);s1=max(s1,s)}
    for(let s=floor((s0+r.fase)/4.4)*4.4-r.fase;s<s1;s+=4.4){
     if(s+1.67<=s0)continue
     emitir(recorte(recorte(linea,1,0,-s),-1,0,s+1.67),'paint',0xdabb71,marca,1)
    }
   }
   const p=local(A,i),q=local(C,k)
   pieza([p,local(B,j),q]);pieza([p,q,local(D,h)])
  }
 }
 function* cicloruta(r){
  let fase=0
  yield* tramo(r,(l,P,banda,x,z,u,v,k)=>{
   const [Q,a,d]=unir(r,k,P,u,v,l,1.18,ciclo)
   const X=x+l*u,Z=z+l*v,paso=l/ceil(l/(nivel===2?(alta?2.8:4.4):alta?4:8))
   const marcas=[]
   if(nivel===2)for(let s=11.8-fase%4.4;s<l-6;s+=39.6){
    const [a,,d]=P(s,0,0)
    if(!cruces.some(([px,pz,,,w])=>(a-px)**2+(d-pz)**2<(w+3)**2))marcas.push({s,capas:[]})
   }
   if(nivel){
    const tramo={P,x,z,u,v,l,a,d,fase,marcas,pintada:!!cicloPintado?.ciclorutaPintada(x,z,X,Z),x0:min(x,X)-2.2,x1:max(x,X)+2.2,z0:min(z,Z)-2.2,z1:max(z,Z)+2.2}
    ciclos.push(tramo)
    for(let i=floor(tramo.x0/ladoCiclo);i<=floor(tramo.x1/ladoCiclo);i++)for(let j=floor(tramo.z0/ladoCiclo);j<=floor(tramo.z1/ladoCiclo);j++){
     const clave=claveCiclo(i,j),lista=ciclosPorCelda.get(clave)
     if(lista)lista.push(tramo)
     else ciclosPorCelda.set(clave,[tramo])
    }
   }
   const franja=(m,c,s,e,w,y,rep)=>plano(m,c,[Q(s,w,y),Q(e,w,y),Q(e,-w,y),Q(s,-w,y)],rep)
   const nueva=carpeta(x+u*l*.5,z+v*l*.5)
   corrido=nueva
   for(let s=0;s<l-.001;s+=paso)franja(...nueva?['road',asfaltoCiclo]:['old',concretoCiclo],s,min(l,s+paso),1.18,.161,nueva?6.3:3.2)
   corrido=0
   if(nivel===2)for(let s=-fase%4.4;s<l;s+=4.4){
    if(s+1.67>0)franja('paint',0xdabb71,max(0,s),min(l,s+1.67),.046,.171,1)
   }
   fase+=l
  })
 }
 // `orilla`: tono del prado de alrededor. El borde del polígono nace en él y llega al suyo en catorce metros: sin eso, dos verdes
 // se tocaban en línea recta. Va en el color de los vértices, no pide otra textura.
 function* poligono(r,m,c,h,rep,orilla=null){
  // Los puntos de trabajo guardan el índice de dibujo. Las copias de
  // las esquinas originales no modifican las zonas usadas en colisiones.
  // Las dos caras de una arista deben seguir la misma pendiente. En
  // laderas el refinado adaptativo puede cortar sólo una de las dos.
  const corredor=j===2&&i>=-2&&i<=2&&r.some(([x,z])=>z>=425&&z<=525&&x>=-525)
  const unir=(fina||corredor)&&nivel===2&&m==='grass',medios=unir?new Map():null,caras=[]
  const puntos=r.map(([x,z],i)=>[x,z,undefined,i])
  const lados=orilla
  const tenir=(p,q)=>{
   let m=196,t
   for(const [a,b1,tono] of lados){
    const u=b1[0]-a[0],v=b1[1]-a[1],k=min(1,max(0,((p[0]-a[0])*u+(p[1]-a[1])*v)/(u*u+v*v||1))),d=(p[0]-a[0]-k*u)**2+(p[1]-a[1]-k*v)**2
    if(d<m){m=d;t=tono}
   }
   if(!t)return
   const i=3*q,k=Math.sqrt(m)/14;lote.c[i]=t.r+(color.r-t.r)*k;lote.c[i+1]=t.g+(color.g-t.g)*k;lote.c[i+2]=t.b+(color.b-t.b)*k
  }
  let siguiente=r.length,turno=1
  const llave=(a,b)=>a[3]<b[3]?a[3]*2097152+b[3]:b[3]*2097152+a[3]
  let lote,color
  const vertice=p=>{
   if(p[2]!==undefined)return p[2]
   const i=lote.pos.length/3
   lote.pos.push(p[0],h,p[1]);lote.n.push(0,1,0)
   lote.c.push(color.r,color.g,color.b);if(lote.u)lote.u.push(p[0]/rep,p[1]/rep+corrido)
   if(lados)tenir(p,i)
   return p[2]=i
  }
  const l=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2
  function elevacion(p){
   if(p[4]!==turno){p[4]=turno;p[5]=altura(p[0],p[1])}
   return p[5]
  }
  // Un triángulo grande puede producir miles de fragmentos sobre una
  // ladera. Recorrer el mismo árbol en profundidad con una pila interrumpible.
  const pendientesTri=[]
  function tri(a,b1,d){
   const A=l(a,b1),B=l(b1,d),C=l(d,a),L=max(A,B,C)
   let cortar=L>(alta?100:nivel?196:484)
   if(!cortar&&unir&&L>5.5){
    // Detectar depresiones del MDT. Dividir siempre la arista más
    // larga hace que la triangulación converja incluso en puntas.
    const comprobar=(a,b,l)=>{
     if(l<=5.5||cortar)return
     const error=(elevacion(a)+elevacion(b))*.5-altura((a[0]+b[0])*.5,(a[1]+b[1])*.5)
     if(error>.014||error<-.055)cortar=true
    }
    comprobar(a,b1,A);comprobar(b1,d,B);comprobar(d,a,C)
   }
   if(cortar){
    if(B===L){const tmp=a;a=b1;b1=d;d=tmp}
    else if(C===L){const tmp=d;d=b1;b1=a;a=tmp}
    const k=unir?llave(a,b1):0
    let mid=medios?.get(k)
    if(!mid){
     mid=[(a[0]+b1[0])*.5,(a[1]+b1[1])*.5,undefined,siguiente++]
     medios?.set(k,mid)
    }
    pendientesTri.push(d,b1,mid,d,mid,a);return
   }
   if(unir)caras.push(a,b1,d)
   else emitir(a,b1,d)
  }
  function emitir(a,b1,d){
   if(unir){
    let p=medios.get(llave(a,b1))
    if(p){emitir(a,p,d);emitir(p,b1,d);return}
    p=medios.get(llave(b1,d))
    if(p){emitir(b1,p,a);emitir(p,d,a);return}
    p=medios.get(llave(d,a))
    if(p){emitir(d,p,b1);emitir(p,a,b1);return}
   }
   if(!lote){
    plano(m,c,[a,b1,d].map(([x,z])=>[x,h,z]),rep)
    lote=b.chunks?.[m]
    if(lote){
     color=new T.Color(c)
     const i=lote.pos.length/3
     a[2]=i-3;b1[2]=i-2;d[2]=i-1
     if(lados)for(const p of [a,b1,d])tenir(p,p[2])
    }
   }else lote.i.push(vertice(a),vertice(b1),vertice(d))
  }
  let trabajo=0
  for(const [a,f,g] of T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(...p)),[])){
   tri(puntos[g],puntos[f],puntos[a])
   while(pendientesTri.length){
    tri(pendientesTri.pop(),pendientesTri.pop(),pendientesTri.pop())
    if(++trabajo===384){trabajo=0;turno++;yield}
   }
  }
  for(let j=0;j<caras.length;j+=3){
   if(j&&j%768===0)yield
   emitir(caras[j],caras[j+1],caras[j+2])
  }
 }
 // El catálogo se corta por sector antes de publicar. Una sola banda de
 // caras comparte el material de flujo y conserva la distancia en las curvas.
 if(mats.corriente&&mats.estanque){
  // Fuera del núcleo no hay catálogo: el agua sale de las zonas de la celda, salvo donde la
  // dibuja el módulo del canal de la 127.
  const agua=redAgua[i+'_'+j]??(sectorUrbano(i,j)||!rio127&&(abs(i)>11||abs(j)>11)?zonas.filter(([t,,malla])=>!aguaPropia(malla)&&(t===3||t===9||t===10))
   // El agua de completar_zonas.mjs puede ir sobre un parque ya dibujado: sube 8 cm para que el
   // pasto, que se triangula distinto, no asome por el espejo. En un cauce hondo la diferencia es mayor.
   .map(([t,r,malla])=>[t===3?0:t===9?2.64:6.64,t!==3?0:cauces.has(i+'_'+j)?.2:malla==='cobertura'?.08:0,r]):[])
  const laminas=agua.filter(q=>!q[0]).map(q=>q[2])
  for(const [ancho,fase,r] of agua){
   if(ancho===7&&rio127?.sustituyeAgua127(i+'_'+j,r))continue
   if(!ancho){yield* poligono(r,'estanque',0xffffff,.151+fase,1);continue}
   let recorridoAgua=fase
   yield* tramo(r,(l,P,banda,x,z,u,v,k)=>{
    const w=ancho*.5,h=.164,[Q]=unir(r,k,P,u,v,l,w,()=>null)
    const n=ceil(l/(nivel===2?3.25:8))
    for(let m=0;m<n;m++){
     const s=l*m/n,e=l*(m+1)/n,a=recorridoAgua+s,d=recorridoAgua+e
     b.face('corriente',[Q(s,w,h),Q(e,w,h),Q(e,-w,h),Q(s,-w,h)],0xffffff,[a,1,d,1,d,-1,a,-1])
     if(nivel===2)for(const signo of [-1,1]){
      // Se quita sólo si 60 cm más allá sigue habiendo agua: en la orilla misma se queda.
      const M=Q((s+e)/2,signo*(w+.6),h)
      if(!bordeSeco(laminas,M[0],M[2]))continue
      const lo=signo*w,hi=signo*(w+.24),A=Q(s,lo,h-.018),B=Q(e,lo,h-.018)
      const C=Q(e,hi,h+.063),D=Q(s,hi,h+.063)
      b.face('solid',signo>0?[D,C,B,A]:[A,B,C,D],ancho>=4?0x827e70:0x637055)
     }
    }
    recorridoAgua+=l
   })
   yield
  }
 }
 // Lados en los que un prado se junta con lo de alrededor, [desde, hasta, tono]: el del piso base, o el punto medio con el prado
 // de otro verde que tenga pegado. Los que corta el borde de la cuadra siguen en la vecina y no cuentan. Se juntan los de todos
 // los prados de la cuadra, porque a veces vienen dos encimados y el de arriba tapaba el borde del otro.
 let prados1,sueltos
 const verdeDe=(t,malla)=>malla==='ladera'?0x54754f:t===2?0x68966c:0x99d49d
 function reunir(){
  sueltos=[]
  prados1=zonas.filter(([t,q,malla])=>t<=2&&t>0&&q.length>2&&malla!=='mapa'&&malla!=='patio'&&!(verde&&t===2&&malla!=='ladera')).map(([t,q,malla])=>{let a=Infinity,c=Infinity,b=-Infinity,d=-Infinity;for(const [x,z] of q){a=min(a,x);b=max(b,x);c=min(c,z);d=max(d,z)}return {q,a,b,c,d,tono:verdeDe(t,malla)}})
  const base=new T.Color(red.tonoPasto??0x719177)
  for(const {q:r,tono} of prados1){
   const giro=r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-u*z},0)>0?1:-1,propio=new T.Color(tono)
   r.forEach(([x,z],i)=>{
    const [u,v]=r[(i+1)%r.length],l=hypot(u-x,v-z)
    if(l<.05||[X,X+256].some(e=>abs(x-e)<.2&&abs(u-e)<.2)||[Z,Z+256].some(e=>abs(z-e)<.2&&abs(v-e)<.2))return
    const px=(x+u)/2+(v-z)/l*giro*.7,pz=(z+v)/2-(u-x)/l*giro*.7
    const otro=prados1.find(({q,a,b,c,d})=>{
     if(q===r||px<a||px>b||pz<c||pz>d)return false
     let s=false;for(let e=0,f=q.length-1;e<q.length;f=e++)if((q[e][1]>pz)!==(q[f][1]>pz)&&px<(q[f][0]-q[e][0])*(pz-q[e][1])/(q[f][1]-q[e][1])+q[e][0])s=!s
     return s
    })
    if(otro?.tono!==tono)sueltos.push([r[i],r[(i+1)%r.length],otro?propio.clone().lerp(new T.Color(otro.tono),.5):base,tono])
   })
  }
 }
 const orillas=(r,c)=>{
  if(!nivel||!(alta||verde||red.tonoPasto!==undefined))return null
  if(!prados1)reunir()
  let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity
  for(const [x,z] of r){x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z)}
  const l=sueltos.filter(([a,b,,t])=>t===c&&max(a[0],b[0])>x0-14&&min(a[0],b[0])<x1+14&&max(a[1],b[1])>z0-14&&min(a[1],b[1])<z1+14)
  return l.length?l:null
 }
 let piezas=0
 for(let [t,r,malla,desde] of zonas){
  // Retazos pequeños junto a una avenida: salen desde ese nivel de detalle (cali.js).
  if(desde>nivel)continue
  // Cada parque dibuja su superficie con cotas propias. Conservar los
  // anillos para mapa y colisión, sin una segunda lámina sobre el terreno.
  if(aguaPropia(malla))continue
  // Contorno de un predio que sólo pinta el mapa: su pasto lo pone el piso base.
  if(malla==='mapa'||malla==='patio'&&nivel<2)continue
  if(mats.corriente&&mats.estanque&&(t===3||t===9||t===10))continue
  if(centro?.omitir(t,r))continue
  if((piezas+=r.length)>=36){piezas=0;yield}
  // El predio del Liceo cruza cuatro celdas. Los recortes de las
  // tres pistas se sustituyen juntos por las canchas completas en 4_5.
  if(t===4&&i>=3&&i<=4&&j>=4&&j<=5&&r.every(([x,z])=>x>=890&&x<=973&&z>=990&&z<=1069))continue
  if(t<=5){
   const sotobosque=malla==='ladera' // source/vacios/arbolar.mjs: suelo en sombra entre copas
   if(verde&&t===2&&!sotobosque)continue
   const piso=t===5&&pisosPredio[malla]
   if(piso){
    corrido=piso[0]==='old'?suelta:carpeta(...r[0])
    yield* poligono(r,piso[0],piso[1],.153+piso[3],piso[2])
    corrido=0;continue
   }
   // Las de fútbol se pintan enteras más abajo; aquí llegan en pedazos.
   const cancha=t===4?canchaDe(i+'_'+j,r):undefined
   if(deFutbol(cancha))continue
   if(t===4){yield* poligono(r,...pisoCancha(cancha,r),.162,6.3);continue}
   const m=t<=2?'grass':t===5?'pavers':'solid',c=sotobosque?0x54754f:[0,0x99d49d,0x68966c,0x56777f,,0xc4bdb4][t]
   // El prado de un predio va más abajo que su bosque y sus pisos para no asomar en la ladera.
   // Pasto y bosque suelen venir uno sobre otro: con 3 mm entre los dos se atravesaban.
   yield* poligono(r,m,c,malla==='prado'?.122:[0,.141,.160,.147,.162,.164][t],t===5?5:6.3,
    // En ladera y en campo abierto lo de alrededor también es prado; en la ciudad plana lo de al lado es andén.
    m==='grass'?orillas(r,c):null)
  }else{
   if(t===7){
    if(!cicloPropio?.ciclorutaOriginal(r))yield* cicloruta(r)
    continue
   }
   const tramoVirrey=t===6&&j===2&&i>=-2&&i<=5&&r.every(([,h])=>h>=427&&h<=545)
   const w=[.87,1.18,2.45,1.32,3.32][t-6]
   yield* tramo(r,function*(l,P,banda,x,z,u,v,k){
    const [Q]=unir(r,k,P,u,v,l,w,()=>null)
    // Caminos longitudinales del parque. Ajustar la malla al relieve en los
    // tramos largos y dejar los cruces de calzada a su cota original.
    const virrey=tramoVirrey&&Math.abs(u)>.64&&x>=-522&&x<1160&&z<=544&&!(x>=82&&x<=104)
    const corto=fina&&nivel===2,n=ceil(l/(corto||virrey?1.65:alta?4:8)),filas=corto?ceil(2*w/1.8):1
    const h=virrey?.182:.154+t*.001
    // La Caracas en obra se guarda como senderos, sin eje de coches.
    // Usar sus dos bordes reales, incluso donde la vía se curva en Héroes.
    const senda=t===6&&sendaCaracas(ejeMetro,x+u*l*.5,z+v*l*.5,u,v)
    const emitir=senda?null:virrey?reticula('ladrilloVirrey',0xd4dedf,h,4.8,n+1,filas+1):reticula(t>=9?'solid':'paving',[0xc9d9e9,null,0xc5d2e3,0x536f73,0x4c6d77][t-6],h,3.2,n+1,filas+1)
    const pausa=max(1,floor(96/filas))
    for(let j=0;j<n;j++){
     if(virrey&&nivel===2)for(const signo of [-1,1]){
      const a=l*j/n,e=l*(j+1)/n,d=signo*w,L=d+signo*.105
      const borde=[Q(a,L,h),Q(e,L,h),Q(e,d,h),Q(a,d,h)]
      plano('paving',0xb8c6d0,signo>0?borde:borde.reverse(),3.5)
     }
     if(j&&j%pausa===0)yield
     for(let f=0;f<filas;f++){
      const s=l*j/n,e=l*(j+1)/n,a=w-2*w*f/filas,d=w-2*w*(f+1)/filas
      const A=Q(s,a,h),B=Q(e,a,h),C=Q(e,d,h),D=Q(s,d,h)
      if(senda){
       const origen=(x*u+z*v)%58,banda=12288+senda.tipo
       const m=(origen+s)/2.9,r=(origen+e)/2.9,alto=banda+(a+1.386)/2.9,o=banda+(d+1.386)/2.9
       b.face('paving',[A,B,C,D],0xffffff,[m,alto,r,alto,r,o,m,o])
      }else emitir(j+f*(n+1),A[0],A[2],B[0],B[2],C[0],C[2],D[0],D[2])
     }
    }
   })
  }
 }
 yield* pintarCanchas(b,i,j,zonas,nivel,poligono)
 yield
 recorrido=0
 // Vías privadas de adoquín o piedra: [material, color, metros por repetición] (cerrosAlpes.js).
 const pisoVia=typeof conjuntoDe==='function'?conjuntoDe(i+'_'+j)?.find(g=>g.mod.pisoVia)?.mod.pisoVia:null
 for(const [ancho,clase,nombre,r] of vias){
  const w=ancho/100,propia=typeof conjuntoDe==='function'?conjuntoDe(i+'_'+j)?.find(g=>g.mod.viaPropia)?.mod.viaPropia(ancho,clase,nombre):0 // La Calera: tono y raya propios.
  yield* tramo(r,function*(l,P,banda,x,z,u,v,idx){
   const [,g0,g1]=unir(r,idx,P,u,v,l,w,()=>null)
   const cruce=obra94&&nivel===2&&x> -325&&x< -188&&z> -390&&z< -280
   const n=ceil(l/(cruce?1.6:alta?(nivel===2?1.75:3):nivel?5:9)),paso=l/n
   const filas=ceil(2*w/(cruce?1.5:alta?(nivel===2?1.9:3.6):5.7))
   const propio=pisoVia?.(nombre,x+u*l*.5,z+v*l*.5)
   const pausa=max(1,floor((ciclos.length?32:96)/filas))
   let adoquin
   // asfalto: suelo que ya cubre un módulo. Ni pasto debajo, que asoma en el borde, ni vía de losas.
   const pisoLocal=centro||propio||propia||recien?.(x+u*l*.5,z+v*l*.5)||red.asfalto?.(x+u*l*.5,z+v*l*.5)?null:barrio?.calzada(nombre,clase) // una vía recién hecha no lleva el piso del barrio
   // Debajo de las losas el asfalto va 8 mm más hondo: cada calle corta la ladera a su manera y en las esquinas asomaba.
   const calzada=propio?reticula(propio[0],propio[1],.2,propio[2],n+1,filas+1):reticula('road',propia||0xbcbcbf,pisoLocal?.177:.185,6.3,n+1,filas+1,carpeta(x+u*l*.5,z+v*l*.5))
   if(pisoLocal){
    // Cortar donde la calle entra en otra más ancha: allí manda el pavimento de la avenida.
    const tapada=s=>{const X=x+s*u,Z=z+s*v;for(const [W,c,,q] of vias)if(c>clase||c===clase&&W>ancho)for(let h=1;h<q.length;h++){
     const [a,g]=q[h-1],A=q[h][0]-a,G=q[h][1]-g,L=A*A+G*G||1,t=min(1,max(0,((X-a)*A+(Z-g)*G)/L));if((X-a-t*A)**2+(Z-g-t*G)**2<(W/100)**2)return true}return false}
    let s0=-.35,s1=l+.35;while(s0<l&&tapada(s0))s0+=.3;while(s1>s0&&tapada(s1))s1-=.3
    const y=barrio.cota(u),m=max(1,ceil((s1-s0)/(nivel===2?4:9))),p=(s1-s0)/m
    // Donde el suelo se curva a lo largo o a lo ancho, los mismos cortes del asfalto: con otros, éste asomaba entre las losas.
    const h=(q,o=0)=>altura(x+q*u-v*o,z+q*v+u*o),curva=nivel===2&&([-w,0,w].some(o=>[.25,.5,.75].some(q=>abs(h(l*q,o)-h(0,o)-(h(l,o)-h(0,o))*q)>.003))||[0,.25,.5,.75,1].some(q=>abs(h(l*q,w)+h(l*q,-w)-2*h(l*q))>.003)),cortes=[s0],franjas=curva?filas:2
    if(curva){for(let k=1;k<n;k++)if(k*paso>s0+.05&&k*paso<s1-.05)cortes.push(k*paso)}else for(let k=1;k<m;k++)cortes.push(s0+k*p)
    cortes.push(s1)
    if(s1-s0>.4)for(let k=0;k<cortes.length-1;k++){
     const s=cortes[k],e=cortes[k+1]
     for(let q=0;q<franjas;q++){const a=-w+2*w*q/franjas,d=-w+2*w*(q+1)/franjas;barrio.pista(b,pisoLocal,[P(s,d,y),P(e,d,y),P(e,a,y),P(s,a,y)],s,e,a,d,x*u+z*v)}
     if(k%12===11)yield
    }
   }
   for(let k=0;k<n;k++){
    if(k&&k%pausa===0)yield
    const t=(k+.5)*paso
    if(enCentro(x+t*u,z+t*v)||centro?.calzada(nombre,x+t*u,z+t*v))continue
    const s=k?k*paso:-.35,e=k===n-1?l+.35:(k+1)*paso
    for(let q=0;q<filas;q++){
     const a=-w+2*w*q/filas,d=-w+2*w*(q+1)/filas
     const A=P(k?s:min(s,max(-1.9,d*g0)),d,.185),B=P(k===n-1?max(e,l-max(-1.9,d*g1)):e,d,.185)
     const C=P(k===n-1?max(e,l-max(-1.9,a*g1)):e,a,.185),D=P(k?s:min(s,max(-1.9,a*g0)),a,.185)
     const emitir=i>=4&&j<=-10&&typeof calleAntigua==='function'&&calleAntigua(T,mats,nombre,x+t*u,z+t*v)
       ?(adoquin??=reticula('adoquinUsaquen',0xeeeeee,.185,4.2,n+1,filas+1)):calzada
     emitir(k+(filas-q-1)*(n+1),A[0],A[2],B[0],B[2],C[0],C[2],D[0],D[2])
     if(ciclos.length)proyectar([A,B,C,D],true)
    }
   }
   if(!nivel)return
   const carriles=numeroCarriles(w,clase),libres=[]
   if(carriles<2||propio||propia)return
   for(const [px,pz,a,d] of cruces){
    if(abs(u*a+v*d)<.86||abs((px-x)*v-(pz-z)*u)>.57)continue
    libres.push((px-x)*u+(pz-z)*v)
   }
   for(let k=1;k<carriles;k++)for(let s=2.7;s<l-1;s+=6.7){
    const t=s+1.55,o=(2*k/carriles-1)*w
    if(i===-24&&j===4&&cicloPintado?.rayaEnCajaCali72(x+s*u-o*v,z+s*v+o*u,x+min(s+3.15,l)*u-o*v,z+min(s+3.15,l)*v+o*u))continue
    if(enCentro(x+t*u,z+t*v)||libres.some(h=>abs(h-t)<3.87))continue
   if(obra94?.enCebra94(x+t*u-o*v,z+t*v+o*u))continue
    if(ciclos.some(c=>{
     const dx=x+t*u-o*v-c.x,dz=z+t*v+o*u-c.z,h=dx*c.u+dz*c.v
     return h>-1.64&&h<c.l+1.64&&abs(dx*c.v-dz*c.u)<1.28+1.62*abs(u*c.v-v*c.u)
    }))continue
    if(centro?.sinPintura?.(x+(s+1.5)*u,z+(s+1.5)*v))continue
    banda('paint',0xd0cabb,s,min(s+3.15,l),o-.058,o+.058,.201)
   }
  })
 }
 // Bordes de la unión de calzadas. La normal positiva apunta al andén.
 // Mantener el mismo pavimento en los tres niveles de detalle.
 yield
 const ejes=ejesAnden(vias)
 // Neutralizar la base cálida de la textura en la losa de todos los
 // niveles. El andén es continuo salvo las guías táctiles de los vados.
 // Seleccionar por distancia al eje y tangente del bordillo. Así las
 // esquinas reservadas y los vados conservan sus propias losas.
 const ejesNorte=[]
 if(nivel)for(const [cm,,nombre,r] of vias){
  const once=nombre==='Avenida Carrera 11'||nombre==='Carrera 11'
  const calle94=nombre==='Avenida Calle 94'
  if(!once&&!calle94)continue
  for(let k=1;k<r.length;k++){
   const [a,c]=r[k-1],dx=r[k][0]-a,dz=r[k][1]-c,l=hypot(dx,dz)
   if(l>.2)ejesNorte.push({a,c,u:dx/l,v:dz/l,l,r:cm/100,ruta:once?11:94})
  }
 }
 function acabadoNorte(x,z,u,v){
  for(const q of ejesNorte){
   if(abs(u*q.u+v*q.v)<.96)continue
   const a=x-q.a,c=z-q.c,t=a*q.u+c*q.v
   if(t<-.45||t>q.l+.45||abs(abs(a*q.v-c*q.u)-q.r)>.58)continue
   if(q.ruta===94&&(x< -726||x>1173||abs(x-645)<44||abs(x-96)<46))continue
   if(q.ruta!==94&&(z< -2900||z>2785))continue
   return q.ruta
  }
 }
 const losaAnden=0xcadbed
 const tonos=[0xb6c9de,0xacbfd7,0xb2c6dd,0xa4b2c3,0xb9c8d9,0xafbbc8,0x9caebe]
 const caraBorde=[0x615f58,0x979289,0x979289,0x615f58]
 const caraFondo=[0x615b51,0x88837b,0x88837b,0x615b51]
 const hierro=[0x4a4843,0x52504c,0x65635c,0x5b5853]
 // Prolongar hasta la calzada sólo garajes realmente conectados.
 const garajes=[]
 if(nivel===2&&i===1&&j===0)garajes.push(vadoParqueo93)
 // Nove se modela a mano, por lo que su acceso lateral no aparece
 // en el inventario de puertas generado por edificios().
 if(nivel===2&&i===-2&&j===-2)garajes.push([-429.38976,-702.84395,.309786,.950806,2.38])
 if(nivel===2&&b.accesos)for(const [x,z,u,v,w,l,g,garaje] of b.accesos)if(garaje){
  const k=hypot(1,g),d=l+2.55*k
  garajes.push([x+d*v,z-d*u,u,v,w*k+.07])
 }
 yield
 recorrido=0
 // Compartir el cupo entre curvas, vados y tramos contiguos. El recorte
 // contra una ciclorruta puede emitir varias caras por losa del andén.
 const cupoAnden=ciclos.length?5:9
 let trabajoAnden=0
 const pausarAnden=()=>{
  if(++trabajoAnden<cupoAnden)return false
  trabajoAnden=0;return true
 }
 // Donde la calle termina contra un camino peatonal el andén baja hasta el piso en vez de cerrarla de lado a lado.
 const remates=rematesPeatonales(vias,zonas,X,Z),alFrente=enfrentados(bordes,red.retirados)
 anotarRemates(i+'_'+j,remates)
 for(const r of bordes)yield* tramo(r,function*(l,P,banda,x,z,u,v,k){
  // El giro termina cerca de la esquina. Las juntas de vados y losas
  // vuelven a ser transversales al eje en los tramos rectos.
  const [,g0,g1]=unir(r,k,P,u,v,l,2.57),radio=min(l*.5,3.6)
  const Q=(s,w,y)=>P(s+w*(g0*max(0,1-s/radio)-g1*max(0,1-(l-s)/radio)),w,y)
  const maximo=alta?(nivel===2?1.75:3):nivel?5:9
  const cortes=nivel===2&&obra94?obra94.vadosCalle94(x,z,u,v,l):[],paralelas=[]
  if(nivel===2)for(const [px,pz,a,d,w] of cruces){
   if(abs(u*a+v*d)<.88||abs((px-x)*v-(pz-z)*u-w)>.52)continue
   const s=(px-x)*u+(pz-z)*v
   if(s>.93&&s<l-.93)cortes.push([s-1,s+1,false])
  }
  if(nivel===2)for(const c of ciclos){
   const det=u*c.v-v*c.u
   if(abs(det)<.58){
    if(abs(det)<.245&&l>=3.5){
     const dot=u*c.u+v*c.v,t=(x-c.x)*c.u+(z-c.z)*c.v,r=t+dot*l
     const w=((x-c.x)*c.v-(z-c.z)*c.u)/dot,m=det/dot
     if(max(t,r)>=0&&min(t,r)<=c.l&&max(w,w+m*l)>-1.46&&min(w,w+m*l)<4.04)paralelas.push({t,dot,w,m,det,l:c.l})
    }
    continue
   }
   const s=((c.x-x)*c.v-(c.z-z)*c.u)/det,t=((c.x-x)*v-(c.z-z)*u)/det
   if(s<=.93||s>=l-.93||t<0||t>c.l)continue
   const extremo=s+2.57*(u*c.u+v*c.v)/det,semi=1.19/abs(det)
   cortes.push([min(s,extremo)-semi,max(s,extremo)+semi,true])
  }
  if(l>3.1)for(const [X,Z,A,D,w] of garajes){
   if(A*u+D*v<.76||abs((X-x)*v-(Z-z)*u)>.03)continue
   const s=(X-x)*u+(Z-z)*v
   if(s<w+.6||s>l-w-.6)continue
   if(cortes.some(([a,d,,g])=>!g&&s+w+1.18>a&&s-w-1.18<d))continue
   if(ciclos.some(c=>{
    const dx=X-c.x,dz=Z-c.z,t=max(0,min(c.l,dx*c.u+dz*c.v))
    return (dx-c.u*t)**2+(dz-c.v*t)**2<(w+2.7)**2
   }))continue
   // Descartar un acceso aunque el árbol esté al fondo del andén.
   if(arboles.some(([a,d])=>abs((a-X)*u+(d-Z)*v)<w+.75&&abs((d-Z)*u-(a-X)*v)<2.9))continue
   cortes.push([s-w,s+w,false,true])
  }
  if(cortes.length>1)cortes.sort((a,d)=>a[0]-d[0])
  // Si la ciclovía discurre sobre la junta longitudinal con la vía o
  // el césped, salvar el escalón dentro de la propia franja. La acera
  // conserva su plano peatonal a partir de 1,48 m del eje ciclista.
  function perfil(s){
   for(const c of paralelas){
    const d=c.w+c.m*s,t=c.t+c.dot*s+c.det*d
    if(t<-.02||t>c.l+.02)continue
    const tras=d>1.285,h=min(1,(1.285-abs(tras?d-2.57:d))/.153)
    if(h<=0)continue
    const w=max(.245,min(2.52,tras?d-1.138:d+1.138))
    const y=.287-h*(tras?.126:.094)
    return tras?{frente:.287,fondo:y,a:max(.224,w-.315),b:w,rebaje:0,tras}:
                {frente:y,fondo:.287,a:w,b:min(2.548,w+.315),rebaje:h,tras}
   }
  }
  // El primer corte de un vado comparte el borde de una placa entera.
  // Interpolar en esa arista evita rendijas por la curvatura del MDT.
  function junta(s,d){
   const a=Q(s,.202,0),b=Q(s,2.57,0),p=Q(s,d,.287)
   const h=altura(a[0],a[2])
   p[1]+=h+(altura(b[0],b[2])-h)*(d-.202)/2.368-altura(p[0],p[2])
   return p
  }
  const acabado=acabadoAnden(ejes,x+l*.5*u,z+l*.5*v,u,v)||verde54?.acabado?.(x+l*.5*u,z+l*.5*v,u,v)
  // U mide el avance sobre la calle y V el ancho útil. El desplazamiento
  // entero de V identifica la sección sin desplazar el normal map repetido.
  // Conservar las caras originales para los alcorques y las rampas.
  // Separador de la Séptima junto al cruce de la 85. Seguir sus dos
  // bordes internos hasta la esquina, sin pintar el andén de los locales.
  const mediana85=i===5&&j===4&&acabado?.via==='Avenida Carrera 7'&&
   (z+v*l/2>800&&z+v*l/2<944)&&(v<0?x>1180&&x<1187:x<1190&&x>1185)
  const fase=((x*u+z*v)%58+58)%58
  const rutaAnden=!acabado&&l>1.95&&acabadoNorte(x+.5*l*u,z+.5*l*v,u,v)
  // Salitre: franja de ladrillo y adoquín gris (1), o losas de concreto con juntas de ladrillo (2).
  const andenZona=!acabado&&!rutaAnden&&andenPropio?.(x+.5*l*u-1.3*v,z+.5*l*v+1.3*u),origenJuntas=x*u+z*v
  const losas={},biseles={}
  // En la avenida: 1 quita los sardineles de colores, 2 también la baldosa del barrio y 3 pone el andén en ladrillo.
  const avenida=verde54?.sinPintar?.(x+u*l/2,z+v*l/2)??0
  const andenBarrio=barrio?.conAnden&&!acabado&&!centro&&!(avenida>1)?(t,s,e,w,Ws,We)=>barrio.anden(b,t,x,z,u,v,s,e,w,Ws,We):null
  // Ws y We: fondo de la losa en cada extremo, menor que 2,57 m en los islotes angostos.
  function pisoAnden(t,s,e,w,guia,Ws=2.57,We=2.57){
   if(andenZona===1&&w<1.3){
    const a=junta(s,1.45),d=junta(e,1.45)
    plano('paving',0x9ea6ad,[t[0],t[1],d,a],2.4);plano(nivel===2?'pavers':'paving',nivel===2?0xc99c8a:0xdc8a76,[a,d,t[2],t[3]],2.08) // de lejos, el mismo tono sin otra malla
    return
   }
   if(andenZona){
    plano('paving',andenZona===1?0x9ea6ad:0xb4bac0,t,2.9)
    if(nivel!==2||andenZona===1||Ws<2.57)return
    for(let k=ceil((origenJuntas+s+.13)/3);k*3<origenJuntas+e-.13;k++){
     const q=[junta(k*3-origenJuntas-.12,2.57),junta(k*3-origenJuntas+.12,2.57),junta(k*3-origenJuntas+.12,w),junta(k*3-origenJuntas-.12,w)]
     for(const r of q)r[1]+=.012
     plano('pavers',0xc08f7c,q,1.4)
    }
    return
   }
   if(andenBarrio)return andenBarrio(t,s,e,w,Ws,We)
   if(!acabado)return avenida===3?plano('pavers',0xc8a693,t,2.08):continua(losas,'paving',losaAnden,t,2.9)
   const canal=acabado.tipo+(guia&&acabado.guia&&!mediana85?5:0)
   const a=(fase+s)/2.9,d=(fase+e)/2.9,b=12288+canal
   const v=b+Ws/2.9,V=b+We/2.9,h=b+w/2.9
   if(losas.canal!==canal){losas.B=null;losas.canal=canal}
   continua(losas,'paving',0xffffff,t,2.9,[a,v,d,V,d,h,a,h])
  }
  let contador=k,drenaje=0
  // Un islote más angosto que las dos franjas de 2,57 m: cada una llega sólo hasta la mitad, no hasta la calzada del otro lado.
  const finales=remates.filter(r=>abs((r.x-x)*v-(r.z-z)*u)<r.w+.6&&(r.x-x)*u+(r.z-z)*v>-r.w-.6&&(r.x-x)*u+(r.z-z)*v<l+r.w+.6),libre=alFrente(x,z,u,v,l,finales.length?5.14:2.8)
  // Cuánto ha bajado el andén en el remate: 0 junto a la calle, 1 desde los 30 grados de la punta redonda.
  function bajada(s){
   for(const r of finales){
    const a=x+s*u-r.x,d=z+s*v-r.z,h=a*r.u+d*r.v,L=hypot(a,d)
    if(h>.02&&L<r.w+.6&&u*d-v*a>.5*L)return [min(1,2*h/r.w),r]
   }
   return null
  }
  // El sardinel se hunde hasta el asfalto y la losa cae hasta el piso de la peatonal. Si detrás corre el andén
  // de otra calle, sube hasta él como cualquier rampa de esquina: caer dejaría una zanja contra su respaldo.
  // Detrás, el asfalto llena la punta redonda, que quedaba en el piso de base.
  function rampa(s,e,m,n,r){
   const local=!centro&&barrio?.punta&&barrio.calzada(r.nombre,r.clase),Y=local?barrio.cota(r.u):.185
   const mezcla=(a,d,k)=>a+(d-a)*k,fondo=base+.008,ds=libre?libre(s):9,de=libre?libre(e):9
   const hasta=d=>d<2.8?max(.21,d/2):d<5.14?max(.35,d-2.57):2.57,ws=hasta(ds),we=hasta(de)
   const F=mezcla(.287,Y+.001,m),G=mezcla(.287,Y+.001,n),S=ds<5.14?.287:mezcla(.287,fondo,m),E=de<5.14?.287:mezcla(.287,fondo,n),p=mezcla(.305,Y+.001,m),q=mezcla(.305,Y+.001,n)
   // De lejos el sardinel hundido no se distingue de la losa: una sola cara hasta el asfalto.
   const fino=nivel===2,c=fino?.202:-.02,t=[Q(s,ws,S),Q(e,we,E),Q(e,c,fino?G:q),Q(s,c,fino?F:p)]
   if(andenBarrio)andenBarrio(t,s,e,c,ws,we)
   else if(avenida===3)plano('pavers',0xc8a693,t,2.08)
   else continua(losas,'paving',losaAnden,t,2.9)
   if(fino)plano('paving',tonos[0],[Q(s,.202,F),Q(e,.202,G),Q(e,-.02,q),Q(s,-.02,p)],1.42)
   if(ciclos.length)proyectar(t,false)
   const punta=(a,w)=>{const [X,,Z]=Q(a,w,0),h=(X-r.x)*r.u+(Z-r.z)*r.v;return h>.15?[X-(h-.15)*r.u,Y-.006,Z-(h-.15)*r.v]:[X,Y,Z]}
   // Entra 20 cm por debajo de la calzada: a tope, las dos mallas dejaban ver puntos de cielo en la junta.
   const relleno=[Q(s,-.02,Y),Q(e,-.02,Y),punta(e,-.02),punta(s,-.02)]
   if(local)barrio.punta(b,local,relleno,r)
   else plano('road',0xbcbcbf,relleno,6.3)
   if(!nivel||m===1&&n===1)return
   b.face('solid',[Q(s,-.02,.087),Q(s,-.02,p),Q(e,-.02,q),Q(e,-.02,.087)],caraBorde)
   if(ds===9&&de===9)b.face('solid',[Q(e,2.57,-.09),Q(e,2.57,E),Q(s,2.57,S),Q(s,2.57,-.09)],caraFondo)
  }
  function placa(s,e,f,g,bici=false,garaje=false,tactilLocal=false){
   const M=paralelas.length&&!f?perfil(s):null,N=paralelas.length&&!g?perfil(e):null
   if((M||N)&&!f&&!g&&e-s>.83&&(M?.tras!==N?.tras||abs(M.a-N.a)>.43)){
    const h=(s+e)*.5
    placa(s,h,0,0);placa(h,e,0,0);return
   }
   const A=finales.length?bajada(s+.01):null,B=finales.length?bajada(e-.01):null
   if(A||B)return rampa(s,e,A?.[0]??0,B?.[0]??0,(A??B)[1])
   const vado=f||g,m=M?.rebaje||0,n=N?.rebaje||0,p=.305-.103*f-m*.129,q=.305-.103*g-n*.129
   // El acceso peatonal termina en plano, la franja ciclista continúa
   // hasta la cota del sendero del separador y no tropieza con el respaldo.
   const S=M?M.fondo:bici?.287-.126*f:.287,E=N?N.fondo:bici?.287-.126*g:.287
   const desnivel=garaje?.085*(.61-.202)/(.61-.016):.085
   const F=M?M.frente:.287-desnivel*f,G=N?N.frente:.287-desnivel*g
   const enMediana=(interior127||pastoAnden||verde54)&&!vado&&!bici&&!M&&!N&&!garaje,mediana127=enMediana&&(interior127?.(i+'_'+j,x+u*(s+e)/2,z+v*(s+e)/2,u,v)||!!pastoAnden?.(x+u*(s+e)/2-1.3*v,z+v*(s+e)/2+1.3*u)||verde54?.(...(p=>[p[0],p[2]])(Q((s+e)/2,1.1,0))))
   // Rebajes y pasos de bicicleta en un separador angosto: la rampa de 2,57 m también cruzaba al carril del otro lado.
   const paso54=verde54&&!mediana127&&!garaje&&(vado||bici||M||N)?verde54(...(p=>[p[0],p[2]])(Q((s+e)/2,1.1,0))):0
   const angosto=typeof paso54==='number'&&paso54&&abs(paso54)<2.4?abs(paso54):0
   // Justo en el corte se mira 10 cm hacia adentro de la placa.
   const ver=(t,d)=>{const h=libre?libre(t):9;return h<2.8?h:d&&libre?libre(t+d):h}
   const hs=ver(s,.1),he=ver(e,-.1),hm=ver((s+e)/2,0),islote=min(hs,he,hm)<2.8
   // Donde empieza o termina el bordillo del frente la losa se parte una vez, en ese punto. De lejos no se parte:
   // la placa entera toma el ancho menor, que tampoco pisa la calzada.
   if(nivel===2&&islote&&max(hs,he,hm)>=2.8&&!f&&!g&&!garaje){
    let lejos=(s+e)/2,cerca=hs<2.8===hm<2.8?e:s
    if(hm<2.8)[lejos,cerca]=[cerca,lejos]
    for(let k=0;k<5;k++){const h=(lejos+cerca)/2;if(libre(h)<2.8)cerca=h;else lejos=h}
    if(lejos-s>.2&&e-lejos>.2){placa(s,lejos,0,0,bici);placa(lejos,e,0,0,bici);return}
   }
   const menor=min(hs,he,hm),mitad=h=>max(.06,(h<2.8?h:menor)/2),Ws=islote?mitad(hs):2.57,We=islote?mitad(he):2.57,cs=islote?min(.202,Ws):.202,ce=islote?min(.202,We):.202
   if(islote&&!M&&!N&&!mediana127){
    if(max(Ws,We)>.21){
     const t=[Q(s,Ws,F),Q(e,We,G),Q(e,ce,G),Q(s,cs,F)]
     if(vado||bici||garaje||andenZona===1){plano('paving',losaAnden,t,2.9);if(ciclos.length)proyectar(t,bici)}
     else{pisoAnden(t,s,e,.202,false,Ws,We);if(ciclos.length)proyectar(t,false)}
    }
   }else if(angosto){
    const t=[Q(s,angosto,F),Q(e,angosto,G),Q(e,.202,G),Q(s,.202,F)]
    plano('paving',losaAnden,t,2.9);if(ciclos.length)proyectar(t,bici)
   }else if(mediana127){
    // Un separador angosto trae su medio ancho, negativo si es de concreto: la franja de 2,57 m montaba en el carril del otro lado.
    const W=typeof mediana127==='number'?abs(mediana127):2.57,Y=W<2.57?.287:.25
    const [M,C,R]=mediana127<0?verde54.duro?.(x+u*(s+e)/2,z+v*(s+e)/2)??['paving',losaAnden,4]:['grass',0x99c67c,4]
    plano(M,C,[Q(s,min(W,Ws),islote?.287:Y),Q(e,min(W,We),islote?.287:Y),Q(e,ce,.287),Q(s,cs,.287)],R)
   }else if(M||N){
    const seccion=(t,r,a,b,W)=>{
     // En un islote las dos mitades se encuentran a ras en el centro.
     if(islote)return [[.202,a],[r&&!r.tras?r.a:.841,r&&!r.tras?a:.287],[1.48,.287],[W,.287]].map(([w,y])=>w<W?Q(t,w,y):Q(t,W,.287))
     const h=bici?a+(b-a)*1.278/2.368:.287
     if(!r&&a===.287&&b===.287)return [Q(t,.202,a),junta(t,.841),junta(t,1.48),Q(t,2.57,b)]
     return [Q(t,.202,a),r?Q(t,r.a,a):Q(t,.841,(a+h)*.5),r?Q(t,r.b,b):Q(t,1.48,h),Q(t,2.57,b)]
    }
    const a=seccion(s,M,F,S,Ws),d=seccion(e,N,G,E,We)
    // Si el eje coincide con el borde longitudinal, mantener el
    // asfalto coloreado hasta el otro costado sin cortar la pintura.
    const asfalto=m>.57||n>.57
    for(let k=1;k<4;k++){
     const t=[a[k],d[k],d[k-1],a[k-1]]
     if(islote&&hypot(a[k][0]-a[k-1][0],a[k][2]-a[k-1][2])+hypot(d[k][0]-d[k-1][0],d[k][2]-d[k-1][2])<.01)continue
     plano(avenida===3?'pavers':'paving',avenida===3?0xc8a693:losaAnden,t,avenida===3?2.08:2.9)
     proyectar(t,asfalto)
    }
    if(asfalto){
     const cierre=(w,y,m)=>Q(w,-.02-.51*max(0,12*m-11),y-.005*m)
     proyectar([a[0],d[0],cierre(e,q,n),cierre(s,p,m)],true)
    }
   }else if(bici){
    const a=Q(s,2.57,S),d=Q(e,2.57,E)
    plano('paving',0xc0cedf,[a,d,Q(e,.202,G),Q(s,.202,F)],2.9)
    proyectar([a,d,Q(e,-.02,q),Q(s,-.02,p)],false)
   }else if(vado){
    // Un garaje sólo modifica los primeros 61 cm y deja plana la
    // circulación peatonal, incluso en una calle de fuerte pendiente.
    const ancho=garaje?.61:1.48
    const rampa=garaje&&f&&g
    const a=f?Q(s,ancho,.287):junta(s,ancho),d=g?Q(e,ancho,.287):junta(e,ancho)
    superficie('paving',garaje?0xacb8c6:0xc0cedf,[a,d,rampa?Q(e,.016,q):Q(e,.202,G),rampa?Q(s,.016,p):Q(s,.202,F)],2.9)
    const t=[Q(s,2.57,.287),Q(e,2.57,.287),d,a]
    pisoAnden(t,s,e,ancho,garaje)
    if(ciclos.length)proyectar(t,false)
   }else{
    const t=[Q(s,2.57,.287),Q(e,2.57,.287),Q(e,.202,.287),Q(s,.202,.287)]
    if(rutaAnden&&!paralelas.length){
     const loseta88=rutaAnden===11&&x<637&&x>627&&z+v*(s+e)/2>365&&z+v*(s+e)/2<451
     const rojo=!loseta88&&(rutaAnden===11&&z>350&&z<1700||rutaAnden===94&&x<300)
     const tono=rojo?0xc8a693:0xd8cebf
     plano(rojo?'pavers':'paving',tono,t,rojo?2.08:2.9)
     if(nivel===2&&e-s>.36){
      // Alinear el relieve con los vértices del andén incluso en la ladera.
      const tira=(a,d,w,W,c,y=.006)=>{
       const P=(m,k)=>{const p=junta(m,k);p[1]+=y;return p}
       const vertices=[P(a,W),P(d,W),P(d,w),P(a,w)]
       const corte=obra94?.recortarCruce94(vertices)
       if(corte)tramoRecortado('solid',c,corte,1)
       else planoOriginal('solid',c,vertices,1)
      }
      tira(s,e,.23,.37,rojo?0x8a5545:0xa09581)
      tira(s,e,2.39,2.52,rojo?0x895342:0x938878)
      if(!rojo)tira(s,s+.018,.37,2.39,0x928a7f)
      if(loseta88){
       for(let j=0;j<6;j++)tira(s,e,.46+j*.345,.473+j*.345,0x978f82)
       for(let m=s+.32;m<e-.02;m+=.32)tira(m,m+.012,.36,2.4,0x9a9184)
      }else if(rutaAnden===11){
       tira(s,e,1.51,1.81,rojo?0xe0b164:0xcabb90,.009)
       for(let j=0;j<3;j++)tira(s,e,1.551+j*.09,1.579+j*.09,0xb08c51,.016)
      }
     }
    }else pisoAnden(t,s,e,.202,true)
    if(ciclos.length)proyectar(t,false)
   }
   const pintura=mediana85&&!vado&&!bici&&!M&&!N
   // Mantener la alternancia reglada del separador pintado. Para el
   // hormigón desnudo, variar los lotes según la posición de cada pieza.
   const lote=Math.imul(floor((x+s*u)*10),0x27d4eb2d)^Math.imul(floor((z+s*v)*10),0x165667b1)
   const color=pintura?(contador%2?0x343532:0xffc43b):tonos[(lote>>>0)%tonos.length]
   contador++
   const a=nivel===2?.016:-.02
   // Canal negativo reservado para la cara superior y el bisel. Mantener
   // las coordenadas compartidas incluso cuando una esquina cambia de ancho.
   const U=(fase+s)/1.42,V=(fase+e)/1.42
   if(!garaje||!f||!g){
    const tapa=[Q(s,cs,F),Q(e,ce,G),Q(e,min(a,ce-.01),q),Q(s,min(a,cs-.01),p)]
    const corte=obra94?.recortarCruce94(tapa)
    if(corte)tramoRecortado('paving',color,corte,1.42)
    else b.face('paving',tapa,color,uvSardinel(U,V,.202,a))
   }
   if(!nivel)return
   const h=nivel===2?p-.022+.017*(f+m):p,H=nivel===2?q-.022+.017*(g+n):q
   if(nivel===2){
    continua(pintura?{}:biseles,'paving',pintura?color:0xabbed6,
     [Q(s,a,p),Q(e,a,q),Q(e,-.02,H),Q(s,-.02,h)],1.42,uvSardinel(U,V,a,-.02))
   }
   const sardinel=[Q(s,-.02,.087),Q(s,-.02,h),Q(e,-.02,H),Q(e,-.02,.087)]
   const respaldo=[Q(e,2.57,-.09),Q(e,2.57,E),Q(s,2.57,S),Q(s,2.57,-.09)]
   const borde94=obra94?.recortarCruce94(sardinel),respaldo94=obra94?.recortarCruce94(respaldo)
   if(borde94)tramoRecortado('solid',caraBorde,borde94,1)
   else b.face('solid',sardinel,pintura?color:caraBorde)
   if(barrio&&nivel===2&&!vado&&!bici&&!M&&!N&&!mediana127&&min(cs,ce)>.2&&!verde54?.sinPintar?.(x+u*(s+e)/2,z+v*(s+e)/2))barrio.sardinel(b,Q,x,z,u,v,s,e)
   if(mediana127||angosto||islote)return
   // El respaldo de la franja no va por dentro de un carril de TransMilenio: ahí la losa ya la recortó.
   if(red.zonaTM&&red.invasionTM&&[s,(s+e)/2,e].some(t=>{const [x,,z]=Q(t,2.57,0);return red.invasionTM(x,z,.4)}))return
   // El respaldo que cae en el vano no se ve, pero sigue dando sombra: una franja oscura en el muro de la zanja.
   if(excavado((respaldo[1][0]+respaldo[2][0])*.5,(respaldo[1][2]+respaldo[2][2])*.5));
   else if(respaldo94)tramoRecortado('solid',caraFondo,respaldo94,1)
   else b.face('solid',respaldo,caraFondo)
   const franja=(m,c,d,D,y,rep)=>plano(m,c,[Q(s,D,y),Q(e,D,y),Q(e,d,y),Q(s,d,y)],rep)
   if(M&&(M.tras||M.b>1.89)||N&&(N.tras||N.b>1.89))return
   if(f&&g&&!bici&&!garaje&&!tactilLocal){
    franja('paving',0xedbd68,1.493,1.841,.294,1.1)
    if(nivel===2)for(let j=0;j<3;j++)franja('paving',0xce9c4d,1.539+j*.107,1.57+j*.107,.3,1.1)
   }
  }
  function* regular(a,d){
   if(d<=a)return
   const n=ceil((d-a)/maximo),paso=(d-a)/n
   for(let j=0;j<n;j++){
    placa(a+j*paso,a+(j+1)*paso,0,0)
    if(pausarAnden())yield
   }
   if(nivel!==2||d-a<9)return
   // Marco, lecho, nervaduras y travesaño. Mantener libres los rebajes.
   for(let s=max(drenaje,a+5.4);s<d-2.6;s+=24){
    drenaje=s+24
    if(obra94?.sobreCalzada94?.(x+s*u,z+s*v,.25))continue
    banda('solid',0x474640,s,s+.868,-.519,-.059,.197)
    banda('solid',0x1d1f1e,s+.047,s+.821,-.477,-.102,.2)
    for(let j=0;j<9;j++)banda('solid',hierro,s+.078+j*.084,s+.111+j*.084,-.484,-.096,.205)
    banda('solid',0x4e4e4a,s+.043,s+.827,-.309,-.274,.208)
    if(pausarAnden())yield
   }
  }
  let inicio=0
  for(let t=0;t<cortes.length;t++){
   let [s,e,bici,garaje,tactilLocal]=cortes[t]
   while(t+1<cortes.length&&cortes[t+1][0]-e<1.16){
    const q=cortes[++t]
    e=max(e,q[1]);bici||=q[2];tactilLocal||=q[4]
   }
   const a=s<.61?0:s-.54,A=max(s,a+.31),d=e>l-.61?l:e+.54,D=min(e,d-.31)
   yield* regular(inicio,a)
   placa(a,A,0,1,bici,garaje)
   if(pausarAnden())yield
   const n=ceil((D-A)/maximo)
   for(let k=0;k<n;k++){
    placa(A+k*(D-A)/n,A+(k+1)*(D-A)/n,1,1,bici,garaje,tactilLocal)
    if(pausarAnden())yield
   }
   placa(D,d,1,0,bici,garaje)
   if(pausarAnden())yield
   inicio=d
  }
  yield* regular(inicio,l)
 })
 yield
 // Esténcil pintado en los tramos largos. Las nueve muestras evitan
 // partir el símbolo entre un sardinel y el asfalto o sobre un rebaje.
 for(const {P,marcas} of ciclos)for(const {s,capas} of marcas){
  yield
  let minY=Infinity,maxY=-Infinity
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const p=s+i*.95,q=j*1.04
   let h=.174
   const [x,,z]=P(p,q,0)
   for(const [A,B,C,H] of capas){
    const u=B[0]-A[0],v=B[1]-A[1],a=C[0]-A[0],d=C[1]-A[1],det=u*d-v*a
    if(abs(det)<1e-6)continue
    const t=((p-A[0])*d-(q-A[1])*a)/det,m=((q-A[1])*u-(p-A[0])*v)/det
    if(t<-.001||m<-.001||t+m>1.001)continue
    h=max(h,A[2]+t*(B[2]-A[2])+m*(C[2]-A[2])+H-altura(x,z))
   }
   minY=min(minY,h);maxY=max(maxY,h)
  }
  if(maxY-minY>.012)continue
  // Sentidos opuestos. Cada ciclista conserva la derecha sin que la
  // orientación original del eje decida a qué lado se lee el símbolo.
  for(const dir of [-1,1]){
   const punto=(x,z)=>P(s+dir*z*1.12,dir*(.577+x*.74),maxY)
   const tinta=pts=>b.face('paint',pts,0xd9d6c6)
   for(const x of [-.369,.369]){
    const aro=(k,r)=>punto(x+r*Math.cos(k*Math.PI/5),-.142+r*Math.sin(k*Math.PI/5))
    let a=aro(0,.226),d=aro(0,.168)
    for(let k=1;k<=10;k++){
     const A=aro(k,.226),D=aro(k,.168)
     tinta([a,A,D,d]);a=A;d=D
    }
   }
   const linea=(a,b,c,d)=>{
    const k=.03/hypot(c-a,d-b),u=(d-b)*k,v=(a-c)*k
    tinta([punto(a+u,b+v),punto(c+u,d+v),punto(c-u,d-v),punto(a-u,b-v)])
   }
   linea(-.37,-.142,-.021,-.142);linea(-.37,-.142,-.148,.176)
   linea(-.021,-.142,-.188,.307);linea(-.299,.307,-.087,.307)
   linea(-.021,-.142,.255,.184);linea(-.148,.176,.255,.184)
   linea(.37,-.142,.207,.342);linea(.182,.342,.36,.342)
   linea(0,.472,0,.796);linea(-.21,.631,0,.796);linea(.21,.631,0,.796)
  }
 }
}
function cruces(b,d,nivel){
 if(!nivel)return
 for(const [x,z,a,w] of d[7]||[]){
  const u=Math.cos(a),v=Math.sin(a)
  const P=(l,t)=>[x+u*l-v*t,.211,z+v*l+u*t]
  const barra=(l,h,t,s)=>b.face('paint',[P(l,t+s),P(l+h,t+s),P(l+h,t),P(l,t)],0xc5c3b4)
  const m=Math.floor(w/.88)
  for(let k=-m;k<m;k++)barra(-1.17,2.34,k*.88+.24,.38)
  if(w>3.1)barra(2.18,.24,-w+.32,w-.39)
 }
}
// Asentar y medir en los mismos turnos. Si se dejan sin preparar, encuadre
// y Three recorren de golpe todas las mallas al incorporarlas a la escena.
// Una fachada suele repetir la misma planta en todos los pisos. Reutilizar
// el spline sólo dentro de un paso síncrono, antes de que pueda cambiar el MDT.
const cotasSector=new Float64Array(3*512)
function alturaEnCache(cotas,x,z){
 const k=(((x*109)|0)^((z*239)|0))&511
 if(cotas[k]!==x||cotas[k+512]!==z){
  cotas[k]=x;cotas[k+512]=z;cotas[k+1024]=altura(x,z)
 }
 return cotas[k+1024]
}
function* asentarSector(g,recalcular){
 const paso=2048*3,a=g.attributes.position.array,caja=new T.Box3()
 const bajo=caja.min,alto=caja.max
 for(let j=0;j<a.length;j+=paso){
  const fin=min(a.length,j+paso)
  cotasSector.fill(NaN,0,512)
  for(let i=j;i<fin;i+=3){
   const x=a[i],z=a[i+2]
   a[i+1]+=alturaEnCache(cotasSector,x,z)
   // Medir sobre el valor ya redondeado a Float32, igual que Three.
   const y=a[i+1]
   bajo.x=min(bajo.x,x);bajo.y=min(bajo.y,y);bajo.z=min(bajo.z,z)
   alto.x=max(alto.x,x);alto.y=max(alto.y,y);alto.z=max(alto.z,z)
  }
  if(a.length>=paso)yield
 }
 g.boundingBox=caja
 const esfera=g.boundingSphere=new T.Sphere()
 const centro=caja.getCenter(esfera.center)
 let radio2=0
 // El lote normal usa índices, posiciones vec3 y normales Float32.
 // En mallas de prueba u otros formatos delegar en la biblioteca.
 const normal=g.attributes.normal
 if(recalcular&&(!g.index||!normal||!(normal.array instanceof Float32Array))){
  g.computeVertexNormals()
  recalcular=false
 }
 const n=recalcular?normal.array:null
 if(n){
  const caras=g.index.array
  n.fill(0)
  // Misma suma ponderada por área y en el mismo orden de triángulos
  // que computeVertexNormals. Las caras degeneradas aportan cero.
  for(let j=0;j<caras.length;j+=paso){
   const fin=min(caras.length,j+paso)
   for(let i=j;i<fin;i+=3){
    const p=caras[i]*3,q=caras[i+1]*3,r=caras[i+2]*3
    const x=a[r]-a[q],y=a[r+1]-a[q+1],z=a[r+2]-a[q+2]
    const u=a[p]-a[q],v=a[p+1]-a[q+1],w=a[p+2]-a[q+2]
    const X=y*w-z*v,Y=z*u-x*w,Z=x*v-y*u
    n[p]+=X;n[p+1]+=Y;n[p+2]+=Z
    n[q]+=X;n[q+1]+=Y;n[q+2]+=Z
    n[r]+=X;n[r+1]+=Y;n[r+2]+=Z
   }
   if(caras.length>=paso)yield
  }
 }
 for(let j=0;j<a.length;j+=paso){
  const fin=min(a.length,j+paso)
  for(let i=j;i<fin;i+=3){
   const x=a[i]-centro.x,y=a[i+1]-centro.y,z=a[i+2]-centro.z
   radio2=max(radio2,x*x+y*y+z*z)
   if(n){
    const u=n[i],v=n[i+1],w=n[i+2],k=1/(Math.sqrt(u*u+v*v+w*w)||1)
    n[i]=u*k;n[i+1]=v*k;n[i+2]=w*k
   }
  }
  if(j+paso<a.length)yield
 }
 esfera.radius=Math.sqrt(radio2)
 if(n)normal.needsUpdate=true
}
// Ajustar los avisos antes de subirlos a la GPU. No modificar texturas
// compartidas ni mapas de datos. Los letreros cercanos conservan su resolución.
function* ajustarAvisos(locales,n,preparar,repinta){
 const limite=n?32768:8192
 if(repinta)for(const m of Object.values(locales))for(const k of ['map','emissiveMap'])if(m[k])m[k].userData.repinta=true
 for(const m of Object.values(locales)){
  const mapa=m.map
  if(!mapa)continue
  if(n===2||!mapa.isCanvasTexture){preparar?.(mapa);continue}
  const c=mapa.image,escala=Math.sqrt(limite/(c.width*c.height))
  if(escala>=1){preparar?.(mapa);continue}
  const copia=document.createElement('canvas')
  copia.width=Math.max(1,Math.round(c.width*escala))
  copia.height=Math.max(1,Math.round(c.height*escala))
  copia.getContext('2d').drawImage(c,0,0,copia.width,copia.height)
  if(telefono&&!repinta)vaciarLienzo(c)
  mapa.image=copia
  preparar?.(mapa)
  yield
 }
}
// Terminar fuera de la escena. El sector anterior sigue dando imagen y
// colisiones hasta que la nueva geometría, su relieve y sus normales estén listos.
// Las piezas fijas de una cuadra terminada se apoyan en la escena
// inmóvil. Propagar al montar, al mover la raíz y en consultas forzadas.
// Si cambia la jerarquía se vuelve al recorrido normal de Three.
function matricesSector(forzar){
 if(forzar||this.matrixWorldNeedsUpdate||this.matrixAutoUpdate||this.parent!==scene)
  T.Group.prototype.updateMatrixWorld.call(this,forzar)
}
function reabrirSector(){
 delete this.updateMatrixWorld
 this.removeEventListener('childadded',reabrirSector)
}
function* construir(t,d,n,locales,g,prepararProgramas,cortar,calle,catalogo){
 prepararMuros()
 const b=new Batch(g,false),alCompletar=[]
 if(n===2)b.apoyoSalto=scene.userData.saltos?.lote(g)
 const obra94=t.i>=-2&&t.i<=-1&&t.j>=-2&&t.j<=-1?{enCebra94,recortarCruce94,vadosCalle94,sobreCalzada94}:null
 if(obra94&&d[7]?.some(([x,z])=>sustituyeCruce94(x,z))){
  d=d.slice()
  d[7]=d[7].filter(([x,z])=>!sustituyeCruce94(x,z))
 }
 b.alCompletar=fn=>alCompletar.push(fn)
 g.userData.calleFija=true
 g.matrixAutoUpdate=false;g.updateMatrix()
 g.name='Sector '+t.id+' · '+n
 // La copia visual deja intactos los datos de colisión y la caché.
 // Los edificios modelados desde fotos van antes que el modelo de su calle.
 // Cada calle recibe la lista completa: hay andenes, postes y cerramientos
 // que sólo dibuja si encuentra cierto predio.
 const fotos=catalogo?.separarFotos(t.id,d)
 if(fotos)d=fotos.sinAvisos
 if(calle)d=calle.preparar(t,d,n)??d
 const dCalle=d
 if(fotos)d=fotos.quitar(d)
 separadores(b,d,n,t.i,t.j)
 yield* dibujarSeparadoresNorte(b,t.i,t.j)
 yield
 yield* dibujarMetro(b,t.id,n,altura)
 if(typeof dibujarFerrocarril==='function')yield* dibujarFerrocarril(b,t.id,n)
 yield* dibujarObras(b,t.id,n,altura)
 yield* dibujarParques(b,t.id,n,altura)
 const grupos=conjuntoDe(t.id)
 const lotes=grupos?d[1].filter(([id])=>!grupos.some(g=>g.mod.sustituye?.(id,t.id,n)||(n===2||g.dibujo==='parqueVirrey'||g.dibujo==='felicidad'||g.dibujo==='moderno'||g.dibujo==='japon'||g.dibujo==='octava')&&g.ids?.has(id))):d[1]
 if(!n&&t.i<2){
  // Una celda distante también puede contener cientos de predios.
  for(let i=0;i<lotes.length;i+=6){
   edificios(b,lotes.slice(i,i+6),n)
   yield
  }
  for(const [id] of fotos?.predios??[]){yield* catalogo.dibujarFoto(b,fotos,id,n);yield}
 }
 else{
  // Arriba los pisos deben ser horizontales, aunque el acceso siga la pendiente local.
  // Los edificios comparten vértices entre caras. Ajustar solo la copia
  // temporal que consume Batch protege esos originales y evita miles de slice.
  const cuatro=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],tres=cuatro.slice(0,3)
  // Las ventanas de distintos pisos comparten columnas. Conservar alturas
  // exactas sólo durante la construcción, antes del redondeo a Float32.
  const cotas=fotos?new Float64Array(3*512):null
  let revisionCotas=-1
  let medio,planta,ultimoX,ultimoZ,desnivel
  const local={g,alCompletar:b.alCompletar,face(m,pts,c,uv,norms){
   if(cotas&&revisionCotas!==revisionRelieve){
    cotas.fill(NaN,0,512);revisionCotas=revisionRelieve;ultimoX=Infinity
   }
   const cara=pts.length===4?cuatro:tres
   for(let k=0;k<pts.length;k++){
    const a=pts[k],x=a[0],y=a[1],z=a[2],p=cara[k]
    if(x!==ultimoX||z!==ultimoZ){
     ultimoX=x;ultimoZ=z
     desnivel=medio-(cotas?alturaEnCache(cotas,x,z):altura(x,z))
    }
    p[0]=x;p[1]=y+desnivel*min(1,max(0,(y-.16)/planta));p[2]=z
   }
   b.face(m,cara,c,uv,norms)
  }}
  for(const predio of fotos?[...lotes,...fotos.predios]:lotes){
   let bajo=Infinity,alto=-Infinity
   for(const p of predio[3]){
    const h=altura(p[0],p[1]);bajo=min(bajo,h);alto=max(alto,h)
   }
   medio=(alto+bajo)*.5;ultimoX=Infinity
   planta=max(3.4,min(predio[1]*2.9,alto-bajo+1.4))
   if(fotos?.datos.edificios[predio[0]]){yield* catalogo.dibujarFoto(local,fotos,predio[0],n,prepararProgramas?.aviso,b);yield;continue}
   const pasos=edificios(local,[predio],n,d[6],d,b,true)
   if(pasos)yield* pasos
   yield
  }
 }
 // Los predios ya han registrado qué garajes llegan al andén.
 yield
 const suelo=fotos?.suelo(d)??d
 yield* fasesSuelo(b,t.i,t.j,suelo,n,obra94)
 if(t.id==='4_5')yield* patioLiceo(b,n)
 if(t.j<=-4)yield* entornoNorte(T,mats,b,d,n,t)
 if(n===2)yield* jardines(b,suelo,t.i,t.j)
 yield
 if(grupos)yield* dibujarConjuntos(b,t,n,d,altura,T,mats)
 const ramas=arborizacion(b,suelo,n,true,t.id)
 if(ramas)yield* ramas
 yield
 cruces(b,d,n)
 if(n&&t.i>=2&&t.i<=5&&t.j>=0&&t.j<=1)yield* eje93(b,d,n,t.i,t.j,mats.estanque?'estanque':'steel')
 if(n===2&&locales&&d[6]?.length){
  const negocios=locales(b,d,n,true)
  if(negocios)yield* negocios
 }
 if(t.i===2&&t.j===0){
  b.subdividir=true
  const pasos=parque(b,n,true,d)
  if(pasos)yield* pasos
 }
 yield
 if(calle){
  const locales=b.materiales=Object.create(mats)
  g.userData.liberarCalle=()=>{
   for(const m of Object.values(locales)){m.map?.dispose();m.dispose()}
  }
  yield* calle.detalle({b:fotos?fotos.fueraDe(b):b,t,d:dCalle,n,altura,T,mats:locales})
  yield* ajustarAvisos(locales,n,prepararProgramas?.aviso,t.repinta)
 }
 if(b.terminar)yield* b.terminar()
 else b.finish()
 // El Virrey, TransMilenio y los pasos inferiores cambian el programa
 // de los materiales. Anticipar la variante que se verá en pantalla.
 // Conservar el material base para las normales y la sombra de cada suelo.
 const corte127=grupos?.find(g=>g.mod.cortar127)?.mod.cortar127
 const originales=cortar||corte127?g.children.map(o=>o.material):null
 if(cortar)cortar(g,t.i,t.j)
 if(corte127)corte127(g,t.id,T,mats)
 prepararProgramas?.(g)
 yield
 for(let i=0;i<g.children.length;i++){
  const o=g.children[i],m=originales?originales[i]:o.material
  // El agua recibe la sombra del entorno. Proyectarla también sobre
  // su propio lecho causa franjas de interferencia a pocos centímetros.
  o.castShadow=n===2&&!m.userData?.sinSombra&&m!==mats.corriente&&m!==mats.estanque&&m!==mats.piscina&&!m.userData?.sueloSeptima&&!m.userData?.normalesSuelo&&![mats.senalSitp,mats.vidrioSitp,mats.road,mats.adoquinUsaquen,mats.paint,mats.ladrilloVirrey,mats.pavers,mats.old,mats.grass,mats.paving].includes(m)
  o.receiveShadow=n>0
  // Las instancias llegan apoyadas en el relieve por su matriz.
  const recalcular=m===mats.grass||m===mats.road||m===mats.adoquinUsaquen||m===mats.old||m===mats.paving||!!m.userData?.normalesSuelo
  if(!o.isInstancedMesh){
   yield* asentarSector(o.geometry,recalcular)
   if(recalcular&&!telefono&&!o.userData.geometriaCompartida)yield* Batch.empacarNormal(o.geometry,true)
  }
  o.matrixAutoUpdate=false;o.updateMatrix()
  // Ya es definitiva: a la cola de subida, en paralelo con el resto de la cuadra.
  if(!o.userData.geometriaCompartida){
   // En celular se empaca primero, al final.
   if(!telefono||o.isInstancedMesh)scene.userData.encolarSubida?.(g,o.geometry,true)
   if(o.isInstancedMesh)scene.userData.encolarSubida?.(g,o.instanceMatrix,true)
  }
  yield
 }
 if(scene.userData.prepararEncuadre)yield* scene.userData.prepararEncuadre(g)
 if(n>=1&&scene.userData.prepararEspejo){
  // Durante un viaje la cámara aún está en el lugar de salida. El relieve
  // del destino ya está disponible al terminar la geometría del sector.
  const d=t.destino
  yield* scene.userData.prepararEspejo(g,d?new T.Vector3(d.x,altura(d.x,d.z)+2,d.z):undefined)
 }
 if(telefono)g.userData.sinCopias=true
 if(telefono)for(const o of g.children)if(o.isMesh&&!o.isInstancedMesh&&!o.userData.geometriaCompartida){
  const propia=Batch.grupoDe?.get(o)===g
  yield* empacar(T,o,4096,propia);soltarMalla(T,o,propia,scene.userData.recortePorTramos)
  // Con la pantalla de carga puesta, derecho a su búfer definitivo: por tramos quedaba dos veces en la GPU hasta el primer cuadro.
  if(propia&&o.geometry.attributes.position.count>2048)scene.userData.entregarGeometria?.(o.geometry)
 }
 // En computador, después de que la copia de los espejos leyó: subir y plegar por turnos.
 if(!telefono)for(const o of g.children)if(o.isMesh&&!o.isInstancedMesh&&!o.userData.geometriaCompartida&&Batch.grupoDe?.get(o)===g)plegarAlSubir(T,o)
 // Subir los atributos por tramos dentro de los turnos de la cuadra. Al
 // publicarla, Three los copia dentro de la GPU en vez de transferirlos en draw.
 if(scene.userData.subirGeometrias){
  const propias=[]
  for(const o of g.children)if(o.isMesh&&!o.userData.geometriaCompartida){
   propias.push(o.geometry)
   if(o.isInstancedMesh)propias.push(o.instanceMatrix)
  }
  yield* scene.userData.subirGeometrias(propias)
 }
 for(const publicar of alCompletar)publicar()
 // Las cajas de los sectores estáticos se pueden descartar en conjunto.
 g.userData.sectorEstatico=true
 if(g.children.every(o=>o.isMesh&&!o.matrixAutoUpdate&&!o.children.length&&!o.isSkinnedMesh)){
  g.matrixWorldNeedsUpdate=true
  g.updateMatrixWorld=matricesSector
  g.addEventListener('childadded',reabrirSector)
 }
 g.userData.accesos=b.accesos
 // Postes, señales y canecas del andén: la basura se saca al pie (calleViva.js).
 if(n===2)g.userData.postes=b.postes
 return g
}
function liberar(g){g.userData.liberarAvisosCentro?.();g.userData.liberarLetrerosFoto?.();g.userData.liberarCalle?.();g.userData.liberarCorteTM?.();scene.remove(g);const m=g.userData.rotulos;if(m){m.map.dispose();m.dispose();if(mats.rotulos===m)delete mats.rotulos}for(const o of g.children){if(!o.userData.geometriaCompartida){o.geometry.dispose();if(Batch.grupoDe?.get(o)===g)devolverMalla(o.geometry)}if(o.isInstancedMesh)o.dispose()}}
const radio=mobile?406:530
// Desde el aire no hay fachadas que tapen lo de atrás: el detalle llega más lejos que a pie.
// Con menos de 8 GB la mitad de cuadras: cada una en detalle ocupa unos 15 MB.
const corto=(globalThis.navigator?.deviceMemory??8)<8
const radioVuelo=mobile?406:corto?700:1000,medioVuelo=mobile?214:1100,finoVuelo=mobile?88:corto?250:450
const cuadro=(x,z,i,j)=>hypot(max(0,abs(x-i*256)-128),max(0,abs(z+115-j*256)-128))
export function sectores(prepararProgramas,cortar,medir,calles){
 // El catálogo es opcional. Si llega tarde, mantener la cuadra visible
 // mientras se prepara el reemplazo con el mismo presupuesto de trabajo.
 const modelosFoto=new Map(),esperanModelo=new Set()
 // En celular, los catálogos que fallaron se vuelven a pedir mientras la cuadra siga puesta: 5, 15 y 45 s, y luego cada minuto.
 const espejada=new Map(),faltaFoto=new Map()
 function repetirFoto(id){const n=(faltaFoto.get(id)?.n??-1)+1;faltaFoto.set(id,{n,cuando:performance.now()+min(60000,5000*3**n)})}
 function cuidarFotos(){
  const ahora=performance.now()
  for(const [id,f] of faltaFoto){
   if(!activos.has(id)&&!cache.has(id)){faltaFoto.delete(id);continue}
   if(ahora>=f.cuando&&activos.has(id)&&!esperanModelo.has(id)){const q=activos.get(id);pedirModelos(id,q.i,q.j)}
  }
  // Y los de cuadras que ya no están puestas ni guardadas se sueltan: manejando un rato se juntaban todos.
  for(const [id,mod] of modelosFoto)if(!activos.has(id)&&!cache.has(id)&&!recibidos.has(id)&&!peticiones.has(id)&&tarea?.t.id!==id){modelosFoto.delete(id);mod.olvidarFotos(id)}
 }
 let arriba=false
 let catalogoFoto
 function pedirModelos(id,i,j){
  if(modelosFoto.has(id)||esperanModelo.has(id))return
  esperanModelo.add(id)
  catalogoFoto??=import('./edificiosFoto.js')
  catalogoFoto.then(async mod=>{
   if(!mod.celdasFoto.has(id))return
   if(await mod.prepararFotos(id,()=>cuadro(ultimoX,ultimoZ,i,j))){modelosFoto.set(id,mod);faltaFoto.delete(id)}
   else if(telefono)repetirFoto(id)
  }).catch(e=>{catalogoFoto=null;console.warn('Sin modelos de fachada',e);if(telefono)repetirFoto(id)}).finally(()=>{esperanModelo.delete(id);pendientes=true})
 }
 const recibidos=new Map()
 const activos=new Map(),peticiones=new Map(),cache=new Map(),fallos=new Map()
 const tropiezos=new Map()
 let avance=0
 const tropezar=id=>tropiezos.set(id,(tropiezos.get(id)||0)+1)
 let objetivos=[],ultimoX=Infinity,ultimoZ=Infinity,proximo=0
 let pendientes=false,entorno=null,entornoVial=null,revision=0
 // Con la pantalla de carga puesta sólo se baja y se arma lo que hace falta para entrar. Lo de más allá compite por la red
 // y va adelante en la fila: la regla de abajo pone primero lo que se ve al fondo.
 let alcanceInicial=Infinity,soloBajar=false,alCeder=null
 // Adelantar la descarga a 96 m del sector, antes del cambio a
 // nivel 2 a 88 m. Las celdas ya en caché siguen el mismo camino.
 let locales,cargandoLocales=false,reintento=0,esperarHasta=0
 function acercarLocales(ahora){
  cargandoLocales=true
  if(!reintento)esperarHasta=ahora+2500
  // Su grafo incluye las tiendas y cafés. Una única promesa garantiza
  // que estén listos antes de montar las vitrinas y sus materiales.
  import('./locales.js').then(m=>{locales=m.locales},e=>{
   console.warn('No se pudieron cargar los comercios',e)
   reintento=performance.now()+4200;esperarHasta=0
  }).finally(()=>{cargandoLocales=false;pendientes=true})
 }
 // Conservar la caché de los sectores sin cambios. Sólo estos archivos
 // urbanos incorporan el arbolado nuevo de los parques y humedales.
 const arbolado3=new Set(`-12_48 -12_49 -12_50 -12_51 -13_48 -13_49 -13_50 -13_51 -13_52 -14_48 -14_49 -14_50 -14_51 -15_48 -15_49 -15_50 -15_51
-10_12 -10_13 -10_14 -10_15 -18_-46 -19_-46 -19_-47 -19_-48 -20_-48 -20_-49
-21_-49 -21_-50 -29_-58 -30_-57 -30_-58 -32_5 -33_5 -34_5 -34_6 -35_-44
-35_-45 -35_-46 -35_2 -35_3 -35_4 -35_5 -36_-44 -36_-45 -36_-46 -36_2
-36_3 -37_1 -37_2 -37_3 -37_4 -37_5 -38_0 -38_1 -38_2 -38_3
-38_4 -38_5 -39_0 -39_1 -39_2 -40_0 -40_1 -40_2 -41_-1 -41_0
-41_1 -41_2 -42_-1 -42_0 -42_1 -42_2 -43_-1 -43_0 -43_1 -43_2
-44_-1 -44_0 -44_1 -45_0 -45_1 -46_1 -47_22 -47_23 -6_13 -7_13
-7_14 -8_13 -8_14 -8_15 -9_12 -9_13 -9_14 -9_15`.split(/\s+/))
 const versionesUrbanas={"-10_-35":"ac7e45deec","-10_14":"7052fdb2b1","-10_15":"531a6bee9a","-10_17":"17f19e85af","-10_18":"26ef87a8bb","-10_24":"756d84a0dd","-10_25":"9a515b36b8","-10_43":"48e2da79e2","-10_50":"b932d985ef","-11_-12":"a0e3f5165c","-11_-13":"4aa3bcaa59","-11_14":"9bb405465c","-11_15":"a676d769e3","-11_23":"6c23207d80","-11_24":"4681607db1","-11_25":"0b20185477","-11_36":"cbd22b1a03","-11_37":"acbb507172","-11_43":"0b6c4c4ba2","-12_-11":"fde2d318a0","-12_-12":"46c8f55364","-12_-13":"b19e6e20aa","-12_-14":"6c07f030ea","-12_-15":"dc27a2f9ec","-12_23":"3414d769d3","-12_24":"6ea8a011a3","-12_25":"c4dc924cf9","-12_36":"65f084d107","-12_37":"669f41914a","-12_43":"7fd041b2f4","-12_47":"fff6654025","-13_-41":"8ee61f850b","-13_-42":"75fe875438","-13_-43":"256fa64c0d","-13_-6":"1bd6b1f74d","-13_13":"d1c57b4b0c","-13_22":"7450b8178d","-13_23":"22ea1e636d","-13_24":"6e1c335c57","-13_42":"cf191a7547","-13_43":"1e455777f0","-14_-43":"2100cd1781","-14_-44":"29a5f25b46","-14_-5":"927c9cec58","-14_13":"c6f5c68f92","-14_22":"e7d7bcdb59","-14_23":"edbbcad0b6","-14_24":"9cc7a9e5fe","-14_42":"2568594b99","-14_60":"19653b9605","-15_-5":"b2371b80ae","-15_13":"04af9bbfd6","-15_14":"8bb64ff492","-15_22":"dbc1ae9b15","-15_23":"b37181567c","-15_24":"9ef9002449","-15_33":"bb0fdbe54d","-15_42":"c7223ea6c8","-15_61":"a87769044e","-15_62":"a1d726a1f0","-16_-22":"6008172614","-16_-41":"9473149a38","-16_-42":"967b2a3657","-16_-43":"d498885815","-16_-5":"08e94fc69c","-16_13":"3d53802388","-16_14":"8c298852d8","-16_21":"494d6124ae","-16_22":"66a8d231e0","-16_23":"ffb0c56ab4","-16_41":"10ec653275","-16_42":"29b3e8d4bb","-17_13":"42469e927f","-17_14":"01ed4c62b2","-17_21":"58625a70ef","-17_23":"76a7158b90","-17_41":"315209cec0","-17_42":"48c2adda6c","-17_59":"5bd2a88d92","-18_13":"0380071628","-18_14":"a64712c81a","-18_20":"126e9ae3ab","-18_21":"21e99e48dd","-18_23":"1e52b76f7a","-18_41":"38aac6a02a","-18_42":"d1156fa2de","-19_-10":"fcea6db18f","-19_19":"d9c40ca41c","-19_20":"cbfa948cd8","-19_21":"59b031691d","-19_23":"6edb9bf943","-19_41":"5b52b68127","-19_42":"6553399d29","-1_-14":"17aaad8f06","-1_-15":"f0ffaabdab","-1_-16":"71fb26fc42","-1_-17":"61bd9e5491","-1_41":"73f18cc9b8","-20_-35":"ae83675e4e","-20_19":"6474706789","-20_20":"50e268d89d","-20_22":"45f15b2f5a","-20_23":"8ac6f24758","-20_41":"1736226ecc","-20_59":"d215d58bf9","-20_66":"b86db58f12","-21_-33":"aefc7d798a","-21_-34":"c1eefb9446","-21_-35":"3973ef163d","-21_19":"f790629dec","-21_22":"a150e3679b","-21_35":"6f98d2ff6c","-21_40":"f445001c6b","-21_41":"3060850cce","-21_64":"76213acb45","-22_-34":"5c788fb001","-22_-35":"54e4bf9574","-22_-36":"a17eb18a21","-22_-38":"461d6bd4ad","-22_-50":"f0ffcf9142","-22_22":"0326497fd1","-22_40":"a74ad6a7fe","-22_41":"18e1c8551b","-22_48":"c8837d72f9","-22_57":"759ce035e5","-23_-34":"6553046470","-23_-35":"95e77383f9","-23_-36":"4b8b02ff01","-23_-37":"95a13cb9c0","-23_-38":"d35de2763e","-23_-50":"e473d910e5","-23_21":"fbb75d9a32","-23_22":"18b0850253","-23_28":"d76e9594a3","-23_40":"2c1d5839ea","-23_41":"d569d24214","-24_-49":"394c049f7b","-24_-50":"3023f40d70","-24_21":"a8d0016282","-24_41":"8c98025c79","-24_42":"7d51ad29f6","-24_61":"d237a6f4aa","-25_-48":"a625f7ac00","-25_-49":"d8b3f00926","-25_-50":"19b78eb73b","-25_21":"9046f75e4a","-25_22":"7e01010bc2","-25_42":"b9570efb10","-26_-49":"40bd42e503","-26_-50":"6508f2de4d","-26_22":"2f7a6f836b","-26_23":"5e79a7ec9b","-26_24":"02a2111655","-26_31":"3aa9505b4a","-26_42":"abf2c5f92b","-26_43":"efe146a58f","-26_53":"3022286131","-26_54":"f44d3348bf","-27_24":"99a9991c83","-27_25":"e67cb12f3e","-27_31":"68c44a2b9b","-27_43":"547140d2c0","-27_44":"1291330a39","-28_44":"4079a8e614","-28_45":"eb835e8a13","-29_45":"3ce86a6539","-29_46":"8a90b8edbf","-2_-14":"d11d6f8e39","-2_-15":"57fd4b02d9","-2_-16":"9942d81be0","-2_-17":"221a52e1fc","-2_24":"fb801047a0","-2_41":"53cab163d6","-2_42":"7e2da3bdcc","-30_35":"f5948ce1c0","-30_45":"a219360966","-30_46":"ad214ca0f7","-31_-3":"8ab5866aa0","-31_-4":"d1122f88fd","-31_-52":"a935ae162d","-31_24":"ddfb8b73df","-32_-49":"ac6d5df40d","-32_-50":"6b475daff4","-32_-51":"7acef6e2d8","-32_-52":"be60acf099","-32_24":"2c48951146","-32_44":"0a77768a8b","-32_45":"62270a97a0","-33_-49":"b8a5558fb4","-33_-50":"5b00c2c353","-33_-51":"420f4def3f","-33_-52":"43cf2d492b","-33_44":"d689a4f427","-34_-49":"f2db4abc0a","-34_-50":"d231398082","-34_-51":"ece1bc3654","-34_-52":"c604f0b8a6","-34_43":"7cd5bfbf3d","-34_44":"54a8f89483","-35_-49":"b87fcd9232","-35_-50":"fdd60b2de4","-35_-51":"2269f99f98","-35_-52":"79a2f92e86","-35_-6":"508daae250","-35_43":"2094811d5b","-35_44":"774fc4bb8f","-36_-38":"401396fe9b","-36_-39":"f8a7bf33bb","-36_-45":"bb774859cd","-36_-49":"4a1606a326","-36_-50":"8e50ca5194","-36_-51":"14057e23b4","-36_-52":"a41436ff59","-36_-6":"5047a7afa9","-36_42":"8c8d2f8bbd","-36_43":"8e3eed22bb","-36_52":"b9f209b3c3","-37_-42":"7c9f65a702","-37_-43":"f115380ee2","-37_-44":"2999459da0","-37_-45":"dc66c9bac1","-37_-46":"a9678bc373","-37_-47":"f4fa483081","-37_-48":"31912c1ce0","-37_-49":"db71080cf1","-37_-50":"8a33fb698c","-37_-51":"001603727b","-37_-52":"82c776cb2a","-37_11":"1b7621558d","-37_25":"f42a65549f","-37_27":"24c0f44b82","-37_41":"c2e9b0902d","-37_42":"7ef44bc37e","-38_-4":"2dbcd627db","-38_-43":"4c154569a8","-38_-44":"ed6b507a67","-38_-45":"c307eccf85","-38_-5":"5a9cf9192a","-38_11":"5a01520f82","-38_26":"e0c3644a66","-38_27":"695004a369","-38_28":"2d3f7ed8fb","-38_34":"6b1b877c3f","-38_41":"c68eb0eff4","-38_42":"ea0db17bd2","-39_-3":"d71f729b16","-39_-4":"fd3e591429","-39_-5":"5e5408465d","-39_-6":"25d6e1b2b3","-39_11":"55d17e52fa","-39_25":"f4d2fb3e4b","-39_26":"19f6c1f0a5","-39_27":"73d3761988","-39_28":"7ef916fb1f","-39_33":"44c98582d1","-39_34":"497c464b1e","-39_40":"8042bbaf1a","-39_41":"7c4834d5b0","-3_-13":"b4e411bdc9","-3_-14":"ba3158df06","-3_-15":"917ac126b9","-3_-16":"3c6a5d2ea0","-3_-17":"157c66edec","-3_42":"f037aae1fa","-40_-4":"f2b672f84d","-40_-5":"01c47ffb7c","-40_-6":"f4c2d71066","-40_-7":"6c9207eba1","-40_-8":"625c8243a2","-40_25":"be4dfb29c6","-40_26":"75ac22eddb","-40_27":"b0ac070e6e","-40_28":"89404cde0d","-40_34":"c4f4c99115","-40_39":"626a883a1f","-40_40":"c592cf33bc","-40_49":"4171c78061","-40_50":"712ac36008","-41_-12":"a7de645684","-41_-13":"d54e8639b3","-41_-14":"9e55cf0088","-41_-15":"93606fdd8b","-41_-16":"ea85d3b085","-41_-19":"0ed04de6d6","-41_-20":"a328f02d1f","-41_-21":"f60fdf529e","-41_-22":"e2898c4da5","-41_-3":"c9061c4b15","-41_-4":"a00736382c","-41_-5":"6ec44fa3d7","-41_-6":"6c71d69201","-41_-7":"ec009c4b4c","-41_-8":"814a96042f","-41_26":"e0b3605527","-41_27":"3490bca5f1","-41_28":"5b79a6b76e","-41_32":"9c77b66fee","-41_39":"8397ef7014","-41_40":"c46e147350","-42_-11":"5c8497624d","-42_-12":"345c079385","-42_-13":"698ddca56b","-42_-14":"f0b2d6cfe1","-42_-15":"f6f3df093c","-42_-16":"54a01b166c","-42_-17":"31b5b82d17","-42_-19":"6140f63874","-42_-20":"9d45cddd94","-42_-21":"ebefa6ebca","-42_-22":"c531a782dd","-42_-23":"3d97f42ac8","-42_-3":"49508d199e","-42_-4":"c5f13820ff","-42_-5":"cbde5a6389","-42_-6":"6f95655135","-42_-8":"99d1b40844","-42_26":"43cd326c27","-42_27":"fad3726098","-42_28":"c61e241eb4","-42_38":"fd288f8727","-42_39":"5ddd3ebec4","-43_-10":"69f5d6fc8c","-43_-11":"287a3af833","-43_-12":"2f63bd8bf3","-43_-13":"cdc562913b","-43_-14":"2e26a3d26a","-43_-15":"4d60f50ca0","-43_-16":"3a48c147e7","-43_-17":"05ae2eaa98","-43_-18":"e6193c8838","-43_-19":"b523b570e8","-43_-20":"c809a96451","-43_-21":"6663d3c7b1","-43_-22":"67b5760020","-43_-23":"d11c909a87","-43_-3":"87cac67a8b","-43_-4":"accf200ac0","-43_-7":"83e0b28087","-43_-8":"9de0731be1","-43_-9":"af438445ff","-43_27":"96688049f4","-43_28":"8c0492e40b","-43_38":"2b775179d0","-43_61":"7bf0b3c946","-44_-12":"d679c371f5","-44_-13":"cfb1d10f7a","-44_-14":"280ad3d789","-44_-15":"2bb8befadf","-44_-16":"ad002d1e66","-44_-17":"cd9690ad24","-44_-18":"9d24215606","-44_-19":"1bd2f6b72b","-44_-2":"9ce81740d1","-44_-20":"4ab161f2cc","-44_-21":"d0aa3db2c0","-44_-22":"3ce0ab95c5","-44_-3":"09454bc63c","-44_-4":"ddae774ff3","-44_-8":"d52dcf150b","-44_-9":"8e2dbd209a","-44_26":"68369f905b","-44_27":"659e1c0210","-44_28":"bf975edffd","-44_38":"20beb98753","-44_39":"000b3c69fe","-45_-1":"8e8d7c0de0","-45_-10":"bb07556040","-45_-11":"f106ef2b49","-45_-2":"7a941d7ea7","-45_-3":"3482ca4ec3","-45_25":"abe21da689","-45_26":"3332b82777","-45_27":"24097cabd1","-45_39":"552edcf979","-45_40":"975fd580b7","-46_-1":"728d6890fe","-46_-2":"00a80540db","-46_0":"f8bcef3a9a","-46_1":"7b8667e4bf","-46_19":"db7fdf67a2","-46_20":"abc5cb0ae8","-46_21":"023714e992","-46_25":"5a8e4ff75d","-46_26":"f6a8e07c1b","-46_39":"968324c212","-46_40":"6f65e0e85a","-47_-1":"b4056aa3cb","-47_0":"b878843bed","-47_1":"c1e236055a","-47_18":"20b5bde0e7","-47_19":"8a94577bab","-47_2":"349ae52b26","-47_20":"aeacb8a705","-47_21":"513b04165c","-47_22":"f4b02d3574","-47_23":"eeb561f1eb","-47_24":"b2c570bbda","-47_25":"902b11722c","-47_26":"9072f5259a","-47_3":"41a26c18a2","-47_40":"dca224a272","-47_8":"eaaefc7a4b","-48_1":"a674ad2bf4","-48_14":"8d624177d9","-48_18":"574da7759d","-48_19":"70b6454a9a","-48_2":"f52d0ddcca","-48_20":"c3ac5bd007","-48_21":"ae68120ca1","-48_22":"ecdded784b","-48_23":"20159724f3","-48_24":"49b123e43b","-48_25":"ee42ec624e","-48_3":"6f1d5995ac","-48_40":"ff2b458c54","-49_1":"04964e669f","-49_10":"fa9ee0f655","-49_13":"406ebf54ed","-49_14":"a20481e138","-49_15":"43cc470441","-49_16":"8e07c450a5","-49_17":"4503c16d8c","-49_18":"270eceffc4","-49_19":"6e38ba1763","-49_2":"6806d46ac3","-49_22":"4b1c88df6f","-49_23":"88e69e8ec7","-49_3":"57e1d10e10","-49_40":"d6ddd8ea63","-49_8":"68e727fa94","-49_9":"67575dfd4c","-4_-13":"f100c0e8a0","-4_-14":"21aab16ca3","-4_-15":"966213c0cc","-4_-16":"ebe129ff3d","-4_42":"25bca86279","-50_1":"7019f87065","-50_10":"1cbbe1d386","-50_11":"d98d45babe","-50_12":"72abc5a033","-50_13":"8d1e13009d","-50_14":"37fa119528","-50_15":"3f9ff2805f","-50_16":"450839bf99","-50_17":"511964b6f0","-50_18":"a8d0116b11","-50_19":"bd02d93190","-50_2":"5076876756","-50_3":"166049f34b","-50_4":"fb7812d206","-50_5":"875e7bf33a","-50_6":"ec6a24504f","-50_8":"9e80cae7ec","-50_9":"2e6d48b456","-51_10":"e6ab6ddff1","-51_11":"5258b42475","-51_12":"8fea0a6c6e","-51_13":"1547320ff4","-51_14":"9d3a41520c","-51_15":"c8cb675329","-51_16":"2d80a18730","-51_17":"7628583ee7","-51_18":"8568a7e69f","-51_2":"00d1c78a0e","-51_3":"2e3a4b1e4e","-51_4":"7b2546627f","-51_5":"ebfb23467b","-51_6":"cf2961a4c3","-51_7":"c7d6234cb0","-51_8":"32be032eb2","-51_9":"8cf897e7b7","-52_10":"c5b8b25cb0","-52_11":"43979f6b21","-52_12":"6468013289","-52_13":"57217a56b8","-52_14":"7490c308ec","-52_15":"cac451c623","-52_16":"f21b898e68","-52_4":"c82bbcb6e3","-52_5":"0a18195bb5","-52_6":"9a37d1f4d2","-52_7":"85d5bcda4f","-52_8":"906624460e","-52_9":"ac57f5ab51","-53_10":"7f32210614","-53_11":"24c85129aa","-53_12":"7b6cbe1284","-53_13":"4f138225ee","-53_14":"588cf0a63b","-53_15":"668bedee13","-53_16":"78aa847ea9","-53_7":"2213ec7451","-53_8":"762d5782d6","-53_9":"b47d5ac46b","-54_10":"f4fd64bf48","-54_11":"6f34e5fcc3","-54_15":"f0eab4bba3","-54_9":"d361594de4","-5_-13":"0375cb2290","-5_-14":"6bd87178cf","-5_-15":"36406b5a2d","-5_-16":"8066e686b0","-5_41":"92bb136ae2","-5_42":"20056cd891","-5_60":"49cfd9a01c","-6_26":"6190420bfd","-7_16":"86d7cdf11a","-7_17":"c84aecbdd1","-7_18":"70af4072dc","-7_19":"a3b5e6ab86","-7_26":"37f974ec2b","-7_43":"a4d1319dba","-7_44":"a2f79da711","-8_17":"7e12ea4169","-8_18":"72fe63a85d","-8_24":"c6312f4e9a","-8_25":"f1f4c924f3","-8_26":"96c2cff907","-8_43":"b80357bc51","-8_44":"a4202c0d44","-9_17":"3cfecb2c9a","-9_18":"f14ba952d9","-9_24":"31ef2d6fe4","-9_25":"743a802df6","-9_43":"e850921975","-9_50":"eca6b8ac8a","0_-15":"3643e427bc","0_-16":"cee89ab0b4","0_-17":"dde87f5ee5","0_12":"9af90bc3d8","0_20":"d06403dac6","0_26":"df587bd925","0_41":"ab5fdc8654","10_26":"8543dabb0a","10_27":"0417cdb1f9","10_28":"5a4cb5fe22","11_26":"e5867aece5","11_27":"6f549a92da","11_28":"1c34f078ab","11_29":"7a8a1392cd","12_-4":"346b233bd6","12_-5":"b0d4873527","12_-6":"6c07e9c837","12_26":"126ccbd01c","12_27":"54786ca271","12_28":"58374928a6","12_29":"b093ff6c7a","13_-4":"6a08fda3de","13_-5":"de7dc6dd98","13_-6":"3c7d5a12ac","13_26":"4a4e7d57ca","13_27":"71288aaf55","13_28":"8efcdbb29f","13_29":"26b3875f6d","13_47":"e98268fabe","14_-4":"65916f1928","14_-5":"67cbc789f1","14_-6":"21441e9cd5","14_26":"e911ad7221","14_27":"494b10c2ec","14_28":"f7979fcc61","14_29":"eae0c0dc96","14_30":"901140a57d","14_47":"c1d0ee45d5","15_-3":"dd47cb7156","15_-4":"19996882ec","15_-5":"088723a25c","15_-6":"38fd679e4c","15_29":"01b2ba5649","15_30":"9abcea45ac","16_-2":"771190b402","16_-3":"e619597852","16_-4":"e14aec0a70","16_-5":"f87550444d","16_33":"b1dd482f5f","16_34":"b9b35db469","17_-2":"40e991ce15","17_-3":"4334553cb5","17_-4":"9d1db419a9","17_-5":"667424c479","17_33":"268c559807","17_34":"5ad9b1618a","18_-2":"50606e5fbc","18_-3":"f7772e92e8","18_-4":"df531a1748","18_-5":"59c170258f","19_-2":"1996a4b9ed","19_-3":"c31bbabfe4","19_-4":"4dd8207b39","1_-20":"07e882a148","1_-21":"8549c7bfa0","1_12":"08c42783fd","1_13":"0e4ee4080c","1_14":"d92776629e","1_15":"93f50dc7d5","1_26":"d2018c5f0c","1_41":"cb86e327ac","20_-2":"bdd645fbe0","20_-3":"9dd48430ff","2_-19":"7972b9a288","2_-20":"14589a4b26","2_-21":"6bc805e78c","2_-22":"c81aed9560","2_16":"209ae4f94b","2_17":"b532360d47","2_18":"bdaa4f1e33","2_19":"1169f68bc1","2_41":"38db556550","3_-17":"dd92956049","3_-18":"f32821a7cb","3_-19":"2916ed5b17","3_-20":"c6f719d5d4","3_-21":"a00d2b7a77","3_-22":"0d8496bfaf","3_19":"8435b8fd1b","3_20":"11dd723620","3_21":"afde271bc2","3_22":"9c8a4c2886","3_38":"337a9064eb","3_39":"15af673948","3_40":"7653f1a284","3_41":"cb82317ca2","4_-17":"be313d490a","4_-18":"55ff630259","4_-19":"202291d181","4_-20":"bc150ea292","4_-21":"1c297b7ab8","4_22":"3cfb3ec24d","4_23":"7f4bbcecb9","4_24":"f1cfa3a6e5","4_25":"7f652c9956","4_26":"0e8fb589ee","4_29":"1cce63c6b1","4_30":"d559ab674d","4_31":"d9cd7fb374","4_32":"d2f369c245","4_33":"78115f28ef","4_34":"6898938494","4_35":"d6e4d16832","4_36":"44b6e4a5f2","4_37":"bda718ba5b","4_38":"c85f2e6693","4_39":"5e449cb038","5_-12":"e74efa1698","5_-20":"766289804a","5_-21":"2e020ee544","5_29":"473bd5cede","5_30":"6c15d78a42","5_38":"f4b52b4842","6_-12":"411b51625d","6_-13":"a5fa337e2b","6_23":"b58fc6d2f8","7_-12":"66a07b7554","7_-13":"c373f106e9","7_42":"759f8605f0","8_14":"161fe24c6d","8_16":"fb113298b3","9_47":"fc6f96669d","-10_26":"e3f3e2f97c","-10_27":"47e2864b07","-10_28":"f75a755a62","-10_30":"01dbfdf0c1","-10_31":"3bbb9dd800","-10_53":"101897d3ee","-10_54":"ca922df0dc","-10_55":"9465d72594","-10_56":"baa944d977","-10_57":"4f58347a8e","-10_58":"19b556b0c1","-10_59":"3a63999d2c","-10_60":"6aebb28b17","-10_61":"50a6d0feb8","-10_62":"4a5f9bfb88","-11_26":"8ad729945c","-11_28":"e0986345af","-11_29":"6dcb2f0292","-11_31":"6630f9241b","-11_53":"48d69699a3","-11_54":"a37b37ee9a","-11_55":"5730d3f174","-11_56":"b372b88b10","-11_57":"b24c3d2f5e","-11_58":"e3a75cf807","-11_59":"64ab20cf16","-11_60":"b394925972","-11_61":"d4ddd07e80","-11_62":"31fe6a74ce","-12_26":"c56486e7cf","-12_28":"398fc7c73d","-12_31":"d1546f5f9a","-12_32":"04acd71eb5","-12_54":"e9954c742d","-12_55":"a23730e4c4","-12_56":"dbd9c8184f","-12_57":"d680335868","-12_58":"479a4ea9b6","-12_59":"be8e9f48e6","-12_60":"c7281c0cc9","-12_61":"4490ec19f7","-12_62":"5205bb758f","-13_25":"dbbcb1bb41","-13_27":"288b7edf68","-13_31":"ea2fff881f","-13_51":"ae9067c225","-13_53":"b22060ce51","-13_55":"4ab1a071bf","-13_56":"940c555077","-13_57":"56cab718c4","-13_58":"054e05bac0","-13_59":"732cb32e75","-13_60":"16864e13e6","-13_61":"bcf93ea585","-14_29":"aabc98e637","-14_31":"d8655cb143","-14_32":"f096fb7eb5","-15_25":"3e3ff0f95e","-15_26":"c76f558f13","-15_31":"5cc432c54a","-16_25":"3280284389","-16_26":"beb7adf1b1","-16_27":"f19136141e","-16_30":"3b21e6f196","-16_31":"9b5e303491","-16_37":"284b532db3","-16_44":"fd34ddd2d0","-17_24":"f5627863aa","-17_25":"b2e557c29c","-17_26":"c95e4e5118","-17_28":"a2043eab8b","-17_32":"301ce68faf","-17_33":"441a5a0962","-17_34":"82520b86d3","-17_35":"72c955c6d2","-17_36":"24c91d7a24","-17_37":"b56accf9b9","-18_24":"595f66b49c","-18_25":"cd7720442a","-18_26":"252b8033d5","-18_28":"b61731dfc3","-18_29":"806f5a797d","-18_31":"69500dafd3","-18_32":"d21d4e53ec","-18_33":"c736d165cf","-18_34":"90cd9e1731","-18_35":"6c06579621","-18_38":"ee4726875c","-18_40":"d82cb4bddb","-19_24":"316fdb596c","-19_25":"9a85eaf70d","-19_26":"4840ac6fb2","-19_27":"d5e753f779","-19_28":"c986fdab61","-19_32":"3b7bfdb7ee","-19_33":"4b4b0fa590","-19_37":"6258bf1eaf","-19_38":"4840c9bcee","-20_24":"fa7bd8d7de","-20_26":"5a265872d8","-20_29":"bb8d05ff81","-20_30":"b88379f9cf","-20_31":"356dc31057","-20_32":"e181961dfc","-20_38":"5c71e7bac1","-21_25":"91ec935797","-21_26":"c1b81adbd1","-21_27":"5dae5eeeff","-21_28":"b5eb9d5a20","-21_29":"338df8bf49","-21_31":"3f932463a0","-22_24":"e1c949fafe","-22_25":"075f249929","-22_27":"d89ab8c726","-22_28":"20cef69b4a","-22_29":"3a9d56ce63","-22_30":"595857e1ba","-23_27":"318ff0863d","-23_29":"f81e0f5e00","-23_31":"a347ee83dc","-23_32":"2817a13cbb","-24_27":"7eab1ce35c","-24_30":"b080d5b245","-25_28":"7e5d82357c","-25_29":"d3aa021f23","-26_30":"6426f91ee9","-3_60":"1faa7a286d","-41_45":"e128a63bbd","-42_45":"778cab3960","-43_43":"8a2636d0be","-43_44":"210baf5f2f","-43_48":"93f8793884","-43_52":"15d6eca1f1","-43_53":"44eb9c4887","-44_47":"644d93ad14","-44_50":"efc06e1dbc","-45_47":"eb93a1f1b6","-47_49":"54b496b28d","-47_58":"f563d1e460","-47_59":"3a96143ee3","-48_56":"3cb51e8376","-48_58":"ccacac7dec","-48_59":"4ee907d215","-49_50":"d242fb6585","-49_58":"6620e20dd7","-4_59":"0e3fa272e7","-4_60":"ae11238891","-50_49":"f252e7714c","-50_50":"357d95006a","-50_51":"6b1b10c00a","-50_52":"7996239e76","-50_53":"00da67a947","-50_57":"9e702ce4ed","-50_58":"a16b336164","-51_48":"dc86f3309c","-51_49":"0ac833488e","-51_50":"c0e619aba3","-51_51":"fc6932ad07","-52_48":"fe58a401df","-52_49":"8b6066e6d6","-52_50":"692cde937d","-5_58":"9d44308bec","-5_59":"8d8317dfe0","-6_57":"d71e00f0cf","-6_58":"fe6fdaa0cc","-6_61":"5237648f79","-7_37":"3e12e27faa","-7_38":"0b6a85eb90","-7_56":"01ebef5a46","-7_57":"4a9bfcd3ec","-7_58":"b2602ee365","-7_59":"1183ade80d","-7_61":"374cf1312b","-8_35":"065c298b5c","-8_36":"2034f36c95","-8_37":"b02198cece","-8_55":"acc701fc24","-8_56":"59fd025f46","-8_57":"f82b87db6d","-8_58":"7a2c58531a","-8_61":"d9cc1a8db6","-9_36":"7110cd8368","-9_54":"4d76fd8640","-9_55":"e6d69f89cc","-9_56":"27e1091ac4","-9_57":"c63db5abd0","-9_58":"ed79a1d21e","-9_60":"4e3a9bcfe8","-9_61":"01b4d2a1e3","-9_62":"622ba3f10d","-18_68":"c040a8a9db","-2_46":"29a4c9eeea","-3_43":"22d5a0e2a5","-5_44":"27c3d40de6","-5_45":"9e4d530c10","-6_44":"87b944610d","-16_-49":"eaab713b07","-16_-50":"cf948cc747","-17_-48":"b1525626da","-17_-49":"2230922f6e","-17_-50":"1eaff4666d","-17_-51":"962de2900f","-17_-52":"d83cdea63c","-17_-53":"b13704b5f4","-18_-37":"edad388d3f","-18_-38":"24695d6be6","-18_-49":"bb2a321cff","-18_-50":"9f79d4e0ab","-18_-51":"5ca3e5127a","-18_-52":"a1584157cb","-18_-53":"c018329755","-18_-54":"a21ab68452","-18_-55":"dd04697309","-18_-56":"159e92a56c","-19_-52":"30a531acbf","-19_-53":"af399a0cfe","-19_-54":"783ab8fd84","-19_-55":"c80c7c8d2b","-19_-56":"176dbb64d8","-19_-57":"cc1aa117c9","-19_-58":"ddc166140b","-20_-36":"f10e841d47","-20_-52":"a100abcf7d","-20_-53":"d6bd94844a","-20_-54":"8690ca9d83","-20_-55":"541ec0470d","-20_-56":"04d1ba5516","-20_-57":"63f2211226","-20_-58":"4674d8ec57","-20_-59":"399af6a1dd","-21_-52":"611127a64e","-21_-53":"a535912b0c","-21_-54":"18c8f35b42","-21_-55":"22aecf9c7d","-21_-56":"36e2b6b31b","-21_-57":"da185fbe9d","-21_-58":"6a49827703","-21_-59":"a6afed7532","-22_-52":"af9d776cac","-22_-53":"6edd1ad80c","-22_-54":"9eb669a52e","-22_-55":"cfda3af739","-22_-56":"b7c27f7d47","-22_-57":"f92cdd8d79","-22_-58":"aadbac7aa0","-22_-59":"48a0284693","-22_-60":"1bb092b4a5","-23_-52":"e0136a418d","-23_-53":"2cc0eebe4f","-23_-54":"81ee13c93a","-23_-55":"c3a40b9b68","-23_-56":"88678e5364","-23_-57":"b41b6e7eec","-23_-58":"7e843cc03d","-23_-59":"f7dd00ebcf","-23_-60":"2dcecb5848","-24_-52":"2a051cc71f","-24_-53":"fdba4aa786","-24_-54":"2b9aec17c3","-24_-55":"78da61dcb2","-24_-56":"ae8791ea3a","-24_-57":"636beaba49","-24_-58":"f3709916f9","-24_-59":"b6f83fb684","-24_-60":"de82597e45","-25_-52":"ac48cd5e6d","-25_-53":"83bf0d147a","-25_-54":"4a428ff696","-25_-55":"a29049225c","-25_-56":"c67916fec7","-25_-57":"dabc8b66da","-25_-58":"c4b47e2878","-25_-59":"74154d7389","-25_-60":"5e3ac0679e","-26_-37":"5d66b0aa48","-26_-52":"b755311e61","-26_-53":"dd72ebc244","-26_-54":"e2b1f9acdb","-26_-55":"b37832909b","-26_-56":"15f7a3390f","-26_-57":"1786b06d32","-26_-58":"2d4d74fd2c","-26_-59":"d1f8edd7dc","-26_-60":"48fdb2574d","-26_-61":"fdae6a5f46","-27_-36":"b538b27e8e","-27_-37":"0c142a960e","-27_-52":"78619f8cbf","-27_-53":"af226385dc","-27_-54":"8455711223","-27_-55":"b4f68284e7","-27_-56":"a6408799df","-27_-57":"fc65533b98","-27_-58":"0f83d75615","-27_-59":"1b9fd1bafc","-27_-60":"8c0990f7d1","-27_-61":"6d63822df2","-28_-35":"e41a3a6f77","-28_-36":"1ddef2dce9","-28_-37":"64338c8af9","-28_-51":"3bb740e16e","-28_-52":"6f392d5b1c","-28_-53":"5c95acb289","-28_-54":"e46f358102","-28_-55":"046c3c661a","-28_-56":"e547b13682","-28_-57":"42d06e03e1","-28_-58":"fdc4cd2b98","-28_-59":"19403b822f","-29_-34":"6f79829e6a","-29_-35":"6ec4af1625","-29_-36":"c7d09bb883","-29_-37":"5dd4a05cf0","-29_-39":"9082f9138a","-29_-40":"9d2f03df1e","-29_-51":"00cf6ce6ec","-29_-52":"27f1c89cce","-29_-53":"e058b8357c","-29_-54":"c01dea3292","-29_-55":"05834cd05a","-29_-56":"9279af902d","-29_-57":"66aa1b81d4","-29_-58":"a178257364","-30_-37":"916d79d51e","-30_-38":"2069b7a8b7","-30_-39":"eee985db4e","-30_-40":"fb47ca313c","-30_-52":"cb3914aebb","-30_-53":"d5c854f9e7","-30_-54":"fb13f76dcd","-30_-55":"7cca4a79b3","-30_-56":"f7ada24cca","-30_-57":"363d2e5a49","-30_-58":"2b71aad77f","-31_-37":"a6f96ddf1c","-31_-38":"20417b2796","-31_-39":"c741e5bad4","-31_-40":"e92086fc1c","-31_-53":"bc19e51d6b","-31_-54":"782602b5eb","-32_-37":"28d8d5b7a1","-32_-38":"e4ef38432a","-32_-39":"14045c687b","-32_-40":"0a8e6d7f09","-33_-37":"2337e0eb0c","-33_-39":"7c9ef826b6","-33_-40":"f391d0bc1d","-34_-37":"4a5ae20369","-34_-39":"391dbae35c","-34_-40":"581a1e64f2","-35_-37":"1fc50477d6","-36_-37":"eb972f114b","18_74":"8d15670570","18_75":"d0370a25bc","19_74":"d70b4e6128","8_82":"c9972d81dd","-34_58":"3eaf88575b","-34_59":"2e55081eed","-35_58":"03f5d1549b","-35_59":"37d1ce690b","-35_60":"ac1dd9ec6f","-35_61":"fce0fc8f7c","-35_62":"02780ccc53","-35_63":"bf975be9d2","-35_64":"9935e62679","-35_65":"526c0014be","-35_66":"5bfc8e23ea","-35_67":"a050d584be","-36_58":"44119a87f6","-36_59":"8bbaee7159","-36_60":"09f669fd21","-36_61":"5d02875f80","-36_62":"cfc736564a","-36_63":"5b1555824b","-36_64":"70b06c5f54","-36_65":"daf2b27a69","-36_66":"15b1fcc7ad","-36_67":"809ac19c7a","-37_58":"15a15ca107","-37_59":"6dc2673b18","-37_60":"6c48237f24","-37_61":"86e180778e","-37_62":"bfefeb79ee","-37_63":"7238d550cc","-37_64":"ce05ac6d9f","-37_65":"9f99c9dcd7","-37_66":"4dbe6d14fd","-37_67":"6a19d07c9a","-38_58":"57676d781b","-38_59":"62c538f4e7","-38_60":"a532aabcf8","-38_61":"cdf0acec4a","-38_62":"2e9fcc240b","-38_63":"94d9c2571f","-38_64":"bccbeec069","-38_65":"c734f641ab","-38_66":"66da1191cd","-38_67":"2b1ae3722b","-39_59":"ddbdb2c6a0","-39_60":"a4e56556da","-39_61":"52cad30c48","-39_62":"112ccdd917","-39_63":"984a418668","-39_64":"2907fb7c30","-39_65":"81aa6fc844","-39_66":"5560ee1170","-39_67":"e835fe23f9","-40_59":"23a48c8b55","-40_60":"b373c06a8f","-40_61":"8e90ec0de3","-40_62":"d82c5bb9da","-40_63":"f02495fdb3","-40_64":"dd48c42178","-40_65":"3cf5f90a71","-40_66":"bfcfb7c428","-40_67":"f8ee2fcb04","-41_59":"d5584a4324","-41_60":"6258626d20","-41_61":"3a36e90c94","-41_62":"f2cd7f4efd","-41_63":"9a60c75d08","-41_64":"39d9fabe89","-41_65":"c911213dbf","-41_66":"620149e083","-41_67":"e876408d3d","-42_59":"66e52308b0","-42_60":"17cd8f93a3","-42_61":"956140e1f1","-42_62":"c0ec3cbfa5","-42_63":"069a9cd8ef","-42_64":"86c723491a","-42_65":"bf189c2213","-42_66":"4be4aa2fe7","-42_67":"ba694c526a","-43_60":"c747ab6d1d","-43_62":"4053e4550e","-43_63":"5f7a20db56","-43_64":"5d9da948a0","-43_65":"38e0bc5e4a","-43_66":"5e0c817edf","-43_67":"d3c3472f7b","-44_61":"05dcd5ef2d","-44_62":"c03926d61e","-44_63":"b7afe2aa14","-44_64":"9e2a3134f9","-44_65":"3616d81606","-44_66":"96063ceb36","-44_67":"913f108b63","-45_61":"ca10dba1d5","-45_62":"daa8f894c8","-45_63":"895e4beda5","-45_64":"6633c69e6c","-45_65":"156ebcdc7d","-45_66":"36862233b6","-45_67":"67cae59d7c","-46_61":"92520a8cec","-46_62":"3c8a0345a3","-46_63":"4caace7d4b","-46_64":"79369ac82c","-46_65":"8f9c245982","-46_66":"1fb483ffd1","-46_67":"bb3c2b5b5c"}
 // CELDAS4 inicio (generado por source/versionar_celdas.mjs)
 const celdas4=new Set(`-56:53,54
-55:53,54
-54:9,10,11,15,52,53,54,56
-53:7,8,9,10,11,12,13,14,15,16,53,54,55
-52:4,5,6,7,8,9,10,11,12,13,14,15,16,48,49,50,54,55,56,57
-51:2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,48,49,50,51,54,55,56,57
-50:1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,49,50,51,52,53,55,57,58
-49:1,2,3,7,8,9,10,13,14,15,16,17,18,19,22,23,40,50,52,58
-48:1,2,3,7,8,14,18,19,20,21,22,23,24,25,40,42,55,56,58,59
-47:-1,0,1,2,3,8,18,19,20,21,22,23,24,25,26,40,42,43,49,57,58,59
-46:-2,-1,0,1,8,9,19,20,21,24,25,26,39,40,41,42,57,58,61,62,63,64,65,66,67
-45:-11,-10,-3,-2,-1,23,24,25,26,27,39,40,41,42,47,60,61,62,63,64,65,66,67
-44:-22,-21,-20,-19,-18,-17,-16,-15,-14,-13,-12,-9,-8,-4,-3,-2,22,23,26,27,28,38,39,42,43,47,50,61,62,63,64,65,66,67
-43:-23,-22,-21,-20,-19,-18,-17,-16,-15,-14,-13,-12,-11,-10,-9,-8,-7,-4,-3,23,25,27,28,38,43,44,48,52,53,60,61,62,63,64,65,66,67
-42:-23,-22,-21,-20,-19,-17,-16,-15,-14,-13,-12,-11,-8,-6,-5,-4,-3,22,23,25,26,27,28,38,39,45,59,60,61,62,63,64,65,66,67
-41:-22,-21,-20,-19,-16,-15,-14,-13,-12,-8,-7,-6,-5,-4,-3,22,23,26,27,28,32,39,40,45,59,60,61,62,63,64,65,66,67
-40:-19,-10,-9,-8,-7,-6,-5,-4,21,22,25,26,27,28,34,39,40,49,50,59,60,61,62,63,64,65,66,67
-39:-19,-12,-11,-10,-9,-8,-7,-6,-5,-4,-3,11,25,26,27,28,33,34,40,41,59,60,61,62,63,64,65,66,67
-38:-45,-44,-43,-19,-12,-11,-10,-9,-8,-7,-5,-4,11,26,27,28,34,41,42,58,59,60,61,62,63,64,65,66,67
-37:-52,-51,-50,-49,-48,-47,-46,-45,-44,-43,-42,-23,-21,-20,-11,-10,-9,-8,-7,11,25,27,41,42,58,59,60,61,62,63,64,65,66,67
-36:-52,-51,-50,-49,-47,-46,-45,-39,-38,-37,-21,-11,-10,-9,-6,42,43,52,58,59,60,61,62,63,64,65,66,67
-35:-52,-51,-50,-49,-47,-46,-37,-22,-11,-10,-9,-6,43,44,58,59,60,61,62,63,64,65,66,67
-34:-52,-51,-50,-49,-48,-47,-40,-39,-38,-37,-22,-12,-11,-10,-9,-8,-7,-3,40,43,44,58,59
-33:-52,-51,-50,-49,-48,-40,-39,-37,-9,-8,1,32,33,40,41,43,44,55,59,60
-32:-52,-51,-50,-49,-42,-40,-39,-38,-37,-23,-21,-9,-8,4,5,18,24,31,32,33,34,41,44,45,60
-31:-54,-53,-52,-42,-41,-40,-39,-38,-37,-23,-21,-9,-8,-4,-3,4,6,16,17,18,19,24,31,32,33,34,40,41
-30:-58,-57,-56,-55,-54,-53,-52,-48,-42,-41,-40,-39,-38,-37,-8,-6,16,18,19,33,34,35,45,46,51
-29:-58,-57,-56,-55,-54,-53,-52,-51,-48,-42,-41,-40,-39,-37,-36,-35,-34,-11,-9,-8,-6,12,14,15,16,17,18,29,30,34,35,43,45,46
-28:-59,-58,-57,-56,-55,-54,-53,-52,-51,-41,-40,-37,-36,-35,-16,-9,-8,-7,12,14,15,16,30,31,44,45
-27:-61,-60,-59,-58,-57,-56,-55,-54,-53,-52,-38,-37,-36,-16,-8,-7,-6,13,14,24,25,30,31,38,43,44,46,47,48,49
-26:-61,-60,-59,-58,-57,-56,-55,-54,-53,-52,-50,-49,-37,-35,-8,-7,-6,-5,7,11,13,15,22,23,24,25,30,31,42,43,46,47,48,53,54
-25:-60,-59,-58,-57,-56,-55,-54,-53,-52,-50,-49,-48,-38,-21,-20,-19,-8,-7,-3,7,8,13,14,21,22,23,24,28,29,42,46,47,48
-24:-60,-59,-58,-57,-56,-55,-54,-53,-52,-50,-49,-48,-47,-44,-43,-38,-21,-20,-19,-18,-15,-7,-6,14,15,21,25,27,29,30,31,32,33,34,41,42,46,47,61
-23:-60,-59,-58,-57,-56,-55,-54,-53,-52,-50,-49,-48,-47,-45,-44,-43,-39,-38,-37,-36,-35,-34,-33,-32,-22,-21,-20,-19,-18,-17,-16,-15,-14,-13,19,21,22,25,27,28,29,30,31,32,33,34,40,41
-22:-60,-59,-58,-57,-56,-55,-54,-53,-52,-50,-45,-44,-43,-40,-38,-36,-35,-34,-22,-21,-20,-19,-18,-17,-16,-15,-14,-13,-12,18,19,22,24,25,27,28,29,30,31,32,33,34,40,41,48,57
-21:-59,-58,-57,-56,-55,-54,-53,-52,-50,-49,-44,-43,-35,-34,-33,-31,-20,-19,-18,-16,-15,-14,-13,-12,-11,-10,-9,-5,-4,17,18,19,22,25,26,27,28,29,30,31,35,40,41,64
-20:-59,-58,-57,-56,-55,-54,-53,-52,-50,-49,-48,-36,-35,-19,-18,-17,-16,-15,-14,-13,-12,-11,-10,-9,-8,-5,-4,18,19,20,22,23,24,26,29,30,31,32,38,41,59,66
-19:-58,-57,-56,-55,-54,-53,-52,-49,-48,-47,-20,-19,-18,-17,-16,-15,-14,-13,-12,-11,-10,-9,-8,-7,-5,-4,0,18,19,20,21,23,24,25,26,27,28,32,33,37,38,41,42
-18:-56,-55,-54,-53,-52,-51,-50,-49,-45,-44,-42,-39,-38,-37,-20,-19,-18,-17,-14,-13,-12,-11,-10,-9,-8,-7,-5,-4,13,14,20,21,23,24,25,26,28,29,31,32,33,34,35,38,40,41,42,65,68,71,72
-17:-53,-52,-51,-50,-49,-48,-44,-43,-40,-39,-19,-18,-17,-12,-11,-10,-9,-8,-5,-4,13,14,15,21,23,24,25,26,28,32,33,34,35,36,37,41,42,59,65,66,69,73,74,75
-16:-50,-49,-43,-42,-41,-35,-22,-7,-6,-5,-4,13,14,21,22,23,24,25,26,27,30,31,37,41,42,44,65,67,72,73,74,75
-15:-43,-42,-41,-8,-7,-6,-5,-4,13,14,22,23,24,25,26,31,33,42,48,49,50,51,61,62,65,66,67,68,69,72,73,74,75
-14:-44,-43,-42,-34,-8,-7,-5,-4,13,14,22,23,24,25,27,28,29,31,32,42,48,49,50,51,60,67,73,74,75
-13:-43,-42,-41,-39,-34,-33,-7,-6,-5,-4,13,22,23,24,25,26,27,28,31,42,43,48,49,50,51,52,53,55,56,57,58,59,60,61
-12:-36,-15,-14,-13,-12,-11,-10,-8,-7,-6,-5,23,24,25,26,28,31,32,36,37,43,47,48,49,50,51,54,55,56,57,58,59,60,61,62
-11:-39,-13,-12,-11,-10,-9,-8,-7,-6,-5,14,15,22,23,24,25,26,28,29,31,36,37,43,53,54,55,56,57,58,59,60,61,62,72,73
-10:-35,-23,-8,-7,-6,14,15,17,18,21,22,23,24,25,26,27,28,30,31,43,50,53,54,55,56,57,58,59,60,61,62
-9:-34,-33,2,17,18,23,24,25,36,43,50,54,55,56,57,58,60,61,62
-8:-41,-40,-33,-32,2,3,4,13,17,18,22,23,24,25,26,35,36,37,43,44,55,56,57,58,61,62,63,75
-7:-41,-33,-32,-31,2,3,4,13,14,16,17,18,19,22,23,24,26,37,38,43,44,56,57,58,59,61,62,63,64,65,66,67,74
-6:-41,-40,-39,-33,-32,-31,-30,-8,-7,3,4,13,19,20,21,22,23,24,26,44,57,58,61,62,67,81,82,84,86
-5:-39,-38,-21,-16,-15,-14,-13,-8,3,9,19,20,21,22,23,24,41,42,44,45,58,59,60,61,62,63,68,81,82,83,84,85,86
-4:-38,-37,-36,-35,-34,-33,-32,-16,-15,-14,-13,-12,0,19,20,21,22,23,24,42,59,60,61,62,64,82,83,84,85
-3:-37,-36,-35,-34,-33,-32,-17,-16,-15,-14,-13,0,9,20,21,22,23,24,42,43,50,51,60,61,62,63,64,85,86
-2:-36,-35,-34,-33,-32,-31,-17,-16,-15,-14,2,3,21,22,23,24,26,41,42,46,50,51,61,62,63,64,65,66,84,85,86
-1:-35,-34,-33,-32,-31,-30,-17,-16,-15,-14,-13,-6,2,3,6,7,8,26,41,62,63,64,65,66,84
0:-33,-32,-31,-30,-29,-28,-27,-17,-16,-15,-14,-13,-6,-5,2,3,8,9,10,11,12,20,22,23,26,41,54,55,62,63,64,65
1:-33,-32,-31,-30,-29,-28,-27,-26,-25,-23,-22,-21,-20,-13,2,4,12,13,14,15,20,23,24,26,31,41,54,55,56,57,62,63,64,66,67,68,71
2:-32,-31,-30,-29,-27,-26,-25,-24,-23,-22,-21,-20,-19,-18,-17,2,16,17,18,19,20,24,25,31,41,55,56,57,62,63,66,67,68,73
3:-30,-29,-27,-25,-24,-23,-22,-21,-20,-19,-18,-17,-16,2,19,20,21,22,38,39,40,41,55,56,57,58,59,67,68,71,72
4:-30,-29,-27,-24,-23,-22,-21,-20,-19,-18,-17,-16,-15,-9,2,22,23,24,25,26,29,30,31,32,33,34,35,36,37,38,39,55,56,57,58,59,64,74,75
5:-29,-28,-27,-21,-20,-18,-17,-16,-15,-14,-13,-12,1,2,4,5,29,30,38,51,52,56,57,58,60,63,64,74,75
6:-16,-15,-14,-13,-12,-10,-1,0,1,2,3,7,8,9,10,23,27,28,47,49,50,58,59,60,61,66,68,69,70,71,72,74
7:-16,-15,-13,-12,-11,-10,-9,-4,-3,-2,-1,0,1,8,10,14,15,16,17,18,20,25,28,34,39,40,42,43,48,49,59,60,61,62,63,67,68,69,70,71,72,73,81
8:-9,-4,14,15,16,19,24,25,26,39,41,43,44,45,48,54,55,60,64,65,66,67,73,76,77,81,82,84,85
9:-4,-3,20,21,29,32,36,39,41,42,43,45,46,47,48,51,53,61,66,73,81,84
10:-4,8,26,27,28,30,35,36,40,41,43,45,46,47,51,53,54,55,56,61,62,74,81,82,84
11:-5,-4,26,27,28,29,34,36,37,38,39,41,42,43,44,45,46,52,53,54,55,62,72,73,74,81,82,83,85,95
12:-6,-5,-4,26,27,28,29,30,31,33,34,36,37,39,40,41,42,43,44,45,46,47,48,51,52,53,55,62,63,73,74,75,81,82,86,89
13:-6,-5,-4,26,27,28,29,30,38,39,41,42,43,45,46,47,55,64,65,74,81,82,86,87,90,91,92,94,95
14:-6,-5,-4,26,27,28,29,30,38,39,41,42,45,46,47,67,84,85,86,92,93,94
15:-6,-5,-4,-3,29,30,45,46,67,68,69,70,71,82,83,85,86,92,94
16:-5,-4,-3,-2,33,34,45,46,47,69,71,81,85,86
17:-5,-4,-3,-2,33,34,47,64,65,66,68,69,72,73,82,83,84,85
18:-5,-4,-3,-2,49,63,68,69,70,71,72,73,74,75,83,84,85
19:-4,-3,-2,71,74,75,76,84,85
20:-3,-2,72,73,75,76,84,85
21:72,73,74,75,82,84
22:72,74,75
23:73,74,75,76
24:73,74,75
25:74`.split('\n').flatMap(f=>{const [i,z]=f.split(':');return z?z.split(',').map(j=>i+'_'+j):[]}))
 // CELDAS4 fin
 async function descargar(t,signal,extra){
  const carpeta=sectorUrbano(t.i,t.j)?'urbana/':sectoresNorte.has(t.id)?'norte/':''
  const version=versionesUrbanas[t.id]??(celdas4.has(t.id)?4:carpeta==='urbana/'&&arbolado3.has(t.id)?3:2)
  const r=await fetch('ciudad/'+carpeta+t.id+'.bin?arbolado='+version,{signal,priority:t.d<165?'high':'auto',...extra})
  if(!r.ok)throw Error('Sector '+t.id+' '+r.status)
  const bytes=await r.arrayBuffer()
  if(signal.aborted)return
  medir?.('archivo',t.id)
  return descomprimir(bytes)
 }
 function pedir(t){
  const ctrl=new AbortController()
  peticiones.set(t.id,ctrl)
  medir?.('pedido',t.id)
  // Un sector con problemas de red no puede ocupar un cupo indefinidamente.
  // El relieve y los módulos son compartidos por varias celdas.
  let plazo
  const contar=()=>{plazo=setTimeout(()=>{
   if(peticiones.get(t.id)!==ctrl)return
   ctrl.abort();peticiones.delete(t.id);fallos.set(t.id,performance.now()+1500);tropezar(t.id)
   medir?.('tiempo agotado',t.id);red()
  },20000)}
  // En celular el reloj arranca cuando a la descarga le toca el turno (turnos.js).
  if(!telefono)contar()
  pedirModelos(t.id,t.i,t.j)
  Promise.all([descargar(t,ctrl.signal,telefono?{alEmpezar:contar}:null),cargarPagina(t.i*256,t.j*256-115),prepararSede(t.id),calles?.preparar(t.id),
   // Obras que dibuja una celda sobre el relieve de la página vecina: el Liceo y las gradas de la 84A frente al Andino.
   // Sin ella en memoria se armaban con la cota del horizonte y quedaban medio metro corridas.
   t.id==='4_5'?cargarPagina(919,990):t.id==='2_5'?cargarPagina(480,990):null]).then(([raw])=>{
    if(ctrl.signal.aborted)return
    // Nunca abrir cuatro sectores seguidos en callbacks de red. Encolar
    // los datos y aplicar transformaciones dentro del presupuesto del juego.
    recibidos.set(t.id,raw);fallos.delete(t.id);tropiezos.delete(t.id);pendientes=true;avance=performance.now()
    medir?.('datos',t.id)
  }).catch(e=>{
   if(!ctrl.signal.aborted){console.warn(e);fallos.set(t.id,performance.now()+4200);tropezar(t.id);medir?.('error',t.id)}
  }).finally(()=>{
   clearTimeout(plazo)
   if(peticiones.get(t.id)===ctrl){peticiones.delete(t.id);red()}
  })
 }
 function abrirPendiente(t){
  const raw=recibidos.get(t.id)
  recibidos.delete(t.id)
  try{
   const d=abrir(raw,t.id)
   cortar?.despejar?.(d)
   cache.set(t.id,d)
   if(cache.size>(telefono?30:55))cache.delete(cache.keys().next().value)
   medir?.('abierto',t.id)
   return d
  }catch(e){console.warn(e);fallos.set(t.id,performance.now()+4200);medir?.('error',t.id)}
 }
 function red(){
  for(let t of objetivos){
   if(t.d>alcanceInicial)continue
   if(peticiones.size>=(R.cargar>530?8:t.rapido?6:4))break
   if(!recibidos.has(t.id)&&!cache.has(t.id)&&!activos.has(t.id)&&!peticiones.has(t.id)&&!(performance.now()<fallos.get(t.id)))pedir(t)
  }
 }
 let tarea=null
 function avanzar(hasta){
  const {pasos,g,t,d,q,provisional}=tarea
  const porTurnos=hasta!==Infinity
  let tiempo=porTurnos?performance.now():0
  do{
   const paso=pasos.next()
   if(paso.done){
    if(q)liberar(q.g);else{registrar(t.id,d);entorno=entornoVial=null;revision++}
    scene.add(g)
    medir?.('visible',t.id,t.n)
    avance=performance.now()
    activos.set(t.id,{g,n:t.n,i:t.i,j:t.j,d,provisional,catalogo:tarea.catalogo})
    if(t.n===2||q?.n===2)renderer.shadowMap.needsUpdate=true
    tarea=null
    return
   }
   // La subida a la GPU ya usó su cupo de este cuadro.
   if(porTurnos&&paso.value!==undefined&&paso.value===scene.userData.pausaSubida)return
   if(porTurnos){
    const ahora=avance=performance.now()
    // Cada paso es indivisible. Reservar su coste habitual antes de
    // empezar el siguiente, con un paso de progreso incluso sin margen.
    tarea.coste=min(.65,max(.20,.68*(tarea.coste??.20)+.32*(ahora-tiempo)))
    if(ahora+tarea.coste>=hasta)return
    tiempo=ahora
   }
  }while(true)
 }
 // Repartir la construcción entre el cuadro y el margen libre que anuncie
 // el navegador. Si nos acercamos demasiado a una cuadra aún incompleta,
 // recuperar el turno entero aunque no haya habido ningún intervalo libre.
 function turno(x,z,inicio,presupuesto){
  if(!(presupuesto>0))return avanzar(Infinity)
  if(tarea.t.destino)return avanzar(inicio+presupuesto)
  // En vuelo todo lo cargado está a la vista: el turno entero, sin guardar para la calle.
  // Quieto o despacio, lo lejano también: a esa distancia no compite con la calle que se pisa.
  if(tarea.t.vuelo||R.armado>1||tarea.t.d>250&&!tarea.t.rapido){
   avanzar(inicio+presupuesto)
   // Si terminó antes, la siguiente cuadra empieza en este mismo cuadro.
   if(!tarea&&inicio+presupuesto-performance.now()>1)return siguiente(x,z,inicio,presupuesto)
   return
  }
  const {i,j}=tarea.t
  const margen=min(1,max(0,(cuadro(x,z,i,j)-32)/32))
  // Anticipar en toda la ciudad. A distancia dejar tiempo a la animación
  // y al render. Conservar el turno completo a menos de 32 m de la celda.
  // Los lotes grandes de Zona Rosa y el Liceo necesitan un margen
  // adicional al terminar la geometría. A pie hay más turnos disponibles.
  const densa=tarea.t.n===2&&((i===1||i===2)&&(j===4||j===5)||i===4&&j===5)
  // En marcha, pasar más trabajo distante al tiempo ocioso real.
  // El turno cercano y el tope por cuadro siguen intactos.
  const objetivo=tarea.aPie?(densa?.60:.75):tarea.t.rapido?.75:(densa?1:1.25)
  const libre=max(0,presupuesto-objetivo)*margen
  // Si el navegador ya otorgó tiempo libre al sector, desplazar la
  // siguiente mejora a ese intervalo. Al faltar un turno o al acercarse
  // a una celda sin calzada, vuelve automáticamente el presupuesto normal.
  const holgura=tarea.ocioso&&tarea.t.rapido&&tarea.q
  tarea.ocioso=false
  if(!holgura)avanzar(inicio+presupuesto-libre)
  if(!tarea||typeof requestIdleCallback!=='function')return
  // Si la conducción deja tiempo entre dos cuadros, avanzar una sola
  // vez más, incluso si el sector ya está junto al vehículo.
  tarea.libre=tarea.t.rapido?2.35:libre
  if(tarea.libre>.5&&!tarea.cita){
   // Una cita tardía no debe retener la malla cancelada ni avanzar otra.
   const cita=tarea.cita={}
   requestIdleCallback(plazo=>{
    if(tarea?.cita!==cita)return
    tarea.cita=null
    // No agotar la reserva del cuadro al conducir. Un paso indivisible
    // puede exceder la estimación, así que dejar 2 ms de margen al navegador.
    const ms=tarea.t.rapido?min(tarea.libre,plazo.timeRemaining()-4):min(.8,tarea.libre,plazo.timeRemaining()-2)
    if(ms>.5){
     const inicio=performance.now()
     avanzar(inicio+ms)
     if(tarea&&performance.now()-inicio>=.6)tarea.ocioso=true
    }
   })
  }
 }
 // Cuando hay bastantes turnos por metro recorrido se conserva el
 // reparto habitual. Filtrar cuadros aislados para evitar reordenar
 // sectores por un único tirón.
 let periodo=1/60
 function actualizar(x,z,forzar=false,presupuesto=0,movimiento,destino,dt=1/60){
  if(movimiento)presupuesto*=R.armado
  if(movimiento?.seat)periodo+=.12*(min(.05,dt)-periodo)
  else periodo=1/60
  let now=performance.now()
  if(forzar||hypot(x-ultimoX,z-ultimoZ)>6||now>=proximo){
   proximo=now+1500;ultimoX=x;ultimoZ=z;objetivos=[];pendientes=true
   const a=floor((x+128)/256),c=floor((z+243)/256)
   // Anticipar la calzada en el radio existente. Los umbrales de
   // distancia y detalle de las manzanas no dependen de la velocidad.
   const v=movimiento?.seat?movimiento.v:0
   // En vuelo cuenta la distancia real: arriba de 88 m no hace falta el detalle de la calle.
   const sube=movimiento?.seat?.avion?movimiento.seat.nivel:0,tope=sube?300:90
   const avance=Number.isFinite(v)&&Number.isFinite(movimiento?.a)?max(-tope,min(tope,v*(sube?5:3))):0
   const X=avance?x+Math.sin(movimiento.a)*avance:x,Z=avance?z-Math.cos(movimiento.a)*avance:z
   // La calle que se va a pisar necesita suelo y colisiones antes de
   // dedicar el turno a una mejora de detalle en una cuadra ya visible.
   // En autopista cuenta la velocidad, no los cuadros: a 120 Hz nunca se
   // llegaba al avance por cuadro que pedía esta condición.
   const rapido=movimiento?.seat&&!sube&&abs(avance)>=30&&(abs(v)>=22||periodo>.023||abs(v)*periodo>.56)
   // Lo que se pisará en los próximos 8 s, hasta 260 m.
   const ruta=rapido&&abs(v)>=16?max(-260,min(260,v*8)):0,U=ruta?Math.sin(movimiento.a)*ruta/4:0,V=ruta?-Math.cos(movimiento.a)*ruta/4:0
   // Con margen, para no cambiar de lámina a cada rato (edificiosFoto.js).
   arriba=sube>(arriba?60:90)
   for(const mod of new Set(modelosFoto.values()))mod.verDesdeArriba?.(arriba)
   const mira=(movimiento?.a??0)+(movimiento?.seat&&movimiento.aim||0),fx=Math.sin(mira),fz=-Math.cos(mira)
   const alcanceR=sube?max(radioVuelo,R.cargar):R.cargar,celdasR=floor(alcanceR/256)+2
   for(let i=a-celdasR;i<=a+celdasR;i++)for(let j=c-celdasR;j<=c+celdasR;j++){
    if((abs(i)>11||abs(j)>11)&&!sectoresNorte.has(i+'_'+j)&&!sectorUrbano(i,j))continue
    const d=cuadro(x,z,i,j),id=i+'_'+j,old=activos.get(id)?.n??-1
    const delante=avance?min(d,cuadro(X,Z,i,j)):d
    // Algunas celdas de montaña se cargan desde más cerca: las tapa el cerro (urbana.js).
    if(d>(sube||typeof alcanceCelda!=='function'?alcanceR:min(alcanceR,alcanceCelda(id))))continue
    // Lo que ya quedó atrás del avión no se arma ni se mejora: conserva lo que tenga.
    const atras=sube&&d>200&&(i*256-x)*Math.sin(movimiento.a)-(j*256-115-z)*Math.cos(movimiento.a)<-120
    if(atras&&(old<0||d>500))continue
    // La cuadra que se va a cruzar pasa directo al detalle cuando aún está lejos,
    // sin el nivel medio que duraba dos segundos y cambiaba encima del carro. La
    // que quedó atrás conserva el suyo hasta salir del radio medio.
    const dv=sube?hypot(d,sube):d
    const enRuta=ruta&&sube<60&&d<240&&min(cuadro(x+U,z+V,i,j),cuadro(x+2*U,z+2*V,i,j),cuadro(x+3*U,z+3*V,i,j),cuadro(x+4*U,z+4*V,i,j))<24
    let n=atras?old:dv<(old===2?(ruta&&!sube?max(240,R.fino*1.27):sube?finoVuelo*1.2:R.fino*1.27):sube?finoVuelo:R.fino)||enRuta?2:dv<(sube?medioVuelo*(old>=1?1.1:1):old>=1?R.medio*1.12:R.medio)?1:0
    let prioridad=atras?5:3
    // En vuelo lo primero es que nada falte, de cerca a lejos y en nivel medio: desde 200 m
    // casi no se distingue del máximo y se arma tres veces más rápido. Las mejoras van al
    // final, salvo volando bajo.
    if(sube&&!atras){
     if(dv<180)prioridad=1
     else if(old<0){prioridad=2;n=min(n,1)}
    }
    if(rapido){
     // Mirar dentro del radio ya solicitado. La calzada que se pisa y
     // la siguiente tienen preferencia sobre mejoras de calles paralelas.
     const tramo=min(delante,cuadro(2*X-x,2*Z-z,i,j),cuadro(3*X-2*x,3*Z-2*z,i,j))
     if(old<0&&(tramo<42||delante<120))prioridad=0
     else if(tramo<8)prioridad=1
     else if(old>n)prioridad=4
     else if(n===2)prioridad=2
    }
    // A lo lejos manda lo que se ve: primero lo que falta hacia donde se mira, después mejorar lo que ya está y al
    // final lo de atrás. De la más cercana a la más lejana, las torres del fondo llegaban de últimas y, manejando,
    // cada mejora de una cuadra cercana les quitaba el turno. Pero la que está a menos de 250 m, o a 8 s, se mejora
    // antes que lo que falta a más de 500 m (y lo que se recorre en 4 s, lo que tarda el turno en llegarle), que mientras
    // tanto tiene su silueta: si no, llegaba con el carro encima.
    if(!sube&&d>112&&prioridad>1&&!enRuta){
     const cx=i*256-x,cz=j*256-115-z,f=cx*fx+cz*fz
     if(old>=1)prioridad=n<2?4:d<max(250,abs(v)*8)&&f>-128?3.1:3.6
     else if(d>214)prioridad=f>.5*hypot(cx,cz)?d<500+abs(v)*4?3:3.2:4.2
    }
    objetivos.push({i,j,id,d,delante,n,prioridad,rapido,vuelo:sube>0})
   }
   objetivos.sort((a,b)=>a.prioridad-b.prioridad||(a.d+2*a.delante)-(b.d+2*b.delante))
   // Una mejora opcional no debe impedir que se publique la vía.
   // Sólo ceder cuando ya llegaron sus datos y queda la malla anterior.
   const urgente=rapido&&tarea?.q&&objetivos.some(t=>t.prioridad===0&&t.d<175&&
    (cache.has(t.id)||recibidos.has(t.id)))
   // Si el jugador alcanza el siguiente nivel durante el montaje, publicar
   // primero la fachada intermedia y reutilizar sus letreros en la cercana.
   // Las calzadas urgentes y la salida del sector aún cancelan la tarea.
   const terminarFachada=tarea?.t.n===1&&tarea.q?.n===0&&!!tarea.g.userData.liberarLetrerosFoto
   if(tarea&&(urgente||!objetivos.some(t=>t.id===tarea.t.id&&
      (t.n===tarea.t.n||tarea.base||terminarFachada&&t.n===2)))){
    tarea.pasos.return()
    scene.userData.prepararEspejo?.cancelar?.(tarea.g)
    liberar(tarea.g)
    tarea=null
   }
   for(let [id,q] of activos)if(cuadro(x,z,q.i,q.j)>(sube||typeof alcanceCelda!=='function'?max(R.cargar,sube?radioVuelo:0):min(R.cargar,alcanceCelda(id)))+35||sube&&cuadro(x,z,q.i,q.j)>535&&!objetivos.some(t=>t.id===id)){
     retirar(id);liberar(q.g);activos.delete(id);entorno=entornoVial=null;revision++
   }
   for(const id of recibidos.keys())if(!objetivos.some(t=>t.id===id))recibidos.delete(id)
   if(telefono)cuidarFotos()
   for(let [id,c] of peticiones)if(!objetivos.some(t=>t.id===id)){c.abort();peticiones.delete(id)}
   red()
  }
  // No buscar una tarea cada fotograma si nada se movió ni terminó de cargar.
  // Al iniciar o viajar, centrar() reserva turnos más amplios para preparar
  // las cuadras cercanas mientras continúan las descargas.
  if(tarea)return turno(x,z,now,presupuesto)
  if(soloBajar)return
  siguiente(x,z,now,presupuesto,movimiento,destino)
 }
 function siguiente(x,z,now,presupuesto,movimiento,destino){
  if(!pendientes)return
  let abierto=false
  for(let t of objetivos){
   const q=activos.get(t.id)
   let d=q?.d||cache.get(t.id)
   if(!d&&recibidos.has(t.id)){
    if(abierto&&presupuesto>0)return
    d=abrirPendiente(t);abierto=true
   }
   if(!d)continue
   // La silueta lejana cubre esta espera. Construir sin los modelos de foto
   // obligaba a rehacer la cuadra y a cambiar sus fachadas a la vista.
   if(!q&&t.d>214&&esperanModelo.has(t.id))continue
   if(!locales&&d[6]?.length&&t.delante<R.fino+8&&!cargandoLocales&&now>=reintento)acercarLocales(now)
   const catalogo=modelosFoto.get(t.id)
   // En celular, una cuadra que perdió su copia para los espejos se rehace al acercarse. A lo sumo una vez cada 20 s.
   const sinEspejo=telefono&&q?.g.userData.sinEspejo&&now>=(espejada.get(t.id)??0)
   if(q?.n===t.n&&!(q.provisional&&locales)&&q.catalogo===catalogo&&!sinEspejo)continue
   // Si falta la respuesta al primer intento, conservar el sector anterior
   // brevemente. Una red lenta no bloquea la ciudad. Al llegar los locales
   // se rehacen únicamente los sectores provisionales que sigan a la vista.
   // Si entra tarde una celda, publicar primero su malla general.
   // El objetivo original sigue en cola hasta completar la mejora.
   const base=!q&&t.prioridad===0
   if(base&&t.n)t={...t,n:0}
   const provisional=!!(!locales&&t.n===2&&d[6]?.length)
   if(provisional&&now<esperarHasta)continue
   if(presupuesto>0&&abierto&&performance.now()-now>=presupuesto*.65)return
   const g=new T.Group()
   medir?.('construcción',t.id,t.n)
   t.destino=destino;t.repinta=calles?.repinta?.(t.id)
   if(sinEspejo)espejada.set(t.id,now+20000)
   tarea={g,t,d,q,base,provisional,catalogo,aPie:movimiento&&!movimiento.seat,pasos:construir(t,d,t.n,locales,g,prepararProgramas,cortar,calles?.modelo(t.id),catalogo)}
   return turno(x,z,now,presupuesto)
  }
  pendientes=false
 }
 const listo=(r=165)=>objetivos.length&&objetivos.every(t=>t.d>r||activos.get(t.id)?.n===t.n)
 async function centrar(x,z){
  // Rendirse sólo si en 40 s no llegó ni se armó nada (una descarga colgada se suelta a los 20 s: que alcance otro intento),
  // o si la cuadra donde se está parado sigue fallando. Mientras algo avance no hay por qué mostrar un error.
  const destino={x,z}
  let antes=avance=performance.now(),visto=avance,sinAvance=0,esperado=0
  tropiezos.clear()
  // El tiempo se suma vuelta a vuelta y cada una cuenta un segundo como mucho: con la pestaña oculta o el celular bloqueado
  // no hay vueltas, pero el reloj sigue. Al volver, la carga se daba por perdida sin haber podido avanzar.
  const perdida=()=>{
   const ahora=performance.now(),vuelta=ahora-antes,ultimo=max(avance,llegada.cuando)
   antes=ahora
   if(vuelta>5000)tropiezos.clear()
   if(ultimo>visto){visto=ultimo;sinAvance=0}else{sinAvance+=min(vuelta,1000);esperado+=min(vuelta,1000)}
   return sinAvance>40000||esperado>120000||esperado>30000&&objetivos.some(t=>t.d===0&&tropiezos.get(t.id)>=3)
  }
  actualizar(x,z,true,10,null,destino)
  // Lo que se adelanta (alCeder) pregunta a la GPU por su valla, y Chrome sólo renueva esa respuesta en una tarea corriente:
  // scheduler.yield() pasa por delante de ellas y la dejaba esperando. Un mensaje hace la fila, sin los 4 ms de setTimeout.
  const canal=alCeder?new MessageChannel():null
  try{while(!listo()){
   if(perdida())throw Error('No se pudo preparar el sector')
   // Ceder al navegador entre tramos sin añadir una espera de vsync
   // por cada 10 ms de trabajo. Si sólo falta la red, esperar al cuadro.
   if(!tarea)await pausa()
   else if(canal)await new Promise(r=>{canal.port1.onmessage=r;canal.port2.postMessage(0)})
   else if(globalThis.scheduler?.yield)await globalThis.scheduler.yield()
   else await new Promise(r=>setTimeout(r,0))
   alCeder?.()
   actualizar(x,z,false,10,null,destino)
  }}finally{canal?.port1.close()}
 }
 function pintar(ctx,x,z,l){
  function linea(r){ctx.beginPath();for(let p of r)ctx.lineTo(...p)}
  ctx.fillStyle='#192b33';ctx.fillRect(x-l,z-l,2*l,2*l)
  const vecinas=[...activos.values()].filter(q=>cuadro(x,z,q.i,q.j)<l*1.45)
  const vias=[]
  for(const {d} of vecinas){
   for(const [k,r] of d[2])if(k<=5){linea(r);ctx.fillStyle=k===3?'#286480':'#285e50';ctx.fill()}
   ctx.fillStyle='#354954';ctx.strokeStyle='#1d3038';ctx.lineWidth=.6
   for(const [,,,r] of d[1]){linea(r);ctx.closePath();ctx.fill();ctx.stroke()}
  }
  ctx.lineCap=ctx.lineJoin='round'
  for(const {d} of vecinas)for(const [w,,nombre,r] of d[0]){
   linea(r);ctx.lineWidth=w/50+1.2;ctx.strokeStyle='#101f27';ctx.stroke()
   vias.push([nombre,r,w])
  }
  for(const [,r,w] of vias){
   linea(r);ctx.lineWidth=w/50;ctx.strokeStyle=w>=450?'#abc5c7':'#8098a3';ctx.stroke()
  }
  return vias
 }
 // Mientras el desplazamiento sea menor que la distancia al borde más
 // cercano de inclusión, ni la selección ni su orden pueden cambiar.
 function vecinas(x,z,r=135){
  const previo=r===135?entorno:entornoVial
  if(previo&&r===previo.r&&abs(x-previo.x)+abs(z-previo.z)<previo.margen)return previo.datos
  const datos=[]
  let margen=Infinity
  for(const q of activos.values()){
   const d=cuadro(x,z,q.i,q.j)
   if(d<r)datos.push(q.d)
   margen=min(margen,abs(r-d))
  }
  const consulta={x,z,r,margen:margen-1e-8,datos}
  if(r===135)entorno=consulta;else entornoVial=consulta
  return datos
 }
 function vecinasHasta(x,z,r){const l=[];for(const q of activos.values())if(cuadro(x,z,q.i,q.j)<r)l.push(q.d);return l}
 return {actualizar,centrar,pintar,listo,vecinasHasta,vecinas,activos,get revision(){return revision},
  get armando(){return !!tarea},set alcanceInicial(d){alcanceInicial=d;proximo=0},
  // Lo lejano se va bajando, pero no se arma mientras se prepara el primer cuadro.
  set soloBajar(si){soloBajar=si},
  // Lo que se adelanta entre tramo y tramo mientras se prepara una zona.
  set alCeder(f){alCeder=f}}
}
