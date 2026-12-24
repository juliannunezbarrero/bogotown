// Norte oriental de la Autopista, de la 192 a la 208: huellas, pisos y puestos en metros del juego. Se edita a mano.
// Huellas: Catastro de Bogotá (CC BY 4.0) y © colaboradores de OpenStreetMap (ODbL), corregidas con la aérea.
import {lote} from './almacenesMarcas.js'
const eje=(o,q)=>{const l=Math.hypot(q[0]-o[0],q[1]-o[1]),u=[(q[0]-o[0])/l,(q[1]-o[1])/l];return (a,b=0)=>[o[0]+u[0]*a-u[1]*b,o[1]+u[1]*a+u[0]*b]}
export const cuadro=(P,a,b,c,d)=>[P(a,c),P(b,c),P(b,d),P(a,d)]
// Ejes: a a lo largo y b a la derecha de quien avanza, vista en el mapa.
export const PA=eje([-3757,-9981.3],[-3775.9,-10039.7])    // patio de San Andresito Norte, desde la Calle 195; b va hacia la Carrera 21
export const PN=eje([-3708.4,-9976.9],[-3775,-9955.4])     // frente de Puerto Norte, de oriente a occidente; b va hacia la Calle 195
export const FH=eje([-3862.6,-10096.5],[-3890.9,-10189.2]) // frente de Full House y Motivos, hacia el norte; b negativo va hacia la Autopista

// id del catastro → huella nueva. null lo quita. Los ids 29992500… son volúmenes que el catastro no trae.
export const predios={
 // San Andresito Norte: el catastro da por construido todo el patio. Quedan la nave azul y el edificio de la Carrera 21.
 2212501007:null,2999250001:cuadro(PA,.3,49.5,.25,14),2999250002:cuadro(PA,52.5,60.7,12.2,28.4),
 // Centro Comercial Puerto Norte, Calle 195 # 21-48.
 2212505098:[[-3692,-9930.5],[-3757.3,-9906.4],[-3775,-9955.4],[-3708.7,-9976.8]],
 // Bodega de la Carrera 21: muro de piedra y lámina azul.
 2212959771:[[-3678.2,-10070.5],[-3668.8,-10040.9],[-3675.5,-10038.8],[-3677.7,-10045.7],[-3728.5,-10029.5],[-3734.5,-10049],[-3729.5,-10050.6],[-3730.5,-10053.9]]
}
export const pisosDe={2999250001:2,2999250002:2,2212505098:3,2212959771:3}
// Pisos duros: [polígono, color, material].
export const plazas=[
 // Frente de San Andresito sobre la Autopista y andenes anchos de Full House, Autogermana y Tugó.
 [[[-3836.5,-9958],[-3847,-9990.6],[-3857.2,-9991.4],[-3845.4,-9956.6]],'#b3aa9a'],
 [[[-3860.4,-10088.2],[-3876.6,-10141.6],[-3891,-10189.4],[-3894,-10190.2],[-3879.7,-10141.6],[-3863.4,-10088]],'#b9b4a8'],
 [[[-3941.9,-10288.8],[-3950,-10314.4],[-3966.5,-10311.2],[-3958.8,-10288]],'#c4c1b8'],
 [[[-3915.8,-10230.2],[-3923,-10253.3],[-3946,-10252],[-3937.4,-10229.8]],'#b98f78'],
 // Antejardín duro de Puerto Norte.
 [[PN(.3,.2),PN(69.6,.2),PN(69.6,5.4),PN(.3,5.4)],'#b0aba0']
]
// Lote vacío de la Carrera 21 con Calle 197: asfalto viejo.
export const baldio=[[-3866.5,-10218.4],[-3812,-10235.6],[-3826,-10279],[-3838,-10277],[-3880.6,-10274],[-3870.6,-10242.4]]
// Los cupos se dibujan todos, pero sólo unos pocos traen carro: cada uno pesa unos 1.230 triángulos.
function conCarros(spec,cuales){
 const l=lote({...spec,filas:spec.filas.map(f=>[f[0],f[1],f[2],0])})
 for(const i of cuales){Object.assign(l.cupos[i],{ocupado:true,vacio:false,fuera:false});l.cajones[i].ocupado=true}
 return l
}
export const lotes=[
 conCarros({id:'sanAndresitoNorte',pisos:[cuadro(PA,1.5,51.8,14.2,28.2)],filas:[[PA(4,14.4),PA(49,14.4),1],[PA(12,28),PA(50,28),-1]],raya:'#d8b23c'},[2,7,21]),
 conCarros({id:'fullHouse',pisos:[[[-3863.6,-10088],[-3879.9,-10141.6],[-3894.2,-10190.2],[-3919.6,-10184.8],[-3903,-10134],[-3888.2,-10088.6]]],
  filas:[[FH(6,-3.4),FH(91,-3.4),-1],[FH(8,-25.5),FH(88,-25.5),1]],raya:'#d8b23c'},[3,44]),
 conCarros({id:'frenteSanAndresito',pisos:[],filas:[[[-3839.2,-9961.4],[-3847.9,-9988.4],-1]],raya:'#b3aa9a'},[2,4,7]),
 conCarros({id:'puertoNorte',pisos:[],filas:[[PN(6,.6),PN(66,.6),1]],raya:'#b0aba0'},[8])
]
