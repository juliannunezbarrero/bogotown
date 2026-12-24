// Lo que ya ocupa el corredor, para que lotes.py no ponga nada encima: pilas, frentes y edificios del metro (polígonos),
// obras previas (polígonos), y pasarelas, cebras y caminos de la gente a cada
// estación (líneas con su ancho).
import {sectoresMetro,obstaculosMetro,formarCaja} from '../../dist/metro.js'
import {obras} from '../../dist/obrasDatos.js'
import {datosPasarelas} from '../../dist/pasarelasDatos.js'
import {crucesTM} from '../../dist/accesosTM.js'
import {caminosTM} from '../../dist/caminosTM.js'
import {estacionesTM} from '../../dist/pisoTM.js'
const r2=p=>p.map(q=>q.slice(0,2).map(v=>Math.round(v*100)/100)),metro=[],lineas=[]
for(const id of sectoresMetro)obstaculosMetro(id,p=>metro.push(r2(p)))
for(const [,,,piezas] of datosPasarelas)for(const [,ancho,p] of piezas??[])if(p.length>1)lineas.push([r2(p),ancho/2+.6])
for(const [x,z,X,Z,ancho] of crucesTM)lineas.push([[[x,z],[X,Z]],ancho/2+1])
for(const e of estacionesTM)for(const [,ramas] of caminosTM[e.id]??[])for(const [,,q] of ramas){
 const p=[];let ancho=0
 for(let i=0;i<q.length;i+=3){p.push([e.x+q[i]/10,e.z+q[i+1]/10]);ancho=Math.max(ancho,Math.floor(q[i+2]/4)/10)}
 if(p.length>1)lineas.push([r2(p),Math.min(3,ancho)+.6])
}
console.log(JSON.stringify({metro,obras:obras.map(o=>r2(formarCaja(o.x,o.z,o.largo,o.ancho,o.a))),lineas}))
