// Pisos peatonales que no están en las zonas de la celda sino en el módulo del sitio, y la gente fija de vendedores.js.
import {carrilEje} from '../../dist/avenidaJimenezDatos.js'
const celda=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
const pisos=[]
// El Eje Ambiental, partido por celda.
for(let i=1;i<carrilEje.length;i++)pisos.push([8,[carrilEje[i-1],carrilEje[i]],'Eje Ambiental'])
export const pisosModulos=id=>pisos.filter(([,r])=>celda((r[0][0]+r.at(-1)[0])/2,(r[0][1]+r.at(-1)[1])/2)===id)
export const gentePropia=[]
