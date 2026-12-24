// Datos de oficinas.js: predios de Catastro, celdas, choques, linderos y medidas tomadas de la aérea y las fotos.
// Las huellas que son función reciben los marcos propios de cada sede (s a lo largo del frente, d hacia un costado).
const r4=(q,a,b,c,d)=>[q(a,b),q(c,b),q(c,d),q(a,d)]
const casaCaracol=[[-2847.4,-675.3],[-2841.8,-686.4],[-2835.6,-683.4],[-2843.7,-667.2],[-2850.8,-670.8],[-2848.3,-675.8]]
const oficinasCaracol=[[-2863.3,-655.2],[-2879.2,-623],[-2890,-628.5],[-2874.1,-660.7]]
const salaCaracol=[[-2890,-628.5],[-2912.2,-639.8],[-2907.6,-648.9],[-2915.6,-653],[-2895.5,-693.3],[-2889.8,-690.5],[-2891.9,-686.4],[-2864.8,-672.8],[-2869.4,-662.8],[-2871.2,-659.3],[-2874.1,-660.7]]
const estudio1=[[-2879,-611.2],[-2877.2,-614.7],[-2871.4,-611.8],[-2890,-574.1],[-2934.6,-596.8],[-2917.8,-630.8]]
const estudio2=[[-2808.7,-625.8],[-2825.5,-591.7],[-2865.6,-612.2],[-2848.8,-646.2]],estudio3=[[-2845,-551.2],[-2887.8,-573],[-2871,-607],[-2828.2,-585.2]]
const torreBogota=[[1318.5,5914.6],[1336.8,5911.5],[1348.7,5977.2],[1332.7,5980],[1324.7,5936.4],[1322.4,5936.9]]
const hotel={sur:[[711.2,2128.6],[769.9,2135.6],[767.4,2152],[709.4,2144.1]],oriente:[[760.2,2086],[781.3,2088.4],[775.4,2135.9],[754.4,2133.6]]}
// RCN en su marco: frente de la Carrera 65, cuerpo del nororiente, estudio y naves de atrás.
const frenteRCN=[[18,20.5],[60.2,20.5],[65.5,69.7],[18,73.5]],norRCN=[[45,2],[59,2],[60.2,20.4],[45,20.4]],
 salaRCN=[[3,1],[45,1.5],[45,20.5],[3,20.5]],naveRCN=[[3,20.5],[18,20.5],[18,75],[2,81]],surRCN=[[1,81.8],[27.5,73],[27.6,98.4],[7.4,98.6]]
const muroRCN=[[[-4150.3,8099],[-4133.2,8034.5],true],[[-4133.2,8034.5],[-4164,8026]],[[-4171,8024],[-4200,8016]],[[-4220,8122],[-4158,8121]],[[-4158,8121],[-4150.3,8099]]]
const altoTel=[[307.7,3509.8],[327,3571.5],[316.3,3573.2],[297.4,3513]],bajoTel=[[307.7,3509.8],[326.6,3570.3],[317.5,3571.8],[298.6,3512.6]]
const plantaSiemens=[[-1275.2,1508.8],[-1265.2,1509.7],[-1270.2,1529.4],[-1279.8,1528.1]]
// Cuerpo de la Calle 16 y alas bajas de Seguros Bolívar.
const calle16=[[1405.8,8282],[1404,8311.7],[1387.2,8309],[1391.6,8280]],alasBolivar=[[[1350.1,8261.9],[1352.6,8246],[1373.9,8248.4],[1373.1,8253.9],[1395.1,8256.5],[1393.9,8266.4]],[[1395.1,8256.5],[1396.7,8245.1],[1409.6,8247],[1406.5,8281.6],[1392,8279]]]
const claroCuerpos=[[[[-5205.3,-2363.4],[-5201.7,-2379.6],[-5167.9,-2372],[-5168.7,-2355.3]],7,0x3f5fb0],[[[-5190.4,-2413.7],[-5157,-2427.5],[-5152.3,-2416.9],[-5172.1,-2409.3],[-5168.8,-2401.4],[-5183.3,-2395.8]],6.6,0x3550a8],
 [[[-5189.7,-2319.6],[-5180.4,-2322.9],[-5182.4,-2328.8],[-5165.7,-2327.9],[-5162.3,-2318],[-5186.4,-2309.8]],6.4,0x5a73bd]]
