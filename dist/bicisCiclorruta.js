// Bicicletas del tráfico por las ciclorrutas del mapa. Recorren la franja por su derecha, dan la vuelta donde acaba y
// frenan como las demás (rodantes.js). La ruta es un circuito: ida, media vuelta y regreso.
import {ciclorrutas} from './carriles.js'
const {hypot,atan2,min,max,PI,sin,cos}=Math
const DERECHA=.52,MINIMO=70,MAXIMO=520
// Más de la mitad la prefiere; el resto sigue por la calzada.
export const prefiereCiclorruta=q=>q.tipo==='bike'&&(q.turno*7+3)%5<3
// Une tramos que se tocan por la punta y siguen en el mismo sentido.
export function encadenar(lineas,k){
 const usadas=new Set([k]);let l=lineas[k].slice(),largo=medir(l)
 for(let lado=0;lado<2;lado++){
  for(let sigue=true;sigue&&largo<MAXIMO;){
   sigue=false
   const f=l.at(-1),a=l.at(-2),u=f[0]-a[0],v=f[1]-a[1]
   for(const [i,r] of lineas.entries()){
    if(usadas.has(i))continue
    const alDerecho=hypot(r[0][0]-f[0],r[0][1]-f[1])<2
    if(!alDerecho&&hypot(r.at(-1)[0]-f[0],r.at(-1)[1]-f[1])>=2)continue
    const n=alDerecho?r:r.slice().reverse(),U=n[1][0]-n[0][0],V=n[1][1]-n[0][1]
    if(u*U+v*V<.3*hypot(u,v)*hypot(U,V))continue
    usadas.add(i);l.push(...n.slice(1));largo+=medir(n);sigue=true;break
   }
  }
  l.reverse()
 }
 return l
}
const medir=l=>{let s=0;for(let i=1;i<l.length;i++)s+=hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1]);return s}
export function circuito(eje){
 // Sin puntos repetidos: cada uno necesita su normal.
 const l=eje.filter((p,i)=>!i||hypot(p[0]-eje[i-1][0],p[1]-eje[i-1][1])>.05)
 if(l.length<2||medir(l)<MINIMO)return null
 const pts=[]
 for(const r of [l,l.slice().reverse()]){
  for(let i=0;i<r.length;i++){
   const a=r[max(0,i-1)],b=r[min(r.length-1,i+1)],n=hypot(b[0]-a[0],b[1]-a[1])||1
   pts.push([r[i][0]-(b[1]-a[1])/n*DERECHA,r[i][1]+(b[0]-a[0])/n*DERECHA])
  }
  // Media vuelta por fuera del último punto.
  const [x,z]=r.at(-1),[X,Z]=r.at(-2),g=atan2(z-Z,x-X)
  for(const k of [.33,.67]){const h=g+PI/2-PI*k;pts.push([x+cos(h)*DERECHA,z+sin(h)*DERECHA])}
 }
 pts.push(pts[0])
 const acum=[0];for(let i=1;i<pts.length;i++)acum.push(acum[i-1]+hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]))
 return {pts,acum,l:acum.at(-1),tope:topeCiclo,vuelta:medir(l),i:0}
}
export function punto(c,d){
 d=((d%c.l)+c.l)%c.l
 if(c.acum[c.i]>d)c.i=0
 while(c.i<c.pts.length-2&&c.acum[c.i+1]<=d)c.i++
 const a=c.pts[c.i],b=c.pts[c.i+1],t=(d-c.acum[c.i])/((c.acum[c.i+1]-c.acum[c.i])||1)
 return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
}
export function muestraCiclo(q,d){
 // Entre las dos ruedas, para que las curvas salgan redondas.
 const c=q.ruta,[x,z]=punto(c,d-.8),[X,Z]=punto(c,d+.8)
 q.X=(x+X)/2;q.Z=(z+Z)/2
 if(hypot(X-x,Z-z)>.05)q.A=atan2(X-x,z-Z)
 q.minimo=-.2;q.maximo=.2;q.lado=0
 return true
}
// Despacio al dar la vuelta.
export function topeCiclo(q){
 const c=q.ruta,d=((q.d%c.l)+c.l)%c.l,falta=min(...[c.l/2,c.l].map(m=>m-d).filter(f=>f>-1.5),d<2?0:Infinity)
 return max(1.4,min(7,1.4+max(0,falta-1.5)*.7))
}
export function rutaCiclo(q,p,inicial,enVista){
 const lineas=[]
 for(const l of ciclorrutas.values())for(const r of l)if(r.length>1&&r.some(([x,z])=>hypot(x-p.x,z-p.z)<230))lineas.push(r)
 if(!lineas.length)return false
 const n=q.intentoCiclo=(q.intentoCiclo??q.turno)+1
 const c=circuito(encadenar(lineas,n*5%lineas.length));if(!c)return false
 for(let k=0;k<8;k++){
  const d=c.l*((n*.381+k*.618)%1),[x,z]=punto(c,d),e=hypot(x-p.x,z-p.z)
  if(e<(inicial?16:35)||e>222||!inicial&&e<165&&enVista(x,z,p))continue
  q.ruta=c;q.d=d;q.origenLigero=null
  return muestraCiclo(q,d)
 }
 return false
}
