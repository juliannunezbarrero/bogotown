// Pisos a pie que no son el terreno en el cerro de Monserrate: sendero, estaciones, cabinas y plazas de la cumbre.
// Cada módulo agrega su capa al importarse y pisos.js las consulta todas. Cotas absolutas, en metros.
//   {x0,x1,z0,z1,                caja en planta; `caja()` si se mueve
//    piso(x,z,y),                cota del piso alcanzable desde la cota y (escalón de ESCALON o menos), o null
//    choca(x,z,r,y),             muros y barandas a esa cota
//    solo,                       true: el choque de la calle (árboles, predios, carros) no cuenta sobre este piso
//    camara?(x,z,r,ojos),        true si la cámara no cabe; sin ella, la cámara pasa sobre muros y barandas
//    llevar?(p,dt,cota),         mueve la capa; `cota` es la del jugador a pie, o null. Si lo lleva, lo mueve y devuelve [dx,dy,dz]; si no, null
//    abordo?(),                  cota del piso si el jugador va en una cabina en marcha, o null
//    techo?(), letrero?(p)}      alto libre para la cámara y texto de la barra, o null
const {abs}=Math
export const ESCALON=.45
export const pisosCerro=[]
const dentro=(c,x,z,m=0)=>x>=c.x0-m&&x<=c.x1+m&&z>=c.z0-m&&z<=c.z1+m
export const cercaCerro=(x,z)=>pisosCerro.some(c=>dentro(c,x,z,1))
// El piso más cercano a la cota previa. Deja en `capaCerro.capa` a quién pertenece.
export const capaCerro={capa:null}
export function pisoCerro(x,z,y){
 let mejor=null;capaCerro.capa=null
 for(const c of pisosCerro){
  if(!dentro(c,x,z))continue
  const h=c.piso(x,z,y)
  if(h===null||mejor!==null&&abs(h-y)>=abs(mejor-y))continue
  mejor=h;capaCerro.capa=c
 }
 return mejor
}
// Al llegar de un viaje o bajarse de un carro no hay cota previa: buscar desde el suelo hacia arriba y hacia abajo.
export function pisoCerroCerca(x,z,suelo){
 if(!cercaCerro(x,z))return null
 for(let d=0;d<=3.6;d+=.4)for(const s of d?[1,-1]:[1]){const h=pisoCerro(x,z,suelo+s*d);if(h!==null)return h}
 return null
}
export const chocaCerro=(x,z,r,y)=>pisosCerro.some(c=>dentro(c,x,z,r)&&c.choca(x,z,r,y))
