// Cerramiento del Parque de los Novios (Parque Metropolitano El Lago). Idempotente.
//   node source/parques/novios.mjs && node source/predios/cerramientos.mjs
// Escribe source/predios/cerramientos/novios.json a partir del lindero de OpenStreetMap (vías
// 573298264 y 573298270, ODbL). Los tipos de reja salen de fotos de calle (oct-2024 a nov-2025).
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
const verde='#2f6244',poste='#1f3a2c',ladrillo='#96503c'
const r2=v=>Math.round(v*100)/100
// Sobre la 63: paños de malla verde de unos 8 m entre machones de ladrillo de 3 m, con zócalo de ladrillo.
function alternar(puntos,malla=8.4,muro=3){
 const largo=puntos.slice(1).reduce((s,q,i)=>s+Math.hypot(q[0]-puntos[i][0],q[1]-puntos[i][1]),0)
 const n=Math.round((largo-muro)/(malla+muro)),m=(largo-muro*(n+1))/n,cortes=[0]
 for(let i=0;i<=n;i++){cortes.push(cortes.at(-1)+muro);if(i<n)cortes.push(cortes.at(-1)+m)}
 cortes[cortes.length-1]=largo
 const tramo=(a,b)=>{
  const r=[];let s=0
  for(let i=1;i<puntos.length;i++){
   const [x,z]=puntos[i-1],[X,Z]=puntos[i],l=Math.hypot(X-x,Z-z),q=t=>[r2(x+(X-x)*t),r2(z+(Z-z)*t)]
   const u=Math.max(0,(a-s)/l),v=Math.min(1,(b-s)/l)
   if(v>u){if(!r.length)r.push(q(u));r.push(q(v))}
   s+=l
  }
  return r
 }
 return cortes.slice(1).map((b,i)=>i%2
  ?{tipo:'malla-eslabonada',puntos:tramo(cortes[i],b),alto:2.3,color:verde,colorPoste:verde,zocalo:ladrillo,altoZocalo:.42}
  :{tipo:'muro-ladrillo',puntos:tramo(cortes[i],b),alto:2.3,grafiti:i%4===0})
}
const malla=(nombre,puntos,extra={})=>({tipo:'malla-eslabonada',nombre,puntos,alto:2.5,color:verde,colorPoste:poste,zocalo:'#a7a59c',altoZocalo:.28,...extra})
const datos={
 predio:'Parque de los Novios (Parque Metropolitano El Lago)',
 fuente:'Trazado: OpenStreetMap, vías 573298264 y 573298270 (ODbL), cotejado con la aérea de Esri. Calle 63: malla verde con zócalo y machones de ladrillo (fotos de calle, nov-2025 y jul-2012). Carrera 36A: malla verde con parales oscuros sobre bordillo de concreto (feb-2025). Supuestos: los costados del Complejo Acuático y del ferrocarril, sin foto de calle.',
 dentro:[-1700,3650],
 tramos:[
  malla('Junto a la portería',[[-1718.4,3871.2],[-1721,3873.8]],{alto:2.1,colorPoste:verde,zocalo:ladrillo}),
  {tipo:'muro-concreto',nombre:'Tapia blanca de la entrada; la teja la pone dist/parqueNovios.js',puntos:[[-1721,3873.8],[-1731,3875.4]],alto:1.9,color:'#e4dfd3'},
  ...alternar([[-1731,3875.4],[-1749.59,3876.6],[-1767.7,3873.2],[-1785.4,3865.8],[-1798.35,3857.65],[-1809.9,3850.7]]),
  malla('Costado del Complejo Acuático',[[-1809.9,3850.7],[-1819.87,3829.9],[-1828.84,3801.1],[-1832.47,3776.3],[-1837.79,3719.2],[-1838.37,3671.3],[-1847.74,3564.8],[-1833.18,3551.01],[-1815.36,3534.58],[-1819.32,3522.99],[-1850.4,3490]],{alto:2.3}),
  malla('Costado del ferrocarril',[[-1850.4,3490],[-1601.2,3182.5],[-1584.6,3186.5]],{alto:2.3}),
  // El lote de la 36A con 63F queda por fuera del parque, tras la misma línea de fachada.
  malla('Carrera 36A, lote técnico',[[-1584.6,3186.5],[-1582.46,3208.7],[-1576.16,3262.56],[-1574.85,3273.83]],{zocalo:ladrillo,colorPoste:verde}),
  malla('Lindero interior del lote técnico',[[-1582.46,3208.7],[-1604.12,3209.01],[-1605.6,3240],[-1605.4,3279.6],[-1575.3,3279.4]],{alto:2.3,dentro:[-1640,3245]}),
  malla('Carrera 36A',[[-1574.85,3273.83],[-1550.83,3550.79],[-1541.7,3798.9],[-1570.6,3830.3],[-1609.94,3840.4]]),
  malla('Calle 63, parqueadero',[[-1609.94,3840.4],[-1607.5,3852.1],[-1697.2,3872.8],[-1702.9,3871.3]],{alto:2.3,colorPoste:verde,zocalo:ladrillo,altoZocalo:.42}),
  malla('Entre el parqueadero y el parque',[[-1609.94,3840.4],[-1692.5,3860.7]],{alto:1.6,colorPoste:verde,zocalo:ladrillo,altoZocalo:.2})
 ],
 porterias:[
  {nombre:'Vehicular de la Calle 63',x:-1699.9,z:3872.1,ancho:4.6,hojas:'batientes',color:verde,colorPilar:'#e4dfd3'},
  {nombre:'Peatonal al Complejo Acuático',x:-1833.18,z:3551.01,ancho:3,hojas:'batientes',color:verde},
  {nombre:'Lote técnico de la 36A',x:-1576.16,z:3262.56,ancho:4.5,hojas:'batientes',color:verde,abierta:false}
 ]
}
const ruta=new URL('../predios/cerramientos/novios.json',import.meta.url),texto=JSON.stringify(datos,null,1).replace(/\[\s+(-?[\d.]+),\s+(-?[\d.]+)\s+\]/g,'[$1,$2]')+'\n'
const igual=existsSync(ruta)&&readFileSync(ruta,'utf8')===texto
if(!igual)writeFileSync(ruta,texto)
console.log(datos.tramos.length+' tramos · '+(igual?'sin cambios':'escrito'))
