// Calle 45, de la Séptima a la Carrera 30: lo que se vio en la calle, predio por predio. Mismo formato de calle63Datos.js:
// id: [pisos, uso (0 vivienda, 2 oficina, 3 comercio), muro ('l' ladrillo, 'p' pañete, 'v' vidrio), color, rasgos,
//      avisos [nombre, fondo, tinta, alto], opciones {m modelo propio, mira, pb color de planta baja, y lo de cada modelo}]
const S=[.26,.966],N=[-.26,-.966] // hacia dónde mira el frente: costado norte de la calle y costado sur
const tudor=(c,op,p=2,m='p')=>[p,3,m,c,'',[],{m:'tudor',mira:S,...op}]
const mural=(p,c,tonos,op)=>[p,3,'p',c,'',[],{m:'mural',tonos,...op}]
const SELVA=['#2f9fa5','#e0b23a','#c4452f','#3a6f8f','#7fb04a','#e6d9b8'],NOCHE=['#4a2f6a','#7a3f8f','#2f5f9f','#8fb83a','#1f2440','#b5487a'],CIELO=['#7fc4de','#e8a0b4','#f1ece0','#d8483a','#3f7fc0','#f0c23a']
export const vistos={
 // Entre la Séptima y la carrera 8: la hilera tudor de los bares.
 '4_20':{
  2219812436:[3,3,'p','#eceae5','Vc4553a Sc4553a Ac4553a',[['Sabor','#2a1a16','#d8322c']],{mira:S,pb:'#3a2a24'}],
  2219812437:tudor('#e9e7e0',{viga:'#4f8a2c',hastiales:[[.32,6]],lucarna:.8,bajo:'#b98a34',medio:1}),
  2219812438:tudor('#eceae4',{viga:'#4f8a2c',hastiales:[[.36,5]],lucarna:.85,bajo:'#a83230',medio:1}),
  2219812439:tudor('#8f4338',{viga:'#5a2822',hastiales:[[.42,6.4]],bajo:'#2f7f78'}),
  2219812440:tudor('#ddd2bf',{viga:'#6a4a34',hastiales:[[.5,4]],bajo:'#8a7a66'}),
  // Entre la 8 y la 9: dos casas blancas y la tudor de ladrillo.
  2219812371:[2,0,'p','#efeeea','',[],{m:'colonial',mira:S,tipo:'miradores'}],
  2219812372:[2,0,'p','#efeeea','',[],{m:'colonial',mira:S,tipo:'balcon'}],
  2219812373:tudor('#8f4a36',{viga:'#e6e1d6',hastiales:[[.5,5.2]],bajo:'#e6e1d6'},2,'l'),
  2219812374:tudor('#8f4a36',{viga:'#e6e1d6',hastiales:[],bajo:'#e6e1d6'},2,'l'),
  2219812375:[4,2,'p','#c9b48e','',[],{m:'interfisica',mira:S}],
  2219812376:[4,0,'p','#cdbb98','',[],{m:'mansarda',mira:S}],
  2219812377:[4,0,'p','#cbb993','Bb7a47e L',[],{mira:S,res:1,pb:'#b7a47e'}]
 },
 '3_20':{
  2219509322:[7,2,'p','#cfc6b0','',[],{m:'kodak',mira:S}],
  2219509323:[2,2,'p','#edebe4','',[],{m:'melodia',mira:S}]
 },
 // De la Caracas a la carrera 15A.
 '3_21':{
  2219513407:[2,3,'p','#d9a878','',[],{m:'colonial',mira:S,tipo:'ocre'}],
  2219513408:tudor('#8a4030',{viga:'#efece4',hastiales:[[.3,3.6],[.76,3.2]],bajo:'#efece4',franja:'#efece4'},2,'l'),
  2219513409:tudor('#7a3a30',{viga:'#efece4',hastiales:[[.25,3.6],[.72,3.6]],bajo:'#e4e1d8',franja:'#efece4'},2,'l'),
  2219513410:tudor('#8f5442',{viga:'#efece4',hastiales:[[.3,3]],bajo:'#7f4c3e',franja:'#efece4',torreon:[675.2,5168.4]},2,'l'),
  2219513384:[2,0,'p','#dba42e','',[],{m:'colonial',mira:N,tipo:'balconBajo'}],
  2219513385:[2,3,'p','#d9a838','Adba42e',[],{mira:N,gr:1,pb:'#d8cdb0'}]
 },
 '2_21':{
  2219193867:[2,3,'p','#e3c25a','Aefeee8 Vefeee8',[['Tienda','#3f8f5a','#e9e2b8',.9]],{mira:N,pb:'#e3c25a'}],
  2219193866:[2,3,'p','#8f7a68','V5a4a40 S6a5648',[['Tapas','#8c2f2c','#d8c9a0']],{mira:N,gr:1,pb:'#5a4a44'}],
  2219193864:[3,0,'l','#8a6a56','V2b2d30 T',[],{mira:N,costado:'#a8322e',gr:1,pb:'#4a4d50'}],
  2219193983:tudor('#e9e9e6',{viga:'#8f9499',hastiales:[[.36,8]],bajo:'#e2e2de',vano:'#2f4f9f',grafiti:1}),
  2219193997:[2,3,'p','#e6e7e6','V2f4f9f',[],{m:'pincar',mira:S}],
  2219193916:[3,3,'p','#eeede8','',[],{m:'caldog',mira:N}],
  2219193915:[2,0,'p','#ecebe6','V7a4a34 S5a4238',[['Hotel','#24448a','#f4f3ee']],{mira:N,pb:'#e4e2da'}]
 },
 // De la 18A a la 22: la casa del balcón largo y las cuadras de murales.
 '1_21':{
  2218858061:[2,0,'p','#efeeea','',[],{m:'colonial',mira:S,tipo:'arco'}],
  2218858062:[2,0,'p','#efeeea','',[],{m:'colonial',mira:S,tipo:'balconLargo'}],
  2218858066:[6,0,'l','#a8563c','Bd6c8a8 Vd6c8a8',[],{mira:S,costado:'#b9ad98',pb:'#8a4a36',res:1}],
  2218858067:[4,0,'l','#a5523a','V3f7f5a B3f7f5a T',[['Tienda','#3f7f5a','#e9e8e4']],{mira:S,pb:'#4a7f62'}],
  2218857994:mural(2,'#a83c44',['#e8d23a','#e8d23a','#2b2524','#3a62b0','#c4343a','#8f3a5a'],{mira:N,marco:'#d9a63a',ladrillo:1,cornisa:'#c9a24a',banda:1}),
  2218857993:mural(2,'#7a6a74',['#d8508a','#2f9fa5','#3a6fa8','#d8508a','#5fc0c4'],{mira:N,marco:'#2f8f8a',ladrillo:1,cornisa:'#6a5a64',lucarnas:1}),
  2218857992:mural(3,'#d9953a',['#d98a3a','#3a3c40','#4f9a5a','#c46a4a'],{mira:N,marco:'#efece4',cornisa:'#a86a3a'}),
  2218857991:mural(2,'#8a4a78',['#3f8fc0','#7fcbd8','#e9eef0','#7a3f6f','#2f6f9f','#5fb0c4'],{mira:N,marco:'#2f9f9c',cornisa:'#2f8f8c',teja:1,todo:1}),
  2218858015:mural(2,'#34363c',['#4a2f7a','#3f6fc0','#7a3f9a','#2b2d5a','#e0a53a'],{mira:N,marco:'#c98a74',cornisa:'#2a2c30',aviso:'jolly',local:'#e0b030'}),
  2218858014:[3,3,'l','#a85a42','Vd8d2c4',[['Pizza','#2b2d30','#e8862a']],{mira:N,pb:'#5a4a44'}],
  2218858013:mural(3,'#d9a24a',SELVA,{mira:N,marco:'#e9e6dc',cornisa:'#8a5a4a',ojo:1,local:'#6fa85a',todo:1}),
  2218858012:mural(3,'#5a3f7a',NOCHE,{mira:N,marco:'#d8d4c8',cornisa:'#3a3438',aviso:'cedros',fondo:'#5a3a2c',ovni:1,todo:1}),
  2218858011:mural(2,'#8fc8dc',CIELO,{mira:N,marco:'#f1ece0',cornisa:'#a85a42',todo:1,local:'#d8483a'}),
  2218858010:[2,3,'p','#4f4a4a','Vb5a58a S2f3034',[['Asadero','#c42a2c','#f0d23a',1]],{mira:N,pb:'#c9a24a'}],
  // Costado norte, de la 20 a la 21: tienda de vinos y restaurantes.
  2218858194:[1,3,'p','#dfe3e2','',[],{m:'vinos',mira:S}],
  2218858193:[2,3,'l','#a8503a','Vf1efe8 Sb5b0a4',[['Restaurante','#d8cdb4','#8c2f2c',.9]],{mira:S,pb:'#e2ded2'}],
  2218858192:[2,3,'p','#d98a4a','Vb0562a S8f9294',[['Parrilla','#c9a878','#7a4a30',.9]],{mira:S,pb:'#b86a3a'}],
  // Costado sur, de la 21 a la 22: casa de azulejo, la crema con mirador y el fruver.
  2218858038:[2,3,'p','#4f7f9a','L8a8a86 S4a4d50',[['Belleza','#24409a','#f4f3ee',.9]],{mira:N,pb:'#5a8aa4',gr:1}],
  2218858037:[2,3,'p','#dccfa8','',[],{m:'mirador',mira:N}],
  2218858036:[1,3,'p','#3f7f4a','',[],{m:'fruver',mira:N}]
 },
 '-1_22':{
  2218198528:[5,2,'p','#a5a89c','',[],{m:'carmelo',mira:N}],
  2218198629:[2,3,'p','#c9a24c','L8a6a34 Sb08a3a',[],{mira:S,gr:1,mu:1,pb:'#b98a3c'}],2218198630:[2,3,'p','#c9a24c','L8a6a34 Sb08a3a',[],{mira:S,gr:1,mu:1,pb:'#b98a3c'}],
  2218198631:[4,0,'l','#a24f3c','',[],{m:'corrido',mira:S}],2218198632:[4,0,'l','#a24f3c','',[],{m:'corrido',mira:S}],2218198633:[4,0,'l','#a24f3c','',[],{m:'corrido',mira:S}],
  2218198660:mural(3,'#d9dad4',['#d9b23a','#2b2d30','#c4343a','#3f7f5a'],{mira:S,marco:'#4a62a8',cornisa:'#6fb03a',ancha:1}),
  2218198661:mural(3,'#2f6fb5',['#2f6fb5','#1f2a4a','#c4343a','#e0b23a'],{mira:S,marco:'#d8dcdc',cornisa:'#2a5f9a'}),
  2218198662:[4,0,'p','#dcc894','B2f8f84 V2f8f84 S2f8f84',[['Papelería','#c42a2c','#f4f3ee']],{mira:S,pb:'#3a3c40'}],
  2218198664:[4,0,'p','#4a4f58','',[],{m:'perrote',mira:S}],
  2218198588:[4,0,'l','#a6573c','',[['Comidas','#3a2f2a','#e0b850'],['Copias','#2f7f5a','#d8322c']],{m:'cintas',mira:N}],
  2218198589:[3,2,'p','#b9bec2','',[],{m:'college',mira:N}]
 },
 '-2_22':{
  2217846283:[4,0,'p','#b3aea4','L9a958b Bc9c4b8',[['Esquina','#c98a4a','#3a2f2a']],{mira:N,pb:'#c98f52',gr:1}],
  2217846309:[2,3,'p','#e4e3de','S6a6d70',[['Libros','#24408a','#f4f3ee',1.3]],{mira:S,pb:'#2b3a6a',gr:1}]
 }
}
// Bomba del costado norte entre la 16 y la 17: patio abierto con dos cubiertas; el catastro trae ahí una sola losa cerrada.
export const bomba={id:2219193998,celda:'2_21',piso:.31,cubiertas:[[499,5216.5,15,7.5]],caseta:[513.5,5206.5,8,4.2],muro:[[492,5202],[511,5200]]}
// Muro pintado del costado sur entre la Séptima y la 13, a 17,2 m del eje de la calzada: x de oriente a occidente.
export const muro={desde:1141,hasta:944,fondo:17.2}
// Estación de bicicletas compartidas frente al muro: x del centro, largo.
export const bicicletas={x:975,largo:27,fondo:9.4}
