// Gente en las plazas y vías peatonales que no tienen andén en el mapa: el Eje Ambiental de la Jiménez y las demás de
// source/peatones. Cada paseo es un tramo recto de 14 a 31 m, ya revisado contra calzadas, carril, agua y edificios.
import {paseosPeatonales} from './paseosPeatonalesDatos.js'
// x, z, x, z en decímetros; después la altura del piso en centímetros y, si cambia, [decímetros desde el inicio, altura]…
export const paseosDe=id=>paseosPeatonales[id]?.map(([x,z,X,Z,...p])=>{
 const r=[[x/10,z/10],[X/10,Z/10]]
 r.pisos=p.map((v,i)=>i%2?v/10:v/100)
 return r
})
export function ponerPaseos(id,d){
 const l=paseosDe(id);if(l)d.paseos=(d.paseos??[]).concat(l)
}
