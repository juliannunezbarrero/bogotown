// Puestos y gente de la plaza de San Victorino. Los modelos, los vendedores y los topes son de vendedores.js: sólo se
// cargan los más cercanos (12 puestos y 14 personas; la mitad en celular). Las posiciones son supuestas, repartidas como en
// las fotos de agosto de 2025: puestos con sombrilla hacia la avenida y en los bordes, y la gente cruzando la plaza.
const {PI}=Math
// fija: rumbo del respaldo del puesto; el frente mira al lado contrario.
export const puestosVictorino=[
 // Franja norte, de cara a la plaza y a la estación.
 [1222,8667,PI],[1232,8671,0],[1241,8671.5,PI],[1259,8673.5,PI],[1267.5,8670,0],[1294,8671,PI],[1303,8674.5,0],[1312,8672,PI],
 // Al pie de la torre de ladrillo y hacia la Carrera 11.
 [1322,8682,-PI/2],[1321,8693,-PI/2],[1330,8668,PI],[1356,8652,PI],
 // Bordes de ladrillo, al occidente y al sur.
 [1213.5,8692,PI/2],[1212,8706,PI/2],[1226,8728.5,0],[1245,8731,0],[1263,8733,0],[1282,8728,0],[1307,8712,-PI/2],
 // Dentro de la plaza, donde se arma el corrillo.
 [1238,8700,PI],[1258,8706,0],[1276,8700,PI],[1290,8712,0]
].map(([x,z,fija],i)=>({x,z,fija,cat:i%4===3?'parque':'comercial',peso:4,victorino:true}))

const venden=['mujer07','hombre20','mujer14','hombre17','mujer04','hombre05','mujer11','hombre07'],compran=['oficina06','mujer05','oficinaf04','hombre03','mujer09','hombre12','mujer08','hombre04'],cargan=['obrero01','hombre17','hombre20','hombre05']
const camina=(ruta,i,zorra)=>({x:ruta[0],z:ruta[1],a:0,modelo:zorra?cargan[i%4]:compran[i%8],ruta,zorra})
export const genteVictorino=[
 // Carretilleros con bultos, de la Carrera 13 a los almacenes de la 11.
 ...[[1248.5,8672.5,1321.5,8709],[1219.5,8688.5,1272,8737.5],[1281.5,8700,1337.5,8678],[1211.5,8685.5,1275.5,8664.5]].map((r,i)=>camina(r,i,true)),
 // Cruzan la plaza en todos los sentidos, por donde no hay puestos, árboles ni mástiles.
 ...[[1214.5,8727,1255,8664],[1309.5,8692.5,1269.5,8726.5],[1255,8697.5,1220,8718.5],[1257.5,8737.5,1271,8674],[1298,8719.5,1227,8702.5],
  [1304.5,8729,1256.5,8691.5],[1235,8664,1246,8724.5],[1307,8676.5,1274,8719],[1320,8720.5,1238,8713.5],[1292,8704,1256.5,8674.5],
  [1291,8696,1243,8686.5],[1209,8737,1240,8693.5],[1316,8731,1310,8682.5],[1215,8669.5,1220.5,8729.5],[1248,8712.5,1286,8712.5],
  [1327.5,8730.5,1303,8697.5],[1267.5,8683,1225,8676],[1260,8711.5,1210,8701]].map((r,i)=>camina(r,i,false)),
 // Compradores mirando la mercancía y vendedores a pie.
 ...[[1240.2,8702.2,PI,0],[1257.2,8703.8,0,1],[1277.4,8702.2,PI,0],[1289,8709.8,0,1],[1260.6,8675.7,PI,0],[1293,8673.2,PI,0],[1251,8696,.6,1],[1268,8719,2.4,1],[1233,8709,1.2,0]]
  .map(([x,z,a,vende],i)=>({x,z,a,modelo:vende?venden[i%8]:compran[i%8],gesto:vende?'atiende':i%2?'escoge':'lleva'}))
]
