// Avenida Boyacá, de la 170 a la Autopista Sur: lo que se vio en la calle, predio por predio. Mismo formato de calle63Datos.js: id: [pisos, uso (0 vivienda, 2 oficina, 3 comercio),
// muro ('l' ladrillo, 'p' pañete, 'v' vidrio), color, rasgos, avisos [nombre, fondo, tinta, alto], opciones {m modelo, …}]
const O=[-1,0],E=[1,0] // hacia dónde mira el frente: al occidente (predios del costado oriental) o al oriente
// Conjuntos: c2 colores de las franjas que alternan con el muro, cada = ancho de crujía, b = balcón en las franjas.
const torre=(p,c,c2,mira,op={})=>[p,0,'l',c,'',[],{m:'conjunto',c2,mira,...op}]
const nave=(c,banda,mira,op={},p=1)=>[p,3,'p',c,'',[],{m:'nave',banda,mira,...op}]
export const vistos={
 // --- 170 a 127 ---
 '-19_-25':{2210584202:[8,2,'p','#8b8378','',[],{m:'clinica',mira:E}]},
 '-21_-27':{2209568259:torre(8,'#a9573a',['#d8cfc0'],E,{b:1,cada:4.6}),2209568260:torre(8,'#a9573a',['#d8cfc0'],E,{b:1,cada:4.6})},
 '-20_-26':Object.fromEntries([2210076161,2210076162,2210076163,2210076164,2210076165].map(id=>[id,torre(6,'#a4553a',['#a4553a'],E,{cada:4,plano:1})])),
 '-17_-15':{2211632661:[3,2,'p','#c9c6bb','',[],{m:'curvo',mira:E}]},
 '-17_-14':{2211636738:[3,3,'p','#a5629a','',[],{m:'magenta',mira:O}],2211636737:[2,3,'p','#a5629a','',[],{m:'arcos',mira:O}],2211636736:[2,3,'p','#a5629a','',[],{m:'arcos',mira:O}]},
 '-17_-13':{2211640862:torre(26,'#ad5a38',['#4a4340'],O,{b:1,cada:4.4}),2211640864:torre(26,'#ad5a38',['#4a4340'],O,{b:1,cada:4.4})},
 // --- 127 a 80 ---
 '-16_-4':{646886170:torre(7,'#dcdcd8',['#a5563c','#dcdcd8'],O,{cada:4.2,liso:1,pb:'#2c2d30'}),549270479:torre(7,'#c79a4c',['#dcdcd8','#c79a4c'],O,{cada:3.6,liso:1})},
 // --- 80 a 26 ---
 '-18_1':{2211186207:nave('#b8b4aa','#2b2d31',E,{marca:'cda',mastil:1}),2211186206:[2,3,'p','#b8482f','Bb8482f',[['Maderas','#e6e2d6','#3a5a3c',1.2]],{mira:E,pb:'#8f3826'}]},
 '-18_4':{
  2211198695:[2,3,'p','#1c1d20','',[],{m:'negro',mira:E,marca:'victory'}],2211198694:[2,3,'p','#1c1d20','',[],{m:'negro',mira:E}],
  2211198693:[2,3,'p','#e6e5e0','',[],{m:'taller',mira:E,marca:'suzuki',banda:'#1f55a5'}],2211198692:[2,3,'p','#2f6a62','',[],{m:'taller',mira:E,banda:'#1d4a45'}],
  2211198691:[2,3,'p','#d9dadb','',[],{m:'taller',mira:E,banda:'#c22a2e'}],2211198690:[3,3,'p','#2b4f93','L2b4f93',[['Motos','#2456a5','#f4f3ee',1.2]],{mira:E}]
 },
 '-19_7':{2210703067:torre(17,'#b3633f',['#594a42','#cdc3aa'],E,{cada:4.6,local:1}),2210703068:torre(17,'#b3633f',['#594a42','#cdc3aa'],E,{cada:4.6})},
 '-19_8':{2210707062:torre(17,'#b3633f',['#594a42','#cdc3aa'],E,{cada:4.6}),2210707046:[2,2,'l','#9c4f3a','Bb9a48f',[],{mira:E,res:1}]},
 '-20_13':{2210223620:[1,2,'l','#a4553c','',[],{m:'jeronimo',mira:E}]},
 '-20_15':{
  2210231938:[3,3,'p','#dfddd6','Ldfddd6',[],{mira:E,gr:1}],2210231939:[2,3,'p','#7b7f86','',[],{m:'cuadros',mira:E}],2210231940:[2,3,'p','#7b7f86','',[],{m:'cuadros',mira:E}],
  2210231941:[6,2,'p','#7d7b77','',[],{m:'celosia',mira:E}],2210231942:[6,2,'p','#7d7b77','',[],{m:'celosia',mira:E,marca:'bodytech'}],2210231943:[6,2,'p','#7d7b77','',[],{m:'celosia',mira:E}],2210231944:[6,2,'p','#7d7b77','',[],{m:'celosia',mira:E}]
 },
 '-20_16':{2210235960:[2,3,'p','#26282b','',[],{m:'negro',mira:O}],2210235959:[3,3,'v','#2b56a0','',[],{m:'azulejo',mira:O,marca:'suzuki'}],2210235958:[4,2,'p','#c9bd9e','',[],{m:'hotel',mira:O}]},
 // --- 26 a Américas ---
 '-21_17':{
  2209736192:torre(14,'#8d5a43',['#a87f69'],O,{b:1,cada:4.2}),2209736193:torre(14,'#8d5a43',['#a87f69'],O,{b:1,cada:4.2}),
  2209736196:torre(7,'#7f6552',['#6d5545'],E,{cada:3,plano:1,local:1}),2209736197:torre(7,'#7f6552',['#6d5545'],E,{cada:3,plano:1,local:1})
 },
 '-20_17':{2210240002:torre(14,'#8d5a43',['#a87f69'],O,{b:1,cada:4.2})},
 '-21_18':{
  2209740293:torre(10,'#b25a3c',['#4b4441'],O,{b:1,cada:4.4}),2209740295:torre(10,'#b25a3c',['#4b4441'],O,{b:1,cada:4.4}),2209740288:[3,2,'l','#b25a3c','',[],{m:'huecos',mira:O}],
  2209740305:torre(7,'#7f6552',['#6d5545'],E,{cada:3,plano:1}),2209740306:torre(7,'#7f6552',['#6d5545'],E,{cada:3,plano:1}),2209740307:torre(7,'#7f6552',['#6d5545'],E,{cada:3,plano:1})
 },
 '-22_21':Object.fromEntries([2209252874,2209252877,2209252866].map(id=>[id,torre(14,'#b9623f',['#8b8c8d'],E,{b:1,cada:4})])),
 '-22_23':{2209261057:nave('#a9a9a4','#c4392f',O,{},2),2209261056:nave('#bdbcb6','#2c2e31',O,{},2)},
 '-22_24':{2209265157:nave('#a3a5a4','#d8d6cf',O),2209265156:nave('#b4b3ad','#c4392f',O),2209265155:nave('#9b9d9c','#d4762e',O),2209265154:nave('#b9b8b2','#2f4f7a',O)},
 '-24_29':{2208306695:torre(5,'#5c5f62',['#6d7073'],E,{cada:3.4,plano:1,liso:1})},
 '-25_29':{2207848135:torre(5,'#5c5f62',['#6d7073'],E,{cada:3.4,plano:1,liso:1})},
 // --- Américas a Autopista Sur ---
 '-23_36':{2208822865:torre(8,'#b8603f',['#3f5c93'],O,{cada:4.4,liso:1})},
 '-23_37':{2208827034:[2,2,'p','#b39b78','',[],{m:'piox',mira:E}]},
 '-23_38':{2208831317:torre(5,'#a59c8b',['#8f8676'],E,{cada:3.6,plano:1})},
 '-22_41':{2209334817:[1,3,'p','#e0a52a','',[],{m:'amarillo',mira:E}]},
 '-22_42':{2209338888:[4,3,'p','#46484b','',[],{m:'rectificadora',mira:E}]},
 '-20_46':{2210358785:torre(8,'#bd6a47',['#d9ceb5'],E,{cada:4.2,saliente:1})},
 '-20_48':{
  2210367127:[4,3,'p','#b9b2a4','',[],{m:'fajasRojas',mira:E}],2210367191:[3,0,'p','#cf5f3a','Lcf5f3a',[],{mira:E,pb:'#c9a24a'}],
  2210367192:[3,0,'l','#a8573a','Bcfc8ba',[['Ferretería','#dfe8ee','#2a5f9a',1.1]],{mira:E}],2210367175:[2,3,'l','#a8573a','Bcfc8ba',[],{mira:E}]
 }
}
// Zonas verdes entre el andén y los predios, a ojo sobre la aérea: [z inicial, z final, lado (-1 occidente, 1 oriente), hondo en m
// desde el borde de la calzada]. Sólo cambian el piso base: los predios, las vías y las plazoletas que ya hay van encima.
export const prados=[
 [-7480,-7180,-1,40],[-7480,-7250,1,60],[-7030,-6890,-1,60],[-6890,-6540,-1,16],[-6480,-6240,-1,12],[-6230,-5970,-1,13],[-5950,-5785,-1,70],[-5785,-5350,-1,14],[-5350,-5190,-1,14],[-5080,-4750,-1,20],
 [-4700,-4560,-1,24],[-4560,-4110,-1,11],[-4100,-3900,-1,16],[-3830,-3440,-1,14],[-6600,-6330,1,14],[-6290,-6000,1,9],[-5950,-5800,1,7],
 [-3440,-2540,-1,16],[-3440,-3300,1,14],[-3260,-2560,1,16],[-1850,-1420,-1,45],[-1700,-1420,1,14],[-1400,-1140,-1,60],[-1400,-1190,1,22],[-1140,-960,-1,30],[-1150,-900,1,14],[-620,-310,1,10],
 [180,330,1,60],[1690,1960,-1,14],[1180,1570,1,12],[2110,2290,-1,10],[3960,4060,-1,40],
 [4060,4200,-1,24],[4060,4420,1,60],[4430,4710,1,10],[4530,4730,-1,14],[4820,5010,-1,9],[5070,5180,-1,42],[5180,5460,-1,18],[5460,5800,-1,60],[5010,5460,1,8],[6000,6400,-1,14],
 [6500,6700,-1,14],[6500,6700,1,60],[7060,7280,1,70],[7230,7620,-1,14],[7280,8640,1,60],[7620,7810,-1,12],[8420,8760,-1,20],
 [8880,9170,-1,55],[8930,9110,1,12],[9170,9290,-1,32],[9290,9560,-1,9],[9440,9900,1,16],[9680,9920,-1,14],[9900,10070,-1,60],[9900,10110,1,14],[10680,10760,1,18]
]
// Reja blanca de malla sobre el separador del centro, de la 95 a la 99 (fotos de calle, may de 2026).
export const reja=[-560,-330]
