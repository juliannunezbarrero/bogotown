// Calle 63, de los cerros a la glorieta de la Carrera 50: lo que se vio en la calle, predio por predio. Mismo formato de chapineroTreceDatos.js:
// id: [pisos, uso (0 vivienda, 2 oficina, 3 comercio), muro ('l' ladrillo, 'p' pañete, 'v' vidrio), color, rasgos,
//      avisos [nombre, fondo, tinta, alto], opciones {m modelo propio, pb color de planta baja, gr grafiti, res portería}]
const N=[.3,-.95],S=[-.3,.95] // hacia dónde mira el frente: costado sur y costado norte
const casa=(p,c,ras,pb)=>[p,0,'p',c,ras,[],{res:1,pb}]
export const vistos={
 // Arriba de la Quinta: casas blancas de dos y tres pisos con antejardín.
 '5_13':{
  2220082748:casa(3,'#e6e3da','Le6e3da','#d8d4c8'),2220082749:casa(3,'#dcd8cc','B4a4d50','#cfcabd'),2220082733:casa(2,'#e8e5dd','','#cdb58a'),2220082750:casa(3,'#d9d3c4','Id9d3c4'),
  2220082732:casa(2,'#dedad0','Bdedad0'),2220082734:casa(2,'#eae8e2','Leae8e2','#4f7fa0'),2220082735:casa(2,'#e3dfd4','L6b5a48','#e3dfd4'),2220082751:casa(3,'#e8e5dd','B3f4448'),2220082758:casa(3,'#ddd8cb',''),
  2220082765:casa(4,'#d8d3c6','Ld8d3c6'),2220082764:casa(4,'#e6e3da','Ie6e3da'),2220082763:casa(2,'#eceae4','Leceae4','#b9a27c'),2220082762:casa(2,'#e0dccf','Le0dccf'),
  2220082761:casa(2,'#e9e7e0','L8a8478','#c9ad7a'),2220082760:casa(2,'#d5dcd8','Ld5dcd8'),2220082759:casa(2,'#e8e5dd','Le8e5dd','#9fc7c6')
 },
 '4_13':{
  2219800160:casa(2,'#eae8e2','Leae8e2'),2219800159:casa(2,'#dfdacd','Ldfdacd','#c9ad7a'),2219800158:casa(2,'#e8e6df','L4a4d50'),2219800157:casa(2,'#d9d4c6','Ld9d4c6'),2219800156:casa(3,'#e4e0d5','Le4e0d5'),
  2219800141:casa(3,'#e6e3da','B8a4a38'),2219800142:casa(2,'#eceae4','Leceae4','#d8d4c8'),2219800143:casa(2,'#e8e5dd','A3a3c3e L4a4d50')
 },
 // Costado sur de la plaza de Lourdes.
 '2_13':{
  2219161106:[8,2,'p','#e8e7e2','L2c3036 T',[['Droguería','#b52a35','#f0d9a0'],['Vitrina','#2b2d30','#d8d8d4']],{m:'franjas',mira:N,pb:'#3a3c40'}],
  2219161107:[2,2,'p','#e2e0d9','Le2e0d9',[['Antonelly','#54251f','#f4f3ee',1.3],['Claro','#d3232b','#f4f3ee']],{mira:N,pb:'#4a2a24'}],
  2219161115:[8,2,'l','#a8583c','Lb5714c',[['Vitrina','#2f7fa8','#e9f0f2'],['Moda','#2b2d30','#d8d8d4']],{mira:N,pb:'#3f86a8'}]
 },
 '1_13':{
  2218825256:[4,3,'p','#b9aa82','',[],{m:'dorado',mira:S}],2218825257:[4,3,'p','#b9aa82','',[],{m:'dorado',mira:S}],2218825282:[4,3,'p','#b9aa82','',[],{m:'dorado',mira:S,letrero:1}],
  2218825283:[4,3,'p','#b9aa82','',[],{m:'dorado',mira:S}],2218825258:[3,3,'p','#c9cacb','',[],{m:'cubos',mira:S}],
  2218825220:[1,3,'p','#f1f1ee','',[],{m:'sabor',mira:S}],2218825218:[6,2,'p','#eceeee','',[['Facultad','#2a6fb0','#f4f3ee']],{m:'azul',mira:S}]
 },
 '1_14':{
  2218829318:[2,3,'p','#4a4c4f','Z4a4c4f',[['Llantas','#2b2d30','#d8322c',1.1]],{mira:N,pb:'#c9c6be'}],
  2218829317:[6,3,'v','#3a4044','',[],{m:'motos',mira:N}],
  2218829316:[2,3,'p','#b5333a','',[['Arizona Beef','#b39a78','#c42a2c',1.2]],{mira:N,pb:'#b9b7b0'}]
 },
 '0_13':{
  2218497655:[5,0,'l','#a4553c','Bcfc8ba T',[],{mira:S,res:1}]
 },
 '0_14':{
  2218501663:[5,0,'l','#9a6b48','Vd6c9b0',[['Frutería','#9cc42a','#3a5a1c']],{mira:N,pb:'#a8925a'}],
  2218501683:[3,3,'p','#b04a44','Sb04a44',[],{mira:N,pb:'#5a3a34',gr:1}],
  2218501682:[5,0,'p','#8f8f8c','L8f8f8c',[],{mira:N}],
  2218501677:[7,0,'p','#8e8f90','I8e8f90 Vc58aa0',[['Cafetería','#7a4a30','#e8d8b0']],{mira:N,pb:'#5a5c5e',gr:1}],
  2218501676:[5,0,'p','#e4e2dc','V7a4a38 T',[],{mira:N,pb:'#d8d6cf',gr:1}],
  2218501675:[2,3,'p','#7a2f30','Z6a2428',[['Comestibles JR','#6a2428','#ecd9a0',1.1]],{mira:N,pb:'#6a2428'}],
  2218501674:[2,3,'p','#e9e8e4','Ae9e8e4',[],{mira:N,gr:1}],
  2218501776:[4,2,'p','#26272a','Lb02a30',[],{mira:S,gr:1}],
  2218501762:[3,2,'p','#d4d3ce','Ld4d3ce',[],{mira:S,gr:1}],
  2218501763:[1,3,'p','#a99a88','',[],{m:'dollarcity',mira:S}],
  2218501765:[2,3,'p','#eceae4','Zeceae4',[],{mira:S,pb:'#2b2d30'}],
  2218501766:[5,0,'p','#2a2b2e','L3f5f8a T',[],{mira:S}]
 },
 '-1_14':{
  2218165931:[3,3,'p','#2456a0','S2456a0',[['Almuerzos','#1b1c1e','#d8b23c']],{mira:S,pb:'#6d7174'}],
  2218165932:[2,3,'p','#2f66b0','Z2456a0',[],{mira:S,pb:'#7d8184'}],
  2218165933:[1,3,'p','#cfcdc6','',[['Autolavado','#2f8a6a','#f0e6a0',1.6]],{mira:S,pb:'#b9b7b0'}],
  2218165934:[3,3,'p','#e9e8e4','Le9e8e4',[['Taller','#e2662a','#f4f3ee',1.2]],{mira:S}],
  2218165935:[2,3,'p','#a9abac','La9abac',[['Bodega','#3a3f45','#e9c52a']],{mira:S}],
  2218165909:[2,3,'p','#f0efec','',[['Motos','#c42a2c','#f4f3ee',1.7]],{mira:S}],
  2218165886:[4,0,'p','#d6c7a4','Bc09a5e',[['Zapatos','#e4e4e0','#2a5a8a']],{mira:S,pb:'#3a3c40'}],
  2218165887:[1,3,'p','#e8e7e2','',[],{mira:S,gr:1,mu:1}],
  2218165888:[2,3,'p','#dedcd4','',[['Tecnología','#2a6fb0','#f4f3ee',1.2]],{mira:S,gr:1}],
  2218165889:[3,0,'l','#b0603c','A9a4a34',[],{mira:S}],
  2218165790:[2,3,'p','#cfc3a4','Lcfc3a4',[],{mira:N,gr:1}],
  2218165789:[2,3,'p','#7a2a2c','S2b2d30',[['Restaurante','#c42a2c','#f4f3ee']],{mira:N,pb:'#c9b9a0'}],
  2218165788:[2,3,'p','#2b2c2f','A8a4a34 L4a4d50',[],{mira:N,pb:'#2b2c2f'}],
  2218165861:[2,0,'p','#d9c9a2','A8a4a34',[['Rayos X','#f0efec','#2a5a8a']],{mira:S}],
  2218165862:[4,0,'p','#b9cdd2','Bd9b88a',[['Consultorios','#24408a','#e9edf2',1.2]],{mira:S,pb:'#2b2d30'}],
  2218165863:[3,0,'p','#b8a68a','V6a5a52',[['Mascotas','#e9e4ee','#5a4a9a'],['Clínica veterinaria','#5a4a8a','#f4f3ee']],{mira:S,pb:'#c9b893'}],
  2218165864:[3,0,'p','#e6d8b0','A4a5a48 B3f6a4a',[],{mira:S,res:1}]
 },
 '-2_14':{
  2217813557:[1,3,'p','#eceae4','',[],{m:'bomba',mira:S}],
  2217813663:[2,3,'p','#a8322f','Za8322f',[],{mira:S}],
  2217813664:[3,0,'l','#b0603c','Lf0efec Pf0efec',[],{mira:S,res:1,pb:'#eceae4'}],
  2217813667:[2,2,'p','#eceae4','Leceae4',[['Instituto','#f4f3ee','#33506e',1.1]],{mira:S}],
  2217813668:[3,0,'l','#b5603c','Bdad6cc',[],{mira:S}],
  2217813513:[2,0,'p','#d9cba8','Lbfa777',[],{mira:N,res:1,pb:'#c9b68c'}],2217813514:[2,0,'p','#d5c49a','Ld5c49a Ab59a6a',[],{mira:N,res:1,pb:'#8a8478'}],
  2217813626:[2,3,'p','#efeeea','A8a8478',[['Consultorio','#cfe0c0','#2a5a4a']],{mira:S}],
  2217813627:[3,3,'l','#b03a34','',[],{m:'santandereano',mira:S}],
  2217813577:[6,0,'p','#b59c78','Cb59c78',[],{mira:S,costado:'#26272a',pb:'#8a8478'}],
  2217813599:[7,0,'l','#a84a36','N8f3f30 T',[['Tienda','#2f7d4f','#f4f3ee']],{mira:S,pb:'#4a4d50'}]
 },
 '-2_15':{
  2217817747:[6,2,'l','#a8553c','',[],{m:'colsubsidio',mira:N}]
 },
 '-3_14':{
  2217457328:[2,3,'p','#8a4038','',[['Motos','#d8b23c','#1b1c1e']],{mira:S}],2217457329:[2,0,'p','#85403a','L85403a',[],{mira:S}],
  2217457330:[3,3,'p','#d3d6d6','',[],{m:'edwcar',mira:S}],
  2217457331:[6,0,'l','#a8523a','',[],{m:'balcones',mira:S}],
  2217457353:[5,2,'l','#8f5a42','Ld2b48c',[],{mira:S,pb:'#4a4d50'}],2217457354:[7,2,'l','#8a5640','Ld2b48c Vd2b48c',[],{m:'esquinaVidrio',mira:S}],
  2217457228:[3,0,'l','#a8583c','Bcfc8ba',[],{mira:S,pb:'#8f4a35'}],
  2217457229:[3,3,'p','#3f8a4a','Be0a82c',[['Furia Motos','#c42a2c','#f4f3ee',1.1]],{mira:S,pb:'#c42a2c'}],
  2217457230:[1,3,'p','#3a3c3f','Z3a3c3f',[['Empanadas','#a8282c','#f4f3ee']],{mira:S,pb:'#55585b'}],
  2217457231:[2,3,'p','#2e3033','Zb52a2f',[['Llantas','#e9ebec','#24408a',1.6]],{mira:S,pb:'#b52a2f'}],
  2217457232:[3,3,'l','#a88a68','',[],{m:'servimatic',mira:S}],
  2217457233:[1,3,'p','#d8a63a','A8a5a3c',[],{m:'tapia',mira:S}]
 },
 '-3_15':{
  2217461407:[3,0,'l','#b0604a','Bcfcabb',[],{mira:S,costado:'#4a7a3a'}],2217461408:[3,2,'p','#eceae4','Leceae4',[],{mira:S}],
  2217461248:[2,3,'p','#25262a','Z25262a',[['Hamburguesas','#1b1c1e','#d8862a',1.1]],{pb:'#2b2d30'}],
  2217461251:[2,3,'p','#ecebe6','Lecebe6 T',[['Mercado','#c42a2c','#f4f3ee']],{mira:N,pb:'#c42a2c'}],
  2217461252:[3,3,'p','#8a8c7e','',[],{m:'gimnasio',mira:N}],
  2217461360:[4,3,'l','#a8553c','Lb5714c',[],{m:'colegio',mira:N}]
 },
 '-4_15':{
  2217096732:[2,3,'l','#a85a3e','Bb5714c',[['Motos','#1b1c1e','#e9e8e4']],{mira:S}],2217096733:[2,3,'l','#a85a3e','Bb5714c',[],{mira:S}],2217096734:[2,3,'l','#a85a3e','Bb5714c',[],{mira:S}],
  2217096735:[2,3,'p','#d87a98','',[['Broaster','#eceae4','#1b1c1e']],{mira:S,pb:'#a8282c'}],2217096736:[2,3,'p','#d87a98','',[['Arepas','#eceae4','#1b1c1e'],['Comidas','#8c2f2c','#f4f3ee']],{mira:S,pb:'#2b2d30'}],
  2217096757:[3,2,'l','#b0603a','V3a3431',[['Bogotá Inn','#33363a','#f4f3ee',1]],{mira:S}],
  2217096784:[4,2,'p','#e9e9e5','',[],{m:'ondas',mira:S}],
  2217096758:[2,3,'p','#8f979c','Z8f979c',[['Estatal','#1f3f78','#f4f3ee',1.7]],{mira:S,pb:'#8f979c'}],
  2217096745:[2,3,'p','#2a2a2c','S8c2f2c',[['Parrilla','#8c2f2c','#f0d9a0',1.2]],{mira:S,pb:'#4a2a24'}],
  2217096722:[2,2,'l','#9c4d38','A9a5038',[],{m:'convento',mira:N}],2217096726:[2,2,'l','#9c4d38','A9a5038',[],{m:'convento',mira:N}]
 },
 '-5_15':{
  2216728112:[6,2,'v','#5d6b70','',[],{m:'futbolera',mira:S}]
 },
 '-6_15':{
  2216355393:[6,2,'v','#5d6b70','',[],{m:'futbolera',mira:S}],2216355394:[6,2,'v','#5d6b70','',[],{m:'futbolera',mira:S,todo:1}],2216355395:[6,2,'v','#5d6b70','',[],{m:'futbolera',mira:S}],
  2216355396:[1,3,'p','#46536a','',[],{m:'cochera',mira:S,letrero:1}],2216355397:[1,3,'p','#46536a','',[],{m:'cochera',mira:S}],
  2216355423:[1,3,'p','#dc8fa2','',[],{m:'chorizera',mira:S}]
 }
}
// Bomba Texaco de la 63 con 24: cubierta larga sobre el lote, [centro x, z, largo, ancho, rumbo]. Reemplaza el galpón del catastro.
export const texaco={id:2217817600,celda:'-2_15',x:-636.2,z:3625.9,largo:29,ancho:8.4}
// Parqueadero de la 63 con Séptima, donde el catastro todavía trae un edificio: recebo y cerca alta de lámina sobre zócalo,
// abierto hacia la carrera 9 (al occidente no, que hay vecino). Piso y tramos de cerca [x, z, X, Z].
export const parqueo={id:2219480618,celda:'3_13',piso:[[655,3245.6],[677.6,3244.2],[679,3252.4],[676.8,3262.2],[662.7,3263.4],[655.2,3252.4]],
 cerca:[[655,3245.4,677.8,3244],[655,3245.4,655.3,3252.3],[679.2,3252.4,677,3262.2]]}
// Muro del convento sobre la calle, de ladrillo con grafiti: [x, z] de occidente a oriente.
export const muroConvento={celda:'-4_15',p:[[-1072,3728.5],[-1036,3718.2],[-1000,3707.6]]}
