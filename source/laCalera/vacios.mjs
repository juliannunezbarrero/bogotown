// Cielo que asoma entre el suelo y la malla de los cerros, visto desde la vía. Como source/delicias/huecos.mjs, pero cuenta también que a pie el suelo
// alto se disuelve entre 260 y 400 m del ojo (render.js, radioSuelo): de ahí en adelante sólo tapa la malla, que empieza a 215 m y se hunde hasta 380.
//   node source/laCalera/vacios.mjs      lista por tramos
import {readFileSync} from 'node:fs'
const H=await import('../delicias/huecos.mjs'),{lejana}=await import('../../dist/relieve.js'),{enMapa}=await import('../../dist/cobertura.js')
export const {altura,cargarPagina}=H
const suave=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
// Grados de cielo en el rumbo a y dónde. `y0`: altura del ojo sobre el piso.
export function cielo(x,z,a,y0=1.65){
 const u=Math.sin(a),v=-Math.cos(a),y=altura(x,z)+y0;let tope=-1.5,malla=null
 for(let d=4;d<1500;d+=d<420?4:15){
  const X=x+u*d,Z=z+v*d,h=enMapa(X,Z)&&d<525?altura(X,Z):null
  if(h!==null&&suave((h-22)/42)*suave((d-260)/140)<.12)tope=Math.max(tope,Math.atan2(h-y,d))
  if(d>=215){const m=Math.atan2(lejana(X,Z)-.15-21*(1-suave((d-145)/235))-y,d);if(malla===null&&m>tope)return m-tope>.0052?{grados:(m-tope)*57.3,d}:null;malla=1;if(m<=tope&&d>400)return null;malla=null}
 }
 return null
}
export const peor=(x,z,y0)=>{let p=null;for(let k=0;k<72;k++){const h=cielo(x,z,k*Math.PI/36,y0);if(h&&(!p||h.grados>p.grados))p={...h,rumbo:+(k*Math.PI/36).toFixed(2)}}return p}
if(import.meta.url==='file://'+process.argv[1]){
 const {eje}=JSON.parse(readFileSync(new URL('eje.json',import.meta.url)));for(let x=1000;x<6000;x+=384)for(let z=-2600;z<1500;z+=384)await cargarPagina(x,z).catch(()=>{})
 const L=[];for(let k=0;k<eje.length;k+=5){const h=peor(eje[k][0],eje[k][1]);if(h&&h.grados>1)L.push([k*4,h])}
 console.log('puntos con más de 1° de cielo',L.length,'de',Math.ceil(eje.length/5));for(const [s,h] of L.sort((a,b)=>b[1].grados-a[1].grados).slice(0,25))console.log(s,'m',h.grados.toFixed(1)+'°','hacia',h.rumbo,'a',h.d,'m')
}
