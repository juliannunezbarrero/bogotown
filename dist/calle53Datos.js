// Calle 53, de la Carrera 7 a Normandía: lo que se vio en la calle, predio por predio. Mismo formato de calle63Datos.js:
// id: [pisos, uso (0 vivienda, 2 oficina, 3 comercio), muro ('l' ladrillo, 'p' pañete, 'v' vidrio), color, rasgos,
//      avisos [nombre, fondo, tinta, alto], opciones {m modelo propio, pb color de planta baja, gr grafiti, mu muro pintado, res portería}]
const N=[-.29,-.957],S=[.29,.957],E=[.957,-.29] // hacia dónde mira el frente: costado sur, costado norte y la carrera
const n=[.31,-.95],o=[.53,-.85] // costado sur en Normandía, antes y después de la Boyacá
export const vistos={
 '3_17':{
  2219497051:[4,0,'p','#cdb892','Lb59a6e',[['Desechables','#e0b23a','#1b1c1e']],{mira:S,pb:'#dfb04e'}],
  2219497046:[5,2,'p','#ecebe8','',[],{m:'purpura',mira:S}]
 },
 '2_17':{
  2219177562:[2,3,'p','#aeb2b5','',[],{m:'davivienda',mira:S}],
  2219177541:[4,0,'p','#d8835a','',[['Variedades','#e8e6de','#3a8a8a']],{mira:S,pb:'#e0b83a'}],
  2219177542:[2,3,'p','#d9d6cf','',[],{mira:S,gr:1}],
  2219177564:[2,3,'p','#c8484a','Zc8484a',[['Hogar','#b5262a','#f4f3ee',1.2]],{mira:S,pb:'#b5262a'}],
  2219177543:[6,0,'l','#b06a50','',[],{mira:S,costado:'#a83a3c'}],
  2219177544:[2,3,'p','#6a4a36','Z7a5238',[['Panadería','#2a2420','#e8d0a0']],{mira:S,pb:'#2e2622'}],
  2219177545:[1,3,'p','#c8c5bd','',[['Desayunos','#c42a2c','#f2c83a']],{mira:S,gr:1}],
  2219177546:[1,3,'p','#d8d6d0','',[],{mira:S,mu:1}],
  2219177535:[10,2,'l','#a8583f','',[],{m:'cajones',mira:N}],
  2219177531:[7,2,'l','#c9a282','',[],{m:'unad',mira:N}],
  2219177530:[3,3,'l','#9a5a44','',[['Piñatería','#23408a','#f0c83a',1.1]],{mira:N}],
  2219177534:[4,2,'p','#e6e6e2','V8a8c8e',[['Tienda','#b8322f','#f4f3ee']],{mira:N,pb:'#b8322f'}],
  2219177510:[3,2,'p','#b9b5ab','Lb9b5ab',[['Marcas y Estilos','#17181a','#f4f3ee'],['Taberna','#5a5e60','#e8b83a']],{mira:S,pb:'#2b2b2a'}],
  2219177511:[2,3,'p','#d0714c','Z3a2f2c',[['Cafetería','#2b2624','#e8e6de']],{mira:S,pb:'#c0623e'}],
  2219177512:[4,0,'p','#d9cdb0','Icfc3a4',[['Tienda','#2f7d4f','#f4f3ee']],{mira:S}],
  2219177513:[4,0,'l','#b5644a','Bc9a08a',[],{mira:S}]
 },
 '1_17':{
  2218841738:[4,3,'l','#b5613f','',[],{m:'tellenzi',mira:S,pb:'#a5563a',gr:1}],
  2218841710:[6,0,'l','#9a6a58','Bb8a898',[],{mira:S}],
  2218841737:[3,3,'l','#a05a44','L9a8a7a',[['Cortinas','#2f8f86','#f0d0c0',1.3]],{mira:S,gr:1}],
  2218841779:[1,3,'p','#1d1c1d','',[],{m:'chopinar',mira:S}]
 },
 '1_18':{
  2218845766:[5,2,'l','#8d8a84','L35373b S35373b',[['Moda','#1b1c1e','#e8d8b0']],{mira:N,pb:'#2b2d30'}],
  2218845767:[2,3,'p','#ecebe6','Vdedcd4 Cdedcd4',[],{mira:E,pb:'#e2e0d8'}],
  2218845768:[6,2,'v','#2c3338','',[],{mira:E,costado:'#1d1f22'}],
  2218845854:[5,3,'p','#c9343a','Le9e9e6 N9a9da0',[['Papelería','#c42a2c','#f4f3ee'],['Academia','#e4f0e8','#2f7d4f',1.5]],{mira:N}],
  2218845853:[4,0,'p','#6fae4a','',[],{m:'torreones',mira:N,pb:'#3a3c3e'}],
  2218845852:[2,3,'p','#e9e8e2','Ze4e2b8',[['Droguería','#3a5a8a','#f4f3ee',1.3]],{mira:N}],
  2218845834:[4,3,'p','#e3ddd0','',[],{m:'relojera',mira:S,pb:'#5a4a44'}],
  2218845835:[5,2,'l','#b07a58','Lc9a98c',[],{mira:S,pb:'#7a5a48'}]
 },
 '0_18':{
  2218518079:[2,3,'p','#b9bdc2','Zb9bdc2',[['Librería','#6a2a3a','#e8d0b0']],{mira:N,pb:'#3a2a2c'}],
  2218518074:[3,3,'v','#5a5c5c','',[['Artesanías','#5a3038','#e0c8a0',1.2]],{mira:N}],
  2218518066:[5,0,'p','#2c4866','',[],{m:'caracol',mira:S,pb:'#2c4866'}],
  2218518053:[1,3,'p','#dededb','',[['Consultorio','#3f9a4a','#e8f0e0',1.5]],{mira:S,mu:1}],
  2218518093:[3,0,'l','#9c6248','Lb08a70',[['Cafetería','#2f5c46','#f0e6d0']],{mira:S}],
  2218518094:[2,3,'l','#a8583f','',[],{m:'curvo',mira:S}],
  2218518095:[2,3,'v','#3a3c40','',[['Naturista','#f0f0ec','#2f8a4a'],['Novias','#8a3230','#e8e6de']],{mira:S}],
  2218518096:[4,2,'p','#8f8c85','L8f8c85',[],{mira:S,costado:'#dcdcda'}],
  2218518131:[2,2,'p','#ececea','',[],{m:'bbva',mira:S}],2218518130:[2,2,'p','#ececea','',[],{m:'bbva',mira:S}],
  2218518020:[1,3,'p','#e6e4de','Se0662c',[],{mira:E,pb:'#e6e4de'}],
  2218518164:[3,3,'p','#cfccc2','Lbdb9ae T',[['Restaurante','#3f6a3a','#f0e6c0'],['Valla','#c42a2c','#f4f3ee',1.2]],{mira:N}],
  2218518165:[3,3,'p','#cfccc2','Lbdb9ae T',[['Comidas','#7a2a2c','#f0d9a0']],{mira:N}]
 },
 '-1_18':{
  2218182215:[8,2,'p','#e0642e','',[],{m:'naranja',mira:N}],
  2218182166:[3,3,'p','#e4e4e2','Z2b2c2f',[['Dental','#e6e8ec','#c42a2c',1.3]],{mira:S,gr:1}],
  2218182167:[4,0,'p','#b9b2a2','Lc9c2b0',[],{mira:S,gr:1,pb:'#6a5a50'}],
  2218182168:[4,0,'p','#b5a58c','Lc9bfa6',[['Restaurante','#2b2c2f','#e8d0a0']],{mira:S}],
  2218182208:[4,0,'l','#a5654a','',[],{m:'mirador',mira:N,pb:'#7a4a38',mu:1}],
  2218182233:[3,3,'v','#c9d2cf','',[],{m:'libreria',mira:S}],
  2218182266:[3,2,'p','#d6d1c6','',[],{m:'villas',mira:N}]
 },
 '-2_18':{
  2217829971:[4,2,'p','#e9e9e6','N2b2c2f Le9e9e6',[['Odontología','#cfe0a8','#2a7a4a',1.4],['Fotocopias','#1d1e20','#f4f3ee']],{mira:N}],
  2217829970:[4,3,'v','#1f2326','',[['Moy','#c8282c','#f4f3ee']],{m:'baile',mira:N,pb:'#c8282c'}],
  2217829969:[5,0,'l','#9c5540','Bb98a78',[['Cafetería','#b5302c','#f4f3ee']],{mira:N}],
  2217829895:[5,2,'p','#d9b87a','Lb89a62',[['Odontología','#2f7fc0','#f4f3ee']],{mira:S,pb:'#c98a2c'}]
 },
 '-2_19':{
  2217834044:[2,3,'l','#b0705a','',[],{m:'calimio',mira:N}],
  2217834091:[5,2,'p','#e6ebe6','Lf0f3ef T',[],{mira:S}],
  2217834040:[2,3,'p','#2b2c2f','S1d1e20',[],{mira:N,mu:1}],
  2217834039:[2,3,'p','#d8202a','',[],{m:'areio',mira:N}],
  2217834038:[4,0,'p','#8b8d90','V25272a I25272a',[['Peluquería','#e0b23a','#1b1c1e']],{mira:N,pb:'#55585b'}],
  2217834096:[2,3,'p','#1f2022','',[],{m:'mantra',mira:S}]
 },
 '-3_19':{
  2217477738:[5,2,'v','#9fb0b5','',[],{mira:N,costado:'#c9cccd'}],
  2217477739:[4,0,'p','#b79a76','Lb08f68',[['Postres','#c42a2c','#f4f3ee']],{mira:S,pb:'#4a3a32'}],
  2217477740:[5,0,'p','#c9b592','Lb8a27c',[['Comidas','#3a5a7a','#e9e8e4']],{mira:S}]
 },
 '-5_19':{
  2216744472:[5,0,'l','#a5705a','Ld8cfc2',[],{mira:S,res:1}]
 },
 '-19_14':{
  2210731545:[4,2,'l','#c07450','',[],{m:'arco',mira:n,pb:'#a86044'}],
  2210731544:[2,3,'p','#2b2b2c','A9a3a34',[['Bar','#e0a82c','#1b1c1e']],{mira:n}]
 },
 '-20_13':{
  2210223710:[2,2,'p','#e9e9e6','Le9e9e6 S2a3f86',[],{mira:o,pb:'#d9d8d2'}],
  2210223709:[3,3,'p','#d8705e','',[['Tienda','#3a9a9a','#f4f3ee']],{mira:o,pb:'#3a9a9a'}]
 }
}
// Estación de servicio de la 53 con 21: cubierta clara de filo naranja sobre dos lotes que el catastro trae construidos.
// [centro x, z, largo, ancho, rumbo del largo]. El aviso va sin marca: no se alcanzó a leer.
export const estacion={ids:[2218518016,2218518019],celda:'0_18',x:-121.2,z:4477.7,largo:15,ancho:9,giro:1.213,aviso:[-110,4482.5]}
