// Vacíos en el borde oriental, con la cuenta de source/delicias/huecos.mjs: desde cada vía, a pie y en redondo, grados de nada entre
// el último suelo dibujado y la malla de los cerros, que se descarta a menos de 215 m del ojo y se hunde hasta los 380.
//   node source/norteOriental/huecos.mjs [--sin]      con --sin, como si no estuvieran las praderas de dist/bordeDelicias.js
import {celdaDe,vias,cargarPagina,altura} from '../delicias/huecos.mjs'
import {lejana} from '../../dist/relieve.js'
import {enMapa} from '../../dist/cobertura.js'
import {praderas} from '../../dist/bordeDelicias.js'
for(let x=-4300;x<-2700;x+=300)for(let z=-12000;z<-9900;z+=300)await cargarPagina(x,z).catch(()=>{})
const extra=new Set(process.argv.includes('--sin')?[]:Object.values(praderas).flat()),suave=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
export function vacio(x,z,a){
 const u=Math.sin(a),v=-Math.cos(a),y=altura(x,z)+1.65;let tope=-2,falta=null,lejos=0
 for(let d=4;d<1500;d+=d<400?4:12){
  const X=x+u*d,Z=z+v*d,id=celdaDe(X,Z),hay=enMapa(X,Z),pr=!hay&&extra.has(id)
  // A pie el suelo de las cuadras se deja de pintar a 525 m.
  if((hay||pr)&&d<525){tope=Math.max(tope,Math.atan2((pr?lejana(X,Z)-.4:altura(X,Z))-y,d));if(falta)return null;continue}
  if(hay)return null
  falta??=(lejos=d,id);if(d<215)continue
  const m=Math.atan2(lejana(X,Z)-.15-21*(1-suave((d-145)/235))-y,d)
  return m>tope?{grados:(m-tope)*180/Math.PI,celda:falta,d:lejos}:null
 }
 return null
}
const lista=new Map();let metros=0,sin=0
for(let i=-16;i<=-12;i++)for(let j=-45;j<=-39;j++)for(const [n,r] of vias(i+'_'+j))for(let q=1;q<r.length;q++){
 const [x0,z0]=r[q-1],[x1,z1]=r[q],l=Math.hypot(x1-x0,z1-z0),m=Math.max(1,Math.round(l/15))
 for(let s=0;s<m;s++){
  const x=x0+(x1-x0)*(s+.5)/m,z=z0+(z1-z0)*(s+.5)/m;metros+=l/m;let p=null,c=0
  for(let k=0;k<72;k++){const h=vacio(x,z,k*Math.PI/36);if(h&&h.grados>.4){c++;if(!p||h.grados>p.grados)p={...h,rumbo:+(k*Math.PI/36).toFixed(2)}}}
  if(!p)continue
  sin+=l/m;const e=lista.get(p.celda)??{metros:0,grados:0};e.metros+=l/m;if(p.grados>e.grados)Object.assign(e,p,{via:n,x:Math.round(x),z:Math.round(z),ancho:c*5});lista.set(p.celda,e)
 }
}
for(const [id,e] of [...lista].sort((a,b)=>b[1].metros-a[1].metros).slice(0,12))console.log(id,Math.round(e.metros)+' m de vía, peor',e.grados.toFixed(1)+'° de alto y',e.ancho+'° de ancho a',Math.round(e.d)+' m, desde',e.via,e.x+','+e.z+','+e.rumbo)
console.log('Vacío a la vista desde',Math.round(sin),'de',Math.round(metros),'m de vía')
