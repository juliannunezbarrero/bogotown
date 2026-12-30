// Qué ruta del SITP lleva un bus según la avenida, el punto y el sentido en que aparece.
// Los datos (rutasBusDatos.js) se piden la primera vez que un bus va a salir del núcleo.
const {hypot,max,min}=Math
let datos=null,pedido=false,resuelto=false
// true cuando ya se sabe: con los datos, o sin ellos si no llegaron (queda el letrero propio).
export function cargarRutas(){
 if(!pedido){
  pedido=true
  import('./rutasBusDatos.js').then(m=>{datos=m},e=>console.warn('Rutas del SITP',e)).finally(()=>{resuelto=true})
 }
 return resuelto
}
export const hayRutas=()=>!!datos
const septima=/^(Avenida )?Carrera 7$/
const holgura=90 // el recorrido viene simplificado y la avenida tiene dos calzadas
// Metros que le quedan al recorrido [letrero,x,z,x,z…] desde el punto, o -1 si no pasa por ahí en ese sentido.
function resta(t,x,z,u,v){
 let mejor=holgura,queda=-1
 for(let i=3;i<t.length;i+=2){
  const a=t[i-2],b=t[i-1],dx=t[i]-a,dz=t[i+1]-b,l=hypot(dx,dz)
  if(queda>=0)queda+=l
  if(!l||(dx*u+dz*v)/l<.7)continue
  const s=max(0,min(l,((x-a)*dx+(z-b)*dz)/l)),d=hypot(x-a-s*dx/l,z-b-s*dz/l)
  if(d<mejor){mejor=d;queda=l-s}
 }
 return queda
}
// [código,destino] de una ruta que siga al menos 250 m más por esa avenida; si ninguna, la que más siga.
// La semilla reparte entre las que sirven. Solo corre al colocar un bus, nunca por cuadro.
export function rutaEn(nombre,x,z,u,v,semilla=0){
 const lista=datos?.tramos[septima.test(nombre)?'7':nombre]
 if(!lista)return null
 const sirven=[]
 let larga=null,maxima=0
 for(const t of lista){
  const q=resta(t,x,z,u,v)
  if(q>=250&&!sirven.includes(t[0]))sirven.push(t[0])
  if(q>maxima){maxima=q;larga=t[0]}
 }
 const cual=sirven.length?sirven[semilla%sirven.length]:larga
 return cual===null?null:datos.letreros[cual]
}

// Priorizar un tramo con ruta sin perder cobertura en calles sin datos o mientras llega la descarga.
export function candidatoBus(candidatos,bus,enCorredor){
 let respaldo=-1
 for(let k=candidatos.length-1;k>=0;k--){
  const {s,extra}=candidatos[k]
  if(extra||!enCorredor(bus,s))continue
  if(!datos||!bus.propia)return k
  if(respaldo<0)respaldo=k
  if(s.conRuta??=!!rutaEn(s.nombre,(s.a.x+s.b.x)/2,(s.a.z+s.b.z)/2,s.u,s.v))return k
 }
 return respaldo
}
