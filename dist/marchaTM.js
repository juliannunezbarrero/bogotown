// Cinemática del articulado sobre un recorrido troncal: eje, arrimo al andén
// y huella. Sin mallas. source/transmilenio/recorridos.py usa las mismas
// constantes para medir las paradas y despejar las estaciones.
const {abs,atan2,cos,hypot,max,min,sin,sqrt}=Math
// El eje delantero va 8,3 m adelante de la articulación y el trasero 5,1 m atrás.
export const DELANTE=8.3,ATRAS=5.1
const MESETA=8.4,ARRIMO=20

export function corredor(r){
 const puntos=r.puntos,acumulada=[0]
 for(let i=1;i<puntos.length;i++)acumulada.push(acumulada[i-1]+hypot(puntos[i][0]-puntos[i-1][0],puntos[i][1]-puntos[i-1][1]))
 return {...r,acumulada,largo:acumulada.at(-1),
  // Largo de la maniobra según lo que hay que correrse.
  arrimos:r.paradas.map(p=>ARRIMO*sqrt(max(.4,abs(p.lateral)))),siguiente:null,anterior:null}
}
// Enlaza recorridos cuya punta final es el comienzo del siguiente.
export function enlazar(red){
 for(const r of red){
  const s=red[r.sigue]
  if(!s)continue
  r.siguiente=s;s.anterior=r
  const [a,b]=r.puntos.at(-1),[c,d]=s.puntos[0]
  r.continuo=hypot(a-c,b-d)<.05
 }
 return red
}
export function sobreEje(r,d,out){
 if(d<0&&r.anterior?.continuo)return sobreEje(r.anterior,d+r.anterior.largo,out)
 if(d>r.largo&&r.continuo)return sobreEje(r.siguiente,d-r.largo,out)
 const l=r.acumulada,p=r.puntos
 let i=0,j=p.length-1
 while(j-i>1){
  const k=(i+j)>>1
  if(d<l[k])j=k
  else i=k
 }
 const [x,z]=p[i],q=p[j],t=(d-l[i])/(l[j]-l[i]||1)
 out[0]=x+(q[0]-x)*t;out[1]=z+(q[1]-z)*t
 return out
}
// Metros que el bus se corre a la derecha de la marcha (negativo: izquierda).
export function desvio(r,d){
 const ps=r.paradas
 let i=0,j=ps.length,v=0
 while(i<j){const k=(i+j)>>1;if(ps[k].d<d)i=k+1;else j=k}
 for(let k=max(0,i-1);k<=i&&k<ps.length;k++){
  const t=(abs(d-ps[k].d)-MESETA)/r.arrimos[k]
  if(t>=1)continue
  const u=t>0?t*t*sqrt(t):0,w=ps[k].lateral*(1-u)*(1-u)
  if(abs(w)>abs(v))v=w
 }
 return v
}
// Lo contrario de sobreEje: el punto del recorrido más cercano a (x,z), buscado solo entre `desde` y `hasta`.
// Deja en out la distancia recorrida y los metros a la derecha del eje, y devuelve la separación.
export function proyectar(r,x,z,desde,hasta,out){
 const l=r.acumulada,p=r.puntos
 let i=0,j=p.length-1,mejor=Infinity
 while(j-i>1){const k=(i+j)>>1;if(desde<l[k])j=k;else i=k}
 for(;i<p.length-1&&l[i]<=hasta;i++){
  const ax=p[i][0],az=p[i][1],u=p[i+1][0]-ax,v=p[i+1][1]-az,L=l[i+1]-l[i]
  if(!(L>0))continue
  const t=max(0,min(1,((x-ax)*u+(z-az)*v)/(L*L))),dx=x-ax-u*t,dz=z-az-v*t,k=dx*dx+dz*dz
  if(k<mejor){mejor=k;out[0]=l[i]+t*L;out[1]=(dz*u-dx*v)/L}
 }
 return sqrt(mejor)
}
const a=[0,0],b=[0,0]
export function muestra(r,d,out){
 sobreEje(r,d,out)
 const v=desvio(r,d)
 if(v){
  sobreEje(r,d-4,a);sobreEje(r,d+4,b)
  const u=b[0]-a[0],w=b[1]-a[1],l=hypot(u,w)||1
  out[0]-=w/l*v;out[1]+=u/l*v
 }
 return out
}
const f=[0,0],c=[0,0],t=[0,0]
// Articulación en (x,z), rumbo de la caja delantera y de la trasera.
export function posar(r,d,out={}){
 muestra(r,d,c);muestra(r,d+DELANTE,f);muestra(r,d-ATRAS,t)
 out.x=c[0];out.z=c[1];out.a=atan2(f[0]-c[0],c[1]-f[1]);out.b=atan2(c[0]-t[0],t[1]-c[1])
 return out
}
// Las dos cajas del bus como [centro x, centro z, rumbo, medio largo], medio ancho 1,29.
export const MEDIO=1.29
export function cajas({x,z,a,b}){
 return [[x+5.085*sin(a),z-5.085*cos(a),a,5.585],[x-3.3*sin(b),z+3.3*cos(b),b,3.8]]
}
