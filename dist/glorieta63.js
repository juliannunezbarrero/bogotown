// Semáforos de la glorieta de la Calle 63 con Carrera 50, en operación desde
// el 20 de septiembre de 2026 (Secretaría de Movilidad: ocho accesos). Los
// ocho puntos son nodos traffic_signals de OSM. La Red Semafórica trae un solo
// punto para todo el cruce, así que aquí se dice qué regula cada poste.
//
// Un reloj para las tres bocas: primero avanza el anillo y luego entran la 63
// y la 50. Quien entra encuentra en verde el siguiente punto del anillo, y la
// fila no alcanza a tapar la salida anterior.
const x=-1855,z=3910
const anillo={x,z,u:1,v:0,radio:0,avenida:true,desfase:0}
// Las salidas paran 14 s por ciclo para el paso peatonal, entre los dos
// grupos de carros que llegan a cada una.
const oriente={x:-1775.3,z:3909.2,u:1,v:0,radio:0,avenida:true,salida:true,desfase:32}
const sur={x:-1868.4,z:3972.6,u:1,v:0,radio:0,avenida:true,salida:true,desfase:10}
export const controles63=[
 [-1924.1,3921.6,anillo,false,'Calle 63 desde el occidente'],
 [-1833.6,3976.2,anillo,false,'Carrera 50 desde el sur'],
 [-1771.7,3882,anillo,false,'Calle 63 desde el oriente'],
 [-1915.9,3910.8,anillo,true,'Anillo occidental'],
 [-1847.3,3959.8,anillo,true,'Anillo sur'],
 [-1792.9,3898.2,anillo,true,'Anillo oriental'],
 [-1775.3,3909.2,oriente,true,'Salida a la Calle 63 oriental'],
 [-1868.4,3972.6,sur,true,'Salida a la Carrera 50']
]
export function control63(origen){
 if(!origen||Math.abs(origen[0]-x)>90||Math.abs(origen[1]-z)>90)return null
 const c=controles63.find(c=>Math.hypot(c[0]-origen[0],c[1]-origen[1])<.3)
 return c?{cruce:c[2],principal:c[3]}:null
}
