// Casco curvo del articulado. Una sola sección (medio ancho según la altura) da
// los costados y el techo; la trompa y la cola la cierran con una planta en
// superelipse. Todo se dibuja con parches: cuatro esquinas en el dominio de la
// superficie, llevadas a la curva con su normal de verdad, así el reflejo corre
// por la lámina sin quebrarse en cada cara.
const {abs,cos,hypot,max,min,sin,sign,PI}=Math

// Cúbica monótona: pasa por los puntos sin ondular entre ellos.
export function curva(puntos){
 const x=puntos.map(p=>p[0]),y=puntos.map(p=>p[1]),n=x.length,d=[],m=[]
 for(let i=0;i<n-1;i++)d.push((y[i+1]-y[i])/(x[i+1]-x[i]))
 m.push(d[0])
 for(let i=1;i<n-1;i++)m.push(d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]))
 m.push(d[n-2])
 return v=>{
  v=min(x[n-1],max(x[0],v))
  let i=0;while(i<n-2&&v>x[i+1])i++
  const h=x[i+1]-x[i],t=(v-x[i])/h,t2=t*t,t3=t2*t
  return y[i]*(2*t3-3*t2+1)+h*m[i]*(t3-2*t2+t)+y[i+1]*(3*t2-2*t3)+h*m[i+1]*(t3-t2)
 }
}
export const BAJO=.34,CIMA=3.24
// Medio ancho del casco a cada altura: faldón recogido, costado a plomo hasta la
// cintura, vidrios apenas caídos hacia adentro y hombro redondo.
export const seccion=curva([[.34,1.232],[.42,1.260],[.60,1.280],[1,1.290],[1.55,1.290],[2.2,1.282],[2.84,1.266],
 [2.95,1.252],[3.05,1.208],[3.12,1.135],[3.17,1.02],[3.21,.80],[3.234,.45],[3.24,0]])
export const TECHO=[2.92,2.98,3.05,3.10,3.14,3.17,3.20,3.225,3.24]

// Cuarto de superelipse recorrido a paso constante. s son metros medidos sobre
// la curva desde el centro: cerca del eje vale lo mismo que x.
function planta(n,ancho,fondo){
 const pasos=3000,xs=[0],zs=[1],ss=[0],e=2/n
 for(let i=1;i<=pasos;i++){
  const a=i/pasos*PI/2,x=sin(a)**e,z=max(0,cos(a))**e
  ss.push(ss[i-1]+hypot((x-xs[i-1])*ancho,(z-zs[i-1])*fondo));xs.push(x);zs.push(z)
 }
 const largo=ss[pasos]
 return {largo,en(s){
  const u=min(largo,abs(s));let i=0,j=pasos
  while(j-i>1){const k=(i+j)>>1;if(ss[k]<u)i=k;else j=k}
  const t=(u-ss[i])/(ss[j]-ss[i]||1)
  return [(sign(s)||1)*(xs[i]+(xs[j]-xs[i])*t),zs[i]+(zs[j]-zs[i])*t]
 }}
}
// Extremo del bus: `perfil` da la z del eje a cada altura y `union` el plano
// donde empalma con el costado.
export function extremo(perfil,union,n){
 const zc=curva(perfil),p=planta(n,1.29,abs(union-zc(1)))
 return {largo:p.largo,en:(s,y)=>{const [x,z]=p.en(s);return [x*seccion(y),y,union+(zc(y)-union)*z]}}
}
export const UNION_TROMPA=-10.05,UNION_COLA=6.87
export const trompa=extremo([[.34,-10.52],[.45,-10.60],[.62,-10.645],[.9,-10.665],[1.15,-10.655],[1.45,-10.605],[1.75,-10.535],
 [2.1,-10.45],[2.6,-10.325],[2.95,-10.23],[3.1,-10.165],[3.18,-10.11],[3.24,UNION_TROMPA]],UNION_TROMPA,3.1)
