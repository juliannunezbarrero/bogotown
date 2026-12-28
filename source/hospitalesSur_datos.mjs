// Cerramientos y parqueaderos de los hospitales del sur (dist/hospitalesSur.js). Idempotente.
//   node source/hospitalesSur_datos.mjs
//   uv run --with shapely,numpy,scipy python source/parqueaderos/generar.py && node source/predios/cerramientos.mjs
import {readFileSync,writeFileSync} from 'node:fs'
import {planta} from '../dist/clinicasPiezas.js'
import {fileURLToPath} from 'node:url'
const R=fileURLToPath(new URL('.',import.meta.url)),r2=v=>Math.round(v*100)/100,S=(q,...a)=>a.map(([s,d])=>q(s,d).map(r2))
const reja=(nombre,puntos,alto,color,altoZocalo,zocalo,o={})=>({nombre,tipo:'reja-zocalo',alto,color,altoZocalo,zocalo,puntos,...o})
const puerta=(q,nombre,s,d,ancho,o={})=>({nombre,x:r2(q(s,d)[0]),z:r2(q(s,d)[1]),ancho,tipo:'porton',pilares:false,...o})
const ke=planta([-6894.2,11086.7],[-6852.1,11053.3]),tu=planta([-2113.5,14285.9],[-2128.7,14260.1])
const osm=id=>'límite '+id+' de OpenStreetMap (ODbL)'
const kennedy={predio:'Hospital Occidente de Kennedy',fuente:'Fotos de calle de abr-2025 y jul-2026; '+osm(627294936),dentro:ke(20,20),tramos:[
 reja('Patio occidental',S(ke,[-17,-6.4],[-17,-18.2],[-62.5,-19],[-67.3,4],[-66.6,7.4],[-56,18.2],[-38,34.3],[-21.6,48.6]),2.3,'#a9adad',.35,'#b9b8b2')
],porterias:[puerta(ke,'Patio de ambulancias',-26,-18.5,6,{color:'#a9adad'})]}
const ladrillo='#a9603f',blanco='#e4e5e1'
const tunal={predio:'Hospital El Tunal',fuente:'Fotos de calle de nov-2023 y feb-2020; '+osm(230361682),dentro:tu(30,20),tramos:[
 reja('Diagonal 48 Sur y Carrera 20',S(tu,[-26.3,-1.4],[-11,-27.6],[1.5,-38.8],[15.6,-46.2],[63.5,-57.5],[67.5,-52],[69.8,-48.5],[73.4,-32.5],[78,-10.2],[80.2,0],[83.6,16],[86.6,31]),3,blanco,1.55,ladrillo,{concertina:true}),
 {nombre:'Obra de la torre nueva',tipo:'polisombra',alto:2.6,color:'#26282a',puntos:S(tu,[86.6,31],[92.2,64.8],[104.3,118.4])},
 reja('Costado del parque',S(tu,[104.3,118.4],[60.6,127.4],[46,130.6]),3,blanco,1.55,ladrillo,{concertina:true}),
 reja('Costado suroriental',S(tu,[11.6,121],[-26.3,-1.4]),3,blanco,1.55,ladrillo,{concertina:true})
],porterias:[puerta(tu,'Urgencias',75.9,-15.6,9,{color:blanco,abierta:true}),puerta(tu,'Consulta externa',74.6,-25.4,3,{color:blanco,abierta:true}),puerta(tu,'Obra',90,52,7,{color:'#3a3d40'})]}
const nb=planta([-13129.69,11933.65],[-13054.97,11843.32]),bo=planta([-9545.2,13700.9],[-9574.7,13669.6])
const muro=(nombre,puntos)=>({nombre,tipo:'muro-concreto',alto:2.9,color:'#a3a29c',puntos})
const bosa={predio:'Hospital de Bosa',fuente:'Fotos de calle de abr-2025; '+osm(708293046),dentro:nb(60,80),tramos:[
 muro('Carrera 103, occidente',S(nb,[4.6,9.4],[.6,9.4],[.6,156.8],[106.6,156.8],[106.6,148.4])),muro('Carrera 103, junto a la portería',S(nb,[26.4,9.4],[30.8,9.4],[30.8,17.6]))
],porterias:[{...puerta(nb,'Entrada de carros',9.4,9.6,8,{tipo:'talanquera',color:'#c9402c'}),rumbo:nb.giro},puerta(nb,'Portón de servicio',21.3,9.6,8,{color:'#23272a'})]}
const antiguo={predio:'Antiguo Hospital de Bosa',fuente:'Fotos de calle de feb-2025',dentro:bo(24,16),tramos:[
 reja('Calle 65D Sur',S(bo,[35.2,4.2],[39.4,1]),2.4,'#e9eae7',.5,'#dddcd6')],porterias:[]}
