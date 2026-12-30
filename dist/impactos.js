// Primer punto del segmento dentro de un cilindro vertical cerrado.
// Recortar ambos intervalos evita convertir un blanco a la espalda en t=0.
export function entradaCilindro(x,y,z,u,v,w,r,h){
 const a=u*u+w*w,b=x*u+z*w,c=x*x+z*z-r*r
 let inicio=0,fin=1
 if(a<1e-12){
  if(c>0)return Infinity
 }else{
  const d=b*b-a*c
  if(d<0)return Infinity
  const raiz=Math.sqrt(d)
  inicio=Math.max(0,(-b-raiz)/a)
  fin=Math.min(1,(-b+raiz)/a)
 }
 if(Math.abs(v)<1e-9){
  if(y<0||y>h)return Infinity
 }else{
  const pie=-y/v,cabeza=(h-y)/v
  inicio=Math.max(inicio,Math.min(pie,cabeza))
  fin=Math.min(fin,Math.max(pie,cabeza))
 }
 return inicio<=fin?inicio:Infinity
}

export function primero(a,b){
 if(!a)return b
 return b&&b.t<a.t?b:a
}

// La cámara puede asomarse por una esquina. Comprobar siempre desde el
// personaje, con el mismo terreno y obstáculos para ambos sentidos del tiro.
export function libre(altura,piso,x,y,z,tx,ty,tz,r=.09,tope,except){
 const obstruccion=piso.bloqueaAccion||piso.bloqueaCamara
 const n=Math.max(1,Math.ceil(Math.hypot(tx-x,tz-z)/.22))
 for(let j=1;j<=n;j++){
  const f=j/n,X=x+(tx-x)*f,Z=z+(tz-z)*f,Y=y+(ty-y)*f
  const nivel=altura(X,Z)+piso.nivelCamara(X,Z)
  if(Y<nivel+.22||Y<nivel+14&&obstruccion(X,Z,r,except)){
   tope?.set(X,Math.max(Y,nivel+.23),Z)
   return false
  }
 }
 return true
}
// Llantas pinchadas de un tiro: a cuál le entró, cuánto aire le queda y qué tan mal rueda el carro.
// c.llantas (Vector4 que ya lee el material de las ruedas en cars.js) guarda de 0, inflada, a 1, en el rin:
// x delantera izquierda, y delantera derecha, z trasera izquierda, w trasera derecha.
const {abs,hypot,max,min}=Math
const EJES=['x','y','z','w'],DEPORTIVO={x:.806,y:.357,z:-1.1553,w:1.4963},COMUN={x:.78,y:.33,z:-1.39,w:1.37}
export const medidas=c=>c.sport?DEPORTIVO:c.dimensiones??COMUN
/** Llanta que cruza el segmento, en coordenadas del carro (el frente es −z), o -1. */
export function llantaEn(c,o,v){
 const {x:via,y:R,z:del,w:tras}=medidas(c);let mejor=-1,t0=Infinity
 for(let i=0;i<4;i++){
  const s=i%2?1:-1,zc=i<2?del:tras
  const prueba=(t,f)=>{if(t>=0&&t<=1&&t<t0&&f(o.x+v.x*t,o.y+v.y*t,o.z+v.z*t)){t0=t;mejor=i}}
  // Por el costado se ve el disco entero; por delante o por detrás, sólo lo que asoma bajo el parachoques.
  if(v.x*s<0)prueba((s*(via+.11)-o.x)/v.x,(x,y,z)=>y>-.06&&hypot(y-R,z-zc)<R*1.1)
  if(abs(v.z)>1e-6){const g=v.z>0?-1:1;prueba((zc+g*R*.8-o.z)/v.z,(x,y)=>y>-.06&&y<R*1.05&&abs(x-s*via)<.15)}
 }
 return mejor
}
export function pinchar(c,i,Vector){
 if(c.ride||c.tm||c.avion||i<0)return false
 c.llantas??=new Vector(0,0,0,0);c.pinchadas??=[0,0,0,0]
 if(c.pinchadas[i])return false
 c.pinchadas[i]=1;return true
}
export function inflar(c){if(c.pinchadas){c.pinchadas=null;c.llantas?.set(0,0,0,0)}}
/** Suelta el aire en segundo y medio. true mientras el carro sigue bajando. */
export function desinflar(c,dt){
 if(!c.pinchadas)return false
 let baja=false
 for(let i=0;i<4;i++){const e=EJES[i],v=c.llantas[e];if(c.pinchadas[i]&&v<1){c.llantas[e]=min(1,v+max(.004,dt/1.3));baja=true}}
 return baja
}