const antenas=[[-5137.6,-2410.1,5.6],[-5172,-2391.3,3.6],[-5162.8,-2385.8,3],[-5154.1,-2380.7,4.6],[-5146.4,-2370.9,3.4],[-5135.7,-2366,3.3],[-5127.8,-2379.6,4],[-5132.8,-2343.8,6.8]]
// Embotelladora: oficinas rojas al norte, planta y anexos de la Carrera 96.
const oficinasCC=[[-7492.1,3318.1],[-7438,3336.1],[-7442,3348],[-7496.1,3330]],plantaCC=[[-7496.1,3330],[-7442,3348],[-7426.6,3356],[-7408.6,3361.6],[-7338.3,3384.9],[-7381.8,3523.8],[-7475.7,3552.4],[-7528.3,3539.9],[-7491.5,3409]],
 anexosCC=[[[[-7520.1,3400.2],[-7504.8,3404.9],[-7521.2,3458.4],[-7536.5,3453.8]],8],[[[-7514.8,3335],[-7500,3339.6],[-7493.6,3399],[-7505,3404],[-7530.6,3397]],9]]
const muroCC=[[-7521.5,3341],[-7536.5,3400]],rejaCC=[[-7424,3326.8],[-7494,3303.5]]
const navePostobon=[[-5388.8,12761.2],[-5359.6,12725.9],[-5354.1,12730.4],[-5303.3,12669.5],[-5247.2,12716.9],[-5155.1,12792.1],[-5188.5,12834.3],[-5202.7,12823],[-5226.7,12853.7],[-5240.9,12841.3],[-5260.7,12865.1]]
const navesQuala=[[[[-4859.9,11951.4],[-4676.9,12001.5],[-4692.9,12041.4],[-4831.4,12000.2],[-4848.7,11995.1],[-4852.7,12009.6],[-4873,12006]],10],[[[-4873,12006],[-4852.7,12009.6],[-4850.6,12010.2],[-4864.6,12063.1],[-4886.4,12057.7]],8]],
 oficinasQuala=[[-4818.5,12019.5],[-4780.8,12030.5],[-4783.7,12048.4],[-4822,12034]],muroQuala=[[[-4884.6,12062],[-4834,12088]],[[-4822.3,12093.9],[-4775,12118]]],garitaQuala=[[-4834,12088],[-4830,12090]],portonQuala=[[-4830,12090],[-4822.3,12093.9]]
const alpinaN=[[-11598.2,5673.5],[-11593.7,5664.6],[-11601.2,5660.7],[-11570.3,5603.6],[-11384.5,5699.1],[-11382.4,5706.1],[-11378.7,5711],[-11355.6,5722.4],[-11387.8,5781.7]],
 alpinaS=[[-11614.2,5705.1],[-11402.1,5814.3],[-11432.5,5875.6],[-11456.9,5863],[-11464.6,5864.9],[-11655.3,5767.8],[-11626.3,5710.2]]
const rejaAlpina=[[-11381.3,5692.9],[-11567.1,5597.4]]
const torreTiempo=[[-4402.4,4663.2],[-4396.9,4660.1],[-4391.5,4660],[-4377.1,4668.1],[-4412.2,4729],[-4434.2,4716.2],[-4407.1,4669]]
const bavariaN=[[[[-5867.1,7972.8],[-5867.2,7963.6],[-5842.5,7964.1],[-5842.5,8027.4],[-5880.7,8027.4],[-5881.1,7972.6]],9.5,1,0x77756f],[[[-5825.1,7955.6],[-5794.1,7955.4],[-5793.9,7996.6],[-5824.8,7996.5]],10.5,0,0xe9ebe8],
 [[[-5823.5,7939.5],[-5783.2,7939.6],[-5783.6,7955],[-5825,7955.4]],8,1,0x5f5e5b],[[[-5811.4,7996.8],[-5781.4,7996.6],[-5781.3,8009.6],[-5811.3,8009.6]],8.5,0,0x3f4f9c]]