const bl=planta([2393,12130],[2416,12045]),vi=planta([2146.8,14407.5],[2163.5,14346.7])
const barrote='#e6e7e4',azul='#2c50a0',verde='#3f6b50'
const blas={predio:'Hospital de San Blas',fuente:'Fotos de calle de may-2025 y jul-2024; '+osm(313193639),dentro:bl(20,20),tramos:[
 reja('Transversal 5 Este',S(bl,[6.6,-46.2],[23,-39.2],[126.5,5]),2.7,barrote,.5,azul),
 reja('Parqueadero',S(bl,[-6.4,-51.4],[-42.6,-62.8],[-45.2,-52],[-46.9,-40],[-47.6,-32],[-48.2,-5],[-58.4,58],[-63.4,100.6]),2.7,barrote,.6,azul),
 reja('Carrera 4 Este',S(bl,[-63.4,100.6],[104,52.4],[123.8,46.2]),2.7,barrote,.6,verde)
],porterias:[puerta(bl,'Entrada',.2,-49,9.6,{color:barrote,abierta:true}),puerta(bl,'Salida',21.6,-39.8,12.4,{color:barrote,abierta:true})]}
const victoria={predio:'Hospital La Victoria',fuente:'Fotos de calle de may-2025; '+osm(324799387),dentro:vi(30,25),tramos:[
 {nombre:'Diagonal 39 Sur',tipo:'muro-ladrillo',alto:2.7,puntos:S(vi,[2.6,41.2],[2.6,46.2],[31,71.2],[60,98.2])},
 reja('Lindero norte',S(vi,[139,45],[131.4,33],[122,17],[111,1]),2.7,'#b9bdbf',.4,'#e6e6e1')
],porterias:[puerta(vi,'Patio de servicio',6.9,50.2,11,{color:'#e2e4e2'}),puerta(vi,'Entrada peatonal',34,74.9,3.4,{color:'#d5d8d8'}),puerta(vi,'Entrada de carros',134.5,48.2,8,{color:'#e2e4e2',abierta:true})]}
const cerramientos={'hospital-san-blas':blas,'hospital-la-victoria':victoria,'hospital-kennedy':kennedy,'hospital-el-tunal':tunal,'hospital-bosa':bosa,'hospital-bosa-antiguo':antiguo}
for(const n in cerramientos)writeFileSync(R+'predios/cerramientos/'+n+'.json',JSON.stringify(cerramientos[n],null,1)+'\n')
// Parqueaderos: contornos vistos en la aérea, recortados luego al suelo libre.
// Probados en Bosa, San Blas y La Victoria: entre sus vías internas quedan de 170 a 270 m2 y no caben cajones. En San Blas y
// La Victoria el estacionamiento se ve por las vías internas con sus ambulancias.
const lotes=[]
const f=R+'parqueaderos/lotes.json',t=readFileSync(f,'utf8'),viejos=JSON.parse(t),corte=viejos.findIndex(l=>String(l.id).startsWith('17b3.'))
// Van al final del texto, para no reescribir los números de los demás lotes.
const base=corte<0?t.trimEnd().replace(/\s*\]$/,''):t.slice(0,t.lastIndexOf('{',t.indexOf('"'+viejos[corte].id+'"'))).trimEnd().replace(/,$/,'')
if(lotes.length)writeFileSync(f,base+',\n '+lotes.map(([id,c,contorno])=>JSON.stringify({id,zona:'Hospitales: '+c,piso:'asfalto',contorno},null,1).replaceAll('\n','\n ')).join(',\n ')+'\n]'+(t.endsWith('\n')?'\n':''))
JSON.parse(readFileSync(f,'utf8'));console.log(Object.keys(cerramientos).length,'cerramientos,',lotes.length,'parqueaderos')