export const zaga=extremo([[.34,7.0],[.5,7.06],[.8,7.095],[1.6,7.10],[2.2,7.075],[2.9,7.02],[3.1,6.97],[3.18,6.93],[3.24,UNION_COLA]],UNION_COLA,4.2)
export const costado=lado=>({en:(z,y)=>[lado*seccion(y),y,z]})

// Parche bilineal sobre una superficie. esquinas: abajo-izquierda, abajo-derecha,
// arriba-derecha y arriba-izquierda, en el orden de lectura si lleva calcomanía.
// `fuera` lo despega del casco; `niveles` reemplaza el paso parejo en altura.
export function parche(l,sup,colores,esquinas,{n=1,m=1,fuera=0,region=null,niveles=null,adentro=false}={}){
 const [a,b,c,d]=esquinas,p=[],nor=[],col=[],uv=[],idx=[],h=.004
 const [bajo,alto]=Array.isArray(colores)?colores:[colores,colores]
 const filas=niveles?.length??m+1
 for(let j=0;j<filas;j++){
  const v=niveles?(niveles[j]-a[1])/(d[1]-a[1]):j/m
  for(let i=0;i<=n;i++){
   const u=i/n,s=(a[0]*(1-u)+b[0]*u)*(1-v)+(d[0]*(1-u)+c[0]*u)*v,y=(a[1]*(1-u)+b[1]*u)*(1-v)+(d[1]*(1-u)+c[1]*u)*v
   // Normal por diferencias, corrida hacia adentro en los bordes del dominio.
   const Y=min(CIMA-.0015-h,max(BAJO+h,y)),q=sup.en(s-h,Y),r=sup.en(s+h,Y),e=sup.en(s,Y-h),f=sup.en(s,min(CIMA-.001,Y+h)),o=sup.en(s,y)
   const ux=r[0]-q[0],uy=r[1]-q[1],uz=r[2]-q[2],vx=f[0]-e[0],vy=f[1]-e[1],vz=f[2]-e[2]
   let X=uy*vz-uz*vy,Yn=uz*vx-ux*vz,Z=ux*vy-uy*vx
   const k=hypot(X,Yn,Z)||1;X/=k;Yn/=k;Z/=k
   // Hacia afuera: lejos del eje del bus a media altura.
   const hacia=X*o[0]+Yn*(o[1]-1.7)+Z*(sup.largo?(o[2]<0?-1:1):0)
   if(hacia<0){X=-X;Yn=-Yn;Z=-Z}
   p.push([o[0]+X*fuera,o[1]+Yn*fuera,o[2]+Z*fuera])
   nor.push(adentro?[-X,-Yn,-Z]:[X,Yn,Z]);col.push([bajo,alto,v])
   uv.push(region?[region[0]+(region[2]-region[0])*u,region[1]+(region[3]-region[1])*v]:null)
  }
 }
 for(let j=0;j<filas-1;j++)for(let i=0;i<n;i++){
  const k=j*(n+1)+i
  idx.push([k,k+1,k+n+2],[k,k+n+2,k+n+1])
 }
 l.malla(p,nor,col,uv,idx)
}
// Caja de cantos redondos (superelipsoide), para tomas de aire y espejos.
export function bulto(T,n=6,filo=5){
 const g=new T.BoxGeometry(1,1,1,n,max(2,n>>1),n),p=g.attributes.position,m=g.attributes.normal
 for(let i=0;i<p.count;i++){
  const u=p.getX(i)*2,v=p.getY(i)*2,w=p.getZ(i)*2,r=(abs(u)**filo+abs(v)**filo+abs(w)**filo)**(1/filo)||1
  const [a,b,c]=[u/r,v/r,w/r]
  p.setXYZ(i,a/2,b/2,c/2)
  const q=[sign(a)*abs(a)**(filo-1),sign(b)*abs(b)**(filo-1),sign(c)*abs(c)**(filo-1)],k=hypot(...q)||1
  m.setXYZ(i,q[0]/k,q[1]/k,q[2]/k)
 }
 return g
}
