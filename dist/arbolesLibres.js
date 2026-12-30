// Ningún árbol nace en una cancha ni en asfalto para carros: calzadas, patios y parqueaderos asfaltados.
// Ninguno atraviesa la losa de un puente.
// ciudad.js pasa por aquí los árboles de cada cuadra, los del censo y los que agregan los módulos, y las copas
// lejanas (source/lejania/arboles.mjs) salen de la misma lista.
import {canchas} from './canchasDatos.js'
import {vecinos} from './arbolesVecinos.js'
import {losasCerca} from './viaductos.js'
const {cos,sin,abs,max,min}=Math
// Avenidas cuyo separador se dibuja encima de la calzada, con sus árboles.
const CON_SEPARADOR=new Set(['Avenida Calle 34','Avenida Calle 100'])
// El tronco puede quedar contra la raya o el bordillo.
const HOLGURA=.15
export function enCancha(id,x,z){
 return !!canchas[id]?.some(([a,b,g,L,W])=>{const u=cos(g),v=sin(g),p=x-a,q=z-b;return abs(p*u+q*v)<L/2-HOLGURA&&abs(q*u-p*v)<W/2-HOLGURA})
}
export function enCalzada(vias,x,z){
 for(const [ancho,,nombre,r,,,nivel] of vias){
  if(nivel>0||CON_SEPARADOR.has(nombre))continue
  const w=ancho/100-HOLGURA
  for(let k=1;k<r.length;k++){
   const [a,b]=r[k-1],[c,d]=r[k]
   if(x<min(a,c)-w||x>max(a,c)+w||z<min(b,d)-w||z>max(b,d)+w)continue
   const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
   if((x-a-t*u)**2+(z-b-t*v)**2<w*w)return true
  }
 }
 return false
}
export function dentro(r,x,z){
 let si=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)si=!si}
 return si
}
// Radio de la copa dibujada, con el crecimiento de los que no son del censo y el
// corrimiento del tronco. Si queda corto, la copa de al lado se mete en la losa:
// en la Calle 6 un árbol de 9 m a 4,7 m del borde no veía el tablero de 5,8 m.
export function alcanceCopa(h,tipo){
 const crece=tipo>=3?1:1.33,H=h*crece,desvio=min(.95,H*.126)
 if(tipo===8)return H*(.463+.147)
 if(tipo===6)return min(3.6,H*.387)
 if(tipo===7)return min(4.4,H*(.155+.06))
 const t=tipo>=3?tipo-3:tipo,ancho=[.364,.295,.438][t]??.438
 return min(tipo>=3?6.8:8.75,H*(ancho+.041))+desvio
}
// Bajo una losa o con la copa encima del borde, el árbol llega hasta las vigas.
// El que no alcanza ni 3 m se va. Los que no son del censo (tipo menor que 3) se dibujan hasta un tercio más altos.
const VIGAS=1.3,ENANO=3
export function bajoLosas(a){
 const [x,z,h,tipo]=a
 if(!(h>0))return a
 const crece=tipo>=3?1:1.33
 let tope=Infinity
 losasCerca(x,z,alcanceCopa(h,tipo),(alto,d)=>{
  if(d<0?alto>.3:alto>1.5)tope=min(tope,alto-VIGAS)
 })
 if(!(h*crece>tope))return a
 if(tope<ENANO)return null
 const b=a.slice();b[2]=tope/crece
 return b
}
export function arbolesLibres(id,[vias,,zonas,arboles]){
 const patios=zonas.filter(q=>q[0]===5&&q[2]==='asfalto').map(q=>q[1])
 // Los que quedan bajo el techo de un edificio de la cuadra de al lado, que aquí todavía no ha cargado.
 const techos=vecinos[id]
 return arboles.filter(([x,z])=>!enCancha(id,x,z)&&!enCalzada(vias,x,z)&&!patios.some(r=>dentro(r,x,z))&&!(techos&&techos.some(([a,b])=>abs(a-x)<.3&&abs(b-z)<.3))).map(bajoLosas).filter(Boolean)
}
