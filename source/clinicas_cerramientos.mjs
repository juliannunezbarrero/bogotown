// Cerramientos y parqueaderos de las clínicas (dist/clinicasPrivadas.js). Idempotente.
//   node source/clinicas_cerramientos.mjs
//   uv run --with shapely,numpy,scipy python source/parqueaderos/generar.py && node source/predios/cerramientos.mjs
import {readFileSync,writeFileSync} from 'node:fs'
import {planta} from '../dist/clinicasPiezas.js'
import {fileURLToPath} from 'node:url'
const R=fileURLToPath(new URL('.',import.meta.url))
const san=planta([356.2,8878.6],[496.9,8892.6]),P=(...a)=>a.map(([s,d])=>san(s,d).map(v=>Math.round(v*100)/100))
const jose={predio:'Hospital de San José',fuente:'Fotos de calle de abr-2025 (Carreras 18 y 19) y límite 962128768 de OpenStreetMap (ODbL)',dentro:san(70,60),tramos:[
 {nombre:'Reja de la Plaza España, occidente',tipo:'reja-zocalo',alto:2.3,color:'#16191a',zocalo:'#d9d4c6',altoZocalo:.35,seto:{alto:1.5,fondo:.7},puntos:P([-1.1,-4],[61.6,-4.9])},
 {nombre:'Reja de la Plaza España, oriente',tipo:'reja-zocalo',alto:2.3,color:'#16191a',zocalo:'#d9d4c6',altoZocalo:.35,seto:{alto:1.5,fondo:.7},puntos:P([79.6,-4.9],[145,-5],[145.4,53.6])},
 {nombre:'Carrera 18',tipo:'muro-ladrillo',alto:2.2,color:'#6a4238',columnas:{cada:9,color:'#d9b878',ancho:.7,material:'cement'},puntos:P([145.4,53.6],[146.2,74],[146.2,124.4])},
 {nombre:'Carrera 19, norte',tipo:'muro-ladrillo',alto:2.9,color:'#7a4c40',grafiti:true,puntos:P([-1.1,-4],[-1.1,53.2])},
 {nombre:'Carrera 19, sur',tipo:'muro-ladrillo',alto:2.8,color:'#6a4238',grafiti:true,puntos:P([-3,66.9],[-3,121.3])},
 {nombre:'Carrera 19, patio',tipo:'muro-ladrillo',alto:2.8,color:'#6a4238',grafiti:true,concertina:true,puntos:P([-6.2,148.8],[-6.4,155.9])}
]}
const mederi={predio:'Méderi',fuente:'Rejas 1495252168 y 1057969988 y muro 1495250798 de OpenStreetMap (ODbL); aspecto visto en fotos de calle de feb-2026 y abr-2025',dentro:[-226,6822],tramos:[
 {nombre:'Calle 24',tipo:'reja-zocalo',alto:2.6,color:'#17191b',zocalo:'#8a5f50',altoZocalo:.6,puntos:[[-221.3,6741],[-233.5,6738.8],[-242.7,6737.2],[-259.4,6734.4],[-270.7,6732.5],[-279.2,6734.8],[-301.1,6745.2],[-303.5,6748.4]]},
 {nombre:'Calle 23 Bis, occidente',tipo:'muro-ladrillo',alto:2.6,color:'#94685a',puntos:[[-313,6870.1],[-298.9,6874.4]]},
 {nombre:'Calle 23 Bis, oriente',tipo:'muro-ladrillo',alto:2.6,color:'#94685a',puntos:[[-269.6,6884.4],[-257.8,6888.4],[-229.5,6898.2]]}
],porterias:[{nombre:'Urgencias',x:-240.4,z:6737.6,ancho:9,tipo:'talanquera',color:'#d9a520',pilares:false},{nombre:'Entrada peatonal',x:-228.5,z:6739.7,ancho:3.4,tipo:'porton',color:'#17191b'}]}
// San José Infantil: rejas y muros vistos en la Carrera 54, la Carrera 52 y la Calle 68; la Calle 66A es supuesta.
const inf=planta([-2043.6,2544.9],[-2024.4,2439]),I=(...a)=>a.map(([s,d])=>inf(s,d).map(v=>Math.round(v*100)/100))
const estuco={tipo:'muro-concreto',alto:2.7,color:'#d6d1c1',columnas:{cada:4.6,color:'#d6d1c1',ancho:.45,material:'cement'},concertina:true,ligero:true},malla={tipo:'malla-eslabonada',alto:2.5,color:'#4d6a5b',colorPoste:'#3f5a4c',zocalo:'#a8a49a',altoZocalo:.7,concertina:true,ligero:true}
const en=(s,d)=>{const [x,z]=I([s,d])[0];return {x,z}}
const infantil={predio:'Hospital Infantil Universitario de San José',fuente:'Fotos de calle de mar-2025 y ene-2026 (carreras 54 y 52 y Calle 68) y puertas de OpenStreetMap (ODbL)',dentro:inf(40,60),tramos:[
 {nombre:'Carrera 54, patio de servicio',...estuco,puntos:I([-17.7,.4],[-25.1,.4])},
 {nombre:'Carrera 54 y Calle 66A',...estuco,puntos:I([-33.3,.4],[-95,.4],[-95,35.2])},
 {nombre:'Calle 66A, centro',...estuco,puntos:I([-95,48],[-95,67.2])},
 {nombre:'Calle 66A y Carrera 52, obra y aulas',...estuco,puntos:I([-95,106.8],[-95,129.4],[56,129.2])},
 {nombre:'Carrera 52, jardín',...malla,puntos:I([56,129.2],[124.7,129.2])},
 {nombre:'Esquina y Calle 68',...malla,puntos:I([133.4,128.9],[141.2,127.6],[143.2,127.2],[144.2,125.6],[154,97.4],[186,4.2])},
 {nombre:'Pabellón azul, Carrera 54',tipo:'reja-zocalo',ligero:true,alto:2.3,color:'#2f5f9c',zocalo:'#e6e4dc',altoZocalo:.55,columnas:{cada:7.5,color:'#e6e4dc',ancho:.6,material:'cement'},puntos:I([119,.2],[171,.4])}
],porterias:[
 {nombre:'Calle 66A, salida',...en(-95,52.4),ancho:5,tipo:'porton',color:'#33383a',pilares:false},
 {nombre:'Aulas, Carrera 52',...en(20,129.2),ancho:4.4,tipo:'porton',relleno:'lamina',color:'#77797b',abierta:false},
 {nombre:'Esquina de la Calle 68',...en(136.6,128.4),ancho:4.8,tipo:'porton',color:'#33383a',relleno:'malla'},
 {nombre:'Pabellón azul',...en(146,.3),ancho:4.6,tipo:'porton',color:'#2f5f9c'}
]}
// Méderi Barrios Unidos: rejas 1495231108 y 1495230403, muro 1495238970 y puertas de OpenStreetMap; aspecto de fotos de calle.
const barrios={predio:'Méderi Barrios Unidos',fuente:'Rejas 1495231108, 1495230403 y 1495231107 y muro 1495238970 de OpenStreetMap (ODbL); aspecto visto en fotos de calle de mar-2025 y feb-2025',dentro:[-2010,2720],tramos:[
 {nombre:'Calle 66A, jardín curvo',tipo:'reja-zocalo',ligero:true,alto:2.2,color:'#17191b',zocalo:'#a56a52',altoZocalo:.45,puntos:[[-1980.1,2676.6],[-1998.6,2668.2],[-2017.5,2664.8],[-2037.5,2668.8],[-2055.3,2680.2],[-2067.8,2702.5]]},
 {nombre:'Carrera 52',tipo:'reja-zocalo',ligero:true,alto:2.2,color:'#17191b',zocalo:'#a56a52',altoZocalo:.45,puntos:[[-1964.6,2695.8],[-1953.6,2712],[-1943.8,2718.4],[-1953.8,2767.4]]},
 {nombre:'Lindero sur',tipo:'muro-ladrillo',ligero:true,alto:2.6,color:'#94685a',puntos:[[-2024,2755.2],[-2070.5,2746.8]]}
]}
for(const [n,d] of [['hospital-san-jose',jose],['barrios-unidos',barrios],['mederi',mederi],['san-jose-infantil',infantil]])writeFileSync(R+'predios/cerramientos/'+n+'.json',JSON.stringify(d,null,1)+'\n')
// Parqueaderos: contornos de OpenStreetMap (ODbL) que arma source/parqueaderos/generar.py.
const lotes=[
 ['osm.225050249','Shaio',[[-3210.95,-998.89],[-3178.51,-1027.39],[-3159.16,-1005.51],[-3164.27,-1001.03],[-3191.61,-977.01]]],
 ['osm.408468026','Marly',[[749.29,4522.57],[764.62,4570.66],[806.1,4564.14],[821.15,4561.67],[826.77,4560.66],[814.44,4502.11],[804.74,4503.95],[808.88,4524.68],[793.56,4527.74],[790.85,4514.35],[760.45,4520.36]]],
 ['osm.817447080','Méderi',[[-338.08,6844.63],[-339.59,6836.12],[-326.67,6782.4],[-319.55,6768.1],[-311.17,6758.87],[-302.43,6759.75],[-297.03,6760.49],[-300.53,6774.51],[-307,6773.11],[-307.3,6774.18],[-310.28,6785.23],[-310.63,6786.78],[-304.06,6788.14],[-317.38,6851.32]]],
 ['osm.704051555','Méderi',[[-153.69,6759.17],[-126.57,6770.22],[-109.49,6781.12],[-117.95,6796.7],[-144.3,6840.61],[-174.72,6887.8],[-183.29,6899.44],[-197.56,6911.04],[-206.26,6907.95],[-203.56,6899.51],[-193.41,6860.38],[-180.04,6862.35],[-170.71,6815.41],[-169.34,6808.52],[-167.33,6808.13],[-163.68,6806.44],[-160.19,6802.78],[-157.5,6796.59],[-157.28,6790.25],[-158.72,6785],[-160.87,6781.27]]],
 ['osm.962129690','San José',[[422.09,8973.46],[454.45,8976.44],[453.55,8985.66],[461.97,8986.43],[464.36,8962.05],[476.41,8963.16],[471.7,9011.28],[470.61,9022.76],[462.45,9022.01],[461.07,9036.15],[484.31,9038.29],[482.35,9058.28],[465.23,9056.71],[464.87,9060.36],[427.85,9056.96],[430.21,9032.94],[416.25,9031.62],[416.78,9026.2]]],
 ['osm.962131169','San José',[[373.44,9045.41],[387.03,9046.65],[386.61,9050.88],[411.48,9053.16],[413.43,9031.36],[403.91,9030.48],[404.71,9023.36],[378.6,9021.2],[380.28,9008.91],[341.61,9005.09],[339.98,9025.02],[375.12,9028.26]]]
]
const f=R+'parqueaderos/lotes.json',t=readFileSync(f,'utf8'),L=JSON.parse(t),ya=new Set(lotes.map(l=>l[0]))
const nuevos=[...L.filter(l=>!ya.has(l.id)),...lotes.map(([id,c,contorno])=>({id,zona:'Clínicas: '+c,piso:'asfalto',contorno}))]
writeFileSync(f,JSON.stringify(nuevos,null,1)+(t.endsWith('\n')?'\n':''))
console.log('4 cerramientos,',lotes.length,'parqueaderos')
