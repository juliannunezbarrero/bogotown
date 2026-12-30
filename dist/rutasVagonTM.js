// Rutas que paran en cada costado de un vagón o plataforma, según los recorridos que circulan en el juego.
// La planta trae las rutas de toda la estación en la realidad, sin decir en qué vagón, y muchas no están en el juego.
import {recorridosTM} from './recorridosTM.js'
const {hypot,max,min}=Math
const paradas=new Map(),estaciones=new Map()
function anotar({id,pieza,x,z},ruta){
 const k=id+'/'+pieza
 if(!paradas.has(k))paradas.set(k,[])
 paradas.get(k).push({x,z,ruta})
 if(!estaciones.has(id))estaciones.set(id,[])
 estaciones.get(id).push(ruta)
}
for(const r of recorridosTM){
 for(const p of r.paradas)anotar(p,r.ruta)
 // Si el siguiente sale del mismo andén, esa parada solo figura en el que llega: también se anuncia la que sale.
 const s=recorridosTM[r.sigue],fin=r.paradas.at(-1)
 if(!s||s.paradas[0].id===fin.id)continue
 const [a,b]=r.puntos.at(-1),[c,d]=s.puntos[0]
 if(hypot(a-c,b-d)<.05)anotar(fin,s.ruta)
}
// Primero las fáciles, después por letra y número.
const ordenar=l=>[...new Set(l)].sort((a,b)=>a.length-b.length||(a<b?-1:1))
const lejos=(x,z,[,a,b,c,d])=>{
 const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
 return hypot(x-a-t*u,z-b-t*v)
}
export const rutasEstacion=e=>ordenar(estaciones.get(e.id)??e.rutas)
// Sin `borde`, las de toda la pieza. Donde no para ninguna, las de la estación.
export function rutasVagon(e,p,borde=-1){
 let l=paradas.get(e.id+'/'+p.i)??[]
 if(borde>=0)l=l.filter(q=>p.bordes.every((b,k)=>k===borde||b[0]!==2||lejos(q.x,q.z,p.bordes[borde])<=lejos(q.x,q.z,b)))
 return l.length?ordenar(l.map(q=>q.ruta)):borde>=0?rutasVagon(e,p):rutasEstacion(e)
}
