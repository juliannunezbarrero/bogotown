// Conjuntos residenciales de la zona C de Ciudad Salitre, uno por uno, leídos en fotos de calle (marzo de 2025; los de
// la Carrera 63 y Átika, octubre de 2023). `lote` es el lindero de OpenStreetMap (ODbL) en metros del juego.
//
// ritmo: columnas de ventanas de un paño largo, que se repite; corto: las de un paño de menos de 4,5 m.
//   G ventanal · V ventana · v ventana chica · D pareja · M ventana con marco saliente · P bahía saliente
//   B balcón · A balcón rematado en arco · F franja de color · N muro liso · R ranura con vidrio
// cerca.supuesto: [lado del lindero, metros desde su final]. Portón sencillo donde la ortofoto muestra piso duro
// contra la calle; nadie lo ha visto en foto. entra: color de los paños hundidos · franja: antepecho de color entre ventanas · fondo: color por columna.
export const conjuntos=[
 {nombre:'Puerto Madero',ids:[2213185036,2213185037,2213189129],pisos:9,muro:0xb9684a,entra:0x92948a,franja:0x6480a6,ritmo:'NVGVN',corto:'V',claro:.6,remate:0x9b5a42,
  cerca:{columna:'#a6573d'}},
 {nombre:'Punta del Este',ids:[2213189130,2213189131,2213189132,2213189133],pisos:10,muro:0xd8d0bf,entra:0xc9c1b0,fondo:{B:0x9c5238,D:0x9c5238},ritmo:'GDBG',corto:'V',balcon:{losa:0x55595b,tipo:'barrote',vuelo:.75},remate:0x8b8b86,claro:.5,
  cerca:{columna:'#9c5238'}},
 {nombre:'San Carlos de Bariloche',ids:[2213189134,2213189135,2213189136],pisos:10,muro:0xc07450,entra:0xaea274,marco:0xe0d3b0,ritmo:'MVVM',corto:'V',remate:0xb99a6c,claro:.55,
  cerca:{columna:'#a8583f'}},
 {nombre:'Riberas del Paraná',ids:[2213635597,2213635598,2213635599,2213635600],pisos:9,muro:0xb5674b,entra:0x9b9260,fondo:{G:0x9b9260},ritmo:'DGD',corto:'V',carpinteria:0xd9d9d4,remate:0xa65c44,claro:.62,
  cerca:{supuesto:[5,-8],columna:'#b0634a'}},
 {nombre:'Louisiana',ids:[2213635589,2213635590,2213635591,2213635592,2213635593,2213635594,2213635595,2213635596,2214082060,2214082061],pisos:9,muro:0xc37d56,ritmo:'vVBVv',corto:'v',balcon:{losa:0x9b9b95,tipo:'curvo',vuelo:1.25},remate:0xb0714e,claro:.3,
  cerca:{columna:'#a8674a',cada:9}},
 {nombre:'Karanday',ids:[2213635586,2213635587,2213635588,2213639689,2213639690,2213639691],pisos:10,muro:0xb96a4a,ritmo:'vVGVv',corto:'v',fondo:{G:0x8f8d80},marcoSuelto:0xe0ad3c,remate:0xa95f43,claro:.5,
  cerca:{columna:'#a8583f'}},
 {nombre:'San Sebastián de los Andes',ids:[2213635585],pisos:9,muro:0xb25f4c,entra:0xb0a57e,ritmo:'vGvVv',corto:'V',fondo:{V:0xb0a57e},reja:1,remate:0xa35644,claro:.35,
  cerca:{columna:'#a65645'}},
 {nombre:'Loira Real',ids:[2214082062,2214082063],pisos:10,muro:0xc68158,ritmo:'VVPR',corto:'v',canal:0x8b8d8c,remate:0xb8754f,claro:.5,
  cerca:{columna:0}},
 {nombre:'Torres del Obelisco',ids:[2214082058,2214082059,2214086156,2214086157,2214086158],pisos:10,muro:0xbd8c6e,ritmo:'VPvG',corto:'V',remate:0x9d7259,claro:.5,
  cerca:{columna:0,seto:1}},
 {nombre:'Santa María de la Esperanza',ids:[2214086161],pisos:10,muro:0xba6847,ritmo:'VPBPV',corto:'V',balcon:{losa:0x9a978c,tipo:'barrote',vuelo:1,cada:2},remate:0xa75d41,claro:.45,
  cerca:{supuesto:[3,-9],columna:0,zocalo:'#b3b1a8',alto:3}},
 {nombre:'Koala',ids:[2214086160],pisos:12,muro:0xc2a67d,ritmo:'vMBGv',corto:'V',fondo:{M:0x54555a,G:0x54555a},marco:0xd7d8d5,balcon:{losa:0x47494c,tipo:'vidrio',vuelo:1.1},remate:0x54555a,claro:.4,
  cerca:{supuesto:[3,-9],columna:0,zocalo:'#b39a78',altoZ:.8,seto:1,alto:2.9}},
 {nombre:'Conjunto Monserrate',ids:[2214086159],pisos:9,muro:0x8f3b36,entra:0x9b5a43,franja:0x7b6c5c,ritmo:'NDNGv',corto:'V',fondo:{D:0x7b6c5c,G:0x9b5a43,v:0x9b5a43},remate:0x7d322e,claro:.45,
  cerca:{columna:'#8a4a38'}},
 {nombre:'Reserva del Salitre',ids:[2214462977,2214462978,2214462979,2214462980,2214467072,2214467073,2214086162,2214086163],pisos:10,muro:0xbd7252,ritmo:'VvGGvV',corto:'v',bajos:0xe3e3df,remate:0xe3e3df,claro:.4,
  cerca:{columna:0,color:'#b9bcbc',zocalo:'#a4664c',altoZ:.35,alto:2.2}},
 {nombre:'Plaza del Sol',ids:[2214086146,2214086147,2214086148,2214086149],pisos:10,muro:0xc07a50,entra:0xd98a42,ritmo:'VBV',corto:'v',balcon:{losa:0xa39f95,tipo:'barrote',vuelo:1.3,color:0xd4d2cb},remate:0xad6b46,claro:.4,
  cerca:{columna:'#b06a47'}},
 {nombre:'Parque de Cádiz',ids:[2214086150,2214086151,2214086152,2214086153,2214086154],pisos:10,muro:0xb77350,ritmo:'NVvVN',corto:'v',remate:0xa96849,claro:.45,
  cerca:{columna:0,zocalo:'#a6644a',altoZ:.35,alto:2.2}},
 {nombre:'Parque Central Salitre',ids:[2214086155],pisos:10,muro:0xb46b4b,ritmo:'GvNG',corto:'v',remate:0xa36044,claro:.35,
  cerca:{supuesto:[2,-6],columna:'#a65f45'}},
 {nombre:'Parque Barcelona',ids:[2213639692,2213639693,2214086144,2214086145],pisos:9,muro:0xb35f46,ritmo:'VVBMV',corto:'V',fondo:{B:0x4c6a5c},marcoArco:0xd3d1c6,balcon:{losa:0xdcbf82,tipo:'barrote',vuelo:1},remate:0xa3553e,claro:.5,
  cerca:{columna:0,zocalo:'#a65a43',altoZ:.35,alto:2.2}},
 {nombre:'Calle 22B # 59-31',ids:[2213639686,2213639687,2213639688],pisos:10,muro:0xc47d5b,ritmo:'DB',corto:'V',fondo:{D:0x767a6b},balcon:{losa:0x3a3c3c,tipo:'curvo',vuelo:.8,color:0x1f2122},remate:0x767a6b,claro:.5,
  cerca:{columna:'#ae6a4d'}},
 {nombre:'Plazuela de Toscana',ids:[2213193238,2213639684,2213639685],pisos:9,muro:0xb1624a,entra:0x47506b,franja:0x6b7f9b,ritmo:'NGBG',corto:'V',balcon:{losa:0x8094ab,tipo:'barrote',vuelo:.8},remate:0x6b7f9b,claro:.6,
  cerca:{columna:'#a4553f'}},
 {nombre:'Almenares',ids:[2213189126,2213193235,2213193236,2213193237],pisos:10,muro:0xb6694a,ritmo:'VVGNV',corto:'V',balcon:{losa:0x9fa19e,tipo:'vidrio',vuelo:1.2},pocos:'G',bajosPlaca:0xaaa99f,remate:0xa55d42,claro:.45,
  cerca:{prado:1}},
 {nombre:'Coral',ids:[2213189124,2213189125],pisos:9,muro:0xc0754c,ritmo:'GvAvG',corto:'v',balcon:{losa:0xb36b46,tipo:'muro',vuelo:1},arco:0x6d3a30,remate:0xab6644,claro:.3,
  cerca:{columna:'#a96343'}},
 {nombre:'Loira',ids:[2212726272,2212726273,2212726274,2212726275],pisos:10,muro:0xbc6c49,entra:0xa3a197,ritmo:'vVGVv',corto:'v',remate:0xa86040,claro:.45,
  cerca:{columna:0,zocalo:'#a6603f',seto:0}},
 {nombre:'Átika',ids:[2212726277,2212726278,2212726279,2212726280],pisos:11,muro:0xc06c47,entra:0xd9cba6,ritmo:'BVGVN',corto:'V',fondo:{V:0xd9cba6},balcon:{losa:0xb5633f,tipo:'muro',vuelo:.8},remate:0xd9cba6,claro:.3,
  cerca:{columna:0,zocalo:'#a65f45',altoZ:.7,seto:1,alto:2.6}},
 {nombre:'Serranilla',ids:[2212726276,2213189120],pisos:9,muro:0xb76549,ritmo:'GvAVR',corto:'v',balcon:{losa:0xa95c43,tipo:'barrote',vuelo:.7},arco:0x8a4633,remate:0xa65a40,claro:.35,
  cerca:{supuesto:[3,-10],columna:0,zocalo:'#ad6348',altoZ:.9,alto:2.7}},
 {nombre:'Serrana',ids:[2213189121,2213189122,2213189123],pisos:10,muro:0xa9593c,ritmo:'GvPvR',corto:'v',remate:0x984f35,claro:.4,
  cerca:{supuesto:[0,-9],columna:0,zocalo:'#a0553b',altoZ:.9,alto:2.8}},
 {nombre:'Salitre Alto',ids:[2213193228,2213193229,2213193230,2213193231,2213193232,2212730368,2212730369,2212730370],pisos:17,muro:0xbe6644,ritmo:'vMBRBMv',corto:'v',marco:0xe0ddd6,doble:1,canal:0x7d7e7a,balcon:{losa:0xb05c3d,tipo:'muro',vuelo:.8,cada:2},remate:0xa8583b,claro:.45,
  cerca:{columna:0,zocalo:'#a65a40',alto:2.1}},
 {nombre:'Torres de Salitre Alto',ids:[2212730371,2212730372,2212730373,2212730374,2212730375,2212730376],pisos:16,muro:0xbc6341,ritmo:'vMBRVMv',corto:'V',marco:0xe0ddd6,doble:1,canal:0x71747c,balcon:{losa:0xae5a3b,tipo:'muro',vuelo:.8,cada:2},remate:0xa65638,claro:.35,
  cerca:{columna:0,zocalo:'#a55a40',alto:2.1}},
 {nombre:'Parque Central Ciudad Salitre',ids:[2213193225,2213193226,2213193227],pisos:18,muro:0xe2e2dd,entra:0xd2d2cc,ritmo:'VVBV',corto:'v',fondo:{B:0x79736a},balcon:{losa:0x7f796f,tipo:'barrote',vuelo:.9,color:0x5e5a52},pergola:1,remate:0xd8d8d2,claro:.4,
  cerca:{columna:0,color:'#8d8268',zocalo:'#c9c8c1',altoZ:.5,alto:2.4}},
 {nombre:'Arboleda del Salitre',ids:[2213639680,2213639681,2213639682],pisos:22,muro:0xb9694a,ritmo:'DGBGD',corto:'V',fondo:{B:0x9a978a},carpinteria:0xd3d2cb,balcon:{losa:0x9a978a,tipo:'barrote',vuelo:.7},remate:0x9a978a,claro:.6,
  cerca:{prado:1}},
 {nombre:'Hotel DoubleTree',hotel:1,ids:[2213639683],pisos:18,muro:0xbd704f,remate:0x9a978a,cerca:{prado:1}},
 {nombre:'Quintas de Salitre Alto',casas:1,ids:[2213193216,2213193217,2213193218,2213193219,2213193220,2213193221,2213193222,2213193223,2213193224,2213197312],pisos:3,muro:0xbb6343,marco:0xdedbd3,cerca:{columna:0,zocalo:'#b5623f',altoZ:.7,alto:2.2}},
 {nombre:'Casas de Salitre Alto',casas:1,ids:[2213193233,2213193234,2213197313,2213197314,2213197315,2213197316],pisos:3,muro:0xbb6343,marco:0xdedbd3,cerca:{supuesto:[3,-6],columna:0,zocalo:'#b5623f',altoZ:.7,alto:2.2}}
]
// El sol del juego enciende el ladrillo: ninguno pasa de la saturación con que El Refugio se ve igual a su foto.
// Conjunto Monserrate queda aparte, porque sus machones son de pañete vinotinto.
function apagar(c,tope=.52){
 const q=[c>>16&255,c>>8&255,c&255],a=Math.max(...q),s=(a-Math.min(...q))/a
 return s<=tope?c:q.reduce((t,v)=>t*256+Math.round(a-(a-v)*tope/s),0)
}
for(const c of conjuntos)if(c.nombre!=='Conjunto Monserrate'){c.muro=apagar(c.muro);if(c.balcon?.tipo==='muro')c.balcon.losa=apagar(c.balcon.losa)}
// Salones y porterías que Catastro trae con los pisos de la torre: van con su altura real, o los dibuja la portería.
export const bajos=new Map([[2213639690,3.3],[2214086152,2.8],[2213635590,3.3],[2213189132,3.6],[2213189123,3.3],[2212726275,0],[2214086149,3.9],[2214086147,3.9],[2213635599,3.4],[2214086156,4.6],[2213193230,3.9],[2212726273,4.8],[2213193222,0]])
export const deId=new Map(conjuntos.flatMap(c=>c.ids.map(id=>[id,c])))
export const clinica=[2212722177,2212722178,2212722179,2212722180,2212722181],refugio=[2213189127,2213189128]
// Todo lo que dibuja salitreC.js y salitre.js deja de reclamar.
export const propios=new Set([...clinica,...refugio,...deId.keys()])