export const oficinas={
 colgas:{nombre:'Edificio Colgas y plazoleta de Ecopetrol',alto:[44,49],tope:[4000,130,70],letrero:true,pasos:{plazoleta:[[1190,5915],[1205,5913],[1212,5915],[1230,5908]]},celda:'5_23',celdas:['5_24'],
  huellas:{2220090892:({co})=>[[[0,0],[75.6,0],[75.6,10.3],[66.5,10.3],[66.5,20.5],[13.5,20.5],[13.5,10.3],[0,10.3]].map(p=>co(...p))],
   2220094995:({co})=>[r4(co,50,31,60,58),r4(co,19,44.5,50,57.4)]},
  muros:({co})=>[[1215.7,5908,7,7,0],...Array.from({length:9},(_,i)=>[...co(16+i*4.1,42),.7,.7,co.giro])],
  plazas:({co})=>[[null,r4(co,4,20.6,50,44)]]},
 ecopetrol:{nombre:'Ecopetrol, sede principal',alto:[45,53],tope:[3200,90,40],celda:'5_24',
  huellas:{2220094996:({ec})=>[[[4.2,-6],[16.7,-6],[16.7,-21],[29.6,-21],[29.6,-7.4],[40,-7.4],[40,15],[4.2,13]].map(p=>ec(...p))]},
  muros:({ec})=>[...Array.from({length:6},(_,i)=>[...ec(.95,-6.55+i*4.4),1.1,.9,ec.giro]),[1199.4,5948.6,.3,.3,0]]},
 bancoBogota:{nombre:'Antigua sede del Banco de Bogotá',alto:[33,37],tope:[2200,40,40],celda:'5_24',torre:torreBogota,caras:'FfFv-v',huellas:{2220094997:[torreBogota]},
  malla:[[[1355,5979],[1341.5,5906]]],lindero:[[[1355,5979],[1341.5,5906]]]},
 energia:{nombre:'Grupo Energía Bogotá',alto:[38,43],tope:[3600,90,60],letrero:true,celda:'3_9',hotel,
  huellas:{1284663279:({ge})=>[r4(ge,5.5,6,27,20.5),r4(ge,27,0,52,22),r4(ge,19,22,52,44),hotel.sur,hotel.oriente]},
  muros:({ge})=>[[684.6,2109,.3,.3,0],[688,2083,.3,.3,0],...[9.2,17.2].map(d=>[...ge(-2,d),5.2,5.4,ge.giro])],
  plazas:({ge})=>[[null,r4(ge,-5.5,1,5.5,24)]]},
 caracol:{nombre:'Caracol Televisión',alto:[16,19],tope:[1800,130,130],celda:'-11_-2',
  estudios:[[salaCaracol,12.5,0xc3c7c6],[estudio1,11,0xd0d2cf],[estudio2,14,0xc9ccca],[estudio3,13.5,0xa3a6a5]],oficinas:oficinasCaracol,carasOficinas:'vvcf',casa:casaCaracol,carasCasa:'ffcccc',
  porton:[[-2842.4,-686],[-2847.4,-688.5],[-2852.4,-691]],
  huellas:{1619902672:[salaCaracol,oficinasCaracol],583983994:[estudio1],1889684005:[estudio2],813354735:[estudio3],1039538297:[casaCaracol],210465278:[[[-2848.5,-686.4],[-2853.5,-688.9],[-2855.1,-685.6],[-2850.1,-683.1]]]},
  muros:[[-2846.2,-684.6,5.4,.3,.4636],[-2849.95,-689.7,5.6,.3,.4636]]},
 rcn:{nombre:'RCN Televisión',alto:[16,19],tope:[4200,160,60],letrero:true,celda:'-16_32',celdas:['-17_32'],
  frente:frenteRCN,carasFrente:'cfvc',lado:1,letrero:11.4,nororiente:norRCN,carasNor:'vf-c',
  fondo:[[salaRCN,11,0xb9bbb5,'c',0x9ea3a2],[naveRCN,8,0xa9a59b,'c',0x8f918c],[surRCN,9,0xd5d6d2,'c',0xdfe0dd]],
  muro:muroRCN,lindero:[...muroRCN,[[-4164,8026],[-4171,8024]]],puerta:[[-4164,8026],[-4171,8024]],
  huellas:{2212288008:({rc})=>[frenteRCN,norRCN,salaRCN,naveRCN,surRCN].map(r=>r.map(p=>rc(...p)))}},
 telefonica:{nombre:'Telefónica, Avenida Caracas con Calle 60',alto:[27,31],tope:[2600,250,40],celda:'1_14',alto2:altoTel,bajo:bajoTel,huellas:{2218829448:[altoTel]}},
 bolivarCentro:{nombre:'Seguros Bolívar, Carrera 10 con Calle 16',alto:[60,69],tope:[2700,120,100],celda:'5_33',calle16,alas:alasBolivar,
  huellas:{2220131936:({bo})=>[r4(bo,0,0,61.5,27),calle16,...alasBolivar]}},
 siemens:{nombre:'Taller autorizado Siemens',alto:[6,8],tope:[1100,20,20],letrero:true,celda:'-5_6',planta:plantaSiemens,huellas:{1016848867:[plantaSiemens],979885670:[]}},
 claro:{nombre:'Telepuerto de Claro en Suba',alto:[7,16],tope:[2000,400,140],celda:'-20_-9',cuerpos:claroCuerpos,antenas,huellas:{2210145793:[claroCuerpos[0][0]],2210145792:[claroCuerpos[1][0]],2210145796:[claroCuerpos[2][0]]},
  muros:antenas.map(([x,z,r])=>[x,z,r*.4,r*.4,0])},
 cocaCola:{nombre:'Coca-Cola, Calle 25D con Carrera 96',alto:[10,13],tope:[1100,190,70],celda:'-29_14',oficinas:oficinasCC,planta:plantaCC,caras:'-ccfccccc',anexos:anexosCC,reja:rejaCC,muro:muroCC,lindero:[rejaCC,muroCC],
  huellas:{2206057984:({cc})=>[oficinasCC,plantaCC,...anexosCC.map(a=>a[0]),r4(cc,67.4,3,80.6,17)]}},
 postobon:{nombre:'Postobón, Autopista Sur',alto:[14,20],tope:[900,60,60],celda:'-21_50',nave:navePostobon,caras:'cccccFFFFFF',huellas:{2209871405:[navePostobon]}},
 quala:{nombre:'Quala, Calle 40 Sur',alto:[12,16],tope:[1300,120,60],celda:'-19_47',naves:navesQuala,oficinas:oficinasQuala,muro:muroQuala,garita:garitaQuala,porton:portonQuala,lindero:[...muroQuala,portonQuala,garitaQuala],muros:[[-4831.3,12087.5,4.5,3.5,.4636]],
  huellas:{2210866698:[...navesQuala.map(q=>q[0]),oficinasQuala]}},
 alpina:{nombre:'Alpina, Calle 14 con Carrera 123',alto:[13,20],tope:[1400,60,60],celda:'-45_23',naves:[[alpinaN,'cccFFFFFc'],[alpinaS,'cFFFFFc']],reja:rejaAlpina,lindero:[rejaAlpina],huellas:{2200970757:[alpinaN],2200970759:[alpinaS]}},
 bavaria:{nombre:'Antigua Bavaria, tanque y naves',alto:[26,31],tope:[800,110,110],celda:'-23_32',naves:bavariaN,tanque:[-5836.5,7936.5],huellas:{2208806409:[bavariaN[0][0]],2208806405:bavariaN.slice(1).map(q=>q[0])},muros:[[-5836.5,7936.5,3.2,3.2,0]]},
 elTiempo:{nombre:'Casa Editorial El Tiempo',alto:[36,40],tope:[1100,60,60],celda:'-17_19',torre:torreTiempo,tambor:[-4419.5,4694],
  huellas:{2211751427:[torreTiempo,[[-4425.5,4688.5],[-4417,4687],[-4414,4699],[-4425,4700]]]}}
}
