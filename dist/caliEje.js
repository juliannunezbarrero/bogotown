// Por dónde va la Avenida Ciudad de Cali: distancia al centro, punto más cercano, medio ancho y metros desde Suba. Lo usan cali.js y caliFrentes.js.
import {eje} from './caliSeparador.js'
const {floor,hypot,max,min}=Math,rejilla=new Map(),K=128
eje.forEach((p,i)=>{if(!p||!eje[i+1])return;const q=eje[i+1];for(let a=floor((min(p[0],q[0])-100)/K);a<=floor((max(p[0],q[0])+100)/K);a++)for(let b=floor((min(p[1],q[1])-100)/K);b<=floor((max(p[1],q[1])+100)/K);b++){const k=a+'_'+b;rejilla.has(k)?rejilla.get(k).push(i):rejilla.set(k,[i])}})
// [distancia, punto del eje, medio ancho, s]. A más de 100 m no hay respuesta útil.
export function alEje(x,z){
 let m=1e9,q=[x,z],w=0,s=0
 for(const i of rejilla.get(floor(x/K)+'_'+floor(z/K))??[]){const a=eje[i],b=eje[i+1],u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1))),X=a[0]+u*t,Z=a[1]+v*t,h=hypot(x-X,z-Z);if(h<m){m=h;q=[X,Z];w=a[2]+(b[2]-a[2])*t;s=(i+t)*20}}
 return [m,q,w,s]
}
