// Cerramientos y parqueaderos de los hospitales del norte (dist/hospitalesNorte.js). Idempotente.
//   node source/hospitalesNorte_datos.mjs
//   uv run --with shapely,numpy,scipy python source/parqueaderos/generar.py && node source/predios/cerramientos.mjs
import {readFileSync,writeFileSync} from 'node:fs'
import {planta} from '../dist/clinicasPiezas.js'
import {fileURLToPath} from 'node:url'
const R=fileURLToPath(new URL('.',import.meta.url)),r2=v=>Math.round(v*100)/100
const h=planta([-1497.71,-7231.44],[-1401.51,-7258.79]),P=(...a)=>a.map(([s,d])=>h(s,d).map(r2)),F=s=>11.2+.046*(s+4.2),L=(...s)=>s.map(v=>[v,F(v)])
const oliva='#807d60',puerta=(nombre,s,ancho,o={})=>({nombre,x:h(s,F(s))[0],z:h(s,F(s))[1],ancho,pilares:false,...o})
const cardio={predio:'Fundación Cardioinfantil',fuente:'Fotos de calle de nov-2025, feb-2025 y ene-2025; límite 132577773 de OpenStreetMap (ODbL)',dentro:h(55,-30),tramos:[
 {nombre:'Calle 163A, urgencias',tipo:'reja-zocalo',alto:2.1,color:oliva,altoZocalo:.12,zocalo:'#b9b2a2',puntos:P(...L(1.9,17))},
 {nombre:'Calle 163A, oriente',tipo:'reja-zocalo',alto:2.1,color:oliva,altoZocalo:.12,zocalo:'#b9b2a2',puntos:P(...L(51,161.5))},
 {nombre:'Costado oriental',tipo:'reja-zocalo',alto:2.5,color:'#1d2022',altoZocalo:.2,zocalo:'#a9a59a',puntos:P([161.5,F(161.5)],[162,-119])},
 {nombre:'Calle 164A',tipo:'reja-zocalo',alto:2.8,color:'#1d2022',altoZocalo:.25,zocalo:'#a9a59a',concertina:true,puntos:P([162,-119],[1,-120.5])}
],porterias:[puerta('Urgencias',9.5,9,{tipo:'porton',color:oliva,abierta:true}),
 {...puerta('Entrada de carros',43.5,12,{tipo:'talanquera',color:'#d9b23c',pilares:false}),rumbo:h.giro},
 puerta('Entrada peatonal',69,3,{tipo:'porton',color:oliva}),puerta('Parqueadero oriental',91,6,{tipo:'porton',color:oliva})]}
const su=planta([-7756,-5481.7],[-7677.5,-5488.9]),en=planta([-7362,-464.3],[-7324.3,-484.1]),S=(q,...a)=>a.map(([s,d])=>q(s,d).map(r2)),gris='#a7abaa'
const suba={predio:'Hospital de Suba',fuente:'Fotos de calle de ene-2025 (Carrera 103B); límite 557698998 de OpenStreetMap (ODbL)',dentro:su(45,-15),tramos:[
 {nombre:'Carrera 103B',tipo:'reja-zocalo',alto:2.3,color:gris,altoZocalo:.15,zocalo:'#b9b8b2',puntos:[[-7664.9,-5492.4],[-7666.7,-5514],[-7670.1,-5556],[-7673.6,-5566.4],[-7682.5,-5570]]},
 {nombre:'Costado sur',tipo:'reja-zocalo',alto:2.3,color:gris,altoZocalo:.15,zocalo:'#b9b8b2',puntos:S(su,[21,11.8],[90.4,11.3],[90.5,8.4])}
],porterias:[{nombre:'Urgencias',x:-7668.1,z:-5531,ancho:7,tipo:'porton',color:gris,pilares:false},{nombre:'Entrada peatonal',x:-7667.2,z:-5520.5,ancho:3,tipo:'porton',color:gris,pilares:false}]}
const engativa={predio:'Hospital de Engativá',fuente:'Fotos de calle de ene-2025 (Calle 80A); límite 848622759 de OpenStreetMap (ODbL)',dentro:en(-20,40),tramos:[
 {nombre:'Lindero occidental',tipo:'reja-zocalo',alto:2.6,color:'#5d4334',altoZocalo:.4,zocalo:'#7d4a3b',puntos:S(en,[-45,-6.5],[-49.5,119])}]}
const cerramientos={'fundacion-cardioinfantil':cardio,'hospital-suba':suba,'hospital-engativa':engativa}
for(const n in cerramientos)writeFileSync(R+'predios/cerramientos/'+n+'.json',JSON.stringify(cerramientos[n],null,1)+'\n')
// Parqueaderos (el patio de LaCardio es muy chico para acomodarle cajones: va sólo pavimentado): contornos de OpenStreetMap (ODbL), recortados al suelo libre entre lo construido.
const lotes=[
 ['osm.1547850897','Hospital de Suba',[[-7773.63,-5468.04],[-7779.41,-5467.61],[-7778.63,-5433.6],[-7736.08,-5438.39],[-7731.49,-5438.59],[-7731.95,-5446.17],[-7734.46,-5471.94]]]]
const f=R+'parqueaderos/lotes.json',t=readFileSync(f,'utf8'),ya=new Set(lotes.map(l=>l[0]))
// Se agregan al final del texto para no reescribir los números de los demás lotes.
const viejos=JSON.parse(t),quedan=viejos.filter(l=>!ya.has(l.id))
if(quedan.length!==viejos.length||lotes.length){
 const corte=viejos.findIndex(l=>ya.has(l.id)),base=corte<0?t.trimEnd().replace(/\s*\]$/,''):t.slice(0,t.lastIndexOf('{',t.indexOf('"'+viejos[corte].id+'"'))).trimEnd().replace(/,$/,'')
 const nuevos=lotes.map(([id,c,contorno])=>({id,zona:'Hospitales: '+c,piso:'asfalto',contorno}))
 writeFileSync(f,base+',\n '+nuevos.map(o=>JSON.stringify(o,null,1).replaceAll('\n','\n ')).join(',\n ')+'\n]'+(t.endsWith('\n')?'\n':''))
 JSON.parse(readFileSync(f,'utf8'))
}
console.log(Object.keys(cerramientos).length,'cerramientos,',lotes.length,'parqueaderos')
