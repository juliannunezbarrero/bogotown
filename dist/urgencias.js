import {cupo,registrarLote} from './cupos.js'
// Hospitales a donde lleva la ambulancia (trabajos.js) y puestos donde puede haber una parqueada: nombre, punto de calzada frente a
// urgencias o a la entrada más cercana, y puesto [x, z, rumbo] junto al andén. Los puntos salen de las calles del mapa y
// los puestos, de las reglas de parqueo en la vía (parqueados.js); prueba_ambulancia.mjs revisa que sigan libres.
export const hospitales=[
 ['Clínica del Country',-27,1014.3,[-24.4,1028.5,-.018]],
 ['Fundación Santa Fe',1073.4,-2808.7,[1109.3,-2819.4,1.526]],
 ['Clínica Reina Sofía',-1440.1,-2923.8,[-1387.3,-2955.8,2.919]],
 ['Fundación Cardioinfantil',-1485,-7213.7,[-1467.6,-7219.2,-1.796]],
 ['Clínica Shaio',-3049.9,-1089.7,[-3062.4,-1083.6,-2.306]],
 ['Hospital de Suba',-7661.1,-5531.4,[-7664.8,-5543.3,3.045]],
 ['Hospital de Engativá',-7366.8,-484.2,[-7349.3,-510.1,.257]],
 ['Méderi Barrios Unidos',-2083.7,2725.9,[-2089.1,2738.8,-2.967]],
 ['Clínica de Marly',795.4,4574.7,[805.1,4575.1,1.365]],
 ['Hospital Militar Central',1151.6,4574.6,[1137.9,4575.2,-1.54]],
 ['Clínica Universitaria Colombia',-3856,5513.5,[-3677,5529.5,-1.953]],
 ['Méderi',-220.4,6735.2,[-73.3,6792.9,2.203]],
 ['Hospital de San José',350.2,8875,[350.1,8885.3,.124]],
 ['Hospital de Kennedy',-6797.4,11043.1,[-6767.2,11039.8,-1.181]],
 ['Hospital de Bosa',-13091.6,11877.4,[-13083.5,11871.5,.695]],
 ['Hospital El Tunal',-2169.1,14222.5,[-2159.7,14216.4,.83]],
 ['Hospital de Meissen',-2482.8,15888.5,[-2454.3,15912.7,.717]],
 ['Hospital de San Blas',2348.8,12099.9,[2329.5,12091.7,-2.48]],
 ['Hospital La Victoria',2198,14421.6,[2215.9,14426.7,-1.713]]
]
// Muy pocas esperan parqueadas; las demás andan en la calle (ambulancias.js).
const conParqueada=new Set(['Clínica del Country','Clínica Shaio','Méderi','Hospital de Kennedy','Hospital El Tunal'])
export const parqueaderos=hospitales.filter(h=>conParqueada.has(h[0])).map(([nombre,,,[x,z,a]])=>registrarLote({id:'urgencias.'+nombre,quieto:true,
 cupos:[cupo(x,z,a,{modelo:'ambulancia',color:0xf1f1ec,reservado:true,lejano:true})]}))
// El más cercano que quede al menos a min metros: si no, tras una entrega el siguiente viaje sería de una cuadra.
export function hospitalPara(x,z,min){
 let mejor=null,menor=Infinity
 for(const h of hospitales){
  const d=Math.hypot(h[1]-x,h[2]-z)
  if(d>=min&&d<menor){menor=d;mejor=h}
 }
 return mejor
}
