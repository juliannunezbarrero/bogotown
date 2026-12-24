// Codabas, Terminal Satélite del Norte y Club Militar Casamata: huellas, patios y vehículos en metros del juego. Se edita a mano.
// Catastro de Bogotá (CC BY 4.0) y OpenStreetMap (ODbL), corregidos con la aérea.
import {lote} from './almacenesMarcas.js'
const eje=(o,q)=>{const l=Math.hypot(q[0]-o[0],q[1]-o[1]),u=[(q[0]-o[0])/l,(q[1]-o[1])/l];return (a,b=0)=>[o[0]+u[0]*a-u[1]*b,o[1]+u[1]*a+u[0]*b]}
const cuadro=(P,a,b,c,d)=>[P(a,c),P(b,c),P(b,d),P(a,d)]
export const predios={
 // Codabas: los tres módulos que no tenían modelo de fotos y la bodega larga del suroccidente.
 2216248880:[[-1591.9,-9176.3],[-1526.3,-9222.9],[-1501.6,-9198.8],[-1568.7,-9154.9]],
 2216248881:[[-1551.4,-9143],[-1484.2,-9184.9],[-1458.2,-9159],[-1524.6,-9122]],
 2216248882:[[-1509.1,-9113],[-1442.7,-9150],[-1417.2,-9125],[-1485.4,-9091.5]],
 2216248883:[[-1599.9,-9132.5],[-1589,-9141.7],[-1543,-9100.8],[-1526.6,-9089.6],[-1508,-9074],[-1520.3,-9065.4]],
 // Terminal Satélite: el bloque bajo la carpa y los cobertizos del sur; los andenes de abordaje van sueltos.
 2212967936:null,2212967938:null,2212967937:null,2212967939:null,2212967941:null,
 2999250010:[[-3707.5,-9705.5],[-3709.3,-9711.2],[-3686,-9718.6],[-3684.2,-9712.9]],
 2212967940:[[-3612.4,-9645.5],[-3621,-9642.3],[-3629.1,-9664.5],[-3620.5,-9667.7]],
 // Casamata: los dos apoyos de la portería sobre la vía de entrada.
 2213852683:[[-3006.3,-10103.8],[-3011.6,-10114.3],[-3007.9,-10116.2],[-3002.6,-10105.7]],
 2213852684:[[-2993.6,-10110.2],[-2998.8,-10120.4],[-2992,-10123.8],[-2986.8,-10113.6]]
}
export const pisosDe={2216248880:2,2216248881:2,2216248882:2,2216248883:1,2999250010:1,2212967940:1,2213852683:2,2213852684:2}
// Módulos de Codabas: [predio, lados largos con puertas, celeste el alero].
export const modulos=[2216248880,2216248881,2216248882]
// Carpa de la Terminal: mástil, alto y puntas [x, z, alto].
export const carpa={o:[-3693.6,-9704.5],h:11,puntas:[[-3714.5,-9698.5,3.2],[-3710,-9713.5,3.4],[-3691,-9722,3.2],[-3673.6,-9716,3.4],[-3671.5,-9700,3.2],[-3689,-9689.8,3.4]]}
// Cubiertas de lámina: [a, b, ancho hacia la derecha, alto, color]
export const cubiertas=[[[-3703.8,-9688.6],[-3671,-9620.6],-9.6,4.6,'#8d9395'],[[-3667.9,-9622.6],[-3622.2,-9639.4],3.4,4.4,'#2b56b0'],[[-3636.6,-9662.9],[-3594.4,-9678.4],2.2,4.2,'#2b56b0']]
export const plazasDuras=[
 // Plazoleta de la Terminal y patio de buses.
 [[[-3725.8,-9712],[-3711.6,-9715],[-3704.5,-9690],[-3673,-9622],[-3695,-9614.5],[-3712,-9622.5],[-3724.6,-9654],[-3724.6,-9676]],'#cf9a86','paving'],
 [[[-3692,-9689.6],[-3673,-9716],[-3664,-9726],[-3650,-9722],[-3613.5,-9723],[-3595,-9680.5],[-3621,-9671],[-3629.8,-9665.5],[-3620.8,-9641.4],[-3662,-9626]],'#a9abb0','road'],
 // Parqueadero de ladrillo de Casamata.
 [[[-3018.8,-10159.6],[-2996,-10181],[-2959.5,-10123],[-2981,-10104.5],[-2985.5,-10113.8],[-2991.4,-10125.4],[-2999.6,-10122],[-3002.2,-10123.8]],'#cf9a86','paving']
]
// Canchas de arcilla del club, que el mapa pintaba de asfalto.
export const arcilla=[[[-3090,-10041],[-3106,-10077],[-3090,-10084],[-3074,-10048]],[[-3074,-10048],[-3090,-10084],[-3073,-10091],[-3058,-10056]],[[-3057,-10056],[-3072,-10091],[-3056,-10098],[-3041,-10063]],[[-3040,-10064],[-3056,-10099],[-3037,-10107],[-3022,-10072]],[[-3022,-10072],[-3037,-10107],[-3018,-10115],[-3003,-10080]]]
const C1=eje([-1568.7,-9154.9],[-1501.6,-9198.8]),C2=eje([-1484.2,-9184.9],[-1551.4,-9143]),C3=eje([-1524.6,-9122],[-1458.2,-9159]),CM=eje([-2996,-10178],[-2963,-10125.5])
const elegir=(spec,cuales)=>{const l=lote({...spec,filas:spec.filas.map(f=>[...f,0])});for(const i of cuales){Object.assign(l.cupos[i],{ocupado:true,vacio:false,fuera:false});l.cajones[i].ocupado=true}return l}
// Cajones amarillos frente a las puertas. Frente al tercer módulo la vía del mapa pasa a cuatro metros y no caben.
export const lotes=[
 elegir({id:'codabas1',pisos:[cuadro(C1,4,72,1.3,6.45)],filas:[[C1(5,1.4),C1(71,1.4),1]],raya:'#d8b23c'},[3,11,20]),
 elegir({id:'codabas2',pisos:[cuadro(C2,4,72,1.3,6.45)],filas:[[C2(5,1.4),C2(71,1.4),1]],raya:'#d8b23c'},[8,24]),
 elegir({id:'casamata',pisos:[],filas:[[CM(2,-1),CM(56,-1),1]],raya:'#e0c25a'},[13])
]
// Buses quietos: [x, z, rumbo, modelo, color]
const DB=eje([-3694.5,-9684],[-3665.5,-9625.5])
export const buses=[[4,'buseta',0xe0a52a],[13.5,'buseta',0xd8dadb],[18.6,'buseta',0x2a57a8],[34,'buseta',0xe0a52a],[52,'buseta',0xb8322c]].map(([s,m,c])=>[...DB(s,-5.6),-2.07,m,c])
// Mercancía frente a las puertas de Codabas: [x, z, u, v, lado, semilla, puesto]
const puesto=(P,Q,s,tipo,k)=>{const [x,z]=P(s,.5),[a,b]=P(s+1,.5),[c,d]=P(s,1.5),u=a-x,v=b-z,lado=(c-x)*v-(d-z)*u>0?1:-1;return [x,z,u,v,lado,k,tipo]}
export const puestos=[puesto(C1,0,9,'costales',3),puesto(C1,0,24,'frutas',7),puesto(C1,0,41,'cajas',11),puesto(C1,0,58,'costales',17),puesto(C2,0,14,'frutas',19),puesto(C2,0,37,'costales',23),puesto(C2,0,61,'cajas',29),puesto(C3,0,18,'frutas',31),puesto(C3,0,49,'costales',37)]
