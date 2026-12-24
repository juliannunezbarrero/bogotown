// Secciones [x, borde norte, borde sur] medidas en las dos calzadas de la AC 100.
// Se han restado semianchos, andenes, accesos, cruces y un margen de seguridad.
// Los dos lados de la avenida suelen estar en sectores distintos.
const islas=[[[-2318,-368.1,-349.1],[-2286,-387.1,-368.0]],
[[-2264,-399.2,-380.6],[-2248,-408.0,-389.7],[-2204,-429.7,-414.7]],
[[-2170,-446.1,-430.6],[-2142,-457.6,-443.1],[-2120,-465.7,-450.8]],
[[-2106,-470.4,-455.4],[-2074,-479.8,-465.6],[-2052,-486.3,-471.7],[-2014,-496.4,-482.3],[-1962,-508.6,-494.7],[-1870,-533.0,-516.2]],
[[-1816,-545.2,-527.8],[-1572,-595.1,-577.9]],
[[-1542,-601.0,-584.1],[-1352,-638.5,-622.5]],
[[-1322,-644.5,-628.7],[-1222,-664.7,-650.1],[-1204,-668.3,-653.3],[-1184,-673.4,-656.6],[-1156,-683.2,-661.3],[-1132,-689.9,-665.3],[-1108,-695.2,-672.2],[-1102,-696.4,-674.5],[-1052,-703.2,-694.0],[-1044,-704.9,-697.1],[-1026,-709.6,-702.8],[-974,-723.7,-717.5]],
[[-900,-743.7,-738.4],[-826,-763.7,-759.3],[-808,-768.6,-763.8],[-784,-775.1,-768.4],[-742,-785.3,-776.8],[-656,-812.4,-794.0],[-646,-815.5,-796.6],[-402,-893.8,-874.6]],
[[-360,-907.4,-888.9],[-294,-928.5,-912.7],[-292,-929.2,-911.9],[-228,-949.7,-934.9],[-202,-958.0,-943.2],[-200,-958.7,-943.8],[-198,-960.8,-944.4],[-166,-967.0,-954.6],[-146,-970.9,-959.7],[-112,-978.7,-968.4],[-86,-983.8,-973.6],[-56,-989.3,-978.6],[-40,-991.5,-981.3],[-10,-995.2,-985.1]],
[[134,-1003.1,-993.2],[262,-1006.7,-996.1],[278,-1007.1,-996.1],[356,-1011.6,-996.5],[358,-1010.2,-996.5],[380,-1011.1,-996.6],[382,-1011.2,-998.2],[546,-1018.0,-1004.0],[576,-1019.2,-1003.9],[612,-1019.9,-1003.5],[630,-1019.2,-1003.0]],
[[656,-1018.3,-1002.3],[740,-1015.7,-1000.8],[862,-1016.2,-998.2]],
[[880,-1016.4,-997.9],[924,-1016.3,-997.2],[926,-1016.3,-997.1],[928,-1016.2,-995.5],[934,-1016.2,-995.4]],
[[1002,-1017.1,-994.1],[1050,-1016.6,-993.2]]]
export function separadores(b,d,n,i,j){
 if(j< -4||j> -1||i< -9||i>4)return
 const x0=i*256-128,x1=x0+256,z0=j*256-243,z1=z0+256
 function recortar(r,l,k){
  const puntos=[]
  for(let a=r.length-1,c=0;c<r.length;a=c++){
   const u=r[a],v=r[c],ok=(v[1]-l)*k>=0
   if(ok!==((u[1]-l)*k>=0))puntos.push([u[0]+(v[0]-u[0])*(l-u[1])/(v[1]-u[1]),l])
   if(ok)puntos.push(v)
  }
  return puntos
 }
 function piso(m,c,p,y,rep){
  const r=recortar(recortar(p,z0,1),z1,-1)
  for(let k=2;k<r.length;k++){
   const t=[r[0],r[k-1],r[k]]
   b.face(m,t.map(([x,z])=>[x,y,z]),c,t.flatMap(([x,z])=>[x/rep,z/rep]))
  }
 }
 for(const isla of islas)for(let h=1;h<isla.length;h++){
  const [x,a,c]=isla[h-1],[X,A,C]=isla[h]
  if(X<=x0||x>=x1||Math.min(a,A)>=z1||Math.max(c,C)<=z0)continue
  const min=Math.max(x0,x),max=Math.min(x1,X)
  const punto=(t,r,o=0)=>[t,(a+(A-a)*(t-x)/(X-x))*(1-r)+(c+(C-c)*(t-x)/(X-x))*r+o]
  for(let u=min;u<max;u+=4){
   const v=Math.min(u+4,max)
   const banda=(m,col,f,g,l,r,y,rep)=>piso(m,col,[punto(u,f,l),punto(u,g,r),punto(v,g,r),punto(v,f,l)],y,rep)
   banda('grass',0x93bb78,0,1,0,0,.145,5.8)
   const estacion=u>=396&&u<590
   if(estacion){
    // Franja de plataforma entre las dos calzadas. Las circulaciones transversales
    // cartografiadas conservan su superficie sobre el césped.
    banda('paving',0xb6c3d2,.5,.5,-3.45,3.45,.151,3.4)
   }else{
    banda('paving',0xc0cedf,.5,.5,-1.17,1.17,.151,2.7)
    if(n)banda('paving',0xa8b5c6,.5,.5,-1.16,-.94,.153,3.7)
   }
  }
  for(let p=Math.ceil(min/13);p*13<max;p++){
   const t=p*13
   const [,z]=punto(t,p%2?.19:.81)
   if(z<z0||z>=z1||t>=380&&t<=625||punto(t,1)[1]-punto(t,0)[1]<8.4)continue
   if(d[3].some(([x,w])=>(x-t)**2+(w-z)**2<34))continue
   if(d[2].some(([k,r])=>k>=6&&r.some(([x,w],a)=>{
    if(!a)return false
    const u=r[a-1][0],v=r[a-1][1],f=Math.max(0,Math.min(1,((t-u)*(x-u)+(z-v)*(w-v))/((x-u)**2+(w-v)**2||1)))
    return (t-u-(x-u)*f)**2+(z-v-(w-v)*f)**2<11
   })))continue
   // La rutina de arbolado existente escoge el detalle según distancia.
   // El test de proximidad evita duplicar al cambiar de nivel.
   d[3].push([t,z,6+Math.abs(p*17%6),p%3?1:2])
  }
 }
 if(i!==2||j!==-3&&j!==-4)return
 // Estructura abierta del andén en construcción, sobre las dos franjas
 // longitudinales libres entre los pasos transversales.
 const eje=x=>-1005.49-.0374*(x-400)
 // Setos bajos en tramos cortos, sin cerrar las entradas ni los pasos de la estación.
 for(const start of [404,414,428,439,454,531,544,557,569]){
  for(let k=0;k<8;k++){
   const x=start+k*.53,z=eje(x)+(start%2?4.87:-4.87)+.133*Math.cos(2.42*k)
   if(z<z0||z>=z1||d[3].some(([a,c])=>(x-a)**2+(z-c)**2<.21))continue
   d[3].push([x,z,.669+.284*Math.cos(k*.73)**2,8])
  }
 }
 for(const inicio of [425,526])for(let k=0;k<8;k++){
  const x=inicio+k*5,z=eje(x)
  if(z<z0||z>=z1)continue
  const caja=(c,y,o,w,h,d)=>b.box('solid',c,x,y,z+o,w,h,d,-.03738)
  caja(0x85847c,.379,0,5.02,.449,3.72)
  caja(0xa9a99d,.643,0,5.02,.113,3.91)
  caja(0x575e56,3.75,0,5.03,.184,3.98)
  for(const lado of [-1,1]){
   caja(0x454944,3.55,1.866*lado,5.01,.25,.147)
   caja(0xada790,.735,1.77*lado,5.02,.065,.193)
   if(n)caja(0x343b37,1.31,1.58*lado,5.01,.058,.066)
   for(let u of k===7?[-2.4,2.4]:[-2.4]){
    b.box('solid',0x464c44,x+u,2.14,eje(x+u)+1.58*lado,.166,2.97,.188)
   }
  }
  if(!n)continue
  caja(0x9b3c2a,.43,3.04,1.52,.54,.412)
  caja(0xc75736,.792,3.04,1.45,.226,.263)
  for(let s of [-.47,.47])b.box('solid',0xd9d4bf,x+s,.739,z+3.04,.116,.207,.327,-.03738)
 }
}
