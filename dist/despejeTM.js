// Quita de cada celda lo que ocupa el sitio de una estación troncal: las
// bodegas genéricas del catastro, los árboles y el mobiliario de la vía.
import {edificiosTM} from './plantaTM.js'
import {bloqueoTM} from './pisoTM.js'
import {edificiosAccesosTM,estorbaAccesoTM} from './accesosTM.js'
export function despejarTM(id,d){
 const fuera=[...(edificiosTM[id]??[]),...(edificiosAccesosTM[id]??[])]
 if(fuera.length)d[1]=d[1].filter(p=>!fuera.includes(p[0]))
 d[3]=d[3].filter(([x,z])=>!bloqueoTM(x,z,1.1)&&!estorbaAccesoTM(x,z,1.4))
 if(d[5])d[5]=d[5].filter(([,x,z])=>!bloqueoTM(x,z,.6)&&!estorbaAccesoTM(x,z,.4))
}
