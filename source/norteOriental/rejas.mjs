// Cerramientos del norte oriental: escribe source/predios/cerramientos/norteOriental.json. Después: node source/predios/cerramientos.mjs
import {writeFileSync} from 'node:fs'
import {PA,FH} from '../../dist/norteOrientalDatos.js'
const r=p=>p.map(v=>Math.round(v*100)/100)
const tramos=[
 {nombre:'San Andresito Norte, patio',puntos:[PA(1.4,14.2),PA(1.4,28.4),PA(52.4,28.4)],tipo:'muro-ladrillo',alto:2.5,color:'#b0664a',dentro:PA(25,20)},
 {nombre:'Full House, frente',puntos:[[-3888.6,-10088],[-3903.4,-10134],[-3920.1,-10185.2]],tipo:'reja-zocalo',alto:1.15,color:'#c9cccb',zocalo:'#b5b0a4',altoZocalo:.12,dentro:FH(40,-15)},
 {nombre:'Lote de la Carrera 21 con 197',puntos:[[-3866.3,-10217.9],[-3811.6,-10235.2],[-3825.4,-10278]],tipo:'muro-concreto',alto:2.3,color:'#b7b3aa',grafiti:true,dentro:[-3840,-10250],nota:'el tipo de muro es supuesto: en la aérea sólo se ve la línea'},
 // Jardines de Paz: murete y pilares de ladrillo con reja negra a los dos lados del portón.
 {nombre:'Jardines de Paz, entrada',puntos:[[-4071.8,-10740.6],[-4061.5,-10736.5],[-4054,-10733.6],[-4067.8,-10699]],tipo:'reja-zocalo',alto:2.1,color:'#23282a',zocalo:'#a0584a',altoZocalo:.75,columnas:{cada:7,color:'#a0584a',ancho:.5,material:'brick'},dentro:[-4045,-10760]},
 {nombre:'Mausoleo de la Policía',puntos:[[-3555.6,-11443.6],[-3514.8,-11349.6],[-3457,-11373.1]],tipo:'reja-zocalo',alto:2.1,color:'#5a646a',zocalo:'#eceeec',altoZocalo:.45,columnas:{cada:16,color:'#eceeec',ancho:.5,material:'cement'},dentro:[-3500,-11400]},
 {nombre:'Jardines de Paz, Calle 201',puntos:[[-3595,-10793],[-3456.6,-10838.4],[-3365,-10867.5],[-3260,-10902.5],[-3201,-10925.4]],tipo:'malla-eslabonada',alto:2.2,amplio:2,dentro:[-3400,-10900],nota:'el tipo de malla es supuesto: en la aérea sólo se ve la línea junto a los árboles'},
 {nombre:'Terminal Satélite, andenes',puntos:[[-3705.2,-9689.4],[-3672.3,-9621.2]],tipo:'reja-zocalo',alto:2.3,color:'#8d959a',zocalo:'#a7a59c',altoZocalo:.1,dentro:[-3670,-9670]},
 {nombre:'Casamata, prado',puntos:[[-3198.4,-9981.9],[-3008,-10070.4]],tipo:'malla-eslabonada',alto:2.4,color:'#3d7a57',colorPoste:'#2c5f45',zocalo:'#a8664f',altoZocalo:.45,seto:{alto:2.1,fondo:.9},amplio:2,dentro:[-3080,-10090]},
 {nombre:'Casamata, entrada',puntos:[[-3008,-10070.4],[-2993.1,-10077.4]],tipo:'reja-zocalo',alto:2.2,color:'#eeeeea',zocalo:'#dcdad2',altoZocalo:.25,dentro:[-3010,-10110]},
 {nombre:'Casamata, oriente',puntos:[[-2983.7,-10081.8],[-2945.4,-10099.6]],tipo:'reja-zocalo',alto:2.2,color:'#eeeeea',zocalo:'#dcdad2',altoZocalo:.25,dentro:[-2980,-10130]}
]
const porterias=[
 {nombre:'Patio de San Andresito',x:PA(7,28.4)[0],z:PA(7,28.4)[1],ancho:6,color:'#2f62b0',relleno:'lamina',abierta:true,caseta:false,pilares:false},
 {nombre:'Full House',x:-3896,z:-10111,ancho:8,tipo:'talanquera',caseta:true,color:'#c9cccb'},
 {nombre:'Lote de la 21',x:-3817.6,z:-10253.8,ancho:5,color:'#7b8083',relleno:'lamina',abierta:false,pilares:false},
 {nombre:'Jardines de Paz',x:-4061.5,z:-10736.5,ancho:9,color:'#23282a',hojas:'batientes',relleno:'barrotes',abierta:true,colorPilar:'#a0584a'},
 {nombre:'Mausoleo de la Policía',x:-3474.2,z:-11366.1,ancho:9,color:'#3b4246',relleno:'barrotes',abierta:true,colorPilar:'#eceeec',caseta:'derecha',colorCaseta:'#eceeec'}
]
writeFileSync(new URL('../predios/cerramientos/norteOriental.json',import.meta.url),JSON.stringify({predio:'Norte oriental de la Autopista',fuente:'Fotos de calle (feb-2025 y mar-2026) y trazado sobre la aérea de Esri.',dentro:r(PA(25,20)),
 tramos:tramos.map(t=>({...t,ligero:!t.amplio,puntos:t.puntos.map(r),dentro:r(t.dentro)})),porterias:porterias.map(q=>({...q,x:r([q.x])[0],z:r([q.z])[0]}))},null,1)+'\n')
